# Report: validation 04, "Why is the sky blue?"

## Label
**Partial render (clip).** What exists:
- Script, semantic pass and storyboard for all 8 scenes (about 29.5 s).
- Scenes 7–8 (the sunset payoff, 296 frames, about 9.9 s) built as Remotion code in all 4 variants.
- 10 stills, all viewed.
- One muted MP4 of the test scenes in portrait-dark at 0.5 scale: `test.mp4`, 540×960, 30 fps, yuv420p, 296 frames.

Scenes 1–6 are storyboard only. **Both approval gates (script and storyboard) were waived by the user for this validation only.**

## Files
- `docs/validation/04-science-blue-sky/`: `brief.md`, `script.md`, `semantic.md`, `storyboard.md`, `stills/` (10 PNGs), `test.mp4`
- `engine/src/validation/V4.tsx`: compositions `val4-sunset-{portrait,landscape}-{dark,light}`
- `engine/src/validation/v4/`:
  - `world.ts`: geometry per aspect, the spectrum, the 1/λ⁴ maths and the molecules
  - `beats.ts`: estimated frames
  - `Sunset.tsx`: the scene
- No other file was touched. `npx tsc --noEmit` passes.

## Visual strategy
**One world.** A single cross-section carries the whole explanation: a curved Earth, an atmosphere shell that thins with height, molecules drawn as dots, the sun, and "you". The camera dives into it and pulls back out instead of cutting.

**Light as waves.** Light is drawn as five waves. Their spacing is proportional to the real wavelength, and they all travel at the same speed.

**Geometry and colour come from the physics.** Where the ray meets the shell sets how much air the light crosses. Each strand fades by Beer–Lambert with (680/λ)⁴.

**Signature move: the bundle.** It unbraids in scene 2 and is stripped in scene 8.

**Colour is the data.** The five meaning tokens stand in for the spectrum.

