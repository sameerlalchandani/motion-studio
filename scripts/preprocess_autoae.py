"""Automated, model-free measurement of each AutoAE clip (Training 02, Layer B).

Usage: python -P scripts/preprocess_autoae.py [--workers 8] [--only CODE ...]

For every clip in reference-library/autoae/videos/<folder>/<name> [code].mp4 writes:
  data/<code>.json          spec, audio stats, shots, motion summary, palette, light/dark, dHash
  data/<code>_motion.csv    per-frame: luma, frame diff, optical-flow magnitude, pan dx/dy, zoom (divergence)
  frames/<code>/sheet.jpg   adaptive keyframe contact sheet (timestamped) + motion strip with shot marks

Every frame is decoded for the motion metrics. Keyframes for the sheet are sampled adaptively:
shot starts (+3 frames), shot midpoints, motion peaks, then uniform fill up to 16 tiles.
All numbers are measured; nothing here is interpretation.
"""
import argparse
import csv
import json
import re
import subprocess
import sys
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

import cv2
import numpy as np

cv2.setNumThreads(1)  # one thread per worker process; the pool provides the parallelism
if sys.platform == "win32":  # stay out of the user's way: below-normal priority for parent and workers
    import ctypes
    ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(), 0x4000)

ROOT = Path(__file__).resolve().parents[1] / "reference-library" / "autoae"
CODE_RE = re.compile(r"\[([a-z0-9]+)\]\.mp4$")
SHEET_MAX_W = 1280
STRIP_H = 110
MAX_TILES = 16


def ffprobe(path: Path) -> dict:
    p = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries",
         "format=duration,bit_rate,size:stream=codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,pix_fmt,sample_rate,channels,nb_frames",
         "-of", "json", str(path)], capture_output=True, text=True)
    j = json.loads(p.stdout or "{}")
    v = next((s for s in j.get("streams", []) if s["codec_type"] == "video"), None)
    a = next((s for s in j.get("streams", []) if s["codec_type"] == "audio"), None)
    if v is None:
        raise ValueError("no video stream")
    num, den = (int(x) for x in v["r_frame_rate"].split("/"))
    w, h = int(v["width"]), int(v["height"])
    spec = {
        "width": w, "height": h, "aspect": "landscape" if w > h * 1.05 else "portrait" if h > w * 1.05 else "square",
        "fps": round(num / den, 3), "duration_s": round(float(j["format"]["duration"]), 3),
        "codec": v["codec_name"], "pix_fmt": v.get("pix_fmt"), "bit_rate": int(j["format"].get("bit_rate", 0) or 0),
        "size_bytes": int(j["format"].get("size", 0) or 0),
        "audio": None,
    }
    if a:
        spec["audio"] = {"codec": a["codec_name"], "sample_rate": int(a.get("sample_rate", 0) or 0), "channels": a.get("channels")}
        vd = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-vn", "-af", "volumedetect", "-f", "null", "-"],
                            capture_output=True, text=True).stderr
        m = re.search(r"mean_volume: (-?[\d.]+) dB", vd); x = re.search(r"max_volume: (-?[\d.]+) dB", vd)
        spec["audio"]["mean_db"] = float(m.group(1)) if m else None
        spec["audio"]["max_db"] = float(x.group(1)) if x else None
        spec["audio"]["silent"] = bool(x and float(x.group(1)) < -60)
    return spec


def dhash(img, size=8) -> str:
    g = cv2.resize(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), (size + 1, size), interpolation=cv2.INTER_AREA)
    bits = (g[:, 1:] > g[:, :-1]).flatten()
    return "%016x" % int("".join("1" if b else "0" for b in bits), 2)


def palette(frames, k=6):
    px = np.concatenate([cv2.resize(f, (64, 36 if f.shape[1] > f.shape[0] else 112), interpolation=cv2.INTER_AREA).reshape(-1, 3) for f in frames]).astype(np.float32)
    crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0)
    _, lab, cen = cv2.kmeans(px, k, None, crit, 3, cv2.KMEANS_PP_CENTERS)
    share = np.bincount(lab.flatten(), minlength=k) / len(lab)
    order = np.argsort(-share)
    return [{"hex": "#%02X%02X%02X" % tuple(int(c) for c in cen[i][::-1]), "share": round(float(share[i]), 3)} for i in order]


