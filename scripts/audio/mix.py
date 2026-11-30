"""Mix voiceover + cue-placed Earshot SFX + an optional ducked music bed, master it and mux it.

Usage:
  python -P scripts/audio/mix.py <video.mp4> --cues projects/<slug>/cues.json [--vo voiceover.wav]
         [--music bed.mp3] [--words words.json] --out final.mp4
         [--stems DIR] [--music-start 0] [--music-rel -9] [--duck-db 9] [--sfx-trim 0] [--seed 0]

What it does
  1. VO is gain-matched to --vo-lufs (default -16 LUFS integrated) as the level reference.
     Without --vo (supers-only or music-led pieces) --vo-lufs is still the reference level that
     SFX and music are set against, and nothing is ducked.
  2. Each cue picks a take from assets/sfx/earshot/manifest.json (round-robin per kind, so
     repeats never use the same take twice in a row, plus a small seeded level jitter), is
     levelled by short-term loudness relative to the VO (KIND table), panned (equal power),
     faded in/out (no clicks) and placed sample-accurately at its frame using the kind's
     sync point (onset / peak / end, see sfx_library.py).
  3. Music (optional) is high-passed, looped/trimmed to the picture, set --music-rel dB under
     the VO and ducked --duck-db under speech. Speech spans come from --words (word timings)
     or, without it, from a VO-keyed envelope gate (a sidechain on the VO).
  4. Master: two-pass ffmpeg loudnorm to -14 LUFS integrated, <= -1.0 dBTP (linear mode,
     with an oversampled pre-limiter only when the gain would push peaks over the ceiling).
  5. Mux: picture stream copied untouched (-c:v copy), AAC 192k 48 kHz stereo.
  6. Stems (vo, sfx, music, premix, mix WAVs + placements.json) for review, then an ebur128
     verification of the delivered file: I, LRA, TP.
"""
import argparse
import json
import sys
import tempfile
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

sys.path.insert(0, str(Path(__file__).resolve().parent))
from audio_common import (ROOT, SR, db, drive_into_limiter, ebur128, integrated_lufs,  # noqa: E402
                          load_audio, load_json, run, true_peak_db, undb, window_max_lufs, write_wav)

LIB = ROOT / "assets" / "sfx" / "earshot"

# Per-kind defaults. level = target short-term (100 ms) max loudness relative to the VO's
# integrated loudness, dB. lead_s: peak-aligned sounds peak this long after the cue frame
# (a fly-in's fastest moment trails its start). spread: alternate +/- pan on repeats.
# fade_in/fade_out in ms; beds (drone, warm) use bed_in/bed_out in seconds over durationFrames.
KIND = {
    #  kind          level  pan  spread  fade_in fade_out  lead_s
    "whoosh":      dict(level=-9,  pan=0.0, spread=0.0,  fade_in=3, fade_out=60, lead_s=0.12),
    "swish-soft":  dict(level=-13, pan=0.0, spread=0.0,  fade_in=3, fade_out=40, lead_s=0.08),
    "impact":      dict(level=-7,  pan=0.0, spread=0.0,  fade_in=1, fade_out=60, lead_s=0.0),
    "tick":        dict(level=-17, pan=0.0, spread=0.12, fade_in=1, fade_out=10, lead_s=0.0),
    "ui-tap":      dict(level=-15, pan=0.0, spread=0.0,  fade_in=1, fade_out=10, lead_s=0.0),
    "pop":         dict(level=-13, pan=0.0, spread=0.15, fade_in=1, fade_out=20, lead_s=0.0),
    "riser":       dict(level=-12, pan=0.0, spread=0.0,  fade_in=150, fade_out=15, lead_s=0.0),
    "freeze":      dict(level=-14, pan=0.0, spread=0.0,  fade_in=2, fade_out=80, lead_s=0.0),
    "warm":        dict(level=-15, pan=0.0, spread=0.0,  fade_in=40, fade_out=600, lead_s=0.0, bed_in=0.4, bed_out=0.8),
    "shimmer":     dict(level=-18, pan=0.0, spread=0.0,  fade_in=5, fade_out=150, lead_s=0.0),
    "drone":       dict(level=-26, pan=0.0, spread=0.0,  fade_in=600, fade_out=1000, lead_s=0.0, bed_in=0.8, bed_out=1.2),
}
JITTER_DB = 0.75  # seeded +/- level jitter per placement so repeats breathe


