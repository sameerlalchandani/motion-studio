# Storyboard: Why is the sky blue?

Status: **approved for test** (the storyboard gate was waived by the user for this validation only). Every time below is **estimated (no VO)** at 2.9 words/s (`script.md`). Global frames are at 30 fps. Scenes 7–8 are built (`engine/src/validation/v4/`). For those two scenes the frames below are the ones in the code; local frame 0 is global 588.

## Direction block
- **Mode:** Intelligent Auto. **Layer:** B only (see `brief.md`). Layer A's caption band and keyword boxes are not used.
- **Register:** explainer, calm. Curves: `C.heavy` for big objects and camera (sun, push), `C.drift` for camera trails and colour changes, `C.reveal` for type and scatter rays, `C.land` for small arrivals, `LIB['inOut.sine']` for meaning changes (sweep, sky recast). Rhythm: one world, few cuts. Moves, not cuts, carry the sync (the educational row of `TRANSITION_LIBRARY.md`: 0.5–0.7 transitions per clip, most of them continuity).
- **Type:**
  - Display: Schibsted Grotesk 600/800, for explainer authority (`TYPOGRAPHY_MOTION_GUIDE.md` explainer row). Emphasis comes from weight, and from colour only where the colour *is* the meaning.
  - Labels: Instrument Sans 600, calm and precise ("you").
  - Measurements: Geist Mono 500 ("noon", "sunset", "450 nm"). Labels follow the 26–34 px rule (`labelPx`).
