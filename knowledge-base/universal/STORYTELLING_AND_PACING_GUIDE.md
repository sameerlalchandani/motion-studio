# Storytelling and pacing guide (Layer B)

How to shape a beat, a scene and a short piece: which arcs to use, how fast to open, how long to hold, where the reveal goes, and how each genre changes the rhythm.

**Evidence base.** 1,085 clip records (959 with a `story.structure`; the 126 without are variants), the per-clip shot lists, holds and per-frame motion in `reference-library/autoae/data/`, and the canonical `U-*` patterns. Numbers below are **measured** (from shot/hold/motion data), **observed (n clips)** (from records), or **craft guidance (not from the collection)**.

**Read this first: what a clip is.** Clip duration is 4.5 / 6.0 / 8.75 s (q25/median/q75, measured). Most clips are one **scene**, not a whole film. Use the arcs here for scenes and sections. For a full voiced reel, stack scenes inside the reel-level structure in `PRIMARY_MOTION_STYLE_DNA.md` §7 (Layer A). Where B and A disagree, the differences are listed at the end.

---

## 1. Arcs observed

### 1.1 The shape of a scene
- **Two or three roles per scene.** 50% of clips have 2 story roles, 38% have 3, 8% have 1, 4% have 4–5 (observed, 959).
- **Openers:** setup 54%, hook 29%, reveal 10% (observed, 959). **Closers:** payoff 20%, reveal 20%, ending 15%, emphasis 12%, explanation 10%, CTA 6%, loop 4%.
- **Most common transitions between roles:** setup→reveal 174, setup→explanation 168, explanation→payoff 75, hook→reveal 72, reveal→ending 70, setup→emphasis 65 (observed bigrams).
- **Higher craft carries more story.** Craft-3/4 clips average 2.69/3.27 roles and are still for a median 40% of frames. Craft-2 clips average 2.23 roles and are still 55% of the time; craft-1 clips 1.71 roles and 86% still (measured). The better clips have more turns and less dead time, not more decoration.

### 1.2 Top arcs overall (observed, 959)

| Arc | Clips | Use it for |
|---|---|---|
| setup › reveal | 96 | Titles, logos, product heroes: build the stage, then show the thing |
| setup › explanation | 59 | Process and diagram scenes with no single punchline |
| setup › explanation › payoff | 56 | Explainers: the mechanism ends in a result |
| hook › reveal | 46 | Social and kinetic openers |
| setup › emphasis | 36 | One key word or number pushed after context |
| hook › emphasis | 32 | Kinetic type: grab, then hit the word |
| reveal › ending | 32 | Logo stings: the mark *is* the opening |
| setup › comparison (› payoff) | 26 (+14) | Versus scenes, which usually resolve to a winner |

### 1.3 Arcs per genre (observed; n = clips with a structure)

| Genre group | n | Top arcs | Roles that define it |
|---|---|---|---|
| Documentary (history) | 52 | setup›reveal 8, hook›emphasis 5, hook›reveal 4, hook›setup›reveal 4 | hook 52%, reveal 44%; ends on reveal 37% |
| Social creator | 419 | setup›reveal 41, hook›reveal 33, setup›explanation 24, hook›emphasis 19 | hook 39%, CTA 11%, proof 10% |
| SaaS / UI | 185 | setup›reveal 17, setup›explanation›payoff 16, setup›proof 8 | proof 21%, CTA 16%; ends on payoff 25% |
| Cinematic narrative | 31 | hook›setup›reveal 5, setup›reveal 4, hook›reveal 3 | reveal 58%, hook 52%; almost never CTA |
| Data / finance | 137 | setup›explanation 13, setup›proof 9, setup›comparison 9 | payoff 33%, comparison 18%, problem 9% |
| Explainer (edu, tech) | 188 | setup›explanation›payoff 32, setup›explanation 28, setup›comparison 12 | explanation 63%, payoff 32% |
| Logo / ident | 140 | reveal›ending 25, setup›reveal 18, setup›reveal›ending 13 | reveal 85%, ending 41% |
| Kinetic type | 277 | hook›emphasis 29, hook›reveal 19, setup›reveal 17 | hook 55%, emphasis 35% |
| Slideshow | 77 | setup›reveal 20, setup›loop 5 | loop 13% |
| Product / 3D | 62 | setup›reveal 10, hook›reveal›payoff 4, reveal›loop 4 | loop 15% |

