# video_019 — Let's design GitHub: one push through the whole system
Source: https://www.instagram.com/reel/DfhOfFkMDPM/ · 125.94s · 30 fps
Sampling: 7 contact sheets at 1 fps + 12 frame_strip close-ups at 30 fps (480 frames, 16 s frame by frame) + measure_frame on 12 frames. Internals of shots 3–5, 8, 12–19 and 22 come from the sheets only (est.).

## Summary
A system-design explainer. It opens on a 3D GitHub logo that explodes into a labelled layer stack, gives three drum-rolled scale stats, then follows **one push** (ines-okafor, commit a3f9c1e) through four chapters: front door, storage (Spokes), app (Kafka) and Actions. A recap accordion follows, then a fifth "agents" chapter on why GitHub keeps going down, which calls back to the storage lock, and a phone CTA. It works because one concrete payload threads every scene, a persistent chapter rail tells you where you are, and each chapter flips the whole palette between light and dark.

## A. Typography
- **Caption:** house face and position, centred at **y ≈ 0.18–0.19 H** (measured, dark frames 600/1890/3120). On dark: active Bold #F8F8F8, prior Regular ~#686868 (measured). On light: active near-black Bold, prior grey ~#888888, pale-blue keyword box with blue handles (CAP-LIGHT-BG-INVERT; measured colours #D8E8F8 fill, #5878A8 stroke region).
- **Stage type:** almost all mono (JetBrains-Mono-like): hashes, branch names, counters and labels. Hero numerals are big mono: "52" cap height **136 px** (measured), about 13% W. Redrawn GitHub UI text is small sans (~14–18 px, est.).
- **Rail labels:** tiny stacked uppercase mono (FRONT / DOOR) ~10–12 px, with a right-aligned two-line stat (bold value + grey caption) (est.).

## B. Text animation
- Word blur-in still lasts **1 frame** ("million" f128; measured). Phrase clear is 1 fade frame plus 1–2 blank frames (f154–156; measured). The keyword box builds over 4 frames ("door." f419–422; measured).
- Captions **lag** the transcript by about 0.1–0.2 s ("front" 13.70 vs 13.52, "year" 94.53 vs 94.32, "breakdowns" 121.97 vs 121.80; measured against whisper ±0.1).
- Counters are **per-digit drum rolls** with vertical blur. Digits land left to right ("1,000,000,000" f66–76, 0.33 s; measured). "2026" rolls straight into "52".
- Sub-labels type on at about 1 char/frame with no cursor ("pushes, past 12 months", f3112–3132; measured).

## C. Motion design
- Opening: the puck rotates in already at speed (f0–3), a perspective shockwave ring runs f2–11, the stack explodes f15–19, and the labels stagger in 2 frames apart f19–29 (measured).
- Entrances are fast ease-out with directional blur: HDD slides in from the right in 3 frames, rack rises in 4 (measured). No overshoot seen.
- **Quorum vote:** checks land on 5 replica rows in random order, and "k of 5" rolls 1→2→3 at f1283/1291/1297. At majority the ref hash rolls over and the rows update with a 1-frame stagger (measured).
- **Network:** orthogonal hairlines with green packets streaming at constant speed. The commit is a white ring routed around the rack into a unit, flashing on arrival (f555–565; measured).
- **Lock split:** one padlock clones into three lanes in 4 frames as the branch queue reflows from a row into lanes (f3536–3540; measured).
- No 3D camera moves after the intro. Depth comes from flat cards, dimming and scale.

## D. Composition
- Narrator is absent for 0–3.1 s. The intro stack spans 0.22–0.62 H. After that the stage content stays in 0.30–0.62 H.
- Fixed vertical order: caption (0.18 H), then the **chapter rail at 0.28–0.31 H** (measured y 536–602), then one hero card or diagram centred at 0.33–0.6 H.
- Backgrounds are **not black**: light #F8F8F8 or dark #111111, both with a faint ~60 px grid (measured). Mean luma is 114.
- One focal card at a time. Context is dimmed behind (rack under the access card, sites under the locks).

