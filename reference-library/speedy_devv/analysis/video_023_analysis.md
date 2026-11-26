# video_023 — Making-of: finger vs pen on a touchscreen, render over live code
Source: https://www.instagram.com/reel/DfX652epnZ0/ · 23.68s · 30 fps
Sampling: 2 contact sheets at 1 fps + 10 frame_strip close-ups (8 at 30 fps, 2 at 15 fps; about 350 frames, ~16 s of 23.6 s) + measure_frame on frames 15, 30, 105, 300, 650. No voiceover: the transcript ("Thanks for watching guys!") is a Whisper hallucination. Audio not listened to.

## Summary
A wordless "how it was built" reel. The top 59% plays an existing touchscreen explainer (glass cross-section with gold field arcs; a finger lights the arcs, a pen doesn't; a gloved hand can't answer a call; the hidden wire grid in the screen). The bottom 41% shows the scene's source file in a code editor, switching files as the render changes scene. It ends on a "Comment “FOLDER” to get the link" card with a drifting row of past reels. It works because the code acts as the commentary: no captions, no narrator, and the viewer infers "this was made in code" from the split alone.

## A. Typography
- **No caption band** at all (house style broken). No narrator anywhere.
- **Code:** JetBrains Mono-like, rows ~24 px, line pitch 37.6 px (measured f300), text #CCCFD6 on #0F141A (measured), keywords pink, strings yellow, components blue/green (est.). Pink block cursor, maroon active-line band (est.).
- **Stage labels:** GLASS / CHARGE / WIRES, white #F3F5FC tracked caps, GLASS 139 px wide (measured f15), on hairline leaders.
- **Disclosure note:** tiny grey sentence bottom-left of the render panel (est. ~16 px).
- **End card:** bg #1B1B16 (measured). Asterisk 120x120 #CD6C54. "Comment" white bold, line box 69 px. “FOLDER” heavy, cap height ~102 px, 712 px wide (66% W), #CE6C52, with oversized curly quotes in the same orange. "to get the link" white bold (all measured f650). Figtree/Inter-like bold (est.).

## B. Text animation
- Editor burst-types each new file at ~20–30 chars/frame from a blank line 1, then walks the active line down 1 line every 4–6 frames with auto-scroll (measured f0–f30, f105–f135, f486–f510).
- GLASS callout: the leader draws in 2 frames, then the text blurs in over 2 frames (f6–f9, measured), matching TXT-LEADER-CALLOUT.
- End card: headline blurs in over 3 frames (f587–f589), the sub-line follows 5 frames later (f592–f594) (measured).

## C. Motion design
- Camera moves inside the render instead of cuts: push-in to the pen tip already at speed on its first frame, settling by f118 (0.37 s, strong ease-out, measured). Pull-back from the gold fingertip, f357–f367 (measured). Snap push into the phone screen in 4 frames (f486–f490), then a slow drift (measured).
- **Lift swap:** the pen exits upward with ease-in (f280–f289), the glass holds empty for ~0.5 s, then the finger drops in with ease-out (f305–f318) (measured).
- The phone in the glove flies up from bottom-right over the old scene with motion blur, f372–f381, no overshoot (measured).
- Arcs flare under contact in 4 frames (f23–f26, measured). The finger tints gold before the pull-back (est.).
- Phone buzz jitter about ±2° for ~1 s after the call arrives (est.). Ambient snow (est.).
- A light band sweeps the screen macro and reveals the diamond wire lattice only inside it, 17.7–18.4 s (est., 15 fps).

## D. Composition
- Fixed split: render 0–1140 px (0–0.594 H), editor 1140–1920 px (measured seam). The render keeps its own focal hierarchy, with the hero contact point at ~0.4 H of the frame.
- The editor is dense and low contrast, so it reads as texture and the render stays the focus.
- End card: everything sits between 0.12 and 0.70 H; the lower 30% is empty dark. Mean luma 40.2 (events.json), brighter than the house style because of the beige screen macro.

## E. Transitions & editing
- events.json: 4 hard changes (mean 4.73 s, median 4.07 s). Classified: 3.767 = camera push (not a cut); 14.7 = 1-frame UI swap on the phone screen; 19.233 = 2-frame dissolve to the dark x-ray view (f575–f577); 19.567 = the **only true cut**, to the end card (f586→f587). The 9 "caption changes" are editor/stage activity, since there is no caption.
- Scene-level: 9 shots, mean 2.63 s, median 2.73 s.
- Editor file switches mark the scene boundaries: f190 (same frame as the finger lifting), f381 (9 frames after the phone appears), f486 (same frame as the push). It's an extra transition layer that costs nothing.

## F. Audio sync
- 0 words/min (music only). Strong transients repeat every ~2.35 s (1.98, 4.33, 6.68 … 23.15), with weaker ones every ~0.59 s, which suggests ~102 BPM in 4/4 (est.).
- The big beats loosely land the moves: push 3.57 (onset 3.74), pull-back 11.9 (beat ~11.98), phone 12.4 (~12.57), WireGrid 16.2 (16.10), end card 19.567 (19.62). Visuals lead by 0–0.2 s (est.).
- SFX are unverifiable (a buzz or ring would be likely at 14.7).

## G. Visual language
The source reel's language carries over: a cut-away cross-section, gold field arcs as "charge", glow as the "registered" state, and an honest disclosure note. The making-of frame adds credibility: real file names (HookX3, PenVersusFinger, WinterCall, WireGrid) and real-looking React/SVG code. Warm Claude-orange on the end card ties it to the tool.

## Strongest techniques
- Render-over-code split as a wordless making-of: the code is the narration.
- File switches synced to scene changes, a second editing rhythm under the picture.
- A/B comparison by lifting objects in and out on a fixed set instead of cutting.
- Hidden structure revealed by a sweeping light band, then an x-ray view plus a disclosure note.
- CTA card: blur-in headline, then reel cards pixel-resolving into a drifting carousel.

## Reusable patterns
Existing: UI-CODE-RENDER-SPLIT (from video_022; here the seam measures 59.4% H vs 57.5% there, and it includes the burst-type + active-line walk), DIA-CROSS-SECTION-STACK, DIA-FIELD-ARCS, TXT-LEADER-CALLOUT, CAM-ZOOM-DIVE, OBJ-FLYIN-BLUR, UI-REDRAWN-INTERFACE, FX-REVEAL-BAND, FX-XRAY-CUTAWAY, TXT-DISCLOSURE-NOTE, TXT-CTA-KEYWORD-ENDCARD, FX-PIXEL-RESOLVE, UI-REEL-CAROUSEL-MARQUEE, AUD-BEAT-GRID-SYNC (est.).
NEW: OBJ-LIFT-SWAP (lift out / drop in A/B on one set) · OBJ-BUZZ-SHAKE (device jitter on an incoming event, est.) · FX-CHARGE-TINT (conductor tints the effect colour, est.) · FX-AMBIENT-SNOW (context particles, est.).

## Differences from house style
- No caption band, no keyword box, no voiceover, no narrator.
- Split screen for 19.5 s; the stage zones (0.26–0.72) don't apply.
- Background isn't pure black: the editor is #0F141A, the end card #1B1B16, and the render includes a beige screen macro.
- Pacing is set by the music and file switches, not by speech.
- It recycles footage of an earlier explainer (it looks like video_003's touchscreen set) rather than new scenes.
