# Universal motion design DNA (Layer B)

Start here for any brief that is not Layer A's house style. This page gives the principles that hold across genres, what measurably separates high-craft clips from stock ones, a visual language per genre, and the 20 patterns worth knowing first. Detail lives in `PATTERN_INDEX.json`, `patterns/<FAMILY>.json`, `CROSS_FAMILY_LINKS.json` and `MOTION_DESIGN_TAXONOMY.md`.

**Evidence labels.** **Measured** = computed with python from the 959 scored clip records in `reference-library/autoae/analysis/records/` (the 126 unscored variant records are excluded). The records are analyst judgements on 720p contact sheets, so "measured" means counted, not lab-timed. **Observed (n clips)** = seen in named clips. **Craft guidance** = not from the collection. Craft tiers: craft 4 n = 15, craft 3 n = 350, craft 1-2 n = 594. Craft 4 is a small sample: read its percentages as direction, not precision.

---

## 1. Where Layer B differs from Layer A

| Topic | Layer A (one creator, 44 reels) | Layer B (1,085 clips, ~20 genres) |
|---|---|---|
| Ground | Near-black stage, always | Dark in 80% of craft 1-2 but only 47% of craft 4; light grounds rise with craft (13% to 33%) (measured) |
| Cuts | 0-3 per reel; continuity over cuts | High-craft clips cut more, not less: hard cuts in 33% of craft 4 vs 7% of craft 1-2, and 2.8 shots on average vs 1.5 (measured). The cut is placed, not avoided |
| Overshoot | Never; stop dead in 9-12 f | A tone tool: overshoot or bounce language falls from 25% of craft-2 easing notes to 14% (craft 3) and 7% (craft 4) (measured). Keep it for playful briefs |
| Presenters | Banned | Present in social and creator formats (`U-CAM-PRESENTER-CONTENT-PUNCH`, 7 clips). Allowed in Layer B, never in Layer A |
| Colour | Fixed code (gold = energy, red = waste) | Meaning-led, but the hue comes from the brand or subject; the rule is one meaning per colour, not one palette |
| Type entrance | Line mask-rise is the staple | Mask-rise appears in only 4 records; blur-in (259) and typewriter (208) dominate (measured) |

---

## 2. Six principles that recur across genres

### 2.1 Hierarchy: one dominant element, a clear ratio
- The largest type on screen is ~8% of frame width in craft 4, 6% across craft 3-4, 5% in craft 1-2 (median of the largest `% W/H` value in `typography.weights_scale`, n = 14 / 320 / 486, measured).
- Biggest-to-smallest type ratio: 2.5:1 at craft 3-4 vs 2.0:1 at craft 1-2 (median, n = 185 / 212, measured).
- Readability marked low or poor: 0% craft 4, 10% craft 3, 12% craft 2, 50% craft 1 (measured). "Tiny" is the single most common criticism word in craft 1-2 notes (92 notes vs 33 in craft 3-4, measured).
- **Rule:** one hero per beat, hero type at 6-8% W or larger, supporting type at least 2.5x smaller, nothing smaller than you would accept on a phone (craft guidance: about 2% W in landscape, 3% W in portrait). Worked examples: `U-TXT-HIERARCHY-STACK`, `U-TXT-ACTIVE-ITEM-LIST`, `U-COMP-ACCENT-AMONG-IDENTICALS`.

### 2.2 Continuity: join beats with meaning, not stock slides
- Morph transitions appear in 40% of craft-4 clips vs 1% of craft 1-2; zoom-through 33% vs 10%; push-slide 0% vs 10% (measured).
- Craft notes praise continuity, one-object or one-thread construction in 40% of craft-4 notes vs 0.7% of craft 1-2 (measured).
- `element-carry-over` is 20% of signature-pattern tags vs 8% of other patterns; `shape-morph` 16% vs 5% (measured over 395 patterns).
- **Rule:** decide per boundary: a carried or morphed element when the idea continues (`U-UI-SINGLE-CONTAINER-STATE-MORPH`, `U-TRN-DIVE-INTO-STROKE-FILL`), a hard cut on the beat when the idea changes. Avoid push-slides and generic dissolves as the default joint.

