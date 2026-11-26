# Motion principles

How things move in the reference reels: easing, entrances and exits, blur, durations, stagger, continuity, camera, and timing against speech. Transitions between scenes are in `transition-system.md`; this file covers motion inside and across shots.

**Sources.** 44 per-reel digests (`reference-library/speedy_devv/analysis/video_NNN_analysis.md`), their shotlogs, `stats.json`, `formats.json` and the pattern families in `knowledge-base/_build/`. F6 (004, 005, 013, character skits) is excluded; it is cited only for its overlay layer and marked "F6". Machine values are in `knowledge-base/_build/tokens_motion.json`.

**Conventions.**
- Frames are at 30 fps unless written "@60". 37 reels are 30 fps; 003, 004, 005, 006, 007, 009 and 010 are 60 fps (measured, `stats.json`). Where a 60 fps reel was measured, both counts are given. Otherwise the 60 fps count is 2x the 30 fps count, rounded.
- (measured) = counted from frames or metrics in the digest. (est.) = judged by eye in the digest. Untagged structural statements are observations from the digests.
- Formats: F1 dark-stage explainer, F2 chapter-flip system, F3 photoreal camera journey, F4 UI/product promo, F5 music-only template demo.
- **[studio recommendation]** marks anything not derived from the references.
- No narrator, avatar or presenter is ever specified. The bottom ~28% the reference narrator used is free space (see §2.4).

---

## 0. Defaults in one screen

1. **Entrances are already moving on their first visible frame, then decelerate hard into place with no overshoot.** Settle in 9–12 frames (001, 012, 016, 019, 033, 040, 043, 044).
2. **Exits accelerate (ease-in) and are shorter than entrances** (6 f vs 9–12 f; 001, 037, 038). Most objects never exit: they are carried into the next beat (§6).
3. **Speed shows as directional blur along the path of travel, only while moving.** Settled frames are sharp (001, 012, 019, 020, 027, 033, 044).
4. **Every motion event sits on a word** (visual leads speech by 0–0.3 s) or on a beat in music reels (§8).
5. **Change scenes by moving something already on screen.** Cut only for montage, beat grids or impact. 16 of the 26 F1–F3 reels have zero confirmed true cuts (§6).
6. **Counters pick their curve by meaning:** expo-out for a fact that lands, linear for a process running at its true rate, S-curve for app progress meters (§1.3).

---

## 1. Easing vocabulary

### 1.1 Curves by role

| Role | Curve | Typical length @30 (@60) | Measured on | Basis |
|---|---|---|---|---|
| **Entrance** (fly-in, drop-in, slide-in, rise) | Strong ease-out, first visible frame mid-flight. `cubic-bezier(0.16,1,0.3,1)` or critically damped spring | 9–12 f (18–24) | 001 (≈150 px/f on f1–f5, still by f10), 012 (settled f12), 016 (blurred on f0, settled f10), 019 (3–4 f slides), 040 (5–6 f), 033 (gauges 11 f) | measured timing; bezier est. |
| **Exit / discard / fall** | Ease-in cubic (accelerating), often with blur | 4–13 f | 001 tumble 6 f, 037 6 f, 038 flick 12 f (later 4 f), 023 lift-out 9 f, 034 phone exit 8–12 f, 012 zero drop 6 f, 035 fall-away 8 f, 016 slot insert 10 f | measured |
| **Gravity drop onto a plane** | Ease-in, no bounce | 17 f | 029 points drop onto PC plane on "drops" | measured |
| **Move between two on-screen slots** (promote, dock, flip, re-host) | Ease-in-out | 7–22 f | 001 promote `cubic-bezier(0.65,0,0.35,1)` 11 f; 001 dock `cubic-bezier(0.45,0,0.2,1)` 15 f; 012 flip 7 f; 024 spin-dock 10 f; 026 chip rides ledger arc 22 f; 030 cube turn 9–10 f inOut cubic | measured timing; beziers est. |
| **Camera dive / push-in** | Accelerating (ease-in dominant), sometimes ease-out on the final isolate | 6–23 f | 001 dive 23 f, velocity peak at 0.73 of the move; 014 dive 19 f accelerating; 042 glyph dive 14 f ease-in; 034 macro push-ins ease-in; 039 zoom-through 10 f ease-in | measured |
| **Camera pull-out** | Ease-out | 7–21 f | 037 pull-outs 9–12 f; 033 pull-outs 0.37–0.7 s; 030 pull-out 7 f; 003 pull-out into UI 8 f@60 | measured |
| **Crane / tilt / orbit** | Ease-in-out | 15–36 f (0.5–1.2 s) | 006 cranes 0.5–1.2 s; 021 orbit 26 f; 014 orbit 0.77 s; 033 tilt 1.2 s | measured |
| **Flash / bloom / contact** | 1-frame attack, exponential decay | attack 1–3 f, decay 5–30 f | 022 and 042 contact bloom (1 f on, ~5 f decay); 006 all-flash 8 f decay; 035 flares decay 0.4–1 s | measured |
| **Linear** | Constant rate | any | signal travel (034 sparks 0.5–0.7 s, 019 packets, 033 air slug ~1.3 s), scan lines (003), tape scroll (036, ~200 px/s est.), carousels (020, 027), opacity ramps in dissolves and theme flips (001, 024, 026) | measured |

### 1.2 Overshoot: off by default, and where it does appear

Stage objects, data, labels and captions never overshoot. "No overshoot" is explicitly measured or noted in 001, 012, 014 (card slide 17 f), 015 (folder rise), 019, 021, 025 (block drop), 033, 040 (padlock 6 f, slide-ins), 043 and 044.

Overshoot appears only where the thing drawn is a **real UI component whose native animation overshoots**:

