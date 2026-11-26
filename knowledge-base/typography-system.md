# Typography system

Canvas is 1080×1920. Frame numbers are at 30 fps unless a reel is marked 60 fps (003, 004, 005, 006, 007, 009, 010), where the digests' native frame counts are halved here. "H" = 1920 px, "W" = 1080 px. Tags: **(measured)** = counted from frames or pixel reads in the digests, **(est.)** = judged by eye. Token values live in `_build/tokens_type_comp.json`.

Faces in the references are identified by look only. None was confirmed from files. Closest free equivalents:

| Role | Reference look | Free face to use | Source reels |
|---|---|---|---|
| Caption, stage sans, big numerals, CTA | "Figtree-like" geometric sans | **Figtree** (Google Fonts, OFL), 400 / 600 / 700 / 800 | every captioned reel; named in 001, 002, 003, 007–010, 037, 038, 041 |
| App UI recreations, chat bubbles | Inter / SF-like | **Inter** 400 / 600 | 007–010, 017, 020, 027 |
| Spec strings, code, hex, readouts, rail | JetBrains Mono-like | **JetBrains Mono** 400 / 700 | 001, 011, 019, 022, 023, 025, 026, 036, 040, 044 |
| Citations, quotes, credit bylines | Georgia / Source Serif / Tiempos-like | **Source Serif 4** (regular, bold, italic) | 021, 034, 043; italic byline 008, 009, 010, 020, 027 |
| Seven-segment instrument digits | amber LCD | **DSEG7 Classic** [studio recommendation] | 043 |

---

## 1. Caption system (default: word-by-word karaoke)

Used in every voiced reel of F1–F4 (001–003, 006–010, 012, 014–019, 021, 024–026, 028–044). F5 has no caption band (011, 020, 022, 023, 027).

### 1.1 Geometry

| Token | Value | Basis | Reels |
|---|---|---|---|
| Single-line centre y | **358 px (0.186 H)**; observed 357–366 px (0.186–0.191 H) | measured | 001, 003, 009, 028, 033, 037, 042; 0.187–0.190 in 021, 029, 034, 035, 036, 039, 040, 041, 043, 044; 0.191 in 030 |
| Font size | **66 px** (range 64–72). Ascender/cap height 52–56 px | measured heights, size est. | 64–68: 001, 002, 007–010, 041; 68–72: 003; ~70: 021; ~64: 034, 035 |
| Line pitch (2 lines) | **~84 px** (81 px in 009, 84 px in 017) | measured | 009, 017; block heights 153–160 px in 030, 037 agree |
| Two-line block | line 1 stays at the 1-line slot, line 2 is added below | measured | 017, 025 (line 1 top y 332); block centre 0.188–0.208 H across 018, 024, 025, 031, 037, 038 |
| Max lines | 2 | measured | 001, 021, 029, 032, 035, 039, 041 |
| Horizontal | centred; line re-centres **instantly** as words are added | measured | 001, 029 |
| Max line width | not measured. Use **≤ 940 px** (x 70–1010) | [studio recommendation] | – |
| Word gap | 0.25 em | est. | 001 |

Conflict: 042 reads line 1 at y 331–384 and line 2 at 388–439 (pitch ~57 px), which disagrees with 009 and 017 (81–84 px). 84 px is used because two sources and two block heights agree.

### 1.2 Weights and colours

| State | Dark ground | Light ground | Reels |
|---|---|---|---|
| Active word | Bold 700, **#F8F8F8** (#FFFFFF to #FBFBFB seen) | Bold 700, **#181818** (#141414 to #191D25 seen; 042 reads darker than #0F0F0F) | dark: all; light: 007, 010, 019, 024, 025, 026, 042, 043, 044 |
| Prior words | Regular 400, **#686868** (#606060 to #6C6C6C) | Regular 400, **#888888** (#888 to #989898) | dark: 001, 002, 003, 012, 014, 021, 024, 028–031, 033–037, 040–044; light: 019, 024, 025, 026, 042, 043, 044 |
| Prior words, F4 promo over footage | Regular, **#A3A3A3** (#999 to #A8A8A8) | – | 006 (#999), 007, 008, 009, 010 |
| Prior words, light **footage** (not a theme) | – | #686868 | 007 |

