"""Extract audio and transcribe reference reels with word timestamps.

Usage: python -I scripts/transcribe_reference.py <ref_root> [video_numbers...]

Outputs per video NNN:
  audio/video_NNN.wav                       16 kHz mono
  analysis/data/video_NNN_transcript.json   words with start/end (faster-whisper, estimated)
  analysis/data/video_NNN_audio.json        pauses between words + audio transients (possible SFX)
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel


def extract(video: Path, wav: Path):
    wav.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-ac", "1", "-ar", "16000", str(wav)], check=True)


def transients(wav: Path, hop=0.01):
    """Spectral-flux onsets. Loud sharp onsets are often SFX (whooshes, clicks), but speech also triggers them."""
    with wave.open(str(wav)) as w:
        sr = w.getframerate()
        x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    n, h = 1024, int(sr * hop)
    frames = np.lib.stride_tricks.sliding_window_view(x, n)[::h] * np.hanning(n)
    spec = np.abs(np.fft.rfft(frames, axis=1))
    flux = np.maximum(np.diff(np.log1p(spec), axis=0), 0).sum(axis=1)
    rms = np.sqrt((frames ** 2).mean(axis=1))
    thr = np.median(flux) + 3 * np.std(flux)
    peaks = [i for i in range(1, len(flux) - 1) if flux[i] > thr and flux[i] >= flux[i - 1] and flux[i] >= flux[i + 1]]
    out, last = [], -1.0
    for i in peaks:
        t = (i + 1) * hop
        if t - last > 0.08:
            out.append({"t": round(t, 2), "strength": round(float(flux[i] / thr), 2), "rms": round(float(rms[i + 1]), 4)})
            last = t
    return out


def main(root: Path, nums):
    model = WhisperModel("small.en", device="cpu", compute_type="int8")
    data = root / "analysis" / "data"
    data.mkdir(parents=True, exist_ok=True)
    for num in nums:
        name = f"video_{num:03d}"
        wav = root / "audio" / f"{name}.wav"
        extract(root / "videos" / f"{name}.mp4", wav)
        # Pass samples directly: avoids PyAV decode-version mismatches.
        with wave.open(str(wav)) as wf:
            pcm = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768
        segs, info = model.transcribe(pcm, word_timestamps=True, vad_filter=False, beam_size=5)
        words, segments = [], []
        for s in segs:
            segments.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip()})
            for w in s.words or []:
                words.append({"w": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2), "p": round(w.probability, 2)})
        text = " ".join(s["text"] for s in segments)
        dur = info.duration or 1
        pauses = [{"after": words[i]["w"], "at": words[i]["end"], "gap": round(words[i + 1]["start"] - words[i]["end"], 2)}
                  for i in range(len(words) - 1) if words[i + 1]["start"] - words[i]["end"] >= 0.25]
        (data / f"{name}_transcript.json").write_text(json.dumps(
            {"video": name, "model": "faster-whisper small.en int8 (timestamps are estimates)",
             "duration_s": round(dur, 2), "words_per_min": round(len(words) / dur * 60, 1),
             "text": text, "segments": segments, "words": words}, indent=1))
        (data / f"{name}_audio.json").write_text(json.dumps(
            {"video": name, "pauses_ge_250ms": pauses,
             "transients_note": "Spectral-flux onsets; strong ones not aligned with word starts are likely SFX. Estimate, not ground truth.",
             "transients": transients(wav)}, indent=1))
        print(f"{name}: {len(words)} words, {len(pauses)} pauses", flush=True)


if __name__ == "__main__":
    r = Path(sys.argv[1])
    main(r, [int(n) for n in sys.argv[2:]] or list(range(1, 45)))