| Case | Overshoot | Length | Source | Basis |
|---|---|---|---|---|
| iOS key-preview balloon | back-out, small | 4 f | 002 | measured |
| Slash-command chip pop | ~5–8% (007), peak ~1.1x (010) | 0.35 s | 007, 010 | timing measured, overshoot est. |
| Same chip, other cut | none, ease-out 0.35→1 | 10 f@60 | 009 | measured |
| Chat bubbles | "slight" (009); none (007, 008) | 4–9 f | 007, 008, 009 | 007/008 measured, 009 est. |
| Phone rotate to landscape | ~10° past horizontal | 7 f | 024 | measured |
| F6 overlay phrase pop | 0.887→1.016→1.000 | 7 f@60 | 005 (F6) | measured |
| F6 check chips | ~4% | 3–4 f | 004 (F6) | measured |

`Easing.back(1.2)` on the stagger pop (001) is a reproduction guess in the pattern spec, not a measurement. Treat the pop as plain ease-out.

### 1.3 Counters: the curve carries meaning

| Curve | Meaning | Measured instances |
|---|---|---|
| **easeOutExpo** (default) | A fact arriving: a total, score, spec or ratio. The number "lands". | 001 scores over 51 f (0.763 of final at f11, 0.9974 at f44, an exact expo-out fit); 016 8,377 MB/s in 14 f, ×450 in 10 f; 021 $581 in 10 f, 83.3 in 14 f; 035 TNT over 46 f (remainder ×0.860/f), yield 337→700 in 11 f; 036 134 h (×0.7/f); 043 0→208 in 16 f (×0.66/f); 044 170→330 in 20 f; 006 TRIES 0→500 in 0.9 s; 031 directory 0→295 in 27 f; 015 drum roll 1.73 s; 002 px counters 20 f / 6 f / 3 f |
| **Linear** | A live process, where the rate is the information | 001 race 0.1 vs 0.5 %/f (the 5x ratio is the payoff); 012 race 1.23 vs 0.41 %/f (≈3x); 024 translation +614/f; 042 thermal 0.47 °C/f; 036 file size +1 KB/f; 009 round trip at exactly 1.000 s/s, freezing at 2.564 s; 032 timer ticks at 1 Hz in real time; 033 odometer ~linear with an ease-out landing |
| **Ease-in-out / S-curve** | App UI progress that imitates a real meter | 008 usage 0→47% in 16 f, CSS-"ease"-like; 010 0→47% over 30 f@60, inOut; 030 render bar 1, 7, 21, 46, 73, 89, 97, 99, 100% every 2 f; 006 possible codes 0→1,000 in 1.05 s; F6 013/004 easeInOutCubic 33–50 f |
| **Accelerating / log** | Escalation | 006 temperature 288 K→0.015 K on a log scale over ~2 s; 011 time-lapse multiplier ×93/s; 043 event rate ×2.6 per frame to land on 50,000; 044 stopwatch accelerating |
| **Stepped** | Discrete states | 006 round label 1, 2, 5 … 25 every ~0.45 s; 025 nonce +1 in 2 f; 026 unit roll million→billion→trillion at 3–4 f per step; 043 digit groups unfurl to 208,000,000,000 in 10 f |
| **Raw data** | A real series, wobbles kept | 021 price-chart counter |

Measured variants that are not expo: 027 views counter is **easeOutQuart over 20 f** (matches 1−(1−k/20)^4 within 0.3%); 031 star counter is **easeOutQuad over 20 f**. One reel can mix curves when the meanings differ (024: linear progress vs ease-out tally; 031: expo directory vs quad stars).

**Placement.** Counters start on the spoken number's frame (035) or land on its word (006 TRIES on "tries", 015 9,000,000 on "million", 043 50,000 on ",000"). 043's 0→208 starts 0.38 s before the word. Moving digits blur vertically and settled digits are sharp (019, 020, 027). Drum-roll digits land left to right (019: 1,000,000,000 over 10 f).

### Implementation

```ts
import {Easing, interpolate, spring} from 'remotion';

export const EASE = {
  enter: Easing.bezier(0.16, 1, 0.3, 1),   // fly-in, drop-in, rise (001 spec, est.)
  exit: Easing.in(Easing.cubic),            // discard, flick, fall (001)
  move: Easing.bezier(0.65, 0, 0.35, 1),    // hero promote (001)
  dock: Easing.bezier(0.45, 0, 0.2, 1),     // dock to header (001)
  dive: Easing.bezier(0.5, 0, 0.2, 1),      // camera dive (001)
  inOut: Easing.inOut(Easing.cubic),        // flip, cube turn, crane, re-host
  count: Easing.out(Easing.exp),            // fact counters
  meter: Easing.inOut(Easing.quad),         // UI progress meters (010)
};

// Critically damped alternative for entrances (001 spec, est.): settles in ~9 f at 30 fps
export const ENTER_SPRING = {damping: 27, stiffness: 260, mass: 0.7};
```

- **"At speed on frame 1":** a spring or ease-out starting from rest still has near-zero velocity on its first frame. Start the tween 2 frames before the layer becomes visible, with the start position off-frame (e.g. `translateY` from +700 px for a bottom entry, as in 001). The viewer then only sees the decelerating tail.
- **Expo counter over N frames:** `interpolate(f, [0, N], [from, to], {easing: EASE.count, extrapolateRight: 'clamp'})`. The remaining distance shrinks by r = 2^(−10/N) per frame (N = 16 → 0.65; N = 46 → 0.86), which is how the digests measured it.
- Format numbers with `toLocaleString('en-US')` and `font-variant-numeric: tabular-nums` so width doesn't jitter. Blur only digits that changed this frame.
- 60 fps: `const fr = (n30: number) => Math.round(n30 * fps / 30);` and wrap every frame count in it.