- The weight change matters: prior words drop **both** weight and colour (001). The layout jump from the weight swap is accepted and snaps (001).
- F4's lighter prior grey (#A0–#A8) holds better over busy bright footage. On a flat dark ground use #686868. In 006 the airport scene had no scrim and the grey prior words washed out.
- Theme source: F2 switches the palette **per chapter theme** (024, 025, 026, 042–044). F4 switches it **per clip** when a clip is light, on that clip's first frame (007, 010).

### 1.3 Keyword box variants

**A. Blue selection box (default).** Present in all 36 reels that use the house caption (every F1–F4 reel).

| Token | Value | Basis | Reels |
|---|---|---|---|
| Fill (dark ground) | **#081528** | measured (cleanest read) | 001 |
| Stroke | **#4375CD**, ~2 px | measured | 001; anti-aliased reads #4878B8 to #4878C8 in 014, 016, 025, 033, 036–038, 043 |
| Handles | 2 circles, **top-left and bottom-right only**, ~10–12 px, light-blue fill (009: blue with white ring) | measured count, size est. | 001, 002, 009 |
| Padding | ~6 px horizontal, ~3 px vertical, near-square corners | est. | 001 |
| Boxed word colour | stays active white and **never dims** until the phrase clears | measured | 001, 033, 043 |
| Fill on a #101010–#111 ground | reads #0A1426 to #182838 | measured, includes anti-aliasing | 002 (#141F2E), 014, 016, 036, 038, 041 |
| Light ground | fill **#D8E8F8**, stroke **#3878C8** | measured | 007, 010, 019, 024, 025, 026, 043; 042 reads fill #E8E8F8, stroke #3878D8 |
| Brighter variant | fill #082850, stroke #4CACF6 | measured | 006 |
| Frequency | 1–2 boxed words per phrase (032, 038). In 015, 028, 030, 033, 035, 039 and 040 nearly every phrase has one. Two boxes can be live in one phrase (034) | measured | as listed |

Build: handles, then stroke draws out of the handles, then fill. It takes 4 frames at 30 fps (001, 002, 017, 028, 029, 030, 031, 036) and ranges from 3 to 6 (015: 3; 016, 021, 033: 5). It starts 0–6 frames after its word lands (035: 3–6 f; 012: 2–3 f; 009: 0.07–0.2 s). The box holds while later words are added (033, 043).

**B. Legend-coloured box.** Same geometry. Stroke, fill and handles take the colour of the stage entity the word names. Neutral words keep blue. Measured in 012 and also used in 029:

| Entity (012) | Stroke | Fill |
|---|---|---|
| CPU / purple | #B888E8 | #281838 |
| GPU / green | #88B828 | #182808 |
| RAM / gold | #E8C858 | #282808 |
| Bad thing / red | #E84868 | #280808 |
| Neutral / blue | #4878D8 | #081828 |

Rule for other hues (from the 012 pattern): fill ≈ the stroke hue at 12–15% lightness, stroke at 60–70% lightness (est.).

**C. White pill.** This is the F6 skit overlay. Characters are excluded, but the caption mechanics can be reused. 1–4 word chunks, all words Bold white, ~76–80 px, centred at 0.68 H. One keyword per chunk sits in a solid white pill, **86–88 px tall, radius 18–22 px, ~14 px side padding**, with text **#0A0909**. The chunk scale-pops 0.88 → 1.016 → 1.0 over 7 frames at 60 fps, with no dimming (004, 005, 013; measured). Not a house default. Use it only for a phrase-chunk register, for example over full-bleed footage where word-by-word reading isn't wanted [studio recommendation].

**D. Other keyword treatments.** 015 and 033 use the box on almost every phrase. The CTA keyword is set in caps ("FOLDER") in 004, 005 and 013. On an F4 end card the keyword lives on the card rather than in the caption (§3.7).

### 1.4 Phrase length, breaks, clears

- **Phrase = 1–5 words**, max 2 lines (001). 033 uses 1–4. Phrases break at spoken pauses and clauses. Clears line up with stage transitions in 031 (all 8 caption changes fall 0.07–0.13 s after a scene change; measured).
- When line 2 holds the active word, line 1 is already grey (025).
- **Word reveal:** 1 frame of blur(6px) at opacity 0.7, then sharp (001; 1 frame in nearly all reels; 2 frames in 040 and 026, 1–2 in 025 and 032). Sync is 0–2 frames after the word start (001, 009, 037). Several reels lag 0.1–0.3 s (012, 019, 038, 041, 044).
- **Pre-dim:** the active word greys 1 frame **before** the next word lands (002, 003, 014, 021, 028). 043 holds the whole line all-grey for 1 frame between words.
- **Clear variants** (all measured):

