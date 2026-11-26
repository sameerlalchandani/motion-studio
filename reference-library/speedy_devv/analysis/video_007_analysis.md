# video_007 — /full-visual promo: one prompt, a whole animated explainer
Source: https://www.instagram.com/reel/Df8AfsVAK0C/ · 22.21s · 60 fps
Sampling: 2 contact sheets at 1 fps (23 frames) + 15 frame_strip close-ups (5 at 60 fps every frame, 10 at 30 fps; about 390 frames, about 11 s frame by frame) + 3 full-res stills of the video wall + measure_frame/OpenCV colour masks on 9 frames.

## Summary
A product promo, not an explainer. It opens on the input: the Claude app with "/full-visual a laptop battery breaking apart" being typed. The result card pixel-resolves and expands to full screen, then ten finished outputs hard-cut by under one persistent overlay layer. A WhatsApp-style thread plays the joke ("$150 a video" / "Nah, I'm good."), the frame splits into a 4x4 wall of outputs on "as many as", and a "Comment FOLDER" end card closes. It works because every claim is backed by footage, and the overlay layer (caption, chat, chip) carries the story while the B-roll changes under it.

## A. Typography
- **Caption:** same system as house. Single line centred at **y 360 px = 18.75% H** (measured f603). Ascender to descender is 82 px, so a font of about 64–68 px (est.). Active word white bold.
- **Prior words are #A1–#A8 grey on dark footage** (measured f603, f798), lighter than house #6C6C6C.
- **Light-background variant** over the white battery clip (measured f390): active #181818, prior #686868, box fill #D8E8F8, stroke #3878C8.
- Numbers are spelled out in the caption ("twenty", "a hundred and fifty dollars") although the speech says digits.
- **Chat bubbles:** about 56–60 px sans (est.). Outgoing #005B4A, incoming #1E2A32 (measured). Each has a "9:41/9:42" timestamp and blue ticks.
- **End card** on #1B1B16 (measured f1255): asterisk 120 px tall, "Comment" white bold (69 px cap), "“FOLDER”" orange #D77351 at about 144 px including quotes, white bold subline.
- **Command chip:** orange #D87858 on a #181818 pill.

## B. Text animation
- Word blur-in takes 1–2 frames at 60 fps (measured "this" f409–410, "need" f641–643), the same as house.
- The keyword box builds handles, then stroke, then fill over 6–8 frames at 60 fps (measured f36–44, f554–561, f665–673), matching house's 4 frames at 30.
- Phrase clear: about 4 blank frames at 60 fps (measured f607–613).
- **The caption is blank during long pauses.** 4.43–5.27 and 7.7–8.13 let the output play alone (measured).
- End-card lines blur in on the spoken word: "FOLDER" 20.53–20.70 vs speech 20.50; subline 21.08–21.23 (measured).

## C. Motion design
- **Pixel resolve:** about 10 frames (0.17 s) from a dark block grid to the image, used for the in-app card (3.80–3.97) and the end-card thumbnails (20.0–20.23) (measured).
- **Card to fullscreen:** width goes 0.25 → 0.27 → 0.45 → 1.0 W over f237–241, about 0.067 s, accelerating ease-in (measured).
- **Chat bubbles** scale up from their tail corner in about 9 frames, ease-out with no overshoot (measured timing, easing est.). The incoming reply pushes the stack up. "Nah, I'm good." lifts the stack 193 px (measured f900 vs f1030).
- **/full-visual chip:** pops from 0.3x with blur and about 5–8% overshoot (f645–657). The mascot sprite flickers while it sits. It shrinks out in 6 frames, just before the cut (measured, overshoot est.).
- **Usage panel:** blur and scale in over about 0.1 s. The percentages count up in 2-frame steps (1 → 4 → 7 → 10 → 13%) and end at 25% and 47% (measured).
- The outputs' own motion (coin implosion with a radial blur, "$2.5 billion" counter, nerve pulse, liquid fill) belongs to the sample clips. It's useful reference but sits outside the reel's system.