**Why it differs from the other genres:**
- There's no caption band, keyword box, stat card or UI frame.
- The hero is a physical process, not a product or a number.
- The camera follows physical subjects (the sun's arc, the attenuation sweep) rather than a cursor or a card.
- The text is one headline, replaced in place on the ground.
- Timing comes from distance and physics, not from a beat grid: the sun is heavy and slow, and the waves move at a constant speed.

## Where first principles replaced the collection
The collection has 2 science clips, and its one science pattern (`U-OBJ-PIVOT-OSCILLATION-LOOP`) doesn't fit.
- **Built from first principles:**
  - waves as sine strands with a travelling phase
  - the white braid splitting into the spectrum
  - re-radiation as scatter bursts, with forward and back about twice as strong as sideways
  - the live point where the ray meets the shell
  - 1/λ⁴ transmission
- **Taken from the collection:** the structure and camera grammar, all from the DIA, DATA, CAM and STORY families. The pattern IDs for each scene are in `storyboard.md`.

## Self-critique (against `workflows/quality-control.md`; scenes 7–8 only, judged from the stills and a 1 fps strip; scores out of 5)
| Question | Score | Why |
|---|---|---|
| 1. Opening grabs | n/a (3 for the excerpt) | The excerpt starts mid-piece. Frame 0 does move: the waves travel and scatter flashes fire. The hook scene isn't built. |
| 2. Story easy to follow | 4 | One world throughout. The ray visibly swings and lengthens, the noon ghost gives the comparison, and the sweep shows the stripping. Risk: the sweep can suggest the light changes over time rather than along the path. |
| 3. Typography | 4 | Clear hierarchy and no collisions in any checked frame. Landscape labels sit at the 26 px floor. |
| 4. Light, gradients, shadows | 3 | The atmosphere fade, warm pool and sun halo are intentional. But `Environment`'s key light stays upper left while the real light source, the sun, is low on the right at sunset. The light-theme warm pool still reads slightly pink mid-shell. |
| 5. Objects convincing | 3 | Honest diagram objects that suit a cross-section, but the Earth has no material and no limb light. |
| 6. Transitions | 4 | No cuts in the excerpt; the headline swap and the bracket retract are motivated. Scene-to-scene transitions outside 7→8 aren't built. |
| 7. Pacing | 4 | Sun arc 46 f, sweep 72 f, and a 1.6 s end hold that stays alive. All timing is estimated. |
| 8. Portrait designed, light considered | 4 / 3 | Portrait is recomposed, not cropped: a larger Earth, the sun's arc fills the sky, and the headline sits on the ground. Its top ~35% is quiet in scene 8. The white sun on the paper ground is the weakest element. |
| 9. Generic or AI-looking | 3 | No default glows and no even staggers. But the six-ray scatter bursts can read as decorative sparkles. Next pass: faint expanding wavefront arcs. |

- **Safe areas:** all text is inside the safe area in both aspects. One flag: in portrait the sunset sun sits in Instagram's right button column.
- **Contrast:** estimated from the tokens, not measured.
- **Overall:** both scenes are "good, not studio-grade". Questions 4, 5 and 9 need fixing before delivery.

## Not verified
- **Timing and audio:** there's no voiceover, so all timing is **estimated at 2.9 words/s**. Audio sync, the sound cues and the mix are untested.
- **QC:** `qc_render.py` wasn't run, and no critic subagent reviewed the render.
- **Not built or rendered:** scenes 1–6, the full-length timing, the transitions between scenes, and MP4s of the other 3 variants.
- **Contrast:** not measured.
- **Light-theme mid-sweep:** frame f150 was checked only in landscape.

## Library gaps and bugs found
1. **No spectrum or wavelength token.** In the light theme, `meaning.energy` (#8C5800) reads brown, so the graphics used `meaningBox(m).stroke` instead.
2. **No helper to mix token colours.** `mixHex` was written locally.
3. **`KineticHeadline` has no dim-to-ink mode,** which scene 1 needs (`U-TXT-DIM-TO-INK-WORD-BUILD`).
4. **No measurement bracket, wave strand or scatter-burst component.** All three were written locally (`Bracket`, `Beam`, `BurstG`) and are candidates for `library/diagram`.
5. **`Callout` accepts only meaning colours,** so a neutral observer marker was drawn locally.
6. **`Environment`'s light can't follow the scene.** Its tint pools drift on seeded positions, and its key light can't track a scene light source. The sunset glow couldn't be anchored to the horizon (an SVG gradient was used instead), and the key light couldn't move to the sun.
7. **The library READMEs' pattern IDs don't resolve.** All 73 references (for example `DIA-BAR-COUNT`, `CAM-TRUCK-PAN`) are missing from `PATTERN_INDEX.json` and from the family files' aliases. There's no mapping from component to `U-*` pattern. *(Lead-session check: this was partly wrong. Those IDs are valid Layer A IDs in `knowledge-base/style-index.json`, not `PATTERN_INDEX.json`. The real gap was the missing `U-*` mapping. The library READMEs now cite 110 verified IDs (78 `U-*` + 32 Layer A), and `COMPONENT_PATTERNS.json` maps every component.)*
8. **Environment issue, not a library bug:** `remotion still` intermittently fails with an rspack panic or a persistent-cache lock error, probably from parallel bundling. The agent retried until each file updated, and every still in `stills/` comes from the final code.

## Stills checked (all viewed)
- Portrait-dark: `pd-f0`, `pd-f70`, `pd-f150`, `pd-f280`
- Landscape-light: `ll-f0`, `ll-f70`, `ll-f150`, `ll-f280`
- Portrait-light `pl-f200` and landscape-dark `ld-f200`, both caught mid headline rise
- Also checked: a full-resolution crop of portrait-dark f280 and a 1 fps strip of `test.mp4`

**Fixes made after looking at the stills:**
- The sunset bracket was on the wrong side and collided with "you".
- Scatter bursts were drawing into the ground.
- The strands dipped below the surface; they now converge into the eye.
- Portrait had dead space, and the sun was cropped after the camera push. Recomposed, and the push changed.
- The warm glow read as a blob. It's now an ellipse along the path.
- The fading was too weak to read. τ went from 0.8 to 1.0, keeping the 1/λ⁴ ratios.

*(Report text written by the validation agent. Saved to disk by the lead session because subagent writes of `report.md` were blocked.)*
