# Primary motion style DNA

The consolidated visual language of the 44 reference reels (all of @speedy_devv's reels). Read it first when making a video: it stands alone for decisions and points to the detail docs for full specs.

**Conventions.** 1080×1920, 30 fps (003–007, 009, 010 are 60 fps refs, converted). H = 1920 px, W = 1080 px, f = frames @30. **(measured)** = counted in the digests, **(est.)** = by eye, **[studio recommendation]** = not in the references. Tokens: `style.json`.

---

## 1. The style in one paragraph

A near-black, mostly empty stage (mean luma 25–50 in most dark reels, measured) holds one hero, and the object or the camera carries every scene change: 16 of 26 F1–F3 reels have no confirmed cut. A karaoke caption at 0.186 H shows one word at a time and wraps the argument word in a Figma-style selection box that doubles as the stage's colour legend. Objects arrive already moving, smeared along their path, and stop dead in 9–12 f with no overshoot; they rarely exit, they get promoted, docked or dived into. Every number that matters becomes a counting object whose curve carries meaning, every invisible force gets one declared colour (usually gold), every source and liberty gets a small grey note. Visuals lead the voice by 0–0.3 s, transitions hide in 0.3–0.6 s pauses, and the end hands back to frame 0. What separates it from generic motion graphics is what it leaves out: decoration, bounce, title cards, stock transitions, screen recordings and presenters.

---

## 2. Hard rules

1. **No narrator, presenter, character or avatar, ever.** The reference's red-shirt narrator (0.72–1.0 H) and the F6 skits (004, 005, 013) are excluded; from F6 only overlay mechanics are reusable (phrase-pop caption with white pill, chapter pill, step dashes, check chips). Props stay objects (touch rings, a tap prop, crowd dots): no face, body or voice.
2. **Animation-led only.** The voiceover is the only human presence. Real interfaces are redrawn as vector UI, never screen-recorded (UI-REDRAWN-INTERFACE, 34 reels). Footage appears only as proof clips inside cards (F4).
3. **The freed bottom zone is ours** (0.72–1.0 H), within the Instagram safe zone (§6.2).
4. **Label every value.** Reference-derived values keep their (measured)/(est.) tag and reel IDs; anything else is **[studio recommendation]**. Researched technique goes in `PROFESSIONAL_MOTION_TECHNIQUES.md` (Phase 4), not in these docs.

---

## 3. Formats

F6 is excluded. Values measured unless tagged.

| | F1 Dark-stage explainer | F2 Chapter-flip system | F3 Photoreal camera journey | F4 UI / product promo | F5 Music-only template demo |
|---|---|---|---|---|---|
| Reels | 001 002 003 012 014 016 021 029 031 036 038 040 041 | 019 024 025 026 042 043 044 | 006 032 033 034 035 037 | 007–010 015 017 018 028 030 039 | 011 020 022 023 027 |
| Choose when | One object or concept; "how X works", myth-bust, buying guide | A multi-step system with 5–7 stages; long-form | A physical mechanism inside a real object; biology, physics | Promoting a tool or workflow; proof, case study | A wordless demo, making-of, re-skinnable template |
| Length / median shot | 34–120 s / 4.35 s | 90–151 s / 4.74 s | 56–146 s / 3.53 s | 21–62 s / 1.81 s (showreel 1.15–1.65, continuity 1.77–3.68) | 17–35 s / 3.28 s |
| VO | 207 wpm | 210 wpm | 199 wpm | 203 wpm | none, 100–124 BPM |
| Ground | #111111 (#101010 equiv.) | #111111 ↔ #F9F9F9, 60 px grid | full-bleed lit set, luma 28–87 | #1B1B16 warm, or navy #0A1219 | #090909 terminal, #0F141A editor, #1B1B16 app |
| Primary animator | Objects (fly-in, promote, dock) + dives | Flat cards: swaps, docks, flips | The camera | UI state changes + card expand | UI state on a beat or slot grid |
| Default transition | Blur dissolve 4 f | Theme flip 4 f | Camera move | Card-to-fullscreen 3 f; hard cuts under overlay | Hard cut on beat / 130 f slot |
| Signature tokens | Keyword box, legend colours, docked header 0.30 H, mono spec string, footnotes | Chapter rail y 535–602, payload thread, mono readouts, one brand accent, inverted caption | Caption scrim, one accent for the invisible, x-ray, bookend | Prior-word grey #A3A3A3, pixel resolve, comment-keyword end card, loop to f0 | Diegetic type only, render/code split at 0.575 H, "Comment FOLDER" card |

F4's ref accent is Claude coral #CE6C52, the reference creator's product colour. Use the promoted product's own hue in its place **[studio recommendation]**.

---

## 4. The ten laws

**1. Continuity over cuts.** ~13 confirmed cuts in ~2,500 s of F1–F3; 015 runs 13 shots with none. *Rule:* keep the object, change its scale, role or surroundings (promote, extract, dock, re-host, dive). 0–3 cuts per F1–F3 reel, each tied to a pause, a number or a camera move; never between two beats about the same subject.

**2. One hero per beat.** Stated in 001, 002, 003, 006, 012, 014, 021, 029, 031, 036, 040, 041, 043; FX-FOCUS-DIM in 22 reels. *Rule:* when the voice names one part, siblings dim to 0.35 over 3 f (016: to luma 14). Pairs only for comparison; otherwise compare across time on the same set (003).

**3. The caption is the legend.** Keyword box in 36 reels (161 uses); in 012 and 029 it takes the colour of the entity it names. *Rule:* box 1 (max 2) words per phrase, the noun or number carrying the argument. Define the legend once as `Record<entity, hex>` and pass entity keys to caption, labels and diagram, never raw hex per scene.

**4. Visuals lead speech.** Stage events lead their word by 0–0.3 s (001, 016, 024, 026, 029, 040); 63% of 669 scene boundaries sit inside a pause (measured, script). *Rule:* entrances at `word.startF − 3`, reactions 0 to +9 f, caption −1 f; transitions land 0.1–0.45 s before the next sentence. Hits >0.3 s late read as late (038).

**5. Numbers get objects.** TXT-LIVE-COUNTER in 35 reels, DIA-BAR-COUNT in 12. *Rule:* start on the spoken number, land on the unit word. Curve = meaning: expo-out for a fact arriving (001, 016, 021, 035, 043), linear for a live process at true rate (001, 012, 024), S-curve for app meters (008, 010, 030), log across magnitudes (006). Caption says the rounded figure, stage shows the exact one (015, 028). Tabular figures; digits blur only while moving.

**6. One thing to follow.** Payload thread in 019, 025, 026, 031, 036, 038, 044; persistent set in 003, 006, 016 (one desk for 28 s), 029, 039. *Rule:* fix in the script the single payload (a push, a $20 payment, a deploy hash) or home set and put it in every scene.

**7. Colour is meaning, and it is declared.** One meaning per colour for the whole reel (012, 019, 029, 041). *Rule:* gold/amber = invisible energy, signal, the answer; red = waste, error, overflow; green = done, valid; blue = network, air, neutral; grey/frost = at rest, erased. Declare invisible-made-visible on screen: "Signal shown in gold, invisible to the eye" (040; 034, 037).

**8. Every claim disclosed or sourced.** Source footnotes in 26 reels, disclosure notes in 13+, primary-document highlights in 11. *Rule:* every data, benchmark, redrawn-UI or borrowed-image scene gets a 16–18 px #8E8E8E source line; every liberty gets the fixed vocabulary ("Illustrative", "Not to scale", "Magnified illustration", "Movement exaggerated", "<X> shown in <colour>, invisible to the eye"). Exception: the in-world card is the citation (019, 028, 042, 043).

**9. Arrive at speed, stop dead, leave faster.** 001: ≈150 px/f on f1–5, settled by f10; also 012, 016, 019, 033. *Rule:* start entrances 2 f before visible, hard ease-out, no overshoot, blur along the path only while moving. Exits ease in and are shorter (6 f vs 9–12). Overshoot only when imitating a real OS widget (002, 007, 010, 024).

**10. End where you began.** TRN-LOOP-BOOKEND in 13 reels (015, 017, 018, 025, 028, 029, 030, 032, 033, 036, 043 …); frame 0 already in motion (001, 016, 019, 024, 027). *Rule:* after the CTA, crossfade 6 f to the opening state, hold 22 f (017), counters at frame-0 values (028), caption off.

---

## 5. Token summary

| Token | Value | Basis | `style.json` key |
|---|---|---|---|
| Ground, dark | #111111 (#101010 equiv.; #000 only 001, 012) | measured | `colour.ground.dark` |
| Ground, light / grid | #F9F9F9; 60 px grid, #181818 lines on dark | measured | `colour.ground.light`, `colour.ground.grid` |
| Ground, promo | #1B1B16 | measured | `colour.ground.promo` |
| Caption geometry | Figtree 66 px, centre y 358 (0.186 H), line pitch 84, max 2 lines, max width 940 [studio] | measured / est. | `caption.centerY`, `fontSize`, `lineHeight`, `maxWidth` |
| Caption colours | dark: active #F8F8F8 700, prior #686868 400; light: #181818 / #888888; promo prior #A3A3A3 | measured | `caption.dark`, `light`, `promoOverFootage` |
| Word reveal | 1 f at blur 6 px, opacity 0.7, then sharp; no layout tween | measured (blur px est.) | `caption.reveal` |
| Phrase clear | 1 grey f + 1–2 blank f | measured | `caption.clear` |
| Keyword box | fill #081528, stroke #4375CD ~2 px, 2 handles (TL, BR), pad 6×3, 4 f build, starts +2 f | measured | `caption.box` |
| Legend box | per-entity pairs, e.g. purple #B888E8 / #281838, red #E84868 / #280808; new hues: stroke 60–70% L, fill 12–15% L | measured (012); rule est. | `caption.legendBox` |
| Type | Figtree (caption, stage), Inter (app UI), JetBrains Mono (spec, code), Source Serif 4 (citations) | est. | `fonts` |
| Labels | caps, tracking 0.12 em, 22–26 px, on 1 px leaders | measured (041) / est. | `stageType.label` |
| Footnote | 16–18 px, #8E8E8E, x 50 | measured | `stageType.footnote` |
| Zones | caption 0–499; rail 535–602; header 576–614; stage 538–1459; hero centre y 920–960 | measured | `composition.zones` |
| Shelf / IG safe | shelf y 1420–1530; text-safe x 50–940, y 200–1540 | [studio] | `composition.zones.shelf`, `instagramSafe` |
| Easing | enter `bezier(0.16,1,0.3,1)`; exit `in(cubic)`; move `bezier(0.65,0,0.35,1)`; dock `bezier(0.45,0,0.2,1)`; dive `bezier(0.5,0,0.2,1)` | timing measured, curves est. | `motion.easing` |
| Entrance spring | damping 27, stiffness 260, mass 0.7 (~9 f, no overshoot) | est. | `motion.springs.enterCritical` |
| Durations | fly-in 9–12; drop-in 3–6; pop 3 + 2 f stagger; promote 11; dock 15; dive 14–23; focus dim 3; sheen 6; stamp 4 + ring 5 | measured | `motion.durations` |
| Counters | fact expo-out 10–51 f (default 16) | measured | `motion.counters` |
| Transitions | blur dissolve 4; theme flip 4; push-up 4–5; card-to-fullscreen 3 | measured | `motion.transitions` |
| Sync | caption −1 f; stage lead −3 f; box +2 f; flip ends 2 f before chapter word | measured | `audio.caption`, `audio.stage`, `motion.sync` |
| Loop | crossfade 6 f, hold 22 f | measured (017) | `motion.loop` |
| VO | 202 wpm (184–226), ~20 pauses/min, median pause 0.36 s | measured | `audio.vo` |

---

## 6. Systems in summary

### 6.1 Typography and colour

One geometric sans (Figtree as free match) carries caption, labels, numerals and CTA. Mono marks machine-true strings: specs, hashes, readouts, code (everywhere in F2). Serif appears only for citations, quotes and credit bylines, so it signals "primary source" (021, 034). Labels are tracked caps on hairline leaders: line draws 2–5 f, label blurs in over 2 f, and labels retitle in place (033 AIR → DENT). Big numerals are bold white with a small grey unit; overflow is red #DF3644 (002). Inline emoji: one per phrase, before a concrete noun, never dimmed (17 reels). Colour follows law 7; F2 inverts the caption palette per chapter theme, F4 per light clip.

Detail: `typography-system.md`

### 6.2 Composition

Every reference was framed around a narrator at 0.72–1.0 H, so defaults come from narrator-free stretches: stage 0.28–0.76 H, hero optical centre 0.48–0.50 H. Layouts copied from narrator-present shots sit ~180 px too high. **[studio recommendation]** Utility shelf y 1420–1530 for footnotes, disclosures, legend rows, readouts and the low caption slot; 0.80–1.0 H is image only (floor, desk, vignette); text-safe x 50–940, y 200–1540 (IG overlays never measured). Never leave 0.60–1.0 H flat black for more than a beat (028). Layers: ground → stage → anchored labels → focus dim → screen-space overlays (survive cuts) → scrim → caption → shelf. Gutter 50 px.

Detail: `composition-rules.md`

### 6.3 Motion and easing

Entrances ease out from mid-flight (9–12 f); exits ease in, shorter; slot-to-slot moves ease in-out (7–22 f). Dives accelerate (velocity peak at 0.73 of the move, 001), pull-outs decelerate, flashes attack in 1 f and decay exponentially, linear is for signals, scans and dissolve opacity. Blur follows the motion axis, strength ∝ speed (`min(24, v/6)` px, est.), off when settled. Stagger 1 f for >10 items, 2 f for a handful, 3–4 f from a container, one per word when narrated. Median motion burst 0.38 s (measured). Keep a 0.5–2%/s drift on holds [studio, from 029/037].

Detail: `motion-principles.md`

### 6.4 Transitions

Preference: (1) none, move the carried object; (2) camera move in the same world; (3) soft 2–6 f swap; (4) a signature device for one beat; (5) hard cut, only for montage, beat grids, impact or the end card.

| Story moment | Use | f @30 |
|---|---|---|
| Voice names one item already on screen | TRN-HERO-PROMOTE | 11 |
| Next beat is inside the current object | CAM-ZOOM-DIVE / OBJ-COMPONENT-LIFT-OUT | 14–23 / 6–10 |
| Back to the whole | Pull-out | 7–12 |
| Scale across magnitudes | CAM-POWERS-OF-TEN-DIVE | ~37 |
| "Thousands of these" | CAM-PULLBACK-MULTIPLY | 10–45 |
| New idea, nothing shared | TRN-BLUR-DISSOLVE | 4 |
| Next list item, world ↔ section | TRN-PUSH-UP-BLUR | 4–5 |
| F2 chapter boundary | TRN-THEME-FLIP-CHAPTER | 4 |
| A becomes B | Morph (3–33) or TRN-PARTICLE-REFORM (20–40, once per reel) | — |
| Tool UI → its output | TRN-CARD-TO-FULLSCREEN | 3 |
| Button press opens a scene | TRN-IRIS-FROM-BUTTON | 3–5 |
| A claim breaks | Shatter / molten crack | 18–30 |
| Proof montage | TRN-SHOWREEL-HARDCUT under a persistent overlay | 0 |
| Into the CTA | CAM-PULLOUT-INTO-UI | 4–8 |

Detail: `transition-system.md`

### 6.5 Audio sync

Script at 3.4 words/s (60 s ≈ 200 words), a full stop before every scene change, 0.4–1.0 s pauses written in where a silent build or punchline needs room. Whisper-align, then hand-correct names (002, 019, 032). Caption −1 f, previous word greys 1 f before, box +2 f. Pause ≥0.25 s: transition candidate; 0.4–0.8 s: a build; ≥0.9 s: blank caption, picture plays alone (007, 009, 010). Montage cuts land on phrase-first words, caption 1 f ahead. F5 snaps to the beat (011: 124 BPM, clips of 2 beats) or a 130 f slot (020, 027).

Detail: `audio-synchronization.md`

### 6.6 2D and 3D

2D is the backbone: redrawn UI animated by state changes, not chrome; diagrams drawn literally or as a physical metaphor grown from the real part; counters, leaders, legends, grids, timelines, mono builds, stamps, end cards. 3D has two looks, one per reel: **clean renders on dark** (F1, F2, F4; fly-ins, promotes, flips) and **photoreal sets** (F3; camera-led, one persistent world, x-ray and section cuts instead of cuts). Pipeline [studio recommendation]: Tier A in-engine (CSS 3D, wrapper cameras, two-layer cutaways, seeded particles, simple `@remotion/three`) for F1/F2/F4; Tier C external renders with label-anchor JSON and separate accent passes for F3.

Detail: `2d-animation-guide.md`, `3d-animation-guide.md`

---

## 7. Story structure

| Segment | Content | Timing (measured, 36 VO reels) |
|---|---|---|
| Hook | One claim, paradox or question; frame 0 already moving | ends 1.3–7.9 s, median 4.2 s |
| Myth / turn | "It isn't really X, it's Y." The myth can be staged, then undone on the negation word (042 "Nope", 4 f) | negation 3.4–10.4 s, median 7.9 s; by 10 s |
| Mechanism | One visual event per spoken step; one metaphor set held 18–28 s (F1) or 5–7 chapters of 6–26 s (F2) | bulk |
| Payoff / recap | Restates the turn, usually on the opening set | starts 3.7–11.8 s before CTA, median ~6 s |
| CTA | Follow + share 3.3–5.2 s; "Follow for more" 1.2–1.7 s; comment-keyword card 1.9–2.7 s | last 1.2–7.5 s, median 3.5 s |

F2 opens with 0–8 s of scale stats and 8–13 s introducing the payload. Pacing: hook fast (025: <2 s shots), mechanism holds (025: 7–12 s; 041: 12.7 s), F4 accelerates into the CTA (009). Cold opens: live race (001, 012), payoff under a silent headline with the caption at 0.74 H (032), one-take preview (040). Loop endings: crossfade to the exact opening state (017, 018, 028), same hero and angle (029, 033, 036), opening morph reversed (043), prop reset (030).

---

## 8. Recurring motifs and first-reach patterns

**Motifs.** Gold hidden system (002, 014, 015, 035, 038, 040). Spec string decoded, coloured, docked as header (001). Physical metaphor grown from the real part: board → city (012), RAM → desk (016). Cross-section home set (003, 022, 041–043). Exploded layers, seen vs happening (002, 014, 040). Race with paired counters (001, 006, 012). ×N stamp verdict (001, 012). Sole-survivor glow (040). Pull-out into an Instagram player (003, 040, 041). One → wall of copies (011, 015, 044). Powers-of-ten (021, 035, 043). Elapsed-time prop (030, 043).

**Top 20 patterns** (IDs from `style-index.json`; core tier unless noted):

| # | ID | Reels | Reach for it when |
|---|---|---|---|
| 1 | CAP-WORD-BLUR-IN | 34 | Any VO reel |
| 2 | CAP-KEYWORD-SELECT-BOX | 36 | The phrase's argument word |
| 3 | CAP-PHRASE-CLEAR | 22 | Every phrase boundary |
| 4 | TXT-LIVE-COUNTER | 35 | Any spoken number |
| 5 | TXT-LEADER-CALLOUT | 29 | Naming a part |
| 6 | TXT-SOURCE-FOOTNOTE | 26 | Data, UI or borrowed image on screen |
| 7 | TXT-DISCLOSURE-NOTE | 13 | Any artistic liberty |
| 8 | UI-REDRAWN-INTERFACE | 34 | Anything that lives in a real app |
| 9 | CAM-ZOOM-DIVE | 33 | Whole → part, instead of a cut |
| 10 | OBJ-FLYIN-BLUR | 18 | Any new object |
| 11 | FX-FOCUS-DIM | 22 | Voice names one of several |
| 12 | TRN-HERO-PROMOTE | 13 | Next subject is already visible |
| 13 | TRN-BLUR-DISSOLVE | 24 | Nothing shared between scenes |
| 14 | TRN-PUSH-UP-BLUR | 13 | Stacked places, next list item |
| 15 | OBJ-STAGGER-POP | 15 | Sets, grids, quantity |
| 16 | OBJ-OVERLAY-RESLOT | 8 | Anything referred to again |
| 17 | DIA-BAR-COUNT | 12 | Spoken comparison or growth |
| 18 | FX-SHEEN-SWEEP | 15 | First reveal of a hero |
| 19 | FX-XRAY-CUTAWAY | 12 | What matters is hidden inside |
| 20 | TRN-LOOP-BOOKEND | 13 | Every reel's ending |

Per-format add-ons: **F2** TRN-THEME-FLIP-CHAPTER, UI-CHAPTER-RAIL-STAT, FX-GRID-PAPER-BG, CAP-LIGHT-BG-INVERT, DIA-PAYLOAD-THREAD. **F3** CAM-CRANE-TILT, CAM-TRUCK-PAN, CAM-ORBIT-REVEAL, CAP-SCRIM-BAND (common). **F4** UI-PROMPT-TYPING, FX-PIXEL-RESOLVE, TRN-CARD-TO-FULLSCREEN, TRN-SHOWREEL-HARDCUT, TXT-CTA-KEYWORD-ENDCARD. **F5** AUD-BEAT-GRID-SYNC, UI-CODE-RENDER-SPLIT (common). **CTA** UI-FOLLOW-ENDCARD, UI-SHARE-SHEET-SEND, CAM-PULLOUT-INTO-UI.

---

## 9. What makes it feel premium, and what it never does

**Premium comes from:** restraint (dark empty grounds, one hero, colour only with meaning); frame-level timing (1 f word blur, 4 f box, 1 f pre-dim, 2–3 f clears; text events stay 1 f at 60 fps); continuity, so the eye never re-finds the subject; one legend shared by caption, labels, rail and beams; the honesty layer (footnotes, disclosures, "Redrawn from…", serif citations, exact figures on stage); physics (blur only in motion, tabular digits sharp at rest, exits faster than entrances); hand-corrected captions.

**Anti-patterns** (absent from the refs, or flagged as weaknesses in the digests): overshoot on stage objects, data, labels or captions; fade-in-place as the main entrance (F6 only); static frame-0 openings (rare: 031, 032); screen recordings; cutting between beats about one subject; a different transition per scene for variety; payoffs lagging 0.15–0.7 s (038); bottom 40% flat black (028); overlay collisions (032 timer over a label); labels lost in the bottom zone (042); grey prior words over bright footage without a scrim (006); blur left on settled layers; more than one emoji per phrase, or emoji on abstract words; unsourced numbers; decorative colour; any presenter or avatar.

---

## 10. Known conflicts and open questions

| Issue | Data | Working resolution |
|---|---|---|
| Counter easing in one template | 020 written as expo-out over 14 f; 027 measured easeOutQuart over 20 f | Keep both as variants (`motion.counters`); re-check 020 |
| Two-line caption | 009/017 pitch 81–84 px, line 1 fixed and line 2 added below (017, 025); 042 reads ~57 px | 84 px, anchored on line 1's baseline |
| Dark ground | #000 (001, 012), #101010 (002, 021, 042, 043), #111111 (036, 040, 041) | #111111 default; treat #101010 as the same |
| Caption active / prior | `style.json` #F8F8F8 / #686868; CAP-WORD-BLUR-IN spec says #FFFFFF / #6E6E6E | `style.json` |
| Word blur start | 6 px (typography, 001) vs 8 px (audio guide, est.) | 6 px |
| Caption onset | 0–2 f after the word (001, 009, 037) vs −1 f in the sync recipe; several reels lag 0.1–0.3 s | −1 f; flag outside −4..+3 f |
| Entrance curve | bezier(0.16,1,0.3,1) or spring {27, 260, 0.7}; 001 measures closer to a near-linear run with a late stop | Either; start off-frame |
| Card-to-fullscreen | ease-in 4 f@60 (007), 2 f@30 (008), ease-in-out 6 f@60 (010) | 3 f ease-in-out |
| Stage band and footnote slot | composition: stage 0.28–0.76 H, shelf ≤ y 1530; 2D guide: band to 0.78 H, footnote at y 1544 | Follow `composition-rules.md`; nothing timed below y 1540 |
| Instagram safe zone | Not measured; refs place text at 0.80–0.86 H (030, 033, 041, 007–010) | Working values; verify in Phase 4 |
| SFX and music bed | Never listened to; 77% of 2,886 transients sit within 0.1 s of a word | None reference-derived; if added [studio], on visual event frames |
| Numbers in captions | Spelled (007–010, 033, 039) vs digits (015, 028, 032, 040) | Digits when boxed or paying off a counter [studio] |
| Cut counts | Shotlogs label 12 cuts in 034 and 6 in 003; digests confirm ~2 and 1 | Trust the digests |
| Push-up length | 4–5 f (002, 003, 031, 040, 044) vs 0.25–0.5 s (006) | 5 f; 006 is the outlier |
| 60 fps micro-durations | Some halve in real time (003 box 67 vs 133 ms) | Store frames @30; 1 f text events stay 1 f |
| Footnote tags | `usage.json` tags 043 with TXT-SOURCE-FOOTNOTE; its digest says none | Digest wins |
| Tap prop | UI-TAP-DEMO uses a rendered fingertip (10 reels) | Disembodied prop only; prefer UI-TOUCH-RING. Studio to confirm |

---

## 11. How to use this knowledge base

**Files.**
- `style.json`: tokens the engine imports. Every value has `basis` and `source_videos`.
- `style-index.json`: search index over 234 canonical patterns (`by_keyword`, `by_format`, `by_tier`, `by_family`, `alias_to_id`).
- `patterns/*.json`: full pattern specs (sequence, timing, reproduction, params).
- `reusable-patterns.md`: the same specs as readable prose.
- The seven topic guides in §6.
- `_build/`: inputs and intermediate files. Don't build from these.

**Retrieval recipe.**
1. **Pick the format** (§3); its column sets the defaults.
2. **Beat sheet.** Tag each beat with its story moment (§7) and driving word (verb, noun, number, chapter word).
3. **Find patterns.** For each beat, look up `style-index.json` `by_keyword` (e.g. "dive", "race", "layers", "number", "hidden") and intersect with `by_format[<F>]`. Prefer core over common over signature. Resolve old IDs through `alias_to_id`.
4. **Read the spec.** Open the pattern's `file` in `patterns/` and read `animation_sequence`, `measurements`, `variants`, `reproduction` and `parameters`.
5. **Fill in tokens** from `style.json`, never from memory. If a spec disagrees with `style.json`, use `style.json` and check §10.
6. **Transitions.** Choose each one with §6.4. Schedule every event against word frames (`audio-synchronization.md` §10).
7. **Check the ten laws**: one hero, legend consistent, every claim sourced, nothing timed outside the safe zone, the end matches frame 0.

Phase 4 adds `PROFESSIONAL_MOTION_TECHNIQUES.md` (independently researched technique, kept separate).
