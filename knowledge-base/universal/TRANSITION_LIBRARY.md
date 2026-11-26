# Transition library (universal)

Every transition type in the collection, what each one means, how long it runs, and how often to cut per genre. Built from `editing.transitions` in the per-clip records, the `U-TRN-*` family, the continuity patterns in CAM and COMP, and the engine's `library/transitions`.

**Sourcing tags.** **Measured** = computed for this guide from the records. Durations are labelled "all" (mostly estimated by eye) or "frame-measured" (records marked `basis: measured`). **Observed (n clips)** = pattern sources. **Craft guidance** = not from the collection. The clips are silent previews, so anything about cutting to voice or music is craft guidance.

**Base.** 959 analysed clips. 705 are a single shot. 531 contain at least one transition, 850 instances in all. Frames below are at 30 fps.

**How this differs from Layer A** (`transition-system.md`). Layer A ranks transitions: none first, then a camera move, then a 2–6 f soft swap, with the hard cut rare. In this broader collection the **hard cut is the most common single type** (184 instances, 120 clips), and in the top-craft clips it ties with continuity moves. Layer A's soft blur-dissolve default isn't supported here: blur and push transitions never appear in craft-4 work (§3).

---

## 1. Every type observed

| Type | Instances | Clips | Median dur, all | Frame-measured median (n) | @30 fps |
|---|---|---|---|---|---|
| hard-cut | 184 | 120 | 0 | 0 (166) | 0 |
| zoom-through (dive or pull) | 138 | 118 | 0.40 s | 0.30 s (28) | 9–12 f |
| push-slide | 113 | 92 | 0.50 s | — | 15 f |
| whip-pan | 74 | 64 | 0.40 s | 0.30 s (14) | 9 f |
| element-carry-over | 50 | 50 | 0.50 s | 0.45 s (6) | 13–15 f |
| blur-transition | 45 | 39 | 0.40 s | 0.30 s (5) | 9 f |
| other (named below) | 45 | 38 | 0.60 s | — | — |
| dissolve-crossfade | 35 | 31 | 0.30 s | — | 9 f |
| flash-white | 34 | 32 | 0.30 s | **0.10 s** (5) | 3 f |
| morph | 27 | 24 | 0.70 s | 0.60 s (8) | 18–21 f |
| glitch | 20 | 13 | 0.30 s | 0.30 s (7) | 9 f |
| rotate-3d-cube | 13 | 13 | 0.50 s | — | 15 f |
| shape-wipe | 12 | 12 | 0.60 s | — | 18 f |
| split-panels | 11 | 11 | 0.70 s | — | 21 f |
| iris-circle | 10 | 10 | 0.47 s | — | 14 f |
| match-cut | 10 | 8 | 0 | 0 (8) | 0 |
| mask-wipe | 9 | 9 | 0.40 s | — | 12 f |
| pixel-tile | 7 | 7 | 0.70 s | 0.80 s (2) | 21 f |
| page-flip | 6 | 6 | 0.32 s | — | 10 f |
| ink-liquid | 1 | 1 | 0.70 s | — | 21 f |

**"Other"** covers:
- pull-back reveal (7) and snap reframe (7), both really camera moves
- card shuffle, letter burst, shatter (2 each)
- one-offs: colour regrade, colour drain, burn-away, twirl, noise disintegrate, coin-edge flip

**Classes** (measured share of 850):

| Class | Types | Share |
|---|---|---|
| Continuity | zoom-through, carry-over, morph, match | **26%** |
| Travel | push, whip | 22% |
| Cut | hard cut | 22% |
| Generic effect | blur, dissolve, flash, glitch, pixel, cube, page-flip | 19% |
| Wipes | shape, mask, iris, split | 5% |

**Frame-measured durations come out shorter than estimates.** Zoom-through: 0.30 vs 0.40 s. Whip: 0.30 vs 0.40 s. Flash: 0.10 vs 0.30 s. When in doubt, go shorter.

---

## 2. When to use each (meaning first)

