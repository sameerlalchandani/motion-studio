# Storyboard: Loop (premium product film, ~20 s)

Status: **approved for this validation test only** (storyboard gate waived per `VALIDATION_BRIEF.md`; a real job stops here for the user). Timing basis for every scene: **estimated (no VO)**, 30 fps, 600 frames. Built from `semantic.md`.

## Direction block
- **Mode:** Style-selected, premium product film. Genre families `product-ad` + `3d-motion-product-viz` (`GENRE_INDEX.md`); technique families light-sweep, glow-pulse, dolly-3d / orbit-rotation, element-carry-over, counter-roll, kinetic-stack (`TECHNIQUE_INDEX.md`).
- **Layer:** B only. No caption band, no keyword boxes, no black-stage grammar (Layer A is wrong for product ads, `knowledge-base/INDEX.md`).
- **Register:** premium → fewer, slower, heavier moves (`C.heavy`, `C.drift`, `C.land`); holds always breathe (wiggle on the hero or the camera). Exception, by design: S5 lifts the tempo for the energetic ending (one spin, one shockwave), then settles for the CTA hold.
- **Type:** `Instrument Sans` for supers and UI (calm, precise, editorial product; the neutral grotesk product ads use 62% of the time). `Instrument Serif` italic for **one** accent per scene at most (the stressed chunk; product ads use a serif/italic accent 14%). `Geist Mono` for figures (1.6 L, +250 ml, times): tabular, unit smaller and muted.
- **Meaning colours:** `cold` = the reminder light and water intake (one meaning colour carries the product). `ok` = goal reached (S5 only). No brand colour invented. The emitted light uses the luminous cold token (`THEMES.dark.meaning.cold`) in both themes because it is light, not text; text and UI use the theme's own `cold` (4.5:1 on paper).
- **Theme notes (beyond tokens):** Dark = graphite anodised body, soft-black cap, light reveals from black (S2). Light = warm stone powder-coat body, ink cap (so the ring always reads against a dark face), and the S2 reveal becomes a raking window light because `U-FX-LIGHT-MASK-REVEAL` is `unsuitable_for` bright grounds. `U-FX-HALO-RING-STAGE` is `unsuitable_for` light themes: answered by the dark cap; on paper the halo is not used as a background glow.
- **Depth:** true 3D for the bottle (`src/three/Studio`: HDRI, softboxes, rim, two-layer floor shadows) because the product needs volume and the glow needs surfaces to light. Flat 2D for the app (read frame-parallel).
- **Hero object:** the bottle; its **ring of light** is the motif in every scene.
- **Signature move (once):** S4, the **anchor-locked match cut** from the cap's ring (seen straight down) to the app's intake ring, at the identical centre, radius and stroke, with the fill sweep continuing through the cut.
- **Sound approach:** a soft, airy bed of long tones that lifts in S5. Cues: a glassy "tink" on the ignition (S3), a soft cap "tock" on the set-down (S4), a low whoosh on the crane, a tiny tick on the cut, a rising swell into the S5 shockwave and a confident low hit on the frontal landing. All cues from the same frames as picture (`lib/cues.ts`). Must work muted: every meaning is visual.
- **Captions:** none. The supers are the words.

---

### Scene 1: Forgetting
- Passage: P1            Narration (super): "You forget to drink."
- Time: 0.0–2.6 s (frames 0–78) · basis: estimated (no VO)
- Visual idea: a soft band of light passes across an empty stage, the hours slipping by; the line builds word by word, and "drink" sinks back to the dim tone as it lands.   Meaning served: hook · problem; abstract idea.
- Composition: portrait: line centred at y ≈ 900 (head 80 px), empty stage below, light band travelling top-left → bottom-right · landscape: line left-of-centre at x 160–1100, the light band crosses the whole width (more width = more time passing).
- Elements: `Environment` (cold pool at 0), a gradient light band (new, 2D), `TextFx.Sweep`-based dim-to-ink (or `KineticHeadline` with ghosted words).
- Animation: f0 light band already moving (`C.drift`, linear-feeling travel across 78 f, so frame 0 moves); f6 / f13 / f19 / f27 words lift from 30% to full ink (`C.reveal`, 5 f each, uneven gaps from `react()`); f44–62 "drink" fades back to 30% (`C.drift`).
- Camera: locked; the light does the moving.
- Transition in / out: in = frame 0 open on motion. Out = the band of light narrows to a point at stage centre (f66–78), which becomes S2's ring of light (carry).
- Audio: none on picture; the bed fades in from f0.
- Patterns: `U-TXT-DIM-TO-INK-WORD-BUILD`: the spoken build, with the last step reversed on "drink" (change: un-inking the key word instead of accenting it). `U-FX-GOBO-SHADOW-DRIFT`: "time passing gently" (change: on dark it is a faint key-light band, not a blind pattern, because the gobo is `unsuitable_for` dark techy scenes; on light it is a true window-blind gobo).
- Implementation: library `KineticHeadline` cannot ghost words, so dim-to-ink = a small new type helper (candidate for the library: `DimToInk`). Light band: 2D gradient layer. No assets.

