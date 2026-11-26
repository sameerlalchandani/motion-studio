# OBJ + CAM merge log

Outputs: `objects.json` (OBJ), `camera.json` (CAM). Coverage check passed for both: every family ID appears exactly once across canonical IDs and aliases (OBJ 49 IDs = 27 canonical + 22 aliases; CAM 14 IDs = 13 canonical + 1 alias). No duplicates, nothing missing, nothing extra. Frequency is the union of `usage.json` shots across the canonical and its aliases, de-duplicated by (video, shot).

## OBJ: 27 canonical

Core (6)
- OBJ-FLYIN-BLUR (18 reels / 34 uses) ← OBJ-DROP-IN-BLUR, OBJ-SEAL-SLAP
- OBJ-STAGGER-POP (15 / 25) ← OBJ-RADIAL-ACCRETE-COUNT
- OBJ-DIGIT-DRUM-ROLL (10 / 23)
- OBJ-OVERLAY-RESLOT (8 / 14) ← OBJ-CORNER-REFERENCE-INSET, OBJ-MARK-DOCK-ENDCARD, OBJ-SIBLING-THUMB-DOCK, OBJ-SPIN-DOCK
- OBJ-ABSORB-INTO (9 / 11) ← OBJ-FALL-AWAY-SHRINK
- OBJ-FLIP-REVEAL-UNDERSIDE (8 / 11) ← OBJ-EDGE-ON-TURN-IN

Common (9)
- OBJ-CLONE-STREAM (7 / 9) ← OBJ-SLOT-LOAD-STREAK, OBJ-STACK-BUILD-COUNT, OBJ-LOCK-SPLIT
- OBJ-STAMP-SLAM (7 / 9) ← OBJ-PORTRAIT-PRINT-DROP, OBJ-TAPE-X-REPAIR
- OBJ-COMPONENT-LIFT-OUT (7 / 8) ← OBJ-RACK-BLADE-PULL, OBJ-POINT-PLUCK-CARD, OBJ-SLOT-INSERT-XRAY
- OBJ-DISCARD-TUMBLE (6 / 8)
- OBJ-FOLDER-CARD-RISE (4 / 8) ← OBJ-WALL-RISE-GRID, OBJ-FLAG-PLANT, OBJ-PRINT-EJECT-DEVELOP
- OBJ-STICKER-POPOUT (4 / 4)
- OBJ-CABLE-TRANSFER (3 / 4)
- OBJ-PIXEL-DISINTEGRATE (3 / 4)
- OBJ-LOGO-SPIN-IN (3 / 3)

Signature (9)
- OBJ-SCATTER-RAIN (2 / 4) ← OBJ-CROWD-SWARM
- OBJ-LIFT-SWAP (2 / 2) ← OBJ-DEPTH-SWAP
- OBJ-SCENE-TO-PRINT (2 / 2)
- OBJ-THUMB-SWARM-ASSEMBLE (1 / 2)
- OBJ-CAPTION-PROP-DROP (1 / 1)
- OBJ-DETAIL-STRIP-WIPE (1 / 1)
- OBJ-EXTRACT-FALL-TO-CHART (1 / 1)
- OBJ-GRIPPER-PICK-PLACE (1 / 1)
- OBJ-LID-LIFT-FADE (1 / 1)

Rare (3)
- OBJ-ROTATE-LANDSCAPE-LAUNCH (1 / 2)
- OBJ-BUZZ-SHAKE (1 / 1)
- OBJ-DROP-SPLAT (1 / 1)

## CAM: 13 canonical

Core (6)
- CAM-ZOOM-DIVE (33 / 91)
- CAM-TRUCK-PAN (15 / 20) ← CAM-FOLLOW-WIRE
- CAM-CRANE-TILT (12 / 19)
- CAM-ORBIT-REVEAL (9 / 16)
- CAM-PULLOUT-INTO-UI (10 / 15)
- CAM-PULLBACK-MULTIPLY (8 / 12)