Reference clips (craft ≥ 3): documentary `7ttpxiq2`, `41on3m76` (hook›setup›reveal); social `34s2prw9`, `8g6dkobl` (hook›reveal); SaaS `5080r8ne`, `assd4vsg` (setup›explanation›payoff); data `3a5kvwca`, `n9nm8lg0` (setup›comparison›payoff); explainer `11p6feq3`, `2c8pv0q2`; cinematic `cf1fhml4`, `gdma0jek`.

**Rule.** Choose the arc from the genre's defining role. If you can't name a scene's two roles, it's a decoration shot. Cut it or merge it.

---

## 2. Hooks: the first 1–2 seconds

### 2.1 Numbers
- **The hook lands early.** Hook beats sit at 0.4 / 0.67 / 1.1 s (q25/median/q75). 74% land by 1.0 s and 96% by 2.0 s (observed, 290 beats).
- **Frame 0 moves.** 85% of clips have real motion in the first 0.5 s (mean frame diff > 0.1). Only 17% open on a held still (measured). Documentary 97% and social 92% move in the first half second. Explainers 76% and data 78% open more calmly.
- **The opening is the busiest stretch.** In 66% of clips the first 2 s have more motion than the rest, with a median ratio of 1.46×. Social 1.70×, logo 1.81×, SaaS 1.15×, explainer 1.19× (measured, 1,063).
- **Portrait opens harder.** 47% of portrait clips have a hook role versus 23% of landscape (observed, 280 / 679).

### 2.2 Hook devices (observed; keyword-classed hook beats, 290)

| Device | Share | Pattern examples |
|---|---|---|
| A word or headline lands at full force | ~50% | `U-TXT-OVERSCALE-SLAM` (slam 0.2–0.4 s), `U-TXT-ESCALATING-BUILD`, `U-TXT-CONTAINER-FORMS-AROUND-WORD` |
| A figure, object or character appears | ~11% | `U-STORY-ODD-ONE-OUT-IN-CROWD`, `U-COMP-HAND-PRESENTS-OBJECT`, `U-TXT-PHYSICAL-PROP-AGENCY` |
| A UI action (type, click, query) | ~8% | `U-UI-SEED-STRETCHES-TO-PROMPT`, `U-STORY-SEARCH-QUERY-CTA` (typing ~1 s) |
| A question or mystery | ~7% | `U-STORY-POV-SEARCH-MASK`, `U-STORY-CLUE-CLOSEUPS-THEN-WIDE` (close-ups 1.3–1.6 s each), `U-STORY-MOSAIC-TEASE-RESOLVE` |
| Footage or photo | ~7% | `U-STORY-KEYWORD-ACROSS-SOURCES` (0.7–1.4 s per shot), `U-STORY-BURST-SETTLES-ON-FACE` |
| A number or date | ~6% | `U-STORY-NUMBER-THEN-CONTEXT` (~1.3 s per beat), `U-DATA-COUNT-THEN-LEAP` |
| Close-up that pulls back to context | — | `U-CAM-CLOSE-TO-CONTEXT-PULLBACK` (signature, craft 4, 0.3–2.0 s): curiosity first, understanding second |
| A problem colour beat | — | `U-STORY-ALARM-COLOUR-BEAT` (~0.8 s tint flip) |

**Patterns that most often start in the first 0.5 s** (measured from instance timings): `U-FX-ON-TWOS-BOIL` (7), then `U-TXT-OVERSCALE-SLAM`, `U-TXT-ESCALATING-BUILD`, `U-TXT-PROBE-PASS`, `U-CAM-CLOSE-TO-CONTEXT-PULLBACK`, `U-CAM-RIDE-DRAW-TIP-REVEAL`, `U-UI-SEED-STRETCHES-TO-PROMPT`, `U-UI-LINE-GROWS-INTO-PANEL` and `U-COMP-LINKED-BY-LINE` (5 each). Among patterns starting by 1.0 s, the top techniques are stagger-cascade 130, path-draw-stroke 114, ease-out-entrance 86 and scale-burst 62 (observed).