---

## 2. Entrance and exit grammar

### 2.1 Entrances

| Entrance | Mechanics | Frames @30 (@60) | Blur | Used in | Basis |
|---|---|---|---|---|---|
| **Blur fly-in** (OBJ-FLYIN-BLUR, 22 uses / 14 reels) | Hero enters from a frame edge, usually bottom, half off-frame and smeared on f1. Travels ≈150 px/f, tilts −8°→0, settles by f9–10 | 9–12 (18–24) | heavy, along travel | 001, 012, 015–019, 021, 023, 026, 033, 038, 040, 044 | measured (001) |
| **Drop-in** (OBJ-DROP-IN-BLUR, 13 reels) | Badge, block, print or device falls from above into its slot | 3–6 | vertical smear | 016 Windows strip 4 f, 025 block 3 f, 035 print 4 f, 040 padlock 6 f, 041 phone onto pad 4 f; also 001, 003, 021, 024, 031 | measured |
| **Slide-in** | Horizontal entry into a slot or stack | 3–17 | horizontal | 019 HDD 3 f, 031 stamps 4 f, 026 deck 7 f per prop, 014 card 17 f, 021 HBM ~22 f long blur | measured |
| **Rise from grid / floor** | The object grows out of the ground plane, grid or container instead of arriving from off-screen | 4–15 | none to light | 006 pillar through the plane 0.25 s, tile pops toward camera ~6x in 0.27 s; 019 stack explodes 4 f, 026 12 f, 044 6 f, labels 2 f apart; 021 stack builds in 2 f steps; 043 memory stacks ~1/f; 029 bars rise, 1 f stagger; 015 folder 0.95→0.58 H in 13 f; 028 items rise from the folder, 3 f stagger | measured (013 wall rise is F6, est.) |
| **Pop** (OBJ-STAGGER-POP, 24 uses / 15 reels) | Repeated items scale 0.6→1 with opacity 0→1, left to right | 3 per item, 2 f stagger | none | 001 boards (full set in 0.5 s); 002, 012, 014, 016, 019, 021, 024, 026, 031, 043, 044 | measured timing (001), scale est. |
| **Stamp slam** (OBJ-STAMP-SLAM, 5 reels) | Verdict arrives oversize and translucent, snaps to 1x tilted, then a ring expands | 4 + ring 5 | none | 001 2.6x→1x, −12°; 012 4 f, −20°; 006 red X in 4 f@60 with glow; 028 logo slam ~9 f with RGB split and shock ring | measured |
| **Blur-in in place** | Labels, footnotes, end-card lines sharpen from blur without moving | 2 (labels), 3–5 (CTA lines) | 4–6 px → 0 | labels: 001, 012, 033, 037, 040, 041; CTA: 011, 020, 022, 023, 027 | measured |
| **Leader callout** | Hairline draws, then the label blurs in. 016 reverses the order (text first) | line 2–5, label 2 | label only | 002 (5 + 2), 003 (4 f@60 gap), 023 (2 + 2), 032 (3 + 2), 035 (2–3 + 2), 041 | measured |
| **Pixel / dot-matrix resolve** | "Generating": dot grid → mosaic → image | 7–11 (0.17 s); 0.3–0.45 s in 020/027 | n/a | 007, 008, 009, 010, 020, 027 | measured |
| **Swarm assemble** | Many items converge into a structure; oversize near-camera items | 12 f open, 28 f later | soft | 029 thumbnail cloud (expo-like settle); 024 cartridges spawn every 1–2 f, each settles in 4–6 f | measured |
| **Logo spin-in** | Small and blurred to full with rotational blur | 4 | rotational | 017, 018 (on the brand word) | measured |

**Not house style:** fades in place as the main entrance (004, F6, 4–12 f). Static-on-frame-0 openings are rare exceptions (031: controller static until an ember sweep starts at f16; 037: scene static with slow drift).

### 2.2 Exits

| Exit | Mechanics | Frames @30 | Used in | Basis |
|---|---|---|---|---|
| **No exit (carried)** | The object is promoted, docked, absorbed or re-hosted into the next beat (§6) | n/a | most F1–F3 beats | observed |
| **Phrase clear** (caption) | Line goes grey for 1 f, then 1–2 blank frames | 2–3 | 001, 019, 029, 033, 039, 042; 2 blank without grey: 014, 028, 038; 1 blank: 016; 4 blank @60: 003, 007 | measured |
| **Discard tumble** | Non-chosen items tip away (±15–20°), fall ~260 px and blur out; the chosen one stays | 6 | 001, 037; eviction tumble 13 f in 038 | measured |
| **Flick / lift out** | Card tilts back in 3D and leaves the top edge, accelerating | 4–12 | 038 (12 f, later 4 f), 023 pen exits up in 9 f, 034 controller phone 8–12 f | measured |
| **Label exit** | 3-frame blur-out, or a 3-frame fade just before a promote | 3 | 032; 016 (f36–39) | measured |
| **Chip shrink-out** | UI chip shrinks or drifts down, ending 1 frame before a cut | 4–6 | 007 (6 f), 009 (4 f), 010 | measured |
| **Desaturate then fade** | "Switched off" objects go grey first | 13 | 040 AirPods (f903–916) | measured |
| **Disintegrate** | Pixel dust (~1 s, 024, 036, 038), glyphs scatter into the next scene (12–15 f, 017, 018), ember edge (28 f, 031) | 12–30 | as listed | measured |
| **Instant** | Hook headline off in 1 frame | 1 | 032 | measured |

Exits are shorter and accelerating; entrances are longer and decelerating. A thing never leaves the way it came in at the same speed.