Common (4)
- CAM-WHIP-TILT-BLUR (4 / 6)
- CAM-POWERS-OF-TEN-DIVE (3 / 5)
- CAM-DIVE-ROLL-TO-SECTION (3 / 3)
- CAM-DROSTE-RECURSION (3 / 3)

Signature (2)
- CAM-SNAP-ZOOM-STEPS (2 / 3)
- CAM-MACRO-FLYTHROUGH (1 / 1). Seen only in F6 reel 005, but the shot is object-only; `formats` lists F3 as where it fits.

Rare (1)
- CAM-DIALOGUE-COVERAGE (3 / 26). Excluded by the no-character rule (shot/reverse-shot of characters, F6 reels 004/005/013). Marked `"excluded": true`, tier rare, reproduction says do not build. No generic CAM pattern shares its hard-cut coverage mechanics, so it stays its own ID instead of becoming an alias.

## Merge reasoning (short)
- Kept separate on mechanics: smooth dive vs level hand-off (POWERS-OF-TEN) vs stepped (SNAP-ZOOM); orbit (fast angle reveal) vs crane (slow repositioning); truck vs whip (heavy-smear 2–6 f); stagger-pop (in place) vs clone-stream (travel to slots) vs scatter-rain (off-frame, blur); lid-lift (fade) vs strip-wipe (mask); stamp-slam (scale-down) vs fly-in (translate).
- SEAL-SLAP went to FLYIN-BLUR (translate + blur), and TAPE-X / PORTRAIT-PRINT-DROP went to STAMP-SLAM (oversize scale-down), because they share those mechanics.
- Domain-specific moves were generalised: folder/flag/wall/print eject became "masked emerge"; corner inset, sibling strip, spin-dock and end-card mark became "dock instead of leave"; blade pull, point pluck and x-ray insert became "part lifts out (or flies back in)".
- No-character rule: CROWD-SWARM avatars, the LIFT-SWAP fingertip, the BUZZ-SHAKE hand and the 035 portrait are noted as object/token-only rebuilds.
- Conflicting measurements are kept as ranges and per-reel variants (e.g. ZOOM-DIVE easing: plunge ease-in, ease-in-out, snap ease-out, near-linear slow push).

## Most valuable patterns
1. **CAM-ZOOM-DIVE**: the single most-used move (91 uses, 33 reels). It replaces cuts with continuity in every format and needs only one well-resolved asset.
2. **OBJ-FLYIN-BLUR**: the default entrance (18 reels). The "at speed on frame 1, hard ease-out, no overshoot" feel is the house signature. The spring and blur rule are measured.
3. **OBJ-STAGGER-POP**: how every set, grid and count builds (15 reels). Cheap, and it makes quantity readable.
4. **OBJ-OVERLAY-RESLOT**: "dock instead of leave" keeps baselines, sets and the brand mark on screen across beats. This is continuity grammar the reels lean on (8 reels).
5. **CAM-PULLOUT-INTO-UI / CAM-PULLBACK-MULTIPLY**: the two proof moves ("this reel", "thousands of these"). They are core in the UI-promo and explainer formats.
6. **OBJ-DIGIT-DRUM-ROLL**: makes numbers feel mechanical and earned (10 reels, 23 uses), with measured expo-out curves.
7. **CAM-CRANE-TILT + CAM-TRUCK-PAN**: the backbone of the photoreal camera-journey format, which tells a whole reel in one set with almost no cuts.
8. **OBJ-FLIP-REVEAL-UNDERSIDE**: turns the object instead of cutting. It is also the A-becomes-B device (print becomes phone).
9. **OBJ-COMPONENT-LIFT-OUT**: the standard way to promote one part of a whole to the subject, and reversible for "and it goes here".
10. **OBJ-ABSORB-INTO**: the "everything feeds into this" move, often paired with a running total.
