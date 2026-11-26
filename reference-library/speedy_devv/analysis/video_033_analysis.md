# video_033 — Why new tires have little hairs (vent spew)
Source: https://www.instagram.com/reel/DfClkawMnzR/ · 55.52s · 30 fps
Sampling: 3 contact sheets at 1 fps + 25 frame_strip close-ups (13 at 30 fps, 11 at 15 fps, 1 at 10 fps; 904 frames, about 41 s covered at 10 fps or more) + measure_frame on 13 regions. Shot 18's push-in (46.7–48.3) comes from the sheets only (est.).

## Summary
A myth-busting explainer: "the hairs aren't for grip, they're rubber that escaped". It follows the tire's life in order: green tire, curing press, steam bladder, trapped air, vent holes, rubber squeezing in, mold opening, wear-off, payoff. The whole reel plays as **one continuous 3D camera journey** through a photoreal world (dives, trucks, tilts, a section cut), with only one real hard-cut moment (the toothpaste insert). It ends on the same floating hero tire it opened on. What makes it work: cause and effect happen in the same shot (air drains, rubber follows, the mold pulls away and the hairs stay behind), and colour carries meaning, with air always shown in blue.

## A. Typography
- **Caption:** house style confirmed. "It" cap height 53 px, centred y 358 px = **0.186 H** (measured). Active word Bold #F8F8F8. Prior words ~#686868 (measured). Phrases are short (1–4 words, max 2 lines).
- **Keyword box:** stroke ~#4878C8, fill ~#182838 (measured, quantised; consistent with #4375CD/#081528). Two handles. **Almost every phrase has a box** (about 40 boxed words, est.). The box holds on its word while later words in the phrase arrive.
- **Inline icons:** an orange tire-outline icon before "tires", a fire emoji before "170", a toothpaste emoji before "toothpaste".
- **Stage labels:** tracked uppercase white on a hairline leader ("VENT SPEW", "GREEN TIRE", "BLADDER", "170 °C", "BLADDER 350 PSI", "AIR", "DENT", "≈ 1 mm"), caps about 18–20 px (est.).
- **Odometer:** bold white digits about 50 px tall plus a small "MI" unit, at x 0.09–0.26 W, y 0.717 H (measured).
- **Disclosure note:** tiny grey #A8A8A8 text at the bottom-left, y 0.804 H (measured). It changes per scene: "Magnified illustration", "Heat shown in colour", "Illustrative".

## B. Text animation
- Word blur-in takes **1 frame** ("do" f11→f12, measured). Phrase clear is 1 grey frame then 2 blank frames (f20–22, measured).
- The keyword box builds over about **5 frames**: handles, then stroke, then fill (f24–28 and f61–66, measured). That is a frame slower than video_001's 4.
- Leader labels blur in over 2 frames, 0–3 frames after their spoken word ("170 °C" f435–437, "VENT SPEW" f164, "BLADDER 350 PSI" f637; measured).
- Labels **re-title in place** for comparisons: AIR → DENT, BLADDER 350 PSI → YOUR TIRE 35 PSI (NEW TXT-LABEL-SWAP-INPLACE).

## C. Motion design
- **Camera is the main animator.** Dives with defocus blur last 0.5–0.57 s (f43–60, f136–150; measured); pull-outs take 0.37–0.7 s. Over the press there is a truck (0.8 s), a tilt up and back (1.2 s), then a vertical section-cut reveal (11 f). Flow peaks of 13,670 and 14,447 px/s are blur, not speed.
- Objects entering (gauges, toothpaste tube) arrive already moving, with motion blur and an ease-out with no overshoot (gauges f620–631, tube f1133–1136; measured).
- Material storytelling: the tread wipes off top-down (14 f), a fingertip pokes a dent, the seams glow orange for heat, a blue air slug drains along a bore (~1.3 s, near-linear) and brown rubber follows, the mold slides away and leaves the hairs standing, and blue bubbles bud from the hair tips and rise.
- The odometer drum-rolls 000→100 MI over 1.8 s, roughly linear with an ease-out landing (measured at 15 fps).

