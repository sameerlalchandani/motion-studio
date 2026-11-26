# video_042 — Is leaving your laptop on the charger killing the battery?
Source: https://www.instagram.com/reel/DecOLvTsuFH/ · 89.91s · 30 fps
Sampling: 5 contact sheets at 1 fps + 20 frame_strip close-ups (16 at 30 fps = 640 frames, about 21 s frame by frame; 2 at 15 fps, 1 at 10 fps, 1 at 5 fps) + measure_frame on 7 frames + the luma track in motion.csv. Shots 3, 6 and 7 and the 4–7.5 s teardown are from the sheets only (est.).

## Summary
A myth-bust. It opens on the myth as a cinematic product shot (MagSafe connects, the laptop cracks and bursts), undoes it on "Nope", then teaches the mechanism: a cell cross-section, a particle tank, side reactions, crust growth, heat and extremes. It lands on the fix (80% charge limit) with redrawn macOS and OEM settings and a share-sheet CTA. What makes it work: the ground **alternates dark and light at every major scene change** (11 flips), so each idea gets its own register. Every abstract quantity is also tied to a laptop readout: screen dies at zero, the menubar % tracks the ions, the clock skips, the temperature counts.

## A. Typography
- **Caption** matches the house style: line 1 spans y 331–384 and is centred at **358 px = 18.6% H** (measured). Line 2 is at 388–439.
- **Dark theme:** ground **#101010**, not pure black (measured). Active word #FFF, prior words **#6B6B6B** (measured).
- **Light theme:** ground **#FAFAFA**. Active word is near-black: no caption pixels fall in the 15–90 luma band, so it's darker than ~#0F0F0F. Prior words ~**#8F8F8F**. Keyword box fill ~**#E8E8F8**, stroke ~**#3878D8** (all measured).
- Stage type is minimal and set inside the diagrams: "Battery" white bold under the cell, small "anode"/"cathode" labels, white "lithium ion"/"electron" tags, a mono "22.7 °C" thermal readout, a "20 nm" scale bar. Redrawn UI type: SF-like (macOS) and Segoe-like (Windows).

## B. Text animation
- Words blur in over 1–2 frames ("Nope," grey at f111, black at f112; measured).
- Keyword box builds in 3–5 frames: handles, then stroke, then fill ("Nope," f114–116; "Stop" f5–9; measured).
- Phrase clear: 1 grey frame, then 1–2 blank frames (f83–85; measured).
- When the theme flips, the old caption is carried through the wipe and blurs with the scene (f1035, f1497).

## C. Motion design
- Opening: connector truck (f0–39), a 1-frame gold **contact bloom** at f40 that decays over ~5 frames, a crane up to the lid (f42–68), then the orange wash and glowing Voronoi cracks race across in ~5 frames (f69–74) (measured).
- **Dive-roll to section:** pack edge → diagonal → vertical layer columns in ~10 frames, ease-in (f236–245; measured).
- **Electron ride:** a labelled dot travels the wire and leaves it glowing (f470–490). The screen powers on over 4 frames (measured).
- **Thermal counter** runs linearly at about 0.47 °C/frame, 22.7 → 35.0 °C, while the palette brightens in sync, then holds (f1198–1224; measured).
- **Crack:** jagged fracture draws top-down in 4 frames, molecules seep in over ~12 frames (f1723–1739; measured).
- **X-ray scan bar** sweeps the keyboard deck in ~10 frames, linear. Cells go gold → red → cracked in 6 frames, and snap back to gold in 2 frames on "Not" (f1950–1974; measured).
- **Glyph dive:** an accelerating zoom into the menubar battery icon, ~14 frames ease-in (f2110–2124; measured).
- Ambient motion everywhere: particles glitter, sparks travel the cable, the sun shadow sweeps.

## D. Composition
- **No narrator for 0–3.63 s.** He rises into frame at f113–116 and stays to the end.
- The stage is a **full-bleed panel with feathered top and bottom edges**, about y 507–1490 (26–78% H; measured). The narrator overlaps its bottom, and he hides the "Battery" label under the tank (only "B…" shows).
- One focal system per scene, usually a device above its internals, joined by wires (laptop over cell, laptop over tank, mini laptop over lattice).
- Mean luma is 121, by far the brightest reel so far, because about half the runtime is on the light theme.

## E. Transitions & editing
- events.json: 22 hard changes (mean 3.91 s, median 1.87 s). **None was confirmed as a true 1-frame cut** in the sampled windows:
  - 1.333 is the contact bloom.
  - 3.633 is the myth undo.
  - 7.967 is the dive-roll.
  - 24.467 and 34.467 are zoom pushes.
  - 39.9 and 41.1 are dissolves.
  - 46.2 is a thermal wipe.
  - 49.83 is a top-down wipe.
  - 70.6 is the glyph dive.
  - 79.8–80.17 are the sheet dismiss and the 3D screen turn.
  - 48.1 and 45.37 are unverified (only seen at 5 fps).
