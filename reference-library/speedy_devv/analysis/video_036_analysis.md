# video_036 — Is Alexa recording you? (the Echo's self-erasing audio loop)
Source: https://www.instagram.com/reel/De89UC5Joxd/ · 96.92s · 30 fps
Sampling: 5 contact sheets at 1 fps + 19 frame_strip close-ups at 30 fps (714 frames, about 23.8 s frame by frame) + measure_frame on 3 frames (662, 690, 1260). Shots 13–15, 18, 20–21 and 25 internals come from the sheets only (est.).

## Summary
A myth-bust explainer. It voices the fear ("is it recording you?"), refutes it with a source, then shows the mechanism: mics feed a tiny self-overwriting ring buffer in RAM while a small on-device model listens for "Alexa". False wakes (cited: 134 h of TV) complicate it, two fixes follow, and it bookends on the opening exploded Echo. One payload carries the story: the viewer's embarrassing secret is buffered, erased, falsely woken, sent to the data centre, logged, and finally pinned on a day timeline.

## A. Typography
- **Caption:** house style confirmed. Centred at **y 0.188 H** (measured, f662/f1260). Active word white #F8F8F8, prior words about #686868 (measured). Keyword box fill about #182838, stroke #4878B8 / #3878E8 (measured), two handles. Inline icons before keywords (mic, TV, red dot).
- **Stage type:** mono throughout (JetBrains-Mono-like) for tape words, slot words, hex addresses (0x00–0x05), file rows, axes and code. Small tracked uppercase sans for leader labels (MICROPHONES, RAM, MK1–MK4, ON THE ECHO / IN THE CLOUD). Redrawn papers keep their serif.
- Small grey footnotes on almost every scene, including honesty notes ("Buffer length not published · illustrative, sped up", "magnified illustration").

## B. Text animation
- Word blur-in takes 1 frame; "Alexa" lands 2 f before speech, "hears" +1 f (measured f6, f20). Keyword box builds over 4 frames (f8–f11, measured).
- Words on the waveform tape appear at the playhead as they are spoken (measured f2 onward).
- Slot words **glitch out** ("My" → "y" → "//") as their waveform collapses (5 f, measured f680–685), or crumble into falling glyphs during fast sweeps (measured f988–998).
- The "134 h" counter is **expo-out**: 39 → 67 → 87 → 101 → 110 … 134, with the remainder shrinking about 0.7x per frame and locking at f1791 (measured). Table rows tick in every ~2 f.
- The file-size counter ticks linearly, +1 KB/frame (measured f180–186).

## C. Motion design
- **Component lift-out:** the RAM chip lifts, de-rotates about 35° and scales about 10x into a magnified die in 8 f (measured f270–278). The mic board does the same at 82.6 s.
- **X-ray** is the house move for "inside": the sphere goes translucent and explodes in about 4 f (f20–24), collapses in 4 f (f2705–08), and shows the LED dots before the ring lights.
- **Ring-light state:** glow pool spreads over 6 f, then the x-ray turns off (f1171–1180, measured). Blue means listening/sent, red means mic off.
- Buffer overwrite sweep runs about 2–3 f per slot, and a dot runs the loop bracket in 6 f (measured).
- Linear tape scroll of about 200 px/s (est.); everything else eases out. No overshoot seen.

## D. Composition
- **No narrator for 0–5.1 s.** He rises in with the first push-up transition, and he sinks out of frame at 83–85 s during the mic-off beat (est.).
- Stage content lives in 0.28–0.65 H. The slot row spans 0.05–0.95 W, centred 0.484 H (measured f690).
- **Background is #111111, not #000** (measured, f690 top and empty stage). Mean luma 32.1. A faint grid is visible on some diagram scenes (est.).
- One hero per scene: the device, the board or the row. Photos (data centre, lab rig) are vignetted into the dark bg.