| Variant | Reels |
|---|---|
| 1 grey frame + 1–2 blank frames (**default**) | 001, 002, 019, 029, 032, 033, 035, 039, 040, 042 |
| 2 blank frames, no grey frame | 014, 021, 026, 028, 038 |
| 1 blank frame, no grey frame | 016, 018 |
| 2–4 blank frames | 006, 034 (2–3), 003/007/009 (4 at 60 fps = 2 at 30) |

- **Pauses:** in F4 the band goes **blank** during long pauses so the footage plays alone (007: 4.43–5.27 s; 010: 0.92 s pause). 010 also holds a phrase through a 0.98 s pause. In F6, pauses ≥0.4 s leave the band empty (005).
- **Frame 0:** may have no caption (008).
- **Captions are hand-corrected:** proper nouns are fixed where Whisper mishears them (002 "Kocienda", 032 "Kohnstamm", 019 "babeld").

### 1.5 Numbers and emoji

- **Numbers.** The references disagree:
  - Spelled out in the caption: 007–010 ("twenty", "a hundred and fifty dollars"), 033 ("ten"), 039 ("Thirty-five", "sixteen").
  - Digits: 032 ("About 1 in 4"), 040 (boxed "24", "11", "15"), 015 ("14,000"), 028 ("900,000").
  - Where both appear, the **caption carries the spoken rounding** while the **stage carries the exact figure**: 13,883 vs "14,000" (015), 921,305 vs "900,000" (028).
  - Default [studio recommendation]: digits when the number is boxed or pays off a stage counter, words for incidental counts. Stage numbers are always digits (033: words in the caption, "350 PSI" on the label).
- **Inline emoji/icon.** Used in 17 reels: 002, 003, 006, 014, 015, 021, 024, 025, 033–041.
  - Placement: one colour glyph directly **before** a concrete noun, often the boxed one.
  - Size: ~0.8–1.0 cap height, 45–55 px (est.), with a ~12 px gap (est.).
  - Timing: arrives on the same frame as its word and shares its blur (003).
  - It **stays full colour** after the word dims (003).
  - Max one per phrase (003, est.).
  - Custom icons are allowed: orange tire outline (033), cockroach glyph (034).
  - Quote marks ride inside the caption too (021).

### 1.6 Relocations

| Case | Position | Reels |
|---|---|---|
| Top band occupied by an unspoken hook headline, or opening frames | centre **0.737–0.740 H** (y ~1418) | 006 (0–5.5 s), 032 (0–5.0 s) |
| End card headline owns the top | centre **0.830–0.86 H**; lines at y 1565–1639 and 1646–1730 in 009 | 007, 008, 009, 010 |
| Caption embedded in a phone screen (droste) | same y, inside the screen | 017, 018 |
| Caption carried through a theme wipe or push | moves or blurs with the scene | 040, 042 |

The jump between slots is instant, with no tween (006, 009, 032).

### Implementation

```ts
// 1080x1920, 30 fps
export const CAPTION = {
  font: 'Figtree', size: 66, lineHeight: 84, centerY: 358, maxWidth: 940,
  activeWeight: 700, priorWeight: 400, wordGapEm: 0.25,
  dark:  { active: '#F8F8F8', prior: '#686868', boxFill: '#081528', boxStroke: '#4375CD' },
  light: { active: '#181818', prior: '#888888', boxFill: '#D8E8F8', boxStroke: '#3878C8' },
  promo: { active: '#F8F8F8', prior: '#A3A3A3' },          // F4 over footage
  lowCenterY: 1418, endCardCenterY: 1594,
};
// word reveal: f0 blur(6px) opacity .7, f>=1 blur(0) opacity 1. No layout tween.
// box: inflate word bbox 6x3 px; f0-1 handles scale .4→1; f1-3 stroke-dashoffset perimeter→0; f3 fill 0→1.
// clear: phraseEnd-1 all prior colour; phraseEnd..+1 nothing; next phrase at +2.
// emoji: inline <img> height 0.85em, marginRight 12, never dimmed.
```