### 2.3 Hook rules
- Something is moving at frame 0. The hook element is readable by 0.7 s and fully set by 1.1 s. A held still opening is allowed only for explainers or data, and only if the first change comes before 0.5 s.
- **Don't spend the hook on a logo.** Logo hooks are 6% of hook beats, almost all in logo-genre clips.
- Front-load the energy: make the first 2 s 1.2–1.8× as busy as the body (SaaS and explainers at the low end, social and logos at the high end). After that, motion has to *earn* attention.
- Build hook arrivals on `C.land` (arrives at speed). Use `C.whip` for a state-change hook such as a tint flip or a swap.

---

## 3. Beat lengths and shot counts

### 3.1 By duration (measured, 1,085)

| Clip length | n | Seconds per story beat (q25/med/q75) | Story roles (mean) | Multi-shot | Shot length in multi-shot clips (med) |
|---|---|---|---|---|---|
| < 5 s | 305 | 1.34 / 1.52 / 2.02 | 2.05 | 31% | 0.73 s |
| 5–8 s | 425 | 1.99 / 2.39 / 2.98 | 2.40 | 28% | 1.20 s |
| 8–12 s | 263 | 2.67 / 3.33 / 4.00 | 2.62 | 28% | 2.00 s |
| 12–20 s | 82 | 3.42 / 4.19 / 5.00 | 3.03 | 44% | 2.27 s |

**Rule.** Beats stretch with length: about 1.5 s each under 5 s, about 2.4 s at 5–8 s, and 3.3–4.2 s at 8–20 s. Longer pieces add *roles* (one per ~3–4 s) as well as time. One shot is the norm: the median clip has 1 shot, and only 30% cut at all.

### 3.2 By genre (measured)

| Genre group | Median duration | Multi-shot | Median shot (multi-shot clips) | Median still ratio |
|---|---|---|---|---|
| Social | 5.2 s | 39% | 1.10 s | 0.51 |
| Kinetic type | 5.2 s | 32% | 0.93 s | 0.50 |
| Slideshow | 6.5 s | 48% | 0.83 s | 0.43 |
| Documentary | 7.7 s | 39% | 1.20 s | 0.48 |
| Cinematic | 7.0 s | 47% | 1.20 s | **0.19** |
| Product / 3D | 8.6 s | 34% | 0.97 s | 0.36 |
| SaaS / UI | 6.8 s | 31% | **2.27 s** | 0.39 |
| Explainer | 7.5 s | 26% | 1.87 s | 0.53 |
| Data / finance | 6.5 s | 22% | 1.63 s | 0.54 |
| Logo | 6.0 s | 21% | 2.10 s | 0.53 |

Portrait cuts a little faster than landscape (median shot 1.13 vs 1.47 s, measured).

---

## 4. Holds and breathing room

- **About a second is the unit.** Hold length is 0.70 / 1.06 / 1.93 s, with 1.44 holds per clip (measured). Maps and data hold longer (median 1.42 and 1.23 s). Kinetic type and SaaS hold shortest (1.00 and 0.97 s).
- **Hold after the turn, not after the setup.** A hold starts within 1 s of 46% of payoff beats (median 1.70 s), 42% of reveals (1.43 s) and 47% of CTAs (1.30 s), but only 27% of setups (0.84 s) and 32% of emphasis beats (1.06 s) (measured).
- **End on a hold.** 56% of clips end on one. Its median is 1.83 s: documentary 2.50 s, explainer 1.96 s, logo 1.87 s, kinetic 1.60 s. Logos (65%) and explainers (62%) end held most often (measured).
- **Cinematic barely stops.** The median still ratio is 0.19, with 0.68 holds per clip, but each hold is longer (1.60 s). The camera keeps moving, and the few rests are deliberate.

