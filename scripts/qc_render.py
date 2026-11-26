"""Quality-control a rendered reel against the delivery spec and the style rules that are machine-checkable.

Usage: python -P scripts/qc_render.py <video.mp4> [--words words.json] [--out qc_dir]

Checks (each PASS/WARN/FAIL):
  spec     1080x1920 or 1920x1080, 30 fps, H.264 yuv420p, AAC audio, duration matches the voiceover
  loudness -14 LUFS integrated (+/-1), true peak <= -1 dBTP
  holds    no unintended dead-still stretches >= 1 s
  black    no black frames/runs (ffmpeg blackdetect) except a deliberate first/last frame
  silence  no long silence inside the voiceover span (ffmpeg silencedetect)
  safe     no bright content in the Instagram right-hand button column / bottom bar during the reel
           (studio-recommended safe zone; the reference reels never measured it)
  frozen   no unintended frozen stretches > 2.5 s (ffmpeg freezedetect; holds are allowed if intended)
Also writes a 1 fps contact sheet for visual review: <out>/contact_XX.jpg
"""
import argparse
import json
import re
import subprocess
from pathlib import Path

import cv2
import numpy as np


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def probe(p):
    out = run(["ffprobe", "-v", "error", "-print_format", "json", "-show_streams", "-show_format", str(p)])
    return json.loads(out.stdout)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--words")
    ap.add_argument("--out")
    a = ap.parse_args()
    vid = Path(a.video)
    out = Path(a.out) if a.out else vid.with_suffix("").parent / (vid.stem + "_qc")
    out.mkdir(parents=True, exist_ok=True)
    res = []

    def rep(name, status, msg):
        res.append({"check": name, "status": status, "detail": msg})

    info = probe(vid)
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    au = next((s for s in info["streams"] if s["codec_type"] == "audio"), None)
    num, den = v["avg_frame_rate"].split("/")
    fps = int(num) / int(den)
    dur = float(info["format"]["duration"])
    portrait = v["height"] > v["width"]
    dims_ok = (v["width"], v["height"]) in ((1080, 1920), (1920, 1080))
    spec_ok = dims_ok and abs(fps - 30) < 0.01 and v["codec_name"] == "h264" and v.get("pix_fmt") == "yuv420p"
    rep("spec", "PASS" if spec_ok and au and au["codec_name"] == "aac" else "FAIL",
        f"{v['width']}x{v['height']} {fps:.2f}fps {v['codec_name']} {v.get('pix_fmt')} audio={au['codec_name'] if au else 'NONE'} {dur:.2f}s "
        f"{int(info['format']['size']) / 1e6:.1f} MB {int(info['format']['bit_rate']) / 1e6:.1f} Mb/s")

    if a.words:
        w = json.loads(Path(a.words).read_text(encoding="utf-8"))
        diff = dur - w["durationSec"]
        rep("duration", "PASS" if 0 <= diff <= 2.0 else "WARN", f"video {dur:.2f}s vs voiceover {w['durationSec']:.2f}s (tail {diff:.2f}s)")

    bd = run(["ffmpeg", "-v", "info", "-i", str(vid), "-vf", "blackdetect=d=0.05:pix_th=0.06", "-an", "-f", "null", "-"]).stderr
    blacks = [(float(s), float(e)) for s, e in re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", bd)]
    blacks = [b for b in blacks if not (b[0] < 0.05 or b[1] > dur - 0.05)]
    rep("black", "PASS" if not blacks else "FAIL", f"black runs: {blacks or 'none'}")

    sd = run(["ffmpeg", "-v", "info", "-i", str(vid), "-af", "silencedetect=n=-45dB:d=1.2", "-vn", "-f", "null", "-"]).stderr
    sil = [(float(s), float(e)) for s, e in zip(re.findall(r"silence_start: ([\d.]+)", sd), re.findall(r"silence_end: ([\d.]+)", sd))]
    inner = [x for x in sil if x[1] < dur - 1.5]
    rep("silence", "PASS" if not inner else "WARN", f"silences >1.2 s inside the reel: {inner or 'none'}")

    lo = run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(vid), "-af", "ebur128=peak=true", "-vn", "-f", "null", "-"]).stderr
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", lo)
    TP = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", lo)
    if I and TP:
        i_v, tp_v = float(I[-1]), float(TP[-1])
        ok = -15.0 <= i_v <= -13.0 and tp_v <= -0.9
        rep("loudness", "PASS" if ok else "FAIL", f"integrated {i_v} LUFS (target -14), true peak {tp_v} dBTP (max -1)")
    else:
        rep("loudness", "WARN", "could not measure")

    fz = run(["ffmpeg", "-v", "info", "-i", str(vid), "-vf", "freezedetect=n=0.002:d=2.5", "-an", "-f", "null", "-"]).stderr
    frz = re.findall(r"freeze_start: ([\d.]+)", fz)
    rep("frozen", "PASS" if not frz else "WARN", f"static stretches >2.5 s start at: {frz or 'none'} (fine if a deliberate hold)")

    # safe zone + contact sheet in one pass
    cap = cv2.VideoCapture(str(vid))
    tiles, i, hits, prev, still, holds = [], 0, [], None, 0, []
    while True:
        ok, fr = cap.read()
        if not ok:
            break
        t = i / fps
        g = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY)
        if portrait:  # IG overlays: action-button column + caption/username bar. Detail (edges), not brightness, so light themes work.
            for region in (g[1000:1840, 950:1080], g[1700:1920, 0:950]):
                if (cv2.Canny(region, 60, 140) > 0).mean() > 0.004:
                    hits.append(round(t, 2))
                    break
        small = cv2.resize(g, (108, 192) if portrait else (192, 108)).astype(np.int16)
        if prev is not None:
            if np.abs(small - prev).mean() < 0.15:
                still += 1
            else:
                if still >= int(fps):
                    holds.append((round((i - still) / fps, 2), round(i / fps, 2)))
                still = 0
        prev = small
        if i % int(round(fps)) == 0:
            tile = cv2.resize(fr, (216, 384) if portrait else (384, 216), interpolation=cv2.INTER_AREA)
            cv2.rectangle(tile, (0, 0), (60, 20), (0, 0, 0), -1)
            cv2.putText(tile, f"{t:4.0f}s", (3, 15), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 255, 255), 1)
            if portrait:
                cv2.line(tile, (0, int(1540 * 0.2)), (216, int(1540 * 0.2)), (0, 0, 180), 1)
            tiles.append(tile)
        i += 1
    if portrait:
        rep("safe", "PASS" if not hits else "WARN", f"detail in IG overlay areas at {len(hits)} frames" + (f", first {hits[:5]}" if hits else ""))
    rep("holds", "PASS" if not holds else "WARN", f"dead-still holds >=1 s: {holds or 'none'} (fine only if deliberate)")
    for k in range(0, len(tiles), 20):
        chunk = tiles[k:k + 20]
        while len(chunk) < 20:
            chunk.append(np.zeros_like(tiles[0]))
        cols = 5 if portrait else 4
        rows = len(chunk) // cols
        sheet = np.vstack([np.hstack(chunk[r * cols:(r + 1) * cols]) for r in range(rows)])
        cv2.imwrite(str(out / f"contact_{k // 20 + 1:02d}.jpg"), sheet, [cv2.IMWRITE_JPEG_QUALITY, 85])

    (out / "qc.json").write_text(json.dumps(res, indent=1))
    worst = "FAIL" if any(r["status"] == "FAIL" for r in res) else "WARN" if any(r["status"] == "WARN" for r in res) else "PASS"
    for r in res:
        print(f"{r['status']:4}  {r['check']:8}  {r['detail']}")
    print(f"\nOVERALL {worst} - contact sheets in {out}")


if __name__ == "__main__":
    main()