### 2.3 Timing: shorter holds, longer transitions, eased both ends
- Median hold (where holds were measured): 1.4 s craft 3-4, 1.5 s craft 2, 3.6 s craft 1 (measured). "Long hold / static / slow / empty" criticism: 7% craft 4, 13% craft 3, 22% craft 1-2.
- Median non-cut transition length: 0.65 s craft 4, 0.50 s craft 3, 0.45 s craft 2, 0.30 s craft 1 (measured, mostly analyst estimates).
- Ease-in-out named in 53% of craft-4 easing notes vs 28% craft 2 and 4% craft 1. Anticipation named in 53% of craft-4 principle notes vs 23% craft 1-2; follow-through or overlap 87% vs 58% (measured).

| Transition | Median (all logged) | Measured subset |
|---|---|---|
| zoom-through | 0.40 s (n 138) | 0.30 s (n 28) |
| whip-pan | 0.40 s (n 74) | 0.30 s (n 14) |
| push-slide | 0.50 s (n 113) | n 1 |
| element-carry-over | 0.50 s (n 50) | 0.45 s (n 6) |
| morph | 0.70 s (n 27) | 0.60 s (n 8) |
| flash-white | 0.30 s (n 34) | 0.10 s (n 5) |

- **Rule:** 0.3 s for whips and zoom-throughs, 0.5-0.7 s for morphs and carries, holds of 1-2 s, and every big move eased at both ends with a small wind-up. Engine: `C.heavy` (slow push-off, decisive arrival), `C.whip` for state changes, `C.land` for entrances, `anticipate()` for the wind-up, `drag()` for overlap (`engine/src/lib/motion.ts`).

### 2.4 Restraint: plain surfaces, rich motion
- Tone: minimal-editorial is 60% of craft 4 vs 18% of craft 1-2; energetic 13% vs 48%; bold-loud 7% vs 21%; premium-luxury 40% vs 0.8% (measured).
- Restraint is in surface, not in movement: craft-4 clips use more techniques (3.9 vs 3.0 per clip), more camera moves (1.4 vs 0.6) and more story beats (3.5 vs 2.4) (measured).
- "Dated / cheap / clip-art" criticism: 0% craft 4, 5% craft 3, 24% craft 1-2 (measured). Named culprits in notes: neon yellow, glossy bevel icons, stock gradients, random letter flicker, default condensed sans.
- `stagger-cascade` is in 20% of craft-4 clips vs 40% of craft 3: the default cascade is a mid-craft habit (measured).
- **Rule:** spend complexity on one well-built move and a camera, not on decoration. One typeface family in most frames; no bevels, lens flares or neon unless the subject is literally neon.

### 2.5 Meaning-led colour
- Palette or accent is praised in 53% of craft-4 notes vs 4% of craft 1-2 (measured). Craft-4 palettes are one accent on a neutral: forest green on greyscale photography (iwyudhw2), one violet on white (ulztdhxu), red duotone with red string (l2fyiema), royal blue with one yellow clock-hand accent (wwbgen31) (observed, 4 clips).
- The one craft-4 colour criticism is an accent with no reason: "the green accent is a bit arbitrary" (84c8v7gg).
- **Rule:** declare what the accent means (the selected one, the danger phase, the brand) and use it for nothing else. Worked examples: `U-COMP-MONO-CUTOUT-ONE-ACCENT`, `U-DATA-TREND-PHASE-COLOUR`, `U-STORY-ODD-ONE-OUT-IN-CROWD`. Engine: colours come only from `theme.meaning.*`, which already enforces meaning over hex.

### 2.6 Depth and motivated light
- True 3D or mixed depth: 40% of craft 4 vs 8% of craft 1-2; flat 2D 27% vs 47% (measured). Parallax present in 53% of craft 4 vs 17% of craft 2 and 0% of craft 1. Camera never moves in 20% of craft 4 vs 59% of craft 2 and 79% of craft 1.
- Lighting described as motivated, keyed or shadowed: 67% craft 4 vs 40% craft 2 (measured). Glow or bloom texture is in 27% of craft-4 clips but only where the glow is the light source (a swinging bulb in n6ps31au, lens and glass in ofwwug96, rim light in phf7yt5z); glow used as decoration draws criticism in 33% of craft 1-2 notes (measured).
- Grain, paper or print texture: 33% craft 4 vs 14% craft 1-2 (measured).
- **Rule:** give every scene a depth cue (parallax, a slow camera breath, a contact shadow) and a light that comes from somewhere. Engine: `CameraRig`, `ParallaxLayers`, `Environment` / `ContactShadow`, `wiggle()` for breath.

---

## 3. What separates craft 4 from craft 2 (measured)

