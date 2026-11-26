# Composition rules

Canvas is 1080×1920 at 30 fps. Fractions are of H (1920) or W (1080). Tags: **(measured)** / **(est.)** follow the source digests. **[studio recommendation]** marks values that are not in the references. Tokens are in `_build/tokens_type_comp.json`. Type specs are in `typography-system.md`.

The key fact for this studio: every reference reel was composed around a narrator in **0.72–1.0 H**. We never use one. The references also show what they did **while he was absent**: the openings of 001 (0–15.5 s), 002, 006, 012, 021 (0–18 s), 025 (0–13 s) and others, plus whole reels 003, 007–011, 015, 017, 018, 020, 022, 023, 027, 028, 030, 037 and 039. Those narrator-free layouts are our defaults.

---

## 1. Frame zones

### 1.1 Reference zone map

| Zone | Range | px (y) | Basis | Reels |
|---|---|---|---|---|
| Caption band | 0–0.26 H; caption centre **0.186–0.191 H** | 0–499; centre 358 | measured | ANALYSIS_GUIDE; 001, 003, 028, 033, 042 and others |
| Top-left disclosure | x 49, y 238 (0.124 H) | 238 | measured | 014 |
| Chapter rail (F2) | **0.279–0.313 H**, x 50–998 | 535–602 | measured | 019, 026, 044 |
| Header slot | **0.30–0.32 H** | 576–614 | measured | 001, 016 (stick parked), 029, 031 |
| Stage, narrator present | 0.26–0.72 H; content usually 0.27–0.62 | 499–1382 | measured | 001, 012, 016, 019, 029, 040, 044 |
| Stage, narrator absent | **0.28–0.76 H** typical; extremes 0.10–0.85 | 538–1459 | measured | 001 (0.31–0.69), 015 (0.28–0.78), 021 (0.10–0.76), 025 (0.30–0.72), 029 (0.27–0.70), 030 (0.27–0.73), 002 (0.17–0.85) |
| Former narrator zone | 0.72–1.0 H | 1382–1920 | measured | all |

### 1.2 Instagram UI overlays [studio recommendation]

The reference library holds the clean video files, so no reel measures the Instagram UI. These values are conservative working numbers, to be verified in Phase 4:

| Overlay | Keep clear of text and focal detail |
|---|---|
| Top bar (Reels title, camera icon) | y 0–200 px (0–0.104 H) |
| Bottom block (handle, caption, audio line) | y ≥ 1540 px (≥ 0.80 H), full width |
| Right action column (like, comment, share, audio) | x ≥ 940 px for y 1000–1840 px |

Text-safe rectangle: **x 50–940 (to 1030 above y 1000), y 200–1540**.

**Conflict with the references.** Several reference elements sit inside the bottom overlay. Do not copy those positions:
- Disclosures at 0.80–0.86 H (033 at 0.804, 041 legend at 0.855, 030 footnote at 0.839).
- The end-card caption at 0.83–0.86 H (007–010).
- Credit lower-thirds at 0.83–0.84 H (008–010).
- "Reply to Claude…" at 0.94 H (020, 027).

Remap them into the shelf (§2.1).

### Implementation

```ts
export const ZONES = {
  captionCenterY: 358, captionBand: [0, 499],
  disclosureTL: { x: 49, y: 238 },
  rail: { y0: 535, y1: 602, x0: 50, x1: 998 },
  headerY: 576,
  stage: [538, 1459],            // narrator-free default (0.28–0.76 H)
  shelf: [1420, 1530],           // 0.74–0.797 H utility shelf [studio recommendation]
  bleed: [1530, 1920],           // image only, no text [studio recommendation]
  igSafe: { x0: 50, x1: 940, x1Upper: 1030, upperUntilY: 1000, y0: 200, y1: 1540 },
  gutter: 50,
};
```

---

## 2. Using the freed bottom zone (0.72–1.0 H)

