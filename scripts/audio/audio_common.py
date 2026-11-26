"""Shared audio helpers for the sound-design stage (scripts/audio/).

Decoding goes through ffmpeg (any format in, float32 48 kHz out), loudness uses the
BS.1770 K-weighting so SFX levels can be set in LUFS rather than by peak, and
`listen_proxy` gives the numbers a human can sanity-check without hearing the file.
"""
import json
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import lfilter

SR = 48000
ROOT = Path(__file__).resolve().parents[2]  # motion-studio/


def run(cmd, check=True):
    p = subprocess.run([str(c) for c in cmd], capture_output=True, text=True, encoding="utf-8", errors="replace")
    if check and p.returncode != 0:
        raise RuntimeError(f"command failed ({p.returncode}): {' '.join(map(str, cmd))}\n{p.stderr[-2000:]}")
    return p


def load_audio(path, channels=2, sr=SR):
    """Decode any audio file to float32 [n, channels] at `sr` via ffmpeg."""
    path = Path(path)
    if not path.exists():
        raise FileNotFoundError(path)
    p = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-acodec", "pcm_f32le",
         "-ac", str(channels), "-ar", str(sr), "-"],
        capture_output=True,
    )
    if p.returncode != 0:
        raise RuntimeError(f"ffmpeg could not decode {path}: {p.stderr.decode(errors='replace')[-800:]}")
    x = np.frombuffer(p.stdout, dtype=np.float32).reshape(-1, channels)
    return x.copy()


def write_wav(path, x, sr=SR, subtype="FLOAT"):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(path), x, sr, subtype=subtype)


def db(x):
    return 20 * np.log10(max(float(x), 1e-12))


def undb(d):
    return 10 ** (d / 20)


# BS.1770 K-weighting, 48 kHz coefficients.
_SHELF_B = [1.53512485958697, -2.69169618940638, 1.19839281085285]
_SHELF_A = [1.0, -1.69065929318241, 0.73248077421585]
_HP_B = [1.0, -2.0, 1.0]
_HP_A = [1.0, -1.99004745483398, 0.99007225036621]


def _kweight(x):
    y = lfilter(_SHELF_B, _SHELF_A, x, axis=0)
    return lfilter(_HP_B, _HP_A, y, axis=0)


def _block_ms(x, win, hop):
    """K-weighted mean square per block (summed over channels)."""
    x = np.atleast_2d(x.T).T
    if len(x) < win:
        x = np.vstack([x, np.zeros((win - len(x), x.shape[1]), dtype=x.dtype)])
    y = _kweight(x) ** 2
    c = np.cumsum(np.vstack([np.zeros((1, y.shape[1])), y]), axis=0)
    starts = np.arange(0, len(y) - win + 1, hop)
    return ((c[starts + win] - c[starts]) / win).sum(axis=1)


def window_max_lufs(x, win_s=0.4, sr=SR):
    """Max K-weighted loudness over sliding windows. 0.4 s = EBU momentary max. Short sounds
    are zero-padded, so a 50 ms tick reads quieter than its peak suggests, as it is heard."""
    if sr != SR:
        raise ValueError("loudness helpers expect 48 kHz")
    z = _block_ms(x, int(win_s * sr), max(1, int(win_s * sr / 4)))
    return float(-0.691 + 10 * np.log10(max(z.max(), 1e-12)))


def momentary_max_lufs(x, sr=SR):
    return window_max_lufs(x, 0.4, sr)


def integrated_lufs(x, sr=SR):
    """BS.1770-4 gated integrated loudness (400 ms blocks, 75 % overlap)."""
    if sr != SR:
        raise ValueError("loudness helpers expect 48 kHz")
    z = _block_ms(x, int(0.4 * sr), int(0.1 * sr))
    lk = -0.691 + 10 * np.log10(np.maximum(z, 1e-12))
    z = z[lk > -70]
    if not len(z):
        return -70.0
    rel = -0.691 + 10 * np.log10(z.mean()) - 10
    z2 = z[(-0.691 + 10 * np.log10(z)) > rel]
    return float(-0.691 + 10 * np.log10(z2.mean()))


