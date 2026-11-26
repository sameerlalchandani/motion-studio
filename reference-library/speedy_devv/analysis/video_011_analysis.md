# video_011 — One prompt, 100 agents, 100 videos (time-lapse)
Source: https://www.instagram.com/reel/Df4q0oJshjN/ · 35.01s · 30 fps
Sampling: 2 contact sheets at 1 fps + 15 close-ups at 30 fps (575 frames, about 19 s frame by frame) + pixel measurements on f150, f640 and f1040 + an HSV red/green coverage pass (every 3rd frame, 16.7–22.6 s).

## Summary
A music-driven reel with no voiceover (the transcript is song lyrics). In a Claude Code terminal, the prompt "spin up 100 opus 5.5 agents and make 100 videos at once" is typed while a time-lapse clock speeds up and an agent log fans out. The camera pulls back to 100 working terminals, a red-then-green wave plays out the Check phase, and it dives back in for "Done". Three finished reels cut on the beat, then pull back into a wall of 100 reels under a "Comment FOLDER" CTA. It works because scale is shown by multiplication, with the same pull-back used twice as a bookend.

## A. Typography
- **No caption band.** All type is diegetic terminal UI in a JetBrains Mono-like face. Body text has a 26 px row height (measured), #FBF8EF on a #090909 background.
- **HUD clock:** mono Bold, cap height 50 px = 4.6% W, #FCFCFC (measured). The "TIME-LAPSE" label is tracked uppercase and 17 px tall, #C2717F. The REC dot is #E45B76. The card fill is #0F0F0F with a thin grey stroke (measured).
- **Stat grid:** uppercase tracked labels with a 12 px cap height in grey, over 36–42 px mono Bold numbers (measured). "100 agents" is in salmon and the others are white.
- **Stepper:** mono uppercase with a 14 px cap. Done is #8CA091, active is #DFCEC6 with a dot, pending is grey (measured).
- **CTA:** a geometric sans (Figtree/Inter Bold-like). "Comment" is white with a 58 px cap. "FOLDER" is in coral #CE6C52 with curly quotes and spans 78% W (x 119–957). "to get the link" is white. A coral 12-ray asterisk, 100 px across, sits above (all measured).

## B. Text animation
- **Prompt typing:** begins at f8, after the placeholder has shown for 8 frames. It runs at about 1.6 chars per frame with a white block cursor, wraps at f43 and does not scroll (measured).
- **Agent log:** a new agent row appears about every 3 frames. After 8 rows the oldest collapse into a "+N more agents" line, so the block keeps a fixed height. Token counts tick every frame (measured f141–165).
- **Stat grid** fades in over 3 frames (f307–310) and out over 3 (f652–654) (measured).
- **CTA lines** blur in over 3–5 frames, each on a beat: 32.63, 33.03 and 33.50 s (measured). There is no exit; it holds to the end.

## C. Motion design
- **Time-lapse clock (measured):** runs at x1 until 1.87 s, then accelerates by about 93x per second to about x585 at 9 s. After that it climbs slowly, by about 24x per second, to x850 at 21.5 s. The xN readout matches the true clock rate (27–28 clock seconds per frame at x850). It freezes at 04:12:33 on f768 as the "done" signal.
- **Pull-back 1:** f249–294 (1.5 s, ease-in-out, measured). The world scales down from the hero terminal while the HUD stays locked to the screen, and a black header band grows behind it.
- **Status wave (measured coverage):** a red flood grows raggedly, tile by tile, from 18.45 to 19.3 s (peak at 52% of wall pixels), then desaturates. A green elliptical wave runs cleanly from 20.07 to 20.85 s, then fades to grey by 21.9 s.
- **Zoom-dive back in:** f654–677 (0.77 s, ease-in-out). The green tint desaturates during the move.
- **Pull-back 2:** starts at f873 and accelerates. A 3x3 grid is visible by f882 and about 8 columns by f894, with a long ease-out drift to about 31.5 s (est.). The 5,499 px/s flow peak is a scale artefact.
- A 1-frame ~1.1x punch-in on f773 sits right before the first hard cut.