## D. Composition
- Full-bleed photoreal renders. **No black void**: a dark speckled studio floor, mean luma 39 (events.json). The narrator is absent from 0 to 3.1 s and rises in during the first pull-out (f95–100).
- The subject is kept in 0.25–0.70 H and the caption floats over the render. The odometer sits just at the top of the narrator zone (0.717 H).
- One focal subject per beat. Macro views use a diagonal seam split (steel on the left, rubber on the right) with the event at the boundary.

## E. Transitions & editing
- events.json: 3 hard changes (mean 13.87 s, median 7.95 s). **None is a plain cut.** 3.333 is a blurred pull-out, 39.567 the whip back from the toothpaste, and 43.333 blur inside the pull-back through the hair field.
- Scene level: 19 shots, mean 2.92 s, median 2.4 s.
- Vocabulary: zoom-dive/pull-out (CAM-ZOOM-DIVE), truck and tilt, a vertical section-cut reveal, a shared-object match (the air bubble holds while the steel swaps to a holed block, 3 f), and a whip out to the insert and back (2 f smear, 2 f empty set, 4 f fly-in; return ends on a 1-frame cut).
- The bookend ends on the opening framing, so the loop is seamless.

## F. Audio sync
- 198 words/min. Pauses of 0.3–0.5 s line up with camera moves ("escaped." 5.76 → pull-out at 6.2; "Celsius." 16.02 → tilt at 16.5).
- Visuals land on the noun: "no" → tread wipe (7.73 vs 7.78), "squeeze" → hand squeeze, "mark" → bubbles bud (~0.4 s late).
- SFX candidates: **19.66** (bladder, 0.16 s from a word) and **42.04** (mold opens, 0.2 s from a word). All other transients are unverifiable.

## G. Visual language
Photoreal industrial macro on a dark set, with honest disclosure notes ("Magnified illustration", "Heat shown in colour"). Legend colours stay consistent: air is translucent blue, rubber is brown/orange, heat is thin orange seams. The everyday metaphor (toothpaste) appears for exactly one sentence. It feels premium because the camera never jumps: every fact is a place the camera travels to.

## Strongest techniques
- One-take camera journey through a single 3D world instead of cuts.
- Cause and effect shown in the same frame: air drains, then rubber fills, then the mold opens and the hairs remain.
- A strict colour legend (air = blue) carried from the macro scenes to the final bubbles.
- In-place label swaps for comparisons (350 vs 35 PSI).
- A bookend loop whose closing line repeats the hook's myth.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-PHRASE-CLEAR, CAP-KEYWORD-SELECT-BOX, CAP-INLINE-EMOJI-ICON, CAM-ZOOM-DIVE, CAM-TRUCK-PAN, CAM-CRANE-TILT, TXT-LEADER-CALLOUT, TXT-DISCLOSURE-NOTE, TXT-LIVE-COUNTER, OBJ-DIGIT-DRUM-ROLL, OBJ-FLYIN-BLUR, TRN-SHARED-OBJECT-MATCH, DIA-LITERAL-METAPHOR-INSERT, TRN-LOOP-BOOKEND.
NEW: FX-STRAND-LIGHT-TRACE (one of many strands lights root to tip) · OBJ-DETAIL-STRIP-WIPE (tread wipes off to the raw state) · DIA-FINGER-PRESS-DENT · FX-HEAT-SEAM-GLOW · TRN-SECTION-CUT-REVEAL · DIA-INNER-INFLATE-PRESS (est.) · TXT-LABEL-SWAP-INPLACE · DIA-CHANNEL-DRAIN-FILL · TRN-WHIP-INSERT-RETURN · DIA-MOLD-RELEASE-RESIDUE · FX-BUBBLE-RELEASE-RISE.

## Differences from house style
- The background is a **lit photoreal studio** (luma 39), not pure #000.
- The stage is full-bleed. The caption floats over the 3D render instead of a separate band, and the narrator overlays the render.
- The keyword box builds in about 5 frames (vs 4) and is used on nearly every phrase.
- The camera does the transitions. There are almost no cuts; the only hard-cut moment is the whip return from the insert.
- Numbers in the caption are spelled out ("ten") while labels use figures ("350 PSI").
