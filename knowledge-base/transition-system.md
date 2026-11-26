# Transition system

Every way the reference reels get from one shot to the next, with frame counts, when each one is used, the editing rhythm per format, and the loop-to-frame-0 ending. Motion inside shots (easing, entrances, blur, continuity verbs) is in `motion-principles.md`.

**Sources.** 44 digests, shotlogs (`analysis/shotlog/video_NNN_shots.json`), `stats.json`, `formats.json` and the TRN and CAM pattern families. F6 (004, 005, 013) is excluded and cited only for its overlay layer ("F6"). Machine values are in `knowledge-base/_build/tokens_motion.json` → `transitions`, `editing`.

**Conventions.** Frames @30 unless written "@60" (60 fps reels: 003, 004, 005, 006, 007, 009, 010). (measured) / (est.) follow the digests. "Uses / reels" counts come from `usage.json` via the family tables. **[studio recommendation]** marks anything not derived from the references.

---

## 1. Defaults

**Preference order** (from what the reels actually do):

1. **No transition.** Move the carried object: promote, extract, dock or re-host. In F1–F3, 16 of 26 reels have zero confirmed true cuts (see `motion-principles.md` §6).
2. **Camera move** through the same world: dive, pull-out, truck, crane, whip.
3. **Soft swap, 2–6 frames:** blur dissolve (F1 default), theme flip (F2 chapter default), push-up streak.
4. **Signature device** for a specific story beat: card-to-fullscreen, iris, shatter, cube turn, morph, particle reform.
5. **Hard cut:** montage under persistent overlays, beat and slot grids, impact moments, the cut into an end card.

**Placement.** A transition sits inside a 0.3–0.6 s VO pause and completes 0.1–0.45 s before the next sentence's first word (019, 024, 025, 026, 030, 042, 043, 044). In montages, the caption's first word appears 1–2 frames before the picture cut (009, 010).

**Length.** Most swaps are 2–6 frames, which reads as a cut but stays soft. Camera transitions are 0.2–0.8 s. Anything longer than ~0.5 s overlaps speech, so the narration must be describing that movement.

---

## 2. Vocabulary with frame counts