## D. Composition
- **No narrator at all.** Every frame is full-bleed: the phone UI, the outputs, the wall and the end card.
- The caption band holds at about 18.7% H throughout, with a soft dark band behind it on bright clips (est.). On the end card the caption **moves down to about 0.83 H**, because the headline owns the top.
- The overlay lives in 0.30–0.70 H: chat stack on the left and centre, chip at about 0.62 H, usage card at 0.35–0.68 H.
- Each output keeps its own footer ("<topic> explainer / *with Claude Code*") at about 0.83 H, which works as a running proof label.
- Mean luma is 77.7, about double house, because of the white and amber clips.

## E. Transitions & editing
- events.json: 13 hard changes, mean 1.58 s, median 1.06 s.
- Confirmed true 1-frame cuts: 6.717, 8.133, 9.2, 10.25, 11.517, 12.133, 13.067, 13.817, 17.317, 19.967, plus grid steps at 18.067, 18.433 and 18.8.
- **4.0 is not a cut.** It's the card-to-fullscreen expand.
- 13 shots, mean 1.71 s. The cutting is fast (0.6–1.4 s) except one 3.5 s hold (13.8–17.3) while the chat joke plays out.
- The overlay layer never cuts. The chat survives four B-roll cuts, then collapses to the newest bubble at 17.317 and vanishes at the 3x3 step.

## F. Audio sync
- 197 words/min.
- Captions sit within about 0.1 s of the speech from 6 s on ("this" 6.82/6.817, "quoted" 13.98/13.983, "Claude" 18.92/18.9). They lag by +0.2–0.3 s in the typing opening, where whisper confidence is low (est.).
- Grid steps land on "make", "many" and "your". "Comment" leads "Just comment" by about 0.17 s.
- Pauses become beats. The 0.96 s and 0.88 s pauses show the output with no caption. The 0.42 s pause after "video." carries the silent "Nah, I'm good." bubble.
- SFX: all transients sit on words. Weak candidates at 9.19 (on the 9.2 cut), 13.44, 3.26 and 2.14; all unverifiable.

## G. Visual language
- Proof over explanation: the reel shows the input, then the outputs.
- Claude brand cues: orange asterisk, warm near-black, orange #D7–D9 accents. These are kept to the start and end.
- Real UIs (Claude app, WhatsApp-dark chat, usage panel) ground the claims.
- Abundance is shown literally by subdividing the frame.

## Strongest techniques
- Card to fullscreen: the tool's UI turns into the output in 4 frames.
- A persistent overlay layer (caption, chat, chip) over a hard-cut showreel.
- The chat thread tells the joke; the silent punchline lands in a pause.
- The video wall subdivides on the spoken "as many as".
- Pixel resolve as a "generating" cue, reused on the end card.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, TXT-LIVE-COUNTER, DIA-BAR-COUNT, UI-REDRAWN-INTERFACE.
NEW:
- UI-PROMPT-TYPING
- FX-PIXEL-RESOLVE
- TRN-CARD-TO-FULLSCREEN
- CAP-LIGHT-BG-INVERT
- TRN-SHOWREEL-HARDCUT
- UI-COMMAND-CHIP
- UI-CHAT-THREAD-STACK
- CAP-SCRIM-BAND (est.)
- DIA-VIDEO-WALL-SUBDIVIDE
- TXT-CTA-KEYWORD-ENDCARD

## Differences from house style
- No narrator anywhere; full-bleed 1080x1920 throughout.
- 60 fps source, so frame counts are double house.
- Footage-driven, not a black stage: mean luma 77.7, and the caption gets a light-background palette and a scrim.
- Prior caption words are about #A5 grey, not #6C6C6C.
- Hard cuts dominate; there are no blur dissolves, promotes or zoom dives.
- On the end card the caption moves to the bottom (0.83 H).
