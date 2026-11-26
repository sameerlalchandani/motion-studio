# Install

Two options. Both run on **Windows 11 first** (tested), and macOS/Linux where noted.

## Requirements
| Tool | Version | Why |
|---|---|---|
| Node.js | 20+ (tested 22) | Remotion engine |
| Python | 3.11+ (tested 3.13) | alignment, audio mix, QC, analysis scripts |
| FFmpeg + ffprobe | 6+ (tested 9.0) on PATH | probing, mixing, QC |
| Git | any; Git LFS optional | repo |
| GPU | optional | 3D scenes render with `--gl=angle` (Windows); `--gl=swangle` works without a GPU, slower |
| Claude Code | current | runs the skill |

## A. Lightweight install (default, ~70 MB + node_modules)
Everything needed to **make videos**: skill, engine, components, knowledge base (both layers), indexes, analyses, scripts. No source videos are needed at runtime.

```powershell
git clone https://github.com/<owner>/ai-motion-design-studio.git
cd ai-motion-design-studio
cd engine; npm ci; cd ..
python -m pip install -r requirements.txt
copy .env.example .env    # optional; only for API voiceover generation
```
Install the skill for Claude Code (pick one):
- **Per project:** open Claude Code in the repo root. The skill lives at `skills/motion-design-studio/`. Ask Claude to read `skills/motion-design-studio/SKILL.md`, or copy it as below.
- **User-wide:** copy the folder to `%USERPROFILE%\.claude\skills\motion-design-studio\` (macOS/Linux: `~/.claude/skills/`). The skill uses paths relative to the repo root, so run Claude Code from the repo.

Check it works (reproducibility checks):
```powershell
cd engine; npx tsc --noEmit
npx remotion still gallery-a-kinetic-headline-portrait-dark ..\tmp\check.png --frame=60 --scale=0.5
cd ..; python -P scripts/check_autoae_records.py
python -P scripts/check_universal_patterns.py
```
All four must pass (the still must render without errors).

## B. Full install (adds the source collections, ~1.7 GB)
Adds the original reference videos, extracted frames and per-frame metrics. You need these only to **re-run or extend the analysis**, not to make videos. Both sources are third-party works shared privately with the owner. They are never committed and never redistributed.

```powershell
# Layer A: 44 speedy_devv reels (~730 MB + ~130 MB derived)
python -P scripts/fetch_speedy.py --folder <id from reference-library/speedy_devv/SOURCE.md>
python -P scripts/preprocess_reference.py reference-library/speedy_devv

# Layer B: 1,085 AutoAE template previews (~720 MB + ~140 MB derived)
python -P scripts/fetch_autoae.py --workers 6
python -P scripts/preprocess_autoae.py --workers 4    # frames/ + motion CSVs; below-normal priority
python -P scripts/inventory_autoae.py                 # re-verifies sizes, SHA-256, duplicates
```
Verify the checksums: `cd reference-library/autoae && sha256sum -c checksums.sha256` (Git Bash). Same for `speedy_devv`.

## What is and isn't in the repo
| In git | Not in git (fetch or regenerate) |
|---|---|
| skill, engine source, fonts (OFL), CC0 HDRIs, Earshot SFX (MIT, generated) | `engine/node_modules` (`npm ci`) |
| knowledge base A + B, pattern JSON, indexes, guides | reference videos, frames, audio, transcripts (full install) |
| 1,085 Layer B analysis records + per-clip metric JSON; 44 Layer A analyses + shot logs | per-frame motion CSVs (`preprocess_*`) |
| manifests, checksums, Drive listings, scripts | renders (`projects/*/renders`, re-render from code) |
| `.env.example` | `.env` (your keys) |

## Troubleshooting
- **`npx remotion still` hangs or is black on 3D:** add `--gl=angle` (Windows GPU) or `--gl=swangle` (no GPU).
- **Output is `yuvj420p`:** keep PNG frame capture (`engine/remotion.config.ts`); JPEG gives full-range colour.
- **PC gets slow during analysis or rendering:** lower `--workers` / `--concurrency`. The analysis scripts already run at below-normal priority on Windows.
- **`python -I` can't find packages:** use `python -P` (keeps user site-packages, still ignores the current dir).
- **faster-whisper errors on a file path:** the aligner passes PCM arrays; update faster-whisper if you call it directly.
- **gdown quota errors on fetch:** wait an hour and re-run. Finished files are skipped.
