"""Measure sizes and colours on one frame of a reference reel.

Usage: python -P scripts/measure_frame.py <video.mp4> <frame> <y0> <y1> [x0 x1] [--thr 60]

Prints, for the region (full-res pixels, 1080x1920):
  - bounding box of non-black content
  - horizontal "row runs" (text line / glyph heights: cap/x-height estimates)
  - column runs (word / token extents)
  - dominant colours as hex with pixel counts (bright, mid, dark-but-not-black)
Use it for caption size/position, token colours, label sizes, box fills.
"""
import argparse

import cv2
import numpy as np


def runs(idx, gap=1):
    out, s, p = [], None, None
    for i in idx:
        if s is None:
            s = i
        elif i > p + gap:
            out.append((int(s), int(p)))
            s = i
        p = i
    if s is not None:
        out.append((int(s), int(p)))
    return out


def hexc(bgr):
    b, g, r = (int(v) for v in bgr)
    return f"#{r:02X}{g:02X}{b:02X}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("frame", type=int)
    ap.add_argument("y0", type=int); ap.add_argument("y1", type=int)
    ap.add_argument("x0", type=int, nargs="?", default=0); ap.add_argument("x1", type=int, nargs="?", default=1080)
    ap.add_argument("--thr", type=int, default=60)
    a = ap.parse_args()

    cap = cv2.VideoCapture(a.video)
    cap.set(cv2.CAP_PROP_POS_FRAMES, a.frame)
    ok, fr = cap.read()
    if not ok:
        raise SystemExit("could not read frame")
    reg = fr[a.y0:a.y1, a.x0:a.x1]
    g = cv2.cvtColor(reg, cv2.COLOR_BGR2GRAY)
    hsv = cv2.cvtColor(reg, cv2.COLOR_BGR2HSV)
    # Bright OR saturated pixels count as content, so dark reds/blues are measured too.
    mask = (g > a.thr) | ((hsv[..., 1] > 90) & (hsv[..., 2] > 50))
    ys, xs = np.where(mask)
    if not len(xs):
        print("no content above threshold")
        return
    print(f"frame {a.frame} region y{a.y0}-{a.y1} x{a.x0}-{a.x1}")
    print(f"bbox x {xs.min() + a.x0}-{xs.max() + a.x0}  y {ys.min() + a.y0}-{ys.max() + a.y0}  "
          f"(w {xs.max() - xs.min() + 1}, h {ys.max() - ys.min() + 1}, centre y {((ys.min() + ys.max()) / 2 + a.y0) / 1920:.3f} H)")
    print("row runs (y):", [(s + a.y0, e + a.y0, e - s + 1) for s, e in runs(np.where(mask.sum(1) > 0)[0])][:12])
    print("col runs (x):", [(s + a.x0, e + a.x0) for s, e in runs(np.where(mask.sum(0) > 0)[0], gap=12)][:16])
    px = reg.reshape(-1, 3)
    gg = g.reshape(-1)
    sat = (hsv[..., 1].reshape(-1) > 90) & (hsv[..., 2].reshape(-1) > 50)
    for label, sel in (("bright >200", gg > 200), ("mid 90-200", (gg > 90) & (gg <= 200)),
                       ("dark 15-90", (gg > 15) & (gg <= 90)), ("saturated", sat)):
        if sel.sum() < 20:
            continue
        q = (px[sel] // 16) * 16 + 8
        vals, counts = np.unique(q, axis=0, return_counts=True)
        top = np.argsort(-counts)[:4]
        print(f"{label}: " + ", ".join(f"{hexc(vals[i])}~{counts[i]}" for i in top) + f"  (median {hexc(np.median(px[sel], 0))})")


if __name__ == "__main__":
    main()