def listen_proxy(x, sr=SR):
    """Peak, RMS, duration, spectral centroid, onset/peak times: numbers for a human check."""
    mono = x.mean(axis=1) if x.ndim == 2 else x
    peak = float(np.abs(x).max())
    rms = float(np.sqrt(np.mean(mono ** 2)))
    env = np.abs(mono)
    thr = peak * 10 ** (-40 / 20)
    active = np.nonzero(env > thr)[0]
    onset = active[0] / sr if len(active) else 0.0
    end = active[-1] / sr if len(active) else 0.0
    # RMS over the audible span only (whole-file RMS punishes long tails)
    seg = mono[active[0]:active[-1] + 1] if len(active) else mono
    rms_active = float(np.sqrt(np.mean(seg ** 2)))
    # peak time from a 10 ms smoothed envelope
    k = max(1, int(0.01 * sr))
    sm = np.convolve(env, np.ones(k) / k, mode="same")
    peak_t = float(np.argmax(sm) / sr)
    spec = np.abs(np.fft.rfft(mono * np.hanning(len(mono)))) ** 2
    freqs = np.fft.rfftfreq(len(mono), 1 / sr)
    centroid = float((freqs * spec).sum() / max(spec.sum(), 1e-20))
    return {
        "dur_s": round(len(mono) / sr, 3),
        "onset_s": round(onset, 3),
        "peak_s": round(peak_t, 3),
        "end_s": round(end, 3),
        "peak_dbfs": round(db(peak), 2),
        "rms_dbfs": round(db(rms), 2),
        "rms_active_dbfs": round(db(rms_active), 2),
        "crest_db": round(db(peak) - db(rms_active), 1),
        "centroid_hz": round(centroid),
        "lufs_m_max": round(momentary_max_lufs(np.atleast_2d(x.T).T if x.ndim == 2 else x[:, None], sr), 2),
    }


def ebur128(path):
    """Measure integrated loudness, LRA and true peak with ffmpeg's ebur128 filter."""
    p = run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-filter_complex",
             "ebur128=peak=true:framelog=quiet", "-f", "null", "-"])
    txt = p.stderr
    tail = txt[txt.rfind("Summary:"):]

    def grab(label):
        for line in tail.splitlines():
            s = line.strip()
            if s.startswith(label):
                return float(s.split(":")[1].split()[0])
        raise RuntimeError(f"ebur128 output missing {label}")

    return {"I": grab("I:"), "LRA": grab("LRA:"), "TP": grab("Peak:"), "thresh": grab("Threshold:")}


def load_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def _tp_envelope(x, os=4):
    """Per-sample true-peak magnitude (max over channels of a 4x oversampled signal)."""
    from scipy.signal import resample_poly
    up = np.abs(resample_poly(x, os, 1, axis=0))
    up = up.max(axis=1) if up.ndim == 2 else up
    n = len(x)
    return up[: n * os].reshape(n, os).max(axis=1)


def true_peak_db(x):
    return db(_tp_envelope(x).max())


def tp_limit(x, ceiling_db, lookahead=0.002, release=0.06, sr=SR):
    """Look-ahead true-peak limiter (4x oversampled detection). The gain is already down
    when the peak arrives (min filter over +/- lookahead, then a lookahead-long average),
    and recovers with a one-pole release. Returns (y, max gain reduction dB)."""
    from scipy.ndimage import minimum_filter1d, uniform_filter1d
    from scipy.signal import lfilter as _lf
    ceil = undb(ceiling_db)
    need = np.minimum(1.0, ceil / np.maximum(_tp_envelope(x), 1e-12))
    if need.min() >= 1.0:
        return x.copy(), 0.0
    la = max(1, int(lookahead * sr))
    g = minimum_filter1d(need, size=2 * la + 1, mode="nearest")
    # release: one-pole that may only rise slowly; drops are taken instantly (min)
    a = np.exp(-1.0 / (release * sr))
    out = np.empty_like(g)
    prev = 1.0
    for i, v in enumerate(g):  # simple loop: ~1 s per minute of audio
        prev = v if v < prev else a * prev + (1 - a) * v
        out[i] = prev
    out = uniform_filter1d(out, size=la + 1, mode="nearest")
    out = np.minimum(out, minimum_filter1d(need, size=la // 2 * 2 + 1, mode="nearest"))
    y = (x * out[:, None]).astype(np.float32)
    return y, float(-db(out.min()))


def drive_into_limiter(x, target_lufs, ceiling_db, tol=0.05):
    """Find the input gain that lands x at target_lufs (integrated) through tp_limit at
    ceiling_db. Loudness rises monotonically with drive: bracket, then bisect.
    Returns (y, drive_db, max_gain_reduction_db)."""
    def at(d):
        y, gr = tp_limit(x * undb(d), ceiling_db)
        return y, gr, integrated_lufs(y)

    lo, hi = -60.0, target_lufs - integrated_lufs(x)
    y, gr, i_hi = at(hi)
    while i_hi < target_lufs - tol and hi < 40:
        lo, hi = hi, hi + max(1.0, target_lufs - i_hi) * 2
        y, gr, i_hi = at(hi)
    best = (y, hi, gr)
    for _ in range(16):
        if abs(i_hi - target_lufs) <= tol:
            break
        mid = (lo + hi) / 2
        ym, grm, im = at(mid)
        if im > target_lufs:
            hi, i_hi, best = mid, im, (ym, mid, grm)
        else:
            lo = mid
        if abs(im - target_lufs) <= tol:
            best = (ym, mid, grm)
            break
    return best