### 2.3 Free bottom zone in motion

The reference narrator held the bottom ~28% (0.72–1.0 H). In the reels or stretches without him, motion used that space like this:
- Stage content extended to 0.75–0.78 H: 015 (0.28–0.78 H), 037 (desk to 0.75 H), 042/043 (feathered stage band 0.26–0.78 H), 038 (phones to 0.78 H).
- Full-bleed renders ran to the bottom edge with the caption floating over them: 003, 017, 006/032 openings (caption dropped to 0.74 H while a headline held the top).
- Fly-ins from below travel through it, so their blur trails cross it (001, 015).
- Small static items sat there: footnotes and disclosures at 0.80–0.86 H (033 0.804 H, 030 0.839 H, 041 0.855 H), a corner prop at 0.66–0.76 H (030 coffee cup), a docked controller phone bottom-left (034), the end-card caption at 0.83–0.86 H (007–010).
- Full-frame transitions (theme flips, pushes) run through it (043).

**[studio recommendation]** Land moving heroes and their labels within 0.26–0.78 H. Use 0.78–0.86 H only for static micro-text (footnotes, disclosures, CTA sub-lines) and for entry paths. Keep nothing that must be read below ~0.86 H or under the right-side action column, which Instagram's UI covers.

### Implementation

```tsx
// Blur fly-in from below (001): starts 2 f before visible, 700 px travel, -8deg tilt
const t = frame - start + 2;
const p = interpolate(t, [0, 11], [0, 1], {easing: EASE.enter, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const y = (1 - p) * 700;
const rot = (1 - p) * -8;
const v = Math.abs(700 * (p - prevP));      // px/frame, compute prevP at t-1
const blur = Math.min(24, v / 6);            // vertical smear px (001 spec, est.)
// style: transform translateY(y) rotate(rot); filter: url(#vblur) with stdDeviation `0 ${blur}`

// Stamp slam (001): 3 f scale, opacity on f1, ring f4-f8
const s = interpolate(t, [0, 3], [2.6, 1], {easing: Easing.out(Easing.exp), extrapolateRight: 'clamp'});
const o = interpolate(t, [0, 1], [0.4, 1], {extrapolateRight: 'clamp'});
const ringR = interpolate(t, [4, 8], [70, 220], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const ringO = interpolate(t, [4, 8], [0.6, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
// rotate(-12deg); ring: SVG circle, stroke 2px rgba(255,255,255,0.5)

// Pop with stagger (001): item i starts at start + 2*i, 3 f each
const pi = interpolate(frame - (start + 2 * i), [0, 3], [0, 1], {easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
// scale 0.6 + 0.4*pi, opacity pi

// Discard tumble (001): 6 f ease-in
const d = interpolate(frame - start, [0, 6], [0, 1], {easing: EASE.exit, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
// rotate(±18*d deg), translateY(260*d), translateX(∓80*d), blur 10*d px, opacity 1-d, origin bottom inner corner
```

Leader callout: SVG path `strokeDashoffset` from length to 0 over 3 f with `Easing.out(Easing.cubic)`, then the label `filter: blur(6px)` on its first frame and `blur(0)` from the second.

---

## 3. Motion blur rules

1. **Every fast translation carries directional blur along its path** (001 "directional blur on every fast move"; 012, 019, 033, 040, 044).
2. **Blur only while moving.** Settled frames are sharp. Counter digits blur only while rolling (019, 020, 027).
3. **The blur axis follows the motion.**
   - Vertical: drops, push-ups, whip-tilts (025 block, 003 push, 028 and 037 whips).
   - Horizontal: slides, whip-pans, carousels (015 carousel swap, 026 deck, 033 whip smear).
   - Rotational: spins (017 logo spin-in).
   - Radial or zoom: dives and zoom-throughs (039, 043 flips riding a zoom blur, 034 zoom-blur seam).
4. **Strength follows speed.** 001's fly-in peaks at 4,304 px/s ≈ 143 px/f (measured); smear length is about one frame of travel (est.). Slow camera moves (≥0.5 s) carry little or none, and 032 shows no blur on any camera move (smooth virtual camera). Whips of 3–7 f carry heavy blur (014, 028, 034, 037).
5. **Blur is also transition material.** Blur dissolve: outgoing 0→20 px plus 1→1.12 scale, incoming 12→0 px over 4 f (001 spec). Theme-flip push: outgoing blur ~8 px (044 spec, est.).
6. **Text blur is a 1–2 frame event.** Caption word ~6 px for 1 f (001; 2 f in 040, 006). Labels 4–6 px for 2 f.
7. **Defocus stands in for motion blur on camera dives** in photoreal sets: 033 dives with defocus over 0.5–0.57 s; 022 rack-focus blur behind a lifted battery.

Optical-flow peaks in the metrics (85,382 px/s in 001, 44,698 px/s in 012, 30,406 px/s in 008) are blur, dissolve or cut artefacts, not object speeds (ANALYSIS_GUIDE; 001, 008, 012).

### Implementation

```tsx
// Directional blur filters (CSS blur() is isotropic)
<svg width={0} height={0} style={{position: 'absolute'}}>
  <filter id="vblur"><feGaussianBlur stdDeviation={`0 ${n}`} /></filter>
  <filter id="hblur"><feGaussianBlur stdDeviation={`${n} 0`} /></filter>
</svg>
// n = Math.min(24, Math.abs(velocityPxPerFrame) / 6)   (001 spec, est.)
```

