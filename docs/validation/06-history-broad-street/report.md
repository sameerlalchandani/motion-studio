# 06 · Broad Street, 1854: validation report

## Label
**Partial render (clip).**
- Done: script, semantic pass, full storyboard (9 scenes).
- Built in the engine: storyboard scenes 5–6, 12.0 s, 360 frames. Stills checked in all 4 variants, plus one muted 540×960 MP4 of portrait-dark (`test.mp4`).
- Not a full production: no voiceover, no sound, no mix, `qc_render.py` not run.
- **Gates were waived for validation.** The user pre-approved the script and storyboard for this test only.

## Visual strategy
- **One hero object:** an original street-grid map of Soho, treated as a document under a rostrum camera. The camera tells the story:
  - it trucks along one street ("house by house");
  - it pulls back until the scattered marks read as one cluster (the signature move);
  - then it dives to the pump.
- **Colour marks a verdict:**
  - Marks are ink while they are just records. On "spot" they turn the danger colour, spreading outward from the pump.
  - Water and the pump use the cold colour. Nothing else is coloured.
- **Type:** Instrument Serif italic carries one headline per beat. It signals "archive" and keeps the story readable with sound off. Geist Mono carries dates. A date rail is the recurring motif from the first frame to the last.
- **How it differs from the other genres:**
  - No caption band, no keyword boxes, no 3D device, no UI chrome.
  - Documentary pacing: continuous shots of 2–8 s, slow pushes, a 2.5 s end hold, no call to action.
  - The map, the rail and the drawn pump were built for this content. No layout is shared with the tech or explainer validations.

## What was built
- `engine/src/validation/V6.tsx` registers `val6-pump-{portrait|landscape}-{dark|light}` (360 frames, 30 fps).
- `engine/src/validation/v6/` holds four files:
  - `beats.ts`: estimated word frames.
  - `soho.ts`: the original geometry. Blocks, Golden Square, houses, illustrative per-house death counts that fall off with distance from the pump, the brewery frontage left empty as in the record, and unlit pumps.
  - `Scene.tsx`: layouts per aspect, camera keys, death marks, distance rings, a callout that tracks the pump through the camera, the pin-to-pump carry, and the rail.
  - `Pump.tsx`: an original ink drawing of a generic street pump, tokens only.
- **Library used:** RouteMap, fitProjection, CameraRig/rigAt, Timeline, Callout, carryRect, Environment, ContactShadow, TextFx MaskRise/TrackIn/Cut.
- **Code rules:** all animation is frame-pure (seeded random), with no hardcoded colours or fonts.
- **Typecheck:** `npx tsc --noEmit` passes.

## Stills checked (all 10 viewed)
- portrait-dark f50, f150, f215, f352
- landscape-light f50, f150, f215, f352
- portrait-light f300
- landscape-dark f180

Plus a 3-frame strip from `test.mp4`.

**Fixed after viewing:**
1. Portrait plate too small, with dead space under it. Rebalanced the layout and set the wide view to zoom 1.12.
2. Callout label ran off the left edge (x < 60). Moved it.
3. The handle crossed the headline on its exit. The pump drawing is now clipped to the plate.
4. The handle lift finished after the last frame. The anticipation moved 8 frames earlier, so it lands on "removed".
5. The opening close-up was nearly empty. The camera truck moved closer to the pump and the reveal starts earlier, so the stacks of marks read by frame 50.

## Self-critique (quality-control lenses)
| Lens | Score | Why |
|---|---|---|
| Readability | 4 | Serif headlines are 92–96 px and callouts 28–34 px. The street name has a halo so it reads over the marks. Two things fall under the 26 px rule in landscape: rail dates and pin labels are 23.6 px. |
| Timing | 3 | Word frames are estimated at 2.6 words/s. Events land on their words in that estimate (ripple on "spot", pin on "pump", lift on "removed"), but none of it is checked against a real voice. |
| Hierarchy | 3.5 | One hero per beat. The scene 5 hold shows headline, rings, pin, callout and street label together, which is one element too many. The callout's dot also doubles the pin. |
| Variety | 4 | The camera goes truck, pull-back, slow push, dive, with no move repeated back to back. Every headline uses MaskRise, which is the stated motif. |
| Safe areas | 4 | Portrait text stays inside x 60–940 and y 200–1540, though the rail's lower label ends at about y 1530. Landscape stays inside the safe area. |
| Both themes | 3.5 | Light reads as a paper map and is the stronger theme. In dark, the pure-black streets look like a UI map, and the pump looks like an icon. |
| Objects | 3 | The map works as an illustration. The pump is a clean line drawing, not a believable cast-iron object. |

**Next fixes, in order:**
1. Archival texture in dark (warm-tinted streets, hatching).
2. An engraved, hatched pump.
3. Remove the duplicated dot (callout dot or pin halo).
4. Re-time everything to a real voiceover.

## Not verified
- **Audio:** none exists (no VO, cues or mix), so loudness and peak were not measured.
- **Full-length timing:** only scenes 5–6 are built.
- **QC:** `qc_render.py` and the critic subagent were not run.
- **The clip:** only portrait-dark at half scale, checked with 3 frames.
- **Daily death counts:** for the scene 7 chart, only 143 deaths on 1 Sep and 12 on 8 Sep were confirmed.
- **Per-house counts on the map** are illustrative, not Snow's data.

## Library gaps and bugs
1. **Bug in RouteMap.** The entrance scale (1.04 → 1) applies to the SVG only, so HTML labels and any overlays are misaligned for the first 24 frames. Worked around with `at={-40}`.
2. **RouteMap has no overlay hook.** Its padding is internal (`labelPx × 1.5`), so overlays have to copy the projection by hand. It needs a `children(proj)` render prop or a `pad` prop.
3. **RouteMap styling is fixed.** Land fill and stroke can't be changed, unlit pins are always muted dots, pins can't take their own tone, and there are no street labels.
4. **CameraRig has no zoom factor or world-to-screen helper.** `focus()` and `screenOf()` were written locally. The roll handling had to rotate before translating to match CSS.
5. **ElementCarry's scale mode forces `overflow: hidden`.** `carryRect` was used directly instead.
6. **Callout sizes its label to the frame edge, not the safe area.** It needs a `maxWidth` prop.
7. **Timeline clips labels near the ends of its axis.** Its dates are also below 26 px in landscape.
8. **Display weights are hardcoded** (found by reading the code, not by rendering). TitleCard uses 700, and QuoteCard uses 700/500. Instrument Serif ships only 400, so documentary pieces would get faux bold.
9. **Missing pieces:** a year-ticker component, a dim-to-ink text line, and a `drip` cue kind.
10. **Render environment.** Parallel agents sharing the rspack cache caused a panic on one still ("Transaction already in progress"). A retry fixed it. Stills took about 1 minute each.

## Sources
Facts were checked against:
- UCLA's John Snow site: https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_e.html
- The MSU Snow archive: https://johnsnow.matrix.msu.edu/
- CDC MMWR 2004: https://www.cdc.gov/mmwr/preview/mmwrhtml/mm5334a1.htm
- Wikipedia: https://en.wikipedia.org/wiki/1854_Broad_Street_cholera_outbreak

The citations are also in `script.md`.

*(Report text written by the validation agent. Saved to disk by the lead session because subagent writes of `report.md` were blocked.)*