def border_bg(frame) -> str:
    h, w = frame.shape[:2]; b = max(4, min(h, w) // 40)
    edge = np.concatenate([frame[:b].reshape(-1, 3), frame[-b:].reshape(-1, 3), frame[:, :b].reshape(-1, 3), frame[:, -b:].reshape(-1, 3)])
    med = np.median(edge, axis=0)
    return "#%02X%02X%02X" % tuple(int(c) for c in med[::-1])


def shots_from_scenedetect(path: Path, fps: float):
    try:
        from scenedetect import detect, ContentDetector
        scenes = detect(str(path), ContentDetector(threshold=27.0, min_scene_len=max(4, int(fps * 0.2))))
        out = [[round(s.get_seconds(), 3), round(e.get_seconds(), 3)] for s, e in scenes]
        return out or [[0.0, None]]  # no cut detected = one continuous shot (end filled in by caller)
    except Exception as e:  # recorded, not fatal
        return {"error": str(e)[:160]}


def analyse(path: Path) -> str:
    code = CODE_RE.search(path.name).group(1)
    out_data = ROOT / "data"; out_frames = ROOT / "frames" / code
    out_data.mkdir(parents=True, exist_ok=True); out_frames.mkdir(parents=True, exist_ok=True)
    spec = ffprobe(path)
    cap = cv2.VideoCapture(str(path))
    frames, rows, prev_small, prev_flow_g = [], [], None, None
    i = 0
    while True:
        ok, fr = cap.read()
        if not ok:
            break
        small = cv2.resize(fr, (192, int(192 * fr.shape[0] / fr.shape[1])), interpolation=cv2.INTER_AREA)
        g = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)
        row = {"frame": i, "t": round(i / spec["fps"], 3), "luma": round(float(g.mean()), 2), "diff": 0.0, "flow": 0.0, "dx": 0.0, "dy": 0.0, "zoom": 0.0}
        if prev_small is not None:
            row["diff"] = round(float(np.mean(np.abs(g.astype(np.int16) - prev_small.astype(np.int16)))), 3)
            fl = cv2.calcOpticalFlowFarneback(prev_small, g, None, 0.5, 3, 15, 3, 5, 1.2, 0)
            mag = np.linalg.norm(fl, axis=2)
            row["flow"] = round(float(mag.mean()), 4)
            row["dx"], row["dy"] = round(float(fl[..., 0].mean()), 4), round(float(fl[..., 1].mean()), 4)
            hh, ww = g.shape; xs = np.linspace(-1, 1, ww)[None, :]; ys = np.linspace(-1, 1, hh)[:, None]
            row["zoom"] = round(float((fl[..., 0] * xs + fl[..., 1] * ys).mean()), 4)  # >0 = expanding (push in / scale up)
        rows.append(row); frames.append(fr); prev_small = g; i += 1
    cap.release()
    n = len(frames)
    if n == 0:
        raise ValueError("no frames decoded")
    fps = spec["fps"]
    shots = shots_from_scenedetect(path, fps)
    if isinstance(shots, list) and shots and shots[-1][1] is None:
        shots[-1][1] = round(n / fps, 3)
    diff = np.array([r["diff"] for r in rows]); flow = np.array([r["flow"] for r in rows])

    # adaptive keyframes
    picks = set()
    starts = [0] if not isinstance(shots, list) else [int(s * fps) for s, _ in shots]
    ends = [n] if not isinstance(shots, list) else [int(e * fps) for _, e in shots]
    for s, e in zip(starts, ends):
        picks.add(min(n - 1, s + 3)); picks.add(min(n - 1, (s + e) // 2))
    for idx in np.argsort(-flow)[: 6]:
        if all(abs(int(idx) - p) > fps * 0.25 for p in picks):
            picks.add(int(idx))
    for idx in np.linspace(0, n - 1, MAX_TILES).astype(int):
        if len(picks) >= MAX_TILES:
            break
        if all(abs(int(idx) - p) > fps * 0.2 for p in picks):
            picks.add(int(idx))
    picks.add(n - 1)
    picks = sorted(picks)
    if len(picks) > MAX_TILES + 2:  # many shots: thin evenly across the whole clip (never truncate the end)
        picks = [picks[int(k)] for k in np.linspace(0, len(picks) - 1, MAX_TILES + 2).round()]
        picks = sorted(set(picks))

    # sheet
    land = spec["aspect"] != "portrait"
    cols = 4 if land else 6
    tw = SHEET_MAX_W // cols; th = int(tw * frames[0].shape[0] / frames[0].shape[1])
    tiles = []
    for p in picks:
        t = cv2.resize(frames[p], (tw, th), interpolation=cv2.INTER_AREA)
        lab = f"{p / fps:5.2f}s"
        cv2.rectangle(t, (0, 0), (70, 20), (0, 0, 0), -1)
        cv2.putText(t, lab, (3, 15), cv2.FONT_HERSHEY_SIMPLEX, 0.47, (0, 255, 255), 1, cv2.LINE_AA)
        tiles.append(t)
    while len(tiles) % cols:
        tiles.append(np.zeros((th, tw, 3), np.uint8))
    grid = np.vstack([np.hstack(tiles[r * cols:(r + 1) * cols]) for r in range(len(tiles) // cols)])
    strip = np.full((STRIP_H, grid.shape[1], 3), 24, np.uint8)
    W = grid.shape[1]
    def poly(vals, col, scale):
        if vals.max() <= 0: return
        pts = np.array([[int(k / max(1, n - 1) * (W - 1)), STRIP_H - 8 - int(v / scale * (STRIP_H - 24))] for k, v in enumerate(vals)], np.int32)
        cv2.polylines(strip, [pts], False, col, 1, cv2.LINE_AA)
    poly(np.minimum(diff, np.percentile(diff, 99) + 1e-6), (80, 200, 255), np.percentile(diff, 99) + 1e-6)
    poly(np.minimum(flow, np.percentile(flow, 99) + 1e-6), (120, 255, 120), np.percentile(flow, 99) + 1e-6)
    for s in starts[1:]:
        x = int(s / max(1, n - 1) * (W - 1)); cv2.line(strip, (x, 0), (x, STRIP_H), (60, 60, 255), 1)
    for p in picks:
        x = int(p / max(1, n - 1) * (W - 1)); cv2.line(strip, (x, STRIP_H - 6), (x, STRIP_H), (255, 255, 255), 1)
    cv2.putText(strip, "diff (orange)  flow (green)  shot cuts (red)  sheet frames (white ticks)", (6, 14), cv2.FONT_HERSHEY_SIMPLEX, 0.42, (200, 200, 200), 1, cv2.LINE_AA)
    cv2.imwrite(str(out_frames / "sheet.jpg"), np.vstack([grid, strip]), [cv2.IMWRITE_JPEG_QUALITY, 80])

    with open(out_data / f"{code}_motion.csv", "w", newline="") as fh:
        wr = csv.DictWriter(fh, fieldnames=list(rows[0].keys())); wr.writeheader(); wr.writerows(rows)

    luma = np.array([r["luma"] for r in rows])
    still = flow < 0.05
    holds, run = [], 0
    for k, s in enumerate(list(still) + [False]):
        if s: run += 1
        else:
            if run >= fps * 0.5: holds.append([round((k - run) / fps, 2), round(k / fps, 2)])
            run = 0
    sample = [frames[k] for k in np.linspace(0, n - 1, 8).astype(int)]
    rec = {
        "code": code, "file": str(path.relative_to(ROOT)).replace("\\", "/"), "folder": path.parent.name,
        "title": CODE_RE.sub("", path.name).strip(), "spec": spec, "frames_decoded": n,
        "shots": shots, "shot_count": len(shots) if isinstance(shots, list) else None,
        "motion": {
            "mean_diff": round(float(diff.mean()), 3), "p95_diff": round(float(np.percentile(diff, 95)), 3),
            "mean_flow": round(float(flow.mean()), 4), "p95_flow": round(float(np.percentile(flow, 95)), 4),
            "still_ratio": round(float(still.mean()), 3), "holds_s": holds,
            "net_pan": [round(float(sum(r["dx"] for r in rows)), 1), round(float(sum(r["dy"] for r in rows)), 1)],
            "net_zoom": round(float(sum(r["zoom"] for r in rows)), 2),
        },
        "luma": {"mean": round(float(luma.mean()), 1), "min": round(float(luma.min()), 1), "max": round(float(luma.max()), 1),
                 "theme": "dark" if luma.mean() < 85 else "light" if luma.mean() > 160 else "mid"},
        "background": border_bg(frames[n // 2]), "palette": palette(sample),
        "dhash": [dhash(frames[k]) for k in (n // 4, n // 2, 3 * n // 4)],
        "sheet": f"frames/{code}/sheet.jpg", "sheet_frames_s": [round(p / fps, 2) for p in picks],
        "sampling": "all frames decoded for motion metrics; sheet = adaptive keyframes (shot starts+3f, shot mids, flow peaks, uniform fill)",
    }
    json.dump(rec, open(out_data / f"{code}.json", "w", encoding="utf8"), indent=1, ensure_ascii=False)
    return code


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--workers", type=int, default=8); ap.add_argument("--only", nargs="*"); ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    clips = sorted((ROOT / "videos").rglob("*.mp4"))
    if a.only: clips = [c for c in clips if CODE_RE.search(c.name).group(1) in a.only]
    todo = [c for c in clips if a.force or not (ROOT / "data" / f"{CODE_RE.search(c.name).group(1)}.json").exists()]
    print(f"{len(clips)} clips, {len(todo)} to process", flush=True)
    errs = []
    with ProcessPoolExecutor(a.workers) as ex:
        futs = {ex.submit(analyse, c): c for c in todo}
        for k, f in enumerate(as_completed(futs), 1):
            try: f.result()
            except Exception as e: errs.append({"file": futs[f].name, "error": str(e)[:200]})
            if k % 50 == 0: print(k, "done", len(errs), "errors", flush=True)
    json.dump(errs, open(ROOT / "preprocess_errors.json", "w"), indent=1)
    print("finished", len(todo) - len(errs), "ok", len(errs), "errors")
