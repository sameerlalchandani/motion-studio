"""Synthesise a music bed of long tones from a chord spec (no samples, no licence questions).

Usage:
  python -P scripts/audio/synth_bed.py projects/<slug>/bed.json --out projects/<slug>/renders/bed.wav

Spec (JSON):
  {
    "duration": 20.0,            seconds
    "xfade": 1.4,                chord crossfade, seconds
    "fade_in": 1.2, "fade_out": 1.6,
    "chords": [                  each chord holds from t to the next chord's t
      {"t": 0.0, "notes": [50, 57, 64, 66, 73], "bright": 2.0, "level": 1.0},
      ...
    ],
    "air": [[0, 0.2], [14.6, 0.6], [20, 0.4]],     breath-noise level keyframes (0..1)
    "sub": 0.35                  sine one octave under each chord's lowest note
  }

Sound: each note is three slightly detuned additive voices (1/n harmonics, rolled off by `bright`:
higher = more harmonics), spread left/centre/right, with a slow per-voice swell so the bed never sits
still. Long tones only: no attacks, no drums, no piano. Output: 48 kHz stereo float WAV at about
-20 LUFS (mix.py sets the final level).
"""
import argparse
import json
import sys
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

sys.path.insert(0, str(Path(__file__).resolve().parent))
from audio_common import SR, integrated_lufs, undb, write_wav  # noqa: E402

HARMONICS = 8
DETUNE_CENTS = (-5.0, 0.0, 4.0)
PANS = (-0.55, 0.0, 0.55)


def midi_hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def segment_env(t, t0, t1, xf, total):
    """Raised-cosine gate from t0 to t1 with crossfades of xf (none at the piece's edges)."""
    e = np.ones_like(t)
    if t0 > 0:
        e *= np.clip((t - (t0 - xf / 2)) / xf, 0, 1)
    if t1 < total:
        e *= np.clip(((t1 + xf / 2) - t) / xf, 0, 1)
    return 0.5 - 0.5 * np.cos(np.pi * e)


def voice(t, hz, bright, seed):
    rng = np.random.default_rng(seed)
    out = np.zeros_like(t)
    for n in range(1, HARMONICS + 1):
        if hz * n > 9000:
            break
        a = (1.0 / n) * np.exp(-(n - 1) / max(0.3, bright))
        out += a * np.sin(2 * np.pi * hz * n * t + rng.uniform(0, 2 * np.pi))
    # slow swell, a different rate per voice (0.05–0.12 Hz)
    rate = rng.uniform(0.05, 0.12)
    return out * (0.78 + 0.22 * np.sin(2 * np.pi * rate * t + rng.uniform(0, 2 * np.pi)))


def build(spec):
    total = float(spec["duration"])
    xf = float(spec.get("xfade", 1.4))
    n = int(round(total * SR))
    t = np.arange(n) / SR
    out = np.zeros((n, 2))
    chords = spec["chords"]
    for ci, ch in enumerate(chords):
        t0 = float(ch["t"])
        t1 = float(chords[ci + 1]["t"]) if ci + 1 < len(chords) else total
        lo, hi = max(0, int((t0 - xf) * SR)), min(n, int((t1 + xf) * SR))
        tt = t[lo:hi]
        env = segment_env(tt, t0, t1, xf, total) * float(ch.get("level", 1.0))
        bright = float(ch.get("bright", 2.0))
        for ni, m in enumerate(ch["notes"]):
            for vi, (dc, pan) in enumerate(zip(DETUNE_CENTS, PANS)):
                hz = midi_hz(m) * 2 ** (dc / 1200)
                x = voice(tt, hz, bright, seed=ci * 1000 + ni * 10 + vi) * env / len(ch["notes"])
                a = (pan + 1) * np.pi / 4
                out[lo:hi, 0] += x * np.cos(a)
                out[lo:hi, 1] += x * np.sin(a)
        sub = float(spec.get("sub", 0.0))
        if sub > 0:
            x = sub * np.sin(2 * np.pi * midi_hz(min(ch["notes"]) - 12) * tt) * env
            out[lo:hi] += x[:, None] * 0.7
    # air: band-passed noise, level keyframes
    air = spec.get("air")
    if air:
        rng = np.random.default_rng(7)
        noise = rng.standard_normal((n, 2))
        noise = sosfilt(butter(2, [2500, 9000], "bandpass", fs=SR, output="sos"), noise, axis=0)
        k = np.interp(t, [p[0] for p in air], [p[1] for p in air])
        out += noise * k[:, None] * 0.05
    # gentle high-pass and edge fades
    out = sosfilt(butter(2, 45, "highpass", fs=SR, output="sos"), out, axis=0)
    fi, fo = int(spec.get("fade_in", 1.0) * SR), int(spec.get("fade_out", 1.5) * SR)
    out[:fi] *= (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, fi)))[:, None]
    out[n - fo:] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, fo)))[:, None]
    return out.astype(np.float32)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("spec")
    ap.add_argument("--out", required=True)
    ap.add_argument("--lufs", type=float, default=-20.0)
    a = ap.parse_args()
    spec = json.loads(Path(a.spec).read_text(encoding="utf-8"))
    if not spec.get("chords"):
        raise SystemExit("spec has no chords")
    y = build(spec)
    y *= undb(a.lufs - integrated_lufs(y))
    peak = float(np.abs(y).max())
    if peak > 0.89:
        y *= 0.89 / peak
    out = Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    write_wav(out, y)
    print(f"bed: {len(y) / SR:.2f} s, {integrated_lufs(y):.1f} LUFS, peak {20 * np.log10(np.abs(y).max()):.1f} dBFS -> {out}")


if __name__ == "__main__":
    main()