| What the edit should say | Use | Pattern, worked example | Duration | Engine |
|---|---|---|---|---|
| Nothing; next beat, same energy | hard cut | `U-CAM-SNAP-CUT-TOUR` (5) | 0 | plain `Sequence` boundary |
| This constant survives every change | match or anchor-locked cut | `U-TRN-ANCHOR-LOCKED-MATCH-CUT` (`fh10digd`), `U-COMP-FIXED-ANCHOR-SWAP` (6) | 0; plates 0.2–2 s | cut + persistent layer |
| Go inside this | zoom-through, dive | `U-TRN-DIVE-INTO-WINDOW` (5), `U-CAM-ZOOM-THROUGH-PORTAL` | dive 0.3–0.5 s | `CameraRig` / `Camera` (log-scale, `LIB['in.expo']`) |
| The detail is the door to the next idea | dive into a stroke | `U-TRN-DIVE-INTO-STROKE-FILL` (`rprnsxt5`, craft 4, 0.83 s) | 0.5–0.9 s | `CameraRig`; the next ground = the stroke colour |
| Back to the whole | pull-back | `U-CAM-CLOSE-TO-CONTEXT-PULLBACK` (8, `vfbz0cr1` craft 4), `U-CAM-PULLBACK-INTO-SCREEN` | 0.3–2.0 s | `CameraRig`, `C.land` |
| A becomes B | morph | `U-TRN-CONTAINER-SHAPE-MORPH` (`s3n28nru`); pill → prompt box → status pill (`ubga0eam`, craft 4) | 0.35–1.0 s | `ElementCarry` (`carryRect` with radius); no path morph |
| This object takes its role in the next layout | carry-over | `U-TRN-ELEMENTS-BECOME-LAYOUT` (3), `U-COMP-FULLFRAME-SHRINKS-INTO-LAYOUT` (4) | 0.4–3 s | `ElementCarry` |
| Small signal becomes the new world | shape flood, iris | `U-TRN-ACCENT-SHAPE-FLOODS-FRAME` (7, `kdsdars9` craft 4) | 0.3–1.5 s | `ShapeExpandTransition`, `IrisTransition` |
| This leads to that | lead line | `U-TRN-LEAD-LINE-GUIDES-EYE` (`iwyudhw2`, craft 4), `U-CAM-VERTICAL-TILT-HANDOFF`, `U-CAM-CONNECTOR-HOP-NODE-TOUR` (`l2fyiema`, craft 4) | 1.2–4 s | path draw + `CameraRig` delayed 2–4 f |
| Many collapse into one answer | converge | `U-TRN-CONVERGE-INTO-ONE` (6) | 0.9–4 s | `react(i)` offsets + `C.leave`; then `ElementCarry` |
| Fast change of place, momentum | whip | `U-TRN-WHIP-SMEAR-HANDOFF` (7), `U-CAM-WHIP-HOP-TOUR` | 0.3–0.9 s, cut at peak | `WhipBlur` |
| Next, next, next (a feed) | push chain | `U-TRN-BLURRED-PUSH-CHAIN` (4) | 0.3–0.5 s per push | `PushTransition` (`outgoingTravel` < 1 for depth) |
| Turn the page, other side | edge-on flip, cube | `U-TRN-EDGE-ON-FLIP-SWAP` (5) | 0.4–2.0 s | `CameraRig` orbit; no cube component |
| The object itself moves the story | carrier wipe | `U-TRN-CARRIER-OBJECT-WIPE` (5, `05ttdx1b`) | mostly 0.3–0.7 s | `MaskWipe` driven by the object's x |
| Momentum toward camera | object rushes lens | `U-TRN-OBJECT-RUSHES-LENS` (5), `U-TRN-DEPTH-SLAM-EXCHANGE` | 0.2–0.8 s per pass | `CameraRig` z / scale on `in.expo` |
| Mood or chapter shift, same subject | theme invert | `U-TRN-THEME-INVERT-AROUND-SUBJECT` (3) | 0.3–0.8 s | theme swap under a held layer |
| Attention moves | rack focus | `U-TRN-FOCUS-HANDOFF` (3) | 0.8–2.0 s | `Scene` blur + dim |
| Processing, generating | dot bloom, pixel tile | `U-TRN-DOT-BLOOM-REVEAL` (3) | 0.7–2.0 s | not built |
| Break with the old | shatter, break-and-fall | `U-TRN-BREAK-AND-FALL` (4) | 0.7–2.6 s | not built |
| Memory, film, time passing | flash, light leak | `U-TRN-LIGHT-LEAK-FLASH` (2) | 0.1–0.4 s | not built (flash = 1 f attack, exponential decay) |
| Digital disruption | glitch, distortion peak | `U-TRN-DISTORTION-PEAK-CUT` (4) | 0.3–0.4 s | not built |
| Same slot, new value | cover burst | `U-TRN-COVER-BURST-IN-PLACE-SWAP` (3) | 0.2–0.6 s | `BeatPulse` + cut |
| Make way between | split from centre | `U-TRN-SPLIT-PART-CENTRE` (3) | 0.4–1.0 s | two `MaskWipe`s mirrored |

---

## 3. What separates good transitions (measured)

