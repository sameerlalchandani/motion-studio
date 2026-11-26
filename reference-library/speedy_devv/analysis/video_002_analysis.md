# video_002 — Why you rarely mistype on an iPhone (invisible touch zones)
Source: https://www.instagram.com/reel/DeZ-ddqMWFE/ · 78.57s · 30 fps
Sampling: 4 contact sheets at 1 fps + 26 frame_strip close-ups (24 at 30 fps, 2 at 15 fps; 1,039 frames, about 34.6 s frame by frame) + OpenCV measurements on 9 frames. Internals of 8.5–12.6, 19–22.7, 35–41.9, 61.5–63.6, 66.6–70.6 and 75.5–78.5 s come from the sheets only (est.).

## Summary
An explainer built on one object: the iPhone keyboard. It opens on a 3D macro of keys sitting on glowing gold slabs ("the keys you touch"), shows prediction from word-count data, grows the E zone while its neighbours get squeezed, then turns the overlay off to prove nothing visible moves. A history beat follows (2007 iPhone, 44 px vs 320 px, the engineer, his book, the patent figure), then a second trick (the key preview). It ends with a Follow/share CTA acted out on redrawn Instagram. What makes it work is one visual vocabulary, gold = hidden zone, that can be switched on and off over a faithful UI.

## A. Typography
- **Caption:** same system as video_001. Centre **y ≈ 365 px (19.0% H)** (measured f236/f254). "Because the keys" is 562 px wide with a 69 px line box (measured), so about 64–68 px Figtree. Active word #FBFBFB bold, prior words #6B6B6B regular (measured).
- **Keyword box:** stroke **#4577C8** (measured, ≈ house #4375CD). Fill is **#141F2E** here (measured), not #081528, because the background is #101010.
- **Inline emoji** inside the caption (thumbs-up before "thumb", book before "book").
- **Stage labels:** white SemiBold, about 26–28 px (est.), with a grey sub-label (often the source). There are no uppercase tracked labels in this reel.
- **Footnotes/disclaimers:** #898989, about 16–18 px (est.), at y 1583–1644 while no narrator is on screen (measured). Examples: "Zones drawn visible…", "Zone sizes from English word counts, not Apple's own model.", "Colour added".
- **Numbers:** bold white with a small grey "px" unit; overflow figures in red **#DF3644** (measured).

## B. Text animation
- Word blur-in is 1 frame (measured f219, f234, f240). The previous active word often **pre-dims for 1 frame** before the next word lands (f229, f86, f153).
- Phrase clear: 1 grey frame, then 2 blank frames (measured f237–f239, f216–f218). The boxed word does go grey in that clear frame.
- Box build: handles f251, strokes draw out of the handles f252–f253, fill f254 (measured). This matches the house style.
- Leader callouts: the line draws over about 5 frames, then the label blurs in over 2 (measured f1980–f1986).
- Name typewriter at about 1.3 chars/frame with a cursor (measured f1685–f1693).
- Caption spells "Kocienda" correctly where whisper heard "Kachenda", so the captions are hand-corrected.

## C. Motion design
- **Counters are expo-out:** 175→320 px over 20 frames, with each step about 0.88x the previous (measured). 44 px lands in 6 frames; 440 px in 3.
- **Zone grow:** the E zone widens about 1.8x in 6 frames, ease-out, no overshoot (measured f936–f941), then a second squeeze step on "squeezed".
- **Key preview balloon:** 4 frames with a small overshoot (back-out) (measured f1967–f1970).
- **Finger prop:** enters from a bottom corner with blur, presses, leaves a crosshair ring and lifts. Its x-ray switch to a translucent outline is a 1-frame step each way (measured f1909/f1929).
- **Hit chain:** ring, zone flash (3 frames), dot travelling up a hairline (3 frames), key lights, letter typed (measured f504–f521).
- Data tokens fly from a mono panel to keys and become % badges. Panel rows appear 1 per frame.

