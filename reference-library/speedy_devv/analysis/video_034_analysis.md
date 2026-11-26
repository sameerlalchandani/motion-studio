# video_034 — How cyborg cockroaches are steered (you fake walls, you don't drive legs)
Source: https://www.instagram.com/reel/DfCY-r9sO8v/ · 101.68s · 30 fps
Sampling: 6 contact sheets at 1 fps + 16 frame_strip close-ups (15 at 30 fps, 1 at 15 fps; 601 frames, about 20 s frame by frame) + measure_frame on 6 frames + per-section luma from motion.csv. Shots 4, 11, 15–18, 21–22 and 25–26 internals come from the sheets only (est.).

## Summary
An explainer with a hook and a twist. It opens on a "spy" cockroach tethered in a server room, asks how you steer it, and answers "you lie to it": antenna pulses fake a wall, cerci pulses fake a threat from behind. Then it covers habituation, a 2025 swarm study, and ends on the open pain question before a share CTA. What makes it work is one persistent photoreal 3D world (a server-room floor) plus a single visual rule: **anything the insect is tricked into sensing is drawn as a lime hologram**, and every invisible signal is a lime spark.

## A. Typography
- **Caption:** house style holds. Centre at **0.187–0.190 H** (measured on f456, f1200, f2930). Active word #F8F8F8 bold, prior words about #686868 regular, box stroke about #4878C8 (measured). "much," is 198 px wide, so type is about 64 px (est.).
- **Inline icons** sit before keywords: a cockroach glyph, a lightning bolt before "pulse", a gamepad before "controller", a robot, a mic.
- **Stage labels:** tiny tracked uppercase white (NERVE, SILVER WIRE, BACKPACK, LIPO CELL, CERCI, CONTROL BOARD, MICROPHONE, LEADER, BRAIN), some on hairline leaders.
- **Citations:** white **serif** blocks (journal, paper title, authors and year, or a company quote with its logo) float top-left in the stage, about 0.27–0.33 H (est.). That's new for the house.
- Footnotes ("CBS News, 60 Minutes", "Backyard Brains") and disclosures ("Illustrative", "Magnified illustration", "Pulse shown in green, invisible to the eye") are tiny grey text in the lower stage.

## B. Text animation
- Word blur-in takes **1 frame** (f3 blurred, f4 sharp; measured). The first word lands 4 frames after audio starts. Later words land 0–3 frames after their speech starts ("pulse" +3 f, "19" ±0, "Follow" −1 f).
- The keyword box builds over 4–5 frames, handles first (f14–18, f833–836; measured). Two boxes can be live in one phrase.
- Phrase clear: 1 dim frame, then 2–3 blank frames (f28–31; measured). Once (f1601) the clear doubles as the cut frame.
- Labels blur in over 1–2 frames (SILVER WIRE f910–911; measured).

## C. Motion design
- **Camera is the main animator.** It uses long accelerating push-ins into macros (37.8–39.5 s, ease-in, measured f1134–1185), 3–4 frame whip-orbits (f284–287), a whip pan to a mirrored twin antenna (f981–985), and a crane up to a full-aisle overhead (88.5–89.6).
- **Phantom hologram:** a lime light fan (6 f), then the wall outline traces (3 f), then a translucent fill (2 f). Stroke is #D8F898 (measured). The obstacle version adds floor ripple rings (f1288–1293) and fades in 3 f when the roach turns on "right".
- **Signal sparks** travel linearly along cable, nerve and wire in about 0.5–0.7 s (f32–39, f1189–1209, f1579–1596; measured).
- **ECG trace:** flat line, then a spike on "pulse" (f831) and a second at f843. The phone's Pulse log later stacks 1 to 5 spikes over 68–76 s to show the same stimulus repeating.
- Small physical beats: a lamp pops on in 1 frame (f887), a fingertip slides in ease-out (4 f), a backpack lowers onto the roach, and the controller phone exits ease-in (8–12 f).
- Swarm: on "19", follower rings pop with about 1-frame stagger (f2511–2522; measured).

