"""Measure a reference reel: contact sheets, motion curve, change events, motion bursts.

Usage: python -I scripts/preprocess_reference.py <ref_root> [video_numbers...]
  ref_root = reference-library/speedy_devv

Frame layout of the reference (observed): caption band at the top, main
"stage" in the middle, and the narrator character in the bottom ~28%.
The narrator zone is measured separately and excluded from stage metrics.

Outputs per video NNN:
  extracted_frames/video_NNN/sheet_XX.jpg   1 fps contact sheets, timestamped
  analysis/data/video_NNN_motion.csv        per-frame metrics (measured)
  analysis/data/video_NNN_events.json       change events + motion bursts (derived)
"""
import csv
import json
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import cv2
import numpy as np

ZONES = {"caption": (0.00, 0.26), "stage": (0.26, 0.72), "narrator": (0.72, 1.00)}
TILE_W, TILE_H, COLS, ROWS = 216, 384, 5, 4
SMALL_W, SMALL_H = 144, 256


def zone(img, name):
    h = img.shape[0]
    a, b = ZONES[name]
    return img[int(a * h):int(b * h)]


def hsv_diff(a, b):
    return float(np.mean(np.abs(a.astype(np.int16) - b.astype(np.int16))))


def sheet_writer(out_dir: Path):
    out_dir.mkdir(parents=True, exist_ok=True)
    tiles, idx = [], [0]

    def flush():
        if not tiles:
            return
        while len(tiles) < COLS * ROWS:
            tiles.append(np.zeros((TILE_H, TILE_W, 3), np.uint8))
        rows = [np.hstack(tiles[r * COLS:(r + 1) * COLS]) for r in range(ROWS)]
        idx[0] += 1
        cv2.imwrite(str(out_dir / f"sheet_{idx[0]:02d}.jpg"), np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 82])
        tiles.clear()

    def add(frame, t):
        tile = cv2.resize(frame, (TILE_W, TILE_H), interpolation=cv2.INTER_AREA)
        label = f"{t:6.1f}s"
        cv2.rectangle(tile, (0, 0), (78, 22), (0, 0, 0), -1)
        cv2.putText(tile, label, (3, 16), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 255), 1, cv2.LINE_AA)
        tiles.append(tile)
        if len(tiles) == COLS * ROWS:
            flush()

    return add, flush


def bursts(t, series, thresh, min_gap=0.15, min_len=0.1):
    """Contiguous runs where series > thresh. Returns start/end/peak and a shape hint."""
    out, start = [], None
    for i, v in enumerate(series):
        if v > thresh and start is None:
            start = i
        elif v <= thresh and start is not None:
            out.append((start, i - 1))
            start = None
    if start is not None:
        out.append((start, len(series) - 1))
    merged = []
    for s, e in out:
        if merged and t[s] - t[merged[-1][1]] < min_gap:
            merged[-1] = (merged[-1][0], e)
        else:
            merged.append((s, e))
    res = []
    for s, e in merged:
        dur = t[e] - t[s]
        if dur < min_len:
            continue
        seg = series[s:e + 1]
        p = s + int(np.argmax(seg))
        peak_pos = (t[p] - t[s]) / dur if dur else 0.5
        # Where speed peaks inside the move hints the easing: early peak = ease-out, late = ease-in.
        hint = "ease-out (fast start, long settle)" if peak_pos < 0.35 else "ease-in (slow start)" if peak_pos > 0.65 else "ease-in-out"
        res.append({"start": round(t[s], 3), "end": round(t[e], 3), "duration": round(dur, 3),
                    "peak_time": round(t[p], 3), "peak_position": round(peak_pos, 2),
                    "peak_speed": round(float(series[p]), 3), "easing_hint": hint})
    return res