### Scene 2: Loop doesn't
- Passage: P2            Narration (super): "Loop doesn't."
- Time: 2.6–5.0 s (frames 78–150) · basis: estimated (no VO)
- Visual idea: the point of light opens into a ring floating in darkness; a light sweep travels down and reveals the bottle the ring belongs to; the name cuts in with it.   Meaning served: reveal; event (arrival).
- Composition: portrait: ring at the cap position, bottle centred in the stage band (y ≈ 600–1490), "Loop doesn't." under the S1 line position (top, y 236) · landscape: bottle left third (x ≈ 660), super right column (x 1120).
- Elements: `Studio` + Bottle3D (new), ring glow, a moving softbox / spot (Studio light), `TextFx.Cut` super ("Loop" in Instrument Serif italic, "doesn't." in Sans 500).
- Animation: f78–92 ring opens from the point (`C.land`); f92–126 light sweep down the bottle (`LIB inOut.sine`, the `U-LOGO-LIGHT-REVEALS-STILL-MARK` metal-highlight variation: a softbox reflection slides down the anodised body); f100 super hard-cut; f126–150 residual sway of the light (`wiggle`, freq 0.3) so the hold lives.
- Camera: locked (premium ident grammar: the object is still, the light moves).
- Transition in / out: in = carry of S1's point of light. Out = continuous shot into S3 (no cut; the light settles to the studio key).
- Audio: soft "bloom" swell f78; light sweep air f92.
- Patterns: `U-FX-LIGHT-MASK-REVEAL` (dark theme): the bottle exists only where the light reaches. `U-LOGO-LIGHT-REVEALS-STILL-MARK`: the still-object/moving-light ident, metal highlights variation. `U-COMP-GOBO-LIGHT-PATTERN` (light theme): a raking window light crosses the paper stage onto the bottle, because light-from-black can't work on paper.
- Implementation: Studio has fixed softboxes per theme, so the moving reveal light needs a local spot/area light inside the scene (and an animated 2D light mask on the ground). Assets: Poly Haven CC0 HDRIs already in `public/hdri`.

### Scene 3: The cap glows  (built in the test)
- Passage: P3            Narration (super): "When it's time, the cap glows."
- Time: 5.0–8.6 s (frames 150–258; test f0–108) · basis: estimated (no VO)
- Visual idea: hero bottle at a 3/4 angle; on "glows" the cap's light ring ignites and breathes; light spills over the cap face.   Meaning served: explanation (feature 1); interface (physical), off → on.
- Composition: portrait: supers top-left (x 90, y 236–470), bottle centred in the stage band (≈ y 600–1490, clear of the IG bottom bar) · landscape: bottle left third (x ≈ 660, camera target offset +1.05 u), supers in the right column (x 1120–1800, y 330+). Landscape uses the width as a two-column product page, not a crop.
- Elements: `Studio` (HDRI, softboxes, rim, floor shadows), **Bottle3D** (new: lathed body with an etched "loop" mark, soft-touch cap, light-pipe ring, additive halo, cold point light), `Environment` with a cold tint pool that follows the light, `TextFx.Cut` × 2.
- Animation: f0 camera already pushing (`C.drift`, −7% distance over S3–S4) and the bottle yaws −0.42 → −0.12 rad with a wiggle (idle hero); f6 "When it's time," hard-on (Sans 500, muted, 64/80 px); f24 "the cap glows." hard-on (Serif italic, 132/156 px) and the ring ignites on the same frame (`C.reveal`, 8 f); f32–104 the glow breathes (period 48 f = 1.6 s, `cos`, 70–100%); f104–112 supers leave together upward (`C.leave`, 8 f).
- Camera: slow push + target breath (wiggle 0.18 Hz). Reason: premium = slow; the drift keeps the 2.6 s hold alive.
- Transition in / out: in = continuous from S2 (same shot). Out = continuous into S4 (same shot; the bottle performs the next beat).
- Audio: glassy "tink" at f24 (ignition); the bed holds.
- Patterns: `U-FX-HALO-RING-STAGE`: "the centre of the system, locked on and ready", one slow breath per ~1.6 s (change: the ring is a physical light-pipe on the product, not a UI stage; on light theme it sits on the ink cap). `U-TXT-HIERARCHY-STACK`: unstressed setup, stressed payoff, hard-on chunks (change: the stress is carried by a face change to the italic serif instead of weight, the one accent). `U-OBJ-IDLE-HERO-LOOP`: slow yaw drift under the read (change: drift, not a constant 20°/s spin; premium).
- Implementation: `engine/src/validation/v3/Bottle3D.tsx` (new), `LoopTest.tsx` (`Hero3D`, `Supers`), `beats.ts` (`glowAt`), `camera.ts` (`cameraAt`). Library: `Environment`, `TextFx.Cut`, `Studio`. No external assets beyond the bundled HDRIs and OFL fonts.