| Transition | Frames @30 | @60 (measured) | Easing | Uses / reels | Sources | Basis |
|---|---|---|---|---|---|---|
| **Hard cut** | 0 (1-frame change, no blend) | 0 | — | rare outside F4/F5 montage | §3 | measured |
| **Blur dissolve** | 2–4 (default 4); 8–12 for photo→photo or slow scene changes | 12 (003) | linear opacity; outgoing scale 1→1.12, blur 0→20 px; incoming blur 12→0 | 32 / 20 | 001, 002, 003, 012, 014 (12 f), 015, 016, 018, 021, 024, 025, 029 (8 f), 031 (2–3 f), 034, 035 (8–10 f), 039, 041, 043 | measured |
| **Blur dissolve, front-landing variant** | 4–6 | — | incoming lands in front at ~0.9x→1; outgoing scales up and smears | — | 041 (58.63, 66.47, 72.47) | measured |
| **Plain cross-dissolve** | 2–8; 20 for one slow mood change | — | linear opacity, no blur or scale | ~20 / 7 | 022 (3–4 f, dark↔white looks on a downbeat), 023 (2 f), 038 (3–8 f), 037 (~6 f), 017 (2, 3, 5 f), 018 (3 f), 012 (4 f under persistent numerals), 034 (20 f, overlay held) | measured |
| **Hero promote** | 11–14 | 20 (004, F6) | `bezier(0.65,0,0.35,1)`; background linear fade to black | 18 / 13 | 001, 012, 014, 015, 016, 024, 025, 026, 038, 041, 044 | measured |
| **Zoom-dive** | 14–23 | — | accelerating; ease-out on the final isolate | 91 / 33 (CAM-ZOOM-DIVE) | 001 (23 f), 011 (23 f), 014 (19 f), 042 glyph (14 f), 033 (15–17 f with defocus), 006 (~0.6 s) | measured |
| **Snap push / porthole dive** | 3–6 | — | ease-in | — | 023 (4 f), 030 phone dive (6 f), 035 porthole (4 f), 037 (3 f), 018 (4 f) | measured |
| **Zoom-through + dissolve** | 10 + 4 | — | ease-in, then linear | — | 039 (into a reel's screen, landing on its timeline) | measured |
| **Pull-out** | 7–12 | 8 (003) | ease-out | — | 030 (7 f), 037 (9–12 f), 033 (0.37–0.7 s) | measured |
| **Pull-out into UI** (CTA hand-off) | 4–8; round trip ~31 | 8 (003) | ease-out with motion blur | 15 / 10 | 003, 015, 017 (8 f), 018 (out 5 f, hold, dive back 4 f), 019, 028, 030, 039, 040, 041 | measured |
| **Pull-back multiply** (1 → wall of copies) | 10–45 | — | ease-in-out; log-scale | 12 / 8 | 011 (45 f), 015 (10 f), 021, 026, 035, 039, 043, 044 | measured |
| **Snap-zoom steps** | 1-frame jumps of ×1.4–1.6 every ~4 f | — | stepped | 3 / 2 | 012, 040 | measured |
| **Powers-of-ten dive** | ~37 total; level swap every 4–6 | — | accelerating | 5 / 3 | 021, 035, 043 | measured |
| **Theme flip** (chapter) | 3–6 (default 4) | — | linear luma ramp through grey | 31 / 4 + ~20 / 7 under TRN-CROSS-DISSOLVE | 024 (4 f), 026 (4 f), 025 (3, 5, 6 f), 042 (3–5 f), 043 (4–6 f), 044 (4–5 f), 019 (3 f rect) | measured |
| **Push-up streak** (vertical push) | 4–5 (fast); up to 15 | 8–10 (003); 15–30 (006) | ease-in-out; vertical blur | 26 / 13 | 002 (5 f), 003, 006, 016, 026, 028, 031 (4 f), 036 (16 f, tilting), 039, 040 (5 f, carries the caption), 041, 042, 044 | measured |
| **Horizontal push** | 2–4 fast; 14 blurred | — | ease-in-out | — | 036 (2–4 f lateral; 14 f blurred) | measured |
| **Whip-tilt / whip-pan** | 3–7 | — | ease-in-out, heavy axis blur | 6 / 4 (CAM-WHIP-TILT-BLUR) + whip pans | 028 (6 f), 037 (4–7 f, always vertical), 014 (3 f pan), 034 (3–4 f), 043 (2–3 f), 038 (opens the CTA), 039 (to the end card) | measured |
| **Whip insert and return** | out 2 smear + 2 empty + 4 fly-in; back 2 smear + 1-frame cut | — | ease-in out, ease-out landing | 1 | 033 (toothpaste insert, one sentence) | measured |
| **Truck pan** (same set, A→B) | 10–24 | — | ease-out | 16 / 14 | 003 (0.35 s), 012, 033 (0.8 s), 036, 038 | measured |
| **Crane / tilt** (same set) | 15–36 | — | ease-in-out | 19 / 12 | 006 (0.5–1.2 s), 033, 037, 041, 042 | measured |
| **Orbit reveal** | 5–26 | 13 (003) | ease-out / ease-in-out | 16 / 9 | 002 (5 f), 003 (0.22 s), 021 (26 f), 014 | measured |
| **Card-to-fullscreen** | 2–6 | 4 (007, 009), 6 (010) | accelerating (007, 008) or ease-in-out (010); no overshoot | 17 / 12 | 007, 008 (2 f), 009, 010, 013 (F6), 015, 028 (5 f), 035, 036, 038 | measured |
| **Card expand, partial** (keeps app chrome) | 5–6, to 76–79% W | — | ease-out (est.) | — | 020, 027 | measured |
| **Iris from button** | 3–5 | — | ease-in (accelerating radius); 1 px coral rim | 4 / 2 | 017 (3 f), 018 (5 f) | measured |
| **Glass shatter** | crack 1 f on the word, hold ~16, shards separate 6, fly 5 (~30 total) | — | ease-in on shard flight | 2 / 2 | 017, 018 | measured |
| **Shatter-isolate** | hairlines 4 + fall 14 | — | ease-in | — | 012 (on "broke") | measured |
| **Molten / heat crack** | wash 1 + cracks 4–6 + shards ~7 + slow drift ~30 | — | ease-out drift | — | 022, 042, 018 | measured |
| **Cube turn** | 9–10 | — | `inOut(cubic)`; perspective 1600 px | 9 / 2 | 030 (8 uses), 042 (est.) | measured |
| **Morph** (object → object, font, metaphor) | 3–33 | — | ease-in-out | many | 001 sans→mono (3 f), 014 sheen-masked morph (11 f), 016 stick→desk (33 f), 021 bubble→card (4 f), 039 fold to folder (3 + 6 + 4 f), 040 object↔map pin (4 f), 029 table↔scatter (1 row per frame) | measured |
| **Particle reform** | 20–40 | — | ease-in burst, ease-out converge | 3 / 3 | 024 (20 f), 028 (1.3 s, round trip), 043 | measured |
| **CRT collapse to dot** | 8 | — | ease-in collapse, ease-out growth | 1 | 028 | measured |
| **Myth undo** | 4 | — | near-linear | 1 | 042 (on "Nope") | measured |
| **Deck slide-recede** | 7 per item | — | ease-out | 1 | 026 (five threats, ~1 s each) | measured |
| **Shared-object match** | mask event 2–4 | — | n/a | 5 / 3 | 006 (tile = lock; fridge glow = chip), 033 (3 f), 042 | measured |
| **Section-cut reveal** | 11 | — | ease-in-out | 1 | 033 | measured |
| **Slit panel expand** | ~16 | — | ease-out | 1 | 042 | measured |
| **Swarm wipe** | ~14 (old scene gone in 3) | — | ease-out | 1 | 029 | measured |
| **Flash / bloom wash** | 1–3 attack, 5–12 decay; whiteout = 7 f flat hold | 12 (004, F6) | ease-out decay | 5 / 5 | 017, 018 (warm bloom, 3 f), 035 (whiteout on "700"), 043 (1 f flash), 004 (F6) | measured |
| **Folder push-through** | flap 4 + push 19 | — | flap ease-out, exit ease-in | 1 | 015 | measured |
| **Reflection zoom-through** | ~12, then cut | — | ease-in | 1 | 028 | measured |
| **Orthographic insert** | 1-frame cut in, ~38 f hold, 1-frame cut out | 1 each | — | 1 | 006 | measured |
| **Rail unfold to recap** | ~18 | — | ease-in-out (est.) | 1 | 044 | est. |
| **Opener replay** | ~15 | — | ease-out | 2 / 2 | 016, 040 | measured |
| **Loop bookend** | crossfade 5–6, then hold the opening state | — | linear | 14 / 11 | §7 | measured |

### Implementation

```tsx
import {TransitionSeries, linearTiming} from '@remotion/transitions';

// Blur dissolve (001 spec): 4 f
const blurDissolve = (p: number) => ({
  out: {opacity: 1 - p, transform: `scale(${1 + 0.12 * p})`, filter: `blur(${20 * p}px)`},
  in:  {opacity: p, filter: `blur(${12 * (1 - p)}px)`},
});

// Theme flip (024/026): 4 f linear ground ramp, caption palette swaps at the last frame
const ground = interpolateColors(f, [0, 4], ['#111111', '#F9F9F9']);   // dark→light
// measured ramp: #111 → #333/#3A3A3A → #808080/#8A8A8A → #CFCFCF/#D0D0D0 → #F9F9F9

// Push-up streak (002/003/031): 5 f, both layers move, vertical blur ∝ velocity
const p = interpolate(f, [0, 5], [0, 1], {easing: Easing.inOut(Easing.cubic), extrapolateRight: 'clamp'});
// outgoing translateY(-H*p), incoming translateY(H*(1-p)); filter url(#vblur) with n = min(24, v/6)

// Card-to-fullscreen (010 spec): 3 f @30 (6 f @60), rect from card to frame, radius → 0
const q = interpolate(f, [0, 3], [0, 1], {easing: Easing.inOut(Easing.cubic), extrapolateRight: 'clamp'});
// keep the <OffthreadVideo> mounted so playback time is continuous

// Iris (017 spec): 3 f
const r = interpolate(f, [0, 3], [0, Math.hypot(1080, 1920)], {easing: Easing.in(Easing.quad)});
// clipPath: circle(r at btnX btnY); SVG circle stroke 1px #D36856 at the same r

// Cube turn (030 spec): 9–10 f
// container perspective 1600px; faces rotateY(0) and rotateY(90deg) translateZ(w/2)
// rotateY 0 → -90 with Easing.inOut(Easing.cubic); swap the footnote with a 2 f crossfade at the midpoint
```

Use `TransitionSeries` with a custom presentation for dissolves, flips and pushes, so both scenes render during the overlap. For promote, dock, card-to-fullscreen and every continuity move, keep the carried element in a layer above both scenes (FLIP between rects).

---

## 3. Hard cut: rare, and when it is used

Confirmed true 1-frame cuts (no blend, single diff spike), from the digests:

| Use | Where | Notes |
|---|---|---|
| **Montage of proof clips under a persistent overlay** | 007 (10 cuts + 3 grid steps), 008 (10), 009 (13), 010 (12) | Clips 0.6–1.4 s, one 3.3–3.5 s hold while a joke plays. Caption, chat and chip live on a layer that never cuts. Cuts land on phrase onsets, with the caption 1–2 f early. |
| **Music beat grid** | 011 (3 cuts, 2 beats each at 124 BPM) | Events on or ≤0.1 s after the transient. |
| **Template slot grid** | 020 (cuts at 4.333, 8.667, 13.0), 027 (4.733, 9.1, 13.5) | 130–142-frame slots, not beat-locked (est.). Each cut lands on an empty composer with the keyboard up. |
| **Cut into the end card** | 022, 023 (19.567), 027 (with 1 blank frame) | The only cut in 022 and 023. |
| **Impact on a spoken number or event** | 035 (1.60 to whiteout on "700"; 13.07; 61.90) | 035 also has an 8-f fall-away shrink that ends in a cut. |
| **Cut after a pause** | 001 (15.5, after "laptops." ends at 15.28), 025 (7.8), 040 (78.567) | One per reel at most. |
| **Match cut on a shared label** | 016 (11.867: "RAM" tag, laptop chip → full stick) | The cut lands 0.25 s before "RAM". |
| **Insert in and out** | 006 (100.75 and 102.017: flat side-section for one sentence) | A pair of cuts around a 1.27 s insert. |
| **Landing a camera move** | 033 (whip return ends on a 1-frame cut), 028 (lens zoom-through, then cut), 041 (cable dive, cut into the chip macro), 034 (cut into a whip-orbit, zoom-blur cut) | The move hides the cut. |

**Rule.** In F1–F3 a reel has 0–3 cuts, each one tied to a pause, a number or a camera move. Never cut between two consecutive explanatory beats of the same subject.

### Implementation

- Montage: a `<Series>` of `<OffthreadVideo>` on the bottom layer; caption, chat and chips in a sibling `<AbsoluteFill>` outside the Series (007, 008 specs).
- Sequence boundaries = `phraseFirstWord.start` in frames; the caption word starts 2 frames earlier (010 spec, AUD-CUT-ON-PHRASE).
- Beat grid: `snapToBeat()` from `motion-principles.md` §8; clip length = n × beat frames (011 spec).

---

## 4. When to use which (decision table)

| Story moment | Use | Length @30 | Format default | Evidence |
|---|---|---|---|---|
| Narration names one element of a busy scene | **Hero promote** | 11 f | F1, F2 | 001, 016, 024, 026, 044 |
| Next sentence is about a part inside the current object | **Zoom-dive** (or extract / lift-out) | 14–23 f | F1, F3 | 001, 014, 033, 036 |
| Back to the whole, or a wider claim | **Pull-out** | 7–12 f | all | 030, 033, 037 |
| Scale change across magnitudes | **Powers-of-ten dive** | ~37 f, levels 4–6 f | F1, F3 | 021, 035, 043 |
| "How many" / scale by multiplication | **Pull-back multiply** | 10–45 f | F4, F2 | 011, 015, 044 |
| New topic, unrelated object, same look | **Blur dissolve** | 4 f | F1 | 001, 012, 021, 031 |
| Next item in a list, or world ↔ cross-section | **Push-up streak** | 4–5 f | F1 | 003, 031, 040, 044 |
| New chapter in a 100–150 s reel | **Theme flip** in the pause before "First / Next / Then / But" | 4 f | F2 | 019, 024, 026, 042, 043, 044 |
| Same set, other subject (A/B) | **Truck pan**, or lift-swap (lift out, hold 0.5 s, drop in) | 10–24 f | F1, F3 | 003, 023, 033 |
| Exterior ↔ cutaway (two persistent worlds) | **Vertical whip-tilt** | 4–7 f | F3 | 037 |
| One-sentence everyday metaphor | **Whip insert and return** | 8 f out, 3 f back | F3 | 033 |
| Real object becomes its metaphor or diagram | **Morph** / dive-roll to section | 8–33 f | F1, F3 | 012, 016, 022, 041, 042 |
| "Look inside" without leaving | **X-ray, section cut, lid lift** (not a transition) | 4–12 f | F1, F3 | 032, 033, 036, 041 |
| Device ↔ location on a map | **Object-to-map-pin** | 4 f | F1 | 040 |
| Two things are "made of the same stuff" / A becomes B | **Particle reform** | 20–40 f | F2, F4 | 024, 028, 043 |
| Tool UI → its output | **Card-to-fullscreen** | 2–3 f (4–6 @60) | F4 | 007–010 |
| Pressing a button opens the next scene | **Iris from the button** | 3–5 f | F4 | 017, 018 |
| A claim is broken ("kill", "excuses", "broke") | **Shatter** / shatter-isolate / heat crack | 18–30 f | F1, F4 | 012, 017, 018, 022, 042 |
| Myth refuted ("Nope") | **Myth undo** | 4 f | F2 | 042 |
| Step N of a pipeline, same frame | **Cube turn** | 9–10 f | F4 | 030 |
| Rapid list of threats or options | **Deck slide-recede** (~1 s per item) | 7 f per swap | F2 | 026 |
| Container → contents | **Folder push-through** / items rise from the folder | 23 f | F4 | 015, 028 |
| Proof montage of outputs | **Hard cuts ~1 s** under a persistent overlay | 0 | F4 | 007–010 |
| Wordless demo | **Cuts on a beat or slot grid** | 0 | F5 | 011, 020, 027 |
| Shock number | **Hard cut / whiteout** on the word | 0 (+7 f flat hold) | F3 | 035 |
| Bridge into the CTA | **Pull-out into an Instagram UI**, or a mark docking into the end card | 4–8 f / 6 f | all | 003, 017, 018, 040, 041 |
| End of reel | **Loop bookend** to frame 0 | 5–6 f crossfade | all | §7 |

### Implementation

Encode this table as a lookup the scene planner calls with `(beatType, format)` and that returns `{transition, frames30, easing}`. Defaults per format: F1 `blurDissolve(4)`, F2 `themeFlip(4)`, F3 `camera`, F4 `cardToFullscreen | hardCut`, F5 `hardCutOnGrid` **[studio recommendation: the table itself is derived; the planner design is ours]**.

---

## 5. Transition mix per format

Classified from all shotlog `transition_out` labels (802 shots), by keyword. This is a rough guide: labels are free text and some "cut (est.)" entries were never close-checked (003, 034).

| Format | Shots | Mix of shot exits (share of non-final exits) |
|---|---|---|
| F1 dark stage | 256 | dive / zoom / pull 21%, dissolve 18%, in-place or continuous 15%, push 14%, camera move 9%, labelled cut 5%, morph / dock 5%, promote 2% |
| F2 chapter flip | 177 | **theme flip 29%**, in-place or continuous 26%, dissolve 8%, dive 7%, push 5%, camera 4%, labelled cut 4% |
| F3 photoreal | 138 | dive 20%, labelled cut 18% (mostly unconfirmed "cut (est.)" in 034 and 035), camera 17%, continuous 16%, dissolve 14%, push 11% |
| F4 UI promo | 135 | **hard cut 31%** (showreel 007–010), dissolve 11%, dive 11%, morph 7%, cube 6%, push 6%, card-to-fullscreen 5%, iris 3% |
| F5 music demo | 34 | **hard cut 38%**, dive / pull 28%, continuous 17%, dissolve 10% |

Theme-flip counts per F2 reel: 024 six flips in 123 s, 026 about nine, 042 eleven in 90 s (one at every scene change), 043 six, 044 seven (DATA→ATTACK has none), 025 three confirmed plus ~five est., 019 four rect flips plus one grey crossfade.

### Theme flip variants

| Variant | Mechanics | Frames | Source |
|---|---|---|---|
| A. Fade through grey, stage persists | The ground ramps; objects stay and restyle their shadow and outline; the caption fades with the ground and the new first word blurs in 1 f later | 4 | 024 |
| B. Fade through grey, carried hero | Outgoing scene blurs; the carried hero stays sharp above | 4 | 026 |
| C. Expanding rect | New ground grows from the focused card (+20 px margin) to full frame, carrying the card | 3, ease-in | 019 |
| D. Riding a dive or dissolve | Stage swaps at the same time; the whole frame passes through grey, bottom zone included | 4–6 | 043 |
| E. Vertical blur push | Old scene smears up while the ground passes grey; new hero rises from below | 4–5 | 044 |
| F. At every scene change | Flip fused into each scene transition, not only chapters | 3–5 | 042 |

Grounds: dark #101010–#111111, light #F8F8F8–#FAFAFA, faint 60 px grid (019, 024, 026, 042, 043, 044; measured).

### Implementation

- F2: flip on every chapter boundary and alternate light and dark. Optionally skip a flip where both chapters share a register (044 DATA→ATTACK). Swap caption palette tokens on the flip's last frame.
- The flip must land 0.1–0.45 s before the chapter word and inside the preceding 0.3–0.7 s pause (024, 042, 043, 044).

---

## 6. Editing rhythm

### 6.1 Shot length per format (measured)

| Format | Reels | Duration (s) | Shots / reel | Mean shot (s) | Median shot (s) | Shot p10–p90 (s) | wpm |
|---|---|---|---|---|---|---|---|
| F1 dark stage | 13 | 34–120, med 83 | 15–27, med 20 | 2.27–5.75, med 4.22 | 2.27–5.83, med 4.35 | 1.65–6.80 | 188–226, med 207 |
| F2 chapter flip | 7 | 90–151, med 126 | 17–32, med 25 | 3.65–8.90, med 5.04 | 3.39–6.70, med 4.74 | 1.97–9.38 | 184–214, med 210 |
| F3 photoreal | 6 | 56–146, med 87 | 10–34, med 22 | 2.92–6.17, med 3.92 | 2.40–6.24, med 3.53 | 1.67–6.63 | 193–206, med 199 |
| F4 UI promo | 10 | 21–62, med 26 | 10–20, med 13 | 1.52–3.71, med 1.91 | 1.15–3.68, med 1.81 | 0.77–4.07 | 197–215, med 203 |
| F5 music demo | 5 | 17–35, med 24 | 4–9, med 8 | 2.63–4.29, med 3.89 | 2.73–4.38, med 3.28 | 0.96–5.57 | no VO |

Mean and median per reel come from `stats.json` (scene-level shots). p10–p90 are pooled from the shotlogs. The library-wide median shot is 3.75 s (`stats.json`).

**Two F4 sub-rhythms.** The showreel template (007–010) runs at a 1.15–1.65 s median, with montage clips of 0.6–1.4 s. Continuity promos (015, 017, 018, 028, 030, 039) run at 1.77–3.68 s with no hard cuts. Don't average them.

**Outliers by design.** 032 averages 6.2 s per shot as one continuous take. 044 averages 8.9 s, organised by chapter. 031 averages 2.27 s at 226 wpm, the fastest read.

### 6.2 Pacing inside a reel

- **Hook fast, mechanism holds, payoff and CTA quick.**
  - 025: hook shots under 2 s, then 7–12 s holds through the nonce explanation.
  - 026: ~1 s per threat in the hook, chapters of 6–12 s.
  - 034: 1–3 s shots in the mechanism section, then 7–9 s holds.
  - 016: never leaves the desk set for 28 s (11.9–40.3 s).
  - 041: one 12.7 s mechanism shot, then ~4 s Q&A shots.
- **Accelerate into the CTA** (F4): 009 goes from a 4 s UI demo to a 2.7 s hold, ~1 s clips, then 0.33–0.37 s grid splits before the end card.
- **Chapters** (F2): 10–26 s (024), 6–12 s (026); 5–7 chapters per 100–150 s reel (`formats.json`).
- **Metronomic** (F4 030): one cube turn per spoken sentence, mean shot 3.45 s.
- **Fixed slots** (F5 020/027): 130–142 f per cycle with identical micro-timing across slots and across both posts (027 measured).
- **Music clips** (F5 011): exactly 2 beats (0.968 s at 124 BPM).

### 6.3 Cut placement against speech

- Scene changes sit in 0.3–0.6 s pauses (see `motion-principles.md` §8) and complete 0.1–0.45 s before the next first word.
- Montage cuts land on phrase-start words, 0–0.1 s early, with the caption 1–2 f before the picture (009: 6.70 "or", 8.167 "Claude", 10.267 "You"; 010: 6.25/6.26, 9.80/9.80, 17.95/17.96).
- A ≥0.9 s VO pause lets a clip play with no caption (007, 009, 010).

### Implementation

- Target shot length per format: F1 4.3 s, F2 4.7 s (chapters 6–26 s), F3 3.5 s, F4 1.8 s (showreel) or 2.8 s (continuity), F5 a beat multiple or a fixed slot. Keep 80% of shots inside the p10–p90 band.
- Derive shot boundaries from the script: one sentence per shot by default (030), split shots longer than the p90 with an in-shot camera move or promote rather than a cut **[studio recommendation, consistent with 016/041 holds]**.

---

## 7. Loop-to-frame-0 ending

14 uses across 11 reels (TRN-LOOP-BOOKEND): 015, 017, 018, 025, 028, 029, 030, 032, 033, 036, 043. Related: TRN-OPENER-REPLAY (016, 040) replays the opening to tease the next episode.

| Mechanism | How | Frames | Source |
|---|---|---|---|
| **Crossfade to the exact opening state** | After the CTA, crossfade to the opening scene plus an empty composer, then hold it | 6 f crossfade (f867–873), 22 f hold | 017 (measured) |
| **Crossfade to the opening wish** | The CTA crossfades back to the empty profile the reel opened on | — | 018 |
| **Retract to the exact opening frame** | The CTA retracts and the opening frame returns with its view counts | — | 028 |
| **Open on the payoff, end on its prompt** | First frame = the 9M reel; the last beat types that reel's topic into the tool | — | 015 |
| **End on the opening framing** | Same hero object (floating tire), same angle | — | 033 (seamless), 029 (opening blob), 036 (exploded Echo) |
| **Reverse the opening morph** | Payoff plays the opening sand → chip morph backwards into the same pile | — | 043 |
| **Prop resets** | The coffee cup that drained over the reel refills | — | 030 |
| **Near match** | Last frame nearly matches the cold open (same set, angle and x-ray) | — | 032 (est.) |
| **Pull-back bookend** | The same pull-back used at the start and end | 1.5 s | 011 |

**Frame 0 is already in motion** in most openings: 001 (laptop at speed on f0), 016 (stack blurred on f0), 019 (puck rotating in on f0–3), 024 (cartridges from f0), 027 (cold open mid-typing). Exceptions: 031 (static until f16), 032 (hook headline on at f0, static set).

**Caption at the loop point.** 017 ends with the caption off, or on the last word, so the restart begins cleanly on the first spoken word (017 spec). 008 shows no caption on frame 0.

### Implementation

```tsx
// Last LOOP_HOLD frames render the opening scene's frame-0 state; crossfade in over 6 f
const LOOP_XFADE = 6, LOOP_HOLD = 22;          // 017
<Sequence from={duration - LOOP_HOLD - LOOP_XFADE}>
  <Opening frameOverride={0} />                  // render the opening component frozen at its f0 state
</Sequence>
// opacity of <Opening>: interpolate(f, [0, LOOP_XFADE], [0, 1])
// caption layer: unmounted from (duration - LOOP_HOLD - LOOP_XFADE)
```

- Make the opening component deterministic and accept a frame override, so the end hold is pixel-identical to frame 0.
- If frame 0 shows mid-motion (a fly-in at speed), end the hold on the pose of frame −1, i.e. the off-frame start pose of that move, so the autoplay wrap reads as continuous **[studio recommendation]**.
- Counters in the opening must show their frame-0 values in the hold (028 restores its view counts).

---

## 8. Conflicts and open questions in the data

- **Card-to-fullscreen** easing and length differ across the same template: ease-in over 4 f@60 (007), 2 f@30 (008), 4 f@60 ease-in-out (009), 6 f@60 ease-in-out (010). Default to 3 f@30 ease-in-out; the 008 2-frame snap is the fastest variant.
- **TRN-CROSS-DISSOLVE** in the family table mixes a plain dissolve (022) with theme flips (026). They are split here: theme flip (§5) and plain cross-dissolve (§2).
- **Push-up length**: 4–5 f (002, 003, 031, 040, 044) vs 0.25–0.5 s (006, both directions). 006 is the slow outlier.
- **Shotlog vs digest.** Shotlog labels list 12 "cut" exits in 034 and 6 in 003, mostly "(est.)". Their digests confirm about 2 and 1 respectively. §3 uses only digest-confirmed cuts. The F3 "18% labelled cut" in §5 is inflated by this.
- **events.json medians** are skewed by false candidates in 020, 027 (embedded-reel effects) and 029 (swarm). §6 uses scene-level shot stats.
- **Slot grid vs beat** in 020/027: the 130-frame grid sits 0.42 s off a transient in 020 and 0.23 s before one in 027. It reads as template-driven, not beat-locked (est.).