## E. Transitions & editing
- events.json: 17 hard changes (mean 5.38 s, median 2.23 s). The sampled ones are not cuts: 5.4 is a push-up (PCB rises tilting to face-on, 16 f); 17.6–17.87 is the cable follow + zoom-dive; 40.5/40.6 a truck pan; 43.83 a push + absorb; 48.23/48.37 a blurred horizontal push (14 f); 57.27–57.93 the paper extracted from the TV screen + zoom; 59.17 the table push (4 f); 60.0 and 66.97 fast lateral pushes (2–4 f). **No true cut confirmed.**
- Scene level: 25 shots, mean 3.88 s, median 3.93 s.
- Continuity devices: the buffer row stays docked across the Echo → data centre pan; paper emerges from the TV that caused the false wake; the opening exploded view returns at 85.6 s.

## F. Audio sync
- 203 words/min. Captions land 0–2 f ahead of speech, with occasional lag ≤5 f (whisper ±0.1 s).
- Visual beats sit in pauses: "later." (4.84, 0.54 s) → push at 5.1; "itself." (10.38) → pan at 10.8; "Amazon," (41.06) → pre-roll slot; "cloud." (66.82) → push at 66.97.
- On-screen events lock to words: slots go blue on "matches", the TV subtitle and buffer write "I messed up" on the same frames, and the ring goes red on "red."
- SFX: unverifiable. One weak candidate transient at 58.4 s (0.14 s from a word).

## G. Visual language
Real hardware (credited teardown photos, part numbers) and real UIs (Alexa app, paper, SDK code) under a clean mono "systems" layer. Honesty reads as premium: illustrative/sped-up disclaimers and cited quotes. Blue is the one accent ("heard/sent"), red means off, grey means ambient/erased.

## Strongest techniques
- Ring-buffer slot row with a write pointer, which doubles as the payload carried into every later scene.
- Component lift-out + x-ray to go inside real hardware without cuts.
- Camera following the cable from mic board to RAM, then diving into the chip.
- Cited phrase → table → expo-out total (134 h).
- Zoom-out of the buffer into a sliver of a one-day timeline as the closing scale argument.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-INLINE-EMOJI-ICON, FX-SHEEN-SWEEP, FX-XRAY-CUTAWAY, DIA-EXPLODED-LAYERS, TXT-LEADER-CALLOUT, TXT-SOURCE-FOOTNOTE, TRN-PUSH-UP-BLUR, CAM-TRUCK-PAN, CAM-CRANE-TILT, CAM-ZOOM-DIVE, DIA-PAYLOAD-THREAD, OBJ-ABSORB-INTO, TRN-CARD-TO-FULLSCREEN, UI-PAPER-HIGHLIGHT, FX-FOCUS-DIM, TXT-LIVE-COUNTER, DIA-TIMELINE-AXIS, DIA-SCALE-REFERENCE, DIA-SHAPE-OVERLAY-COMPARE (est.), UI-PROMPT-TYPING, UI-TAP-DEMO, UI-REDRAWN-INTERFACE, UI-SHARE-SHEET-SEND, UI-COMMAND-CHIP, TRN-LOOP-BOOKEND, DIA-LITERAL-METAPHOR-INSERT, OBJ-PIXEL-DISINTEGRATE.
NEW: DIA-ROLLING-WAVEFORM-TAPE · DIA-RING-BUFFER-SLOTS · OBJ-COMPONENT-LIFT-OUT · UI-FILE-WRITE-REFUTE · CAM-FOLLOW-WIRE · FX-DEVICE-RING-STATE · DIA-CITED-TABLE-TALLY · DIA-WINDOW-TO-TIMELINE-SLIVER · DIA-PHONEME-NEAR-MISS (est.) · DIA-OFFSTAGE-SPEECH-BUBBLE (est.).

## Differences from house style
- Background measures **#111111**, not pure black.
- No narrator for 0–5.1 s, and he exits again at 83–85 s.
- No true hard cut found in sampled windows; every candidate is a push, pan, zoom or extract.
- Heavy use of real photos (teardowns, data centre, lab rig), not only 3D renders.
- Mono type carries most stage text, and stage labels are often lowercase mono rather than tracked uppercase.
