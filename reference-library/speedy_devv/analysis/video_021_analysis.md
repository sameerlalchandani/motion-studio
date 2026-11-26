# video_021 — Why RAM got expensive (AI, HBM, wafers, three makers)
Source: https://www.instagram.com/reel/DfaLcIppTxX/ · 120.35s · 30 fps
Sampling: 7 contact sheets at 1 fps + 19 frame_strip close-ups (12 at 30 fps, 7 at 15 fps; 760 frames, about 33 s frame by frame) + measure_frame on 4 regions. Shots 13–14 and 18–25 internals come mostly from the sheets (est.).

## Summary
An explainer in 27 scenes. It opens on a cartoon of Altman running off with RAM, swaps the joke for his real quote, then follows the money: a price chart, a phone, market share, how DRAM cells work, why AI is memory-bound, HBM, wafers, the server rack, OpenAI's wafer order, factory lead times and SK hynix's profit. It works because every number gets a physical object (a chip = 1%, a wafer = a pizza, charge = gold fluid). Almost nothing is cut: objects are pulled out, split open, dived into or shrunk to a corner.

## A. Typography
- **Caption:** house system confirmed. Centre y 0.187 H (measured), cap height 52 px on "Why", so about 70 px type (measured). Active word #F8F8F8, prior #686868 (measured). Keyword box stroke about #5878B8, dark navy fill (measured). Max 2 lines. Quote marks and inline emoji (phone, pizza) ride inside the caption.
- **Stage numbers:** Figtree-like bold white. Big stats have 134 px digit height (measured, "61.8"), about 12% W. Small uppercase tracked unit labels sit under them ("TIMES A SECOND", "DRAM CHIPS", "trillion won").
- **Mono:** decimal weights and matrices in a JetBrains-like mono. The chart header is mono-tracked and typed.
- **Serif:** the quote card body is the only serif in the reel (est. a Georgia-like face). Using it marks the text as a primary source.
- Footnotes and disclosure notes ("Illustration", "Magnified illustration, not to scale", "no amounts given") on nearly every scene.

## B. Text animation
- Word blur-in takes 1 frame; the previous word dims 1 frame before the next lands (measured f8–10). Box builds over about 5 frames (f22–27, measured). Phrase clear: 2 blank frames (f31–32, measured).
- Typewriter at about 1 char/frame for the chart header (measured f309–345). A running "Because AI is buying it so fast|" line types as the model "writes", one word per weight read. The reel's own script becomes the demo output.
- Value scramble: 0.0212 lands after 5 random values in about 10 frames (measured).
- Counters: expo-out for headline values ($0→$581 in 10 f, 83.3 in about 14 f; measured). The chart counter follows raw data, wobbles included (measured). Chained counters: the % delta starts as the price lands.

## C. Motion design
- **Extract and fall:** the RAM kit slides out of its slot (10 f) and falls with blur (10 f, ease-in) to the chart origin while the board dims (measured).
- **Line rider:** the kit is the marker on the price line and leaves ghost copies (2.7 s, measured).
- **Shell split** teardown (5 f) → chips fly into a 10×10 tray (6 f) → random fill (measured).
- **Powers-of-ten dive:** wafer → die → bank → cells in 37 frames, with level swaps every 4–6 frames (measured). These are the 29.37–30.47 hard-change candidates.
- **Fluid cells:** leak, then a linear REFRESH sweep over 10 frames refills them (measured).
- **HBM:** slides in with long horizontal blur (about 22 f), then the stack builds in 2-frame steps (measured). Then an orbit from side elevation to 3/4 to top-down over 26 frames, ease-in-out (measured).
- **Wafer pod:** wafers streak into the slots (0.9 s), then the pods shrink and multiply as the counter hits 900,000 (measured).
- No overshoot anywhere sampled. Hard moves get directional blur.

## D. Composition
- **No narrator 0–18.17 s.** He rises in on f545 (measured). Before that the stage uses 0.10–0.76 H (illustration, phone). After that it sits in 0.29–0.55 H.
- One hero per beat, with numbers top-right and labels/footnotes bottom-left.
- **Corner reference inset:** "your RAM + CPU" shrinks to bottom-left and stays for about 17 s (55–72 s) as the baseline for every HBM comparison.
- **Background is #101010, not #000** (measured on an empty patch), with a faint grid visible in the sheets (est.). Mean luma 34.8.