def fade(x, n_in, n_out):
    """Raised-cosine fades in place (never longer than half the clip)."""
    n = len(x)
    n_in, n_out = min(n_in, n // 2), min(n_out, n // 2)
    if n_in > 0:
        x[:n_in] *= (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, n_in)))[:, None]
    if n_out > 0:
        x[n - n_out:] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, n_out)))[:, None]
    return x


def pan_gains(p):
    """Equal-power pan, unity at centre."""
    a = (p + 1) * np.pi / 4
    return np.cos(a) * np.sqrt(2), np.sin(a) * np.sqrt(2)


def loop_to(x, n, xfade):
    """Repeat x with equal-power crossfades until it is n samples long."""
    if len(x) >= n:
        return x[:n].copy()
    xfade = min(xfade, len(x) // 3)
    out = x.copy()
    t = np.linspace(0, np.pi / 2, xfade)[:, None]
    while len(out) < n:
        head = out[: len(out) - xfade]
        mixz = out[len(out) - xfade:] * np.cos(t) + x[:xfade] * np.sin(t)
        out = np.vstack([head, mixz, x[xfade:]])
    return out[:n]


def onset_peak(x):
    """Sync points of a take: the perceived attack (5 ms envelope first reaches -20 dB re its
    peak, so a soft 20 ms build on an impact still lands on the frame) and the loudest moment."""
    m = np.abs(x).max(axis=1)
    k5, k10 = max(1, int(0.005 * SR)), max(1, int(0.01 * SR))
    e5 = np.convolve(m, np.ones(k5) / k5, mode="same")
    att = np.nonzero(e5 > e5.max() * undb(-20))[0]
    sm = np.convolve(m, np.ones(k10) / k10, mode="same")
    return (att[0] / SR if len(att) else 0.0), float(np.argmax(sm) / SR)


class TakePool:
    """Loads takes lazily; hands out the next take per kind, round robin from the first
    (the recipe order in sfx_library.py is the preference order), plus seeded level jitter."""

    def __init__(self, manifest, seed):
        self.m = manifest
        self.rng = np.random.default_rng(seed)
        self.idx = {k: 0 for k in manifest["kinds"]}
        self.cache = {}

    def next(self, kind):
        if kind not in self.m["kinds"]:
            raise SystemExit(f"no takes for kind '{kind}' in the SFX manifest; run sfx_library.py")
        takes = self.m["kinds"][kind]["takes"]
        t = takes[self.idx[kind] % len(takes)]
        self.idx[kind] += 1
        f = t["file"]
        if f not in self.cache:
            x = load_audio(LIB / f)
            on, pk = onset_peak(x)
            self.cache[f] = (x, on, pk, window_max_lufs(x, 0.1))
        return f, self.m["kinds"][kind]["align"], *self.cache[f], float(self.rng.uniform(-JITTER_DB, JITTER_DB))


def place_sfx(sheet, n_total, vo_ref, pool, trim_db):
    fps = sheet["fps"]
    bus = np.zeros((n_total, 2), dtype=np.float32)
    seen = {}
    report = []
    for c in sheet["cues"]:
        kind = c["kind"]
        if kind not in KIND:
            raise SystemExit(f"unknown cue kind '{kind}'")
        d = KIND[kind]
        f, align, x, on, pk, l100, jitter = pool.next(kind)
        t = c["frame"] / fps
        dur = c.get("durationFrames")
        clip = x.copy()
        skip = 0.0  # seconds trimmed from the head
        if kind in ("drone", "warm") and dur:
            n = int(round(dur / fps * SR))
            if kind == "drone" or len(clip) > n:
                clip = loop_to(clip, n, int(1.0 * SR)) if kind == "drone" else clip[:n]
            start = t - (on if kind != "drone" else 0.0)
        elif align == "onset":
            start = t - on
        elif align == "peak":
            lead = min(dur / fps * 0.4, 0.3) if dur else d["lead_s"]
            start = t + lead - pk
        elif align == "end":
            anchor = (c["frame"] + dur) / fps if dur else t + (pk - on)
            start = anchor - pk
            if dur and start < t:  # longer than the build window: start on the frame, trimmed
                skip = t - start
            clip = clip[: int(pk * SR) + int(0.02 * SR)]  # a riser stops on its peak
        else:
            raise SystemExit(f"bad align '{align}' for {kind}")
        if start < 0:
            skip = max(skip, -start)
        if skip:
            clip = clip[int(skip * SR):]
            start += skip
        if not len(clip):
            continue
        fi = d.get("bed_in", 0) * SR if (dur and "bed_in" in d) else d["fade_in"] * SR / 1000
        fo = d.get("bed_out", 0) * SR if (dur and "bed_out" in d) else d["fade_out"] * SR / 1000
        if skip and align != "end":
            fi = max(fi, 0.01 * SR)
        clip = fade(clip, int(fi), int(fo))
        gain_db = (vo_ref + d["level"]) - l100 + c.get("gainDb", 0.0) + jitter + trim_db
        if "pan" in c:
            p = float(c["pan"])
        else:
            k = seen.get(kind, 0)
            p = d["pan"] + (d["spread"] * (1 if k % 2 == 0 else -1) if d["spread"] else 0.0)
        seen[kind] = seen.get(kind, 0) + 1
        gl, gr = pan_gains(p)
        clip = clip * undb(gain_db) * np.array([gl, gr], dtype=np.float32)
        s0 = int(round(start * SR))
        s1 = min(n_total, s0 + len(clip))
        if s1 > s0:
            bus[s0:s1] += clip[: s1 - s0]
        report.append({"frame": c["frame"], "t": round(t, 3), "kind": kind, "take": f, "align": align,
                       "start_s": round(start, 3), "len_s": round(len(clip) / SR, 3), "gain_db": round(gain_db, 1),
                       "pan": round(p, 2), "peak_dbfs": round(db(np.abs(clip).max()), 1), "note": c.get("note", "")})
    return bus, report


def speech_mask_from_words(words, n_total, gap=0.5):
    spans = sorted((w["start"], w["end"]) for w in words["words"])
    merged = []
    for s, e in spans:
        if merged and s - merged[-1][1] < gap:
            merged[-1][1] = max(merged[-1][1], e)
        else:
            merged.append([s, e])
    rate = 100
    m = np.zeros(int(np.ceil(n_total / SR * rate)) + 1)
    for s, e in merged:
        m[int(s * rate):int(np.ceil(e * rate)) + 1] = 1
    return m, rate, merged


def speech_mask_from_vo(vo, n_total, vo_lufs):
    """VO-keyed gate: 20 ms RMS above (VO loudness - 22 dB), held 300 ms (a sidechain key)."""
    rate = 100
    hop = SR // rate
    mono = vo.mean(axis=1)
    n = int(np.ceil(n_total / hop)) + 1
    rms = np.array([np.sqrt(np.mean(mono[i * hop:(i + 2) * hop] ** 2)) if i * hop < len(mono) else 0 for i in range(n)])
    m = (20 * np.log10(np.maximum(rms, 1e-9)) > vo_lufs - 22).astype(float)
    hold = int(0.3 * rate)
    for i in np.nonzero(m)[0]:
        m[i:i + hold] = np.maximum(m[i:i + hold], 1)
    return m, rate


def duck_curve(mask, rate, n_total, depth_db, pre=0.15, attack=0.08, release=0.45):
    """Gain (linear, per sample) that dips depth_db under speech: starts pre seconds early,
    attack/release are one-pole time constants in seconds, smoothed in dB."""
    shift = int(pre * rate)
    m = np.maximum(mask, np.concatenate([mask[shift:], np.zeros(shift)]))
    target = -depth_db * m
    g = np.zeros_like(target)
    aa, ar = np.exp(-1 / (attack * rate)), np.exp(-1 / (release * rate))
    for i in range(1, len(target)):
        a = aa if target[i] < g[i - 1] else ar
        g[i] = a * g[i - 1] + (1 - a) * target[i]
    t_ctrl = np.arange(len(g)) / rate
    t = np.arange(n_total) / SR
    return undb(np.interp(t, t_ctrl, g)).astype(np.float32)[:, None]


def loudnorm_json(path, af_prefix, target, tp, lra):
    p = run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af",
             f"{af_prefix}loudnorm=I={target}:TP={tp}:LRA={lra}:print_format=json", "-f", "null", "-"])
    txt = p.stderr
    return json.loads(txt[txt.rfind("{"): txt.rfind("}") + 1])


