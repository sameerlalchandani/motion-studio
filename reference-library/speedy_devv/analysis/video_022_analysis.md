# video_022 — Code behind a laptop-battery explainer (music only)
Source: https://www.instagram.com/reel/DfX7yf5pSf4/ · 23.68s · 30 fps
Sampling: 2 contact sheets at 1 fps + 13 frame_strip close-ups (11 at 30 fps, 2 at 15 fps, 1 at 10 fps; ~470 frames, ~15 s frame by frame) + measure_frame on 8 frames.

## Summary
A wordless "here's the code that made this" reel. The top 57.5% plays an inner explainer ("charging all day destroys your battery? Nope, myth"): MagSafe plug-in, molten shatter, white-studio teardown, dive into the cell cross-section, ions and an electron circuit lighting a laptop. The bottom 42.5% is a dark editor streaming each scene's source in real time. It ends on the same "Comment FOLDER" CTA as video_020. It works because the render and the code are visibly the same thing, and every big visual beat snaps to the music.

## A. Typography
- **No karaoke caption.** The editor is the text layer: mono at ~24–26 px (glyph height 22–25 px, 37.7 px line pitch; measured), pink keywords, yellow strings, light grey identifiers on #0F141A. The `cue("word")` strings spell the inner reel's script, so the code reads as the caption.
- File path title in grey #686D6F at y 1159–1179 (measured).
- Stage labels: "Battery" white semibold, about 64–70 px (228 px wide; measured), centred at the bottom edge of the render panel. "anode"/"cathode" white, about 40 px (est. from 30 px ascender height; measured).
- CTA (measured, identical to video_020): asterisk #CC6E5A 120 px tall; "Comment" ~90 px white; "FOLDER" in coral #CE6C52 with curly quotes, 140 px cap height, 970 px wide (90% W); "to get the link" ~85 px white.

## B. Text animation
- Code streams at ~25–35 chars/frame with a pink block cursor (measured f0–f5). The editor clears and starts a new file ~0.2 s after each render scene change (f113, f268, f582; measured).
- A maroon active-line highlight jumps function by function as the scene plays (line 5 → 9 → 10–12 over f30–f68; measured). Reads as a code playhead (meaning est.).
- "Battery" rises from the panel edge with blur in 6 frames, ease-out (f259–f265; measured). "anode" blurs in over 2 frames right after its terminal flash (f341–f343; measured).
- CTA: asterisk, "Comment" and "FOLDER" blur in over 3 frames (f587–f590); "to get the link" 2–3 frames later (measured).

## C. Motion design
- Opening: continuous truck/push from the plug macro to the port (f0–f39). On contact, a gold bloom: 1 frame attack, ~5 frame decay (f40–f45; measured). Then a crane up over the lid (f42–f68).
- Shatter: an orange wash (f69), glowing cracks covering the lid in 4 frames (f70–f73), shards breaking (f74–f80), then about 1 s of slow outward drift over a pulsing core (measured).
- Teardown: flip to the underside through edge-on (f120–f138, ease-in-out). Screws spin out and fall (f171–f185), the panel slides off in ~5 frames, and the battery lifts with a rack-focus blur behind it (all measured).
- Dive + roll: push into the pack edge, then a ~45° roll to vertical in 8 frames that becomes the flat cell section (f232–f240; measured, angle est.).
- Cell: terminal flashes (a white blob climbing the collector, 3 frames on, 2 off), an ion particle stream, and a heated anode collector. Laptop descent with ease-out, an "electron" label riding the wire, and a 2-frame screen power-on (f498–f500; measured).
- No overshoot anywhere. Every camera move is continuous.

## D. Composition
- Hard split at y 1104 (measured): render panel 0–57.5% H, editor 57.5–100% H. There is no narrator and no caption band. The guide's zones don't apply.
- The render panel keeps one hero (plug, laptop, section) at 60–100% panel width, with labels pinned to its bottom edge.
- Mean luma 63.3 (events.json), much higher than the house ~20–40 because of the white studio scenes.
- CTA: text block 0.12–0.41 H, carousel ~0.50–0.75 H, bottom quarter empty.

## E. Transitions & editing
- events.json lists 7 hard changes (mean 2.95 s, median 1.3 s). Only **19.567** is a true cut (f586 → f587, into the CTA). 1.333 is the bloom, 2.3 the orange wash, 3.567/3.633 a 3–4 frame cross-dissolve, 7.833/8.0 the dive-roll.
- Scene level: 8 shots, mean 2.96 s, median 3.03 s. Dissolves only at the dark/white look changes (3.53, 19.17). Everything else is camera continuity.
- The 18,028 px/s flow peak at 3.667 is a dissolve artefact.

## F. Audio sync
- No voiceover. Whisper's "Thanks for watching guys!" at 22.26 is a hallucination.
- Strong transients every **2.354 s** (3.61, 5.97 … 22.44; measured from audio.json), with weaker hits at +0.88 and +1.77 s: a 3-3-2 pulse, eighth = 0.294 s, **~102 BPM** (est.).
- Beats hit within ±0.1 s: bloom 1.333 (grid 1.255), break 2.467 (transient 2.43), white dissolve 3.53–3.63 (3.61), lid off 6.33 (6.25), cathode flash 12.43 (12.44), laptop descent 15.4 (15.38), screen-on 16.6 (16.55), dissolve 19.17 (19.2), CTA cut 19.567 (19.49).
- SFX unverifiable.

## G. Visual language
The real subject is the tooling: the explainer is a by-product of code you can watch being written. The inner reel follows the house approach (physical 3D metaphor, white studio teardown, a section diagram as the "inside" view, blue for electrons, orange for ions and heat). The dark editor under bright renders gives a strong two-tone frame.

## Strongest techniques
- Render-over-code split, with file switches and an active-line playhead.
- Script hidden in `cue()` strings, so code doubles as captions on a music-only reel.
- Molten crack shatter as the "destroying" metaphor, held as a slow tableau.
- Dive-and-roll from a real object into its cross-section diagram.
- Beat-locked continuity: almost no cuts, every move on the 102 BPM grid.

## Reusable patterns
Existing: UI-REEL-CAROUSEL-MARQUEE, TXT-CTA-KEYWORD-ENDCARD, FX-PIXEL-RESOLVE, UI-EMBEDDED-REEL-CARD, OBJ-FLIP-REVEAL-UNDERSIDE, CAM-ZOOM-DIVE, CAM-CRANE-TILT, DIA-CROSS-SECTION-STACK, FX-PARTICLE-STREAM, TXT-SPEC-LABEL-FADE, AUD-BEAT-GRID-SYNC.
NEW:
- UI-CODE-RENDER-SPLIT (render over a live editor, code playhead; related to DIA-CODE-BUILDS-WORLD)
- FX-CONTACT-BLOOM
- FX-MOLTEN-CRACK-SHATTER
- TRN-CROSS-DISSOLVE (plain, no blur)
- DIA-TEARDOWN-SEQUENCE
- CAM-DIVE-ROLL-TO-SECTION
- DIA-CIRCUIT-LOAD-CONNECT

## Differences from house style
- No caption at 18.6% H, no keyword box, no narrator. The code editor replaces the caption.
- Fixed horizontal split layout (57.5 / 42.5) instead of caption / stage / narrator zones.
- White-studio scenes push mean luma to 63, against the house 20–40.
- Labels sit on the render panel's bottom edge, sentence case (not uppercase tracked).
- Sync is to music (102 BPM), not to speech.