def process(root: Path, num: int) -> str:
    name = f"video_{num:03d}"
    path = root / "videos" / f"{name}.mp4"
    cap = cv2.VideoCapture(str(path))
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    add_tile, flush = sheet_writer(root / "extracted_frames" / name)
    data_dir = root / "analysis" / "data"
    data_dir.mkdir(parents=True, exist_ok=True)

    rows, prev, prev_gray, i, next_tile = [], None, None, 0, 0.0
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        t = i / fps
        if t + 1e-6 >= next_tile:
            add_tile(frame, t)
            next_tile += 1.0
        small = cv2.resize(frame, (SMALL_W, SMALL_H), interpolation=cv2.INTER_AREA)
        hsv = cv2.cvtColor(small, cv2.COLOR_BGR2HSV)
        gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)
        row = {"t": round(t, 4)}
        for z in ZONES:
            row[f"diff_{z}"] = round(hsv_diff(zone(hsv, z), zone(prev, z)), 3) if prev is not None else 0.0
        if prev_gray is not None:
            a, b = zone(prev_gray, "stage"), zone(gray, "stage")
            flow = cv2.calcOpticalFlowFarneback(a, b, None, 0.5, 3, 13, 3, 5, 1.1, 0)
            mag = np.linalg.norm(flow, axis=2)
            # px per frame at 144px width -> convert to px/s at 1080 width
            row["flow_stage_px_s"] = round(float(np.mean(mag)) * (1080 / SMALL_W) * fps, 2)
            row["flow_stage_p95_px_s"] = round(float(np.percentile(mag, 95)) * (1080 / SMALL_W) * fps, 2)
        else:
            row["flow_stage_px_s"] = row["flow_stage_p95_px_s"] = 0.0
        row["luma_mean"] = round(float(gray.mean()), 2)
        rows.append(row)
        prev, prev_gray, i = hsv, gray, i + 1
    flush()
    cap.release()

    with (data_dir / f"{name}_motion.csv").open("w", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)

    t = [r["t"] for r in rows]
    stage_diff = np.array([r["diff_stage"] for r in rows])
    cap_diff = np.array([r["diff_caption"] for r in rows])
    flow95 = np.array([r["flow_stage_p95_px_s"] for r in rows])

    def spikes(arr, k):
        thr = max(float(np.median(arr) + k * (np.std(arr) + 1e-6)), 4.0)
        idx = [j for j in range(1, len(arr) - 1) if arr[j] > thr and arr[j] >= arr[j - 1] and arr[j] >= arr[j + 1]]
        return [round(t[j], 3) for j in idx], round(thr, 2)

    hard_changes, hc_thr = spikes(stage_diff, 4)
    caption_changes, cc_thr = spikes(cap_diff, 3)
    flow_thr = max(float(np.percentile(flow95, 60)), 60.0)
    move = bursts(t, flow95, flow_thr)
    dur = t[-1] if t else 0
    shots = np.diff([0] + hard_changes + [dur]) if dur else []
    events = {
        "video": name, "fps": fps, "frames": len(rows), "duration_s": round(dur, 2),
        "zones": ZONES,
        "notes": "Measured on 144x256 downscale. 'hard_changes' are large frame-to-frame stage changes "
                 "(cuts or instant swaps). 'motion_bursts' are runs of stage motion (optical flow p95 > threshold); "
                 "easing_hint is derived from where the speed peaks inside the burst and is an estimate.",
        "stage_hard_changes": {"threshold": hc_thr, "times": hard_changes},
        "caption_changes": {"threshold": cc_thr, "times": caption_changes},
        "stage_motion_bursts": {"threshold_px_s": round(flow_thr, 1), "bursts": move},
        "summary": {
            "hard_change_count": len(hard_changes),
            "mean_shot_s": round(float(np.mean(shots)), 2) if len(shots) else None,
            "median_shot_s": round(float(np.median(shots)), 2) if len(shots) else None,
            "caption_change_count": len(caption_changes),
            "motion_burst_count": len(move),
            "median_burst_s": round(float(np.median([b["duration"] for b in move])), 3) if move else None,
            "mean_luma": round(float(np.mean([r["luma_mean"] for r in rows])), 1),
        },
    }
    (data_dir / f"{name}_events.json").write_text(json.dumps(events, indent=1))
    return f"{name}: {len(rows)} frames, {len(hard_changes)} hard changes, {len(move)} bursts"


if __name__ == "__main__":
    root = Path(sys.argv[1])
    nums = [int(n) for n in sys.argv[2:]] or list(range(1, 45))
    with ProcessPoolExecutor(max_workers=4) as ex:
        for msg in ex.map(process, [root] * len(nums), nums):
            print(msg, flush=True)