**Rules**
1. After a reveal or payoff, hold **1.2–1.8 s**. Readable payoffs (a number with a label, or a UI result) get **≥ 1.7 s**.
2. Don't hold after a setup. Go straight on (≤ 0.8 s).
3. A held frame is not a frozen frame. Breathe with `C.drift`, using `wiggle()` or a slow `tween`. Layer A's 0.5–2%/s drift is a good default (Layer A guidance). Only data and explainer scenes should go fully static, and only on the final read.
4. Final hold: 1.5–2.5 s for documentary and explainers, ~1.6 s for kinetic and social, 0 s when the piece loops (see §6).
5. **Audio (craft guidance, not from the collection; the clips are silent):** put holds under a sustained note or a breath in the VO. Never hold across a downbeat that should land something.

---

## 5. Reveals and payoffs

### 5.1 Where they fall (observed beats; fraction of clip duration, q25/med/q75)

| Role | Position | Absolute time (med) |
|---|---|---|
| hook | 0.06 / **0.12** / 0.19 | 0.67 s |
| setup | 0.07 / 0.13 / 0.22 | 0.90 s |
| problem | 0.20 / 0.33 / 0.40 | 1.80 s |
| reveal | 0.26 / **0.42** / 0.59 | 2.40 s |
| explanation | 0.33 / 0.46 / 0.57 | 3.20 s |
| emphasis / comparison / proof | ~0.50 | 2.8–3.2 s |
| payoff | 0.62 / **0.73** / 0.83 | 4.94 s |
| ending | 0.67 / 0.83 / 0.92 | 5.70 s |
| loop | 0.75 / 0.93 / 0.99 | 5.30 s |

The first reveal or payoff comes at 1.8 / 3.0 / 4.7 s, and 2.64 s of clip (median) is left after it (measured).

**Rules**
- **Reveal at about 40%, pay off at about 70–75%, and leave 25–30% of the time for the read.** In a 6 s scene: reveal near 2.4 s, payoff near 4.4 s, then 1.6 s+ of hold or ending.
- A problem beat goes at about 1/3 and must be resolved by the payoff. `U-STORY-ALARM-COLOUR-BEAT` names it, and the fix arrives later.
- **Withhold, then release.** A stated delay makes a reveal stronger:
  - `U-STORY-WINDUP-PAYOFF`: build 0.5–3.5 s, pause 0.2–0.4 s, pop ~0.5 s, settle ~1.3 s. Build the wind-up with `anticipate()`.
  - `U-STORY-MOSAIC-TEASE-RESOLVE`: tease in the hook, resolve later; each resolve 0.2–0.3 s.
  - `U-STORY-FLIP-ONE-OF-THREE`: flip ~0.25 s, then punch in on a cut.
  - `U-STORY-MANY-TO-ONE`: removal ~0.5 s, recentre 0.5–0.8 s. Abundance narrows to the answer.
  - `U-DATA-EMPTY-TRACK-FIRST`: show the scale before the value. The value pass should feel about twice as fast.
  - `U-TXT-SETUP-PAYOFF-SCALE`: payoff 0.3–1.0 s after the setup line.
- **Summary payoffs pull back.** `U-STORY-PULL-BACK-TO-WHOLE` (pull-back 0.5–1.0 s, headline at ~70% of it), `U-CAM-BUILD-FOLLOW-THEN-PULLOUT` (also a frequent closer), `U-CAM-CONNECTOR-HOP-NODE-TOUR` (hold–travel–hold; shorten later legs). Pull-backs use `C.heavy` or a decelerating ease, and the tour can accelerate with `ramp('ramp.speedUp')`.
- **Reframe payoff:** `U-STORY-ZOOM-OUT-REVERSES-MEANING`. Phase 1 ~2.3 s, then the turn plus pull-back ~0.9 s (measured). Use it when the wider view says the opposite.

---

## 6. Endings and CTAs

