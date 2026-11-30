# Loop: premium product film (20 s)

The first full production out of Training 02. It grew from validation brief 03, which planned all five scenes but only built S3 and S4.

**What it is.** A product ad for "Loop", a fictional smart bottle. It runs 20 s at 30 fps, uses supers only (no voiceover), and has a synthesised music bed plus Earshot sound effects.

**Plan:** `docs/validation/03-product-ad-loop-bottle/` holds the brief, script, semantic pass and storyboard.

**Code**
- `engine/src/projects/loop-film/`:
  - `Film.tsx`: S1, S2 and S5, plus the S3–S4 scenes reused from `validation/v3`
  - `beats.ts`
  - `cues.ts`
  - `index.tsx`
- Compositions: `loop-film-{portrait,landscape}-{dark,light}`.

**Sound**
- `bed.json` holds the chord spec, rendered by `scripts/audio/synth_bed.py`: long tones in D, with the lift at S5.
- `cues.json` is exported from `cues.ts` and mixed by `scripts/audio/mix.py`. That mix has no voiceover; `--vo` is now optional.

## Build

```powershell
cd engine
npx tsx scripts/export-cues.ts loop-film
npx remotion render loop-film-portrait-dark ../projects/loop-film/renders/raw_portrait-dark.mp4 --gl=angle --muted --codec=h264 --crf=17 --pixel-format=yuv420p --concurrency=3
cd ..
python -P scripts/audio/synth_bed.py projects/loop-film/bed.json --out projects/loop-film/renders/bed.wav
python -P scripts/audio/mix.py projects/loop-film/renders/raw_portrait-dark.mp4 --cues projects/loop-film/cues.json --music projects/loop-film/renders/bed.wav --music-rel -2 --out projects/loop-film/renders/loop-film_portrait-dark.mp4
python -P scripts/qc_render.py projects/loop-film/renders/loop-film_portrait-dark.mp4 --out projects/loop-film/renders/qc_portrait-dark
```

Delivered variant: portrait-dark. The other three variants are registered and type-check, but they haven't been rendered or reviewed. QC results and the critic pass are in `qc.md`.
