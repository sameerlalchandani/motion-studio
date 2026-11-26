"""Align a voiceover to its approved script and stage it for the engine.

Usage: python -P scripts/align_voiceover.py <project_dir> [--audio voiceover.wav] [--fps 30]

Reads  <project_dir>/script.md  (the text under '## Script (spoken)')
       <project_dir>/<audio>    (ElevenLabs export or placeholder; wav/mp3)
Writes <project_dir>/words.json         script words with start/end seconds + frames, plus pauses
       <project_dir>/alignment_report.md  where the speech differs from the approved script
       engine/public/projects/<slug>/voiceover.<ext>  copy for Remotion staticFile()
       engine/src/projects/<slug>/words.json          copy the composition imports

Method: faster-whisper word timestamps, then a difflib alignment of transcript tokens to
script tokens. Script words keep the script spelling (captions show the approved text);
unmatched script words get times interpolated between matched neighbours and are flagged.
"""
import argparse
import difflib
import json
import re
import shutil
import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parents[1]


def norm(t: str) -> str:
    return re.sub(r"[^a-z0-9']", "", t.lower().replace("’", "'"))


def script_text(md: str) -> str:
    m = re.search(r"^## Script \(spoken\)\s*\n(.*?)(?=^## |\Z)", md, re.S | re.M)
    if not m:
        raise SystemExit("script.md needs a '## Script (spoken)' section")
    return " ".join(m.group(1).split())


def load_pcm(audio: Path) -> np.ndarray:
    with tempfile.TemporaryDirectory() as td:
        wav = Path(td) / "a.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(audio), "-ac", "1", "-ar", "16000", str(wav)], check=True)
        with wave.open(str(wav)) as w:
            return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--audio", default="voiceover.wav")
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--model", default="small.en")
    a = ap.parse_args()
    proj = Path(a.project).resolve()
    slug = proj.name
    audio = proj / a.audio
    if not audio.exists():
        raise SystemExit(f"missing audio {audio}")

    script = script_text((proj / "script.md").read_text(encoding="utf-8"))
    s_tokens = script.split(" ")
    pcm = load_pcm(audio)
    duration = len(pcm) / 16000
    model = WhisperModel(a.model, device="cpu", compute_type="int8")
    segs, _ = model.transcribe(pcm, word_timestamps=True, beam_size=5, initial_prompt=script[:200])
    t_words = [w for s in segs for w in (s.words or [])]
    t_tokens = [norm(w.word) for w in t_words]

    sm = difflib.SequenceMatcher(a=[norm(t) for t in s_tokens], b=t_tokens, autojunk=False)
    times = [None] * len(s_tokens)
    diffs = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                w = t_words[j1 + k]
                times[i1 + k] = (w.start, w.end, round(w.probability, 2))
        else:
            heard = " ".join(w.word.strip() for w in t_words[j1:j2])
            diffs.append({"type": tag, "script": " ".join(s_tokens[i1:i2]), "heard": heard,
                          "at_s": round(t_words[j1].start, 2) if j1 < len(t_words) else None})
            if tag == "replace" and i2 - i1 == j2 - j1:  # same count: take heard timings, keep script spelling
                for k in range(i2 - i1):
                    w = t_words[j1 + k]
                    times[i1 + k] = (w.start, w.end, 0.0)

    # interpolate any untimed script words between timed neighbours
    for i, t in enumerate(times):
        if t is None:
            prev = next((times[k] for k in range(i - 1, -1, -1) if times[k]), (0.0, 0.0, 0))
            nxt = next((times[k] for k in range(i + 1, len(times)) if times[k]), (duration, duration, 0))
            times[i] = (prev[1], max(prev[1], nxt[0]), -1.0)

    words = []
    for i, (tok, (st, en, p)) in enumerate(zip(s_tokens, times)):
        words.append({"i": i, "text": tok, "key": norm(tok), "start": round(float(st), 3), "end": round(float(en), 3),
                      "startFrame": int(round(st * a.fps)), "endFrame": int(round(en * a.fps)),
                      "confidence": float(p), "interpolated": bool(p == -1.0), "sentenceEnd": tok.endswith((".", "!", "?", ":"))})
    pauses = [{"afterWord": i, "after": words[i]["text"], "at": words[i]["end"],
               "gap": round(words[i + 1]["start"] - words[i]["end"], 3)}
              for i in range(len(words) - 1) if words[i + 1]["start"] - words[i]["end"] >= 0.25]
    out = {"project": slug, "fps": a.fps, "audio": f"projects/{slug}/{audio.name}", "durationSec": round(duration, 3),
           "durationFrames": int(np.ceil(duration * a.fps)), "wordsPerMin": round(len(words) / duration * 60, 1),
           "script": script, "words": words, "pauses": pauses, "diffs": diffs}
    (proj / "words.json").write_text(json.dumps(out, indent=1, ensure_ascii=False), encoding="utf-8")

    rep = [f"# Alignment report — {slug}", "", f"Audio {audio.name}: {duration:.2f} s, {out['wordsPerMin']} wpm, {len(pauses)} pauses ≥0.25 s.", ""]
    if diffs:
        rep += ["## Speech differs from the approved script", "", "| type | script | heard | at |", "|---|---|---|---|"]
        rep += [f"| {d['type']} | {d['script']} | {d['heard']} | {d['at_s']} |" for d in diffs]
        rep += ["", "Whisper can mishear names/numbers; listen at those times before re-recording."]
    else:
        rep += ["Speech matches the approved script word for word."]
    low = [w for w in words if w["interpolated"]]
    if low:
        rep += ["", f"Interpolated timings (check by ear): {', '.join(w['text'] for w in low)}"]
    (proj / "alignment_report.md").write_text("\n".join(rep) + "\n", encoding="utf-8")

    pub = ROOT / "engine" / "public" / "projects" / slug
    src = ROOT / "engine" / "src" / "projects" / slug
    pub.mkdir(parents=True, exist_ok=True)
    src.mkdir(parents=True, exist_ok=True)
    shutil.copy2(audio, pub / audio.name)
    (src / "words.json").write_text(json.dumps(out, indent=1, ensure_ascii=False), encoding="utf-8")
    print(f"{len(words)} words, {duration:.2f}s, {len(diffs)} diffs, {len(pauses)} pauses -> {proj / 'words.json'}")


if __name__ == "__main__":
    main()