### Scene 4: Every sip counts → one ring  (built in the test; contains the signature)
- Passage: P4 + P5       Narration (supers): "Every sip is counted," / "and your whole day fills one ring."
- Time: 8.6–14.6 s (frames 258–438; test f108–288) · basis: estimated (no VO)
- Visual idea: the bottle performs one sip by itself (lift, tip toward the lens, set down), the reminder light goes out because it has been answered, and "+250 ml" is tethered to the cap. Then the camera cranes over the cap; its ring starts to fill as a lit arc; **match cut** to the app ring at the identical centre, radius and stroke, the sweep continuing; the phone is revealed by a pull-back around the fixed ring while the litre counter stays locked to the fill.   Meaning served: proof (event) → explanation/payoff (statistic + interface).
- Composition: portrait: super top-left (x 90, y 236); callout label to the bottle's left (the right side is the IG button column); after the cut the phone (440 px wide) sits under the super with the ring at (540, 900) · landscape: bottle left, super right column; after the cut the phone's ring sits at (640, 440) and the super stays in the right column through the cut (it is the second anchor).
- Elements: `Studio` + Bottle3D (`arc` state), library `KineticHeadline` (line 4), `Callout` (+250 ml, cold), `TextFx.Cut` (line 5), `PhoneFrame2D` (`enter="cut"`), `ProgressRing` (`center="none"`, tone cold), `Counter` (1 decimal, unit L), sip-log rows (redrawn UI).
- Animation (test-local frames; add 150 for film frames):
  1. f110 "Every sip is counted," words rise (`KineticHeadline`, `C.reveal`, `react()` offsets; "counted" at 700 vs 500 — one emphasis channel).
  2. f116–132 lift 0.42 u + tip 0.5 rad toward the lens (`C.heavy`); f132–140 hold; f140–154 set down (`C.land`) with an 8 f contact settle.
  3. f142–154 the glow goes out (`C.drift`): the reminder is answered.
  4. f152 `Callout` dot lands on the cap edge (re-projected from 3D every frame), leader draws, "+250 ml" rises (~f164); f186 out.
  5. f176 line 4 leaves; f182 "and your whole day / fills one ring." hard-cuts ("one ring." in cold, 700) and holds to the end of the scene (3.5 s read, carried across the cut).
  6. f180–224 crane: elevation 0.33 → 90°, distance 12.5 → 3.1 u (portrait; landscape 8.9 → 2.4 u) on `C.heavy`; the bottle squares up and turns its mark aside; the target slides so the cap ring lands exactly on the app-ring position.
  7. f202 the cap's arc starts filling from 12 o'clock (`carbon.productive`, 62 f; one curve, `fillAt()`).
  8. **f224 match cut** to the app: same ring centre, radius (`s0` = 2.6 / 2.3 × the resting ring) and stroke ratio (T/r = 2·tube/ringR); the fill continues on the same curve, and the arc is drawn in the theme's `cold` on both sides of the cut (it is data, not the reminder light).
  9. f224–264 pull-back around the fixed ring (`out.cubic`, scale 2.6 → 1 portrait, 2.3 → 1 landscape so the phone clears the right-hand super at the cut): the phone comes into view around it (close-to-context). f242 the app header cuts in (at full cut scale it would sit on the super).
  10. f202–264 counter 0.0 → 1.6 L locked to the fill (same `at`, `dur`, `ease`); f250 / f252 / f255 log rows cut in (`react()` offsets), newest row marked cold.
  11. f264–288 living hold (0.4% scale breath).
