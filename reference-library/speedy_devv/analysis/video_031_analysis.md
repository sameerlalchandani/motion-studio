# video_031 — coop-anything: Claude turns single-player games into co-op
Source: https://www.instagram.com/reel/DfHpex7MbM2/ · 34.04s · 30 fps
Sampling: 2 contact sheets at 1 fps + 16 frame_strip close-ups (8 at 30 fps, 8 at 15 fps; about 470 frames, about 18 s of the 34 s) + measure_frame on 8 frames. Parts of shots 2 and 13 come from the sheets only (est.).

## Summary
A fast product-news reel: the claim (single player becomes co-op) is acted out by the hero object in the first 3 s, then the repo, the three paths (find, revive, build), two proof demos (Zelda, Deus Ex), the friction removed (Steam join, no IP or ports), social proof (1,300+ stars) and a comment CTA that shows its own fulfilment. Deus Ex is the payload thread: its cover is typed into the prompt, docks into the directory header, gets magnified, becomes the HX mod card, the campaign map and the terminal target. Every beat ends with a verdict stamp, so the viewer always knows the state.

## A. Typography
- **Caption:** house style confirmed. Centre y 0.194 H on a two-line phrase (measured f402), active word Bold near #F8F8F8, prior words about #686868 (measured). Keyword box fill about #111E39, stroke about #5878A8 (measured), two handles.
- **Header pill:** uppercase, tracked semibold about 34 px (est.), dark fill with legend-coloured square P-chips (P1 blue #4868A8, P2 gold). Pill 750x111 px at 0.32 H (measured f84).
- **Status stamps:** uppercase tracked text in a tilted outlined pill, stroke about #98B8E8, fill #1D2764, text #C9DBF8 (measured f209).
- **Mono:** prompt bar, terminal, version strings ('ocarina-coop · v1.0.3'), mission indices (M01). Game names stay bold sans.
- Light card exception: router admin is a white #FCFCFD card, 904 px wide (measured f630).

## B. Text animation
- Words blur in over 1 frame (measured f1, f10, f22). Zelda shows at 12.40, about 0.3 s before whisper's 12.72, though whisper puts two words on 12.72 so that's unreliable.
- Keyword box: handles first (f374), then stroke and fill (f375–377), 4 frames (measured).
- Phrase clears line up with stage transitions: all 8 caption changes in events.json fall 0.07–0.13 s after a scene change (measured).
- Pill relabel: red strike f42, letter scramble f58–62, suffix '· CO-OP' f68–70 on "co" (measured).
- Prompt placeholder '<game>' is block-deleted and 'Deus Ex' typed in blue at about 1 char/frame (measured f187–195). Terminal types about 2.5 chars/frame (measured).
- Mission label ticks every 2–3 frames through M01 to END (measured).

## C. Motion design
- **Opening:** the controller is static on frame 0. An ember edge sweeps across it from f16 to f44 (0.93 s, near-linear, est.) and turns it into particles. The cloud splits, a cool cluster and a gold one converge into two point-cloud controllers (f54–62), and they solidify into renders by f78 (measured).
- **Counters:** the directory runs 0 to 295 in 27 frames with about 0.84 of the remainder left each frame, which is exponential/expo-out (measured), then creeps to 297. The star counter is **easeOutQuad**: increments drop about 33 per frame linearly, 0 to 1,300+ in 20 frames (measured). So the two curves differ in one reel.
- Stamps slide in from the right with blur in 4 frames, with no overshoot (measured f201–205, f496–500).
- Magnifier hops tile to tile, 3–5 frames per hop (measured), then a zoom-dive into the chosen tile (f270–275).
- Tape strips land in 2 frames, and the revive flip is a 3-frame fade (measured).
- Cursor-driven UI: right-click menu fades in over 2–3 frames, the hover lands on the spoken "join", and the Follow click lands on "follow" (measured).
- Gold star swarm rises into the counter; the line chart draws in 14 frames with a glowing head and gradient fill (measured f764–778).

## D. Composition
- **No narrator for 0–3.0 s.** The hero group sits at 0.29–0.52 H (pill at 0.32, controllers at 0.38–0.52; measured). After that, everything lives in 0.27–0.50 H as a single card.
- One card per beat, full width minus about 50 px gutters. Two-panel stacks are used only for comparisons (PATH 1 'or' PATH 2).
- Legend colour: P1 #3878D8 blue and P2 #D8A848 gold (measured f450) are carried from the controllers to the labels, map pins, the friend's gold controller and 'your friend'.
- Background is a near-black navy with a faint vignette (mean luma 30.5), not pure #000. Dark-UI tones measure #121722–#181828.

## E. Transitions & editing
- events.json: 12 hard changes, mean 2.62 s, median 3.0 s. **None is a true cut.** The 5.9/5.97 and 12.17 changes are push-ups with vertical streak blur (4 frames; at 12.2 the streaks run through the caption band). 9.03 is a zoom-dive, 10.73 a same-scene reflow, 15.17 a card push, and 20.0, 22.27, 26.7 and 30.83 are 2–3 frame blur dissolves.
- Scene-level: 15 shots, mean 2.27 s, median 2.27 s. Rhythm is short and even (1.1–4.1 s); the CTA shot is the longest.
- Vocabulary: push-up blur (0.13 s), blur dissolve (0.07–0.1 s), zoom-dive, morph-dock (cover to header thumbnail, 4 f).

## F. Audio sync
- 226 words/min, a fast read. Visuals lead or hit the word: the strike on "IP" lands +0.05 s, "port" +0.03 s, the CAMPAIGN stamp −0.09 s, the friend controller at 19.53 on "Steam", and the router page appears 0.28 s before "No".
- Pauses (0.3–0.74 s) sit on scene changes: 5.7 lines up with the 5.9 push, and the 0.74 s gap after "zero." 11.98 lines up with the 12.2 push.
- SFX can't be verified: every strong transient sits within 0.03 s of a word start. 27.34 (between "co" and "-op") could be a keyboard tick, but that's unverifiable.

## G. Visual language
Redrawn real UIs (GitHub, Steam, router admin, Instagram) on navy-black, each tight and readable. Physical metaphors for code states: tape X means repaired, blueprint means built from zero, strike plus X means not needed. One protagonist game threads through every scene. Verdict stamps work as a recurring legend. Premium comes from continuity (the cover morphs and docks, the tile zooms into the next card) and from the CTA paying itself off: the DM notification with both covers drops while he says "send you the links".

## Strongest techniques
- Hero object performs the headline: one controller burns to dust and re-forms as a P1/P2 pair while the pill relabels.
- Payload thread: the Deus Ex cover carried through prompt, directory, mod card, map and terminal.
- Status stamp after every beat (IN LIBRARY, NEW MOD, PLAYABLE NOW, FULL CAMPAIGN).
- Strike-and-X on real settings to show friction removed.
- CTA shown fulfilled (comment typed, DM banner with the promised covers).

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, FX-DISINTEGRATE-REFORM, TXT-EXTRACT-SCALE, UI-PROMPT-TYPING, OBJ-DROP-IN-BLUR, DIA-PAYLOAD-THREAD, TXT-LIVE-COUNTER, OBJ-STAGGER-POP, FX-MAGNIFIER-LOUPE, CAM-ZOOM-DIVE, TXT-DOCK-HEADER, UI-REDRAWN-INTERFACE, TXT-SPEC-LABEL-FADE, TRN-PUSH-UP-BLUR, TRN-BLUR-DISSOLVE, FX-FOCUS-DIM, DIA-PATH-DRAW-COMET, UI-COMMENT-CTA-SHEET, UI-KEY-PREVIEW-POPUP, UI-DM-LINK-DELIVERY, UI-SHARE-SHEET-SEND, UI-FOLLOW-ENDCARD.
NEW: FX-EMBER-EDGE-DISSOLVE (hot edge sweeps an object into particles) · TXT-PILL-STRIKE-RELABEL (pill claim struck, scrambled, chip added, suffix appended) · TXT-STATUS-STAMP-TAG (tilted outlined verdict stamp per beat) · OBJ-TAPE-X-REPAIR (tape X over a crack, then the status flips to revived) · DIA-BLUEPRINT-DRAW (blueprint with BOM rows draws itself) · DIA-PLAYER-SLOT-ACTIVATE (split-screen P2 lights up when ready) · DIA-ROUTE-MAP-FASTFORWARD (pins hop the map while chapter labels tick) · UI-STRIKE-CROSS-OUT (red strike plus circled X on UI values) · FX-ICON-SWARM-COUNT (icon swarm feeds an easeOutQuad counter).

## Differences from house style
- Background is navy-black with a vignette, not pure #000.
- No narrator for the first 3 s, and the opening hero is static on frame 0 rather than flying in.
- No true hard cuts at all; push-up streaks and blur dissolves carry every change.
- The star counter uses easeOutQuad, not expo-out (the directory counter is expo).
- One light-mode UI card (router) sits on the dark ground without a theme flip.
- Stage transition streaks bleed into the caption band at 12.2 s.