def master(premix, out_wav, target, tp_ceiling, lra=11, tp_margin=0.5):
    """Drive into a look-ahead true-peak limiter until the result sits at the target, then a
    two-pass loudnorm: pass 1 measures (ebur128), pass 2 applies loudnorm linearly.

    Doing the peak control first means loudnorm only trims a fraction of a dB and stays in
    linear mode: it silently falls back to dynamic re-compression when the trim would push
    the true peak over TP, or when the input LRA is above its LRA target."""
    tp_t = tp_ceiling - tp_margin
    lim_ceiling = tp_t - 0.2
    y, drive, gr = drive_into_limiter(premix, target, lim_ceiling)
    with tempfile.TemporaryDirectory() as td:
        limited = Path(td) / "limited.wav"
        write_wav(limited, y)
        # pass 1: measure with the ebur128 reference meter. loudnorm's own first-pass
        # integrated reading drifts ~0.5 LU from ebur128 on short, gappy programme (VO with
        # pauses), which would bias the linear gain; the delivery check uses ebur128.
        m1 = ebur128(limited)
        lra = max(lra, min(50, float(np.ceil(m1["LRA"] + 1))))
        af = (f"loudnorm=I={target}:TP={tp_t}:LRA={lra}:measured_I={m1['I']}:measured_TP={m1['TP']}:"
              f"measured_LRA={m1['LRA']}:measured_thresh={m1['thresh']}:offset=0:"
              f"linear=true:print_format=json,aresample=48000")
        p = run(["ffmpeg", "-hide_banner", "-nostats", "-y", "-i", limited, "-af", af, "-ar", 48000, "-c:a", "pcm_s24le", out_wav])
    txt = p.stderr
    m2 = json.loads(txt[txt.rfind("{"): txt.rfind("}") + 1])
    return {"pass1": m1, "pass2": m2, "drive_db": round(drive, 2), "limiter_max_gr_db": round(gr, 2)}