- Camera: locked during the sip (the object moves, not the camera); crane over the cap (`C.heavy`), the one big 3D move, motivated by "whole day … one ring"; 2D pull-back after the cut.
- Transition in / out: in = continuous from S3. Inside = **signature anchor-locked match cut** (f224). Out = into S5 the ring keeps filling to 100% (`U-UI-PROGRESS-FILL-AS-CUE`), no cut.
- Audio: soft "tock" at f154 (set-down); small "tick" at f152 (callout); low whoosh f180–224 (crane); a single soft click at f224 (the cut); counter has no ticks (premium).
- Patterns: `U-DIA-SUBJECT-CALLOUT-TETHERS`: the label is a fact about the exact part that measured it (change: one tether only). `U-STORY-WINDUP-PAYOFF`: lift = build, set-down = snap, light off = payoff (change: no burst; payoff is the absence of light). `U-TRN-ANCHOR-LOCKED-MATCH-CUT`: the ring is constant while the world changes (change: one plate pair, not a run; the anchor's colourway shifts from emitted light to UI ink on paper, a listed variation). `U-CAM-CLOSE-TO-CONTEXT-PULLBACK`: inside the ring first, then the phone (change: mid-sequence; orientation is kept because the ring never moves). `U-DATA-COUNTER-LOCKED-FILL`: fill and counter share one progress and land on the same frame (change: the fill starts in 3D before the cut).
- Implementation: `LoopTest.tsx` (`Hero3D`, `SipCallout`, `AppRing`, `Supers`), `camera.ts` (`topPose()` solves the overhead camera from the 2D ring layout, `project()` for the callout), `beats.ts` (`fillAt`, `sipAt`). Library: `KineticHeadline`, `Callout`, `PhoneFrame2D`, `ProgressRing`, `Counter`, `TextFx.Cut`, `Environment`, `Studio`.

### Scene 5: Goal reached → CTA
- Passage: P6 + P7 + P8   Narration (supers): "Goal reached." / "Loop. Drink on time." / "Pre-order today."
- Time: 14.6–20.0 s (frames 438–600) · basis: estimated (no VO)
- Visual idea: the app ring sweeps to full and turns `ok`; a shockwave ring expands from it and clears the screen to the stage; the bottle spins in fast and lands frontal; the wordmark tracks in with the line; the ring rounds into the CTA pill; hold with the cap breathing.   Meaning served: payoff · emphasis → ending (brand) → CTA.
- Composition: portrait: bottle centred (y 640–1460), wordmark + line at top (y 236–420), CTA pill under the line (y ≈ 470) to keep the IG bottom bar clear · landscape: bottle left third, wordmark/line/pill stacked in the right column.
- Elements: `ProgressRing` (to 1.0, tone ok), shockwave ring (2D, `ShapeExpandTransition`-like but a stroke ring), `Studio` + Bottle3D, `TextFx.TrackIn` (wordmark), `TextFx.Cut` (line), CTA pill (morph from the ring; new small component).
- Animation: f438–462 fill 0.64 → 1.0 (`C.whip`: faster than S4, the tempo lifts); f462 "Goal reached." cut, ring colour → ok (hard switch on the landing frame, never a spring on colour); f466–486 shockwave ring expands past the frame edges (`LIB out.expo`, thinning stroke), revealing the stage; f478–504 bottle spins 1.5 turns and lands frontal (`C.whip` + settle `springTo` damping 0.85, transforms only); f500 "Loop" tracking collapse (`TrackIn`, 24 f), f516 "Drink on time." cut; f530–556 a small ring at the cap position rounds into the CTA pill (`C.heavy`, radius → pill), label "Pre-order today" cuts in at f548; f556–600 hold 1.5 s with the cap glow breathing and a slow push.
- Camera: locked through the shockwave; the 3D camera settles on a slow push for the CTA hold.
- Transition in / out: in = continuous from S4 (fill continues). Inside = shockwave clears the phone to the stage. Out = end on the hold (last frame breathing).
- Audio: rising swell f438–466, bright hit at f466 (shockwave), whoosh on the spin, low confident hit on the frontal landing f504, soft click on the pill f548; bed resolves on the hold.
- Patterns: `U-UI-PROGRESS-FILL-AS-CUE`: full ring triggers the ending. `U-LOGO-RING-SHOCKWAVE`: the energy lift, "the brand changes the world around it". `U-LOGO-TUMBLE-RESOLVES-FRONTAL`: the object arrives and presents itself (change: a clean yaw spin, no tumble on other axes; premium). `U-TXT-TRACKING-COLLAPSE`: premium wordmark. `U-TRN-CONTAINER-SHAPE-MORPH` + `U-UI-COLLAPSE-INTO-CTA`: the ring becomes the action; hold ≥ 1.5 s. `U-STORY-RECURRING-MOTIF`: the ring's last role.
- Implementation: library `ProgressRing`, `TextFx.TrackIn`, `Studio`; new: shockwave ring + ring-to-pill morph (both candidates for the library; `STORYTELLING_AND_PACING_GUIDE.md` notes there is no end-card / CTA component yet).

## Rules check
- Continuity over cuts: S1→S2 light carry, S2→S3→S4 one continuous shot, S4 signature cut, S4→S5 fill continues, S5 shockwave clear. One signature transition.
- One hero per beat: the ring/bottle, then the ring/app, then the bottle/CTA.
- No dead holds: every hold has a camera push, a yaw drift, a glow breath or a scale breath.
- Variety: see the check at the end of `semantic.md` (no consecutive repeats of text move, camera move or transition; the ring is a stated motif).
- Pattern IDs: all from `PATTERN_INDEX.json`.