Here is what the references did with the bottom zone when the narrator was absent:

| Use | Example | Reels |
|---|---|---|
| **Stage grows down**: hero or set extends to 0.75–0.85 H, or bleeds to the bottom edge | macro keyboard 0.17–0.85 H; cross-section full-bleed to 1.0; desk 0.55–0.75 H so the frame "never goes empty at the bottom"; rule card to 0.78 H | 002, 003, 014, 015, 037, 041 |
| **Notes and legends** move into it | disclaimers at y 1583–1644 (0.82–0.86 H); legend rows at 0.855 H; footnote 0.839 H | 002, 030, 041 |
| **Readouts and instruments** at its top edge | readout row 0.735 H; odometer 0.717 H; coffee-cup clock 0.66–0.76 H lower-left | 003, 030, 033 |
| **Docked reference object** opposite the action | controller phone bottom-left (0–0.4 W, 0.5–1.0 H); "your RAM + CPU" inset bottom-left for 17 s | 021, 034 |
| **Low caption slot** when the top holds a headline | caption centre 0.737–0.740 H | 006, 032 |
| **Overlay stack** for promos | chat bubbles 0.55–0.75 H, new bubbles enter at ~0.65 H | 007, 008, 010 |
| Left empty | bottom 40% empty while the stage holds 0.30–0.60 H. A weakness: the frame looks top-heavy | 028 |

### 2.1 Default allocation [studio recommendation, built on the rows above]

1. **Stage 0.28–0.76 H.** Re-centre the hero to an optical centre of **~0.48–0.50 H** (y 920–960). Narrator-free stage groups centred there: 001 at 0.50, 025 at 0.51, 029 at 0.485, 030 at 0.50 (measured).
2. **Utility shelf 0.74–0.797 H (y 1420–1530).** Footnotes, disclosures, legend rows, readout rows, odometers, docked insets' labels, and the low caption slot (centre 0.74 H, y 1418, matching 006 and 032). This replaces every reference position at 0.80–0.86 H.
3. **Bleed 0.80–1.0 H.** Image only: floors, desks, macro surfaces, set extensions, vignettes and feathered panel edges. No text, no key detail, no counters. Instagram's caption sits here.
4. Never leave 0.60–1.0 H flat black for more than a beat (the 028 weakness). If the hero is short, extend the set (a floor, a desk, a reflection, a cast shadow) or drop the shelf content into it.

### Implementation

- Build every scene against `ZONES.stage`, not against the reference "with narrator" band of 0.26–0.62 H. A layout copied from a narrator-present reference sits about 0.08–0.12 H too high. Shift it down by ~180 px, or scale it up to fill 0.28–0.76 H.
- Add `<Shelf>` as a screen-space layer with a left slot (x 50) and a right slot (right-aligned at x 940). Footnote and disclosure text goes in the left slot, the legend in whichever slot is opposite the hero's visual weight.
- Over the bleed zone, apply a vignette that darkens to ~#000 at 50–60% opacity by y 1920. This mirrors the feathered stage edges in 040, 042 and 043, and it keeps Instagram's white text legible [studio recommendation].

---

## 3. Focal hierarchy

- **One hero per beat** (all reels; stated in 001, 002, 003, 006, 012, 014, 021, 029, 031, 036, 040, 041, 043). Comparisons run **across time on the same set** rather than side by side (003).
- **Pairs only for comparison:**
  - Symmetric left/right pair (001 laptops at 460 px each; 038 WAKE / RELOAD; 041 equal two-up phone vs keys).
  - Vertical stack at the same scale (024 Switch over iPhone; 037 shots 10 and 15).
  - Two-up thumbnail-left / detail-right (026).
- **Order of reading:**
  1. Caption (top)
  2. Hero (stage centre)
  3. Labels on hairlines, up-right of the hero (006) or left-aligned at x ~66 px (002)
  4. Numbers top-right of the hero, labels and footnotes bottom-left (021)
  5. Persistent key or legend docked top-left (029)
  6. Notes
