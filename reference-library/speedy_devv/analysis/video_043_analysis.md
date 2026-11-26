# video_043 — How a pile of sand becomes an AI chip
Source: https://www.instagram.com/reel/DeeZIxvMyIl/ · 116.75s · 30 fps
Sampling: 6 contact sheets at 1 fps + 17 frame_strip close-ups (16 at 30 fps, 1 at 15 fps; 680 frames, about 22.5 s frame by frame) + measure_frame on 8 frames + luma track for theme flips. About half the shot internals come from the sheets only (est.).

## Summary
A process explainer built as a five-step factory line. The hook previews the whole pipeline in one second (sand morphs into a wafer, dies, then the Blackwell package), the middle walks five numbered stations of one isometric line, and the payoff plays the opening morph backwards into the same sand pile. Every number lives on an in-scene instrument, and alternating light/dark chapters make the five steps countable without a progress bar.

## A. Typography
- **Caption:** house style confirmed. Centred at **0.189 H** (measured f20), "How does a pile" is 515 x 70 px. Dark: active #F8F8F8, prior #6B6B6B (measured). Keyword box stroke **#4878C8**, fill ~#17243A (measured f245).
- **Light chapters:** caption inverts. Active near-black (~#141414), prior ~#888, box fill pale blue ~#D8E8F8 with the same #4878C8 stroke (measured f655, est. for text tones).
- **Stage type:** amber seven-segment LCD digits (core #FFEDCE, glow #E8B868; measured f1734) with tiny uppercase labels; a redrawn NVIDIA news card with a big bold sans counter and an italic serif quote line; a "COUNT 208,000,000,000" mono footer under the chip at the payoff.

## B. Text animation
- Words blur in over 1 frame. Between words the whole line sits **1 frame all-grey** before the next word lands (measured f8, f13, f17, f26, f32).
- A keyword box holds while later words are added ("switch has to do", measured f996-f1013).
- Headline counter 0→208 is **expo-out**: the remaining gap shrinks ×~0.66 per frame over 16 frames (measured f216-f232). It starts 0.38 s before the spoken "208".
- On "billion" the number **unfurls** to 208,000,000,000: digit groups append from the right and trailing digits scramble down to zeros in 10 frames (measured f262-f271). Then a highlighter wipe runs on the quote (f274-f280).
- DROPS HIT counts single hits, then multiplies ×2.6 per frame to land on exactly 50,000 on the ",000" of the speech (measured f1707-f1734).

## C. Motion design
- Opening morph chain: pile → column → ring → wafer → dies print → vortex into package with a shockwave ring, f42-f74 (measured, 15 fps).
- Camera does most of the work (all measured): a powers-of-ten dive locked to the counter (7.2-9.7 s), a top-down to grazing tilt (f305-f320, ease-in-out), a pull-back that multiplies one switch into a field (f996-f1017), and a comet the camera rides down the 100-layer tower before an exploded-layer pull-out (f2380-f2415).
- Step-and-repeat lithography: a 2-frame whip, a 1-frame flash, and the pattern imprints every 5 frames (measured f1358-f1372).
- Calendar tally: ~2 days X'd per frame, months tear off and fall onto a pile in ~3 frames (measured f2511-f2539).
- Pick and place: the gripper drops (5 f), the camera whips with the die (3 f, blur), memory stacks pop ~1 per frame, then a sheen (measured f3023-f3057).
- No overshoot in any sampled window.

## D. Composition
- **Ground is #101010, not #000** (median measured), and light chapters use #FAFAFA. events.json mean luma is 104.7, far above house style, because of the light chapters.
- The stage is a **full-width band (~0.26-0.74 H) with feathered top and bottom edges** (measured start y 508 on f1380). In light chapters a dark stage panel can sit on the light ground (data center, 102.5-103.6 s).
- No narrator 0-~3.5 s. The hook image runs full-bleed from the top with the caption overlaid on it.
- One focal machine or cross-section per shot. Readouts sit bottom-right of the set.

## E. Transitions & editing
- events.json: 19 hard changes (mean 5.83 s, median 4.35 s). None of the sampled ones are true cuts: 10.23 is a tilt, 33.33 a pull-back, 45.37 an exposure flash, 73.93 and 83.53 are blur dissolves, 79.5-80.2 is the comet follow, 101.03 a whip pan, and 111.4 a flash.
- Scene level: 32 shots, mean 3.65 s, median 3.39 s.
- **Theme flips at chapter edges** (16.43, 28.50, 59.73, 73.93, 92.37, 103.57; measured from luma). They ride a zoom-dive or blur dissolve of 4-6 frames, with the whole frame (narrator zone too) passing through grey. Odd steps are light, even steps dark. Flips lead the "Step" word by 0.2-0.45 s.

## F. Audio sync
- 186.6 words/min. Pauses of 0.4-0.56 s sit before every chapter flip ("steps." 16.32, "across." 28.06, "second." 59.7, "circuit." 73.8, "chip." 92.28).
- The flash on "printed" lands on the word start (111.40 vs 111.44). The 50,000 lands on ",000". The 208 counter leads its word by 0.38 s.
- SFX candidates (transients ≥0.1 s from words): 106.66 (strong, in the 0.82 s pause), 95.07, 82.11, 79.63, 56.88 (a drop hit). Otherwise unverifiable.

## G. Visual language
Polished 3D renders (gold package, chrome wafer frames, white iso machines), with every quantity on an in-world instrument. Lilac means light (litho beams, EUV sun, tin plasma); gold means current and finished product. Callbacks close the loop: the tweezers hand, the ChatGPT card (now on a phone) and the sand pile all return.

## Strongest techniques
- A one-second morph preview of the whole process, reversed for the payoff.
- One isometric factory line as the chapter map, revisited at each step.
- Machine-mounted LCDs as the only data layer.
- An event counter that ramps from singles to the real per-second rate.
- Alternating light/dark chapters that make the five steps countable.

## Reusable patterns
Existing (main ones; full list in the JSON): TRN-THEME-FLIP-CHAPTER, CAP-LIGHT-BG-INVERT, TRN-PARTICLE-REFORM, CAM-POWERS-OF-TEN-DIVE, CAM-PULLBACK-MULTIPLY, CAM-FOLLOW-WIRE, TXT-SCRAMBLE-SETTLE, OBJ-STACK-BUILD-COUNT, DIA-EXPLODED-LAYERS, TRN-FLASH-WASH, TRN-LOOP-BOOKEND, UI-SHARE-SHEET-SEND.
NEW: DIA-PROCESS-PREVIEW-MORPH (1 s pipeline morph, reversed at the end) · DIA-ISO-STATION-LINE-HUB (numbered iso factory line as chapter map) · UI-LCD-INSTRUMENT-READOUT (amber segment LCDs on machines) · TXT-EVENT-RATE-RAMP (singles then ×2.6/frame to the rate) · DIA-STEP-REPEAT-EXPOSE (slide-flash-imprint every 5 f) · DIA-CALENDAR-TEAROFF-TALLY (X'd days, torn months, step counter) · OBJ-GRIPPER-PICK-PLACE (gripper + whip pan to socket).

## Differences from house style
- Background is **#101010**, and half the reel is on a **light #FAFAFA ground**.
- The stage is a full-width feathered band, not a floating object on black.
- Theme flips swap the stage too and run through the narrator zone, unlike the stage-persistent flip in video_024.
- A 1-frame all-grey caption state sits between words.
- No source footnotes. The news card itself is the citation.