| Field | Craft 4 | Craft 3 | Craft 1-2 |
|---|---:|---:|---:|
| Story includes a reveal or payoff | 87% | 69% | 48% |
| Story includes a hook | 53% | 36% | 25% |
| Static camera only | 20% | 33% | 60% |
| Morph transition | 40% | 3% | 1% |
| Spring-overshoot technique | 0% | 3% | 8% |
| Scale-pop type entrance | 13% | 13% | 23% |
| Blur-in type entrance | 47% | 34% | 23% |
| Light theme | 33% | 25% | 13% |
| Production complexity (mean, 1-5) | 2.9 | 2.1 | 1.4 |
| Social-creator genre share | 20% | 29% | 53% |
| Logo-ident genre share | 47% | 11% | 16% |

**The craft-2 signature**, in the analysts' own repeated words: a clear idea executed with stock styling (generic, stock or template named in ~41% of notes at every tier, so it is not the separator), tiny type, a long static hold, scale-pop with overshoot, neon or glossy surfaces, one shot with entrances only and no payoff. **The craft-4 signature:** one idea carried by one object or thread to the end, a restrained palette with a meaningful accent, a moving camera, a motivated light source, and a reveal.

---

## 4. Visual languages by genre

Numbers per genre are measured on scored records (n), multi-tagged. "Craft 3+" = share of clips at craft 3 or 4. Reference clips from `GENRE_INDEX.md`.

**Social-creator** (n 419, craft 3+ 25%, median 5.0 s, 1.8 shots). Dark 75%, energetic and playful, scale-pop the top type entrance, footage and photo frames, hard cuts and zoom-throughs. Overshoot in 23% of easing notes. Best: editorial one-colour systems (iwyudhw2, wwbgen31), not sticker chaos. Reach for `U-COMP-FIXED-ANCHOR-SWAP`, `U-TRN-WHIP-SMEAR-HANDOFF`, `U-TXT-HAND-DRAWN-ANNOTATION`; presenter patterns only when a real person fronts it.

**Kinetic typography** (n 277, 39%, 5.0 s). Flat 2D half the time, static camera 56%. Scale-pop, blur-in and slide-in dominate. Craft rises with hierarchy and speech rhythm, not with more effects. Reach for `U-TXT-HIERARCHY-STACK`, `U-TXT-ACTIVE-ITEM-LIST`, `U-TXT-ESCALATING-BUILD`, `U-TXT-OPTICAL-SETTLE`.

**2D motion graphics** (n 250, 38%, 6.0 s). Layered 2.5D 56%, path-draw strokes and stagger, playful tone, element carry-over appears among the top transitions. Reach for `U-CAM-CONNECTOR-HOP-NODE-TOUR`, `U-DIA-SOURCE-TO-DESTINATION-LINK`, `U-TRN-ACCENT-SHAPE-FLOODS-FRAME`.

**Educational explainer** (n 146, 37%, 7.5 s, the longest). Flat 55%, path-draw in 56% of clips, flow diagrams and arrows, pull-out the top camera move, overshoot only 11%. The camera rides the drawing and then reveals the whole. Reach for `U-CAM-RIDE-DRAW-TIP-REVEAL`, `U-DIA-PATH-REVEALS-MILESTONES-ON-CONTACT`, `U-DATA-SEGMENT-BRINGS-LABEL`.

**Logo and brand ident** (n 140, 33%, 6.0 s, 1.3 shots). Joint most craft-4 clips (7, with kinetic type). Static camera 59%, but the best idents use light, lens or one shape carried into the mark (n6ps31au, ofwwug96, ulztdhxu, snm48ntg). Reach for `U-LOGO-LIGHT-REVEALS-STILL-MARK`, `U-LOGO-CONTENT-COLLAPSES-INTO-MARK`, `U-LOGO-RADIAL-MULTIPLY`, `U-LOGO-LOCKUP-MAKE-ROOM`.

**SaaS software demo** (n 120, 68%, 6.9 s). The most light and mid grounds (43%), layered 2.5D 65%, cursor-click simulation, hard cuts in 30% of clips, push-in camera. Real-UI timing and one morphing container separate craft 4 (ubga0eam, kdsdars9). Reach for `U-UI-SINGLE-CONTAINER-STATE-MORPH`, `U-UI-ITEM-ABSORBED-BY-TARGET`, `U-CAM-TILTED-SCREEN-DRIFT`, `U-UI-CLICK-SPAWNS-OUTPUT`.

