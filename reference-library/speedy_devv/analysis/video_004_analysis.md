# video_004 — One prompt vs the 18M-view reel (same Claude, different instructions)
Source: https://www.instagram.com/reel/Df-1b7xlU7K/ · 46.62s · 60 fps
Sampling: 3 contact sheets at 1 fps + 22 close-up grids from the 60 fps source (about 700 frames; 7 windows at every frame, the rest every 2nd-6th frame) + pixel measurements on frames 60, 860, 890, 900, 1320, 2100. Characters not analysed.

## Summary
A two-character dialogue skit on a 3D moon set, cut shot/reverse-shot. All the design lives in a screen-space overlay layer above the footage: a top chapter pill, phrase captions, and glowing 9:16 cards that play other reels inside this one. The argument is a quality comparison: a red "one prompt" card vs a green "the folder" card (the 18M-view touchscreen reel), set side by side with a VS badge. The folder's method is then shown as a checklist and a live QA readout. The overlays carry the argument; the footage carries the comedy.

## A. Typography
- **Caption:** Inter/Figtree Display Bold-like, ascender to descender 70 px (about 72–76 px font, est.), all white, centred at **0.68 H** (measured f60/860/890). One line, 1–4 words. The keyword sits in a **white pill** (88 px tall, measured) with near-black text. Numbers are spelled out; the CTA keyword is set in caps ("FOLDER"). Same system as video_005.
- **Chapter pill:** uppercase, cap height 30 px (~42 px font, est.), fill #171619 with a #312E32 hairline. Grey connector words, bold white keywords. Centre y 0.125 H (measured).
- **Stopwatch:** digit height 92 px, coral #F85868 ring and label, widget #181818 (measured).
- **Frame readout:** JetBrains Mono-like, green, with the live number in white.
- The embedded reels carry the house captions (grey prior words, blue select box), so both caption systems are on screen at once.

## B. Text animation
- Phrases **scale-pop 0.88→1.0 in about 4 frames**, no blur (measured f590–594, f876–880). They swap with no gap, but **clear 2–6 frames before a camera cut** and the next one lands 2–4 frames after it (f224, f640, f896).
- Chapter pill: **hard swap on the cut frame**, width snaps (f643).
- Check chips: a 3–4 frame fade with ~4% overshoot (f1954–58).
- Stopwatch counts 00:00→25:00 with **easeInOutCubic over 50 frames** (fit residual 0.006 over 28 samples, f844–898). The 25:00→00:25 punchline is an instant swap (f994). It exits with a 7-frame fade.
- Frame readout: **+1 per video frame** (709→710 on consecutive frames).

## C. Motion design
- **Overlay re-slot:** on the 3.78 cut the card holds, then glides ~210 px down-right and scales to 0.86 with **easeOutCubic over ~10 frames** (28/49/64/76% of travel on frames 1–4; measured).
- **Focus seesaw** in the split: the active card grows and comes forward while the other shrinks, over 12 frames (f1656–68).
- **Hero promote:** the folder card glides to centre in 20 frames as the set darkens (f2010–30). Then a **scan line** sweeps down the card in 16–20 frames, repeating every ~48 frames, and the glow swells.
- Most graphic entrances are **fades in place** (4–12 frames), not the house blur fly-ins.
- Ending: the red card is flung off top-right, spinning and accelerating (~12 frames), then confetti bursts until the last frame.
- The flow peaks (8,600–14,900 px/s) are camera and character motion, not graphics.

## D. Composition
- No narrator zone. The characters fill the frame, so overlays take the **upper-right quadrant** (card 0.51–0.93 W, 0.17–0.59 H) or the **upper half** for splits (0.14–0.60 H). The caption sits over the characters at 0.68 H.
- A consistent HUD: chapter pill top centre, stopwatch top left, card top right.
- Bright set (mean luma 52.8 vs 20–40 house). Glowing strokes on dark card fills keep the overlays readable, and the split dims the set to near-black.

## E. Transitions & editing
- events.json: 20 hard changes, mean 2.22 s, median 1.92 s. My scene count is 18 shots, mean 2.59 s, median 2.42 s. Most are true 1-frame dialogue cuts. Exceptions: 21.02 is a flash wash (0.2 s), 27.65 the focus seesaw, 33.68 a promote, 35.6–35.72 a card dissolve.
- Overlays **persist across cuts** and move only when the beat changes. The angles alternate every 1.5–4 s, with an 0.85 s deadpan insert at 42.07.

## F. Audio sync
- 184 words/min. Phrases land within ±0.05 s of their first word; a few lead by ~0.2 s ("Wait", the EVERY FRAME chip).
- The stopwatch starts **on the spoken "25"** (14.067 vs 14.06), and the FACTS chip appears on "facts".
- **The 2.12 s pause after "18 million views."** is filled with the wordless VS build.
- SFX unverifiable. Candidates in pauses: 27.45, 38.19, 42.58/42.73; a possible whoosh at 18.78 as the green card enters.

## G. Visual language
Self-referential: the channel's own back catalogue is the evidence. Red means one prompt, weak; green means the folder, proven, and the colours carry through the tabs, glows, chips and readout. The "FRAME n OF 5,070 ✓ CHECKED" readout makes an invisible process countable. It feels premium because there are few overlay types, each with one job, and the timings are sharp.

## Strongest techniques
- Reel-in-a-reel cards as colour-coded evidence.
- A silent VS build placed in a deliberate VO gap.
- A stopwatch eased count that starts on the spoken number, then a digit-swap gag.
- A live frame-audit counter plus a scan line to show "checked".
- A persistent HUD that re-titles each beat on the cut.

## Reusable patterns
Existing: CAP-PHRASE-SCALE-POP, CAP-KEYWORD-PILL, CAM-DIALOGUE-COVERAGE, CAP-PHRASE-CLEAR, TXT-LIVE-COUNTER, TRN-HERO-PROMOTE, FX-FOCUS-DIM, FX-SCAN-LINE, TRN-BLUR-DISSOLVE, OBJ-DISCARD-TUMBLE (flung up, not falling), FX-CONFETTI-BURST, TXT-CTA-KEYWORD-ENDCARD (as a header). CAP-WORD-BLUR-IN and CAP-KEYWORD-SELECT-BOX appear only inside the embedded reels.
NEW: TXT-CHAPTER-PILL (top pill re-titles each beat) · UI-EMBEDDED-REEL-CARD (glowing 9:16 card playing a reel) · DIA-VS-SPLIT (colour-coded pair with VS badge) · TRN-FOCUS-SEESAW (split emphasis swap) · OBJ-OVERLAY-RESLOT (overlay survives the cut, then glides to a new slot) · UI-STOPWATCH-COUNT (eased count with ring, gag swap) · UI-CHECKLIST-CHIP (stacking check chips) · TRN-FLASH-WASH (full-frame flash decaying over a cut) · AUD-SILENT-BEAT-REVEAL (visual build inside a VO gap).

## Differences from house style
- **60 fps** source.
- A full 3D environment, not a black background (luma 52.8).
- **No narrator zone**; only the overlay layer is analysable.
- Caption at **0.68 H** in phrase chunks with a white keyword pill. There is no word-by-word blur, no grey prior words and no blue select box.
- Fades in place instead of blurred fly-ins. There is a persistent chapter pill. It opens cold with everything on screen at frame 0.
