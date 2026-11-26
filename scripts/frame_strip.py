"""Make a timestamped grid of frames from a time window, for close inspection of one animation.

Usage: python -P scripts/frame_strip.py <video.mp4> <start_s> <end_s> <fps> <out.jpg> [--crop caption|stage|full] [--cols N]

Example: frame_strip.py videos/video_001.mp4 19.5 20.3 30 out.jpg --crop stage
  -> every frame from 19.5s to 20.3s, stage zone only, labelled with time and frame number.
Max 40 frames per grid; lower fps or shorten the window if you need more.
"""
import argparse

import cv2
import numpy as np

ZONES = {"caption": (0.00, 0.26), "stage": (0.26, 0.72), "full": (0.0, 1.0)}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("start", type=float); ap.add_argument("end", type=float)
    ap.add_argument("fps", type=float); ap.add_argument("out")
    ap.add_argument("--crop", default="full", choices=ZONES); ap.add_argument("--cols", type=int, default=0)
    a = ap.parse_args()

    cap = cv2.VideoCapture(a.video)
    src_fps = cap.get(cv2.CAP_PROP_FPS) or 30
    step = max(1, round(src_fps / a.fps))
    f0, f1 = int(a.start * src_fps), int(a.end * src_fps)
    idxs = list(range(f0, f1 + 1, step))[:40]
    z0, z1 = ZONES[a.crop]
    tiles = []
    cap.set(cv2.CAP_PROP_POS_FRAMES, f0)
    f = f0
    while f <= idxs[-1]:
        ok, frame = cap.read()
        if not ok:
            break
        if f in idxs:
            h = frame.shape[0]
            crop = frame[int(z0 * h):int(z1 * h)]
            w = 270 if a.crop == "full" else 360
            tile = cv2.resize(crop, (w, int(crop.shape[0] * w / crop.shape[1])), interpolation=cv2.INTER_AREA)
            cv2.rectangle(tile, (0, 0), (150, 20), (0, 0, 0), -1)
            cv2.putText(tile, f"{f / src_fps:.3f}s f{f}", (3, 15), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 255, 255), 1, cv2.LINE_AA)
            tiles.append(tile)
        f += 1
    cols = a.cols or min(len(tiles), 6 if a.crop == "full" else 4)
    while len(tiles) % cols:
        tiles.append(np.zeros_like(tiles[0]))
    grid = np.vstack([np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)])
    cv2.imwrite(a.out, grid, [cv2.IMWRITE_JPEG_QUALITY, 88])
    print(f"{len(idxs)} frames -> {a.out} ({grid.shape[1]}x{grid.shape[0]})")


if __name__ == "__main__":
    main()