- **Focus dim:** non-focus siblings drop to **30–40% opacity** over 2–3 f (001), or the stage dims from luma 94 to **14** in 4 f (016). Context is dimmed behind the focal card (019).
- **Persistent anchors** keep a value on screen across scene swaps: 16 GB / 32 GB numerals (012), the stick parked at 0.30 H as a header (016), the docked header (001), the corner inset (021).
- **Hero placement:** the hero sits at 0.30–0.45 H with narrator (006). Figures sit right of centre, head at ~0.30 H (032). Exploded views run on a diagonal (040). Macros bleed off the left and right edges (002, 014).

### Implementation

- `focusDim`: `interpolate(f, [s, s+3], [1, 0.35])` on siblings. Use 0.15 for the deep variant (016).
- The narrator-free hero centre is y ≈ 940. For pairs, use centres at x 270 / 810 with a gap of ≥ 40 px, or y 760 / 1180 for a vertical stack [studio recommendation, from the 001 / 024 geometry].

---

## 4. Negative space and margins

- **Grounds are mostly dark and mostly empty.** F1 mean luma is 25.5–49.8 in 11 of 13 reels (measured, stats.json). Premium comes "through restraint: one hero object… no decoration" (001).
- **Side gutter 50 px** (measured): rail x 50–998 (019, 026); disclosure at x 49 (014); cards full width minus ~50 px (031); slot row 0.05–0.95 W (036). Charts use 40 px margins (021). Cards in 044 sit with 12–20 px margins (est.).
- **Bright formats** (F2 light chapters, luma 90–140; F3 sets, 28–73) carry their negative space as an even ground (grid or set), not as black.
- Grids are **texture, not content**: 60 px pitch, lines #181818 on #111111 (024).
- **Collisions to avoid:**
  - The timer pill over the MOTOR CORTEX label in 032, a flaw noted in its digest.
  - Labels under the stage hidden by the bottom zone (042 "Battery" label).

### Implementation

