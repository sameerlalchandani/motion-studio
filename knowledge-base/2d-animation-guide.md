# 2D animation guide: flat and UI motion

How the reference reels build and animate their flat layer: redrawn interfaces, diagrams, charts and counters, connectors, legends, capacity grids, timelines, mono text, stamps and end cards. Caption mechanics are only touched where a 2D element depends on them. 3D sets and camera moves are in `3d-animation-guide.md`; word-to-frame timing is in `audio-synchronization.md`.

Values are at 1080×1920, 30 fps. 60 fps measurements are converted to seconds. Pattern IDs are the analysts' IDs (see `_build/family_*.md`); merged canonical IDs may differ.

---

## 0. Defaults

| Token | Value | Basis | Reels |
|---|---|---|---|
| Dark ground | #111111 (also #101010, #0A1219 navy, #1B1B16 warm in Claude UI) | measured | 019, 024, 026, 028, 036, 040, 041, 044 (#111111); 002, 021, 030, 042, 043 (#101010); 039 (#0A1219); 007–010, 017, 018, 020, 027 (#1B1B16) |
| Light ground | #F8F8F8–#FAFAFA | measured | 019, 024, 025, 026, 042, 043, 044 |
| Graph-paper grid | 60 px pitch, 1 px #181818 on #111111 | measured | 024, 044; faint grid on 019, 021, 026 (est.) |
| Stage band | 0.26–0.72 H (with narrator); 0.26–0.78 H full-width feathered panel (none) | measured | 001, 042, 043 |
| Stage label | uppercase, tracked ~0.12em, 18–30 px, white or #DADADA | measured/est. | 001 (28–30 px), 016 (18–19 px), 033, 037, 040, 041 (~24 px) |
| Mono face | JetBrains Mono-like | measured (visual) | 001, 011, 019, 022, 023, 025, 026, 036, 044 |
| Footnote | ~16 px grey #898989–#A8A8A8 | measured | 002, 014, 033 |
| Entrance | already at speed on frame 1, strong ease-out, no overshoot, 0.2–0.35 s, directional blur | measured | 001, 012, 016, 019, 033 |
| Ease-out curve | cubic-bezier(0.16, 1, 0.3, 1) (est. fit) | est. | 001 |
| Counter curve | expo-out for totals | measured | 001, 002, 016, 021, 031, 035, 036, 043, 044 |
| Overshoot | essentially never; exceptions: key preview balloon, command chip (5–10%), check chips (~4%), phone landscape rotate (~10°) | measured/est. | 002, 004, 007, 010, 024 |

**Implementation**
```ts
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EXPO_OUT = Easing.out(Easing.exp);
const enter = (f: number, s: number, d = 9) => interpolate(f, [s, s + d], [0, 1], {easing: EASE_OUT, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
// directional blur ∝ velocity: blurPx = Math.min(24, Math.abs(dx_per_frame) * 0.15)
```
- Grid: `backgroundImage: 'linear-gradient(#181818 1px, transparent 1px), linear-gradient(90deg, #181818 1px, transparent 1px)', backgroundSize: '60px 60px'` on #111111.

---

## 1. Redrawn interfaces (UI-REDRAWN-INTERFACE, ~33 reels)

Every real product is rebuilt, never screen-recorded: Google, Windows Settings, spec pages (001); iOS keyboard (002, 014); Instagram (003, 028, 040); Claude app and composer (007–010, 017, 018, 020, 027); WhatsApp-style chat (007–010); Claude Code terminal (011, 015, 039); GitHub (019, 031); Stripe dashboard, DevTools (026, 044); macOS Battery, Settings, Finder (037, 042); Steam, router admin (031); Alexa app (036); Jupyter (029); NLE timeline (039).

### 1.1 Rules seen