- Load fonts with `@remotion/google-fonts/Figtree` and `/JetBrainsMono`. Wait for `delayRender` until the fonts load, or the first frames reflow.
- Anchor 2-line blocks by **line 1's baseline**, not by the block centre.
- Keep a `theme` prop on the caption ('dark' | 'light' | 'promo') driven by the scene, not by measured luminance.

---

## 2. Stage typography

### 2.1 Labels (leader callouts, spec labels)

| Variant | Spec | Reels |
|---|---|---|
| **Tracked caps on a hairline leader (default)** | Bold/SemiBold uppercase, tracking ~0.12 em, **22–26 px**, white #FFFFFF / #F3F5FC. A 1 px white or grey leader with an elbow. 041 measured a 25 px bbox for "PLASTIC CASE" | 003, 006, 012, 023, 032–035, 037, 038, 040, 041 (est. sizes, 041 measured) |
| Small spec label under an object | uppercase tracked, **18–19 px** (13 px cap), #DEDDDE; 001 est. 28–30 px grey | 016 (measured), 001 (est.) |
| Two-line label | caps label + grey sentence-case sub-line ("in the iPhone") | 040, 041 |
| Three-line label | uppercase role / real part / metaphor, lines 22–25 px tall, **#DADADA over #ADADAD**, block 261 px wide, built line by line on the words | 012 (measured) |
| Sentence-case label | white SemiBold 26–28 px + grey sub-label (often the source) | 002 |
| Lowercase mono label | mono, lowercase | 036 |
| Label on glass/word card | white bold ~40 px; dark tag pills ~22 px | 014 |

- Labels sit left-aligned at x ~66 px (002), or up-right of the hero (006). They are kept clear of the bottom zone (012). In 3D they ride with the projected anchor (006).
- **Reveal:** the leader draws first (2–5 frames), then the text blurs in over 2 frames (002, 023, 032, 035, 041). 016 once reverses the order (text first). Exit is a 3-frame blur (032).
- **Retitle in place** keeps the slot: AIR → DENT (033); HYDROGEN → 2-frame gap → HELIUM (035); PROCESSOR → INSTAGRAM in 2 f (038).

### 2.2 Mono spec strings and readouts

- **Hero spec string (001, measured).** JetBrains Mono Bold **~110 px** (cap 80 px). Each token is coloured with an **8 px underline** in its colour: tier #59F58D, generation #F6CB44, rank #D27CF9, suffix #EE4761, dash #8A8A8A, base #F2F2F2. Later the string acts as a legend.
- **Readout row (003).** Mono digits, 25 px cap, at 0.735 H. Rest values grey **#9E9FA2**, changed values white.
- **Mono everywhere in F2.** Hashes, branch names, IATA codes, timers and keys (019, 025, 026, 044). The hero mono numeral "52" has a **136 px cap** (019, measured).
- **Coloured mono.** Gold mono hex (040), gold mono readouts "4.37 s · frame 262" (039), blue mono "NN / 09" step counter (030).
- **Code panes.** Mono 24–26 px, **37.6–37.7 px line pitch**, #CCCFD6 on **#0F141A**. Pink keywords, yellow strings, maroon active-line band, pink block cursor (022, 023, measured).
- **Terminal (011).** Rows at 26 px pitch, #FBF8EF on #090909.

### 2.3 Headers

| Variant | Spec | Reels |
|---|---|---|
| Docked header | the hero string scales to 0.62 and docks at **~0.30 H** over 15 f | 001 (measured) |
| Stage header sans | ~32 px, centred at **0.300 H**, 655 px wide. Acronym initials **bold #E8E8E8**, rest regular grey | 029 (measured) |
| Header pill | 750×111 px at **0.32 H**, uppercase tracked semibold ~34 px, dark fill, legend chips inside | 031 (measured size, est. type) |
| Chapter pill (F6 overlay) | #171619–#18171A fill, #312E32 hairline, cap 30–31 px (~42–44 px type), centre **0.125 H**, grey #BCBBBE prefix + bold white title. Progress dashes 44×8 px, 14 px gaps, active #FCFCFC, inactive #4C4C49 | 004, 013 (measured) |
| Brand title | heavy, wide-tracked caps ~60 px, dropped in letter by letter | 030 |
| Ghost numeral | near-black step numeral ~300 px, card bottom-right | 030 (est.) |

