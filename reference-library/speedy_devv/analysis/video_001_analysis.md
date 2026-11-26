# video_001 — How to read a CPU name (why an old i7 loses to a new i5)
Source: https://www.instagram.com/reel/DfrdxmWMhY4/ · 115.05s · 30 fps
Sampling: 6 contact sheets at 1 fps + 17 frame_strip close-ups (16 at 30 fps, 1 at 15 fps; 680 frames, about 22 s frame by frame) + OpenCV pixel measurements on 5 frames. Shots 10–18 internals come from the sheets only (est.).

## Summary
Hook and payoff. It opens on a live benchmark race where the "i5" laptop beats the "i7", decodes "Core i7-13700H" token by token (tier, generation, rank, suffix) using a kitchen metaphor for cores, GHz and cache, then returns to the same laptops with a bar chart and a "4.8x" stamp. What makes it work is object continuity. Elements are promoted, extracted, zoomed into or docked rather than cut away.

## A. Typography
- **Caption:** Figtree-like, about 64–68 px at 1080 width ("because" is 52 px ascender height and 272 px wide; measured). Centred at **y 358 px = 18.6% H** (measured). Max 2 lines. Active word Bold #FFF; prior words Regular, about #6C6C6C (measured).
- **Keyword box:** fill #081528, stroke #4375CD at about 2 px, two handles (top-left and bottom-right) (measured). The boxed word stays white.
- **Mono spec string:** JetBrains Mono Bold, about 110 px (cap height 80 px; measured). Tokens (measured): tier #59F58D, generation #F6CB44, rank #D27CF9, suffix #EE4761, dash #8A8A8A, base #F2F2F2. Each has an 8 px underline in its colour.
- **Labels:** uppercase, tracked about 0.12em, about 28–30 px (est.). **Footnotes:** about 16 px grey (est.).

## B. Text animation
- Word blur-in lasts **1 frame** (measured f32, f61, f223), within 1–2 frames of the speech. Re-centring is instant.
- Keyword box takes 4 frames: handles, stroke, fill (measured f206–210).
- Phrase clear: 1 grey frame, then 1–2 blank frames (measured).
- The name is **extracted** from its UI and scaled up while the card sinks (f315–324). Then a sans to mono **morph** (3 frames), a **sheen** (6 frames), a token **colour-in** with a 2-frame stagger, gaps opening (9 frames), and a **dock** to the header (15 frames, f401–416) (all measured).

## C. Motion design
- Fly-in is already at speed on its first frame (about 150 px/frame), peaks at 4304 px/s on f6 and settles by f10, with no overshoot (measured).
- Race counters run linearly at 0.1 vs 0.5 %/frame, the same 5x ratio as the payoff (measured).
- Reveal counters and bars are **expo-out**: 0.763 of final at frame 11 of 51 and 0.9974 at frame 44, which fits exactly (measured).
- Stamp: 2.6x to 1x scale in 4 frames at −12°, plus a 5-frame ring (measured).
- Discard tumble: ±15–20° rotation, falling with blur in 6 frames, ease-in (measured).
- Directional blur on every fast move. Recurring sheens on screens and badges.

## D. Composition
- **No narrator in 0–15.5 s.** The stage group spans 31–69% H (measured); laptops are 460 px wide each. From 16.1 s the content lives in 0.26–0.62 H.
- One focal object, or a symmetric pair. A persistent mono header sits at about 0.30 H through the decoding.
- Mostly black: mean luma 25.5, 19.4 in the opening, 39.7 in the kitchen scenes (measured).

## E. Transitions & editing
- events.json lists 24 hard changes (mean 4.6 s, median 2.73 s), but most are not cuts: 7.767 is a promote fade, 19.57–19.97 a zoom, 22.7 a blur dissolve, 112.3 the stamp. Only **15.5** was confirmed as a true cut in the sampled windows.
- Scene-level: 20 shots, mean 5.75 s, median 5.84 s.
- Transition vocabulary: hero-promote (0.37 s), discard-tumble (0.2 s), blur dissolve (2–4 frames), zoom dive/pull-out (0.3–0.8 s). The 85,382 px/s flow peak at 26.7 s is a dissolve artefact.

## F. Audio sync
- 201 words/min. Visuals **lead** speech slightly: the promote starts 5 frames before "i7", the dissolve lands on "decode", the stamp on "five".
- Pauses of 0.3–0.6 s precede scene changes ("laptops." 15.28 → cut at 15.5).
- SFX are not separable from speech: transients sit within 0.05 s of word starts. Weak candidates at 60.07 and 93.07.

## G. Visual language
Clean 3D renders and redrawn real UIs on pure black, with every data scene citing its source. Colour carries meaning: the four token colours are reused as a legend (ticks, timeline, gens), and gold means winner. Premium through restraint: one hero object, frame-accurate sync, no decoration.

## Strongest techniques
- Extract → morph → dock: the real product name becomes the colour-coded header.
- Hero promote in place of cuts.
- Live counters running at the true ratio set up the payoff.
- Zoom dive + loupe to convey scale.
- Stamp slam on the spoken number.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, OBJ-FLYIN-BLUR, OBJ-DROP-IN-BLUR, TXT-LIVE-COUNTER, TXT-SPEC-LABEL-FADE, TXT-MONO-TOKEN-BUILD, DIA-METAPHOR-KITCHEN, UI-REDRAWN-INTERFACE.
NEW: OBJ-STICKER-POPOUT (tethered badge from a device sticker) · TRN-HERO-PROMOTE · OBJ-DISCARD-TUMBLE · TXT-EXTRACT-SCALE · TXT-FONT-MORPH · TXT-DOCK-HEADER · FX-SHEEN-SWEEP · CAM-ZOOM-DIVE · FX-MAGNIFIER-LOUPE · TRN-BLUR-DISSOLVE · OBJ-STAGGER-POP · OBJ-STAMP-SLAM · DIA-BAR-COUNT · FX-FOCUS-DIM · TXT-SOURCE-FOOTNOTE · OBJ-ABSORB-INTO (est.) · DIA-SLOT-GRID-FILL (est.) · DIA-TIMELINE-AXIS (est.) · DIA-SCALE-REFERENCE (est.).

## Differences from house style
- Caption is at **18.6% H**, not about 6%.
- Word blur lasts **1 frame**, not 2.
- The selection box has **2 handles**, not four. It takes 4 frames, and the boxed word never dims.
- Prior words change **weight** as well as colour.
- Labels blur in over 2 frames rather than fading.
- The mono string is colour-applied after a morph, not typed token by token.
- The narrator is absent for the first 15.5 s.