- Gutter constant 50 px. Card padding 32–40 px (est.). Ground vignette: `radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.35))` (est.; the vignettes in 015, 029, 031 and 038 measure centre-to-corner deltas of #0C141B→#050407 and #222123→#121212).

---

## 5. Layering: overlay vs stage

Two layers. They behave differently under camera moves and cuts.

| z | Layer | Moves with camera? | Survives cuts? | Reels |
|---|---|---|---|---|
| 0 | Ground (colour, grid, vignette) | no | recolours on theme flips | 024, 029 |
| 1 | **Stage world**: 3D set, diagram, UI recreation | yes | replaced or continued | all |
| 2 | World-anchored labels (projected 3D anchor) | yes | with their object | 006 |
| 3 | Focus dim | – | – | 001, 016 |
| 4 | **Screen-space overlays**: counter pills, HUD timer, corner inset, chat stack, rail, header pill, coffee clock, credit | **no** | **yes** | 004 (reslot), 007–010, 015, 021, 030, 032 |
| 5 | Caption scrim | no | per clip | 003, 006, 007, 010, 034 |
| 6 | Caption | no | yes | all |
| 7 | Shelf: footnotes, disclosures, legend | no | changes per scene | 014, 041 |

- **Overlays carry the story while the stage changes.** In 007–010, ~1 s hard cuts run under a persistent caption, chat and chip. In 015 a counter pill stays in screen space while the world moves under it. In 004 the overlay card glides to a new slot after a cut (~210 px, scale 0.86, easeOutCubic over 10 f, measured).
- **Scrim** behind the caption on bright full-bleed scenes. Measurements:
  - 006: band y 260–480 px, luma 16–60 inside vs 120–187 around.
  - 007: y 0.12–0.26 H, luma 31–37 vs 43–71 below.
  - 003, 034, 035: a dark top gradient instead.
- **Exceptions where the stage enters the caption band:**
  - A prop parks at 0.21 H under its word, then drops into the scene (016).
  - Transition streaks bleed into the band (031).
  - Stage art bleeds to ~0.20 H behind vignettes (040).
  - The caption moves with a push-up (040), is carried through a theme wipe (042), or sits inside a phone screen (017, 018).
- **Theme flip** (F2): the ground and caption, plus the rail, recolour over 4 f while stage objects persist (024). The stage can also swap during the flip (043).

### Implementation

```tsx
<AbsoluteFill style={{ background: GROUND.dark }}>
  <Grid />                                  {/* z0 */}
  <Stage camera={cam}>{scene}</Stage>       {/* z1–3: world + projected labels + dim */}
  <Overlays />                              {/* z4: outside every <Series>/<Sequence> of scenes */}
  <Scrim opacity={scene.bright ? 1 : 0} />  {/* z5 */}
  <Caption theme={theme} />                 {/* z6 */}
  <Shelf notes={scene.notes} legend={legend} /> {/* z7 */}
</AbsoluteFill>
```

- Scrim: `linear-gradient(to bottom, rgba(0,0,0,.55) 0, rgba(0,0,0,.55) 13%, transparent 27%)`. Turn it on per scene when the luma behind y 260–480 exceeds ~90 (est. from 006 and 007).
- Overlay reslot: `Easing.out(Easing.cubic)`, 10 frames, starting on the cut frame (004).

---

## 6. Per-format layouts

All y values assume no narrator. Where a reference measured a layout with the narrator present, the narrator-free value from the same reel is given.

### 6.1 F1: dark stage explainer (001, 002, 003, 012, 014, 016, 021, 029, 031, 036, 038, 040, 041)

| Element | Position | Reels |
|---|---|---|
| Ground | #111111, optional faint grid or radial spotlight | 021, 029, 036, 040, 041 |
| Caption | 0.188 H | all |
| Header (docked string, acronym header, status pill) | 0.30–0.32 H | 001, 029, 031 |
| Hero group | 0.31–0.69 H (001), 0.27–0.70 H (029), 0.29–0.52 H (031) | measured |
| Labels | on hairlines, left-aligned or up-right of the hero | 002, 006, 012 |
| Footnote / disclosure | under the stage group, left; or top-left at y 238 | 014, 029, 040 |
| Macro / full-bleed beats | the set fills 0.17–0.85 H and bleeds off the sides | 002, 014, 040 |

### 6.2 F2: chapter-flip with rail (019, 024, 025, 026, 042, 043, 044)

| Element | Position | Reels |
|---|---|---|
| Ground | #111111 / #F9F9F9 alternating, 60 px grid | 019, 024, 026, 044 |
| Caption | 0.188 H, palette follows the theme | all |
| Rail | y 535–602, x 50–998: brand glyph left, 5–8 nodes with ~11 px mono caps labels, right-aligned mono stat | 019, 026, 044 |
| Hero card / diagram | **0.33–0.60 H** under the rail (019, 026: 0.31–0.60; 044: 0.33–0.56) | measured |
| Feathered stage band (no-rail variant) | full width, 0.26–0.78 H (y 507–1490), feathered top and bottom | 042, 043 |
| Docked context | top-left of the stage (ticker card, pile) | 025 |
| Recap | rail unfolds into a table at 0.30–0.56 H | 044 |

Narrator-free adjustment [studio recommendation]: keep the rail fixed. Let the hero card use 0.33–0.74 H, and put the rail's chapter footnotes on the shelf.

### 6.3 F3: photoreal full-bleed with scrim (006, 032, 033, 034, 035, 037)

| Element | Position | Reels |
|---|---|---|
| Set | full-bleed 0–1.0 H | all |
| Caption | 0.188 H over the render with a scrim or top gradient | 006, 034, 035 |
| Subject | 0.25–0.70 H (033), 0.30–0.55 H (037), 0.35–0.60 H (034), 0.30–0.45 H (006) | measured |
| Floor / desk | fills 0.55–0.75 H so the bottom is never empty | 037 |
| Instrument / HUD | timer top-right of the stage (032); odometer 0.717 H left (033) | measured |
| Citation | serif block x 0.03–0.40 W, y 0.27–0.33 H | 034 |
| Disclosure | bottom-left (033) or bottom-right (035) | measured |
| Seam splits | diagonal seam with the event on the boundary | 033 |

### 6.4 F4: UI promo (007–010, 015, 017, 018, 028, 030, 039)

| Element | Position | Reels |
|---|---|---|
| Ground | #1B1B16 in app and CTA, or a navy vignette | 007–010, 015, 039 |
| Caption | 0.188 H. Blank in long pauses | 007, 010 |
| Anchor UI | composer card 798×182 px centred **0.49–0.50 H** (017, 018); window card 0.27–0.73 H (030); timeline 0.30–0.70 H, playhead x 0.5 (039) | measured |
| Overlay stack | 0.30–0.72 H: chat 0.55–0.75, chip ~0.62, usage panel 0.33–0.68 | 007, 010 |
| Outgoing bubble | right-aligned x 230–979 (69% W) | 008 |
| Credit lower-third | 0.83–0.84 H or bottom-left → **remap to the shelf** | 008–010 |
| Hub layout | one focal object, or a row of three with one in focus | 028 |
| End card | asterisk 0.13–0.19 H; "FOLDER" 0.27–0.34 H; two tilted thumbnails 0.44–0.78 H; caption 0.83 H → **remap to 0.74 H** | 007, 009, 010 |

### 6.5 Split screen

| Variant | Geometry | Reels |
|---|---|---|
| Render over code (F5) | seam at **y 1104 (0.575 H)** or **1140 (0.594 H)**. Editor #0F141A below, no caption band | 022, 023 |
| Left/right race | two halves clipped vertically, a small label over a bold number per pane. The losing pane slides away when the point lands | 006 |
| VS pair (overlay, from F6) | pair 975×887 px at 0.14–0.60 H, gap ~24 px, white VS circle 112 px on the seam | 004 |
| Equal two-up | phone vs keys, centred halves | 041 |
| Vertical split inside the stage | folder 0.26–0.46 H over chart 0.49–0.64 H | 039 |

In 022 and 023 the code pane reads as low-contrast texture, so the render stays the focus.

### Implementation

```ts
export const LAYOUTS = {
  F1: { header: 576, hero: [595, 1325], notes: 'shelf' },
  F2: { rail: [535, 602], hero: [634, 1420], band: [507, 1490] },
  F3: { scrim: [0, 518], subject: [480, 1344], floor: [1056, 1920] },
  F4: { composerCenter: 950, overlay: [576, 1382], endCard: { mark: [250, 365], keyword: [518, 653], thumbs: [845, 1400], caption: 1418 } },
  split: { codeSeamY: 1104, raceSeamX: 540 },
};
```

- `F4.endCard.thumbs` ends at 1400 instead of the reference 0.78 H (1498), so the low caption at 1418 sits under it in the shelf [studio recommendation].

---

## 7. Exceptions worth keeping

- **Unspoken hook headline in the caption slot** for the first ~3 s, with the caption low at 0.737 H, cut off in 1 frame (032).
- **Corner reference inset** that stays ~17 s as the baseline for comparisons (021).
- **Light UI card on a dark ground** without a theme flip (031, router admin #FCFCFD, 904 px wide).
- **Caption inside the content** (droste phone, 017 and 018): use it only when the reel shows itself.
- **No caption band at all** in music-only reels (F5). Type is diegetic: terminal, editor, app UI (011, 020, 022, 023, 027).