- Scene level: 17 shots, mean 5.29 s, median 5.2 s.
- **Theme flips** happen at 3.63, 8.63, 19.23, 24.43, 34.5, 39.93, 49.9, 61.33, 67.23, 74.37 and 83.63 (from the luma track). Each one is fused with the scene transition, completes in 3–5 frames, and lands 0.1–0.27 s before the first word of the new beat.

## F. Audio sync
- 214 words/min with pauses of 0.26–0.54 s. Every theme flip sits in, or just before, one of those pauses ("works." 8.38 → flip 8.6; "current." 19.04 → 19.2).
- On-word hits:
  - Screen dies on "zero" (22.53).
  - Crack on "damage".
  - Cells overheat on "wrecking" and restore on "Not".
  - Toggle flips on "on".
- Captions land within about 0.1 s of the word.
- SFX: mostly unverifiable. Candidates at 15.89 (electron departs), 17.72, 43.25/43.55 (sun scene), 66.75 (pull-out to three laptops) and 79.54 (sheet dismiss).

## G. Visual language
Three registers, alternated by theme:
- **Cinematic product renders** (dark).
- **Scientific rendering:** SEM-style micrographs, crystal lattices, molecules, thermal imaging.
- **Faithful redrawn UIs:** macOS Battery Health, System Settings, Lenovo Vantage, MyASUS, an Instagram share sheet.

Colour carries meaning. Gold means lithium or charge, red means spent or damage, the thermal palette means heat, and blue-white means current. Every claim gets an in-world gauge instead of a stat card.

## Strongest techniques
- Myth shown as spectacle, then **undone** in 4 frames on "Nope".
- Dark/light alternation as the chapter grammar of the reel.
- Abstract state tied to familiar device readouts: tank level, menubar %, menubar clock, thermal spot temperature.
- Thermal-view wipes that turn ordinary scenes into evidence.
- Dive into a UI glyph to reach the physical part behind it.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, CAP-LIGHT-BG-INVERT, TRN-THEME-FLIP-CHAPTER, FX-CONTACT-BLOOM, CAM-CRANE-TILT, CAM-TRUCK-PAN, FX-HEAT-CRACK-BURST, FX-MOLTEN-CRACK-SHATTER, OBJ-FLIP-REVEAL-UNDERSIDE (est.), DIA-TEARDOWN-SEQUENCE (est.), OBJ-COMPONENT-LIFT-OUT (est.), CAM-DIVE-ROLL-TO-SECTION, DIA-CROSS-SECTION-STACK, DIA-CIRCUIT-LOAD-CONNECT, TXT-LEADER-CALLOUT, FX-PARTICLE-STREAM, CAM-ZOOM-DIVE, TXT-LIVE-COUNTER, TRN-CROSS-DISSOLVE, FX-ALARM-TINT, TRN-SHARED-OBJECT-MATCH, FX-NERVE-PULSE-GLOW, FX-SCAN-RING-CUTAWAY, UI-REDRAWN-INTERFACE, DIA-BAR-COUNT, TRN-PUSH-UP-BLUR, TRN-CUBE-TURN (est.), UI-SHARE-SHEET-SEND, FX-FOCUS-DIM, DIA-SCALE-REFERENCE.

NEW:
- **TRN-MYTH-UNDO-RESTORE:** the wreckage is undone into the intact object on light.
- **DIA-FILL-TANK-LEVEL:** a particle tank as the charge level.
- **TRN-SLIT-PANEL-EXPAND:** the stage opens from a thin strip.
- **UI-THERMAL-CAM-READOUT:** a thermal view with a live spot temperature.
- **FX-THERMAL-VIEW-WIPE:** a vertical wipe into thermal (est., 5 fps).
- **DIA-LATTICE-LINKED-GAUGE:** lattices linked to the menubar %.
- **DIA-MATERIAL-CRACK-SEEP:** a grain crack plus seeping molecules.
- **UI-MENUBAR-CLOCK-SKIP:** a time-lapse via the in-world clock.
- **TRN-GLYPH-ZOOM-THROUGH:** a dive through an icon into the real part.
- **UI-CURSOR-WALKTHROUGH:** a pointer-driven settings demo.

## Differences from house style
- The ground is **#101010**, not #000, and **half the reel is on a light #FAFAFA ground** with an inverted caption palette (near-black active word, ~#8F8F8F prior words, pale-blue box fill).
- The theme flips 11 times, at every scene change, not only at chapter boundaries.
- The stage is a full-bleed feathered panel down to ~78% H that the narrator overlaps, so labels under the stage get occluded.
- No true hard cuts were confirmed; every scene change is a camera move, wipe or morph.
- No source footnotes, even on the data and UI scenes.