### 2.4 Big numerals and units

- **Sans Bold white, unit small and regular.** Examples: "16 GB" (012), "64 kilos" (035), white value with grey "px" (002).
- **Measured sizes:**
  - 134 px digit height "61.8" (021)
  - 149 px "×450", 479 px wide (44% W), **#F6F8FB**, at 0.53 H (016)
  - 85 px cap "$2.5 billion" (025)
  - 64 px speed digits (016)
  - 50 px odometer with a small "MI" unit (033)
  - ~100 px counters with a grey "/ total" suffix (013)
  - ~40 px "14,849" over grey "tons of TNT" (035)
- **Overflow / negative values:** red **#DF3644** (002).
- **Typographic rules:**
  - Tabular figures.
  - Moving digits blur vertically, settled digits are sharp (020, 027, 039).
  - Small uppercase tracked unit labels go under big stats ("TIMES A SECOND", 021).
- **Instrument digits.** Seven-segment LCD, core **#FFEDCE**, glow **#E8B868** (043). Timer digits ~160×70 px with an orange ring **#E8A838** and a done state **#E88808** (032). HUD clock mono Bold, 50 px cap, #FCFCFC, label 17 px tracked **#C2717F**, REC dot **#E45B76** (011).

### 2.5 Footnotes and disclosure notes

Two kinds, both small grey sans:

- **Source footnote:** names the data or UI source ("Cinebench R23 multi-core, Notebookcheck", "Redrawn from support.apple.com, iOS 27"). Used in 26 reels (TXT-SOURCE-FOOTNOTE).
- **Disclosure note:** names an artistic liberty, using a fixed vocabulary: "Illustrative", "Magnified illustration", "Not to scale", "Values illustrative", "Cutaway illustration", "Movement exaggerated", "Slowed down so you can see it", "**<X> shown in <colour>, invisible to the eye**". Used in 13+ reels (014, 018, 021, 023, 025, 032–035, 037, 038, 040, 041). Lines stack as liberties accumulate and change per scene (014).

| Token | Value | Basis | Reels |
|---|---|---|---|
| Size | **16–18 px**; line box 22 px; cap ~20 px in 030; ~12 px in 032 | measured (014, 030), est. (others) | 001, 002, 014, 030, 032 |
| Colour | **#8E8E8E** (#898989 to #A8A8A8); 030 darker #6F6E70 | measured | 002, 014, 030, 033 |
| Position: top-left | x **49 px**, y **238 px** (0.124 H), above the caption | measured | 014 |
| Position: bottom-left of stage | under the stage group: ~0.68–0.72 H with the narrator, 0.79–0.80 H without | measured/est. | 033 (0.804 H), 038, 040 (0.68 H), 029 (0.70 H) |
| Position: bottom-right | right-aligned notes | est. | 002, 035, 038 (email source), 041 |
| Centred footer | 0.839 H | measured | 030 |
| F2 variant | small **mono** grey source line ("stripe.com/newsroom") | est. | 026 |
| Absent | 008, 019, 028, 032, 042, 043 (the in-world card or UI is the citation). usage.json still tags 043 with TXT-SOURCE-FOOTNOTE, which conflicts with its digest | – | – |

**Legend rows (041).** ~11–12 px rows at the bottom-left (0.855 H in the opening). Each row is a colour swatch or arrow plus a phrase ("magnetic field, invisible"). Rows are **added cumulatively** as each colour first appears.

### 2.6 Citation serif and credits

- **Serif citation block (034).** White serif, no card, floating at x 0.03–0.40 W, y 0.27–0.33 H. Bold title 28–34 px, regular subtitle, 14 px grey attribution (est.). It persists across dissolves.
- **Serif quote card (021).** The only serif in the reel, Georgia-like. Using it marks the text as a primary source.
- **Italic serif quote line** on a news card (043). Redrawn papers keep their own serif (036).
- **Credit lower-third (F4/F5).** Bold sans title over a grey **italic serif** "with Claude Code" (~26/24 px, est.). It sits at ~0.83–0.84 H, or bottom-left on dark clips (008, 009, 010, 020, 027). The title blurs in 2–4 frames after the cut, and the byline 3 frames later (010).

### 2.7 CTA end card typography (F4, F5)

