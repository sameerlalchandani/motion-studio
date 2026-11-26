# Voiceover (ElevenLabs) and timing

## Default: the user supplies the take
1. The script is approved.
2. The user picks a voice and generates the take in their own ElevenLabs setup, then drops `voiceover.wav` or `.mp3` into `projects/<slug>/`.
3. Validate: `ffprobe` the file (duration, sample rate, channels). Check for clipping (peak < −1 dBFS) and leading/trailing silence. Report any problem before aligning.

## Optional: generate through the API (only when the user asks)
- The key lives in the environment: `ELEVENLABS_API_KEY` (see `.env.example` at the repo root). Never print it, log it, commit it or put it in a URL.
- Use the voice ID and model the user names. Store the request settings (voice, model, stability, similarity) in `projects/<slug>/voice.json`, without the key.
- Prefer the *with-timestamps* endpoint when available. It returns character-level alignment from the TTS engine itself. Convert it to words and record `"source": "elevenlabs-alignment"`.

## Alignment
`python -P scripts/align_voiceover.py projects/<slug> [--audio file]` runs faster-whisper word timestamps aligned to the approved script and writes `words.json` + `alignment_report.md`.
- Whisper word times are **estimates (±~0.1 s)**. Say so. Each word carries whisper's `confidence`. Script words whisper didn't match are interpolated between matched neighbours, marked `interpolated: true`, and listed in the report ("check by ear"). Never hand-invent a timestamp beyond that.
- Read the report. Wording differences between script and take must be resolved (re-take, or update the script) before the storyboard is timed.

## What timing drives
`beats.ts` turns words into frames (`t.at("word", occurrence)`). Picture, captions, transitions and sound cues all read the same beats, so they cannot drift apart. Visuals usually **lead** the word by 0–3 frames.