- **How scenes end** (observed): payoff/reveal 40%, ending 15%, emphasis 12%, CTA 6%, loop 4%. CTAs are rare in this collection (7% of clips have one). SaaS (16%) and social (11%) use them most.
- **CTA length:** from the CTA beat to the end is 1.0 / 1.83 / 4.6 s (q25/med/q75, measured). 60% of CTA-ending clips finish on a hold, median 1.0 s.
- **Loops** (40 clips) mostly don't end on a hold (median end hold 0 s). They return to the start state instead: `U-OBJ-IDLE-HERO-LOOP` and `U-OBJ-PIVOT-OSCILLATION-LOOP`, slideshow `setup › loop`, product `reveal › loop`.

| Ending | When | Pattern / numbers |
|---|---|---|
| CTA out of the story | The action is the result of what was shown (SaaS, apps) | `U-UI-COLLAPSE-INTO-CTA`: collapse 0.7–0.9 s, **hold CTA ≥ 1.5 s** |
| CTA as a search | The viewer was already looking for it | `U-STORY-SEARCH-QUERY-CTA`: 2–4 s total, typing ~1 s |
| Brand sign-off | Logo stings and section ends | `U-LOGO-CONTENT-COLLAPSES-INTO-MARK` (collapse 0.3–0.6 s, grow 0.4–0.8 s) |
| Summary wide | Lists and processes | `U-CAM-BUILD-FOLLOW-THEN-PULLOUT`, `U-STORY-PULL-BACK-TO-WHOLE` |
| Exit | Kinetic type into the next scene | `U-TXT-LETTER-DISPERSE-EXIT` (common closer); exits on `C.leave` |
| Loop | Social autoplay, idle screens | Last frame equals frame 0 (Layer A: 6 f crossfade, 22 f hold) |

**Rules.** One CTA, held ≥ 1.5 s, in the last 2–5 s. Don't add a CTA to cinematic or documentary scenes (0 of 31 and 1 of 52 observed). In those, end on the reveal plus a 2–2.5 s hold.

---

## 7. Pacing per genre

| | Documentary | Social / kinetic | SaaS / UI | Cinematic | Data stories |
|---|---|---|---|---|---|
| Arc | hook › setup › reveal | hook › reveal / emphasis | setup › explanation › payoff (› CTA) | hook › setup › reveal | setup › explanation/comparison › payoff |
| Open | Moving at frame 0 (97%) | Hardest open (1.7× energy) | Calmer open (1.15×), state first | Moving, often a flash | May open still (22%) |
| Cutting | 39% multi-shot, ~1.2 s shots; hard cut, flash-white 0.3 s, match-cut | 39% multi-shot, 0.9–1.1 s shots; zoom-through 0.4 s, push 0.5 s, whip 0.4 s | 31%, long 2.3 s shots; dissolve 0.3 s, morph 0.7 s | 47%, 1.2 s shots; 71% use transitions (flash, snap-reframe 0.05 s, glitch) | 22%, 1.6 s shots; push 0.5 s |
| Holds | Long end read (2.5 s) | Short (1.0 s), many beats | ~1 s holds, frequent | Few (0.68/clip) but 1.6 s; camera always drifting | Longest reads (1.2 s+, end 2 s) |
| Payoff | The reveal is the end | Emphasis or payoff word | Proof or result (21% proof) | Reveal (58%) | A number with context |

All figures above are measured or observed (§1–§4).

**Per-genre adjustments**
- **Documentary:** clue or question hooks (`U-STORY-CLUE-CLOSEUPS-THEN-WIDE`, `U-STORY-KEYWORD-ACROSS-SOURCES`), a long final read. A fast cut run (~3 cuts/s) belongs in the hook (`32xfi4fs`).
- **Social:** two roles in ~5 s. Beat-synced swaps: `U-STORY-SUBJECT-SWAP-STUTTER` (0.25–0.3 s), `U-COMP-FIXED-ANCHOR-SWAP`.
- **SaaS:** one interaction per 2–3 s beat. The result holds before anything moves again. Prefer carry-over or morph to cuts.
- **Cinematic:** continuous camera with flash or hard-cut punctuation. Reveal late, no CTA.
- **Data and explainers:** establish the scale or the setup, then one number or step per beat. Comparisons resolve to a payoff. A still open is fine here.

---

## 8. Semantic content type → story devices