Measured in 007, 008, 009, 010, 011, 017, 018, 020, 022, 023, 027:

| Element | Value |
|---|---|
| Ground | **#1B1B16** (warm near-black) |
| Brand asterisk | 117–120 px, coral, at 0.13–0.19 H |
| "Comment" | white Bold, **67–69 px cap**, centred |
| Keyword | **"FOLDER"** with curly quotes, heavy sans, **140–146 px cap**, 66% W (007–010, 023) or 90% W (020, 022, 027). Coral **#CE6C52** (011, 017, 018, 020, 022, 023, 027) or orange **#D77351 / #D97251** (007–010) |
| Subline | white Bold, ~46–85 px ("to get the link", "and I'll send you the link" in grey in 009) |
| Build | each line blurs in (12→0 px) over 3–5 f on its spoken word or beat. "FOLDER" may rise or scale 1.06→1 (009, 020) |

### Implementation

```ts
export const STAGE_TYPE = {
  label:      { font: 'Figtree', weight: 700, size: 24, tracking: '0.12em', case: 'upper', color: '#FFFFFF', sub: { size: 20, color: '#ADADAD' } },
  specLabel:  { size: 19, color: '#DEDDDE', tracking: '0.12em' },
  leader:     { width: 1, color: 'rgba(255,255,255,0.7)', drawFrames: 3 }, // then label blur(4px→0) over 2 f
  monoHero:   { font: 'JetBrains Mono', weight: 700, size: 110, underline: 8 },
  monoReadout:{ font: 'JetBrains Mono', size: 34, rest: '#9E9FA2', changed: '#FFFFFF' },
  header:     { size: 32, y: 576, initials: '#E8E8E8' },
  bigNumber:  { weight: 800, size: 150, color: '#F6F8FB', unitRatio: 0.4, unitColor: '#ADADAD', fontVariantNumeric: 'tabular-nums' },
  footnote:   { size: 17, lineHeight: 22, color: '#8E8E8E', x: 50 },
  disclosureTopLeft: { x: 49, y: 238 },
  legendRow:  { size: 12, x: 50 },
  citation:   { font: 'Source Serif 4', title: 30, attribution: 14, x: 32, y: 518 },
  credit:     { titleWeight: 700, title: 26, byline: { font: 'Source Serif 4', style: 'italic', size: 24, color: '#9A9A9A' } },
  cta:        { bg: '#1B1B16', comment: 98, keyword: 203, keywordColor: '#CE6C52' }, // font px for 69/142 px caps (Figtree cap ≈ 0.70 em, est.)
};
```

- `monoReadout.size` 34 gives a 25 px cap (est. cap ratio 0.73).
- Every stage text element blurs in over 2 frames (`blur(4px)` to 0). None fades with opacity alone (001).

---

## 3. Colour system

### 3.1 Grounds

| Format | Ground | Basis | Reels |
|---|---|---|---|
| F1 dark stage | **#111111** (#101010 equivalent). #000 only in 001 and 012 (luma 25.5); #030100 with a #000 caption band in 014 | measured | #101010: 002, 021, 042, 043; #111111: 036, 040, 041 |
| F1 variants | charcoal radial #121212 → #222123 (029); navy-black with vignette, UI #121722–#181828 (031); #121212–#191919 vignette (038); faint 60 px grid (021, 036) | measured | 029, 031, 038, 021, 036 |
| F2 dark / light | **#111111 / #F9F9F9** (#F8F8F8 in 019, #FAFAFA in 042, 043), both with a **60 px grid** of 1–2 px lines, **#181818** on dark | measured | 019, 024, 025, 026, 042, 043, 044 |
| F3 photoreal | lit sets. Warm near-black #14100A–#1D1910 (035), warm grey #121314–#181818 with lamp bloom (037), speckled studio floor (033) | measured | 006, 032–035, 037 |
| F4 promo | warm **#1B1B16** in the app and CTA (007–010, 017, 018, 020, 027); navy radial #050407 → #0C141B (015); navy #0A1219 (039); #111111 (028); #101010 (030) | measured | as listed |
| F5 | #090909 terminal (011); editor #0F141A + CTA #1B1B16 (022, 023); #1B1B16 app (020, 027) | measured | as listed |

Mean luma per format (stats.json, measured): F1 25.5–68 (most 25–50), F2 90.5–139.6, F3 28.5–72.8, F4 27.9–77.7, F5 33–63.3.

