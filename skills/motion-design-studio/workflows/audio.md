# Audio and sound design

Pipeline (all local, no paid APIs):
1. **Voiceover**: the user's ElevenLabs take → `scripts/align_voiceover.py` (faster-whisper word timings aligned to the approved script).
2. **Cues**: `engine/src/projects/<slug>/cues.ts` exports `getCues()` using the same `F` beats as the picture. Export with `npx tsx scripts/export-cues.ts <slug>` (run inside `engine/`) → `projects/<slug>/cues.json`.
3. **SFX library**: Earshot (MIT, code-generated, free for commercial use, no credit) renders the takes per cue kind into `assets/sfx/earshot/<kind>/` with `manifest.json`. Regenerate or extend with `python -P scripts/audio/sfx_library.py`. Earshot install: `pip install "earshot @ git+https://github.com/Leonxlnx/earshot"`. Don't install the unrelated PyPI package named `earshot`.
4. **Music** (optional): only licensed or user-supplied beds, or Openverse CC0 / CC BY / CC BY-SA via `python -P scripts/audio/openverse_fetch.py search|fetch` (NC and ND are rejected automatically). Every asset is logged in `assets/ledger.jsonl`, and CC BY credits go in `credits.md`. No Openverse music has met the bar yet, so the default is no music.
5. **Mix**: `python -P scripts/audio/mix.py <muted.mp4> --cues cues.json --vo voiceover.wav --words words.json [--music bed.wav] --out final.mp4 --stems <dir>`. VO-referenced levels, round-robin takes, equal-power pan, fades, music ducked under speech, two-pass master to **−14 LUFS / ≤ −1 dBTP**, picture stream-copied.

Taste
- Restraint: a few tactile ticks, one signature whoosh, texture only where the texture is the subject (frost, warmth). The video must also work muted.
- Sound lands on the visual event frame, which is already locked to the word.
- No cartoon effects, and no whoosh on every cut.

Not used, and why: VideoUse (it edits raw footage and needs paid ElevenLabs Scribe), the HeyGen media-use catalog (free-plan output is non-commercial), Real SFX (our cues are already frame-exact; keep it only as a fallback for scoring a finished MP4 with your own library).