## E. Transitions & editing
- events.json: 32 hard changes (mean 3.82 s, median 2.0 s). Scene-level: 25 shots, mean 5.04 s, median 4.74 s.
- Most "hard changes" are in-place card swaps on each spoken noun, not cuts. No true picture cut was confirmed in the sampled windows.
- **Chapter flips** (12.93, 30.9, 94.0, 121.2; measured): the next palette arrives as a rectangle that grows from the focused card to full frame in **3 frames**, carrying the card. The first flip (2.13) is a 4-frame grey cross-fade instead. The flips land on or just before the chapter word ("First," 13.0; "But" 94.06).
- Other moves: morph into a new card, split into two cards, dock into a slot, the recap rows dropping in tilted (f2614–2619), and the pull-out into a phone.

## F. Audio sync
- 212.5 words/min. Each chapter is cued by "First / Next / Then / Then / So / But", preceded by a 0.3–0.7 s pause ("rules." 30.46 then flip at 30.9).
- Card swaps follow nouns. The quorum lands ~0.4 s after "agree". The lock splits ~0.25 s after "lock".
- SFX candidates (strong transients ≥0.1 s from words): 3.61 (counter), 67.11 (after a flip), 95.89 (incident bars), 122.07 (phone slide). Everything else is unverifiable.

## G. Visual language
Redrawn GitHub product UI (repo list, PR, Actions runs, webhook deliveries, branch rules) plus clean server-hardware renders, all speaking one data world: the same repo, branch, hash and avatar everywhere. Green means done or healthy, orange means in progress, and red is reserved for the incidents chapter, where the rail dots turn red too. It feels premium because it's consistent: one payload, one rail, two palettes and mono numerals.

## Strongest techniques
- One payload threaded through every subsystem (DIA-PAYLOAD-THREAD).
- Persistent chapter rail with a live stat that turns red when the story turns.
- Palette flip per chapter with a 3-frame expanding rect.
- Recap accordion built from miniatures of earlier scenes.
- Callback structure: the storage lock returns in the agents chapter and is fixed by splitting it.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, CAP-LIGHT-BG-INVERT, DIA-EXPLODED-LAYERS, TXT-LEADER-CALLOUT, OBJ-STAGGER-POP, OBJ-DIGIT-DRUM-ROLL, TXT-LIVE-COUNTER, UI-REDRAWN-INTERFACE, DIA-HIT-SIGNAL-TRAVEL, OBJ-FLYIN-BLUR, OBJ-ABSORB-INTO, FX-FOCUS-DIM, UI-CHECKLIST-CHIP, UI-AGENT-TODO-ADVANCE, UI-PROMPT-TYPING, CAM-ZOOM-DIVE, DIA-BAR-COUNT, TXT-TYPEWRITER-CURSOR, CAM-PULLOUT-INTO-UI, UI-FOLLOW-ENDCARD, UI-SHARE-SHEET-SEND, UI-TAP-DEMO.
NEW: TRN-THEME-FLIP-RECT (palette flip via 3-frame expanding rect) · UI-CHAPTER-RAIL-STAT (persistent chapter rail + running stat) · DIA-PAYLOAD-THREAD (one commit carried through every subsystem) · DIA-NETWORK-PACKET-WIRES (wires with streaming packets + routed token) · DIA-QUORUM-TALLY (k-of-N replica vote, then ref update) · DIA-RECAP-ACCORDION (chapter rows expand with scene miniatures) · DIA-UNIT-BLOCK-BARS (red unit-block histogram, year rolls into total) · DIA-COMPARE-EQUATION-TILES (stat tile > 2024 + 2025) · DIA-LATENCY-ARC (two sites, ms arc, votes travel it; est.) · OBJ-LOCK-SPLIT (one lock clones into per-lane locks).

## Differences from house style
- Background is **#F8F8F8 or #111111 with a 60 px grid**, alternating per chapter, not pure black (mean luma 114 vs 20–40).
- The narrator is absent only for 0–3.1 s.
- Captions lag speech by ~0.1–0.2 s rather than landing within 1–2 frames (whisper tolerance applies).
- The stage is flat UI and hardware cards with mono type. There are almost no 3D renders after the intro and no visual metaphors: the "metaphor" is the real system drawn literally.
- No source footnotes, although the reel is full of stats.
- A persistent navigation rail is a new layout layer between caption and stage.
- Transcript errors: "Babbledee" is **babeld** and "GitAuth" is **gitauth** on screen.