| Craft score | Instances | Continuity | Hard cut | Push + whip + blur |
|---|---|---|---|---|
| 2 | 415 | 27% | 14% | **34%** |
| 3 | 395 | 26% | 28% | 21% |
| 4 | 30 | **43%** | **43%** | **0%** |

Craft 4 covers only 15 clips, so treat it as a strong signal, not a law. **Morph** has the highest share of craft-4 clips of any type: 6 of its 24 (25%).

Rules that follow:
1. **Top work either cuts clean or carries something.** Choose a continuity move when the next idea grows out of something on screen. Choose a hard cut when it doesn't. A push, whip or blur is the middle option the best clips skip.
2. **A generic effect is a last resort.** Blur, dissolve, cube and page-flip carry no meaning of their own. Use one only where the pattern's meaning fits (§2).
3. **Continuity is planned at storyboard time.** Dives need a target that is already parked near frame centre and a next scene whose ground matches the target's colour. A carry needs the same element in both layouts. If you can't name the carried thing, cut.

---

## 4. Continuity transitions vs cuts

**Continuity** (225 instances) breaks down as zoom-through 138, carry-over 50, morph 27, match 10. The records' notes say "into" for 41 zoom-throughs, 16 carries and 14 morphs. They are almost always *entering* the next idea.

| Move | Do | Don't |
|---|---|---|
| Dive / zoom-through | Interpolate log(scale) with `in.expo` so the speed keeps rising. Cut on the flat-colour frame. Settle with `C.land` over 6–8 f. | Dive into an opening smaller than ~5% W. Dive into a hairline. |
| Pull-back | Decelerate (`C.land`, `heavy`). It reads as "now see the whole". | Pull back on every scene: it stops meaning context. |
| Carry-over | Keep the element pixel-continuous. Let the scene swap *around* it (`ElementCarry`). Arrive on `C.land`. | Change the element's colour and shape at the same time as its position. |
| Morph | One geometry change, `C.whip` or a spring with damping 0.8. Keep the meaning (container stays a container). | Morph unrelated shapes "because it's smooth". |
| Match cut | Lock the anchor's position and scale exactly across the cut. | Use it when the plates need detailed reading (plates 0.2–2 s). |

**Hard cuts.**
- Hard-cut to hard-cut spacing has a median of 2.2 s (p25 1.5, p75 4.7, n=64; measured).
- 12 hard-cut notes say "to black" or "to white" and 5 say "to logo". The cut is the standard way into an end card or a blank beat.
- Use a cut when:
  - the subject changes completely
  - the piece is a montage under a persistent overlay
  - the edit lands on an impact
  - the frame goes to the end card

**Placement in the clip.** 81% of transitions sit mid-clip. 11% fall in the first 15% (an opening punch: snap or flash) and 8% in the last 15% (into the logo or end card) (measured).

---

## 5. Rhythm rules per genre

| Genre | Clips | Clips with transitions | Per clip | Median segment (s) | Cut | Continuity | Generic |
|---|---|---|---|---|---|---|---|
| social-creator | 419 | 58% | 0.92 | 2.0 | 21% | 28% | 17% |
| kinetic-typography | 277 | 64% | 0.99 | 2.0 | 22% | 22% | 24% |
| 2d-motion-graphics | 250 | 48% | 0.74 | 2.4 | 18% | 35% | 13% |
| educational-explainer | 146 | 45% | 0.71 | 2.6 | 16% | 34% | 9% |
| logo-brand-ident | 140 | 55% | 0.83 | 2.4 | 19% | 36% | 16% |
| saas-software-demo | 120 | 73% | 1.42 | 2.2 | 33% | 24% | 19% |
| ui-ux-walkthrough | 113 | 47% | 0.79 | 2.5 | 30% | 27% | 20% |
| data-viz-infographic | 109 | 40% | 0.52 | 2.6 | 26% | 30% | 11% |
| slideshow-photo-montage | 77 | 62% | 1.16 | 2.0 | 20% | 24% | 18% |
| business-finance | 69 | 52% | 0.70 | 2.4 | 25% | 12% | 15% |
| history-documentary | 52 | 71% | 1.19 | 2.8 | **44%** | 24% | 18% |
| tech-ai-explainer | 47 | 66% | 1.49 | 2.1 | 30% | 33% | 13% |
| cinematic-narrative | 31 | 87% | 1.55 | 2.25 | 31% | 12% | **31%** |
| product-ad | 22 | 82% | 1.91 | 2.3 | **52%** | 10% | 19% |

