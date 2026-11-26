# Validation: 8 briefs (Training 02, phase 8)

Each brief went through the upgraded studio end to end up to the storyboard, then got a **representative partial render**: the 1–2 scenes that best prove the strategy, built as real Remotion code in all 4 variants. Overview: `validation_overview.jpg` (one portrait-dark and one landscape-light still per brief).

**Honest scope:**
- No brief is a full production. Each has a complete brief, script, semantic pass and storyboard, plus 6–12 s of built scenes.
- There is no voiceover, so every timing is **estimated** from reading speed.
- No audio was made, and `qc_render.py` and the critic subagent were not run.
- Clips are half-resolution portrait-dark only.
- Approval gates were waived *for these tests only*, by the brief.
- Scores are the building agent's self-critique against `skills/motion-design-studio/workflows/quality-control.md`, not an independent review.

| # | Brief | Mode / layer | Label | Built | Compositions | Self-critique |
|---|---|---|---|---|---|---|
| 01 | Tech explainer: how a passkey replaces your password | Auto · B objects + A caption grammar | partial render (clip, unwatched) | S7–8, 8.9 s | `val1-signmatch-*` | 4 across lenses (timing estimated) |
| 02 | Cinematic short: the lighthouse's last night (no people) | Custom · B | partial render (clip) | S1 part, S4–5, 8 s | `val2-{night,dawn}-*` | 3–5; timing 3 |
| 03 | Product ad: "Loop" smart bottle (fictional) | Style-selected "premium product film" · B, true 3D | partial render (clip) | S3–4, 9.6 s | `val3-glowring-*` | S3 ≈ 4, S4 ≈ 3.5 |
| 04 | Science: why the sky is blue | Auto · B + first principles | partial render (clip) | S7–8, 9.9 s | `val4-sunset-*` | 3–4; light/objects/generic = 3 |
| 05 | Software/UI demo: "Tally" bill splitting (fictional) | Auto · B | partial render (clip) | S3–4, 9 s continuous | `val5-itemise-*` | 3.5–4.5 |
| 06 | History/documentary: Broad Street pump, 1854 | Style-selected documentary · B | partial render (clip) | S5–6, 12 s | `val6-pump-*` | 3–4 |
| 07 | Business/data: why churn compounds | Auto · B | partial render (stills) | S6–7, 12 s | `val7-fixcompound-*` | 3–4 |
| 08 | Abstract: attention is finite | Hybrid · B + first principles | partial render (clip) | S3–4, 10 s | `val8-yesno-*` | 3.5–4 |

Each folder holds `brief.md`, `script.md`, `semantic.md`, `storyboard.md`, `report.md` (label, strategy, critique, not-verified list, library gaps), `stills/` (10–20 viewed stills) and, where rendered, `test.mp4`. The code lives in `engine/src/validation/v<N>/` and `V<N>.tsx`.

## What the validation showed
- **No shared template.** Each brief chose a different visual grammar from its meaning:
  - a physical seal-and-stencil metaphor (01)
  - light as the only actor (02)
  - a 3D product with an anchor-locked match cut into UI (03)
  - a physics cross-section where colour is data (04)
  - one continuous UI shot (05)
  - a rostrum camera over an original map (06)
  - a chart whose axis stretches (07)
  - a zero-sum light field (08)

  Layer A's caption grammar was used only in 01, where the brief (a muted social explainer) called for it.
- **The semantic pass caught a factual trap (07).** The absolute gap between the churn curves narrows after month 27. The ratio is what compounds, so the script and the visual were changed.
- **Weakest areas:**
  - timing, which is unverified without a VO
  - light theme in places (06 dark map, 02 light night)
  - flat objects where the brief wants material (06 pump, 04 Earth)
  - landscape in-phone type size (05)

## Library backlog from validation (prioritised)
| Priority | Item | Asked for by |
|---|---|---|
| 1 | `MultiLineChart` (several series, animated domain, end labels) and a `UnitGrid` component | 07 |
| 1 | Dim-to-ink word build (`U-TXT-DIM-TO-INK-WORD-BUILD`) in `KineticHeadline`, or as `InkLine` (built locally in v8) | 03, 04, 08 |
| 1 | Light-beam text reveal (`U-FX-LIGHT-MASK-REVEAL`) as a component (local `InBeam` in v2) and an emissive-light primitive (local `LightField` in v8) | 02, 03, 08 |
| 1 | Token colour-mix helper (`mixColor`); written locally 4 times | 01, 02, 04, 08 |
| 2 | `estimateWords()` timeline helper for no-VO work; a statement or caption slot that doesn't need `words.json` | 01, 07 |
| 2 | `RouteMap`: entrance-scale overlay misalignment (**bug**), `children(proj)` overlay hook, styling props | 06 |
| 2 | `Cursor variant="touch"`, `phoneScreenRect()` export, `MorphCarry`, single-container state-morph component | 05 |
| 2 | `Environment`: `ground={false}` / exported `Grain`, grain above content, key light that can follow a scene light | 02, 04, 08 |
| 2 | `Callout` safe-area clamp and `maxWidth`; `ProgressRing` `outAt` and `centerNode`; `CameraRig` spring punch and world-to-screen helper | 01, 03, 06 |
| 3 | Generic lathe-product 3D object (local `Bottle3D`), Studio animated light, floor shadow for tall objects | 03 |
| 3 | CTA/end-card, shockwave ring, year ticker; `drip` cue kind | 03, 06 |
| 3 | Display weights hardcoded (TitleCard 700, QuoteCard 700/500); serif ships 400 only, so this gives faux bold | 06 |
| 3 | `formatNumber` exists twice with different signatures (DRY) | 07 |
| 3 | `mix.py` requires a VO; add an SFX/music-only path | 08, audio guide |

**Fixed after validation:** `labelPx()` floor raised from 22 to 26 px (studio minimum label size). Library docs now cite 110 verified pattern IDs, 78 `U-*` and 32 Layer A (`engine/src/components/library/COMPONENT_PATTERNS.json`). The earlier IDs were valid Layer A IDs; what was missing was the Layer B mapping.

**Tooling note:** parallel `remotion still` runs can panic on rspack's shared bundle cache. Retry, or render sequentially.