## D. Composition
- Terminal shots: the HUD card sits at 12.6–17.8% H, content runs to about 60% H, black below.
- Wall scenes: a black header band (0–28% H) holds the HUD, stat grid and stepper; the wall fills the rest. The hero tile (about 45% W, 55% H) is the origin of every wave and zoom.
- **Narrator:** none in original content. He appears only inside the embedded finished reels (25.8–29.1 s) and as tiny thumbnails in the wall.
- Mean luma is 44.2 overall: 32.6 on the grey wall, about 41–43 when tinted (measured).

## E. Transitions & editing
- events.json lists 7 hard changes (mean 4.37 s, median 1.47 s). Only 25.80, 26.77 and 27.73 are true 1-frame cuts (verified f773→774, f802→803, f831→832); 22.367 is the zoom-dive and 29.7–29.87 the wall shrinking.
- Scene level: 9 shots, mean 3.9 s, median 3.3 s. Long opening (8.3 s, then 10 s on the wall), then three 2-beat clips, the pull-back and the CTA.
- Transition vocabulary: continuous pull-back, zoom-dive, in-place state recolour, hard cut on the beat. No dissolves.

## F. Audio sync
- No VO. Whisper transcribes song lyrics (p≈0.25). Treat this as a music reel at about **124 BPM** (beat 0.484 s, from transients 21.39–29.13; measured).
- Events start on, or up to 0.1 s after, a beat transient: pull-back 1 (8.32), the green wave 0.13 s after the 19.94 drop, the zoom-in (21.87), the cuts (25.74, 26.71, 27.68) and each CTA line.
- The red flood (18.45) lines up with the lyric "break the rules" (18.84–19.44). That could be a deliberate lyric pun (est.).
- SFX: unverifiable.

## G. Visual language
Real tooling, redrawn faithfully (terminal chrome, welcome box, model chip, struck-through plan, progress bar). Colour means status: coral is active, sage green is done or pass, red is reject. Proof replaces claims: the counters, clock and wall show the scale, and real finished reels are the payoff. Nothing is decorative; every motion is a camera move or a change in the data.

## Strongest techniques
- A time-lapse clock with a live multiplier that accelerates, then freezes on completion.
- The pull-back to a wall of copies (1 → 100), mirrored at the end with finished videos.
- The red contagion → green wave status pass on the wall, landed on the music drop.
- The same hero tile as the origin of every zoom and wave, which gives the reel spatial continuity.
- Every cut and text beat snapped to the beat grid; montage clips are exactly 2 beats each.

## Reusable patterns
Existing: UI-REDRAWN-INTERFACE, UI-PROMPT-TYPING, UI-AGENT-TODO-ADVANCE, TXT-LIVE-COUNTER, CAM-ZOOM-DIVE, FX-RIPPLE-SPREAD (here a fail/pass variant), TRN-SHOWREEL-HARDCUT, DIA-VIDEO-WALL-SUBDIVIDE, FX-FOCUS-DIM, TXT-CTA-KEYWORD-ENDCARD.
NEW: TXT-TIMELAPSE-CLOCK (accelerating HUD clock + xN) · UI-AGENT-FANOUT-LOG (rolling parallel-agent log with "+N more") · CAM-PULLBACK-MULTIPLY (one instance → wall of copies) · UI-PIPELINE-STEPPER (horizontal done/active/pending phase line) · AUD-BEAT-GRID-SYNC (events snapped to the music beat).

## Differences from house style
- No voiceover and no caption band. Pacing comes from music, not words.
- The background is #090909 terminal black rather than pure #000, and the opening is a full-frame UI rather than an object on black.
- The narrator is absent from all original content.
- The CTA uses coral #CE6C52 (Claude clay) rather than the blue keyword box.
- Long shots: an 8.3 s and a 10 s shot carried by ticking data rather than cuts.
