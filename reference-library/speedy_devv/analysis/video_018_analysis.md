# video_018 — Claude makes the whole reel (problem-first cut)
Source: https://www.instagram.com/reel/DflEw8vswwF/ · 30.18s · 30 fps
Sampling: 2 contact sheets at 1 fps + 20 frame_strip close-ups (17 at 30 fps, one each at 20 and 15 fps; about 640 frames, roughly 22 s of the 30 s frame by frame) + measure_frame on 10 frames. 8.2–10.2 s and 13.5–14.3 s were seen on the sheets only. Cross-checked against the video_017 shotlog.

## Summary
This is a re-edit of video_017 built from the same assets with the order flipped. 017 opens on the product. 018 opens on the wish and the pain: an empty profile fills on "post", the editor throws errors, a selfie camera cracks on "excuses". Then "you bring the idea, Claude does the rest", three questions typed into the composer (touchscreen, keyboard, laptop battery), a montage, and the picture → print → phone → droste chain. It ends on the CTA, which crossfades back to the empty profile, so the loop restarts on the wish. New footage compared with 017: the keyboard and battery sample reels, a grid pull-out that dives straight back in, and a starburst that docks into the end card.

## A. Typography
- **Caption:** house face and colours. Centre 0.188 H for one line and 0.208 H for two lines (measured f30 and f12). Prior words #686868, active #F8F8F8 (measured). The keyword box (2 handles) is on about one word per phrase.
- The caption overlaps the top bezel of the camera phone (3.3–5.4 s) and sits inside the outer droste phone's screen (24.8–27.2 s).
- **CTA:** "Comment" white Bold and "FOLDER" coral #CE6C52 at 82% W, 82 px line (measured f845). The pill "to get the link" is 32% W (measured). Background warm #1B1B16 (measured).
- Stage labels (tracked uppercase, leader label, disclosure note, footnote) come from the embedded reels.

## B. Text animation
- Word blur-in takes 1 frame, the keyword box 3–4 frames, and a phrase clears with 1 blank frame (all measured: f4, f28–30, f20–21).
- **Composer mirrors the VO** at about 1 char/frame. "pen" is typed in f316–319 as it is spoken (measured). The composer resets to "Reply to Claude…" after each send.
- **Prompt disintegrate:** send (f336), the chrome fades in 3 frames, then the glyphs scatter gold into the field over 12 frames (f341–352, measured).
- CTA: "Comment" leads its word by about 2 frames, and "FOLDER" lags by about 0.16 s (measured).

## C. Motion design
- The camera phone rises in 5 frames with blur and no overshoot, while the editor dims behind it (f99–103, measured).
- The stylus sweeps in from top right over 7 frames, ease-out, landing on "pen" (f309–316, measured).
- **Heat crack burst (NEW):** an emissive Voronoi network spreads from the port in about 6 frames on "kill", then the lid shatters over a molten core on "battery" (f489–506, measured).
- Warm bloom (1 frame) masking an orbit from side to 3/4 view (f460–474; orbit easing est.).
- Print: shrinks in 10 frames, rocks about ±6–8° (est.), Y-flip with edge-on at f631 (measured).
- Phone layers land on their words: waveform f664, captions f686, Post f708, then Posted plus a counter to 18.2M (f720–730, measured).
- Starburst spins in over 4 frames, exactly on "Claude" (f794–797). It then **docks** at 0.2x into the end-card emblem at 0.315 H (f816–821, measured; NEW).
- Counters (profile, grid, CTA thumbnails) are ease-out (est.). Thumbnails stagger by 2 frames (measured).

## D. Composition
- **No narrator anywhere**, so content uses the full height. The profile card spans 0.32–0.81 H, and the grid and keys bleed to the bottom.
- The composer (≈0.49 H) anchors every sample scene. One focal object per beat. The phone is 53% W, and the droste phone is about 85–94% W.
- The background is near-black #101011–#131419 (measured), not #000. The end card turns warm. Mean luma 32.2. Claude coral spreads from the send button to the iris rims, phone glow, Post pill, starburst and CTA.