**UI/UX walkthrough** (n 113, 46%, 6.0 s). Typewriter the top type, ui-cards and social UI, cursor clicks, hard cuts. Overshoot 21%: walkthroughs lean playful; keep springs felt, not seen. Reach for `U-UI-READING-ORDER-ASSEMBLY`, `U-UI-SEED-STRETCHES-TO-PROMPT`, `U-UI-TILT-SETTLES-AS-CONTENT-FILLS`.

**Data viz and infographic** (n 109, 39%, 6.0 s). Dark 83%, flat 61%, line charts and counters, the lowest overshoot of any big genre (7%). Labels arrive with their marks; colour carries the verdict. Reach for `U-DATA-TIP-RIDER-LABEL`, `U-DATA-TREND-PHASE-COLOUR`, `U-DATA-EMPTY-TRACK-FIRST`, `U-DATA-BAR-CASCADE-GROW`.

**Slideshow and photo montage** (n 77, 35%, 6.0 s, 2.2 shots). The most true-3D (34%), carousels and parallax, static type 62%. The photos are the content; motion is a frame system. Reach for `U-CAM-CYLINDER-CAROUSEL`, `U-CAM-EASED-TOUR-THEN-OVERVIEW`, `U-COMP-FAN-STACK-SHUFFLE`.

**Business and finance** (n 69, 43%, 6.0 s). Minimal-editorial and corporate, line charts, counters, coins. Counter-roll is the second type entrance. Reach for `U-DATA-COUNTER-LOCKED-FILL`, `U-DATA-TYPED-FIGURES`, `U-TRN-DIVE-INTO-STROKE-FILL` (the craft-4 finance clip rprnsxt5).

**History and documentary** (n 52, 85% craft 3+, the highest; 6.9 s, 2.3 shots). The only big genre near half light (40%), camera moves in 85% (push, pull, pan, dutch roll), photos, doodles, flash-white cuts, dramatic and retro tones. Stepped frame rate and boil belong here (`U-FX-ON-TWOS-BOIL`, `U-FX-SETTLING-BOIL`). Reach for `U-CAM-CONNECTOR-HOP-NODE-TOUR`, `U-CAM-ROSTRUM-DOCUMENT`, `U-COMP-LINKED-BY-LINE`.

**Tech and AI explainer** (n 47, 57%, 7.0 s). Typewriter first, search bars and prompts, morph transitions in 15% of clips, push-in camera. Hairline-and-glow language works when glow is the signal (kdsdars9). Reach for `U-UI-SEED-STRETCHES-TO-PROMPT`, `U-DIA-SIGNAL-FAN-OUT`, `U-CAM-DIVE-TO-DETAIL-RETURN`, `U-TXT-OPTICAL-SETTLE`.

Thin genres (science 2 clips, abstract 13, maps 23, event 7): treat any advice there as craft guidance.

---

## 5. The 20 patterns most worth knowing

All are `signature` tier. Craft and clip counts from `PATTERN_INDEX.json`; timing basis as stated in each spec. "Engine" = what exists in `engine/src/components/library` and `components/v2` today.

