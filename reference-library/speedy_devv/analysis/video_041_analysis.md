# video_041 — How wireless charging works (a flipping magnet, not electricity crossing the gap)
Source: https://www.instagram.com/reel/DeuP1IBs3po/ · 82.99s · 30 fps
Sampling: 5 contact sheets at 1 fps + 18 frame_strip close-ups at 30 fps (719 frames, about 24 s frame by frame) + measure_frame on 7 frames. Internals of shots 3, 10, 13–14 and parts of 5, 7, 8 come from the sheets only (est.).

## Summary
Paradox hook (phone charges through a case, keys stay cold), then a myth correction ("it isn't electricity crossing the gap") and a step-by-step mechanism: pad coil, alternating current, magnet, phone coil, rectifier chip. The same model then answers three follow-ups: why keys don't heat (ping and reply), why phones get warm (misaligned coils), and why MagSafe has magnets. It works because one diagram vocabulary (copper = electricity, gold = field, green = reply, orange = heat) carries through photoreal, X-ray and section views, and every liberty is disclosed on screen.

## A. Typography
- **Caption:** centred at **y 0.190 H** (measured, matches the house 18.6%). "Your phone" bbox is 68 px tall, so about 64–66 px Figtree-like (measured). Active #FBFBFB, prior #696969 (measured). Max 2 lines.
- **Keyword box:** 2 handles, stroke/handles ~#5673AA, fill ~#162237 (measured medians, a bit lighter than video_001's #081528 because of anti-aliasing).
- **Inline emoji** before nouns: phone, key, lightning, magnet, fire.
- **Leader labels:** bold tracked caps, white, ~24 px (measured 25 px bbox for "PLASTIC CASE"). Sub-lines in grey sentence case ("in the iPhone", "in the charging pad").
- **Legend + disclosures:** ~11–12 px rows bottom-left (0.855 H in the opening, measured): copper arrow "electricity, inside copper", gold arc "magnetic field, invisible", later green "the phone's reply" and orange "heat". Notes on the right: "Cutaway, magnified", "Slowed down so you can see it", "Illustrative, not to scale", "X-ray view".

## B. Text animation
- Word blur-in takes 1 frame. Captions lag speech by 0–0.2 s: "charger" +0.04, "Imagine" +0.13, "straightens" +0.17, "MagSafe" +0.19 (measured vs whisper, ±0.1).
- Leader labels: the hairline draws, then the label blurs in over 2 frames, on its spoken noun ("PLASTIC CASE" f67–68 vs "plastic" 2.28; measured).
- Legend rows appear one at a time as a colour is first used. The green row arrives with the reply arcs and the orange row with the heat.

## C. Motion design
- **Photoreal opening:** phone drops onto the pad in 4 frames (f14–17) with blur, then the camera cranes to overhead (f24–30). At f43–52 it tilts down to a pure side view and the render turns into a labelled section (measured).
- **Lid lift** (NEW): the pad cover rises, grows and fades over 12 frames (f610–622, measured).
- **AC drawn literally** (NEW): an N/S tile swaps every 3–4 frames while field arcs and current dots reverse (measured f384–417).
- **Scope panel** (NEW) rises in 6 frames. The counter runs to "more than 100,000 flips a second" (est. ease-out).
- **Edge-on turn-in** (NEW): the phone rises edge-on and yaws about 90° to show its back (f979–994). An X-ray wipe then sweeps down.
- **Follow-the-wire dive** f1202–1214 to the chip, then a **rectifier macro** (NEW): sine in, switches toggle, steady glow out.
- **Eddy loops + heat** (NEW): the key tints gold, rings of dots circulate inside it, and it floods orange on "hot" with a radial smear (f1498–1502).
- **Ping, reply, ramp** (NEW): pulse on "pulse" (f1604), green reply arcs (f1658–73) and the keys grey out. The meter ramps 0.2→7.5 W in 11 frames, ease-out (measured per-frame values).
- MagSafe puck flips to a translucent X-ray disc in 6 frames (f2020–26).

## D. Composition
- **Narrator absent 0–7.27 s.** The photoreal set runs full-bleed from ~0.24 H to the bottom. After that, stage content sits in 0.26–0.60 H and the legend tucks beside the narrator.
- Background is **#111111**, not #000 (measured). Mean luma 45.7 is above the house range because of the wood-desk scenes.
- Single hero centred, or an equal two-up split for comparisons (phone vs keys). The section diagram is a full-width horizontal strip.