The records don't tag content type, so each type is a proxy set built from tags. Concept = process-steps, flow or network. Statistic = stat or chart use, counter or KPI. Timeline = timeline or map. Interface = app-demo or screen, search and chat graphics. Transformation = shape-morph or morph transitions. Event = announcement, countdown or event-promo. Abstract = abstract genre or gradient blobs. Abstract (45) and transformation (53) are thin sets.

| Type | n | Dominant arc (observed) | s/beat (med) | Still (med) | Reveal/payoff position (med) | Story device |
|---|---|---|---|---|---|---|
| Concept | 162 | setup›explanation›payoff 34; explanation in 79% | 2.62 | 0.54 | 0.68 | Build in speaking order and follow the active step; finish with a pull-back to the whole |
| Statistic | 181 | setup›proof 12; proof 23%, emphasis 23% | 2.50 | 0.58 | 0.59 | Scale first, value second; one number per beat; hold the read ≥ 1.7 s |
| Comparison | 122 | setup›comparison 25, ›payoff 14 | 2.52 | 0.58 | 0.60 | Shared stage, alternate emphasis, resolve to a winner or a verdict |
| Timeline | 70 | setup›explanation›payoff 9, ›ending 8 | 2.67 | 0.51 | 0.66 | Travelling marker or fixed read point; stops are chapters |
| Interface | 154 | setup›reveal 13, ›explanation›payoff 12; hook 36% | 2.45 | **0.36** | 0.66 | Action → consequence; a cursor or prompt drives every beat; CTA allowed |
| Transformation | 53 | setup›reveal; hook 42%, ending 30% | 2.50 | 0.54 | 0.67 | Before *becomes* after in one continuous move, never a cut |
| Event | 70 | setup›reveal 12; reveal 49% | 2.43 | 0.51 | **0.56** | Tease, then a decisive reveal; date and place on the payoff |
| Abstract | 45 | reveal 61%, hook 51% | **2.16** | 0.42 | 0.66 | Metaphor or type in space; faster beats, shape-led transitions |

Engine mapping: concept → `FlowDiagram`, `StepList`, `NetworkGraph`, `CycleDiagram`, `CameraRig`. Statistic → `StatBlock`, `Counter`, `BarChart`, `LineChart`, `ProgressRing`, `KPIRow`. Comparison → `ComparisonSplit`. Timeline → `Timeline`, `RouteMap`. Interface → `AppWindow`, `SearchBar`, `Cursor`, `Toast`, `ChatBubbles`, `PhoneFrame2D`. Transformation → `ElementCarry`, `ShapeExpandTransition`. Event → `TitleCard`, `KineticHeadline`, `BeatPulse`. Abstract → `KineticHeadline`, `Particles`, `ParallaxLayers`.

---

## 9. Semantic content type → pattern shortlist

Ranked by how often each pattern appears in that type's clips, preferring the signature and common tiers (`PATTERN_INDEX.json`).