| # | Pattern | Says | Evidence | Timing | Engine now |
|---|---|---|---|---|---|
| 1 | `U-CAM-CONNECTOR-HOP-NODE-TOUR` | These are linked; follow the thread | 12 clips, craft 4 | legs 0.5-1.5 s, holds 0.6-1.5 s (est.) | `CameraRig` keys + `FlowDiagram`; no auto connector-angle camera |
| 2 | `U-CAM-RIDE-DRAW-TIP-REVEAL` | Each step matters; the whole is the payoff | 10, craft 3 | 0.5-1.5 s per step, pull-out 0.4-1.0 s (measured) | `LineChart` follow mode; reuse `lineFollowTransform` for other paths |
| 3 | `U-CAM-CLOSE-TO-CONTEXT-PULLBACK` | Curiosity, then understanding | 8, craft 4 | 0.3-2.0 s, out.expo (est.) | `CameraRig` |
| 4 | `U-TRN-ACCENT-SHAPE-FLOODS-FRAME` | Emphasis becomes the next world | 7, craft 4 | 0.3-1.5 s (measured) | `ShapeExpandTransition` |
| 5 | `U-TRN-WHIP-SMEAR-HANDOFF` | Fast change, same momentum | 7, craft 3 | 0.3-0.9 s, cut at peak (measured) | `WhipBlur` |
| 6 | `U-TXT-HAND-DRAWN-ANNOTATION` | Look here, a human points | 9, craft 3 | circle 0.3-1.2 s (est.) | `Callout` is clean only; hand-drawn stroke missing |
| 7 | `U-DIA-SOURCE-TO-DESTINATION-LINK` | A leads to B | 8, craft 3 | 0.8-2.0 s total (est.) | `FlowDiagram` |
| 8 | `U-TXT-ACTIVE-ITEM-LIST` | One at a time, out of many | 6, craft 4 | 0.4-0.7 s per step (est.) | build from `TextFx` + `C.whip`; no list component |
| 9 | `U-TXT-HIERARCHY-STACK` | Read the important words | 6, craft 3 | 0.15-0.7 s between chunks (measured) | `KineticHeadline`, `TextFx.Cut` |
| 10 | `U-COMP-FIXED-ANCHOR-SWAP` | One constant through change | 6, craft 3 | 0.2-2 s per swap (measured) | plain sequences |
| 11 | `U-TRN-CONVERGE-INTO-ONE` | Complexity in, one answer out | 6, craft 3 | 0.9-4 s (measured) | `ElementCarry` + `react(i)`; shape morph into pill missing |
| 12 | `U-COMP-MONO-CUTOUT-ONE-ACCENT` | The one coloured thing matters | 4, craft 4 | 0.7-1.0 s per element (est.) | needs cut-out assets; greyscale + `theme.meaning` |
| 13 | `U-LOGO-CONTENT-COLLAPSES-INTO-MARK` | All of this is one brand | 4, craft 4 | 1-3 s (measured) | `ElementCarry` + `in.cubic` |
| 14 | `U-TRN-DIVE-INTO-STROKE-FILL` | The detail is the door | 4, craft 4 | 0.83-0.87 s (measured) | `CameraRig`; log-scale zoom helper missing |
| 15 | `U-FX-LIGHT-MASK-REVEAL` | Revealed, not shown | 3, craft 4 | sweep ~0.6 s (measured) | mask + `spring` (damping 0.25-0.35); no light component |
| 16 | `U-TXT-OPTICAL-SETTLE` | Clarity arriving | 3, craft 4 | 0.6-0.65 s (measured) | missing: lens or refraction filter |
| 17 | `U-UI-SINGLE-CONTAINER-STATE-MORPH` | The product loop is one action | 2, craft 4 | 0.6-0.8 s per morph (est.) | `UICard` + `springTo`; no morph component |
| 18 | `U-STORY-ODD-ONE-OUT-IN-CROWD` | Be the different one | 2, craft 4 | 2-3 s establish (est.) | `CameraRig` + `C.drift`; crowd asset needed |
| 19 | `U-DATA-TREND-PHASE-COLOUR` | Good and bad stretches, no legend | 5, craft 3 | colour switch at vertex, 4-6 f (est.) | `LineChart`; per-segment colour to confirm |
| 20 | `U-OBJ-DROP-IMPACT-SETTLE` | It arrived and has weight | 5, craft 3 | 0.4-1.0 s per object (est.) | `withBounce` + `ContactShadow` |

Near-duplicates and alternatives for each are in `CROSS_FAMILY_LINKS.json` (91 groups). Example: #2 has six siblings across DIA, DATA and STORY; build it once.

---

## 6. Decision rules for a new brief

1. **Pick the genre language first** (section 4), then the tone. Do not carry Layer A's dark stage into a SaaS, documentary or social brief by default.
2. **Write the beat list with a hook and a reveal.** 87% of craft-4 clips have a reveal or payoff; half have a hook (measured).
3. **Choose one carrying device** (an object, a line, a container) and one accent with a declared meaning.
4. **Place every boundary:** carry or morph when the idea continues, hard cut on the beat when it changes.
5. **Give the camera one job** per scene (follow, reveal, breathe). Never leave a 3 s static hold without a breath or a build (craft guidance).
6. **Check the frame at phone size:** hero type at 6% W or more, ratio 2.5:1, no tiny labels.

---

## 7. Limits

- Sources are silent 720p template previews; audio guidance anywhere in Layer B is craft guidance.
- Craft scores and most timings are analyst estimates from contact sheets; the measured subset is marked in each pattern's `basis`.
- Craft 4 has 15 clips, so section 3 shows direction, not precision. Science, abstract, maps and events are thinly covered.
- Patterns are principles. Never copy a source clip's sequence or look.
- The library READMEs (`engine/src/components/library/README-*.md`) are not written yet; the "Engine now" column was read from component doc comments.
