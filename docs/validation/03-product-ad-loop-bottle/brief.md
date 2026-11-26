# 03: Loop, a smart water bottle (product ad)

## Brief as given
Product advertisement, ~20 s, portrait + landscape. Fictional product "Loop": a smart water bottle whose cap glows to remind you to drink and tracks intake in an app. Premium, minimal, energetic ending with a call to action. Creative mode: Style-selected, "premium product film" (find the right genre/technique families in `GENRE_INDEX.md` / `TECHNIQUE_INDEX.md`). The bottle can be a stylised 2.5D or simple 3D object (`src/three` is available; use `--gl=angle` for stills if 3D). The brand is fictional: invent a restrained look from theme tokens.

## Validation conditions
- Validation run, N=3. Script and storyboard approval gates are **waived for this test only** (per `docs/validation/VALIDATION_BRIEF.md`). In a real job both gates would stop for the user.
- No voiceover was supplied or generated. The film is written to work muted, with on-screen supers carrying the words. Timing is reading-speed based and labelled **estimated (no VO)**.
- Deliverables: 4 variants (portrait/landscape × dark/light). The test renders 2 of the 5 scenes.

## Mode
**Style-selected: premium product film.** The style maps to two genre families in `GENRE_INDEX.md`:
- `product-ad` (23 clips): top patterns `U-TXT-HIERARCHY-STACK`, `U-COMP-MONO-CUTOUT-ONE-ACCENT`, `U-TRN-CARRIER-OBJECT-WIPE`, `U-TRN-DIVE-INTO-WINDOW`. Cut-driven (52%); "spend the one continuity move on the product reveal" (`TRANSITION_LIBRARY.md`).
- `3d-motion-product-viz` (47 clips): true 3D (81%), "orbit or swing to a hero angle, then a slow drift; lighting does the selling" (`CAMERA_AND_3D_MOTION_GUIDE.md` §7).
Technique families taken from `TECHNIQUE_INDEX.md`: **light-sweep** and **glow-pulse** (the cap's light is the product), **dolly-3d / orbit-rotation** (the hero object), **element-carry-over** (cap ring → app ring), **counter-roll** (intake readout), **kinetic-stack** for the supers.
What the style implies: fewer, slower, heavier moves; light changes are the main event; one emissive accent per scene; a serif/italic accent line (product ads 14%); the energy lift is saved for the ending.

## Layer choice: B only
Layer B (universal) because this is a product ad: `knowledge-base/INDEX.md` says never push Layer A's caption band, black stage or keyword boxes onto product-ad pieces. No Layer A device is used. No caption band; the supers are the only text.

## Reading of the brief
- **Hero object:** the bottle, true 3D (`src/three/Studio` lighting), because the product needs volume and the glow needs a surface to light.
- **The one idea:** the light on the cap is the reminder, and the ring of light is the same ring that fills in the app. The ring is the brand motif from start to finish.
- **Restrained look from tokens:** graphite body + soft-black cap on dark; warm stone body + ink cap on light; a single cold-blue glow for the reminder (water, calm), `ok` green only when the daily goal closes. No brand colour invented, no new tokens.