### 3.2 Accents per format

| Format | Accent(s) | Reels |
|---|---|---|
| F1 | legend sets (§3.3). Gold for the hidden system: **#E9A026 → #F6B43D** (002), coin **#F6C337** (035). Blue single accent for "heard/sent" (036) | 001, 002, 012, 029, 031, 035, 036, 038, 040, 041 |
| F2 | one brand accent per reel: Stripe purple **#6848F8** (026, est.), Cloudflare orange **#E85818** (044), GitHub green / orange / red (019). Yellow highlighter on docs (024). Lilac = light, gold = current (043) | 019, 024, 026, 043, 044 |
| F3 | one "invisible" accent per reel: lime **#D8F898** (034), gold (006 check, 032 light), blue air (033), amber current (037), magenta wave (006) | 006, 032–034, 037 |
| F4 | Claude coral **#CE6C52** (017, 018), orange **#D77351** (007–010), chip **#D87858**. Gold system **#C8A868 / #D8B868** with coral reserved for Claude (039). Gold **#F8E4A4** views pill (015). Highlighter **#F8E868**, check **#38E848** (030) | 007–010, 015, 017, 018, 030, 039 |
| F5 | coral **#CE6C52**, asterisk #CC6E5A–#CD6C54. 011 status: coral active, sage **#8CA091** done, red reject | 011, 020, 022, 023, 027 |

### 3.3 Legend colour-coding

- **One meaning per colour, fixed for the whole reel.** It is shared by the caption box (012, 029), the stage, labels, rail dots (019 turns red in the incidents chapter) and beams.
- **Declare the code on screen** when a colour stands for something invisible: "Signal shown in gold, invisible to the eye" (040), "Current shown in amber…" (037), "Pulse shown in green…" (034).
- **Recurring meanings across the library:**

| Colour | Meaning | Reels |
|---|---|---|
| Gold / amber | invisible energy, charge, signal, hidden system, "the answer", winner | 001, 002, 003, 014, 015, 021, 035, 038, 040, 041 |
| Red | waste, error, off, thief, invalid, overflow | 002, 012, 019, 024, 025, 036, 040 |
| Green | done, valid, success, reply | 019, 025, 026, 030, 041 |
| Blue | network, air, heard, cold, neutral | 033, 036, 040, 044 |
| Grey / desaturated / frost | at rest, frozen, erased, measured | 003, 006, 036, 038 |
| Orange | heat (041), "ours / the payload" (044), in progress (019) | 019, 041, 044 |
| Brand hue | the product itself | 017, 018, 026, 039, 044 |

- **Multi-entity sets (measured):**
  - 012: CPU purple #B888E8, GPU green #88B828, RAM gold #E8C858, bad red #E84868.
  - 029: PC1 blue #3898C8–#4898D8, PC2 orange #E87818, PC3 green; cats orange, dogs blue.
  - 031: P1 #3878D8, P2 #D8A848.
  - 001 tokens: #59F58D, #F6CB44, #D27CF9, #EE4761.
  - 016: traffic-light green / yellow / red.
  - 044: attack crimson #780838 / #B82858.

### Implementation

```ts
export const GROUND = { dark: '#111111', light: '#F9F9F9', promo: '#1B1B16', navy: '#0A1219', editor: '#0F141A', terminal: '#090909', gridLineDark: '#181818', gridPitch: 60 };
export const LEGEND = { gold: '#F6B43D', red: '#E84868', green: '#88B828', blue: '#4878D8', purple: '#B888E8', lime: '#D8F898', orange: '#E87818', grey: '#9E9FA2' };
export const legendBox = (stroke: string) => ({ stroke, fill: shade(stroke, 0.13) }); // fill ≈ stroke hue at ~13% lightness (est. from 012)
```

- Define the legend once per reel as a `Record<entity, hex>`. Pass entity keys to caption words, labels and diagram parts. Never pass raw hex per scene.
- The grid: `backgroundImage: linear-gradient(#181818 1px, transparent 1px), linear-gradient(90deg, #181818 1px, transparent 1px)` with `backgroundSize: '60px 60px'`. On light, use a line ~#ECECEC (est.).
- Theme flips recolour the ground, caption and rail together over 4 frames (024, measured). Composition and transitions are covered in `composition-rules.md`.