- 3D scenes: `<CameraMotionBlur shutterAngle={180} samples={8}>` from `@remotion/motion-blur` (001 spec). Disable it for slow cranes and drifts (032).
- Zoom blur for dives: stack 3–4 scaled copies of the layer (scale 1, 1.02, 1.04, 1.06) at decreasing opacity during the fastest 4–6 frames.
- Never leave a blur filter on a settled layer. Set it to `none` when n < 0.5 to avoid soft text.

---

## 4. Durations by element class

All measured unless tagged. Real time is given at 30 fps.

| Element | @30 frames | @60 frames (measured where listed) | Real time | Sources |
|---|---|---|---|---|
| Caption word blur-in | 1 (2 in 040) | 1 (003), 1–2 (007, 010), 2 (006) | 33–67 ms | 001, 002, 012, 014, 028, 033, 037, 040 |
| Keyword box build (handles → stroke → fill) | 4 (3–5) | 4 (003), 6–8 (007, 010), 6 (006) | 67–167 ms | 4 f: 001, 017, 019, 028, 029, 030, 036; 3 f: 015, 038; 5 f: 016, 021, 033 |
| Keyword box lag after its word | 2–6 | — | 0.07–0.2 s | 012, 035, 037, 009 |
| Phrase clear | 2–3 (grey + 1–2 blank) | 4 blank + 1 grey (003, 007, 009) | 67–100 ms | 001, 002, 014, 028, 033 |
| Stage label blur-in | 2 | 4 (003) | 67 ms | 001, 012, 033, 037, 040, 041 |
| Leader line draw | 2–5 | — | 67–167 ms | 002, 023, 032, 035 |
| Type-on (UI prompt) | 0.7–2.6 chars/f | 1 char per 1–4 f (009) | — | 015, 017, 018, 020, 027, 031, 039 |
| Object fly-in | 9–13 | — | 0.3–0.43 s | 001 (10), 012 (12), 016 (10), 015 (13) |
| Fast slide-in | 3–7 | — | 0.1–0.23 s | 019, 031, 026, 040 (5–6) |
| Drop-in | 3–6 | — | 0.1–0.2 s | 016, 025, 035, 040, 041 |
| Pop (per item) | 3 | — | 0.1 s | 001 |
| Stamp slam + ring | 4 + 5 | 4 (006 X slam) | 0.13 + 0.17 s | 001, 012, 006 |
| Discard tumble | 6 | — | 0.2 s | 001, 037 |
| Flip / turn-over | 7 (012); 18 (022, teardown); ~2 past edge-on (017 print → phone) | — | 0.07–0.6 s | 012, 017, 022 |
| Hero promote | 11–14 | 20 (004, F6) | 0.37–0.47 s | 001, 016 |
| Extract from host | 6–10 | — | 0.2–0.33 s | 001 (9), 021 (10 + 10 fall), 036 lift-out (8), 029 pluck (9), 026/044 blade pull (6) |
| Dock to slot / header | 5–15 | — | 0.17–0.5 s | 001 (15), 026 stat into rail (6), 018 mark dock (6), 044 (5, 6, 11), 025 clock dock (8) |
| Sheen sweep | 6 | — | 0.2 s | 001, 044 (f1–6), 038 |
| Focus dim (others to ~0.35, or luma 14) | 3–4 | — | 0.1–0.13 s | 001, 016 |
| Contact bloom / flash | 1 on + 5–8 decay | — | 0.2–0.3 s | 022, 042, 006 |
| Chart / bar grow | 11 (expo-out) | — | 0.37 s | 012 |
| Line or path draw | 6–14 | — | 0.2–0.47 s | 026 arc 6, 029 cut line 13, 031 chart 14, 014 10 |
| Counter (fact, expo-out) | 10–51 | — | 0.33–1.7 s | 016, 021, 035, 043, 044, 001 |
| UI meter (S-curve) | 16–18 | 30 (010) | 0.5–0.6 s | 008, 010, 030 |
| Camera dive | 14–23 | — | 0.47–0.77 s | 001, 011, 014, 042, 006 (~0.6 s) |
| Camera snap push | 3–6 | — | 0.1–0.2 s | 023, 030, 037 |
| Camera pull-out | 7–12 | 8 (003) | 0.23–0.4 s | 030, 037, 003 |
| Crane / tilt / orbit | 15–36 | — | 0.5–1.2 s | 006, 014, 021, 033 |
| Whip (tilt or pan) | 3–7 | — | 0.1–0.23 s | 014, 028, 034, 037 |
| Pull-back multiply (1 → wall) | 10–45 | — | 0.33–1.5 s | 015, 011 |

**Burst baseline.** The median stage motion burst is 0.38 s ≈ 11 f (reel medians range 0.159–1.667 s; `stats.json`, measured). Per format: F1 0.38 s, F2 0.33 s, F3 0.45 s (032 alone is 1.667 s, one continuous take), F4 0.39 s, F5 0.40 s.