All measured.
- "Segment" = time between transitions, including the clip's start and end, in clips that have transitions.
- "Cut" includes match cuts.
- Clips are mostly 5–10 s, so the per-clip counts describe dense previews, not long-form pacing.
- Thin genres aren't listed: maps 17 clips (no cuts, 31% continuity), abstract 9, science 1.

**Cross-genre rhythm (measured).**
- **A segment is about 2–2.8 s everywhere.** That is the base read unit. Go shorter only for montage or beat work.
- **Not metronomic.** Where a clip has 3+ timed transitions, the gaps vary by a median 29% (coefficient of variation), and 30 are even, 27 shrinking, 27 growing (n=84). Shrinking gaps build toward a payoff. Growing gaps wind down into the end card.
- **One family plus one accent.** Of 205 clips with 2+ transitions, 59% use exactly two types, 29% repeat one, and 13% use three or more. Pick a base move for the piece and one signature device for its key beat.

**Per genre (craft guidance on the table above).**
- **Explainer, data, 2D.** Lowest transition rate (0.5–0.7 per clip) and the most continuity (30–35%). Stay in one world, dive and pull. Segments 2.5 s and up. Generic effects under 10%.
- **SaaS, UI, tech-AI.** Many transitions (1.4–1.5 per clip): cuts between screens, continuity for product objects (carry the input box, morph the pill). Cuts land on the click, not after it.
- **Logo, brand.** The most continuity of the big genres (36%). The mark should be carried or morphed, never pushed.
- **Social, kinetic typography.** 2.0 s segments. Whips and pushes are tolerated here, but no more than one every 3–4 s (`U-TRN-WHIP-SMEAR-HANDOFF`). Kinetic typography has the most generic effects (24%), so watch for it.
- **Documentary.** Hard cuts dominate (44%) on 2.8 s segments, the longest. Flash-white (8 instances) marks time jumps. Continuity comes from the camera (rostrum moves, `U-CAM-ROSTRUM-DOCUMENT`), not from effects.
- **Cinematic.** Nearly every clip cuts (87%). Generic share is highest (31%) because flash and light-leak are part of the look: flash-white has 9 instances here, frame-measured at about 3 f. Little continuity.
- **Product ad.** Cut-driven (52%). Continuity is rare (10%). Spend the one continuity move on the product reveal.
- **Music or voice sync (craft guidance).** Cut on the beat or in a speech pause. A transition over 0.5 s has to describe the movement the voice is talking about.

---

## 6. Durations: quick rules

- **Cuts:** 0 f. **Flash:** 1 f attack, about 3 f total. **Glitch or distortion peak:** 9–11 f with the cut at the peak.
- **Dive or whip:** 9–12 f for the move, plus 6–8 f of settle.
- **Push, cube, iris, mask:** 12–18 f.
- **Morph, split, pixel:** 18–24 f.
- **Lead line, converge, plane tilt:** 1.2–4 s, but only when the move *is* the content.
- Exits run at about 0.65× the matching entrance (`exitDur`). Ease in on the way out (`C.leave`), ease out on the way in (`C.land`), and use `C.whip` for hang-snap-hang swaps.

---

## 7. Engine map and gaps

| Built | Covers |
|---|---|
| `ElementCarry` / `carryRect` | carry-over, hero promote, simple container morph (rect + radius) |
| `IrisTransition` | iris from a point, close-to-point |
| `ShapeExpandTransition` | accent shape floods frame |
| `MaskWipe` | linear or angled wipes, carrier-object wipes |
| `PushTransition` | push, push chain, parallax push |
| `WhipBlur` | whip with velocity-scaled directional blur |
| `CameraRig`, `Camera` | dives, pull-backs, tilts, orbits, edge-on flips |
| `Scene` (Camera.tsx) | blur dissolve, focus handoff |

**Missing:**
- path or shape morph (true geometry interpolation)
- flash or light-leak
- glitch or distortion peak
- dot-bloom or pixel-tile field
- break, shatter or fall
- split panels
- cube rotation as one component
- a match-cut helper that locks an anchor across scenes (today it's done by hand with a persistent layer)

---

## 8. Do and don't

**Do**
- Decide what the edit says, then pick from §2.
- Cut clean, or carry something.
- Keep segments around 2–2.8 s, and let the gaps shrink toward the payoff.
- Use one base family per piece plus one signature device.
- Go shorter than your estimate: frame-measured durations run 25–67% below estimated ones.

**Don't**
- Default to blur, dissolve or push between unrelated scenes.
- Whip more often than every 3–4 s.
- Dive into small or thin targets.
- Morph two things that don't share a meaning.
- Use flash or glitch in calm, premium or accessibility-sensitive work.
- Stack two signature devices back to back.
