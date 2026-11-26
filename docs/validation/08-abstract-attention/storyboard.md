# Storyboard: "Attention is finite" (approved for this test only; gate waived)

All timing is **estimated (no VO)**: reading speed, 30 fps, 630 frames (21.0 s). **[FP]** = first-principles decision (no collection evidence). Scenes 3 and 4 are built as the representative test (`val8-yesno-*`, test f0 = piece f228).

## Direction block
- **Mode:** Hybrid: restrained kinetic typography (TXT) + an abstract light metaphor (FX/COMP/STORY/TRN). Compatible because both obey one law: things become visible by receiving light. Words get it when they're read; lights get it when they're chosen.
- **Layer:** B only. Layer A's caption band, keyword boxes and punchy cuts belong to narrated tech reels; `INDEX.md` forbids them on abstract pieces.
- **Register:** premium + calm. Fewer, slower, heavier moves; curves `C.heavy` (camera), `C.reveal` (words), `C.drift` (settles, breath), `C.leave` (exits, absorbed motes), `inOut.sine` (light draining). No springs, no pops, no overshoot. Scenes run 3.4–5.4 s. That is slower than the measured abstract beat (2.16 s) on purpose **[FP]**: the calm register follows the cinematic hold data (1.9 s holds), and the thin abstract set (13 clips, mostly logo/tech) shouldn't set the pace of a reflective piece.
- **Type:** **Instrument Serif 400 + italic** for display and text. An editorial serif gives a human, reflective voice, and its fine strokes match the hairline light. Italic is the only emphasis channel (`yes`, `no`, `this`): luminance already *means* attention, and Instrument Serif has no bold. No mono, because there are no numbers. Sizes from the typography guide's scale: setup lines 73 px portrait / 77 px landscape; the thesis 112 / 111 px (≈1.5×).
- **Meaning colours:** **none, deliberately [FP].** Attention is colourless; brightness is the only variable, so a meaning colour would add a second channel and dilute the rule. Light uses theme tokens only: core `text`, dark halo `keyLight` (the room's own light), light-theme bleed `shadowRgb`, the settled word `textMuted`.
- **Theme:** dark = emissive points in a night room; the Environment key light gathers above the chosen light as it takes the budget. **Light is art-directed as ink, not inverted [FP]:** the same quantity reads as ink presence on paper (a dense drop with a tight warm bleed; dimmed things fade to pale dots). Light on a bright ground can't glow (`U-FX-LIGHT-MASK-REVEAL` lists bright grounds as unsuitable). A white "lit paper" pool was tried in the test and dropped because it banded.
- **Depth:** 2.5D. Flat light layers inside `CameraRig` (perspective push), defocus on the non-chosen lights during the push. True 3D was rejected: the subject is light and quantity, not an object, so 3D adds render cost without explaining anything.
- **Hero object:** the field of seven lights that share one budget. **The rule is in the code:** each other light drains on its own schedule and the chosen one's share is `1 − Σ others`, so it can never brighten unless something dims **[FP]**.
- **No light outside the budget [FP]:** no ambient particles, decorative glows or bloom on type. An uncounted light would break the rule (this is why the library's `Particles` is deliberately unused).
- **Signature move:** **the transfer.** On "yes" the chosen light draws light from the other six along soft, curved threads of motes, and they dim as it brightens (S3). It's echoed small once (S4, one ember gives its last light) and once as the loop seam (S5).
- **Sound approach (designed, not built):** music-led, no VO. A soft sustained pad (`drone` bed, in 0.8 s) under the whole piece; one `shimmer` at the S3 transfer (the signature sound, gain −3); one `swish-soft` on the S4 push; **silence as the cue** for the ember going out (the pad drops ~6 dB for 0.4 s on "something else"); the pad resolves on the loop seam. Note: `mix.py` needs `--vo`, so a no-VO piece has no supported mix path yet (gap).
- **Captions:** none. The type *is* the content, so a caption band would duplicate it.
- **Continuity:** one world, one continuous shot (a oner). No cuts. Each scene is born from the last.

---

### Scene 1: This
- Passage: P1 (hook) Narration: none (on-screen) "You only have so much of *this*."
- Time: 0.0–3.4 s (f0–102) · basis: estimated (no VO)
- Visual idea: one light, the whole budget, breathing. The word "this" points at it. Meaning served: hook · abstract idea.
- Composition: portrait: the light at the field's future centre (0.55 W, 0.37 H); the line centred below at ~0.6 H, 1 line at 73 px (fits 880 px). Landscape: the light at 0.58 W, 0.39 H; the line centred under it at 0.62 H, one run.
- Elements: one light (`LightField` with a single share = 1), `InkLine` (dim-to-ink), `Environment`.
- Animation: f0 the light is already present and breathing (radius ±2.5 % on seeded noise), so something moves at frame 0. f4 line ghosts in at 13 % ink. Words lift to ink on f8 / 16 / 24 / 32 / 40 / 48 / 58 (`C.reveal`, 7 f, 0.05 em rise). On "this" (f58, italic) the light gives one slow swell (+6 % radius over 18 f, `C.drift`) as if acknowledged. Hold f62–90 with breath. f90–102 light leaves the words in reading order (`C.leave`, `react` offsets).
- Camera: `CameraRig` locked with 2.5 px seeded breath. The hook is the question "so much of what?", not a camera move.
- Transition in / out: in: none (frame 0 = loop seam from S5). Out: continuity; the light itself becomes S2.
- Audio: f0 `drone` bed in (0.8 s). No hit on the hook (calm register).
- Patterns: `U-OBJ-IDLE-HERO-LOOP` ("breathing gradient orb" variation: the subject is alive while you read). Changed: no rotation; breath on seeded noise, never a sine loop. `U-TXT-DIM-TO-INK-WORD-BUILD`: the motif for every line. Changed: paced by reading (~0.27 s/word), not a VO, and used for *meaning* (words receive light).
- Implementation: test components `v8/LightField.tsx`, `v8/InkLine.tsx`; `Environment`; `CameraRig` (library). No assets.

### Scene 2: Spread thin
- Passage: P2 (setup) Narration: "Spread it thin, and everything glows a little."
- Time: 3.4–7.6 s (f102–228) · basis: estimated (no VO)
- Visual idea: the one light divides into seven weaker lights; the total stays the same. Meaning served: setup · abstract idea (a distribution).
- Composition: portrait: the seven drift from the centre to a loose, asymmetric constellation in 0.16–0.83 W × 0.26–0.55 H; text moves to the editorial lower-left (x 0.093 W, y 0.665 H), two lines ("Spread it thin," / "and everything glows a little."). Landscape: the constellation uses the width (0.13–0.88 W × 0.18–0.6 H), so spreading reads as *distance*; text lower-left at 0.083 W, 0.705 H.
- Elements: `LightField` (7 lights), `InkLine` ×2, `Environment`.
- Animation: f104 on "Spread": six copies leave the source on radial headings (60° apart, the pattern's ring-node step), then bend off to their asymmetric rest points (x on `C.land`, y on `C.heavy` via `arc()`, so the paths curve). The source's share falls from 1 to 1/7 *as* they leave (computed: source = 1 − Σ copies) **[FP]**, so the eye sees division, not multiplication. Copies are dimmer than the original was. f110–170 words lift (Spread 110, it 118, thin 126, and 140, everything 148, glows 160, a 170, little 176). Hold to 222 with each light drifting on its own seeded wiggle.
- Camera: slow pull-out (`C.heavy`, f104–170, k 1.12 → 1.0) to keep the spreading field in frame.
- Transition in / out: in: born from S1's single light. Out: continuity; the field stays and S3 acts on it (the S2 text leaves by dimming, f210–226).
- Audio: none. The pad carries it; seven pops would contradict "calm".
- Patterns: `U-LOGO-RADIAL-MULTIPLY` ("point splits into ring nodes": one becomes a system). Changed: the ring breaks into an asymmetric constellation, and the source visibly shrinks so it means *division of a fixed amount*. `U-CAM-PULLOUT-KEEPS-PACE` (camera widens to keep up with something growing). Changed: slower, `C.heavy`.
- Implementation: needs a `split` phase added to `v8/field.ts` (source share = 1 − Σ copies; positions via `arc()`). Not built in the test.

### Scene 3: Yes (built)
- Passage: P3 (reveal / turn) Narration: "Say *yes* to one thing, / and everything else dims."
- Time: 7.6–12.2 s (f228–366; test f0–138) · basis: estimated (no VO)
- Visual idea: one light takes, the six give. You see the cause: threads of light leave each of the others and are absorbed by the one. Meaning served: reveal · transformation (redistribution).
- Composition: portrait: same constellation as S2 (one continuous world, a stated motif); chosen at (0.548 W, 0.375 H); text lower-left, 73 px, two lines (line 2 spans ~800 px of the 880 safe width). Landscape: chosen at (0.583 W, 0.389 H) with lights across the width; text lower-left, 77 px. Landscape's width makes the far lights' threads longer and slower (duration from distance), so the drain visibly ripples outward.
- Elements: `LightField` (7 lights + motes), `InkLine` ×2, `Environment` (key light follows the chosen light), `CameraRig` (breath only).
- Animation (test frames; piece = +228):
  1. f4 line 1 ghosts; Say 8 · *yes* 16 · to 25 · one 32 · thing, 40 (`C.reveal`, 7 f).
  2. f20 (4 f after "yes": the word causes it) the transfer starts. The six sources are ranked nearest first and start at `react(rank, 2.2)` = +0/4/10/17/24/33 f (never even). Each sends 4 motes, 7 f apart with seeded jitter, on bent quadratic paths (seeded bulge ±0.35). Travel time comes from distance (`dur(d, 1.9)`, ~25–35 f) on `C.leave`: they leave gently and accelerate into the light that absorbs them. Each mote has an 8-sample trail, so it reads as a thread, not a dot.
  3. Each source drains (`inOut.sine`) over its own mote window, to 25 % of its share. The chosen one is `1 − Σ others` (to ≈ 79 %). Its radius ∝ √share (area ∝ light), so it grows ~2.3×. Halo and room bloom scale with it.
  4. f20–80 the Environment key light slides toward the chosen light (`C.drift`).
  5. f54 line 2 ghosts; and 60 · everything 68 · else 79 · dims. 88. f98–124 "dims." settles from `text` to `textMuted` (`C.drift`): the word does what it says.
  6. Hold f124–146: chosen light breathes, every light drifts.
- Camera: locked (breath 2.5 px). The light moves, not the camera, so the cause stays legible.
- Transition in / out: in: continuity from S2. Out: continuity into the S4 push.
- Audio: piece f248 `shimmer` (gain −3), the one signature sound; it starts with the first motes.
- Patterns: `U-COMP-ACCENT-AMONG-IDENTICALS` ("one item activates while the others fade": the choice itself; activation on `C.heavy`). Changed: activation is a share of light, not a tint. `U-TRN-CONVERGE-INTO-ONE` (many flow into one). Changed: only light travels; the sources stay put as embers, because they must remain visible as the cost. `U-STORY-MANY-TO-ONE` ("others fade to grey instead of leaving").
- Implementation: `engine/src/validation/v8/{field.ts, LightField.tsx, InkLine.tsx, Video.tsx}`; library `Environment`, `CameraRig`, `lib/motion` (`react`, `dur`, `C.*`, `wiggle`, `noise1`, `rand`). No assets.

### Scene 4: Every yes is a no (built)
- Passage: P4 (payoff) Narration: "Every *yes* is a *no* to something else."
- Time: 12.2–17.6 s (f366–528; test f138–300) · basis: estimated (no VO)
- Visual idea: we move closer to the yes; the rest falls out of focus; the thesis is set large; on "something else" one ember goes out and its last light joins the yes. Meaning served: payoff · quote/claim.
- Composition: portrait: the push lands the chosen light at (0.5 W, 0.28 H); the thesis centred in three stacked lines from 0.55 H ("Every *yes*" / "is a *no*" / "to something else."), 112 px. Layout tested so no ember sits behind the type. Landscape: the chosen light lands in the left third (0.27 W, 0.48 H); the thesis runs in the right column (x 0.45 W) on two lines ("Every *yes* is a *no*" / "to something else."), 111 px. Landscape uses its width for the light/word dialogue, not a crop of the portrait stack.
- Elements: same field, `InkLine` (thesis), `CameraRig` push.
- Animation (test frames):
  1. f146 light leaves the S3 words in reading order (`C.leave`, 10 f, `react` offsets, line 2 starts 5 f later). Exits run ~0.65× the entrance.
  2. f146–212 camera push (`C.heavy`, 66 f, k 1 → 1.4), the chosen light moves to its new framing. The other lights defocus 0 → 5.5 px (rack-focus feel).
  3. f168 thesis ghosts; Every 174 · *yes* 183 · is 196 · a 202 · *no* 209 · to 224 · something 231 · else. 243.
  4. f233 (on "something") the ember (portrait: upper right; landscape: top right, both in frame after the push) drains to zero over 30 f (`C.leave`). Two motes carry its last light to the yes, which swells very slightly (conservation again).
  5. Hold f243–300 (1.9 s, payoff hold ≥ 1.7 s): breath, drift, the chosen light breathing.
- Camera: push-in (only push of the piece), `C.heavy`, then breath.
- Transition in / out: in: continuity. Out: continuity into the S5 pull-back.
- Audio: piece f374 `swish-soft` (durationFrames 66) under the push; piece f461 the pad dips ~6 dB for 0.4 s: silence marks the ember going out.
- Patterns: `U-STORY-ODD-ONE-OUT-IN-CROWD` (signature, craft 4: the camera settles toward the one lit figure, the crowd stays, copy beside it; brightness ramps never on springs). `U-TXT-SETUP-PAYOFF-SCALE` (context, then the point, ~1.5× larger). Changed: no overshoot or `withBounce` (calm register); the payoff arrives through the same dim-to-ink law. Ember out on "something else" is **[FP]** (no pattern makes a consequence disappear on its word).
- Implementation: same files as S3.

### Scene 5: Choose what you light
- Passage: P5 (ending, loop) Narration: "Choose what you light."
- Time: 17.6–21.0 s (f528–630) · basis: estimated (no VO)
- Visual idea: pull back to the whole field; then the remaining embers give their last light to the chosen one, and the piece returns to frame 0's single light (loop). Meaning served: ending · abstract idea.
- Composition: portrait: back to the wide constellation (embers in focus again); the line centred small at 0.62 H, 73 px, one line. Landscape: the line centred at 0.7 H under the wide field.
- Elements: field, `InkLine`, `CameraRig` pull-back.
- Animation: f528–570 the S4 thesis dims out in reading order while the camera pulls back (`C.heavy`, k 1.4 → 1.0) and focus returns (blur 5.5 → 0). Words lift: Choose 560 · what 568 · you 575 · light. 584. Hold to 606. f600–630 the five embers send their last motes to the chosen light and go out (react offsets); the chosen light drifts back to the S1 position and size. Text leaves f606–618. f630 = f0 state (single light, budget 1, no text).
- Camera: pull-back to whole, then locked.
- Transition in / out: in: continuity. Out: loop seam to f0 (last frame matches the first).
- Audio: the pad resolves (fade 1.2 s) ending into its own start so the loop is seamless.
- Patterns: `U-STORY-PULL-BACK-TO-WHOLE` (the summary wide; pull-back on `C.heavy`, headline at ~70 % of it). `U-TRN-CONVERGE-INTO-ONE` (reprise: the field merges into one; it closes the loop). Loop ending per STORYTELLING §6: the last frame equals frame 0, no end hold.
- Implementation: needs a `merge` phase in `v8/field.ts` and the S1 position in the layout. Not built in the test.