## D. Composition
- Full-bleed photoreal 3D, not black. Mean luma is **72.8**: 55 in the macro scenes, 99–100 in the sand arena and the bright ending (measured).
- **No narrator for 0–4.3 s.** He also drops out of frame during the 38–40 s macro.
- The focal object sits at 0.35–0.6 H. The controller phone docks bottom-left (0–0.4 W, 0.5–1.0 H), opposite the narrator.
- Bright scenes get a dark top gradient so the white caption still reads.

## E. Transitions & editing
- events.json lists 19 hard changes (mean 5.08 s, median 3.03 s). Close-ups show most are not plain cuts: 9.4 is a hard cut into a whip-orbit, 15.0 and 15.73 are 1-frame blend dissolves into and out of the eye macro, 39.6 and 40.5 are 3–4 frame directional blur dissolves, and 95.4 is a 1-frame dissolve after a defocus push. f1602 is a 1-frame zoom-blur cut.
- Maze to sand (75.9–76.6) is a slow **0.67 s cross-dissolve** with the phone overlay held on top (measured).
- Scene level: 31 shots, mean 3.28 s, median 3.04 s. Pacing is fastest in the mechanism section (26–44 s, shots about 1–3 s) and slows for the habituation maze (9 s) and the swarm study (7 s).

## F. Audio sync
- 204 words/min. Visuals land on the spoken word: the wall on "wall" (f298 vs 9.96 s), rings on "19", the turn on "right", the ECG spike on "pulse".
- Pauses of 0.4–0.6 s precede scene changes ("behind." to the cut at 53.4, "habituation." to the dissolve at 75.9).
- SFX can't be heard here. Candidates are 5.12 s (0.14 s from a word, at the push-in) and 56.01 s (0.33 s, at the phantom-shoe dash). Everything else is unverifiable.

## G. Visual language
A science-documentary look: real-scale photoreal insect, server-room set, lab bench, sand arena, and a mint-gloved researcher hand. One colour code: **lime = fake or invisible** (signals, holograms, pulse logs). Honesty layer: sources in serif, "Illustrative" disclosures, and the open pain question shown as an unresolved citation. The ending is self-referential: the reel plays on a phone, and the roach walks onto it.

## Strongest techniques
- Making the lie visible: the phantom hologram is the whole thesis in one image.
- Repetition shown as data: the pulse log gains spikes while the roach stops reacting.
- Macro dives along one continuous push, with 1-frame dissolves at the seams.
- One colour carries "invisible/fake" across every scene.
- Citations set in serif so they read as evidence, not UI.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, CAP-INLINE-EMOJI-ICON, CAP-SCRIM-BAND, CAM-ZOOM-DIVE, CAM-CRANE-TILT, CAM-WHIP-TILT-BLUR (horizontal variant), CAM-DROSTE-RECURSION, TRN-BLUR-DISSOLVE (1–4 f), TRN-CROSS-DISSOLVE (20 f here), TXT-SPEC-LABEL-FADE, TXT-LEADER-CALLOUT, TXT-SOURCE-FOOTNOTE, TXT-DISCLOSURE-NOTE, FX-XRAY-CUTAWAY, UI-TAP-DEMO, UI-SHARE-SHEET-SEND.
NEW: FX-PHANTOM-HOLOGRAM (fake stimulus as lime wireframe) · FX-NERVE-PULSE-GLOW (spark along a conductor) · DIA-ECG-SPIKE-TRACE (trace spikes per pulse) · UI-PHONE-CONTROLLER-DOCK (hand-held controller phone layer) · DIA-TRAJECTORY-TRAIL (path trail, est.) · DIA-SWARM-LEADER-RINGS (leader ring + staggered follower rings) · TXT-SERIF-CITATION-CARD (serif source block, est.).

## Differences from house style
- Full-bleed photoreal 3D instead of objects on #000. Luma is 73, not 20–40.
- The camera, not object fly-ins, carries most of the motion. There are almost no directional-blur entrances.
- Lime (#D8F898) is the accent colour, not the blue keyword stroke.
- Citations use serif type.
- There's one long 0.67 s dissolve. The house prefers 2–4 frames.
- Narrator absent 0–4.3 s and during one macro.