## E. Transitions & editing
- events.json: 6 hard changes, mean 4.3 s, median 2.9 s. None is a cut. 7.133 is the grid pull-out, 8.0 the dive back, 12.433 a 3-frame crossfade, 15.333 the warm bloom, and 18.2/18.367 montage blends.
- Scene level: 14 shots, mean 2.15 s, median 1.97 s.
- Vocabulary: as in 017, plus a profile → editor container dissolve (3 frames), the out-and-back grid pull (1 s) and the mark dock. The iris takes 5 frames here against 3 in 017. **No 1-frame cut was confirmed.**

## F. Audio sync
- 210.7 words/min. Hits land on words: crack 1 frame before "excuses", starburst exactly on "Claude", Posted 2 frames after "post", key preview on "keyboard", the crack network on "kill".
- Pauses carry the transitions: shatter after "excuses." (0.54 s), dive after "rest." (0.44 s), push-in and dissolve after "this." (0.48 s), the droste zoom after "post." (0.44 s), and the dock after "too." (0.48 s).
- SFX are unverifiable. Candidates: 7.21 (grid pull-out), 15.45 (after the bloom) and 27.41 (end card lands), each 0.11–0.15 s from a word.

## G. Visual language
Same as 017: the product UI is the hero, pain is drawn as UI clutter and broken glass (never a person), and proof is shown, not claimed. New here: damage reads as heat and light (glowing cracks, molten core, warm bloom).

## Strongest techniques
- Problem-first reorder of the same assets, so the loop restarts on the empty profile (the wish).
- A one-second out-and-back to the proof grid on "Claude does the rest".
- The composer typing the VO, with the prompt crumbling into the output.
- The brand mark docking into the CTA, which avoids a cut to the end card.
- The heat-crack burst for "kill the battery".

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, UI-REDRAWN-INTERFACE, DIA-SLOT-GRID-FILL, TXT-LIVE-COUNTER, TRN-BLUR-DISSOLVE, UI-ERROR-DIALOG-CASCADE, UI-CAMERA-VIEWFINDER, OBJ-FLYIN-BLUR, FX-FOCUS-DIM, TRN-GLASS-SHATTER, UI-COMPOSER-VO-MIRROR, UI-PROMPT-TYPING, TXT-PROMPT-DISINTEGRATE, CAM-PULLOUT-INTO-UI, CAM-ZOOM-DIVE, UI-KEY-PREVIEW-POPUP, TXT-LEADER-CALLOUT, TXT-DISCLOSURE-NOTE, TRN-IRIS-FROM-BUTTON, TRN-FLASH-WASH (warm), CAM-ORBIT-REVEAL, TRN-SHOWREEL-HARDCUT (blend variant), OBJ-SCENE-TO-PRINT, OBJ-FLIP-REVEAL-UNDERSIDE, UI-REEL-ASSEMBLY-LAYERS, CAM-DROSTE-RECURSION, OBJ-LOGO-SPIN-IN, TXT-CTA-KEYWORD-ENDCARD, OBJ-STAGGER-POP, TXT-SOURCE-FOOTNOTE, TRN-LOOP-BOOKEND.
NEW: FX-HEAT-CRACK-BURST (glowing crack network spreads from a point, then the shell bursts over a molten core) · OBJ-MARK-DOCK-ENDCARD (hero brand mark shrinks into the end-card emblem slot as the scene fades).

## Differences from house style
- No narrator for the whole reel.
- Background is a near-black grey (#101011–#131419) and warm #1B1B16 on the CTA, not #000.
- The caption overlaps or lives inside phone screens for about 4.5 s.
- The palette is driven by Claude coral rather than per-concept legend colours.
- No hard cuts: every scene change is a continuity device.
- Some sync is looser than house style ("ready" → Post about 0.2 s late, "FOLDER" about 0.16 s late).