## E. Transitions & editing
- events.json: 20 hard changes (mean 3.95 s, median 3.87 s). Scene level: 17 shots, mean 4.88 s, median 4.4 s.
- No true 1-frame cut was confirmed except into the chip macro (f1215). The common move is a **blur dissolve where the new scene lands in front at ~0.9x while the old one scales up and smears**, 4–6 frames (58.63, 66.47, 72.47; measured). Also seen: push-up blur (32.57), loupe-to-full (8–9 s), zoom dive along the cable (40.07), push-in (45.97), and a pull-out into the reel UI (78.47).
- Pacing tightens in the Q&A half (shots 11–15, ~4 s each) after the longer mechanism shot 7 (12.7 s).

## F. Audio sync
- 215.5 words/min. Visual beats land on nouns: label on "plastic", loupe on "actually", pulse on "pulse", reply on "answers", Follow flip on "Follow".
- Pauses of 0.4–0.5 s ("second." 15.84, "keys." 19.64, "case." 32.32, "own." 78.36) precede the big transitions at 15.97, 19.83, 32.57 and 78.47.
- SFX candidates (≥0.1 s from word starts): 40.43 (end of the cable dive), 46.48 (end of the key push-in), 7.83 (loupe opens). Everything else is unverifiable.

## G. Visual language
Photoreal product renders on a warm walnut desk for "your life", flat sections and X-rays on #111 for "what's inside", with the same objects in both. The colour legend is the grammar. The reel shows the wrong mental model first (a jump arrow labelled "the picture we imagine") before removing it. It feels premium because of honesty notes, real standards cited (Qi spec), measured numbers (0.2 W vs 7.5 W) and restraint: one idea per shot.

## Strongest techniques
- Photoreal → side elevation → labelled section in one camera move.
- AC shown as discrete pole flips with a "slowed down" disclosure.
- Ping, reply, ramp: a protocol told with two meters and one colour.
- Eddy loops that turn into heat, a cause and effect inside one object.
- CTA that turns the reel's own diagram into the post, then ends on the phone overheating as a callback.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-INLINE-EMOJI-ICON, OBJ-DROP-IN-BLUR, CAM-CRANE-TILT, CAM-DIVE-ROLL-TO-SECTION, DIA-CROSS-SECTION-STACK, DIA-FIELD-ARCS, TXT-LEADER-CALLOUT, TXT-DISCLOSURE-NOTE, TXT-SOURCE-FOOTNOTE, TXT-LIVE-COUNTER, FX-MAGNIFIER-LOUPE, CAM-ZOOM-DIVE, TRN-BLUR-DISSOLVE, TRN-HERO-PROMOTE, TRN-PUSH-UP-BLUR, CAM-ORBIT-REVEAL, FX-PARTICLE-STREAM, FX-XRAY-CUTAWAY, FX-SCAN-RING-CUTAWAY, CAM-FOLLOW-WIRE, DIA-VS-SPLIT, FX-FOCUS-DIM, FX-CHARGE-TINT, FX-HEAT-SEAM-GLOW, OBJ-FLIP-REVEAL-UNDERSIDE, CAM-PULLOUT-INTO-UI, UI-REEL-CHROME-WRAP, UI-TAP-DEMO, UI-FOLLOW-ENDCARD, UI-SHARE-SHEET-SEND, FX-ALARM-TINT.
NEW: OBJ-LID-LIFT-FADE (cover rises, grows and fades to reveal internals) · DIA-AC-POLARITY-FLIP (N/S tile swaps every ~3 f, arcs and current reverse) · UI-SCOPE-FREQ-READOUT (scope panel + "flips a second" counter) · OBJ-EDGE-ON-TURN-IN (device rises edge-on, yaws to face camera) · DIA-RECTIFIER-CHIP (sine in, steady flow out through a chip macro) · DIA-EDDY-LOOPS-HEAT (dot loops inside metal, then heat flood) · DIA-PING-REPLY-RAMP (pulse, green reply, wattmeter ramp vs dimmed non-responder).

## Differences from house style
- Background #111111, not #000. Mean luma 45.7.
- Large photoreal environment scenes (wood desk, hand, fingertip), not just isolated renders.
- No narrator for the first 7.27 s; the set runs full-bleed.
- Captions lag speech slightly (up to ~0.2 s) instead of landing within 1–2 frames.
- The legend is cumulative: rows are added as new colours enter the story.