## D. Composition
- **No narrator 0–6.0 s**, so the 3D macro fills 17–85% H and the disclaimers sit in the empty narrator zone. The narrator also slides **out** at 43.4–43.8 s for the snapshot grid and comes back at 48.6 s.
- With the narrator present, the stage sits at 0.27–0.55 H. Macro shots bleed off the sides of the frame.
- Background is **#101010**, not #000 (measured on the corners of 5 frames). Mean luma is 46.4, higher than video_001 because of the large gold areas.
- One hero object at a time. Labels are left-aligned and the stage is otherwise centred.

## E. Transitions & editing
- events.json lists 13 hard changes (mean 5.61 s, median 3.18 s). **None is a true cut**: they are a light jump (2.867), camera swing (3.533), pull-outs (5.0, 17.4, 42.9), glitch (12.867), dive (14.9), grid collapse (47.2), blur pushes (61.233, 74.367) and a field rewind (70.867). 59.733 was seen only at 15 fps (year label).
- Scene level: 18 shots, mean 4.36 s, median 4.37 s.
- Vocabulary: tilt-flatten between 3D and flat (0.17–0.5 s), push-in/pull-out (0.2–0.47 s), glitch slice (0.17 s), push-up blur (0.13–0.33 s), depth swap (0.2 s).

## F. Audio sync
- 213 words/min. Caption words land within ±0.15 s of whisper starts.
- Key visual beats hit the word exactly: E grows on "bigger" (31.20 vs 31.18), the balloon on "pops" (65.57 vs 65.54), the counters land on "44" and "320", and the flash on "gives". A few run late by 0.2–0.4 s ("2007" label, x-ray).
- Pauses lead the scene changes: "type." (12.68, 0.38 s) → glitch at 12.87; "squeezed." (0.46 s) → overlay off; "land." → outro push.
- SFX candidates (≥0.1 s from any word start): 16.57 (tap), 26.35, **31.30 (zone grow)**, 56.17 (portrait), 72.72 (target grow). Everything else is unverifiable.

## G. Visual language
One legend colour, warm gold (#E9A026 to #F6B43D), means "the hidden system", on neutral grey iOS UI and a near-black background. Honesty is part of the style: "drawn visible", "Illustrative", "Colour added" and data-source footnotes, plus primary sources (patent figure, book, portrait). The look is premium because the faithful UI and the 3D macro are clearly the same object, linked by continuous camera moves.

## Strongest techniques
- Hidden-layer overlay toggled on/off over the real UI to show what you don't see.
- Exploded layers with projection hairlines, then a camera dive into the hidden layer.
- Zone grow/squeeze synced to the spoken words.
- Expo-out px counters with a red overflow equation.
- X-ray finger to reveal an occluded key.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, CAP-INLINE-EMOJI-ICON, CAM-ZOOM-DIVE, CAM-ORBIT-REVEAL, FX-FOCUS-DIM, FX-XRAY-CUTAWAY, TXT-SOURCE-FOOTNOTE, TXT-LIVE-COUNTER, TXT-SPEC-LABEL-FADE, TXT-LEADER-CALLOUT, OBJ-STAGGER-POP, OBJ-ABSORB-INTO, OBJ-CLONE-STREAM, TRN-BLUR-DISSOLVE, TRN-PUSH-UP-BLUR, UI-REDRAWN-INTERFACE, UI-TAP-DEMO, UI-TOUCH-RING, UI-PAPER-HIGHLIGHT, UI-CHAT-THREAD-STACK.
NEW: DIA-HIDDEN-LAYER-OVERLAY · DIA-EXPLODED-LAYERS · DIA-ZONE-RESIZE · DIA-HIT-SIGNAL-TRAVEL · UI-KEY-PREVIEW-POPUP · FX-GLITCH-SLICE · DIA-DATA-TOKEN-FLOW · OBJ-DEPTH-SWAP · FX-PARTICLE-STREAM · DIA-DIMENSION-CALLOUT · TXT-TYPEWRITER-CURSOR.

## Differences from house style
- Background is **#101010**, not pure black, and the box fill is #141F2E.
- The prior word often pre-dims 1 frame before the next word appears.
- The phrase clear has **2** blank frames, and the boxed word greys out with the rest.
- No uppercase tracked labels: labels are sentence-case white with grey sub-labels.
- Emoji appear inside captions.
- The narrator leaves mid-video (43.4–48.6 s), not only at the start.
- No true cuts at all; the edit is entirely camera moves, pushes and a glitch.