- **Meaning colours:** in this piece the meaning colours carry the **spectrum itself**, so colour is the data:
  - violet = `brand`, blue = `cold`, green = `ok`, yellow-orange = `energy`, red = `danger`.
  - Dark uses `theme.meaning`. Light uses `theme.meaningBox(m).stroke`, the brighter graphic tone of the same token, because light `energy` (#8C5800) reads brown as a light colour.
  - The sky tint is `cold` at noon and `energy`/`danger` near the horizon at sunset. Text emphasis uses at most two meaning colours per scene (scene 8: `cold` for "Blue", `danger` for "Reds / oranges"). The five strand colours are the subject, not decoration.
- **Theme notes beyond tokens:**
  - Dark: the Earth is `surfaceRaised`, the sun core is `text` (white).
  - Light: the Earth is `groundDeep` (warm paper ground), and the sun core is `surface` with a `hairline` ring so a white sun reads on paper.
  - The air shell is drawn at 0.20 (dark) and 0.16 (light) of `cold`, and the warm pool at 0.32 / 0.24.
- **Depth:** flat 2D with 2.5D camera (`CameraRig`). The world gives the depth cues: atmosphere density fades with height, molecules are denser near the ground, and the key light comes from the upper left. True 3D would cost render time without explaining more.
- **Hero object:** the **light bundle**. Five sine strands, wavelength drawn ∝ real λ (410, 450, 530, 580, 680 nm × 0.075 px/nm), all travelling at the same speed (2.4 px/frame), because light of every colour moves at c.
- **Signature move:** *the bundle unbraids* (scene 2: white beam fans into five waves) and *is stripped* (scene 8: short strands fade by 1/λ⁴ along the sunset path). Used twice, on purpose.
- **Captions:** no burned-in word captions. Inventing word timestamps without a VO is banned, and Layer A's band isn't this genre. Muted viewing is carried by one short **headline per beat** (screen-space, top in landscape over the ground, on the ground in portrait) and diagram labels. Full SRT captions are added on the platform at delivery.
- **Sound approach:** VO-led, with a soft airy drone bed ducked under the VO. One `tick` per measured label, `shimmer` very sparingly on scatter (low, band-limited), a `warm` swell on the sunset payoff. No impact hits; the tone is curiosity, not drama.

---

### Scene 1: The question
- Passage: hook. Narration: "Why is the sky blue?"
- Time: 0.00–2.00 s (frames 0–60) · basis: estimated (no VO)
- Visual idea: too close to read. A drifting field of dots, some flashing blue, pulls back until it is the sky shell over a curved Earth. Meaning served: hook · abstract idea (question).
- Composition:
  - Portrait: the field fills the frame, then the shell settles across y≈900–1080 with the question on the ground below (y≈1300).
  - Landscape: the field fills the frame, then the shell arcs across the lower half and the question sits over the Earth body at left (x 120, y≈836).
- Elements: molecules (seeded dots), shell gradient, Earth, `KineticHeadline` (dim-to-ink variant: words pre-ghosted at 30 %, lifted on their estimated word frames).
- Animation:
  - f0: motion on frame 0. The camera is at z≈+900 with 6° roll, and blue scatter flashes are already firing.
  - f0–34: pull-back to rest, `LIB['out.expo']` with roll to 0 (most of the scale change is early).
  - f6, 16, 22, 33, 44: question words reach full ink.
  - f44: "blue" weight 800 in `cold`.
- Camera: pull-out with roll, because curiosity comes first and context second.
- Transition in / out: in, cold open; out, the camera is now wide and the sun is already in frame above. Scene 2 is born from it (no cut).
- Audio: `drone` bed from f0; `swish-soft` f2 (pull-back).
- Patterns:
  - `U-CAM-CLOSE-TO-CONTEXT-PULLBACK`: an illegible macro becomes the subject, the hook move for "curiosity first". Changes: dots instead of type, and the roll settles on a curved horizon.
  - `U-TXT-DIM-TO-INK-WORD-BUILD`: the question reads as spoken. Changes: estimated word frames until a VO exists.
- Implementation: `CameraRig` (z, roll), `KineticHeadline`, world from `v4/world.ts` (shared with scenes 6–8). New code: a dim-to-ink mode (a library gap; `KineticHeadline` only mask-rises).

### Scene 2: White is every colour
- Passage: turn. Narration: "Sunlight looks white, but it carries every colour."
- Time: 2.00–5.15 s (frames 60–155) · estimated (no VO)
- Visual idea: one tight white braid from the sun. On "every colour" it unbraids into five waves that part on mirrored paths. Meaning served: setup→turn · transformation.
- Composition:
  - Portrait: the sun upper left; the braid runs diagonally down to centre, and the fan opens downward.
  - Landscape: the sun at left; the braid runs right, and the fan opens across the width.
- Elements: sun, bundle (lanes at 0 px spacing = braid, then the full lane spacing), five small `Callout`-free colour ticks (no labels yet).
- Animation:
  - f60–82: braid travels from the sun (draw-on, `C.land`).
  - f100 ("every"): `anticipate()` squeeze of the braid (−5 % width, 5 f).
  - f105–125: lanes spring apart (`springTo` damping 0.8, on the lane offset transform only) with `react(i)` uneven offsets, red first because it is the largest wavelength.
  - f125–155: drift.
- Camera: locked (after scene 1's pull-out, stillness lets the split read).
- Transition in / out: continuity from scene 1. Out: dive into the fan (scene 3).
- Audio: `pop` f105 (soft, the split); `shimmer` f108 at −12 dB.
- Patterns:
  - `U-DIA-SIGNAL-FAN-OUT`: one input becomes many. Changes: no word smear; calm tone, so the fan is `C.land`, not out.expo. With five outputs it clears the "fewer than 4" exclusion.
  - `U-LOGO-SPLIT-INTO-SIBLINGS` (principle only): copies emerge from behind on mirrored paths.
- Implementation: `Beam` from `v4/Sunset.tsx` with an animated `lane` (already a prop in the world model). First principles for the braid (no collection pattern draws white light as a braid of waves).

### Scene 3: Colour is wavelength
- Passage: explanation. Narration: "Each colour is a wave: blue is short, red is long."
- Time: 5.15–9.00 s (frames 155–270) · estimated (no VO)
- Visual idea: dive into the fan until two strands, blue and red, fill the frame on a shared baseline. Brackets measure one crest-to-crest each. Meaning served: explanation · comparison.
- Composition:
  - Portrait: blue strand at y≈760, red at y≈1160, both full-width; brackets above each; mono labels.
  - Landscape: strands stacked at y≈380 / 700 across 1600 px; labels at the right end.
- Elements: two strands (the others dim to 15 %), two measurement brackets, `Callout` ×2 ("blue · 450 nm", "red · 680 nm").
- Animation:
  - f155–176: dive (`C.whip`, scale 1 → 4.2 about the fan's centre).
  - f182 ("blue"): blue bracket draws (`C.land`, 10 f), label `MaskRise`.
  - f206 ("red"): red bracket, label.
  - f220–270: waves keep travelling at the same speed, so the viewer sees red crests arrive less often.
- Camera: dive, because the spacing is too small to read in the wide.
- Transition in / out: in, the dive (continuity); out, molecules drift in between the strands (scene 4 is born inside this frame).
- Audio: `whoosh` f155 (dive, −6 dB); `tick` f182, f206 (labels).
- Patterns:
  - `U-CAM-DIVE-TO-DETAIL-RETURN`: this small thing is the one that matters. Changes: the return is deferred to scene 6's pull-back.
  - `U-DIA-SUBJECT-CALLOUT-TETHERS`: labels point at the exact part (one wavelength).
- Implementation: `CameraRig`, `Callout`, `Beam`. New: a measurement bracket (`Bracket` in `v4/Sunset.tsx`; candidate for the library).

### Scene 4: Same molecule, two verdicts
- Passage: explanation. Narration: "Air molecules scatter short waves far more than long ones."
- Time: 9.00–12.50 s (frames 270–375) · estimated (no VO)
- Visual idea: one molecule (a dot) sits in both strands' path. The red wave passes it almost untouched; the blue wave makes it flash and re-radiate thin blue rays in all directions, forward and back ~2× sideways (1 + cos²θ). Meaning served: explanation · cause and effect.
- Composition:
  - Portrait: the molecule at centre (540, 960), red passes above, blue below.
  - Landscape: the molecule at (960, 540); strands left to right.
- Elements: molecule (`surfaceRaised` dot, ring), strands, scatter rays (`BurstG`).
- Animation:
  - f278 ("molecules"): more dots drift in (`C.land`, `react(i)`).
  - f300 ("scatter"): the blue crest meets the molecule; the flash + six rays grow (`C.reveal`, 14 f) and repeat every ~10 f while blue passes.
  - f330 ("long"): one red crest passes with a single faint ray (honest: red scatters too, ~5× less).
- Camera: locked with a 2.5 px breath (it follows scene 3's dive, and nothing moves twice).
- Transition in / out: born inside scene 3's frame; out, rays retract into the molecule, which becomes the base of the blue bar (element carry).
- Audio: `shimmer` f300 −14 dB (scatter); nothing on red (silence is the verdict).
- Patterns:
  - `U-DIA-BINARY-VERDICT-BY-PHYSICS`: same input, physical verdict. Changes: "passes vs scatters" instead of attract/reject; no bounce.
  - **First principles:** the dipole re-radiation pattern.
- Implementation: `BurstG` (`v4/Sunset.tsx`), `Beam`. Candidate new library item: `ScatterBurst`.

### Scene 5: About five times
- Passage: proof. Narration: "Blue scatters about five times more than red."
- Time: 12.50–15.75 s (frames 375–473) · estimated (no VO)
- Visual idea: five bars, violet to red, heights (680/λ)⁴ = 7.6, 5.2, 2.7, 1.9, 1.0. The shape *is* the law. Neutral first, then blue's bar takes its colour and "≈ 5×" lands against red's 1×. Meaning served: proof · statistic.
- Composition:
  - Portrait: horizontal bars (rows) at y 700–1300, values at the caps.
  - Landscape: vertical bars centred, the counter top right.
- Elements: `BarChart` (5 bars, `highlight` = blue, tones = the spectrum meanings), `Counter` "≈ 5×" (mono, unit muted).
- Animation:
  - f375: molecule carry → blue bar base.
  - f380–420: bars cascade (`react(i)`, `C.land`, one felt landing, no visible bounce).
  - f405 ("five"): the blue bar recasts from neutral to `cold` (1–3 f, linear) and the counter rolls 1 → 5.2, shown as "≈ 5×".
- Camera: locked.
- Transition in / out: in, element carry from the molecule; out, the bars collapse back into dots and the camera pulls out (scene 6).
- Audio: `tick` ×5 (bars, rising pitch); `impact` f405 at −10 dB (soft, one per key number).
- Patterns:
  - `U-DATA-BAR-CASCADE-GROW`: ranked quantities read as they arrive. Fewer than 8 bars, so fine in portrait.
  - `U-DATA-VERDICT-TINT`: colour delivers the verdict after a neutral beat.
- Implementation: `BarChart`, `Counter` from `components/library/data`.

### Scene 6: Blue from every direction
- Passage: payoff 1. Narration: "So blue fills the sky, reaching you from every direction."
- Time: 15.75–19.60 s (frames 473–588) · estimated (no VO)
- Visual idea: pull back to the whole cross-section: noon sun overhead, the bundle straight down to "you", and molecules all around flashing blue. Short blue paths stream from those molecules into "you" from many angles. The shell tints `cold`. Meaning served: payoff · process.
- Composition: the world of scenes 7–8 at its noon state (see the stills `pd-f0`, `ll-f0`), with a headline: "Blue comes from everywhere."
- Elements: world (shell, molecules, Earth), `Beam` (noon), `BurstG`, packet dots on paths, the "you" marker + label.
- Animation:
  - f473–520: pull-back (`C.heavy`); bars → molecules.
  - f520: the "you" marker cuts in.
  - f530–580: 10–12 blue packets travel from molecules to "you" (linear speed: constant speed reads as flow); the shell tint rises (`LIB['inOut.sine']`).
- Camera: pull-out (the reverse of scene 3's dive; the return completes `U-CAM-DIVE-TO-DETAIL-RETURN`).
- Transition in / out: continuity. Out: same world, same framing; only the sun moves (scene 7).
- Audio: `swish-soft` f473; `drone` swells +2 dB.
- Patterns:
  - `U-STORY-PULL-BACK-TO-WHOLE`: the destination after the details.
  - `U-DIA-PACKETS-FLOW-ALONG-EDGES`: direction of flow says who receives.
  - `U-FX-COLOUR-RECAST`: the same shell now means "sky".
- Implementation: world + `Beam` + `BurstG` (built); the packet paths are new code (simple dots on lines).

### Scene 7: More air at sunset (BUILT)
- Passage: turn 2. Narration: "At sunset, the light crosses much more air."
- Time: 19.60–22.77 s (global 588–683; local 0–95) · basis: estimated (no VO)
- Visual idea: the sun arcs to the horizon and the sun→you ray swings with it. Its stretch through the air lengthens and is measured live against a ghost of the noon length. Meaning served: turn · comparison.
- Composition:
  - Portrait: observer at (170, 1080) on a large Earth (R 1300) whose limb falls away to the right. The sun's arc runs from (170, 420) to the horizon at (936, 1080) and fills the sky. The headline sits on the ground at y 1300.
  - Landscape: observer at (470, 720); the sun travels from (470, 176) to (1650, 720) across the width. The headline sits over the Earth body at (120, 836). Each layout uses its own frame; neither is cropped from the other.
- Elements: `Environment` (cold pool → warm pools), shell gradient, ~160/230 molecules, Earth, noon `Bracket` + ghost (dashed), live `Bracket`, `Beam`, sun + dashed arc trace, observer marker, labels "you" / "noon" / "sunset" (`MaskRise`), `KineticHeadline`.
- Animation:
  - f0–12: noon bracket draws (`C.land`); "noon" mask-rises at f4.
  - f4: headline "At sunset, light crosses much more air" (word rise, `C.reveal`; "more air" weight 800).
  - f12–58: sun arcs (`C.heavy`, a heavy object over a long distance). The ray and its live bracket follow every frame. The noon bracket stays as a ghost at 35 % (`C.linear`, 10 f).
  - f18–78: sun core warms from white toward `energy` (`C.drift`).
  - f62 ("more"): "sunset" label rises.
  - f89: headline exits (`C.leave`).
  - f103–115: brackets and labels retract (`C.leave`); the arc trace dims to 40 %.
- Camera: `CameraRig` lean with the sun, f10–62: x +50 / z +30 (landscape), x +30 / z +30 (portrait), `C.heavy`, breath 2.5 px. The camera follows the moving subject.
- Transition in / out: in, scene 6's world untouched (continuity); out, the same frame; the sweep starts on the same beam.
- Audio: `swish-soft` f12 (the sun moves, −8 dB); `tick` f62 ("sunset" label).
- Patterns:
  - `U-DIA-DIRECT-VS-DETOUR-PATH` (principle, adapted): same endpoint, two routes, honest lengths. Its "neutral comparison" exclusion is honoured: no scribble, no good/bad colouring, only length.
  - `U-DIA-SOURCE-TO-DESTINATION-LINK`: sun → you stays linked while the link changes.
  - **First principles:** the ray–shell intersection (a quadratic) sets the live in-air length. No pattern measures a path that changes with an angle.
- Implementation: `engine/src/validation/v4/` → `world.ts` (geometry, 1/λ⁴), `beats.ts` (estimated frames), `Sunset.tsx` (scene). Library: `Environment`, `CameraRig`, `KineticHeadline`, `MaskRise`, `labelPx`. No assets; no licences needed.

### Scene 8: Blue scatters out, reds make it through (BUILT)
- Passage: payoff 2 + ending. Narration: "The blue is scattered out along the way. Reds and oranges make it through."
- Time: 22.77–29.50 s (global 683–884; local 95–296) · basis: estimated (no VO)
- Visual idea: a sweep runs the in-air path from where the light enters to "you". Behind it each strand fades at its own 1/λ⁴ rate, so violet and blue drain first and flash out as scatter rays at molecules, and green thins. Yellow and red reach "you", which warms, and the low sky recasts warm. Meaning served: payoff · transformation.
- Composition: same as scene 7. The two-line headline replaces scene 7's in place. Portrait 3 lines (y 1300–1520); landscape 2 lines (y 836–950).
- Elements: as scene 7, plus the sweep glint, `BurstG` events (24 positions, colour picked by source × 1/λ⁴ × light remaining), warm elliptical pool clipped to the shell, observer ring.
- Animation:
  - f101 ("blue"): "Blue scatters out." rises; "Blue" in `cold`.
  - f111–183: the sweep (`LIB['inOut.sine']`). Strand opacity behind it = exp(−(680/λ)⁴·s) for red-relative τ = 1.0. At "you": red 37 %, yellow 15 %, green 7 %, blue 0.5 %, violet 0.05 %. A burst fires as the sweep passes each event, then calmer repeats every 38–68 f at half strength (the living hold).
  - f184 ("Reds"): "Reds and oranges make it through." rises in `danger`.
  - f186–236: the sky recasts warm (`inOut.sine`); the sun moves 45 % toward `danger`.
  - f188–206: "you" warms; one ring expands once (`out.expo`, 26 f).
  - f248–296: final hold (1.6 s). The waves keep travelling, molecules drift and scatter flashes continue.
- Camera: trails the sweep toward "you" (f111–183, `C.drift`, half the push x), then a gentle push to "you" (f186–270, `C.heavy`: landscape x −40 / y +10 / z +120, portrait x +20 / y +20 / z +110). The arrival is a push, not a cut.
- Transition in / out: in, the same frame as scene 7; out, end on a hold (explainer end-hold 1.5–2.5 s, `STORYTELLING_AND_PACING_GUIDE.md`).
- Audio: `shimmer` at −16 dB on the first 4 bursts only; `warm` swell f186 (40 f); `drone` fades from f262.
- Patterns:
  - `U-DATA-TREND-PHASE-COLOUR`: colour marks the phases along a line (here the line *is* the light).
  - `U-STORY-MANY-TO-ONE` (adapted, many → few): abundance narrows to the survivors.
  - `U-FX-COLOUR-RECAST`: the sky's colour changes its meaning.
  - `U-CAM-RIDE-DRAW-TIP-REVEAL` (light use): the camera trails the moving front, then settles.
  - **First principles:** Beer–Lambert transmission with Rayleigh's 1/λ⁴, and scatter colour sampled by remaining intensity.
- Implementation: as scene 7 (`Sunset.tsx`: `Beam` gradient stops per strand, `sunsetBursts`, `Bracket`). Compositions `val4-sunset-<portrait|landscape>-<dark|light>`, 296 frames.

---

## Variety check (as built and planned)
| Scene | Camera | Text | Layout | Transition |
|---|---|---|---|---|
| 1 | pull-out + roll | dim-to-ink question | world wide | cold open |
| 2 | locked | none | beam diagonal | continuity |
| 3 | dive | mono measures | two strands stacked | dive |
| 4 | locked + breath | none | single molecule | born inside |
| 5 | locked | counter | bars | element carry |
| 6 | pull-out | headline + "you" | world wide | pull-back |
| 7 | lean with sun | headline rise | world wide | continuity |
| 8 | trail + push | headline replaced in place | world wide | continuity → end hold |

Scenes 6–8 share the world on purpose; it is the persistent set for the payoff. Their camera moves differ (pull-out → lean → trail + push).
