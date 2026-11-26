# 02 · Cinematic lighthouse: validation report

**Label: partial render (clip).**
- **Built as real Remotion code:** two of five scenes. S1 is partly built (the night window). S4 (from f630) and S5 are built in full (the dawn window).
- **Checked:** stills in all four variants, plus one muted 8 s clip of the dawn test in portrait-dark (`test.mp4`, 540×960, 30 fps, 240 f, yuv420p).
- **Storyboard only:** S2 and S3.
- **No audio** was made.

**Gates:** the script and storyboard gates were **waived by the user for this validation only** (VALIDATION_BRIEF.md). In a real project the studio would have stopped twice.

## Files
- `brief.md`, `script.md`, `semantic.md`, `storyboard.md`, `stills/` (20 PNGs at 0.5 scale), `test.mp4`
- **Code:**
  - `engine/src/validation/V2.tsx` registers 8 compositions: `val2-{night,dawn}-{portrait,landscape}-{dark,light}`.
  - `engine/src/validation/v2/` holds `timeline.ts` (one global 900 f timeline), `beam.ts`, `layout.ts`, `palette.ts`, `World.tsx`, `Lines.tsx` and `Lighthouse.tsx`.
  - The test compositions are windows onto the global timeline: night = f0–120, dawn = f630–870.
- **Library used:** `ParallaxLayers`, `Particles`, motion lib curves. All colours are mixes of theme tokens.
- **Typecheck:** `npx tsc --noEmit` passes.

## Visual strategy
**Light is the only actor.**
- **Before dawn**, the text needs a light source to exist. The beam unfurls along "The light still turns.", so the words appear in reading order only where it falls. Each word keeps an afterglow once lit.
- **The signature move is the handoff.** The lamp winds down and stops, pointing at a point on the horizon (frame 0 already points there). Then it goes out, and the dawn rises at that exact point, with a glitter path on the water.
- **After that**, light has no source, so the last line simply darkens into place word by word, in italic.
- **Type roles:** serif is the story's voice. Mono is the machine's clock, and it leaves when the machine stops.

**Why it differs from the other genres:**
- No caption band, no cards, no diagrams, no counters and no UI.
- One cut in 30 s and no CTA.
- No flash, even though the cinematic corpus uses one, because the brief is calm.
- The world is a custom 2.5D environment (sky, sea, silhouette, volumetric beam) instead of components on a stage.
- The type is a result of the light rather than a layout.

## Self-critique (workflows/quality-control.md)
Self-scored from the stills and the clip strip. The separate critic subagent pass was **not** run.

| Criterion | Score | Why |
|---|---|---|
| Readability | 4 | Contrast measured from tokens: held line on the dark night 9.0:1, final line at dark dawn 9.4:1, light held line on the night wash 4.4:1, light final line 14.7:1, dark stamp 6.3:1. The light stamp measured 3.0:1 with `textMuted`, so it switched to `text`; it's now 4.4:1, just under 4.5 for a 26–32 px label. Half-lit words mid-reveal are intended. |
| Timing | 3 | The reveal crosses the line in about 0.8 s and reads as a sweep. The lamp goes out smoothly (checked on a 4-frame strip). The last line is fully inked at f809, then holds 3.0 s. All timing is estimated: there's no music or VO, and the full 30 s (S2/S3) is unbuilt. |
| Hierarchy | 4 | One hero per beat: beam → line, then lamp → horizon point → line. The stamp is small and muted. |
| Variety | 4 | In the test: light-mask reveal vs. dim-to-ink vs. mono hard cuts, and a slow push vs. a long pull-out. Across the whole piece it's planned only. |
| Safe areas | 5 | Landscape lines span x ≈ 730–1560, inside the 120–1800 safe area. Portrait lines span x ≈ 454–890 and y ≈ 570–700, inside the safe area. The stamp sits at safe.y0 + 20–30. Only decorative wave crests enter the IG bottom bar. |
| Both themes | 4 | The light theme is its own world: an ink-wash night where the beam is paper showing through, then a paper morning over a deep-blue ink sea. It's weaker in two places: the light night reads as a stormy dusk, and its handoff glow is subtler than in dark. |

**Weak spots a critic would likely flag:**
- The wave crests are evenly dashed and look slightly graphic.
- The tower is a flat silhouette. That's intentional, but FEEDBACK.md warns that flat objects read as placeholders.
- In portrait, the upper ~40% is open sky.
- After the stop, the opposite (left) beam stays faintly visible until the lamp dies, which slightly splits attention from the handoff.

**Fixed after looking at stills:**
- A hard edge on the flare.
- The rock's straight base.
- A reveal that ran too fast (retimed).
- A light-theme night that was too pale.
- The light stamp at 3:1 contrast.

**Stills checked (20):**
- night-landscape-dark: f0, f30, f46, f100
- dawn-landscape-dark: f15, f60, f110, f170, f230
- night-portrait-dark: f46, f100
- dawn-portrait-dark: f60, f230
- night-landscape-light: f46, f100
- dawn-landscape-light: f60, f110, f230
- night-portrait-light: f46
- dawn-portrait-light: f230

## Not verified
- **Audio:** no SFX or bed was made, `cues.ts` wasn't written, and nothing was mixed or measured for loudness. Sync is only planned.
- **QC:** `qc_render.py` and the critic subagent weren't run.
- **Unbuilt:** the full 30 s pacing, S2 (truck, glints), S3 (dive, rack-focus blur, probe pass), and the f540 anchor-locked cut. Only the anchored camera framing exists in code.
- **Motion:** seen only in portrait-dark. The other three variants were checked as stills.
- **Full resolution:** nothing was rendered at full scale, so render time is unknown.

## Library gaps and bugs
No library bugs were found. Gaps:
1. **`Environment` always paints an opaque ground,** so it can't add grain or vignette over a custom world. Copied locally as `Grain` in `World.tsx`. Suggest a `ground={false}` option or an exported `Grain`.
2. **No token colour-mix helper** (only `alpha()` exists) **and no sky or atmosphere tokens.** A local `mixC`/`rgba` was written in `palette.ts`, and every sky colour was derived from existing tokens.
3. **No component for text revealed by a light beam,** although `U-FX-LIGHT-MASK-REVEAL` is a signature pattern. The local `InBeam` (a cone-shaped mask times a fade along its length) could be reused. It's also a candidate pattern note for FEEDBACK.md: "beam reveal with afterglow".
4. **`ParallaxLayers` has no per-layer blur,** which S3's rack focus needs.
5. **`wrapText` gives no word positions,** so a local canvas `measure` was added for word centres.
6. **A negative `Sequence from` works well for test windows onto a global timeline.** Worth documenting in `production.md`.

*(Report text written by the validation agent. Saved to disk by the lead session because subagent writes of `report.md` were blocked.)*