- Static, faithful layout; motion comes from **wrappers** (zoom, focus-dim, extract, promote) and from **state changes** (typing, toggles, counters), not from animating the UI's own chrome (001, 020, 027).
- Sourced redraws carry a footnote: "Redrawn from support.apple.com, iOS 27" (038), "Page 1 of the 1996 paper, redrawn" (006).
- The overlay UI persists across cuts (chat stack survives 4–5 B-roll cuts, 007, 010) and moves only when its beat changes.
- One light card can sit on a dark ground without a theme flip (031, router admin #FCFCFD, 904 px wide).

### 1.2 Component timings

| Component | Build / motion | Basis | Reels |
|---|---|---|---|
| App typing | 1 char/f with iOS key-preview popup per press; suggestion bar echoes the word; shift lights for capitals | measured | 020 (34 chars/32 f), 027 (35/35) |
| Composer typing VO | ~0.7–1 char/f, pauses with speech, resets to placeholder after send | measured | 017, 018 |
| Slash autocomplete | "/" → chip appears next frame → snaps to "/full-visual " 5–6 f later; matched prefix bolded | measured | 020, 027 |
| Send flight | prompt flies up-right into the sent bubble, keyboard drops, composer fades: 6–8 f | measured | 009 (6 f @60 = 0.1 s), 020, 027 |
| Generation | dark LED dot grid → tinted blocks → random blocks swap to the real image | measured | 007 (0.17 s), 008 (7–8 f), 009 (~0.18 s), 020 (~0.3 s), 027 (~0.45 s) |
| Card → full-bleed | 2 f (008), 4 f @60 (007, 009), 6 f @60 ease-in-out (010); stops at 76–79% W keeping app chrome (020, 027, 5–6 f) | measured | 007–010, 020, 027 |
| Chat bubble | scales from its tail 0.4–0.6 → 1 with fade, 4–9 f, ease-out, no overshoot; stack pushes up 193–200 px per reply | measured | 007, 008, 010 |
| Command chip | 0.3–0.35 → ~1.1 → 1 over ~0.2–0.35 s; exits shrinking 4–6 f, 1 f before the cut | measured / overshoot est. | 007, 009, 010 |
| Usage meter | card in 4–5 f; 0 → 47% over 16 f, slow start (CSS ease / ease-in-out), bars #2775D2–#2875D1 on #021E40 | measured | 008, 009, 010 |
| Key preview | balloon pops in 4 f with small back-out | measured | 002 |
| Share sheet | slides up (spring, damping 200), backdrop to 0.5 | est. | 014 and 15 other reels |
| Follow pill | Follow → Following cross-fade 4 f on the spoken "Follow"; tap prop lands 0.1 s before | measured | 003, 016, 021, 040, 041 |
| Error cascade | 4 dialogs ~3 f apart, ease-out pops | measured | 017, 018 |
| Doc sheet | cream sheet rises in 4 f, strong ease-out, prefilled | measured | 030 |
| Cube turn | step card turns as a cube face, 9–10 f, ease-in-out, used 8× | measured | 030 |

### 1.3 Brand-specific measurements

| Element | Value | Reels |
|---|---|---|
| Claude UI ground | #1B1B16 | 007–010, 017, 018, 020, 027 |
| Claude coral | #CE6C52 (also #D77351, #D97251, #D87858) | 011, 017, 018, 020, 022, 023, 027; 007–010 |
| Composer card | 798×182 px at 0.50 H, fill #252520, send #D36856, idle #494743 | 017 |
| Composer text | Inter/SF-like ~44 px, #F4F6F1, orange caret | 017, 020 |
| Chat outgoing / incoming | #005B4A / #1E2A32; outgoing right-aligned, 69% W (x 230–979) | 007, 008 |
| Credit label | bold sans title over italic serif "with Claude Code" (~26/24 px est.); title blurs in 4 f after the cut, byline 3 f later | 008, 009, 010, 020, 027 |
| Terminal | #090909 ground, #FBF8EF text, 26 px rows | 011 |

### 1.4 Wordless-proof variants

- **Code/render split** (UI-CODE-RENDER-SPLIT): render 0–57.5% H (022) or 0–59.4% H (023), editor below on #0F141A, see §8.
- **Prompt-result loop** in fixed slots, each ending on a views counter (020, 027).
- **Persistent step window** with "NN / 09" counter and a giant ghost numeral (~300 px, est.) in the card's corner (030).

**Implementation**
- Build each UI as a pure component with props for every value (`<ClaudeComposer text={typed} sending={…}/>`). Drive text by `text.slice(0, Math.floor((frame - s) * charsPerFrame))`.
- Card expand: `width = interpolate(f, [s, s+4], [0.48, 1], {easing: Easing.inOut(Easing.cubic)}) * 1080` (010 increments .04/.15/.19/.08/.05).
- Pixel resolve: render the target at block sizes [64, 32, 16, 8, 4, 1] px over ~8 f (`image-rendering: pixelated` on a downscaled canvas), random block order for the last two steps (008, 009).
- Overlay layer outside clip `<Sequence>`s so it never cuts.

---

## 2. Diagrams

The stage draws the real system literally (019, 026, 044) or as a physical metaphor grown from the real part (001, 012, 016). Flat diagram families:

| Diagram | Build and motion | Basis | Reels |
|---|---|---|---|
| Network wires + packets | orthogonal hairlines; green packets stream at constant speed; the routed payload is a white ring that flashes on arrival | measured | 019, 044 |
| Hit-signal chain | touch ring → zone flash (3 f) → dot up a hairline (3 f) → key lights → letter typed | measured | 002, 019, 037 |
| Hidden-layer overlay | invisible system drawn as a glowing overlay on the real UI, toggled on/off (off = linear fade; on = 3 f flash + ripple) | measured | 002, 038, 040 |
| Zone resize | target zone widens ~1.8× in 6 f, ease-out, neighbours squeezed | measured | 002 |
| Field arcs (flat) | SVG arcs, gold #F8E8B8 core / #887848 edge, control point bends toward the conductor over ~0.3 s | measured | 003, 023, 037, 041 |
| Readout row | mono values under nodes; rest values grey #9E9FA2, changed values white; decelerating count-down | measured | 003 |
| Path draw with comet | polyline draws with a bright ball head, ~10 f each; ~10 px stroke (est.) | measured | 014, 031, 043 |
| Ring buffer | slot row (0.05–0.95 W at 0.484 H), write pointer 2–3 f per slot, slot words glitch out in 5 f | measured | 036 |
| Nonce track | sequence slot + counter rolling +1 in 2 f | measured | 025 |
| ECG trace | flat line, spike on "pulse"; later log stacks 1→5 spikes | measured | 034 |
| Derivation chain | one-way chain of mono panels, ease-out slides, linear typing | est. | 025 |
| Exploded layers (flat) | two copies of a grid stacked, 1 px white hairlines at ~40% opacity projecting between them, 1 f column stagger | measured | 002 |
| VS split | colour-coded pair with VS badge; active side grows over 12 f (seesaw) | measured | 004 (overlay), 025, 035, 041 |

Rules: one hero diagram per beat (019, 029, 036); context behind it is dimmed (FX-FOCUS-DIM: 2–3 f linear, to ~35% or as low as luma 14 in 016).

**Implementation**
```tsx
// path with comet head
const p = interpolate(frame, [s, s + 10], [0, 1], {easing: Easing.inOut(Easing.cubic), extrapolateLeft:'clamp', extrapolateRight:'clamp'});
<path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} stroke="#E1DEDB" strokeWidth={10} fill="none"/>
// head: const pt = pathEl.getPointAtLength(p * pathEl.getTotalLength())  (measure once with getTotalLength via a ref or svg-path-properties)
// packets: offset_i = (frame * speedPx + i * gapPx) % length
```
- Focus dim: wrap non-active nodes in `opacity: interpolate(f,[s,s+3],[1,0.35])`.

---

## 3. Charts and counters

### 3.1 Counter easing carries meaning

| Curve | Use | Values | Reels |
|---|---|---|---|
| **Expo-out** (default) | a total or a revealed value | 001: 0.763 at f11/51, 0.9974 at f44; 035: remaining ×0.860/f (≈46 f); 043: ×0.66/f over 16 f; 036: ×0.7/f; 002: ×0.88/f over 20 f; 016: ×450 in 10 f; 044: 170→330 in 20 f | measured |
| easeOutQuart | views count | 20 f, 1−(1−k/20)^4 within 0.3% | measured, 027 (020 written up as expo-out over 14 f: re-check) |
| easeOutQuad | star counter | increments drop ~33/f linearly, 0→1,300+ in 20 f | measured, 031 |
| **Linear** | work in progress, live races, real-time | race counters at the true 5× ratio (001), 1.23 vs 0.41 %/f (012), +614/f translation (024), +1 KB/f (036), ROUND TRIP at 1.000 s/s (009), +0.47 °C/f (042) | measured |
| Ease-in-out / CSS ease | usage meter, possible-codes | 0→47% in 16 f (008, 010); 0→1,000 in 1.05 s (006) | measured |
| easeInOutCubic | render frames, stopwatch (F6 overlay) | 33–50 f | measured, 004, 013 |
| Log-scale | huge ranges | 288 K → 0.015 K on log10, 2 sig figs, ~2 s | measured, 006 |
| Raw data | price history | follows real values, wobbles included | measured, 021 |
| Event-rate ramp | singles, then ×2.6/f to the real rate | lands exactly on 50,000 | measured, 043 |
| Accelerating | stopwatch, viewer count | 0.01 → 0.13 s (044); 11 → 1,044 over 5 s (039) | measured |

024 states the rule outright: linear = in progress, ease-out = a total.

### 3.2 Counter display

- **Per-digit drum roll** with vertical blur on moving digits, settled digits sharp; digits land left to right, "1,000,000,000" in 0.33 s (019); combination wheels staggered 0.1–0.13 s (006). Views pills drum-roll and land with a bloom (015, 039).
- **Scramble-settle**: 5 random values over ~10 f, then the final (021); trailing digits scramble down to zeros as "208" unfurls to 208,000,000,000 in 10 f (043).
- **Unit escalation**: "$1.9" fixed while the unit rolls million → billion → trillion, 3–4 f per step (026).
- **Counter dip**: 34 → 0 over 6 f (ease-in) and back in 4 f on "tapped back" (037).
- **Format swap**: 39,209,613 → "39.2M views" in 1 f (013, overlay).
- Big stats: digit height 134 px "61.8" (021), 136 px mono "52" (019), "×450" 149 px tall, 479 px wide, #F6F8FB at 0.53 H (016). Small grey unit or caption under (021, 035). Gold coin icon #F6C337 beside a counter (035).

### 3.3 Bars and lines

| Chart | Build | Basis | Reels |
|---|---|---|---|
| Bar chart | bars and labels share one expo-out progress, ~11–51 f; final ×N stamp after | measured | 001, 012 (to 9.0 in ~11 f), 016, 042 |
| Unit-block histogram | red unit blocks; year label rolls straight into the total | measured | 019, 025 |
| Line chart | draws in 14 f with a glowing head and gradient fill | measured | 031 |
| Line rider | the product rides the head of its price line, leaving ghost copies, 2.7 s, raw data | measured | 021 |
| Span-width bar | width = time span, height = amount, expo-out | measured | 021, 044 |
| Scatter → scree | axes fade, bars rise ~1 f stagger, legend pills ride onto bars, 0.94 s | measured | 029 |
| Nested time scale | year → day → hour → minute bars, each projected from a tick, ~8 f per level | measured | 026 |
| Split race | split screen with paired counters landing the payoff | measured | 006, 044 |

Data scenes carry a grey source footnote (001, 012, 016, 021, 036, 038). The caption speaks the rounded figure; the stage shows the exact one (015, 028).

**Implementation**
```ts
const v = interpolate(frame, [s, s + 30], [0, target], {easing: Easing.out(Easing.exp), extrapolateLeft:'clamp', extrapolateRight:'clamp'});
const label = Math.round(v).toLocaleString('en-US'); // style: fontVariantNumeric: 'tabular-nums'
const quart = (k: number, n = 20) => 1 - Math.pow(1 - Math.min(k / n, 1), 4);
// drum roll digit d: translateY = -(value % 10) * digitH within overflow:hidden; blur = |dv/df| * 0.6 px (est.)
// bar: height = progress * maxH * (v / vMax), progress shared with the label
```

---

## 4. Connectors and leaders (TXT-LEADER-CALLOUT, 22 reels)

| Property | Value | Basis | Reels |
|---|---|---|---|
| Order | line draws first, label follows | measured | 002, 003, 023, 035, 038, 041 |
| Line draw | 2–5 f | measured | 002 (~5 f), 023 (2 f), 032 (~3 f), 035 (2–3 f) |
| Label | blur-in over 2 f, 0–4 f after the line | measured | 002, 003 (4 f after, 60 fps), 032, 035, 041 |
| Label type | tracked uppercase, white, 18–26 px; grey sentence-case sub-line under it | measured/est. | 033, 037, 040, 041 ("PLASTIC CASE" 25 px bbox) |
| 3-line label | role / real part / metaphor (PROCESSOR / Core Ultra 7 255HX / the brain), 261 px wide, lines 22–25 px, #DADADA over #ADADAD, built line by line on words | measured | 012 |
| Exit | 3 f blur | measured | 032 |
| Timing | lands on its spoken noun, 0–3 f after (033) or 0–2 f before (037) | measured | 033, 037, 041 |
| Variants | text-first, then line over 4 f (016); label renames on the same leader with a 2 f gap (035); label swaps in place for comparisons (AIR → DENT, 350 PSI → 35 PSI) (033, 038); labels anchored to a 3D point ride with it (006) | measured | 016, 033, 035, 038, 006 |

Other connector types:
- **Projection hairlines** between exploded layers, 1 px white ~40% opacity, 1 f stagger by column (002).
- **Tethers**: a badge pops out of its host and floats on a hairline (OBJ-STICKER-POPOUT, 001, 012, 024, 028).
- **Cables as transport**: a file rides a drawn cable into a device (gold cable drawn in 4 f, chips ride it ~4 f apart) (024, 038, 040).
- **Code on a trace**: hex rows ride a copper PCB trace into a chip that turns gold (040).
- **Arcs**: ledger arc draws in 6 f, then the $20 chip rides it over 22 f, ease-in-out (026); latency arc between two sites (019, 044).
- **Read beam**: comet line from reader to document over 18 f, then line-by-line highlight at 2–3 f per line (012).

**Implementation**
```tsx
const line = interpolate(frame, [s, s + 3], [1, 0], clamp);          // strokeDashoffset
const lbl = interpolate(frame, [s + 3, s + 5], [6, 0], clamp);        // blur px
<path d={leader} pathLength={1} strokeDasharray={1} strokeDashoffset={line} stroke="#FFFFFF" strokeWidth={1.5}/>
<div style={{filter:`blur(${lbl}px)`, opacity: lbl < 6 ? 1 : 0, font:'600 24px Figtree', letterSpacing:'0.12em', textTransform:'uppercase'}}>PLASTIC CASE</div>
```
- Place labels away from the hero, top-left or bottom-left, off the bottom zone (012). For 3D anchors, project the anchor each frame and offset the label up-right (006).

---

## 5. Legends and colour-as-meaning

Colour is a legend, set once and reused across caption, stage and UI.

| Reel | Legend | Values |
|---|---|---|
| 001 | spec-string tokens reused as ticks, timeline, gens | tier #59F58D, generation #F6CB44, rank #D27CF9, suffix #EE4761, dash #8A8A8A, base #F2F2F2 (measured) |
| 012 | keyword box tinted per entity, matching buildings, die regions, beams | CPU stroke ~#B888E8 / fill ~#281838; GPU ~#88B828 / ~#182808; RAM ~#E8C858 / ~#282808; negative ~#E84868 / ~#280808; neutral ~#4878D8 / #081828 (measured, 16-level bins) |
| 029 | PC pills docked top-left as a persistent key; class colours | PC1 blue ~#3898C8–#4898D8, PC2 orange #E87818, PC3 green; cats orange vs dogs blue (measured) |
| 031 | player colours carried through labels, pins, controllers | P1 #3878D8, P2 #D8A848 (measured) |
| 041 | **cumulative legend**: 11–12 px rows bottom-left at 0.855 H, added as each colour first appears | copper = electricity, gold = field, green = reply, orange = heat (measured position) |
| 019 / 026 / 044 | status colours; rail dots turn red when the story turns | green done, orange in progress, red incident (019); orange ours / blue cold / crimson attack #780838 / #B82858 (044) |
| 024 | lock-in vs translated | Nintendo red, Metal green, yellow highlighter |

Single-accent rule for "invisible" things: gold (002, 014, 038, 040), lime #D8F898 (034), blue for air (033), amber for current (037), lilac for light (043), magenta for the wave (006). Red only for waste or failure (012). The colour is declared on screen: "Signal shown in gold, invisible to the eye" (040), "Current shown in amber, invisible to the eye" (037), "Pulse shown in green" (034).

Region tint: die regions fade to legend colour as they are named, opacity 0 → 0.8 over 4–6 f on the word (012, 038, 044).

**Implementation**
```ts
export const legend = { cpu: {stroke:'#B888E8', fill:'#281838'}, gpu: {stroke:'#88B828', fill:'#182808'}, ram: {stroke:'#E8C858', fill:'#282808'}, bad: {stroke:'#E84868', fill:'#280808'}, neutral: {stroke:'#4878D8', fill:'#081828'} };
```
- Pass `legendKey` per caption keyword so the keyword box takes the entity colour (012, 029).
- Cumulative legend: `rows.filter(r => frame >= r.firstUseF)`, each row 2 f blur-in, 11–12 px, at x 48, y ≈ 1642 (0.855 H).

---

## 6. Capacity grids and unit grids

| Grid | Build | Basis | Reels |
|---|---|---|---|
| Capacity desk | 4×4 grid on a tilted plane with GB ruler and traffic-light fill bar; desk 830×817 px at x 0.12–0.88 W, y 0.28–0.71 H; items drop in 4 f + ripple; compress = frost 6 f + pack 6 f; drawer slides out 4 f; thumbnails file in at 3 f stagger | measured | 016 (also 044) |
| Slot grid fill | empty outline slots fill one by one with badges on their word timestamps | est. | 001, 017, 018, 021, 024, 028 |
| Unit waffle | 10×10 tray where one chip = 1%; random fill; regroups into owner rows with a sweep tally | measured | 021 |
| Ghost slot | absence drawn as a red ghost slot that a dropped "0" fills (6 f ease-in fall, squash, ring) | measured | 012 |
| Tile flip wave | dark tiles cover a screen in 10 f, flip diagonally from top-left in sync with a linear counter; unconverted tiles stay dark to match the footnote (16,266 of 16,268) | measured | 024 |
| Doubling light-up | cells light as a doubling counter runs 1 → 1,024 in 0.95 s | measured | 006 |
| Video wall subdivide | frame steps 1 → 2×2 → 3×3 → 4×4 in 1 f hard swaps, 0.33–0.37 s apart, on "as many as" | measured | 007–011 |
| QA frame grid | thumbnails get checks; red "flickers" pill turns green on "before"; "frames checked" 0 → 4,714 over ~20 f | measured | 015, 030 |
| Load gauge | vertical pill with traffic-light fill | est. | 016 |

Traffic-light colours (est.): green ~#2ED573, yellow ~#E0B030, red ~#E03030 (016).

**Implementation**
- Desk: CSS 3D plane `transform: perspective(1200px) rotateX(50deg)` with a 4×4 CSS grid; cards placed by index; fill bar colour by threshold `<50% green, <85% yellow, else red` (016 spec).
- Wave flips: `delay_i = (row + col) * 1` f; each tile `rotateY 0→180` over 4 f; counter linear and locked to `tilesFlipped`.
- Wall subdivide: `n = [1,2,3,4][step]`, step advances on word frames; hard swap (no tween).

---

## 7. Timelines and progress

| Element | Build | Basis | Reels |
|---|---|---|---|
| Tick timeline | ticks + sliding marker (~18 f, ease-in-out cubic) + span bracket drawn with pathLength | est. | 001, 021, 025, 036 |
| News pins | news cards rise and pin to year ticks, ease-out | est. | 025 |
| Window → day sliver | live buffer window zooms out into a sliver of a one-day timeline | est. | 036 |
| Calendar tear-off | ~2 days X'd per frame; months tear off and fall onto a pile in ~3 f; step counter rolls | measured | 043 |
| Day–night orbit | sun/moon orbit the pin, gold arc fills elapsed time, grade steps white → peach → purple in ~4 f, hours counter climbs | measured | 040 |
| NLE timeline as stage | 3-track editor, playhead fixed at x 0.5, zone 0.30–0.70 H; rewind scrub 7 f with horizontal blur while timecode races; gold range bracket; tracks fill per spoken verb | measured | 039 |
| Chapter rail | persistent rail at y 536–602 (0.28–0.31 H), x 50–998; mono uppercase labels ~11 px; active label turns brand colour on the frame its chapter word appears; stat on the right; later unfolds into the recap table | measured | 019, 026 (#6848F8), 044 (#E85818, orange progress hairline) |
| Step dashes (F6 overlay) | 5 dashes 44×8 px, 14 px gaps, active #FCFCFC, inactive #4C4C49, under a chapter pill at 0.126 H | measured | 013 |
| Pipeline stepper | done / active / pending phases (done #8CA091, active #DFCEC6 with dot) | measured | 011 |
| Render progress | S-curve 1, 7, 21, 46, 73, 89, 97, 99, 100% every 2 f, then green | measured | 030 |
| Prop time meter | coffee cup at 0–0.24 W, 0.66–0.76 H drains across the reel and refills for the loop | measured | 030 |

**Implementation**
```tsx
<ChapterRail y={536} h={66} x0={50} x1={998} chapters={['SHIP','REACH','RUN','WARM','DATA','ATTACK']} activeIndex={idx(frame)} accent="#E85818" stat={stat(frame)} />
// render once in a top overlay layer above all scene Sequences; idx changes on chapter-word frames
```
- Render S-curve: `p = 1 / (1 + Math.exp(-10 * (t - 0.5)))` over 16 f (fits 030's sequence, est.).

---

## 8. Mono text builds

| Build | Speed / timing | Basis | Reels |
|---|---|---|---|
| Spec string extract → morph → colour → dock | name extracted and scaled while its card sinks (f315–324); sans→mono morph 3 f; sheen 6 f; token colour-in 2 f stagger; gaps open 9 f; dock to header 15 f | measured | 001 |
| Spec string type | JetBrains Mono Bold ~110 px (cap 80 px); 8 px underline per token in its colour | measured | 001 |
| Typewriter + cursor | 1.3 chars/f | measured | 002 |
| Chart header typed | ~1 char/f | measured | 021 |
| Terminal | 2–2.6 chars/f (031, 039); prompt 1.6 chars/f with white block cursor, wraps without scrolling (011) | measured | 011, 031, 039 |
| Agent log | one row per ~3 f; after 8 rows the oldest collapse into "+N more agents"; token counts tick every frame | measured | 011 |
| Hex / keys | 4–6 chars/f with trailing glyphs fading in (025); 1 char per 2 f (040) | measured | 025, 040 |
| Cipher sweep | plaintext → hex left to right ~2 chars/f with a scrambling boundary glyph; reflows; "AES-256" lands in header | measured | 026 |
| Code editor burst | 20–35 chars/f from a blank line 1; active-line maroon band walks down 1 line per 4–6 f with auto-scroll; new file ~0.2 s after each render scene change; mono 24–26 px, line pitch 37.6–37.7 px, #CCCFD6 on #0F141A, pink keywords, yellow strings | measured | 022, 023 |
| Script typing | 5–8 chars/f with red block cursor | measured | 030 |
| Notebook | 1 char per 1–2 f with a 14 f hesitation after `pca.` | measured | 029 |
| Split-flap | letters scramble and settle with ~2 f left-to-right stagger | measured | 044 |
| Letter-drop title | one letter per frame, each falling slightly with blur, 10 f | measured | 030 |
| Acronym header | grows word by word with the VO; initials bold #E8E8E8, rest regular grey, ~32 px at 0.300 H | measured | 029 |
| Prompt disintegrate | chrome fades 3 f, glyphs scatter into gold flecks over 12–15 f | measured | 017, 018 |

**Implementation**
```tsx
const tokens = [{t:'i7', c:'#59F58D'}, {t:'-', c:'#8A8A8A'}, {t:'13', c:'#F6CB44'}, {t:'700', c:'#D27CF9'}, {t:'H', c:'#EE4761'}];
tokens.map((k, i) => <span style={{color: interpolateColors(frame, [s + 2*i, s + 2*i + 2], ['#F2F2F2', k.c]), font: '700 110px "JetBrains Mono"', marginLeft: interpolate(frame, [g, g + 9], [0, 18], {easing: Easing.out(Easing.cubic), ...clamp})}}>{k.t}</span>);
// typing: text.slice(0, Math.floor((frame - s) * cps)); cursor opacity = Math.floor(frame / 15) % 2 (0.5 s blink, 013)
// scramble: for f < settleF, show seeded random digits with magnitude * (1 - t)^2; then the final string
```

---

## 9. Stamps and verdict tags

| Element | Motion | Look | Basis | Reels |
|---|---|---|---|---|
| Stamp slam (×N multiplier) | scale 2.6 → 1 in 3–4 f, expo-out, no overshoot; ring expands over 4–5 f | tilted −12° (001), −20° (012); "4.8x", "2.6x" | measured | 001, 012 |
| Red X slam | oversize → 1× in 4 native f (60 fps) with red glow, on "useless" | red | measured | 006 |
| Logo slam | falls in oversized and blurred, RGB split, shock ring and rays, ~9 f | — | measured | 028 |
| Status stamp tag | slides in from the right with blur in 4 f, no overshoot; one after every beat (IN LIBRARY, NEW MOD, PLAYABLE NOW, FULL CAMPAIGN) | tilted outlined pill; stroke ~#98B8E8, fill #1D2764, text #C9DBF8; ~300×60 px (est.) | measured | 031 |
| Negation tag (F6 overlay) | translateX −200 → 0, blur 10 → 0 over 4–5 f | rotate −8°, red ~#E5484D (est.) | measured | 013 |
| Check chips | 3–4 f fade, ~4% overshoot, stacking | green | measured | 004, 013, 019, 025 |
| Strike + X | red strike wipes in 4 f, circled X pops in 2 f | red | measured | 031 |
| Negation strike | red line through a row of identical copies in 5 f on "template" | red | measured | 028 |
| Seal slap | pills slap onto corners in 3 f each, 3 f stagger | brand red | measured | 024 |
| Verdict flags | red "flickers" pill → green on "before"; JUMP flag on "frame", FIXED on "before" | red/green | measured | 015, 039 |
| Verify row | devices stamp valid/invalid chips, ease-out pops | green / red | est. | 025 |
| Accent colours | highlighter #F8E868, check green #38E848 | | measured | 030 |

**Implementation**
```tsx
const sc = interpolate(frame, [s, s + 3], [2.6, 1], {easing: Easing.out(Easing.exp), ...clamp});
const ringR = interpolate(frame, [s + 4, s + 8], [70, 220], clamp), ringO = interpolate(frame, [s + 4, s + 8], [0.6, 0], clamp);
<div style={{transform:`scale(${sc}) rotate(-12deg)`, opacity: interpolate(frame,[s,s+1],[0.4,1],clamp)}}>4.8x</div>
<circle r={ringR} stroke="rgba(255,255,255,0.5)" strokeWidth={2} opacity={ringO} fill="none"/>
// status tag: translateX 60→0, blur 6→0, opacity 0→1 over 4 f with easeOutCubic, rotate(-8deg)
```
- Land the slam on the spoken number (001 "five", 012 "smoothly").

---

## 10. CTA end cards

### 10.1 Comment-keyword card (TXT-CTA-KEYWORD-ENDCARD; 007–011, 017, 018, 020, 022, 023, 027)

| Element | Value | Basis |
|---|---|---|
| Ground | #1B1B16 (011: black header band) | measured |
| Asterisk | coral, 117–120 px, centre x ≈ 538, y 0.12–0.19 H | measured (008, 020, 022, 023, 027) |
| "Comment" | white bold, 67–69 px line / cap (011: 58 px cap; 022: ~90 px) | measured |
| Keyword | "FOLDER" in coral #CE6C52 (017, 018, 020, 022, 023, 027, 011) or #D77351 / #D97251 (007–010); heavy grotesk with curly quotes; 140–146 px tall; 709 px (66% W, 008/023) to 970 px (90% W, 020/022/027) wide; 011 at 78% W | measured |
| Sub-line | "to get the link" white bold (~46–85 px; 018 as a 32% W pill) | measured/est. |
| Build (music reels) | stagger blur-ins ~3 f per line: asterisk + "Comment" f0–2, keyword f2–5 with slight rise, sub-line f7–9 | measured (020, 027, 022, 023) |
| Build (VO reels) | each line blurs in on its spoken word (keyword over 4–5 f, blur ~10–12 px → 0, scale 1.06 → 1); "Comment" may lead its word by 2 f–0.25 s | measured (008, 009, 010, 018) |
| Caption | drops to 0.83–0.86 H under the headline | measured (007, 008, 009, 010) |
| Proof row | two thumbnails at 0.44–0.78 H (010) or a carousel: cards fade in dark, centre card pixel-resolves first, sides 2–4 f later, views pills last, then linear right-to-left drift ~0.13 W/s; centre card larger | measured / drift est. (020, 022, 023, 027) |
| Entry | dip-and-fade ~0.1 s (009), hard cut (022, 023), mark docks into the emblem slot at 0.2× (018) | measured |
| Exit | none; holds; often loops to frame 0 (017, 018, 028) | measured |

### 10.2 Follow / share (15+ reels)

Sequence: pull-out of the scene into a redrawn Instagram reel player (CAM-PULLOUT-INTO-UI, 0.1–0.27 s, 003, 040, 041); tap prop lands 0.1 s before "Follow" (003, 016); Follow → Following cross-fade 4 f on the word (UI-FOLLOW-ENDCARD); share sheet slides up (UI-SHARE-SHEET-SEND). Variants: the reel's own diagram becomes the post (035, 041); the share whips to the recipient doing the habit (038); profile header end card with stats and top reels (030, 037, 039, 044).

### 10.3 Comment → DM fulfilment (024, 025, 028, 031, 039)

The comment composer types the keyword at ~1 char per 2 f with key balloons (028, 039); a DM banner drops in with the promised items (both covers, both repo links) as the VO says "I'll send you…" (024, 031).

**Implementation**
```tsx
<AbsoluteFill style={{background:'#1B1B16'}}>
  <Asterisk size={120} color="#CE6C52" style={{top: 238}}/>
  <Line at={s}     text="Comment"          style={{font:'800 69px Figtree', color:'#fff', top: 420}}/>
  <Line at={s + 2} text="“FOLDER”"          style={{font:'900 144px Figtree', color:'#CE6C52', top: 520}} rise={12}/>
  <Line at={s + 7} text="to get the link"  style={{font:'800 56px Figtree', color:'#fff', top: 690}}/>
  <ReelCarousel top={0.50*1920} bottom={0.75*1920} driftPxPerS={0.13*1080}/>
</AbsoluteFill>
// Line: blur(10→0) + opacity(0→1) over 3–4 f from `at`
```
- Total CTA length: 1.9–2.7 s for comment cards (007–010, 017, 018, 028), 3.3–5.2 s for Follow + share (see audio guide §9.2).

---

## 11. Honesty layer (footnotes, disclosures)

- **Source footnote**: tiny grey, under data/UI scenes; e.g. "LocalScore", "stripe.com/newsroom", "Apple, Find My security" (001, 012, 026, 040; 26 reels in total).
- **Disclosure note**: "Illustrative", "Magnified illustration", "Values illustrative", "Colour added", "Not to scale", "Sped up", "Signal shown in gold, invisible to the eye". Position varies: top-left x 49, y 238 (12.4% H), 16–18 px #8E8E8E (014); bottom-left 0.80–0.86 H (033 at 0.804 H #A8A8A8, 030 at 0.839 H #6F6E70 with ~20 px cap); bottom-right (035).
- **Serif citation blocks** for papers and quotes: white serif top-left at ~0.27–0.33 H (034); quote card is the reel's only serif (021); collapses into a source pill (021).
- 019, 028, 042, 043 have no footnotes; there the platform UI or the news card itself is the citation.

**Implementation**
- `<Footnote>` at `left: 48, top: 1544 (0.804 H)`, 16–18 px, `color: '#8E8E8E'`, fades 3 f with its scene. Change text per scene.

---

## 12. Using the free bottom zone

The narrator band (0.72–1.0 H) is free. In reels without him the refs used it for: stage extension to 0.78 H (015, 042, 043 feathered band); persistent props (030 coffee cup 0.66–0.76 H); footnotes and legends (030 0.839 H, 033 0.804 H, 041 0.855 H); odometer at 0.717 H (033); end-card captions at 0.83–0.86 H (007–010); phones and profile grids bleeding to the bottom edge (017, 018); controller phone docked bottom-left 0–0.4 W, 0.5–1.0 H (034). Several reels leave the lower 25–30% empty on the CTA card (022, 023, 028).

**Implementation**
- Default stage band 0.26–0.78 H (y 499–1498). Footnote/legend row at 0.80–0.86 H.
- **[studio recommendation]** Instagram's caption, handle and action buttons cover the bottom ~20% and the right edge. Keep critical diagrams above y ≈ 1536 (0.80 H) and keep the right 120 px clear below 0.55 H; footnotes in 0.80–0.86 H may be partly covered.