def level_vo(x, ratio, plr=11.5):
    """Dialogue levelling: gentle RMS compression (ratio, 6 dB knee, threshold 6 dB over the
    VO's loudness, ffmpeg acompressor), then the true-peak limiter `plr` dB over the
    loudness (driven so the loudness is unchanged). Catching plosive spikes on the VO itself keeps the master limiter nearly idle
    (-14 LUFS / -1 dBTP needs a peak-to-loudness ratio of 13 dB or less)."""
    if ratio <= 1:
        return x
    work = -20.0
    y = x * undb(work - integrated_lufs(x))
    with tempfile.TemporaryDirectory() as td:
        src, dst = Path(td) / "in.wav", Path(td) / "out.wav"
        write_wav(src, y)
        run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af",
             f"acompressor=threshold={work + 6:.1f}dB:ratio={ratio}:attack=6:release=120:knee=6:detection=rms:makeup=1",
             "-ar", SR, "-c:a", "pcm_f32le", dst])
        y = load_audio(dst)
    return drive_into_limiter(y, work, work + plr)[0]


def probe_video(path):
    info = json.loads(run(["ffprobe", "-v", "error", "-print_format", "json", "-show_streams", "-show_format", path]).stdout)
    v = next((s for s in info["streams"] if s["codec_type"] == "video"), None)
    if not v:
        raise SystemExit(f"{path} has no video stream")
    num, den = v["avg_frame_rate"].split("/")
    return v, int(num) / int(den), float(info["format"]["duration"])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video")
    ap.add_argument("--cues", required=True)
    ap.add_argument("--vo", help="voiceover WAV (omit for a VO-free piece)")
    ap.add_argument("--music")
    ap.add_argument("--words", help="words.json from align_voiceover.py: duck from word spans")
    ap.add_argument("--out", required=True)
    ap.add_argument("--stems", help="stems folder (default: <out>_stems)")
    ap.add_argument("--vo-lufs", type=float, default=-16.0)
    ap.add_argument("--vo-comp", type=float, default=2.5, help="VO compressor ratio (1 = off)")
    ap.add_argument("--vo-offset", type=float, default=0.0, help="VO start in seconds")
    ap.add_argument("--music-start", type=float, default=0.0, help="seconds into the music file")
    ap.add_argument("--music-rel", type=float, default=-9.0, help="music loudness vs VO, dB (before ducking)")
    ap.add_argument("--music-hpf", type=float, default=70.0, help="music high-pass Hz (0 = off)")
    ap.add_argument("--duck-db", type=float, default=9.0)
    ap.add_argument("--sfx-trim", type=float, default=0.0, help="global SFX level trim, dB")
    ap.add_argument("--target", type=float, default=-14.0)
    ap.add_argument("--tp", type=float, default=-1.0)
    ap.add_argument("--seed", type=int, default=0)
    a = ap.parse_args()

    video, out = Path(a.video), Path(a.out)
    stems = Path(a.stems) if a.stems else out.with_name(out.stem + "_stems")
    stems.mkdir(parents=True, exist_ok=True)
    sheet = load_json(a.cues)
    manifest = load_json(LIB / "manifest.json")

    # ---- boundaries: fail fast on mismatched inputs
    v, vfps, vdur = probe_video(video)
    if abs(vfps - sheet["fps"]) > 0.01:
        raise SystemExit(f"cue fps {sheet['fps']} != video fps {vfps:.3f}")
    cue_dur = sheet["durationFrames"] / sheet["fps"]
    if abs(cue_dur - vdur) > 1.5 / vfps:
        print(f"WARN cue sheet is {cue_dur:.3f} s, video is {vdur:.3f} s", file=sys.stderr)
    n_total = int(round(vdur * SR))

    # ---- VO (the level reference)
    vo = np.zeros((n_total, 2), dtype=np.float32)
    vo_l = None
    if a.vo:
        vo_raw = level_vo(load_audio(a.vo), a.vo_comp)
        vo_l = integrated_lufs(vo_raw)
        s0 = int(round(a.vo_offset * SR))
        seg = vo_raw[: max(0, n_total - s0)] * undb(a.vo_lufs - vo_l)
        vo[s0:s0 + len(seg)] = seg
        if s0 + len(vo_raw) > n_total:
            print(f"WARN VO runs {(s0 + len(vo_raw) - n_total) / SR:.2f} s past the picture; trimmed", file=sys.stderr)
        vo = fade(vo, 0, int(0.01 * SR)) if s0 + len(vo_raw) > n_total else vo

    # ---- SFX
    sfx, placed = place_sfx(sheet, n_total, a.vo_lufs, TakePool(manifest, a.seed), a.sfx_trim)

    # ---- music + ducking
    music = np.zeros((n_total, 2), dtype=np.float32)
    duck_info = None
    if a.music:
        mus = load_audio(a.music)[int(a.music_start * SR):]
        if not len(mus):
            raise SystemExit("--music-start is past the end of the music file")
        if a.music_hpf > 0:
            mus = sosfilt(butter(2, a.music_hpf, "highpass", fs=SR, output="sos"), mus, axis=0).astype(np.float32)
        mus = loop_to(mus, n_total, int(2.0 * SR))
        mus *= undb(a.vo_lufs + a.music_rel - integrated_lufs(mus))
        mus = fade(mus, int(1.0 * SR), int(min(2.0, vdur / 4) * SR))
        if a.words:
            mask, rate, spans = speech_mask_from_words(load_json(a.words), n_total)
            src = f"words.json ({len(spans)} speech spans)"
        elif a.vo:
            mask, rate = speech_mask_from_vo(vo, n_total, a.vo_lufs)
            src = "VO-keyed envelope gate"
        else:
            mask, rate, src = None, None, None
        if mask is not None:
            music = mus * duck_curve(mask, rate, n_total, a.duck_db)
            duck_info = {"source": src, "depth_db": a.duck_db}
        else:
            music = mus

    premix = vo + sfx + music
    for name, x in (("vo", vo), ("sfx", sfx), ("music", music), ("premix", premix)):
        write_wav(stems / f"{name}.wav", x)

    # ---- master, mux, verify
    mix_wav = stems / "mix.wav"
    margin = 0.5
    for attempt in range(3):
        mres = master(premix, mix_wav, a.target, a.tp, tp_margin=margin)
        run(["ffmpeg", "-v", "error", "-y", "-i", video, "-i", mix_wav, "-map", "0:v:0", "-map", "1:a:0",
             "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", 48000, "-ac", 2,
             "-t", f"{vdur:.6f}", "-movflags", "+faststart", out])
        meas = ebur128(out)
        if meas["TP"] <= a.tp and abs(meas["I"] - a.target) <= 0.5:
            break
        margin += 0.5
        print(f"retry master: measured I {meas['I']} TP {meas['TP']}; ceiling margin now {margin} dB", file=sys.stderr)

    v2, _, _ = probe_video(out)
    report = {
        "video": str(video), "out": str(out), "stems": str(stems),
        "vo_input_lufs": round(vo_l, 2) if vo_l is not None else None, "vo_lufs": a.vo_lufs, "music": a.music, "ducking": duck_info,
        "master": {"drive_db": mres["drive_db"], "limiter_max_gr_db": mres["limiter_max_gr_db"],
                   "premix_tp_db": round(true_peak_db(premix), 2), "pass1_ebur128": mres["pass1"], "normalization_type": mres["pass2"].get("normalization_type")},
        "measured": meas,
        "video_stream_copied": v2["codec_name"] == v["codec_name"] and v2.get("bit_rate") == v.get("bit_rate"),
        "placements": placed,
    }
    (stems / "report.json").write_text(json.dumps(report, indent=1), encoding="utf-8")

    print(f"{'frame':>5} {'t':>6}  {'kind':10} {'take':28} {'start':>7} {'gain':>6} {'pan':>5} {'peak':>6}  note")
    for r in placed:
        print(f"{r['frame']:5d} {r['t']:6.2f}  {r['kind']:10} {r['take']:28} {r['start_s']:7.3f} {r['gain_db']:6.1f} {r['pan']:5.2f} {r['peak_dbfs']:6.1f}  {r['note']}")
    print(f"VO {f'{vo_l:.1f} -> {a.vo_lufs} LUFS' if vo_l is not None else f'none (reference {a.vo_lufs} LUFS)'} | music: {Path(a.music).name if a.music else 'none'}"
          f"{' | duck ' + str(a.duck_db) + ' dB from ' + duck_info['source'] if duck_info else ''}")
    print(f"master: loudnorm two-pass, {mres['pass2'].get('normalization_type')}, drive {mres['drive_db']:+.1f} dB into the TP limiter (max GR {mres['limiter_max_gr_db']:.1f} dB)")
    print(f"MEASURED (ebur128 on {out.name}): I {meas['I']:.1f} LUFS | LRA {meas['LRA']:.1f} LU | TP {meas['TP']:.1f} dBTP"
          f"  -> {'PASS' if meas['TP'] <= a.tp and abs(meas['I'] - a.target) <= 0.5 else 'FAIL'}")
    print(f"video stream copied untouched: {report['video_stream_copied']} | stems: {stems}")


if __name__ == "__main__":
    main()