| Type | Patterns |
|---|---|
| Concept | `U-CAM-CONNECTOR-HOP-NODE-TOUR` (sig, 12 clips, craft 4), `U-CAM-RIDE-DRAW-TIP-REVEAL` (sig), `U-DIA-SOURCE-TO-DESTINATION-LINK` (sig), `U-DIA-ONE-NODE-TO-WHOLE-MAP` (common) |
| Statistic | `U-DATA-TREND-PHASE-COLOUR` (sig), `U-DATA-BAR-CASCADE-GROW` (sig), `U-DATA-TIP-RIDER-LABEL` (sig), `U-DATA-EMPTY-TRACK-FIRST` (common) |
| Comparison | `U-DATA-TUG-OF-WAR` (common), `U-DIA-DIRECT-VS-DETOUR-PATH` (common), `U-COMP-SHIFT-ASIDE-FOR-PARTNER` (sig), `U-COMP-ACCENT-AMONG-IDENTICALS` (sig, craft 4) |
| Timeline | `U-DIA-PATH-REVEALS-MILESTONES-ON-CONTACT` (sig), `U-DATA-MILESTONE-TRACK` (common), `U-UI-SET-PASSES-FIXED-FOCUS` (sig) |
| Interface | `U-UI-SEED-STRETCHES-TO-PROMPT` (sig), `U-UI-ITEM-ABSORBED-BY-TARGET` (sig), `U-CAM-DIVE-TO-DETAIL-RETURN` (sig), `U-UI-QUERY-THEN-RESULTS` (common) |
| Transformation | `U-UI-LINE-GROWS-INTO-PANEL` (sig), `U-TRN-ACCENT-SHAPE-FLOODS-FRAME` (sig, craft 4), `U-TRN-CONVERGE-INTO-ONE` (sig), `U-LOGO-CONTENT-COLLAPSES-INTO-MARK` (sig, craft 4) |
| Event | `U-TXT-SLOT-REWRITE` (common), `U-OBJ-FACE-DOWN-FLIP-REVEAL` (common), `U-TXT-LIGHT-IGNITION` (common), `U-OBJ-POCKET-EMERGE-REVEAL` (common) |
| Abstract | `U-TXT-MOVING-TYPE-TRACK` (sig), `U-TRN-ACCENT-SHAPE-FLOODS-FRAME` (sig), `U-TXT-DIM-TO-INK-WORD-BUILD` (sig), `U-FX-ORBIT-CONVERGE-IMPACT` (common) |

The STORY family adds structure on top of any of these: `U-STORY-RECURRING-MOTIF` stitches chapters together, `U-STORY-PRESENTER-STEERS-BEATS` gives 1–2.5 s per point when there's a guide, and `U-STORY-PATH-RIDE-STEPS` gives ~1.4 s per step on a problem→solution path.

---

## 10. Do / don't

**Do**
- Name two roles per scene before you animate. Add a role every 3–4 s past 8 s.
- Land the hook by 0.7 s, with the first 2 s busier than the body.
- Reveal at ~40%, pay off at ~70%, and hold 1.2–1.8 s after either.
- Match the cut rate to the genre: cinematic keeps moving, data holds, SaaS uses long shots, social cuts at ~1 s.

**Don't**
- Hold after a setup, or let a scene go still for more than half its frames when it isn't a data or explainer read. Low craft goes with high stillness (§1.1).
- Put a CTA in cinematic or documentary scenes, or use more than one CTA anywhere.
- Hook with a static logo outside logo stings.
- Cut a transformation. The before has to become the after.

---

## 11. Where Layer B differs from Layer A

| Topic | Layer A (`PRIMARY_MOTION_STYLE_DNA.md` §7, 36 VO reels) | Layer B (this guide) |
|---|---|---|
| Unit | A whole ~60 s voiced reel | One scene of ~6 s |
| Hook | Segment ends at a median of 4.2 s | The hook element lands at a median of 0.67 s; this is the first beat *inside* A's hook segment |
| Cuts | 0–3 per reel, continuity over cuts | 30% of scenes cut; social, slideshow and cinematic cut at 0.8–1.2 s |
| Transitions | Carry the object, hide in pauses | 49% of scenes use a visible transition (zoom-through 0.4 s, push 0.5 s, whip 0.4 s, flash 0.3 s), chosen per genre |
| Endings | CTA in the last ~3.5 s, then a loop to frame 0 | CTA is rare (7%). 56% end on a 1.8 s hold. Loops only for social, slideshow and product |

Use A's segment table for the whole piece and B's numbers for every scene inside it.

---

## 12. Engine gaps

Everything above can be built with `engine/src/lib/motion.ts`: `C.land` (hooks), `C.heavy` (pull-backs), `C.whip` (state flips), `C.leave` (exits), `C.drift` + `wiggle` (live holds), `anticipate` (wind-ups), `ramp` (accelerating tours), `react` (staggers), `springTo` (settles). Missing pieces:
- No general shape/path **morph** primitive. Only `ShapeExpandTransition` exists, and the transformation scenes need one.
- No **loop-to-frame-0** helper (last frame = first frame).
- No **mosaic/pixel resolve** for `U-STORY-MOSAIC-TEASE-RESOLVE`.
- No **end-card / CTA** component. Compose `TitleCard` + `SearchBar` + `Cursor` for now.