**60 fps real-time check.** At 60 fps, some measured micro-durations are half the 30 fps real time (003 box build 4 f@60 = 67 ms vs 133 ms; 008 card expand 2 f@30 = 67 ms, the same as 007's 4 f@60). Phrase clears keep the same real time (003). Keep durations in real time and convert per fps, except for 1-frame text events, which stay 1 frame.

### Implementation

Store every duration as frames @30 and convert with `fr()` (§1). Default token set: `wordBlurIn 1`, `boxBuild 4`, `phraseClear {grey:1, blank:2}`, `labelBlurIn 2`, `leaderDraw 3`, `flyIn 11`, `dropIn 4`, `pop 3`, `stagger 2`, `stamp 4`, `tumble 6`, `promote 11`, `dock 15`, `sheen 6`, `focusDim 3`, `dive 23`, `pullOut 10`, `whip 6`, `crane 27`. Values are in `tokens_motion.json` → `durations`.

---

## 5. Stagger

| Set | Stagger @30 | Total window | Sources | Basis |
|---|---|---|---|---|
| Dense rows, bars, rings, table rows (>10 items) | 1 f | ≤0.5 s | 029 bars and table rows (1/f), 034 follower rings (~1 f), 043 memory stacks (~1/f), 002 panel rows (1/f), 019 replica rows (1 f), 024 cartridges (1–2 f) | measured |
| Handful of siblings (pops, labels, tags, chips, shards) | 2 f | 0.2–0.5 s | 001 boards and token colour-in, 019 stack labels, 026 DocDB shards, 014 tags (1–2), 014 context chips, 003 lattice rows, 018 thumbnails, 044 split-flap letters | measured |
| Items rising from a container, seals, file chips | 3–4 f | 0.3–0.6 s | 028 folder items (3), 024 seal slaps (3), 016 clone row and thumbnails (3), 011 agent log rows (3), 008 card resolves (3), 010 thumbnails (2–4), 038 file chips on a cable (4), 013 QA rings (4, F6), 030 source cards (4) | measured |
| Each item read or narrated | 6 f, or one per spoken word | per word | 016 size labels 6 f apart, each with a sheen 3 f later; 006 lock drums 6–8 f@60; 015 demo windows on "senior / motion / designer" | measured |
| End-card lines | ~3 f per line, or on the beat | 0.3–0.9 s | 020, 027 (stagger blur-ins), 011 (one line per beat: 32.63, 33.03, 33.50 s) | measured |

Order is reading order: left to right or top to bottom (001, 019), from a hero outward (011 status wave from the hero tile), or diagonal from top-left (024 tile flip wave).

### Implementation

```ts
const staggerFor = (count: number, narrated = false) =>
  narrated ? 6 : count > 10 ? 1 : count > 5 ? 2 : 3;
const itemStart = (i: number, start: number, gap: number) => start + i * gap;
// keep total window = gap * (count-1) + itemDuration <= 15 f (0.5 s) unless narrated
```

---

## 6. Continuity doctrine

**Evidence.** Confirmed true 1-frame cuts across the 26 F1–F3 reels: 001 (1), 016 (1, a match cut on the "RAM" tag), 025 (1), 040 (1), 041 (1, into a chip macro), 006 (2, an orthographic insert and back), 033 (1, landing a whip return), 034 (≈2) and 035 (3). That is about 13 in roughly 2,500 s of runtime. 16 of the 26 reels have zero confirmed cuts (002, 012, 014, 021, 029, 031, 036, 038, 019, 024, 026, 042, 043, 044, 032, 037). F4 reels 015, 017, 018, 030 and 039 also have none (measured in the digests; shotlog labels like "cut (est.)" in 003 and 034 were not close-checked).

**The rule.** Each shot hands an object to the next (015: 13 shots at a median of 1.77 s, none of them cuts). Keep the object; change what is around it, its scale or its role.

| Verb | What happens | Frames @30 | Easing | Sources |
|---|---|---|---|---|
| **Promote** | The named element lifts to centre and scales (~1.95x) while the rest fades to black | 11–14 | `bezier(0.65,0,0.35,1)`; background linear | 001, 012, 014, 015, 016, 024, 025, 026, 038, 041, 044 (18 uses / 13 reels) |
| **Extract** | A part leaves its host (title out of a card, kit out of a slot, chip lifted off a board, blade out of a rack) and becomes the new hero | 6–10 | container ease-in, item ease-out | 001, 021, 026, 029, 036, 042, 044 |
| **Dock** | A hero shrinks into a persistent slot: header, rail stat, corner, tab icon, end-card emblem | 5–15 | ease-in-out `bezier(0.45,0,0.2,1)` | 001 (header 0.30 H, scale 0.62), 026 (stat into rail, 6 f), 018 (brand mark → CTA emblem), 044 (emblem → tab icon, terminal → corner thumbnail, V8 → process icon), 031 (cover → header, 4 f) |
| **Re-host** | The same object moves into a new context: a phone goes from Switch to board to MacBook to cable; a file rides a cable into a phone | 10–40 | ease-in-out | 024 (spin-dock 10 f, cable transfer), 038, 040 |
| **Absorb** | Items fly in and shrink into a target, which glows | ~6 per item | in ease-out, absorb ease-in | 001, 002, 012, 015, 019, 024, 025, 036 |
| **Morph into metaphor** | The real part physically becomes the metaphor and later reverses back | 13–33 | ease-in-out | 016 (RAM stick → desk, 1.1 s), 012 (board → isometric city, then unwind), 001 (sans → mono, 3 f) |
| **Persistent set** | One set carries many beats; only states change | n/a | — | 003 (cross-section), 006 (amplitude field), 016 (desk for 28 s), 029 (photo cloud), 039 (timeline for 35 s), 030 (cube card), 037 (two worlds) |
| **Payload thread** | One concrete item (commit, $20 payment, pug post at 0:07, deploy hash) appears in every scene | n/a | — | 019, 025, 026, 031, 036, 038, 044 |
| **Corner inset** | The previous hero shrinks to a corner and stays as a baseline | 8 | ease-out | 021 (≈17 s), 024, 044 |
| **Sibling dock** | Non-chosen siblings shrink into a to-scale strip under the promoted hero | ~7 | ease-out | 016, 044 |
| **Screen-space overlay** | HUD, counters and chips hold their screen position while the world moves or cuts | n/a | — | 011 (HUD), 015 (counter pill), 024 (overlay chips), 032 (timer), 007–010 (caption and chat over cuts) |
| **Container hub** | Every chapter starts and ends at one container (folder) | n/a | — | 015, 028 |

### Implementation

- Render the carried hero **outside** the scene `<Sequence>`s, in a top layer whose rect is interpolated between slot rects (FLIP). Scenes underneath swap freely.
- Define named slots once: `{centre: {x:540, y:0.36*H}, header: {y:0.30*H, scale:0.62}, cornerBL: {...}, rail: {y:0.28–0.31*H}}` (001, 019, 026, 044) and animate between them.
- Promote (001 spec): `p = interpolate(f,[0,10],[0,1],{easing:EASE.move})`; hero to (540, 0.36 H), scale 1→1.95, blur `8*sin(πp)` px; background opacity `interpolate(f,[4,11],[1,0])`.
- Dock (001 spec): 15 f, scale 1→0.62, translate to the header slot, `EASE.dock`.

---

## 7. Camera-led motion in photoreal formats (F3, and 3D sets in F1)

In F3 (006, 032, 033, 034, 035, 037) the camera is the main animator and objects rarely fly in (006, 032, 034, 037). 032 plays as one continuous take; 033 is one journey with a single hard-cut moment.

| Move | Use | Frames @30 | Easing | Sources |
|---|---|---|---|---|
| **Zoom-dive** (91 uses / 33 reels) | Go to a part or detail; edges darken | 14–23 (≈0.5–0.77 s) | accelerating; ease-out on the final isolate | 001, 006 (~0.6 s), 011, 014, 033 (0.5–0.57 s with defocus), 042 |
| **Pull-out** | Return to context | 7–21 | ease-out | 033 (0.37–0.7 s), 037 (9–12 f) |
| **Crane / tilt** | Change elevation within one set | 15–36 | ease-in-out | 006 (0.5–1.2 s), 033 (tilt 1.2 s), 032, 034, 037 |
| **Truck pan** | A to B on the same set | 10–24 | ease-out | 003 (0.35 s), 033 (0.8 s), 032 (f650–668) |
| **Orbit** | Reveal that a 2D slice is part of 3D, or turn to show a side | 6–26 | ease-out (fast) or ease-in-out | 003 (0.22 s), 021 (26 f), 014 (0.77 s), 032 |
| **Whip (tilt / pan / orbit)** | Switch worlds or snap to a stat | 3–7 | ease-in-out, heavy blur | 037 vertical whips 4–7 f, 028 6 f, 014 3 f, 034 3–4 f; 032 whip-orbit ~0.6 s |
| **Powers-of-ten dive** | Pass through scale levels | 37 f (1.23 s); level swap every 4–6 f | accelerating | 021 (wafer → cell), 035 (casing → nucleus; sun → plasma), 043 (locked to a counter) |
| **Follow-wire** | Travel along a cable or trace to the next part, then dive | ~13 | ease-in-out travel, ease-in dive | 036, 037, 041 (f1202–1214), 043 |
| **Dive-roll to section** | Push into an edge, roll ~45° so layers become a flat section | ~8–10 roll | ease-in-out / ease-in | 022, 041, 042 |
| **Section cut** | A vertical cut replaces the exterior with a cutaway during a tilt | 11 | ease-in-out | 033 |
| **Ambient drift / slow orbit** | Keeps holds alive | continuous | linear / sine | 029 (orbit under almost every 3D scene), 037 (slow drift), 032 (slow dollies) |

**Rules seen in F3.**
- One accent colour encodes the invisible across every camera position: lime in 034, gold in 040, blue air in 033, amber current in 037 (`formats.json`).
- An x-ray or translucency replaces cutting inside: 032 (skull in ~5 f, shoulder in ~4 f), 036 (4 f).
- A one-take cold open can preview the whole mechanism before it is explained (040, 0–5.93 s).
- Bright sets need a caption scrim or dark top gradient (006, 034, 035).
- HUD elements stay screen-locked while the camera moves (032 timer at 1 Hz).

### Implementation

- `@remotion/three`: keyframe `camera.position` and a `lookAt` target per beat. Interpolate with `EASE.inOut` for cranes and orbits, `EASE.dive` for dives and `Easing.out(Easing.cubic)` for pull-outs.
- Interpolate dive scale in log space so perceived speed is even (011 spec): `scale = Math.exp(interpolate(f,[0,N],[Math.log(s0),Math.log(s1)],{easing}))`.
- Powers-of-ten: one layer per level, each scaling exponentially. Cross-fade 2–3 f when a level's scale reaches its hand-off (021 spec).
- Keep a 0.5–2%/s drift (scale or orbit) on every hold so no frame is frozen **[studio recommendation, from 029/037 behaviour]**.
- Whip: rotate the camera 30–60° in 6 f with `EASE.inOut` and add an axis blur of n = 16–24 px on the middle 3–4 frames (028, 037; blur strength est.).

---

## 8. Pacing motion against speech

**Rate.** Median 202.3 wpm (`stats.json`, measured). F1 188.5–225.6, F2 184–214, F3 193–206, F4 197–215. That is ~3.4 words/s, ≈9 frames per word at 30 fps. A 4 s shot carries ~13–14 words, about one sentence (est.); 030 runs exactly one step per spoken sentence.

**Lead and hit.**
- Stage visuals lead their word by 0–0.3 s: 001 (promote 5 f before "i7"), 016 (0.1–0.5 s), 024 (0–0.4 s), 026, 029 (0.1–0.3 s), 040 (0.1–0.2 s).
- Many land exactly on the word: 002 (E grows on "bigger" within 0.02 s), 028 (0–3 f), 035 (frame-locked to numbers and verbs), 037 (0–2 f).
- Caption words appear within 0–2 frames of speech (001, 003, 037).
- Each stressed noun or verb gets its own event: "broke" → shatter (012), "read" → beam arrives (012), "Nope" → myth undo (042), "red" → ring goes red (036), "post" → Posted (017).

**Lag exceptions** (don't copy them): 038 payoffs lag 0.15–0.7 s and its captions ~4 f; 019 and 044 captions lag 0.07–0.2 s; 012 captions lag up to 0.3 s; 044's IP merge starts 0.2 s after "anycast".

**Pauses carry transitions.** Pauses of 0.3–0.6 s precede scene changes in nearly every voiced reel (001, 002, 006, 014, 017, 018, 019, 024, 025, 026, 030, 033, 034, 036, 037, 041, 042, 043, 044). The transition sits inside the pause and lands 0.1–0.45 s before the next sentence's first word (024 0.1–0.25 s, 042 0.1–0.27 s, 043 0.2–0.45 s, 044 0.13–0.4 s, 030 turns start 0.1–0.2 s early). A 0.3 s pause is 9 frames, so house transitions (2–11 f) fit inside it. Camera moves of 0.5–1.2 s overlap speech and must be motivated by what is being said (006, 033).

**Silence as a beat.**
- During VO pauses ≥0.9 s the caption goes blank and the visual plays alone (007, 009, 010).
- Builds fill pauses: 012 (drops fill the 0.3–0.5 s gaps), 015 (folder rise, flap, push-through in 0.44–0.78 s pauses), 004 (F6: a 2.12 s wordless VS build).
- Punchlines land in a pause (008, 009, 010: the "Nah, I'm good." bubble in the 0.42 s gap).

**Caption leads picture on cuts.** In montages the new phrase's first word appears 1–2 frames before the picture cut (009, 010; AUD-CUT-ON-PHRASE).

**Music reels (F5).**
- 011: ~124 BPM (beat 0.484 s); events start on or up to 0.1 s after a transient; montage clips are exactly 2 beats (measured).
- 022 and 023: ~102 BPM; beats hit within ±0.1 s (022 measured, 023 est.).
- 020 and 027: a fixed 130–142-frame slot grid that is **not** beat-locked (est.).

### Implementation

```ts
const sec2f = (s: number) => Math.round(s * fps);
// event on a word, leading by `lead` seconds (default 0.1, range 0-0.3)
const atWord = (w: {start: number}, lead = 0.1) => sec2f(w.start - lead);
// transition inside a pause: end it `land` s before the next first word
const transitionStart = (nextWordStart: number, durF: number, land = 0.2) =>
  sec2f(nextWordStart - land) - durF;
// beat grid (011): snap to nearest beat frame
const snapToBeat = (f: number, bpm: number, offsetS = 0) => {
  const beat = (60 / bpm) * fps;
  return Math.round(Math.round((f - offsetS * fps) / beat) * beat + offsetS * fps);
};
```

- Script with deliberate 0.3–0.6 s pauses at every scene boundary, and ≥0.9 s pauses where a visual must play alone (007, 009, 010).
- Assert at build time that every scene change falls inside a pause of ≥0.25 s, or on a beat in F5 **[studio recommendation]**.

---

## 9. Per-format variations

| | F1 dark stage | F2 chapter flip | F3 photoreal journey | F4 UI promo | F5 music demo |
|---|---|---|---|---|---|
| Primary animator | Objects (fly-in, promote, dock) + dives | Flat cards: in-place swaps, docks, flips | Camera | UI state changes + card expand | UI state or render on a beat/slot grid |
| Entrance default | Blur fly-in, drop-in, pop | Fast slides 3–7 f, stack explode, blur-in | Revealed by camera; rise from grid | Pixel resolve, chip pop, type-on | Type-on 1 char/f; resolve 0.3–0.45 s |
| Overshoot | none | none | none | real OS widgets only (002, 007, 010, 024) | none |
| Counter default | expo-out | expo-out drum rolls; linear for progress (024) | expo-out; log/accelerating for physics (006) | S-curve meters (008, 010, 030); expo/quart views (020, 027) | expo/quart views |
| Median motion burst | 0.38 s | 0.33 s | 0.45 s | 0.39 s | 0.40 s |
| Sync | words, lead 0–0.3 s | words; flips 0.1–0.45 s before chapter word | words + pauses | phrase onsets; caption 1–2 f before cut | beats (011, 022, 023) or slot grid (020, 027) |

All values are from §1–§8 and `stats.json`.

---

## 10. Exceptions and conflicts in the data

- **Entrance curve fit.** The 001 spec offers both `cubic-bezier(0.16,1,0.3,1)` and spring `{damping:27, stiffness:260, mass:0.7}` (both est.). The measured profile (≈150 px/f for 5 frames, then a stop by f10) is closer to a long linear-ish run with a late deceleration than to a pure expo. Both curves reproduce "settled by f10, no overshoot". Start the tween off-frame either way.
- **Counter curves.** 020's views counter is written as expo-out over 14 f; the 027 analyst measured the same template as easeOutQuart over 20 f and suggests re-checking 020. Kept as variants.
- **Card expand easing** is ease-in (007), "accelerating" (008) or ease-in-out (010). Length is 2 f@30 (008), 4 f@60 (007, 009) or 6 f@60 (010). Detail in `transition-system.md`.
- **Push-up length** is 0.13–0.17 s in 002, 003 and 031 but 0.25–0.5 s in 006 (60 fps, slower and in both directions).
- **Caption sync.** The house rule is visual leads; 038 lags systematically. Treat 038 as an outlier.
- **Hard-cut counts.** Shotlog `transition_out` labels overstate cuts in 003 and 034 ("cut (est.)" entries that were never close-checked). Use the digest-confirmed numbers (§6).
- **Prior-word grey and box colours** vary by reel. Those belong to the caption and colour guides; only their timing is used here.