## E. Transitions & editing
- events.json lists 19 hard changes (mean 6.01 s, median 1.27 s). Checked ones are not cuts: 4.633 = quote collapse, 15.733 = phone drop, 18.367 = shell split, 27.067/27.833 = pizza, 29.37–30.47 = dive levels, 65.133 = orbit, 118.067 = share sheet. No true cut confirmed in the sampled windows; 109.33 was not close-checked.
- Scene level: 27 shots, mean 4.46 s, median 4.5 s.
- Vocabulary: morph (bubble → card), collapse-to-pill, shrink-to-inset, dive, orbit, blur dissolve (4 f at 97.5 and 117.1), blur push.

## F. Audio sync
- 188.5 words/min. Visuals land on the word: in-card highlight on "terrible", row tallies on each brand name, "cut" drops the conveyor items, Follow flips on "Follow".
- Pauses of 0.4–0.6 s precede scene changes ("$570," 0.9 s while the chart finishes; "wafers," 0.52 s before the dive; "64." 0.5 s before the orbit).
- SFX unverifiable. Candidates ≥0.1 s off word starts: 8.19, 10.37 (chart), 55.9/56.64 (stack lands), 108.27, 110.51.

## G. Visual language
Photoreal hardware renders (boards, chips, wafers, racks, fabs) on near-black, with gold as the colour for "charge / data / value". Real sources are drawn as objects: podcast quote card, model file list, investor news card, letter of intent. Honesty labels everywhere. Literal metaphors for numbers: chips as percent, pizza as size, fluid as charge, conveyors as output, bar width as time.

## Strongest techniques
- Quote card that collapses into a persistent source pill.
- Product rides its own price line.
- Teardown → unit waffle → owner rows with per-name tallies.
- Powers-of-ten dive with level cross-fades.
- Corner baseline inset kept across shots for every "vs your PC" number.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, CAP-INLINE-EMOJI-ICON, CAM-TRUCK-PAN, TXT-SPEC-LABEL-FADE, TXT-LIVE-COUNTER, TXT-TYPEWRITER-CURSOR, TXT-SOURCE-FOOTNOTE, TXT-DISCLOSURE-NOTE, OBJ-FLYIN-BLUR, OBJ-DROP-IN-BLUR, OBJ-DISCARD-TUMBLE, OBJ-STAGGER-POP, OBJ-CLONE-STREAM, FX-FOCUS-DIM, FX-XRAY-CUTAWAY, FX-READ-BEAM-HIGHLIGHT, FX-PARTICLE-STREAM, CAM-ZOOM-DIVE, CAM-ORBIT-REVEAL, CAM-PULLBACK-MULTIPLY, DIA-SLOT-GRID-FILL, DIA-TEARDOWN-SEQUENCE, DIA-SCALE-REFERENCE, DIA-TIMELINE-AXIS, DIA-BAR-COUNT, UI-REDRAWN-INTERFACE, UI-FOLLOW-ENDCARD, UI-SHARE-SHEET-SEND, TRN-BLUR-DISSOLVE.
NEW: TRN-BUBBLE-MORPH-CARD · UI-QUOTE-CARD-COLLAPSE-PILL · OBJ-EXTRACT-FALL-TO-CHART · DIA-LINE-RIDER-CHART · OBJ-CORNER-REFERENCE-INSET · DIA-WAFFLE-REGROUP-TALLY · CAM-POWERS-OF-TEN-DIVE · DIA-CELL-LEAK-REFILL · TXT-SCRAMBLE-SETTLE · OBJ-STACK-BUILD-COUNT · OBJ-SLOT-LOAD-STREAK · DIA-CONVEYOR-OUTPUT · DIA-SPAN-WIDTH-BAR.

## Differences from house style
- Background is #101010 with a faint grid, not pure #000.
- Opens on a full-colour cartoon illustration (a caricature, not the narrator) instead of a render.
- Uses a serif face for quoted sources.
- Caption type is about 70 px (est. from 52 px cap height), slightly above the 64–68 px norm.
- Counters sometimes follow raw data (non-monotonic) rather than expo-out.
