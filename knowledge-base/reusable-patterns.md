# Reusable patterns

234 canonical animation patterns merged from 463 per-reel specs (44 reference reels). Reference-derived only. Full machine-readable specs live in `patterns/*.json`, and the search index is `style-index.json`.

Tiers: **core** (house grammar, 8+ reels) · **common** (3–7) · **signature** (1–2, distinctive) · **rare** (narrow/one-off).

## Captions

### CAP-KEYWORD-SELECT-BOX — Figma-style selection box (2 corner handles) drawn around the keyword
*core · 36 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Figma-style selection box (2 corner handles) drawn around the keyword
2. **Reference videos:** 001, 002, 006, 007, 012, 019
3. **Timestamps:** 001 @ 6.83–6.97 (base spec, measured: handles, stroke draw, fill over 4 frames); 012 @ 9.17–61.0 (legend-colour variant: box tinted per entity (CPU purple, GPU green, RAM gold, bad red)); 007 @ 4.02–6.70 (light-palette box (pale blue fill) on white footage); 006 @ 0.00–3.77 (usage log, shot 1 (F3-PHOTOREAL-CAMERA-JOURNEY)); 019 @ 0.00–2.13 (usage log, shot 1 (F2-CHAPTER-FLIP-SYSTEM))
4. **Description:** The keyword of each phrase (usually one) gets a near-square rectangle with a thin stroke and two circular handles at top-left and bottom-right only, like a selected text layer in Figma. Handles appear first, the stroke draws from the top-left, then the fill lands. The keyword stays white even after later words become active, so the argument's key noun or number keeps glowing for the rest of the phrase. With a legend, the box takes the colour of the matching stage entity and the caption becomes a live legend for the diagram. *When:* The one noun or number per phrase that carries the argument. Use the legend-colour variant whenever the stage has colour-coded entities (CPU vs GPU, good vs bad) and the spoken word names one of them.
5. **Animation sequence:** keyword blurs in with CAP-WORD-BLUR-IN (frame 0) → +2…+3 f: two handle dots appear at 0.4 scale → +3…+4 f: handles at full size; stroke draws from the top-left (dashoffset perimeter→0) over ~2 f → +5…+6 f: fill opacity 0→1; box holds until the phrase clears → legend variant: the stage element of the same colour lights 0.1–0.3 s after the box
6. **Duration / easing:** 0.1–0.13 (4 frames at 30 fps) s · linear draw over 4 frames (step-like)
7. **Visual requirements:** Default dark palette: fill #081528, stroke #4375CD ~2 px, handles 10–12 px circles light-blue fill. Padding ~6×3 px around the word bbox, near-square corners. Light palette: fill #D8E8F8, stroke #3878C8. Legend palette defined once per reel and shared with the stage.
8. **Reproduction:** Remotion: absolutely positioned SVG over the keyword's measured bbox inflated by 6×3 px. Let t = frame - (keywordStart + 2). t 0–1: handle circles r = interpolate(t,[0,1],[4,6]); t 1–3: rect strokeDasharray=perimeter, strokeDashoffset = interpolate(t,[1,3],[perimeter,0]); t>=3: fillOpacity = interpolate(t,[3,4],[0,1]). Colours from theme map: {neutral:{stroke:'#4375CD',fill:'#081528'}, cpu:{stroke:'#B888E8',fill:'#281838'}, gpu:{stroke:'#88B828',fill:'#182808'}, ram:{stroke:'#E8C858',fill:'#282808'}, bad:{stroke:'#E84868',fill:'#280808'}, light:{stroke:'#3878C8',fill:'#D8E8F8'}}. Keep the keyword's text colour at #FFFFFF regardless of active state.
9. **Implementation params:** `{"legend": "neutral | <entity key>", "legendMap": "{key: {stroke, fill}}", "delayFrames": "2–3", "drawFrames": 4, "padPx": [6, 3], "strokePx": 2, "handleDiameterPx": "10–12", "handles": "top-left + bottom-right"}`
   Basis: measured · Aliases: CAP-KEYWORD-LEGEND-COLOUR

### CAP-WORD-BLUR-IN — Karaoke caption: word-by-word blur-in, active word bold white, earlier words dim
*core · 34 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Karaoke caption: word-by-word blur-in, active word bold white, earlier words dim
2. **Reference videos:** 001, 002, 003, 006, 007, 024
3. **Timestamps:** 001 @ 0.20–1.07 (base spec, measured: 1 blur frame at 30 fps, instant re-centre); 006 @ 5.53–5.60 (first top-band phrase after the low-band opening (60 fps)); 024 @ throughout (same system on light/dark flipping grounds, see CAP-LIGHT-BG-INVERT); 007 @ 0.00–3.98 (usage log, shot 1 (F4-UI-PRODUCT-PROMO)); 002 @ 0.00–3.53 (usage log, shot 1 (F1-DARK-STAGE-EXPLAINER))
4. **Description:** The house caption. One spoken phrase of 1–5 words (max 2 lines) sits centred in a fixed top band. Each word mounts on its spoken onset with a single blurred frame, then goes sharp. The word being spoken is bold white; every earlier word in the phrase drops to a regular-weight mid grey, so the eye always lands on the current word. The line re-centres instantly (no tween) each time a word is added. It is the reading spine of every narrated reel and leaves the stage below free for the visual. *When:* Every narrated reel (F1–F4). Default caption whenever there is a voiceover; skip only in music-only template demos (F5).
5. **Animation sequence:** word onset −2…0 f: word mounts at blur(6px), opacity 0.7; the whole line snaps to its new centred layout → +1 f: word sharp, opacity 1, weight 700, #FFFFFF; the previously active word drops to weight 400, #6E6E6E → repeat per word; a keyword gets CAP-KEYWORD-SELECT-BOX 2–3 f after its blur-in → phrase end: hand off to CAP-PHRASE-CLEAR
6. **Duration / easing:** 0.033 per word (1 blur frame at 30 fps; 1–2 frames at 60 fps) s · step (no tween on the blur or the re-centre)
7. **Visual requirements:** Figtree (closest match) or Inter. 64–68 px at 1080 width ('because' ascender-to-baseline 52 px, 272 px wide). Active word Bold #FFFFFF, prior words Regular #6C6C6C–#6E6E6E (measured p95 luma 108). Centred x, centre y ≈358 px (0.186–0.188 H). Word gap 0.25 em. Dark ground; on light grounds switch to CAP-LIGHT-BG-INVERT, on bright footage add CAP-SCRIM-BAND.
8. **Reproduction:** Remotion: <Caption words={[{text, startFrame, keyword?, icon?, legend?}]} />. Render the current phrase's visible words (startFrame <= frame) as a centred flex row, gap 0.25em, flex-wrap, maxWidth ~900 px, no layout transition. For each word t = frame - startFrame: t==0 -> style {filter:'blur(6px)', opacity:0.7}; t>=1 -> {filter:'none', opacity:1}. Active word = last visible word: fontWeight 700, color '#FFFFFF'; others fontWeight 400, color '#6E6E6E'. Position: absolute, top = 0.188*1920 - lineHeight/2. Feed startFrame from word-level timestamps (whisper), shifted 0–2 frames early.
9. **Implementation params:** `{"words": "[{text, startFrame, keyword?: bool, icon?: string, legend?: string}]", "bandY": 0.188, "fontSizePx": 66, "activeColor": "#FFFFFF", "priorColor": "#6E6E6E", "blurPx": 6, "blurFrames": 1, "leadFrames": "0–2", "maxWordsPerPhrase": 5, "maxLines": 2, "theme": "dark | light"}`
   Basis: measured

### CAP-PHRASE-CLEAR — Phrase exit: whole line greys for 1 frame, 1–2 blank frames, next phrase starts
*core · 22 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Phrase exit: whole line greys for 1 frame, 1–2 blank frames, next phrase starts
2. **Reference videos:** 001, 007, 019, 032
3. **Timestamps:** 001 @ 1.70–1.80 (measured: f51 all grey, f52–53 blank, f54 next word blurred); 001 @ 7.37–7.43 (same, keyword box greys with the line); 007 @ 6.72–8.13 (usage log, shot 3 (F4-UI-PRODUCT-PROMO)); 019 @ 3.17–5.20 (usage log, shot 3 (F2-CHAPTER-FLIP-SYSTEM)); 032 @ 10.60–21.50 (usage log, shot 3 (F3-PHOTOREAL-CAMERA-JOURNEY))
4. **Description:** How a karaoke phrase leaves. On its last frame the whole line, including the active word and the keyword box, drops to grey. Then the band is empty for 1–2 frames, and the first word of the next phrase blurs in. The micro-gap makes each phrase read as a separate thought without any animated exit. *When:* At every phrase boundary of CAP-WORD-BLUR-IN. Also clear 2–6 frames before a hard picture cut so the caption doesn't straddle it.
5. **Animation sequence:** phraseEnd−1: every word (and the keyword box stroke/fill) set to #6E6E6E → phraseEnd … phraseEnd+1: band renders nothing → phraseEnd+2 (or +1): first word of the next phrase at blur(6px)
6. **Duration / easing:** 0.067–0.1 (1 grey frame + 1–2 blank frames at 30 fps) s · step
7. **Visual requirements:** None beyond CAP-WORD-BLUR-IN.
8. **Reproduction:** Remotion: in the Caption component, if frame === phraseEnd-1 force all word colours to '#6E6E6E' (and the box to its grey); if phraseEnd <= frame < nextPhraseStart render null. Schedule nextPhraseStart = max(nextWordOnset - 2, phraseEnd + 1).
9. **Implementation params:** `{"greyFrames": 1, "blankFrames": "1–2", "greyColor": "#6E6E6E", "preCutClearFrames": "2–6"}`
   Basis: measured

### CAP-INLINE-EMOJI-ICON — Colour emoji inline before a concrete keyword in the caption
*core · 17 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Colour emoji inline before a concrete keyword in the caption
2. **Reference videos:** 002, 003, 006, 014, 015, 024
3. **Timestamps:** 002 @ 2.87 (thumbs-up before 'thumb', then select box builds); 003 @ 0.25 / 11.0 / 32.0 (phone, lightning, droplet; icon stays full colour after the word dims); 006 @ 15.0 / 45.7 (suitcase, eyes); 015 @ 11.23–13.37 (usage log, shot 8 (F4-UI-PRODUCT-PROMO)); 024 @ 36.47–43.40 (usage log, shot 13 (F2-CHAPTER-FLIP-SYSTEM))
4. **Description:** A small colour emoji sits in the caption line directly before a concrete noun and arrives in the same frame as its word's blur-in. It keeps full colour after the word dims. It gives a picture to the noun for a split second at no layout cost. *When:* Concrete, picturable nouns (phone, book, rain, suitcase). Max one per phrase; never on abstract words.
5. **Animation sequence:** frame 0: icon + word mount together at blur(6px) → +1 f: both sharp; the word follows normal dim rules, the icon stays full colour → if the word is also the keyword, the select box builds around the word only, 2–3 f later
6. **Duration / easing:** 0.033 s · step (shares the word's blur-in)
7. **Visual requirements:** Apple-style (or Noto) colour emoji at ~0.8–0.9 em, ~45–55 px tall at 1080 w; gap ~12 px before the word.
8. **Reproduction:** Remotion: caption token {text, icon}. Render <span style={{display:'inline-flex',alignItems:'center',gap:12}}><img src={emojiPng(icon)} style={{height:'0.85em'}}/>{text}</span> and apply the word's blur/opacity keyframes to the whole span; exclude the img from the dim colour.
9. **Implementation params:** `{"icon": "emoji char or asset", "sizeEm": "0.8–0.9", "gapPx": 12, "maxPerPhrase": 1}`
   Basis: mixed

### CAP-LIGHT-BG-INVERT — Caption palette inverts to dark-on-light over light grounds
*core · 9 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Caption palette inverts to dark-on-light over light grounds
2. **Reference videos:** 007, 010, 019, 024
3. **Timestamps:** 007 @ 4.02–6.70 (measured palette on a white clip; switches on the clip's first frame); 019 @ 2.13–3.17 (usage log, shot 2 (F2-CHAPTER-FLIP-SYSTEM)); 010 @ 3.65–6.25 (usage log, shot 3 (F4-UI-PRODUCT-PROMO)); 024 @ 10.40–12.80 (usage log, shot 6 (F2-CHAPTER-FLIP-SYSTEM))
4. **Description:** The same karaoke caption with its palette flipped for light grounds: active word near-black, prior words mid grey, keyword box pale-blue fill with a blue stroke. The swap happens on the first frame the light ground shows, with no transition, so the caption never loses contrast through a theme flip. *When:* Any shot whose ground is light (#F8–#FAFAFA chapter grounds in F2, white product clips in F4). Drive it from a per-shot luminance flag.
5. **Animation sequence:** cut / theme-flip frame: caption tokens switch to the light palette in the same frame → keyword box builds in the light palette as usual
6. **Duration / easing:** 0 (instant swap) s · instant
7. **Visual requirements:** Per-shot background luminance flag (theme: 'light' | 'dark').
8. **Reproduction:** Remotion: Caption reads theme from the active shot. light = {active:'#181818', prior:'#686868', boxFill:'#D8E8F8', boxStroke:'#3878C8'}; dark = {active:'#FFFFFF', prior:'#6E6E6E', boxFill:'#081528', boxStroke:'#4375CD'}. No interpolation between them.
9. **Implementation params:** `{"theme": "light | dark", "light": {"active": "#181818", "prior": "#686868", "boxFill": "#D8E8F8", "boxStroke": "#3878C8"}}`
   Basis: measured

### CAP-SCRIM-BAND — Soft dark band behind the caption over bright imagery
*common · 5 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Soft dark band behind the caption over bright imagery
2. **Reference videos:** 003, 006, 007, 010, 034
3. **Timestamps:** 006 @ 1.8–3.7, 28.6–31 (radial ellipse, luma 16–60 inside vs 120–187 around); 007 @ 11.5–17.3 (linear feathered band on campfire / LED clips); 003 @ 16.20–19.25 (usage log, shot 4 (F1-DARK-STAGE-EXPLAINER)); 010 @ 7.68–8.73 (usage log, shot 5 (F4-UI-PRODUCT-PROMO)); 034 @ 75.90–79.10 (usage log, shot 25 (F3-PHOTOREAL-CAMERA-JOURNEY))
4. **Description:** A feathered dark band or ellipse sits behind the caption band on bright or busy footage so the white and grey words stay legible. It arrives with the bright scene and has no animation of its own. *When:* Any shot where the caption band region has mean luma above ~100 or busy texture. Not needed on dark stages. Note: on mid-luma sets grey prior words can still fail; check contrast.
5. **Animation sequence:** appears and disappears with the bright shot; no separate animation
6. **Duration / easing:** 0 (static, shot-length) s · n/a
7. **Visual requirements:** Gradient element only, behind the caption, y ≈0.12–0.26 H.
8. **Reproduction:** Remotion: absolute div behind the caption, top 0.12 H to 0.26 H, full width. Radial variant: background radial-gradient(ellipse 60% 100% at 50% 50%, rgba(0,0,0,0.75), transparent). Linear variant: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,.35) 20%, rgba(0,0,0,.35) 80%, transparent 100%). Opacity from the shot's band luma (0 on dark shots).
9. **Implementation params:** `{"shape": "radial | linear", "maxAlpha": "0.35–0.75", "yRange": [0.12, 0.26]}`
   Basis: mixed

### CAP-LOWER-RELOCATE — Caption relocates to a low/bottom band when the top band is taken
*common · 5 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Caption relocates to a low/bottom band when the top band is taken
2. **Reference videos:** 006, 008, 009, 010, 032
3. **Timestamps:** 009 @ 19.85–21.97 (end card: caption drops to ~0.86 H under the CTA headline); 006 @ 0.00–5.53 (opening: caption low at 0.74 H, jumps to the top band at a phrase boundary); 032 @ 0.00–2.97 (low at ~0.74 H while TXT-HOOK-HEADLINE-HOLD owns the top slot); 008 @ 20.10–22.20 (usage log, shot 13 (F4-UI-PRODUCT-PROMO)); 010 @ 19.03–21.22 (usage log, shot 14 (F4-UI-PRODUCT-PROMO))
4. **Description:** The same karaoke caption (size, colours, keyword box) moves between bands depending on what else owns the frame: low (~0.74 H) or bottom (~0.83–0.86 H) while a headline, hook or CTA card occupies the top, and back to the house top band (0.188 H) once that clears. The move happens at a phrase boundary, in one frame, with no animation. *When:* End cards (TXT-CTA-KEYWORD-ENDCARD), silent hook headlines (TXT-HOOK-HEADLINE-HOLD), and any scene whose top band carries a headline. Only relocate at phrase boundaries.
5. **Animation sequence:** phrase N clears in the old band (CAP-PHRASE-CLEAR) → phrase N+1 starts in the new band, same frame grammar; no tween
6. **Duration / easing:** 0 (instant) s · instant
7. **Visual requirements:** None.
8. **Reproduction:** Remotion: Caption takes band: 'top' (0.188 H) | 'low' (0.74 H) | 'bottom' (0.86 H), resolved per phrase at its start frame from scene flags (headlineMounted, endCard). Never change band mid-phrase.
9. **Implementation params:** `{"band": "top | low | bottom", "topY": 0.188, "lowY": "0.734–0.740", "bottomY": "0.83–0.86"}`
   Basis: measured

### CAP-PHRASE-SCALE-POP — Phrase-chunk caption that scale-pops, keyword in a solid white pill
*common · 3 reels · formats: —*

1. **Name:** Phrase-chunk caption that scale-pops, keyword in a solid white pill
2. **Reference videos:** 004, 005
3. **Timestamps:** 005 @ 0.18–0.30 (measured spring: 0.887→1.016 peak→1.000 over 7 f at 60 fps); 005 @ throughout (keyword pill: white fill, #0A0909 text, radius ~22 px); 004 @ 9.83–9.90 (ease-out 4 f, no visible overshoot; clears 2–6 f before cuts)
4. **Description:** An alternative, punchier caption system. 1–4 word chunks on one line, every word bold white (no dimming), with at most one keyword set as near-black text inside a solid white rounded pill. Each chunk replaces the previous one instantly and pops from ~0.88–0.9 scale to 1.0 with a tiny overshoot; it exits with a hard 1-frame unmount. The pill arrives fully formed with the chunk. *When:* High-energy promos or footage-heavy reels where the stage sits behind the caption and the karaoke dim grammar would be too quiet. Do not mix with CAP-WORD-BLUR-IN in one reel.
5. **Animation sequence:** frame 0: chunk mounts at scale 0.887, full opacity, pill already filled → frames 1–4: 0.938, 0.989, 1.005, 1.016 (peak) → frames 5–7: 1.011, 1.005, 1.000 (settled, 60 fps) → chunk end: instant unmount; band blank during pauses; clear 2–6 f before a picture cut, next chunk lands 2–4 f after
6. **Duration / easing:** 0.067–0.117 (4–7 frames at 60 fps) s · underdamped spring, ~1.6% overshoot (005); ease-out cubic, no overshoot (004)
7. **Visual requirements:** Bold geometric sans (Figtree / Inter Display Bold), ~72–80 px at 1080 w, white #FDFCFB–#FFFFFF, soft dark text-shadow for busy backgrounds. Pill: white fill, text #0A0909–#181818, radius 16–22 px, ~14 px horizontal padding, ~86–88 px tall. Centred x, centre y 0.675–0.685 H.
8. **Reproduction:** Remotion (60 fps): per chunk <Sequence from={firstWordFrame - 3} durationInFrames={len}>; s = spring({frame, fps, config:{damping:14, stiffness:300, mass:0.5}}); scale = interpolate(s,[0,1],[0.88,1]); no opacity ramp. Keyword: <span style={{background:'#fff', color:'#0a0909', borderRadius:22, padding:'0 14px'}}>. textShadow '0 2px 18px rgba(0,0,0,.45)'. At 30 fps use interpolate(frame,[0,2],[0.9,1],{easing:Easing.out(Easing.cubic)}).
9. **Implementation params:** `{"chunkWords": "1–4", "fromScale": "0.88–0.9", "spring": {"damping": 14, "stiffness": 300, "mass": 0.5}, "overshoot": "0–1.6%", "bandY": 0.68, "keywordStyle": "pill", "pillRadiusPx": "16–22", "leadSeconds": 0.05}`
   Basis: measured · Aliases: CAP-KEYWORD-PILL

## Stage typography

### TXT-LIVE-COUNTER — Live number that counts to its value
*core · 35 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Live number that counts to its value
2. **Reference videos:** 001, 002, 006, 010, 011, 019
3. **Timestamps:** 001 @ 0.03–7.43 (race counters, linear at data-true rates (+0.1 vs +0.5 %/frame = the 5x claim)); 001 @ 27.20–27.37 (GHz flick 2.3→5.0 in 6 frames); 001 @ 110.43–112.13 (benchmark scores, expo-out over 51 frames); 010 @ 17.97–18.50 (usage meter 0→47% with bound bar, ease-in-out quad (60 fps)); 006 @ 132.0–134.0 (log-space countdown 288 K → 0.015 K, 2 sig figs (was TXT-LOG-COUNTDOWN))
4. **Description:** Numbers on screen are never static: every figure that matters counts from a start value to its true value. Race counters run linearly at rates proportional to the real data, so the speed difference itself is the evidence. Reveal counters (scores, clock speeds, percentages) run fast with an exponential ease-out and land on the spoken number. Values spanning orders of magnitude are interpolated in log space and shown to fixed significant figures so the decimals grow naturally. A bar or meter can be bound to the same value. *When:* Any spoken number that matters (scores, speeds, percentages, prices, temperatures). Use linear race mode when two quantities are compared by rate; log mode when the value crosses orders of magnitude.
5. **Animation sequence:** frame 0 (on or just before the spoken number): value = from → reveal: value = interpolate with Easing.out(Easing.exp), lands at the end frame and holds → race: value increases by a fixed per-frame rate proportional to the real quantity → log: log10(value) interpolated with ease-in, displayed with toPrecision(2) → bound meters/bars read the same value every frame
6. **Duration / easing:** 0.2–2.0 (GHz flick 6 f; usage meter 0.5 s; scores 1.7 s; log countdown 2.0 s) s · expo-out (default reveal); variants: linear for rate races, easeInOutQuad for meters, easeInQuad on log10 for magnitude drops
7. **Visual requirements:** Bold sans numerals (Figtree / Inter Bold), tabular-nums. Unit suffix (%, MB, W, K) at ~0.5× size. Bars in the stage accent colour.
8. **Reproduction:** Remotion: const t = frame - start; linear/expo: value = interpolate(t, [0, dur], [from, to], {easing: Easing.out(Easing.exp), extrapolateLeft:'clamp', extrapolateRight:'clamp'}); race: value = from + rate * t (rate proportional to the real data); log: const lg = interpolate(t,[0,dur],[Math.log10(from), Math.log10(to)],{easing:Easing.in(Easing.quad), extrapolateRight:'clamp'}); display Number(10**lg).toPrecision(2). Format with toLocaleString('en-US', {minimumFractionDigits:d, maximumFractionDigits:d}); style fontVariantNumeric:'tabular-nums'. Bar width = value/max * trackWidth.
9. **Implementation params:** `{"from": 0, "to": "number", "startFrame": "spoken-number onset", "durationFrames": "6–60 at 30 fps", "mode": "reveal | race | meter | log", "easing": "expoOut | linear | inOutQuad | inQuad", "ratePerFrame": "race only", "decimals": "int", "sigFigs": "log only, 2", "unitSuffix": "string", "unitScale": 0.5, "boundBar": "bool"}`
   Basis: measured · Aliases: TXT-LOG-COUNTDOWN

### TXT-LEADER-CALLOUT — Small label blurs in on its target, usually via a hairline leader
*core · 29 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Small label blurs in on its target, usually via a hairline leader
2. **Reference videos:** 001, 002, 003, 006, 008, 019, 022
3. **Timestamps:** 003 @ 0.25–69.0 (tracked uppercase labels (GLASS, WIRES); leader draws, text blurs in ~4 f later (60 fps)); 002 @ 8.5–12.8 (sentence-case variant: elbow leader, white bold label + grey sub-label); 006 @ throughout (3D-anchored labels riding the camera); 001 @ 0.87–0.93 (under-object spec label, no leader, 2-frame blur-in (was TXT-SPEC-LABEL-FADE)); 008 @ 7.00–8.47 (usage log, shot 3 (F4-UI-PRODUCT-PROMO))
4. **Description:** The house way to name things on stage. A 1 px hairline (straight, angled or with an elbow) draws from the label slot to the target, then a small white label blurs in over 1–2 frames, optionally followed by a grey sub-label (often a source or value). Without a target point it becomes a tracked uppercase spec label sitting under the object ('HP ENVY 13 · 2018'). Labels never fade slowly; they snap in with a short blur. *When:* Naming parts, values or states of an object or diagram as the voice mentions them; spec lines under a hero object.
5. **Animation sequence:** frames 0–2: leader path draws (dashoffset 100%→0), ease-out → +1…+4 f: label mounts at blur(4–6px), opacity 0.5 → +1 f: sharp; optional grey sub-label blurs in 1–2 f later → 3D-anchored: re-project the anchor every frame so label and leader ride with the camera
6. **Duration / easing:** 0.05–0.2 s · leader ease-out; label 1–2 frame blur step
7. **Visual requirements:** Tracked uppercase: Inter/Figtree SemiBold 14–30 px at 1080 w, letter-spacing ~0.12–0.15em, #FFFFFF or light grey #D0D0D0, middle dot '·' as separator. Sentence case: SemiBold 26–28 px white + Regular ~18 px #898989 sub-label. Leader 1 px white or grey.
8. **Reproduction:** Remotion: <Callout anchor={[x,y]} at={[lx,ly]} elbow?>. SVG path M anchor L elbow L labelPoint, pathLength=1, strokeDasharray 1, strokeDashoffset = interpolate(t,[0,2],[1,0],{easing:Easing.out(Easing.cubic),extrapolateRight:'clamp'}). Label: t' = t - labelDelay (1–4 f); t'==0 -> {filter:'blur(5px)', opacity:0.5}; t'>=1 -> sharp. For 3D, compute screen anchor from the camera projection each frame. No-leader mode: skip the path, keep the blur step.
9. **Implementation params:** `{"text": "string", "subText": "string?", "case": "upper-tracked | sentence", "leader": "none | straight | angled | elbow | curved", "anchor": "[x,y] or 3D point", "drawFrames": "2–5", "labelDelayFrames": "1–4", "blurPx": "4–6", "trackingEm": "0.12–0.15"}`
   Basis: measured · Aliases: TXT-SPEC-LABEL-FADE

### TXT-SOURCE-FOOTNOTE — Tiny grey source footnote under every data or UI scene
*core · 26 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Tiny grey source footnote under every data or UI scene
2. **Reference videos:** 001, 006, 009, 024
3. **Timestamps:** 001 @ throughout ('intel.com, Compare Products', 'Cinebench R23 multi-core, Notebookcheck'); 006 @ 0.00–3.77 (usage log, shot 1 (F3-PHOTOREAL-CAMERA-JOURNEY)); 009 @ 3.97–6.70 (usage log, shot 3 (F4-UI-PRODUCT-PROMO)); 024 @ 17.50–22.90 (usage log, shot 8 (F2-CHAPTER-FLIP-SYSTEM))
4. **Description:** Every data or redrawn-UI scene carries a small grey source line ('Seat map: AeroLOPA…', 'Illustration: speeds in the Cinebench R23 ratio'). It appears with its scene, has no animation of its own, and builds trust at almost no visual cost. *When:* Any scene that shows data, a benchmark, a redrawn interface or a borrowed image. Default on; omit only on pure metaphor shots.
5. **Animation sequence:** mounts and unmounts with its scene
6. **Duration / easing:** 0 (scene-length) s · n/a
7. **Visual requirements:** Inter Regular ~16 px, #6B6B6B (est.), left-aligned at x ~40 px, just under the stage group.
8. **Reproduction:** Remotion: <Footnote text=… /> placed by the scene layout: position absolute, left 40, top = stageBottom + 12, fontSize 16, color '#6B6B6B'.
9. **Implementation params:** `{"text": "string", "x": 40, "fontSizePx": 16, "color": "#6B6B6B", "prefix": "'Illustration:' when the visual is schematic"}`
   Basis: estimated

### TXT-DISCLOSURE-NOTE — Top-left honesty note that discloses artistic liberties
*core · 13 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Top-left honesty note that discloses artistic liberties
2. **Reference videos:** 014, 018, 023, 025
3. **Timestamps:** 014 @ 1.43–69.5 ('Trail colour added.', 'Word lines drawn visible.', 'Illustrative'; lines stack per scene); 018 @ 12.40–14.57 (usage log, shot 7 (F4-UI-PRODUCT-PROMO)); 023 @ 19.20–19.57 (usage log, shot 8 (F5-MUSIC-TEMPLATE-DEMO)); 025 @ 9.37–13.30 (usage log, shot 4 (F2-CHAPTER-FLIP-SYSTEM))
4. **Description:** A tiny grey note in the top-left corner, above the caption, that says where the visual takes liberties: 'Trail colour added.', 'Illustrative', 'Candidates from our own matcher, not Apple's model.' Lines stack as more liberties are taken and the note changes per scene. Keeps an explainer honest without breaking flow. *When:* Whenever a visual adds colour, makes the invisible visible, simplifies, or uses a stand-in model.
5. **Animation sequence:** fades in with the scene (~3 f) → a new line appends when a new liberty appears → changes or clears on the next scene
6. **Duration / easing:** 0.1 (fade); persists for the scene s · fade (est.)
7. **Visual requirements:** 16–18 px grey ~#8E8E8E, line-height 1.2, left x 49 px (4.5% W), top y 238 px (12.4% H).
8. **Reproduction:** Remotion: <Disclosure lines={[…]}/> absolute at left 49, top 238; each line opacity interpolate(t,[0,3],[0,1]) from its own start frame; fontSize 17, color '#8E8E8E', lineHeight 1.2.
9. **Implementation params:** `{"lines": "[{text, startFrame}]", "x": 49, "y": 238, "fontSizePx": "16–18", "color": "#8E8E8E", "fadeFrames": 3}`
   Basis: measured

### TXT-CTA-KEYWORD-ENDCARD — Comment-keyword CTA end card built on the spoken words
*core · 12 reels · formats: F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Comment-keyword CTA end card built on the spoken words
2. **Reference videos:** 007, 008, 009, 010, 011, 017
3. **Timestamps:** 008 @ 20.10–22.20 (measured: blur-ins 3–4 f; keyword #D77351, 709 px = 66% W); 007 @ 19.97–22.21 ('FOLDER' blurs in on 'folder', subline on 'and'); 009 @ 19.85–21.97 (keyword blur 12→0 + scale 1.06→1 over 5 f at 30 fps); 011 @ 32.60–35.01 (usage log, shot 9 (F5-MUSIC-TEMPLATE-DEMO)); 010 @ 19.03–21.22 (usage log, shot 14 (F4-UI-PRODUCT-PROMO))
4. **Description:** The closing card: warm near-black ground, brand mark, 'Comment', a giant brand-orange quoted keyword, a white or grey subline ('and I'll send you the link'), and two slightly tilted preview cards playing outputs. Each line blurs in exactly on its spoken word; the running caption drops to a bottom band. Usually loops back to frame 0. *When:* The last 2–4 s of every promo or lead-magnet reel.
5. **Animation sequence:** 0.00: fade up from dark; brand mark + 'Comment' fade in (~0.2 s) → 0.03–0.30: two preview cards resolve (pixel-resolve / blur-in, staggered) → on spoken keyword: keyword blur 10–12 px→0, opacity 0→1, optional scale 1.06→1 over 4–5 f → on 'and': subline blurs in the same way → caption relocates to ~0.83 H (CAP-LOWER-RELOCATE)
6. **Duration / easing:** 2.1–2.24 (card on screen 2–4 s) s · ease-out blur-ins, 3–5 frames
7. **Visual requirements:** Ground #1B1B16; keyword #D77351–#D97251 heavy grotesk ~140 px cap, ~66% W, curly quotes; 'Comment' white bold ~67–69 px cap; brand mark ~117–120 px at y 0.13–0.19 H; keyword y 0.27–0.34 H; cards ~24 px radius, ±3° tilt, soft shadow, y ~840–1530 px.
8. **Reproduction:** Remotion: static layout; each line <Sequence from={wordFrame}> with opacity interpolate(t,[0,4],[0,1]) and blur(interpolate(t,[0,4],[12,0])px); keyword also scale interpolate(t,[0,5],[1.06,1],{easing:Easing.out(Easing.cubic)}). Cards rotate(±3deg), staggered 3–4 f blur-in. Caption band='bottom'.
9. **Implementation params:** `{"brandMark": "asset", "keyword": "string", "subline": "string", "previewCards": "2 clips", "keywordColor": "#D77351", "bg": "#1B1B16", "wordFrames": "{keyword, subline}"}`
   Basis: measured

### TXT-TYPEWRITER-CURSOR — Text types on with a visible bar cursor
*common · 7 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Text types on with a visible bar cursor
2. **Reference videos:** 002, 019, 021, 030
3. **Timestamps:** 002 @ 56.17–56.43 (name under a portrait at ~1.3 chars/frame, then grey title sub-label); 019 @ 98.90–106.13 (usage log, shot 22 (F2-CHAPTER-FLIP-SYSTEM)); 030 @ 10.10–12.83 (usage log, shot 3 (F4-UI-PRODUCT-PROMO)); 021 @ 8.70–15.50 (usage log, shot 4 (F1-DARK-STAGE-EXPLAINER))
4. **Description:** A name, prompt or command types on character by character with a visible bar cursor, then a grey sub-label appears. Reads as 'someone is entering this', which suits names under portraits, prompts and terminal commands. *When:* Names under portraits, prompts or commands being entered, search queries.
5. **Animation sequence:** frame 0: cursor alone → ~1.3 chars per frame (30 fps) until complete → cursor blinks; grey sub-label blurs in
6. **Duration / easing:** 0.27 for a short name; scales with length s · linear
7. **Visual requirements:** Figtree SemiBold white ~22 px (names) or the UI's mono face (prompts); cursor bar same colour, 2 px wide.
8. **Reproduction:** Remotion: const n = Math.floor((frame - start) * charsPerFrame); text.slice(0, n) + <span style={{opacity: Math.floor(frame/8)%2 ? 0 : 1}}>|</span>. Sub-label blur-in 2 f after n >= text.length.
9. **Implementation params:** `{"text": "string", "charsPerFrame": 1.3, "cursor": "bar", "blinkFrames": 8, "subLabel": "string?"}`
   Basis: measured

### TXT-SCRAMBLE-SETTLE — Glyph scramble that resolves to the real value
*common · 5 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Glyph scramble that resolves to the real value
2. **Reference videos:** 021, 025, 026, 043, 044
3. **Timestamps:** 021 @ 39.8–40.13 (whole-value mode: 6.0550, 1.9443, 0.8615, 0.0308, 0.0287 → locks on 0.0212); 026 @ 24.93–25.47 (sweep mode: card number replaced by hex L→R ~2 chars/frame, boundary glyph scrambles (was TXT-CIPHER-SWEEP)); 025 @ 19.00–21.03 (usage log, shot 8 (F2-CHAPTER-FLIP-SYSTEM)); 043 @ 7.10–10.03 (usage log, shot 3 (F2-CHAPTER-FLIP-SYSTEM)); 044 @ 47.87–52.67 (usage log, shot 9 (F2-CHAPTER-FLIP-SYSTEM))
4. **Description:** Monospace text that decodes rather than counts. In whole-value mode a number cycles through unrelated random values of shrinking magnitude and then locks on the true value, reading as bits decoding into a number. In sweep mode one string is replaced by another left to right, with a random glyph at the moving boundary, then the result reflows. No blur, no sound cue needed. *When:* Computed or encoded values: a model output, a hash, encryption, a lookup result. Use whole mode for a number, sweep mode for transforming one string into another.
5. **Animation sequence:** whole: frames 0..N−1 show seeded random values scaled by (1−t)^2, dim; frame N: real value, white → sweep: per frame, chars with index < k·frame show the target, the boundary char shows a random glyph, the rest the source → sweep end: longer result reflows (e.g. into two centred lines), then a label (AES-256) appears
6. **Duration / easing:** 0.33 (whole, ~10 f) – 0.57 (sweep, 17 f) s · whole: decreasing magnitude (est. (1−t)^2); sweep: linear
7. **Visual requirements:** Mono face (JetBrains Mono-like). Scrambling values dimmer than the locked value.
8. **Reproduction:** Remotion: const rnd = random(`${seed}-${frame}`). Whole: if frame < N, value = (rnd * 10) * (1 - frame/N)**2, formatted to the same decimals, color '#8A8A8A'; else the real value, '#FFFFFF'. Sweep: const k = Math.floor(frame * charsPerFrame); text = target.split('').map((c,i) => i < k ? c : i === k ? GLYPHS[Math.floor(rnd*GLYPHS.length)] : source[i] ?? '').join('').
9. **Implementation params:** `{"mode": "whole | sweep", "frames": "10 (whole)", "charsPerFrame": "2 (sweep)", "source": "string", "target": "string", "seed": "string", "magnitudeCurve": "(1-t)^2"}`
   Basis: mixed · Aliases: TXT-CIPHER-SWEEP

### TXT-CREDIT-LABEL — Two-line credit: bold sans title over italic serif byline
*common · 5 reels · formats: F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Two-line credit: bold sans title over italic serif byline
2. **Reference videos:** 008, 009, 010, 020, 027
3. **Timestamps:** 008 @ 4.43–8.47 ('flat Earth explainer' / 'with Claude Code' at ~0.83 H; blurs in 2 f after the cut over 4 f); 009 @ 3.97–8.17 (static with the clip, ~0.72–0.74 H); 010 @ 6.32–6.40 (byline staggered 3 f after the title (was TXT-CREDIT-LOWER-THIRD)); 020 @ 0.00–4.33 (usage log, shot 1 (F5-MUSIC-TEMPLATE-DEMO)); 027 @ 0.00–4.73 (usage log, shot 1 (F5-MUSIC-TEMPLATE-DEMO))
4. **Description:** Each showcase clip carries a small two-line credit: what it is in white bold sans ('PCA explainer') over a grey italic serif byline ('with Claude Code'). On a cut it vanishes and the new clip's credit blurs in a couple of frames later, sometimes with the byline staggered. The sans/serif pairing makes it read as a caption on a work, not UI. *When:* Showreels and montages of outputs (F4, F5): every clip that is an example of the product's work.
5. **Animation sequence:** cut frame: no credit → +2…+4 f: title blurs in (blur 8px→0, opacity 0→1 over 3–4 f) → +3 f after the title: byline blurs in the same way (stagger variant) → holds until the next cut
6. **Duration / easing:** 0–0.15 (static variant has no build) s · blur-in, linear over 3–4 frames
7. **Visual requirements:** Inter/Figtree Bold ~26–28 px + italic serif ~24–26 px grey. White on dark, near-black on white. Bottom-left (~0.05 W) or bottom-centre, 0.72–0.84 H. Variant: a '/command' pill (orange glyph + orange text on a dark rounded pill).
8. **Reproduction:** Remotion: credit keyed to the clip's <Sequence>; title style {opacity: interpolate(t,[0,4],[0,1]), filter:`blur(${interpolate(t,[0,4],[8,0])}px)`} with t = frame - 2; byline same with t = frame - 5.
9. **Implementation params:** `{"title": "string", "byline": "string", "delayFrames": "2–4", "buildFrames": "3–4", "bylineStaggerFrames": "0–3", "position": "bottom-left | bottom-centre", "y": "0.72–0.84"}`
   Basis: mixed · Aliases: TXT-CREDIT-LOWER-THIRD

### TXT-EXTRACT-SCALE — Text lifted out of its source UI and scaled up into the headline
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Text lifted out of its source UI and scaled up into the headline
2. **Reference videos:** 001, 026, 031, 044
3. **Timestamps:** 001 @ 10.50–10.80 (CPU name lifted off a spec card; card body slides down under a clip); 001 @ 76–78.5 (same move from a web page); 026 @ 14.27–20.30 (usage log, shot 5 (F2-CHAPTER-FLIP-SYSTEM)); 031 @ 5.93–7.07 (usage log, shot 3 (F1-DARK-STAGE-EXPLAINER)); 044 @ 7.03–11.97 (usage log, shot 4 (F2-CHAPTER-FLIP-SYSTEM))
4. **Description:** The real text is lifted out of its source interface (spec card, Settings row, web page) and becomes the stage headline while its container falls away. It proves on screen that the type comes from the real interface, then gives it the full stage. *When:* When the subject of the next beat is a string that lives inside a UI (a product name, a setting, a header value). Usually followed by TXT-FONT-MORPH or TXT-DOCK-HEADER.
5. **Animation sequence:** f0: card intact → f2: card body slides down inside an overflow clip, title rising → f4: title free of the card → f5–9: title scaled ~×2.2 to the headline slot, card gone
6. **Duration / easing:** 0.3 s · container ease-in (quad); title ease-out cubic-bezier(0.16,1,0.3,1)
7. **Visual requirements:** UI rebuilt as live text, not a bitmap, so the title can transform.
8. **Reproduction:** Remotion: container translateY interpolate(t,[0,8],[0,320],{easing:Easing.in(Easing.quad)}) inside overflow:hidden. Title: FLIP from its bbox in the card to the headline bbox over 5 frames starting at t=4, easing Easing.bezier(0.16,1,0.3,1), scale 1→2.2.
9. **Implementation params:** `{"sourceBBox": "rect", "targetBBox": "rect", "scale": 2.2, "containerDropPx": 320, "containerFrames": 8, "titleFrames": 5}`
   Basis: measured

### TXT-LABEL-SWAP-INPLACE — Label keeps its slot and leader while its text changes
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Label keeps its slot and leader while its text changes
2. **Reference videos:** 033, 035, 038
3. **Timestamps:** 033 @ 22.20–22.30 (BLADDER 350 PSI → YOUR TIRE 35 PSI, 1–2 f ghost); 033 @ 27.67–28.33 (AIR → DENT); 035 @ 43.73–43.87 (HYDROGEN → HELIUM after two objects merge: fade out, 2 f gap, fade in (was TXT-LABEL-RENAME-CROSSFADE)); 038 @ 14.63–19.20 (usage log, shot 4 (F1-DARK-STAGE-EXPLAINER))
4. **Description:** A leader label stays anchored to the same slot and line while its text changes to a new value: a comparison value, or a new name after the object transforms. A 1–2 frame ghost or a short fade-out / gap / fade-in sits between old and new, so the viewer reads it as the same thing re-titled. *When:* Comparisons in the same spot (theirs vs yours), or an object that changes identity (merge, reaction, upgrade).
5. **Animation sequence:** old label holds → step mode: 1–2 f where the outgoing label ghosts at 2 px blur under the incoming one → fade mode: old opacity 1→0 over 2 f, 2 f empty, new 0→1 over 2 f → new label holds in the same slot
6. **Duration / easing:** 0.07–0.13 s · step / linear fades
7. **Visual requirements:** Label component with a stable anchor; tracked caps ~18–26 px, #FFFFFF.
8. **Reproduction:** Remotion: two Text layers in one anchored container. Step: outgoing opacity interpolate(t,[0,2],[1,0]) with filter blur(2px), incoming opacity interpolate(t,[0,2],[0,1]). Fade: outgoing [0,2]→[1,0], incoming [4,6]→[0,1]. Container width snaps to the new text.
9. **Implementation params:** `{"from": "string", "to": "string", "mode": "ghost | fade-gap", "fadeFrames": 2, "gapFrames": "0–2"}`
   Basis: mixed · Aliases: TXT-LABEL-RENAME-CROSSFADE

### TXT-DOCK-HEADER — Headline shrinks and docks to the top of the stage as a persistent header
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Headline shrinks and docks to the top of the stage as a persistent header
2. **Reference videos:** 001, 026, 031
3. **Timestamps:** 001 @ 13.37–13.87 (decoded CPU string docks; persists 34–66 s and 104–113 s); 026 @ 90.56–100.30 (usage log, shot 17 (F2-CHAPTER-FLIP-SYSTEM)); 031 @ 7.07–9.03 (usage log, shot 4 (F1-DARK-STAGE-EXPLAINER))
4. **Description:** Once the headline has done its job centre stage, it scales down and moves to a header slot at the top of the stage, where it stays as the chapter header while each part is explained underneath. Continuity without a cut. *When:* After a headline is introduced and the next beats break it down. Pairs with TXT-EXTRACT-SCALE and TXT-MONO-TOKEN-BUILD.
5. **Animation sequence:** f0: start at headline position → f7: mid → f15: docked at ~0.30 H, scale 0.62; holds for the chapter
6. **Duration / easing:** 0.5 s · ease-in-out cubic-bezier(0.45,0,0.2,1)
7. **Visual requirements:** Header slot clear of the caption band (caption at 0.188 H, header at ~0.30 H).
8. **Reproduction:** Remotion: e = interpolate(t,[0,15],[0,1],{easing:Easing.bezier(0.45,0,0.2,1),extrapolateRight:'clamp'}); scale = 1 - 0.38*e; translateY = e*(headerY - startY).
9. **Implementation params:** `{"headerY": 0.3, "scale": 0.62, "frames": 15}`
   Basis: measured

### TXT-TIMELAPSE-CLOCK — Time-lapse HUD: clock that accelerates with a live speed multiplier
*signature · 2 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Time-lapse HUD: clock that accelerates with a live speed multiplier
2. **Reference videos:** 011, 025
3. **Timestamps:** 011 @ 0.00–25.80 (REC dot, 'TIME-LAPSE', '>> xN · since 7:40pm', mono HH:MM:SS; freezes at 04:12:33); 025 @ 19.00–21.03 (usage log, shot 8 (F2-CHAPTER-FLIP-SYSTEM))
4. **Description:** A rounded dark HUD card with a blinking red REC dot, a tracked 'TIME-LAPSE' label, a '>> xN · since 7:40pm' sub-line and a large mono HH:MM:SS clock. The clock runs at real time for about a second, then ramps; the xN multiplier counts up with it and always matches the true rate. Stopping the clock marks the work as done. It turns a long process into a few seconds while staying honest about the compression. *When:* Showing long-running work (an agent building, a render, a job) compressed into a short shot.
5. **Animation sequence:** f0–29: 00:00:00, x1, dot blinking → f30: 00:00:01 (real time) → f57: multiplier starts climbing x2, x4, x7… → 3.1 s x99, 5.0 s x290, 9 s ~x585, 21.5 s x850 → end (25.6 s): clock freezes (04:12:33), completion
6. **Duration / easing:** 5–25.6 (shot-length) s · ease-in ramp (~93x per s gain for 2–9 s, then ~24x per s)
7. **Visual requirements:** Mono clock (JetBrains Mono Bold), card #0F0F0F with ~#383838 1–2 px stroke, radius ~10 px, on #090909.
8. **Reproduction:** Remotion: rate(t) = interpolate(t,[0,1.9,9,21.5],[1,1,585,850],{extrapolateRight:'clamp'}); clockSeconds = Σ rate(f/fps)/fps over frames 0..frame (precompute a cumulative array); format HH:MM:SS; multiplier = Math.round(rate). REC dot opacity = Math.floor(frame/15) % 2. Freeze both at the end frame.
9. **Implementation params:** `{"rateKeyframes": {"t": [0, 1.9, 9, 21.5], "rate": [1, 1, 585, 850]}, "since": "7:40pm", "endFrame": "int", "blinkFrames": 15}`
   Basis: measured

### TXT-STATUS-STAMP-TAG — Tilted stamp tag slides in with motion blur to give a verdict
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Tilted stamp tag slides in with motion blur to give a verdict
2. **Reference videos:** 013, 031
3. **Timestamps:** 031 @ 6.70–6.83 (outlined blue pill 'IN LIBRARY' with Steam icon, from the right; also 11.6, 14.4, 16.53); 013 @ 29.93–30.07 (negative polarity: white pill 'AI VIDEO' + red circled X, from the left (was TXT-NEGATION-TAG))
4. **Description:** A recurring verdict label: a pill tilted about −8° with an icon and uppercase tracked text, slightly stamp-textured. It slides in with heavy motion blur and settles in ~4 frames beside or on the corner of the subject, exactly on the spoken word, and holds. Positive polarity states what something is ('PLAYABLE NOW'); negative polarity states what it is not (red X, 'AI VIDEO'). *When:* Per-beat verdicts in a list or showcase; myth-busting ('this is NOT …').
5. **Animation sequence:** f0: faint, offset ±60–200 px, blur 6–10 px → f2: near position, slightly large → f4: settled, rotate −8°, holds
6. **Duration / easing:** 0.13 s · ease-out (cubic), no overshoot
7. **Visual requirements:** Positive: outlined pill, 2 px stroke ~#98B8E8, fill ~#1D2764, text ~#C9DBF8, icon left. Negative: white pill, #111111 bold caps, red circled X ~#E5484D. ~300×60 px.
8. **Reproduction:** Remotion: e = interpolate(t,[0,4],[0,1],{easing:Easing.out(Easing.cubic),extrapolateRight:'clamp'}); transform `translateX(${(1-e)*dx}px) rotate(-8deg) scale(${1+0.05*(1-e)})`; opacity = e; filter blur(${(1-e)*8}px). dx = +60 (from right) or -200 (from left).
9. **Implementation params:** `{"text": "string", "icon": "asset?", "polarity": "positive | negative", "from": "left | right", "dxPx": "60–200", "rotateDeg": -8, "frames": 4, "anchor": "subject corner"}`
   Basis: mixed · Aliases: TXT-NEGATION-TAG

### TXT-CHAPTER-PILL — Top chapter pill that re-titles each beat with a hard swap
*signature · 2 reels · formats: —*

1. **Name:** Top chapter pill that re-titles each beat with a hard swap
2. **Reference videos:** 004
3. **Timestamps:** 004 @ 0–46.6 (10 titles (ONE PROMPT VS 18M VIEWS, 25 MINUTES…); swaps on the cut, width snaps)
4. **Description:** A dark rounded pill at top centre carries a running headline for the current beat. Connector words are grey, key words bold white. It swaps instantly on the camera cut and its width snaps to the new text. It gives a footage-heavy reel a persistent table of contents. *When:* Multi-beat reels over footage or a busy stage where each beat needs a 3–6 word headline. Pair with TXT-STEP-PROGRESS-DASHES for numbered steps.
5. **Animation sequence:** old title holds → cut frame: new title, new width, no tween
6. **Duration / easing:** 0 (hard swap) s · none
7. **Visual requirements:** Uppercase sans in 2 weights, ~42 px (cap 30 px). Fill #171619, 1–2 px stroke #312E32, grey text #B8B8B8–#C8C8C8, strong text #FFFFFF. Centre y 0.125 H.
8. **Reproduction:** Remotion: <Pill titles={[{from, segments:[{text, strong}]}]}/>; pick the last title with from <= frame; render segments with weight 700 #FFF for strong, 500 #BEBEBE otherwise; padding 14×28 px, radius 999; no transition.
9. **Implementation params:** `{"titles": "[{fromFrame, segments:[{text, strong}]}]", "y": 0.125}`
   Basis: measured

### TXT-PROMPT-DISINTEGRATE — Sent prompt crumbles into glyph particles that become the scene
*signature · 2 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Sent prompt crumbles into glyph particles that become the scene
2. **Reference videos:** 017, 018
3. **Timestamps:** 017 @ 2.90–3.57 (composer fades, glyphs scatter to gold flecks, fall into the lattice, lattice flares); 017 @ 10.87–11.00 (short repeat); 018 @ 5.40–7.03 (usage log, shot 4 (F4-UI-PRODUCT-PROMO))
4. **Description:** On send, the composer chrome fades and the bare prompt text breaks into glyph fragments that turn gold and rain down into the scene, which brightens where they land. The prompt is visibly 'made into' the visual. *When:* The moment an input (prompt, command, file) turns into an output in a product promo.
5. **Animation sequence:** f0–2: card fades, text remains → f5: first glyphs jitter → f9–15: glyphs scatter and shrink to gold flecks → f17–20: flecks fall into the target → f21–26: target flares where they land
6. **Duration / easing:** 0.67 s · ease-in fall (gravity)
7. **Visual requirements:** Per-glyph text layer, particle sprites, a target surface that can brighten. Text #F4F6F1 → gold ~#E8B84A.
8. **Reproduction:** Remotion: split text into spans with measured positions; per glyph seeded velocity v0 = (random(-3,3), random(-6,-2)) px/f and gravity 0.9 px/f²; pos = p0 + v0*t + 0.5*g*t²; colour interpolateColors(t,[0,8],['#F4F6F1','#E8B84A']); scale interpolate(t,[0,10],[1,0.2]); spawn 2–3 trailing dots. Target glow opacity rises as glyphs cross its y.
9. **Implementation params:** `{"text": "string", "targetY": "0.58 H", "gravity": 0.9, "seed": "string", "goldColor": "#E8B84A"}`
   Basis: mixed

### TXT-EVENT-RATE-RAMP — Counter ticks per visible event, then ramps geometrically to the real rate
*signature · 1 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Counter ticks per visible event, then ramps geometrically to the real rate
2. **Reference videos:** 043
3. **Timestamps:** 043 @ 56.90–57.80 (drop hits 4..9 one per 2–3 f, then x2.6/frame to 50,000 as TIME hits 1.000000 s)
4. **Description:** A two-phase counter that makes a per-second rate feel physical. First it ticks one at a time, each tick on a visible event (a drop hitting, a request landing). Then it multiplies by ~2.6 every frame until it lands exactly on the spoken rate, while a TIME sub-readout reaches 1.000000 s. The viewer counts the first few, then feels the scale. *When:* A rate claim ('50,000 per second') where single events can be shown first.
5. **Animation sequence:** phase 1: count += 1 on each visible event (every 2–3 f) → phase 2 (rampStart): value = min(target, lastCount × 2.6^(f − rampStart)) → end frame: value = target, TIME = 1.000000 s, hold
6. **Duration / easing:** 0.9 s · linear singles, then exponential (×2.6/frame), hard stop
7. **Visual requirements:** LCD or mono counter with a TIME sub-readout. Digits ~#FFEDCE.
8. **Reproduction:** Remotion: const v = f < rampStart ? hitCount(f) : Math.min(target, Math.round(base * 2.6 ** (f - rampStart))); time = f >= end ? 1 : (f - start) / fps * smallFactor; render v.toLocaleString('en-US') and time.toFixed(6) + ' s'.
9. **Implementation params:** `{"eventFrames": "array of hit frames", "base": 9, "growthPerFrame": 2.6, "target": "number", "timeReadout": true}`
   Basis: measured

### TXT-PILL-STRIKE-RELABEL — Status pill strikes its claim and scrambles into the corrected one
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Status pill strikes its claim and scrambles into the corrected one
2. **Reference videos:** 031
3. **Timestamps:** 031 @ 1.40–2.33 ('P1 SINGLE PLAYER' → strike → '2 PLAYERS' + P2 chip → '· CO-OP')
4. **Description:** A status pill above the hero updates its claim in place: a red strike runs through the outgoing word, the letters scramble into the new label, a new colour chip is inserted next to the existing one, and a suffix appends on its spoken word. The pill widens smoothly each time. It shows a correction or upgrade as an edit, not a replacement. *When:* When the story corrects or upgrades a claim ('single player… no, two players, co-op').
5. **Animation sequence:** f0: red strike line scaleX 0→1 through the outgoing word → f16: letters scramble for 3–4 f into the new label → f18–20: new label settled, colour chip inserted, pill width springs wider → f26–28: suffix appended on its spoken word, width grows again
6. **Duration / easing:** 0.93 s · steps for glyphs; width spring / ease-out
7. **Visual requirements:** Dark pill #121722 with thin blue-grey stroke; uppercase tracked SemiBold ~34 px; square P-chips in legend colours (P1 #4868A8, P2 ~#D8A848); strike red.
8. **Reproduction:** Remotion: strike div height 3 px, red, transform scaleX(interpolate(t,[0,3],[0,1])) origin left. Scramble: per char random glyph for 3–4 frames then target. Pill width = spring({frame: t - changeFrame, fps, config:{damping:20, stiffness:200}}) between measured old and new text widths. Chip: scale 0→1 over 3 f.
9. **Implementation params:** `{"from": "string", "to": "string", "suffix": "string?", "chipColor": "hex", "scrambleFrames": "3–4"}`
   Basis: mixed

### TXT-SERIF-CITATION-CARD — Serif citation block floating over the scene
*signature · 1 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Serif citation block floating over the scene
2. **Reference videos:** 034
3. **Timestamps:** 034 @ 59–62 (journal, paper title, authors, year); 034 @ 79–82 / 93–97 (company quote with logo; persists across dissolves within the beat)
4. **Description:** When a claim rests on a study or a company statement, the source is shown prominently as a small white serif text block (journal, paper title, authors and year, or a quote with logo) floating top-left or top-centre with no card. It blurs in with its beat, holds across dissolves, and fades on the next beat. The serif face separates evidence from the sans UI of the reel. *When:* A specific scientific or corporate claim where the source itself is part of the argument. For routine sourcing use TXT-SOURCE-FOOTNOTE.
5. **Animation sequence:** blurs in with its beat (~4–6 f) → holds across dissolves → fades on the next beat
6. **Duration / easing:** 3.0 (hold); build ~0.15 s · blur-in (est.)
7. **Visual requirements:** Serif (Source Serif / Tiempos-like) bold 28–34 px title + regular subtitle + 14 px grey attribution. Needs a darker region or top scrim.
8. **Reproduction:** Remotion: absolute block at x 0.03–0.4 W, y 0.27–0.33 H; opacity and blur(10px→0) over 5 frames; fade out over 6 frames at beat end. Keep it outside the dissolve layers so it persists.
9. **Implementation params:** `{"title": "string", "subtitle": "string", "attribution": "string", "logo": "asset?", "align": "left | centre"}`
   Basis: estimated

### TXT-FONT-MORPH — Sans headline glitches into a monospace code string
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Sans headline glitches into a monospace code string
2. **Reference videos:** 001
3. **Timestamps:** 001 @ 11.40–11.47 ('Core i7-13700H' sans → mono with a broken mid-frame); 001 @ 34.70–34.73 (repeat in the second chapter)
4. **Description:** The extracted sans headline turns into the mono 'code' version of itself in 2–3 frames. Glyphs scramble briefly in place (a broken mid-frame like 'Cor· ·7-13700H') and character positions jump to the mono layout. It signals 'now we read this as data'. *When:* Right after TXT-EXTRACT-SCALE when a name is about to be parsed token by token (TXT-MONO-TOKEN-BUILD).
5. **Animation sequence:** f0: per char a random pick of [sans char, mono char, '·'] at opacity 0.7, some missing → f1: mono chars at blur(2px) → f2: clean mono
6. **Duration / easing:** 0.1 s · step
7. **Visual requirements:** Both fonts loaded; mono JetBrains Mono Bold-like.
8. **Reproduction:** Remotion: for t==0 render each char as random(seed+i) < 0.33 ? sansChar : < 0.66 ? monoChar : '·' with opacity 0.7, positioned on the mono grid; t==1 mono with filter blur(2px); t>=2 clean mono.
9. **Implementation params:** `{"text": "string", "fromFont": "sans", "toFont": "mono", "frames": 3, "seed": "string"}`
   Basis: measured

### TXT-MONO-TOKEN-BUILD — Monospace string coloured token by token, gaps open, becomes a legend
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Monospace string coloured token by token, gaps open, becomes a legend
2. **Reference videos:** 001
3. **Timestamps:** 001 @ 12.47–13.00 (Core i7-13700H: i7 green, 13 yellow, 700 purple, H red, underlines, gaps open); 001 @ 34.83–34.90 (reused later as a legend: tokens dim, tick and recolour per topic)
4. **Description:** A product code or name set in monospace is parsed visually: one token at a time turns its own colour and gets an underline in that colour, then the gaps between tokens open. In later scenes the same string stays as a legend; tokens dim, tick or recolour as each is explained. *When:* Decoding a structured string (model numbers, version strings, URLs, file names) into meaningful parts.
5. **Animation sequence:** token i at s+2i: colour base→token colour over 2 f; underline scaleX 0→1 over 3 f (origin left) → after the last token: gaps open 0→18 px over 9 f, ease-out cubic → later beats: non-focused tokens dim, the focused one ticks
6. **Duration / easing:** 0.53 s · 2-frame stagger; ease-out cubic on the gap
7. **Visual requirements:** JetBrains Mono Bold ~110 px (cap ~80 px, 922 px wide for 'Core i7-13700H'). Base #F2F2F2, dash #8A8A8A, token colours e.g. #59F58D, #F6CB44, #D27CF9, #EE4761. Underline 8 px thick, 20 px below baseline.
8. **Reproduction:** Remotion: tokens as inline spans; colour = interpolateColors(frame,[s+2i,s+2i+2],['#F2F2F2',tokenColor]); underline div height 8, top baseline+20, transform scaleX(interpolate(frame,[s+2i,s+2i+3],[0,1],clamp)), origin left; gap marginLeft = interpolate(frame,[gStart,gStart+9],[0,18],{easing:Easing.out(Easing.cubic)}).
9. **Implementation params:** `{"tokens": "[{text, color}]", "staggerFrames": 2, "underlinePx": 8, "gapPx": 18, "gapFrames": 9}`
   Basis: measured

### TXT-ACRONYM-EXPAND-HEADER — Acronym header expands word by word as it is spoken
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Acronym header expands word by word as it is spoken
2. **Reference videos:** 029
3. **Timestamps:** 029 @ 12.73–15.0 ('PCA' → '= Principal Component Analysis', initials bold white, rest grey)
4. **Description:** The stage header first shows the bare acronym, then '= Principal Component Analysis' is appended word by word as each word is spoken. Initial letters are bold white and the rest regular grey, so the acronym stays readable inside the expansion. *When:* Introducing any acronym or initialism.
5. **Animation sequence:** f0: acronym bold white (leads speech by ~0.25 s) → each expansion word appears on its spoken onset; line re-centres instantly
6. **Duration / easing:** 2.3 (speech-paced) s · instant per word
7. **Visual requirements:** Sans header ~32 px; initials #E8E8E8 bold, rest ~#888888 regular; centre 0.300 H.
8. **Reproduction:** Remotion: words with startFrame from the transcript; render visible words as <span><b style={{color:'#E8E8E8'}}>{w[0]}</b><span style={{color:'#888'}}>{w.slice(1)}</span></span>; centred flex row, no transitions.
9. **Implementation params:** `{"acronym": "string", "expansion": "[{word, startFrame}]", "leadSeconds": 0.25, "y": 0.3}`
   Basis: measured

### TXT-HOOK-HEADLINE-HOLD — Unspoken hook headline holds the top slot over the payoff visual
*signature · 1 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Unspoken hook headline holds the top slot over the payoff visual
2. **Reference videos:** 032
3. **Timestamps:** 032 @ 0.00–2.97 ('This looks like real magic' from frame 0; VO caption runs low at 0.74 H; cuts off in one frame)
4. **Description:** A two-line bold white headline that is never spoken sits in the top caption slot from frame 0, over the payoff visual, while the karaoke caption for the voiceover runs low. It cuts off in one frame once the first clause is said. The reel opens with a written hook and a spoken one at the same time. *When:* Openers where the payoff visual is strong enough to show first; the headline frames it in a few words.
5. **Animation sequence:** f0: headline + payoff visual on screen → f3: first spoken word appears in the low band → ≈f89: last frame of headline → next frame: headline gone; caption returns to the top band at its next phrase
6. **Duration / easing:** ~3.0 s · none (hard on/off)
7. **Visual requirements:** Payoff footage behind; bold white #FDFAF8, 2 lines, ~150 px block.
8. **Reproduction:** Remotion: <Sequence from={0} durationInFrames={firstClauseEnd}> headline centred at top 0.17–0.20 H; Caption band = 'low' while mounted (CAP-LOWER-RELOCATE).
9. **Implementation params:** `{"text": "string (2 lines)", "durationFrames": "until first clause ends", "y": "0.17–0.20"}`
   Basis: measured

### TXT-STEP-PROGRESS-DASHES — Row of step dashes that advance per step
*signature · 1 reels · formats: —*

1. **Name:** Row of step dashes that advance per step
2. **Reference videos:** 013
3. **Timestamps:** 013 @ 13.83–45.23 (5 dashes under the chapter pill; advance on the cut that opens each step)
4. **Description:** A row of short rounded dashes under the chapter pill. Completed and current steps are white, the rest dark grey. They advance on the cut that opens each step, stay put while the pill text changes for sub-beats, and are hidden outside the numbered steps. *When:* Any 3–7 step walkthrough; shows where the viewer is in the list.
5. **Animation sequence:** step n opens (on its cut): dash n turns white instantly → hidden before step 1 and after the last step
6. **Duration / easing:** 0 (instant swap) s · instant
7. **Visual requirements:** Dashes 44×8 px, radius 4, gap 14–15 px; active #FCFCFC, inactive #4C4C49; y 0.156–0.160 H, centred.
8. **Reproduction:** Remotion: N divs 44×8, borderRadius 4, gap 14, background i <= step ? '#FCFCFC' : '#4C4C49'; step from a frame→step map.
9. **Implementation params:** `{"steps": 5, "current": "int", "visible": "bool"}`
   Basis: measured

### TXT-SPLIT-FLAP-BOARD — UI token flies into a split-flap board that resolves its meaning
*signature · 1 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** UI token flies into a split-flap board that resolves its meaning
2. **Reference videos:** 044
3. **Timestamps:** 044 @ 50.13–51.4 ('-CDG' pill from DevTools flies into a flap board: C D G, then city + airport name)
4. **Description:** A token inside a redrawn UI (a header suffix) highlights and becomes a pill. A black split-flap board slides in from the left with heavy blur; the pill lifts out and flies into it. The flaps scramble per character and settle left to right into the code, then the longer sub-lines (city, full name) scramble longer before settling. Turns an opaque code into its real-world meaning. *When:* Decoding a short code into what it stands for (airport/region codes, status codes, ticker symbols).
5. **Animation sequence:** f0: row tint → f5: suffix becomes an orange pill → f13–18: board slides in from the left with blur → f18–25: pill flies along a curve into the board → f20–31: big letters settle, 2 f stagger → f31–36+: sub-lines settle
6. **Duration / easing:** 1.2 s · slide ease-out; flaps stepped
7. **Visual requirements:** Black board with rounded flap cells, white mono letters, a split line across each cell; orange pill.
8. **Reproduction:** Remotion: board translateX interpolate(t,[0,5],[-W*0.5,0],{easing:Easing.out(Easing.cubic)}) with blur 12→0. Each cell shows GLYPHS[random(seed+i+frame)] until settle = boardIn + 2*i, then the target; on each glyph change, top half rotateX 0→-90° over 1 f. Pill follows a quadratic bezier from its UI bbox to the board over 7 f.
9. **Implementation params:** `{"code": "string", "subLines": "string[]", "staggerFrames": 2, "subLineExtraFrames": 5}`
   Basis: mixed

### TXT-UNIT-ESCALATION-ROLL — Unit word rolls up million → billion → trillion while the figure holds
*rare · 1 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Unit word rolls up million → billion → trillion while the figure holds
2. **Reference videos:** 026
3. **Timestamps:** 026 @ 4.13–4.43 ('$1.9' fixed, unit slot rolls twice to 'trillion')
4. **Description:** The number stays fixed (e.g. '$1.9') while the unit word beside it rolls vertically through bigger magnitudes and lands on the true one. A quick gag that builds scale. *When:* A spoken figure whose magnitude is the surprise. One-off; don't repeat within a reel.
5. **Animation sequence:** f0–3: 'million' rolls up, 'billion' in → f4: hold → f5–9: 'billion' → 'trillion', hold
6. **Duration / easing:** 0.3 s · ease-in-out
7. **Visual requirements:** Bold sans figure; unit slot with overflow hidden.
8. **Reproduction:** Remotion: overflow:hidden slot one line tall; inner column of units; translateY = -lineHeight * stepIndex, each step interpolate over 4 frames with Easing.inOut(Easing.cubic), 1-frame hold between steps.
9. **Implementation params:** `{"figure": "string", "units": ["million", "billion", "trillion"], "framesPerStep": 4, "holdFrames": 1}`
   Basis: measured

### TXT-LETTER-GLOW — Specific letters inside a label light up with a glow
*rare · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Specific letters inside a label light up with a glow
2. **Reference videos:** 014
3. **Timestamps:** 014 @ 31.07–31.17 (the two L's in 'hello' turn orange with bloom)
4. **Description:** Individual glyphs inside a word label shift to an accent colour with a soft glow to point at the detail being discussed (repeated letters, a typo, a suffix). *When:* When the voice talks about particular letters or characters of a word.
5. **Animation sequence:** f0: label white → f3: chosen letters orange with bloom, hold
6. **Duration / easing:** 0.1 s · 3-frame linear
7. **Visual requirements:** Label split per glyph; accent ~#F09030.
8. **Reproduction:** Remotion: span per letter; for highlighted indices color = interpolateColors(t,[0,3],['#FFFFFF','#F09030']), textShadow `0 0 ${interpolate(t,[0,3],[0,14])}px rgba(240,144,48,0.8)`.
9. **Implementation params:** `{"text": "string", "indices": "int[]", "color": "#F09030", "glowPx": 14, "frames": 3}`
   Basis: mixed

### TXT-LETTER-DROP-TITLE — Title builds letter by letter, each letter dropping in with blur
*rare · 1 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Title builds letter by letter, each letter dropping in with blur
2. **Reference videos:** 030
3. **Timestamps:** 030 @ 33.73–34.03 ('KEY FRAMES' one letter per frame)
4. **Description:** A wide-tracked bold caps title builds left to right, one letter per frame, each letter falling a short distance from above while it de-blurs. *When:* Short brand or section titles that need an entrance; not for running text.
5. **Animation sequence:** letter i starts at frame i → each letter: translateY −20→0 px and blur 6→0 px over 3 f → complete after len+3 f
6. **Duration / easing:** 0.3 s · ease-out per letter
7. **Visual requirements:** Heavy geometric sans, caps, tracked ~0.1em.
8. **Reproduction:** Remotion: per letter t = frame - start - i; y = interpolate(t,[0,3],[-20,0],{easing:Easing.out(Easing.cubic),extrapolateLeft:'clamp',extrapolateRight:'clamp'}); blur = interpolate(t,[0,3],[6,0],clamp); opacity = interpolate(t,[0,2],[0,1],clamp).
9. **Implementation params:** `{"text": "string", "staggerFrames": 1, "dropPx": 20, "blurPx": 6, "framesPerLetter": 3}`
   Basis: measured

## Audio sync

### AUD-BEAT-GRID-SYNC — Cuts and reveals locked to the music beat grid
*common · 3 reels · formats: F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Cuts and reveals locked to the music beat grid
2. **Reference videos:** 011, 022, 023
3. **Timestamps:** 011 @ 0.00–35.01 (~124 BPM (beat 0.484 s); pull-backs, cuts, CTA lines within ~0.1 s after transients; green wave lands on the drop (19.94)); 022 @ 0.00–2.30 (usage log, shot 1 (F5-MUSIC-TEMPLATE-DEMO)); 023 @ 19.57–23.63 (usage log, shot 9 (F5-MUSIC-TEMPLATE-DEMO))
4. **Description:** In music-only reels every visual event (cuts, camera pull-backs, status waves, CTA lines) starts on or within ~0.1 s after a beat transient, montage clips are whole multiples of the beat (often exactly 2 beats), and the biggest visual change lands on the drop. Replaces the voice as the timing source. *When:* F5 music-only template demos, and any section without voiceover.
5. **Animation sequence:** precompute the beat grid (BPM + offset, or detected transients) → snap each scene start / reveal to the nearest beat frame (0 to +0.1 s after) → clip lengths = n × beat (n = 2 typical in montages) → place the main reveal on the drop
6. **Duration / easing:** 0 (timing rule); beat 0.484 s at 124 BPM s · n/a
7. **Visual requirements:** A beat map of the track.
8. **Reproduction:** Remotion: const beatF = 60/bpm*fps; beatFrames = Array.from({length}, (_, i) => Math.round(offsetF + i*beatF)); snap(f) = beatFrames.find(b => b >= f - 1); clip durations = n*beatF. Or detect onsets offline and feed an array.
9. **Implementation params:** `{"bpm": "100–124", "offsetS": "first downbeat", "beatsPerClip": 2, "lagToleranceS": "0–0.1", "dropS": "number?"}`
   Basis: mixed

### AUD-SILENT-BEAT-REVEAL — Narration pauses while a wordless visual build plays
*signature · 2 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Narration pauses while a wordless visual build plays
2. **Reference videos:** 004, 010
3. **Timestamps:** 004 @ 20.80–22.92 (2.12 s silence after '18 million views.'; flash, second card, VS, tabs, winner glow); 010 @ 6.25–7.68 (usage log, shot 4 (F4-UI-PRODUCT-PROMO))
4. **Description:** The voice deliberately stops for about two seconds and a comparison or reveal is built in silence; speech resumes only once the layout is complete. The pause makes the viewer look instead of listen, and gives the build room without narration racing it. *When:* One key reveal per reel (a comparison, a before/after, a result) that needs to be seen, not described. Don't use more than once or twice.
5. **Animation sequence:** 0.00: last word of the line ends → 0.23–1.08: visual build runs (flash, second element, VS, highlight) → 2.12: next line begins
6. **Duration / easing:** ~2.1 s · n/a
7. **Visual requirements:** A multi-step build that reads without words.
8. **Reproduction:** Script: leave a ~2 s gap in the VO track; in Remotion, schedule the reveal <Sequence> inside the gap (start ~7 f after the last word, end ≥ 0.3 s before speech resumes). Caption band stays empty through the gap.
9. **Implementation params:** `{"gapS": "1.5–2.5", "buildStartOffsetS": 0.23}`
   Basis: measured

### AUD-CUT-ON-PHRASE — Picture cuts on a phrase's first word; the caption leads by 1–2 frames
*signature · 1 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Picture cuts on a phrase's first word; the caption leads by 1–2 frames
2. **Reference videos:** 010
3. **Timestamps:** 010 @ 6.25 / 9.80 / 16.55 / 17.27–17.95 (cuts within ±0.1 s of phrase-initial word onsets; caption starts 1–2 f (60 fps) before the cut)
4. **Description:** In narrated montages, picture cuts are placed on the onset of a phrase-initial word ('Or', 'You', 'With'), within about ±0.1 s. The new caption word starts its blur-in 1–2 frames before the cut, so text leads image and the cut feels driven by the voice rather than arbitrary. *When:* Any narrated reel with frequent hard cuts (showreels, montages of outputs). The default rule for placing cuts when there is a voiceover and no music grid.
5. **Animation sequence:** wordOnset(phraseFirstWord) − 2 f: caption word mounts at blur (CAP-WORD-BLUR-IN) → wordOnset: picture cut (new <Sequence> starts)
6. **Duration / easing:** 0.033 (lead of 1–2 frames) s · n/a
7. **Visual requirements:** Word-timed transcript and a clip list.
8. **Reproduction:** Remotion: compute phrase-first-word onsets from whisper timestamps; snap each clip boundary to round(onset*fps); start the caption word at boundary - 2 (60 fps) or boundary - 1 (30 fps). If a clip must end elsewhere, move it to the nearest phrase onset within ±0.1 s.
9. **Implementation params:** `{"toleranceS": 0.1, "captionLeadFrames": "1–2", "anchor": "phrase-first-word onset"}`
   Basis: measured

## Interface animation

### UI-REDRAWN-INTERFACE — Real interface redrawn cleanly as a vector panel (settings page, search, spec sheet, app screen)
*core · 34 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Real interface redrawn cleanly as a vector panel (settings page, search, spec sheet, app screen)
2. **Reference videos:** 001, 002, 003, 005, 006, 007, 008, 009, 010, 011, 012, 017
3. **Timestamps:** 001 @ 8.9–11.0, 33.9–35.0, 63.1–65.7, 75.2–79.0, 89.5–98.4 (Real interface redrawn cleanly (Google search, Settings)); 017 @ 22.70–24.63 (Camera app with dashed self silhouette [UI-CAMERA-VIEWFINDER]); 002 @ 3.53–5.97 (usage log, shot 2); 003 @ 12.55–16.20 (usage log, shot 3); 005 @ 26.95–28.00 (usage log, shot 9)
4. **Description:** A real UI the story depends on (OS settings page, Google result, spec sheet, BIOS, phone app, camera app) is rebuilt as a crisp vector component with the real values kept, darkened/tinted to sit on the reel's ground, and usually footnoted ('redrawn'). The panel itself barely animates: motion comes from wrapper moves (enter, zoom to the row, focus-dim, extract the value) and from state swaps keyed to words. It is the house substitute for screen recordings: legible at phone size, on-palette and editable per frame. The camera-app variant (video mode, dashed head-and-shoulders silhouette, REC badge) shows 'being on camera' without a person. *When:* Any time the narration references something that lives in a real interface (a setting, a spec value, a search result, an app screen) and the viewer should trust it is real. Default to this over screenshots or screen recordings.
5. **Animation sequence:** panel enters (blur-dissolve 2-6 f, or fly-in / phone rises 6 f ease-out) → wrapper zooms or pans to the relevant row; other rows dim → on the spoken value: row highlights, value is extracted or changes state → optional source footnote ('redrawn', 'colour added') fades in → panel exits or docks as the next scene arrives
6. **Duration / easing:** 1.0–10.0 per appearance (3.0 typical); state swaps instant s · n/a for the panel; wrappers ease-out (enter) and ease-in-out (zoom/pan)
7. **Visual requirements:** Dark-mode rebuild in HTML/SVG with system-like fonts (SF/Segoe/Inter), real values, real labels. Tint to the reel palette (e.g. spec cards light cyan #BFE9F5 est. on black in 001). Phone mocks use full 1080x1920 when the app IS the stage (007-010, 020, 027). Camera variant: phone mock, viewfinder corners, dashed SVG silhouette, REC pill ~#E5383B.
8. **Reproduction:** Build each UI as a static React component whose values are props (<SettingsAbout cpu ram/>, <GoogleResult/>). Never animate inside it except state props; animate the wrapper: enter = blur interpolate(f,[0,4],[12,0]) + opacity, zoom = scale/translate with Easing.inOut(Easing.cubic) over 12-20 f, focus-dim = sibling opacity 1->0.35. Keep a footnote slot at the panel bottom (~22 px grey). Camera variant: SVG ellipse+shoulder arc with strokeDasharray '10 8', corners as 4 L-paths, REC pill pops (spring damping 14) on the spoken word.
9. **Implementation params:** `{"ui": "component", "values": "object (real data)", "focusRow": "string|null", "enter": "blurDissolve|flyIn|rise", "footnote": "string|null", "tint": "token"}`
   Basis: mixed · Aliases: UI-CAMERA-VIEWFINDER

### UI-PROMPT-TYPING — Prompt typed into a composer/field, character by character, in sync with the voice
*core · 22 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Prompt typed into a composer/field, character by character, in sync with the voice
2. **Reference videos:** 005, 007, 008, 009, 010, 011, 013, 015, 017, 018, 028, 029
3. **Timestamps:** 005 @ 28.13–30.0 (Prompt typing (CLI variant with paste chip)); 007 @ 0.00–3.98 (Prompt typed into a chat composer with slash-command autocomplete); 008 @ 0.00–4.43 (Redrawn app with the prompt typed live on an on-screen keyboard); 009 @ 0.00–3.62 (Chat composer types the prompt in sync with the voiceover); 017 @ 0.00–10.90, 24.63–26.33 (Persistent prompt composer that types the narration [UI-COMPOSER-VO-MIRROR])
4. **Description:** A redrawn input (chat composer, CLI prompt, Jupyter cell, search bar) receives text one character at a time while the narrator says the same words. The send button wakes (turns brand orange) on the first character; typing '/' opens a one-row slash-command suggestion and the command token turns orange. The input is the hook: the reel shows what you type, not the output. Variants: the composer can float persistently over changing scenes (it survives bloom/iris/montage transitions at a fixed position and resets between questions); a human hesitation hold can be added after a dot; a search bar can type a handle then reveal and tap a result row as a chapter transition; a CLI variant shows a collapsed '[Pasted text #1 +4 lines]' chip before typing. *When:* Whenever the reel's story is 'you type this' (tool promos, prompt demos), when the VO asks a question the product answers, or as a chapter transition that searches for the next subject.
5. **Animation sequence:** f0: input idle with placeholder, send button grey → f1: first char; send button turns orange (#D36856–#D97757) → '/' typed: suggestion row mounts on the next frame (icon + command + grey description); matched prefix in orange → chars advance from the word timestamps (~0.7 char/f VO-locked) or at a fixed 1 char/f in music-only cuts → optional hold: 14 f pause with blinking caret after a '.' (human beat) → complete: hand off to UI-CHAT-SEND-FLIGHT, a result row blur-in (search), or output line (notebook)
6. **Duration / easing:** 0.43–4.43 (typical 2–4) s · linear typing (slight jitter allowed); ~20–24 chars/s VO-locked, 1 char/f in music templates; CLI 24 chars/s; caret blinks only when idle
7. **Visual requirements:** Redrawn composer (Claude-style: card #252520, 1 px stroke #33332E, radius ~24, text #F4F6F1 ~44 px, square send 78x78 r12) or terminal input (mono ~32 px, block cursor, bg #06050A) or notebook cell (mono ~20 px, purple keywords). Optional iOS keyboard (see UI-KEY-PREVIEW-POPUP). App bg #1B1B16, accent #D97757/#D77351.
8. **Reproduction:** typed = text.slice(0, charsAt(frame)). VO-locked: build charsAt by linear interpolation of char index between word start times from the transcript; music-only: charsAt = frame - start (1 char/f) or Math.floor((frame-start)/1.5). Hesitation: piecewise table with a flat 14 f segment. Slash palette: mount when typed.startsWith('/'); split label into matched (orange) / unmatched spans. Send button colour = typed.length>0 ? accent : '#494743'. Persistent composer: render it in an overlay layer above the scene <Series> so scene transitions run underneath; reset typed to '' between questions. Search variant: result row opacity+blur(6->0) over 2 f when typing finishes, highlight fill at +4 f.
9. **Implementation params:** `{"text": "string", "timing": "voLocked|fixedRate", "charsPerFrame": 1, "holdAfter": "{index, frames}|null", "slashCommand": "string|null", "accent": "#D97757", "persistent": false, "surface": "chatComposer|cli|notebook|searchBar"}`
   Basis: mixed · Aliases: UI-COMPOSER-VO-MIRROR, UI-NOTEBOOK-CELL-TYPE, UI-SEARCH-TYPE-RESULT

### UI-FOLLOW-ENDCARD — Social end card: profile pill/header blurs in and the action button flips state on the spoken CTA
*core · 17 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Social end card: profile pill/header blurs in and the action button flips state on the spoken CTA
2. **Reference videos:** 006, 012, 014, 016, 019, 021, 026, 029, 030, 031, 035, 037
3. **Timestamps:** 006 @ 144.4–146.07 (Profile pill with Follow to Following state change); 035 @ 84.57–85.13 (Hero diagram becomes a reel post [UI-REEL-CHROME-WRAP]); 029 @ 77.27–77.57 (Bookmark icon fills on 'Save' [UI-BOOKMARK-SAVE-TOGGLE]); 030 @ 34.23–36.4 (Profile header end card with top reels [UI-PROFILE-HEADER-ENDCARD]); 012 @ 61.50–62.74 (usage log, shot 21)
4. **Description:** End-of-reel CTA built from redrawn social UI. Base: the last scene shrinks into a vignette, a profile pill (avatar, handle, white Follow button) blurs in, and ~0.2 s later the button cross-fades to grey 'Following' as the caption says 'Follow'. Variants: Instagram reel chrome (avatar + handle + Follow, heart/comment/send) fades over the final diagram so it reads as this reel, then a cursor/finger taps Follow; a full profile header (avatar, verified handle, posts/followers/following, bio, link) with the top three reels and view pills; a bookmark glyph inside the diagram flips outline -> solid on 'Save'. *When:* The last 2-4 s of nearly every reel; whenever the VO says follow / save / check my profile.
5. **Animation sequence:** previous scene shrinks/vignettes or stays as background → pill/header/chrome blurs in (blur 8->0 + opacity, 4-5 f) → +~0.2-0.4 s on the CTA word: button cross-fades Follow -> Following (4 f) / icon fills (2 f) → optional: top-reels row with view pills appears on 'profile' → hold to end or hand to UI-SHARE-SHEET-SEND
6. **Duration / easing:** 0.15–0.56 in; state flip 0.07–0.13 s · blur-in ease-out; state cross-fade linear; icon fill step
7. **Visual requirements:** Avatar circle, handle, Follow button white -> grey 'Following'; Instagram chrome icons; profile stats real; bookmark SVG ~24 px white.
8. **Reproduction:** <ProfilePill state={frame>=flip?'following':'follow'}/>: wrapper filter blur(interpolate(f,[0,4],[8,0])px) + opacity; button bg/label cross-fade over 4 f. Chrome wrap: overlay opacity 0->1 over 5 f. Bookmark: two SVG states, fill at word timestamp + ~5 f.
9. **Implementation params:** `{"variant": "pill|chrome|profileHeader|bookmark", "handle": "string", "flipFrame": "number", "topReels": "[{thumb, views}]|null"}`
   Basis: mixed · Aliases: UI-REEL-CHROME-WRAP, UI-BOOKMARK-SAVE-TOGGLE, UI-PROFILE-HEADER-ENDCARD

### UI-SHARE-SHEET-SEND — Share-sheet CTA: sheet slides up, contact picked, sent (optionally whips to the recipient)
*core · 16 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Share-sheet CTA: sheet slides up, contact picked, sent (optionally whips to the recipient)
2. **Reference videos:** 014, 019, 021, 024, 026, 031, 034, 035, 036, 037, 038, 040
3. **Timestamps:** 014 @ 70.53–73.58 (Share sheet CTA after Follow); 038 @ 82.07–85.77 (Share CTA whips to the recipient doing the behaviour [UI-SHARE-RECIPIENT-PAYOFF]); 019 @ 121.20–125.94 (usage log, shot 25); 021 @ 117.10–120.35 (usage log, shot 27); 024 @ 117.70–119.60 (usage log, shot 30)
4. **Description:** After the Follow tap, the redrawn app's share sheet slides up over a dimmed screen with contact avatars, a contact is tapped and a DM keyboard/Sent bubble follows, all on the same (often tilted 3D) phone driven by the rendered fingertip, synced to 'send this to someone'. Payoff variant: tapping the contact whip-pans sideways to the friend's phone (their avatar chip pinned at left) where the behaviour the reel is about plays out, so the CTA ends by showing who the reel is for. *When:* Share CTA after Follow; the 'send this to someone who...' line.
5. **Animation sequence:** screen dims (backdrop 0 -> 0.5) → sheet translateY 100% -> 0 (~6 f spring) → finger hovers contacts, taps one → DM keyboard or 'Sent' state → payoff variant: horizontal whip with heavy blur (~7 f) to a second phone
6. **Duration / easing:** 0.2 sheet; chain 2–4 s s · sheet ease-out (spring damping 200); whip ease-in-out
7. **Visual requirements:** Redrawn share sheet with real-looking avatar row (occupies bottom ~45% of the phone screen), DM compose, second phone for payoff.
8. **Reproduction:** sheet translateY = interpolate(spring({damping:200}),[0,1],[100,0])%; backdrop opacity 0->0.5. Whip: translateX across two adjacent phones over 7 f Easing.inOut(Easing.cubic) with horizontal blur ∝ velocity (see UI-SCROLL-BLUR).
9. **Implementation params:** `{"contacts": "[{avatar, name}]", "pickIndex": 0, "payoff": "none|recipientWhip"}`
   Basis: measured · Aliases: UI-SHARE-RECIPIENT-PAYOFF

### UI-PAPER-HIGHLIGHT — Primary source document shown and highlighted
*core · 11 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Primary source document shown and highlighted
2. **Reference videos:** 002, 006, 014, 016, 024, 028, 030, 036, 038, 043, 044
3. **Timestamps:** 002 @ 60.13–61.23 (Primary source document shown and colour-highlighted); 006 @ 121.7–122.3 (Source paper slides up and gets a highlighter swipe); 014 @ 41.40–48.50 (usage log, shot 10); 016 @ 41.70–46.65 (usage log, shot 12); 024 @ 52.20–57.90 (usage log, shot 16)
4. **Description:** The real (or faithfully redrawn) source (paper, patent figure, filing, article) slides up as a white page card, scrolls to the relevant part, and the key text/regions are highlighted: a highlighter rect swipes the author's name, or figure regions fill in a stagger with the scene's legend colour. A footnote says 'redrawn' or 'colour added'. Credibility beat. *When:* Any claim backed by a primary source: names, dates, patent figures, quotes from filings.
5. **Animation sequence:** page slides up from the bottom, full width (~18 f ease-out) → scroll to the figure/line (ease-out) → highlight: linear wipe 6-10 f, or staggered fills ~2 f apart → footnote fades in
6. **Duration / easing:** 0.6–0.8 s · ease-out slide/scroll; linear wipe; ~2-frame fill stagger
7. **Visual requirements:** High-res scan or redraw on white; highlighter magenta (006) or legend colour; fills with mix-blend multiply.
8. **Reproduction:** <Img> in overflow-hidden card, translateY spring({damping:200}); highlight = absolute rect scaleX 0->1, transformOrigin left, mix-blend-mode multiply; fills staggered 2 f.
9. **Implementation params:** `{"source": "image", "scrollTo": "px", "highlights": "[{rect, colour, frame}]", "footnote": "string"}`
   Basis: measured

### UI-TAP-DEMO — Rendered fingertip prop taps the UI (typing, Follow, share, send)
*core · 10 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Rendered fingertip prop taps the UI (typing, Follow, share, send)
2. **Reference videos:** 002, 003, 014, 019, 026, 034, 036, 038, 039, 041
3. **Timestamps:** 002 @ throughout (0.37, 3.8, 6.1, 16.6, 28.3, 38.2, 62.7, 74.8); CTA 74.33–78.53 (Rendered finger/thumb prop taps UI (typing and CTA)); 003 @ 79.85–84.5 (Fingertip demonstrates CTA taps); 014 @ 69.50–73.58 (usage log, shot 15); 019 @ 121.20–125.94 (usage log, shot 25); 026 @ 144.47–148.67 (usage log, shot 23)
4. **Description:** A clean 3D-rendered thumb pad or index fingertip (no hand, no arm: a prop, not a character) enters diagonally from a bottom corner with motion blur, presses (slight scale-down + contact shadow), leaves a ring at the contact point, and lifts away with blur. Each tap flips a UI state on the same frame (Follow -> Following, sheet up, Send -> Sent). Drives most end-of-reel CTAs. *When:* Any spoken action on a phone UI: the CTA sequence (follow, share, send), demonstrating a gesture, pressing a key.
5. **Animation sequence:** approach 2-3 f from a bottom corner with blur (ease-in) → press 1-2 f: scale 1 -> 0.96, contact shadow, glow/crosshair ring → state swap on the press frame → lift 2-3 f with blur (ease-out) → travel to the next target with ease-in-out
6. **Duration / easing:** 0.2 per tap; CTA chains 3–5 s s · ease-in on approach, ease-out on lift; between targets ease-in-out
7. **Visual requirements:** Transparent PNG renders of a thumb pad and an index finger at 2 angles, soft drop shadow; often on a tilted 3D phone.
8. **Reproduction:** <Img> with keyframed translate/rotate between target points; scale 1->0.96 on press; CSS blur(px) proportional to velocity (|dx/df|*0.15, cap 12). Ring = UI-TOUCH-RING at the contact point. Fire state props at pressFrame.
9. **Implementation params:** `{"targets": "[{x, y, frame, onPress}]", "finger": "thumb|index", "approachFrom": "bottomLeft|bottomRight"}`
   Basis: mixed

### UI-STAT-PILL-COUNTUP — Stat widget counts up to the spoken number (views pill, stopwatch, balance ticker)
*core · 9 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Stat widget counts up to the spoken number (views pill, stopwatch, balance ticker)
2. **Reference videos:** 004, 015, 020, 024, 025, 027, 028, 039, 044
3. **Timestamps:** 015 @ 0.43–2.17; 18.23–19.0 (Stat pill (icon + number) drum-rolls to its target and lands with a flash); 027 @ 2.97–3.60 (Views pill count-up); 004 @ 13.40–17.10 (Stopwatch widget with eased count and gag swap [UI-STOPWATCH-COUNT]); 025 @ 19.0–22.0 (Outflow HUD with scrambling balance and per-chain rows [UI-BALANCE-DRAIN-TICKER]); 020 @ 0.00–4.33 (usage log, shot 1)
4. **Description:** A compact dark widget with an icon and large tabular digits counts from 0 (or ~27% of target) to the spoken number and lands on it, sometimes with a flash. Chrome is a parameter: views/comments pill with a play or bubble icon (9M version has a gold stroke, warm bloom and sparkles on landing); stopwatch widget with a red progress ring that sweeps from the same progress value (and can flip 25:00 -> 00:25 for a punchline); balance HUD whose low digits scramble with blur while climbing and resolve left to right, with per-chain outflow rows, docking to a corner after. *When:* Any spoken number that matters in a UI context: views, comments, time, money moved.
5. **Animation sequence:** widget pops/blurs in showing 0 or a partial value → on the spoken number: count runs 14-50 f → digits whose value changed this frame get vertical blur → land: flash/bloom or sub-label swap → hold, optional dock or gag swap
6. **Duration / easing:** 0.4–1.0 s · expo-out (015, 020) / easeOutQuart 20 f (027, measured exact) / easeInOutCubic 50 f (004 stopwatch) / linear climb + scramble resolve (025)
7. **Visual requirements:** Dark rounded pill/widget (#181818), tabular bold digits (#FFFFFF or warm #F8E4A4), grey unit ('views'); stopwatch ring/label #F85868; balance HUD mono with coin icons.
8. **Reproduction:** p = interpolate(f,[s,s+N],[0,1],{easing}); value = from + (to-from)*p; format with Intl.NumberFormat or mm:ss. Per-digit vertical blur when digit changed (2-4 px). Landing flash: glow opacity 1->0 over 10 f + small particle burst (gold variant). Ring: strokeDashoffset = C*(1-p). Scramble: unresolved low digits = random(seed=frame), resolve left->right over the last 6 f.
9. **Implementation params:** `{"from": 0, "to": "number", "frames": 20, "easing": "expoOut|outQuart|inOutCubic|linearScramble", "chrome": "viewsPill|commentPill|stopwatch|balanceHud", "format": "{n} views", "flash": false}`
   Basis: measured · Aliases: UI-STOPWATCH-COUNT, UI-BALANCE-DRAIN-TICKER

### UI-EMBEDDED-REEL-CARD — Glowing 9:16 card playing a reel inside the reel
*core · 9 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Glowing 9:16 card playing a reel inside the reel
2. **Reference videos:** 004, 013, 015, 020, 022, 024, 027, 028, 030
3. **Timestamps:** 004 @ 0–21.0, 21.0–35.7, 40.3–46.0 (Glowing 9:16 card playing a reel inside the reel); 013 @ 7.50–11.33 (usage log, shot 4); 015 @ 16.90–17.50 (usage log, shot 11); 020 @ 0.00–4.33 (usage log, shot 1); 022 @ 19.57–23.68 (usage log, shot 8)
4. **Description:** Other reels (previous, competing or generated ones) appear as playing 9:16 cards with a ~5 px coloured stroke and soft outer glow, colour-coded by meaning (red = bad approach, green = good). Optional pill tag on the bottom edge, tab on the top edge, and a white '▶ 18M views' pill. Inner footage keeps playing through cuts. *When:* Showing example outputs, before/after comparisons of videos, proof of results, 'this one got 18M views'.
5. **Animation sequence:** f0: card ghost at ~20% opacity → f6: fully opaque (linear fade) → +26-30 f: views pill fades in (4 f) → inner video plays continuously
6. **Duration / easing:** 0.1–0.2 in s · linear fade
7. **Visual requirements:** Card fill #080808 (red variant) / #0A2014 (green); stroke #F85865 red or #4EDE9E green; tag fill #310A15 stroke #D46E75; ~450x806 (41.7% W) in 004.
8. **Reproduction:** <div style={{aspectRatio:'9/16', border:`5px solid ${tone}`, boxShadow:`0 0 40px ${tone}80`, borderRadius:24}}><OffthreadVideo startFrom/></div>; tags absolutely positioned straddling the border; views pill = UI-STAT-PILL-COUNTUP.
9. **Implementation params:** `{"src": "video", "tone": "red|green|neutral", "tag": "string|null", "views": "number|null"}`
   Basis: measured

### UI-CHAPTER-RAIL-STAT — Persistent chapter rail with a live stat readout
*core · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Persistent chapter rail with a live stat readout
2. **Reference videos:** 019, 026, 044
3. **Timestamps:** 019 @ 3.07–125.94 (Persistent chapter rail with running stat); 026 @ 9.0–148.67 (Persistent chapter rail with live stat); 044 @ 11.97–14.43 (usage log, shot 5)
4. **Description:** A thin horizontal rail under the caption, drawn once and kept across all scenes: brand icon at the left, 5-8 chapter nodes with tiny tracked uppercase mono labels (done = filled dot, active = ring, upcoming = grey ring) and a right-aligned mono stat that swaps or counts per beat ('5 copies', '700 TB into Kafka / day'). On a chapter word a head travels to the next node. Big on-stage numbers can shrink and dock into the stat slot; in recaps it can turn vertical and become the list spine. House grammar of chapter-flip explainers. *When:* Any reel with 4+ chapters (system tours, 'how X works' in stages); gives orientation and a running payload number.
5. **Animation sequence:** intro: rail draws in from the left (labels may add one per named threat) → chapter word: head travels ~14 f, node rings → stat swaps with a blur (or counts) on its spoken number → special: dots recolour (e.g. red) for a danger chapter; tokens stream along the rail
6. **Duration / easing:** 0.17–0.47 per transition; persistent for the whole reel s · ease-out (019 est.) / ease-in-out head travel (026 est.)
7. **Visual requirements:** Rail bbox x 50-1000, y 535-602 (0.28-0.31 H); labels 10-12 px mono tracked grey #686868-#989898 / #737277; accent green (019) or purple #6848F8 (026).
8. **Reproduction:** One <ChapterRail chapters activeIndex stat tone/> in a top overlay layer above the scene <Series>; activeIndex/stat from a timeline table keyed to words; head x = interpolate(spring) between node xs over ~14 f; stat swap = blur 6->0 + opacity over 4 f.
9. **Implementation params:** `{"chapters": "[label]", "activeIndex": "from timeline", "stat": "string|number", "tone": "token", "icon": "brand glyph"}`
   Basis: mixed

### UI-KEY-PREVIEW-POPUP — iOS key-preview balloon pops above each pressed key
*common · 7 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** iOS key-preview balloon pops above each pressed key
2. **Reference videos:** 002, 018, 020, 024, 027, 031, 039
3. **Timestamps:** 002 @ 0.53, 3.9–5.7, 65.57, 71.4 (iOS key-preview balloon pops above the pressed key); 018 @ 12.40–14.57 (usage log, shot 7); 020 @ 0.00–4.33 (usage log, shot 1); 024 @ 119.60–122.88 (usage log, shot 31); 027 @ 0.00–4.73 (usage log, shot 1)
4. **Description:** While text types on a redrawn iOS keyboard, the pressed key's grey balloon with a large glyph rises out of the key with a tiny overshoot and retracts two frames later. A 4-frame micro-move that sells 'someone is really typing' without showing a hand. *When:* Every typed character on an on-screen mobile keyboard; also as the subject itself when explaining keyboards (002).
5. **Animation sequence:** f1: balloon faint and small at key origin → f2: full size → f3: a touch high (overshoot) → f4: settled → retract over 2 f when the next key fires
6. **Duration / easing:** 0.1 (4 f in, 2 f out @30) s · back-out, small overshoot
7. **Visual requirements:** Balloon matching iOS key shape, grey ~#6B6B6B with white glyph (dark keyboard); keyboard occupies ~0.55-0.98 H on full-phone stages.
8. **Reproduction:** For the key of the current char: spring({frame: frame-pressFrame, fps, config:{damping:12, stiffness:300}}) driving translateY (0 -> -keyH*1.1) and scale (0.6 -> 1) with transformOrigin at the key's bottom centre; unmount 2 f after the next press. Key highlight darkens for the same frames.
9. **Implementation params:** `{"char": "string", "pressFrame": "number", "damping": 12, "stiffness": 300}`
   Basis: measured

### UI-COMMENT-CTA-SHEET — Comment composer CTA with the keyword typed in
*common · 7 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Comment composer CTA with the keyword typed in
2. **Reference videos:** 005, 013, 024, 025, 028, 031, 039
3. **Timestamps:** 005 @ 72.4–75.23 (Comment composer CTA with typed keyword); 013 @ 54.43–56.47 (usage log, shot 20); 024 @ 119.60–122.88 (usage log, shot 31); 025 @ 133.80–136.97 (usage log, shot 32); 028 @ 34.10–37.15 (usage log, shot 10)
4. **Description:** A dark rounded social comment composer ('Comment' title, avatar, outlined input pill, blue Post) blurs in near the top; the CTA keyword types in uppercase right after it is spoken while the caption shows the same keyword in a pill. Posting usually triggers UI-DM-LINK-DELIVERY. *When:* 'Comment X and I'll send you...' CTAs.
5. **Animation sequence:** f0-6: blur 20->0 + fade in → +~20 f: first letter typed on the spoken keyword; Post turns blue → every ~3 f: next letter → hold / Post tapped
6. **Duration / easing:** 0.7 (6 f in + typing ~20 chars/s) s · ease-out fade; linear typing
7. **Visual requirements:** Sheet #261D17, 870x144 px at x 100-970, y 250-394 (0.13-0.21 H), radius ~24, typed text ~70 px bold white, Post blue ~#1D9BF0 (est.).
8. **Reproduction:** filter blur(interpolate(f,[0,6],[20,0]))px + opacity; typed = KEYWORD.slice(0, Math.floor((f-typeStart)/3)).
9. **Implementation params:** `{"keyword": "string", "typeStart": "word frame", "framesPerChar": 3}`
   Basis: measured

### UI-CHAT-THREAD-STACK — Messenger thread: bubbles pop from the tail and push the stack up
*common · 6 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Messenger thread: bubbles pop from the tail and push the stack up
2. **Reference videos:** 002, 007, 008, 009, 010, 024
3. **Timestamps:** 007 @ 11.57–18.43 (Messenger thread re-enactment with bubble pop and stack push); 008 @ 11.80–18.27 (Messaging thread overlay: bubbles pop from the tail and push the stack up); 009 @ 11.60–18.37 (Messenger bubbles persist over cutting b-roll); 002 @ 17.43–22.90 (usage log, shot 6); 010 @ 11.03–11.65 (usage log, shot 8)
4. **Description:** A dialogue is acted out as WhatsApp-dark message bubbles. Each new bubble scales up from its tail corner (outgoing from bottom-right, incoming from bottom-left) in a fixed bottom slot while older bubbles slide up by its height. The stack is a screen-space overlay that survives hard cuts of the B-roll underneath; at a later cut the thread collapses to only the punchline bubble, which then fades. Tells an anecdote or objection without a character on screen. *When:* A remembered conversation, an objection, a client request, any 'they said / I said' beat. Also the DM punchline at the end of share CTAs.
5. **Animation sequence:** f0: new bubble at ~0.3-0.6 scale, faint, origin at its tail → f1-f4: grows to 1.0; earlier bubbles translate up by (new height + gap), ~80/60/32/20 px per frame → f5: settled (no overshoot in 007/008; slight in 009) → next beat: repeat; on a later cut keep only the newest bubble; fade it ~1 s later
6. **Duration / easing:** 0.1–0.17 per bubble (4-5 f @30, 6-9 f @60) s · ease-out, no overshoot (measured 008); slight overshoot variant (009 est.)
7. **Visual requirements:** Outgoing #005B4A/#005C4A right, incoming #1E2A32/#1F2A32 left, white text ~44-60 px, grey time #9AA0A6 ('9:41'), blue double tick ~#53BDEB; bubble width ~69% W (750 px); outgoing x 230-980, incoming x 22-831; stack 0.30-0.70 H.
8. **Reproduction:** messages = [{side, text, frame}]. Per bubble: s = spring({frame: f-m.frame, fps, config:{damping:200}, durationInFrames:5}); scale = interpolate(s,[0,1],[0.4,1]); transformOrigin = side==='out' ? '100% 100%' : '0% 100%'; opacity in 3 f. Stack: flex-column-reverse anchored at the entry slot, or translateY = -(sum of newer heights+gaps) driven by the same spring. Render in an overlay <Sequence> above the clip <Series>. Overshoot variant: spring({damping:18, stiffness:300}) from 0.6.
9. **Implementation params:** `{"messages": "[{side:'in'|'out', text, frame, time}]", "entrySlotY": "0.65 H", "damping": 200, "collapseAtFrame": "number|null"}`
   Basis: measured

### UI-CHAT-SEND-FLIGHT — Shared-element flight into a chat UI (send: text flies into a bubble; drop: object shrinks into a chip)
*common · 6 reels · formats: F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Shared-element flight into a chat UI (send: text flies into a bubble; drop: object shrinks into a chip)
2. **Reference videos:** 009, 010, 015, 020, 027, 039
3. **Timestamps:** 009 @ 3.617–3.717 (Send: composer text flies into a sent bubble, keyboard drops); 015 @ 15.97–16.17 (Folder shrinks into a chat composer as a path chip [UI-FOLDER-DROP-ATTACH]); 010 @ 3.20–3.65 (usage log, shot 2); 020 @ 0.00–4.33 (usage log, shot 1); 027 @ 0.00–4.73 (usage log, shot 1)
4. **Description:** An element tweens from its rect into a smaller rect inside a chat interface. On send, the composer text travels up and right, shrinking into a right-aligned sent bubble while the keyboard and palette slide down together and a status line with the brand mark appears ('Animating with /full-visual..'). In the drop variant, a 3D object that has been the story's container (a folder) scales down and drops into the agent's input field, crossfading into a small path chip ('keyframes/'); tool-call lines then read it. Continuity of the object is the point. *When:* The moment of handing something to the AI: sending a prompt, attaching a folder/file, dropping the story's container into the tool.
5. **Animation sequence:** f0: send tapped (button orange) / object above the composer → f1: send button greys → f2-f6: element translates + scales from source rect to target rect; keyboard translateY 0->100% → f6-f7: status line + placeholder result card appear / object crossfades into the chip
6. **Duration / easing:** 0.1–0.2 (6 f @60 for send; ~6 f @30 for drop) s · send: ease-out cubic; drop: ease-in (est.)
7. **Visual requirements:** Same UI redraw as the typing step; bubble right-aligned at ~0.31-0.33 H; chip = rounded mono label with folder glyph.
8. **Reproduction:** FLIP-style: measure fromRect and toRect; p = interpolate(frame,[s,s+6],[0,1],{easing:Easing.out(Easing.cubic)}); translate = lerp(from.xy,to.xy,p), scale = lerp(1,to.w/from.w,p). Keyboard: translateY = p*100%. Drop variant: Easing.in(Easing.cubic) and crossfade art->chip over the last 2 f.
9. **Implementation params:** `{"fromRect": "rect", "toRect": "rect", "frames": 6, "easing": "outCubic|inCubic", "dropKeyboard": true, "statusLine": "string|null"}`
   Basis: measured · Aliases: UI-FOLDER-DROP-ATTACH

### UI-AGENT-TODO-ADVANCE — Task progress list advances done/active/pending in sync with speech
*common · 6 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Task progress list advances done/active/pending in sync with speech
2. **Reference videos:** 005, 011, 019, 024, 039, 043
3. **Timestamps:** 005 @ 34.53–42.38 (Agent todo list ticking in sync with speech); 011 @ 10.23–21.73 (Phase stepper with done / active / pending states [UI-PIPELINE-STEPPER]); 019 @ 51.30–58.40 (usage log, shot 14); 024 @ 87.90–91.73 (usage log, shot 25); 039 @ 21.20–24.30 (usage log, shot 8)
4. **Description:** An agent-style checklist (vertical todo) or a one-line phase stepper ('SCRIPT ✓ → ANIMATE ✓ → CHECK ● → RENDER') whose item states are derived from the word timestamps: each spoken step ticks the previous item (green check + grey strikethrough / sage with check) and makes the next active (orange-bold with filled square / salmon with dot). A spinner header shows the active step, elapsed seconds and live token count; a render block with a frame counter and progress bar can run under the active step. A status line summarises the phase. *When:* Explaining a multi-step process the tool performs ('it finds the facts, writes the script, gives it a voice...').
5. **Animation sequence:** list fades in with all pending → on each step word (±0.1 s): previous -> done, current -> active → counters (tokens, seconds) run linearly the whole time → optional new item appends to set up the next line
6. **Duration / easing:** 7.85 (five items) / 11.5 stepper s · instant state swaps; counters linear
7. **Visual requirements:** Redrawn Claude Code todo UI: mono ~32 px; active #D96A43, tick #309754, struck #848388, normal #DCDBE0, bar track #0F111F; list at 0.22-0.34 H. Stepper: mono uppercase 14 px cap tracked, done #8CA091, active #DFCEC6 + dot, pending #6C6C6C at 0.25-0.27 H.
8. **Reproduction:** items.map(it => status = frame >= it.doneAt ? 'done' : frame >= it.activeAt ? 'active' : 'pending') with times from word.start - 0..3 f; tokens = base + 4*frame; strikethrough via text-decoration on done.
9. **Implementation params:** `{"items": "[{label, word}]", "layout": "vertical|stepper", "tokensPerFrame": 4, "statusLine": "string|null"}`
   Basis: mixed · Aliases: UI-PIPELINE-STEPPER

### UI-CARD-CAROUSEL-FAN — Card carousel: cards laid out by slot around a float 'active' index (stepped 3D fan or linear drift)
*common · 6 reels · formats: F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Card carousel: cards laid out by slot around a float 'active' index (stepped 3D fan or linear drift)
2. **Reference videos:** 015, 020, 022, 023, 027, 039
3. **Timestamps:** 015 @ 7.93–15.10 (Card stack fans into a 3D carousel that rotates one slot per keyword); 020 @ 13.33–17.17 (Drifting reel-card carousel under a CTA [UI-REEL-CAROUSEL-MARQUEE]); 022 @ 19.57–23.68 (usage log, shot 8 [UI-REEL-CAROUSEL-MARQUEE]); 023 @ 19.57–23.63 (usage log, shot 9 [UI-REEL-CAROUSEL-MARQUEE]); 027 @ 13.50–17.03 (usage log, shot 4 [UI-REEL-CAROUSEL-MARQUEE])
4. **Description:** A row of identical cards whose position, rotation, scale and brightness are a function of distance from a moving 'active' index. Stepped mode: a stack fans out into a centre card plus rotated-back neighbours cropped at the frame edges, and on each new keyword the carousel turns one slot with horizontal motion blur so the matching card lands centre. Drift mode: a single row of playing reel cards with views pills drifts slowly right-to-left under a CTA headline, bleeding off both edges, with scale/brightness falling off from the centre (coverflow without rotation). *When:* Stepped: a list of rules/options named one by one. Drift: a 'look how many' showcase under a CTA or end headline.
5. **Animation sequence:** stepped: fan-out 8 f from a stack → per keyword: active += 1 over ~6 f, blur peaks mid-swap → drift: cards pixel-resolve in place (~17 f), then active increases linearly
6. **Duration / easing:** 0.2 per step; drift 3–4 s s · stepped: ease-in-out / spring({damping:30, stiffness:200}); drift: linear (~0.13 W/s est.)
7. **Visual requirements:** 3+ identical cards; stepped centre card 824x960 (76% W) at y 0.28-0.78 H; drift centre card ~0.16 W at 0.50-0.66 H with views pills.
8. **Reproduction:** For slot s, d = s - active: x = W/2 + d*620 px; rotateY = -d*35deg; translateZ = -|d|*200 (stepped) or 0 (drift); scale = interpolate(|d|,[0,2],[1,0.8]); brightness likewise; blur ∝ |d active/df|. Stepped: active = sum of springs fired at each keyword. Drift: active = (frame-start)*0.03 (≈4.5 px/f).
9. **Implementation params:** `{"cards": "[node]", "mode": "stepped|drift", "slotSpacingPx": 620, "rotateYPerSlot": 35, "keywords": "[frame]"}`
   Basis: mixed · Aliases: UI-REEL-CAROUSEL-MARQUEE

### UI-CHECKLIST-CHIP — Status chips stamp items one per beat (✓ step done, SOURCE ✓, CUT · NO SOURCE)
*common · 5 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Status chips stamp items one per beat (✓ step done, SOURCE ✓, CUT · NO SOURCE)
2. **Reference videos:** 004, 013, 019, 025, 030
3. **Timestamps:** 004 @ 31.72, 32.57 (Green check chips stacking on a card); 013 @ 24.70–26.87 (Every claim earns a source chip; unsourced claim is cut [UI-SOURCE-CHECKLIST]); 019 @ 22.80–30.90 (usage log, shot 8); 025 @ 45.90–51.90 (usage log, shot 15); 030 @ 6.30–10.10 (usage log, shot 2 [UI-SOURCE-CHECKLIST])
4. **Description:** Each named item earns a small status chip as it is spoken. Card variant: green check chips (check in circle + bold uppercase green text on dark-green fill with green stroke) stack downward at a card's top-left. Claim-row variant: rows (white bold claim, tiny grey domain) arrive ~0.6 s apart each with a green 'SOURCE ✓' chip a frame later; an unsourced row arrives grey and struck through and gets a tilted red 'CUT · NO SOURCE' stamp; a primary source gets a neutral chip. *When:* Showing rigour or completion: steps done, facts verified, claims sourced or rejected.
5. **Animation sequence:** row/chip opacity 0.3 -> 0.9 -> 1 over 3-4 f with ~4% overshoot (or row translateX 12 -> 0 over 4 f) → chip 1 f after its row → rejected row: grey + strikethrough, stamp slams 2-3 f
6. **Duration / easing:** 0.07–0.13 per chip; rows ~0.6 s apart s · ease-out with ~4% overshoot
7. **Visual requirements:** Chip green #4EDE9E/#4ADE80 text+stroke on dark green, ~165x60 px two-line; stamp red ~#E5484D on white, rotate -5deg; struck text ~#6B6B6B.
8. **Reproduction:** chip: opacity interpolate over 3 f + scale spring({damping:14, stiffness:300}) 0.96->1; stack flex-column gap 8 px. rows: opacity 0.4->1 + translateX 12->0 over 4 f; stamp = OBJ stamp-slam at rotate(-5deg).
9. **Implementation params:** `{"items": "[{label, sub, status:'ok'|'cut'|'neutral', frame}]", "layout": "chipStack|rows"}`
   Basis: mixed · Aliases: UI-SOURCE-CHECKLIST

### UI-COMMAND-CHIP — Branded command chip pops in over footage
*common · 5 reels · formats: F1-DARK-STAGE-EXPLAINER, F4-UI-PRODUCT-PROMO*

1. **Name:** Branded command chip pops in over footage
2. **Reference videos:** 007, 008, 009, 010, 036
3. **Timestamps:** 007 @ 10.75–11.50 (Branded command chip pops in over footage); 009 @ 10.75–11.50 (Branded command chip scales in over footage); 010 @ 10.25–11.02 (Command chip pops with overshoot); 008 @ 10.57–11.80 (usage log, shot 6); 036 @ 93.70–96.92 (usage log, shot 25)
4. **Description:** A dark rounded pill with a pixel-art mascot and the command ('/full-visual') in brand orange scales up from ~0.3x with a quick blur and small overshoot, idles with a 2-pose sprite flicker, then shrinks or drifts down and fades just before the cut. Names the tool as the hero of the shot. *When:* When the VO names the command/skill/product during a showcase clip ('you just need an /x').
5. **Animation sequence:** f0: ~0.3-0.35x, blurred, faint → f2-f6 @60: ~50% -> 85% → f10: peak ~105-110% → f12: settled 1.0 → hold; mascot sprite flickers every ~9 f → exit 4-6 f: shrink + fade or drift down 20 px + fade, ending on the cut
6. **Duration / easing:** 0.2–0.35 in; exit 0.07–0.1 s · back-out spring (5-10% overshoot) or ease-out quint (009)
7. **Visual requirements:** Pill #181818 ~85% opacity (or #1A1A15) with thin light border, orange #D87858/#D97757 text + sprite; ~430-690 px wide; centred x 0.5 W, y ~0.62-0.64 H.
8. **Reproduction:** scale = interpolate(spring({frame, fps, config:{damping:12, stiffness:180-200}}),[0,1],[0.3,1]); blur = interpolate(frame,[0,4],[8,0]); opacity 0->1 over 3-4 f. Sprite pose = Math.floor(frame/9)%2. Exit: scale 1->0.8 + opacity over 4 f ending 1 f before the cut.
9. **Implementation params:** `{"command": "/full-visual", "icon": "sprite", "damping": 12, "stiffness": 190, "exit": "shrink|drift"}`
   Basis: mixed

### UI-DM-LINK-DELIVERY — Comment answered by a DM: notification drops in and delivers the links
*common · 5 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Comment answered by a DM: notification drops in and delivers the links
2. **Reference videos:** 024, 025, 028, 031, 039
3. **Timestamps:** 024 @ 120.8–122.88 (Comment CTA answered with a DM of links); 028 @ 36.43–37.0 (DM notification banner delivers the CTA link); 025 @ 133.80–136.97 (usage log, shot 32); 031 @ 26.73–30.87 (usage log, shot 13); 039 @ 59.40–61.65 (usage log, shot 20)
4. **Description:** After the viewer's keyword comment posts, an iOS-style notification banner from the creator drops from the top (blurred for 1-2 f), and either the link inside highlights on the spoken 'link' or the banner opens a DM thread with link cards (avatar, repo, star count, URL). *When:* Second half of a comment-keyword CTA: show the promise being fulfilled.
5. **Animation sequence:** f0: comment posted → f2-f4: banner translateY -100% -> 0 with blur → f8-12: link highlight width grows / 3-frame crossfade into DM thread with link cards
6. **Duration / easing:** 0.07 banner; up to 2.0 with thread s · ease-out slide; 3-frame crossfade
7. **Visual requirements:** Redrawn banner (avatar, handle, 'now', message) at ~0.21-0.26 H; Instagram DM thread with link cards.
8. **Reproduction:** banner translateY interpolate(f,[0,2],[-100,0])% + blur 6->0; highlight rect width interpolate over 4 f; thread = crossfade 3 f.
9. **Implementation params:** `{"message": "string", "links": "[{title, url, meta}]", "mode": "bannerHighlight|openThread"}`
   Basis: measured

### UI-RENDER-PROGRESS — Process sweep: a counter/playhead/scan line runs and marks each item as it passes
*common · 4 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Process sweep: a counter/playhead/scan line runs and marks each item as it passes
2. **Reference videos:** 013, 015, 030, 039
3. **Timestamps:** 013 @ 41.10–44.70 (Render panel: frame counter, filmstrip, live preview); 015 @ 13.53–14.57 (QA frame grid with checks, flags and a frames-checked counter [UI-QA-FRAME-GRID]); 039 @ 24.5–25.1 (Scan line flags the winners in a reel grid [UI-GRID-SCAN-WINNERS]); 030 @ 14.83–15.83 (Playhead scrub that boxes and labels every word [UI-WORD-ALIGN-SCRUB])
4. **Description:** One progress value p(t) drives both a readout and per-item state: every item whose position/index is below p gets marked. Render: big counter '/ 4,714 frames', slots fill with thumbnails under a playhead box, a preview flips through frames. QA: thumbnail grid stamped with green checks and red flags while 'frames checked N / total' runs, ending in an error pill flipping to a green pass. Scan: a gold line sweeps down a grid of reels and outlines the winners with big 'VIEWS 9M' labels. Align: a playhead sweeps a waveform, boxing and labelling each word, ending '395 of 395 words aligned'. Makes invisible machine work watchable. *When:* Rendering, checking, scanning, aligning, analysing: any automated pass over many items.
5. **Animation sequence:** panel in with counter at 0 (hold a beat) → p runs over 0.6-1.5 s → items with index/total < p (or y < scanY) get their mark (thumbnail, check/flag, outline+label, box+label blur-in 2 f) → at p = 1: final status flips (green pass pill / status line)
6. **Duration / easing:** 0.6–1.53 s · render: easeInOutCubic (013, est. fit); QA counter ease-in then fast (est.); scan and align: linear
7. **Visual requirements:** Panel #141316, spec label ('RENDERING · 1080 × 1920 · 60 FPS'), counter ~100 px bold white with grey suffix ~#9A9A9A; reel's own frames as thumbnails; scan/labels gold #C8A868; waveform blue #4F86F0 (est.), pass green #38E848.
8. **Reproduction:** p = interpolate(f,[s,s+N],[0,1],{easing}); n = Math.round(total*p); item i marked if i/count < p (grid/slots), or if scanY > item.y (scan), or if playheadX > word.x (align); marks enter with opacity/blur 2 f; final status swaps colour at the cue frame.
9. **Implementation params:** `{"items": "[...]", "total": "number", "frames": "number", "easing": "inOutCubic|linear", "mark": "thumbnail|checkFlag|outlineLabel|wordBox", "finalStatus": "string"}`
   Basis: measured · Aliases: UI-QA-FRAME-GRID, UI-GRID-SCAN-WINNERS, UI-WORD-ALIGN-SCRUB

### UI-ERROR-DIALOG-CASCADE — UI failure state: the interface itself breaks to show the pain (dialog cascade, Not Responding washout, 404 rows)
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** UI failure state: the interface itself breaks to show the pain (dialog cascade, Not Responding washout, 404 rows)
2. **Reference videos:** 016, 017, 018, 024
3. **Timestamps:** 017 @ 21.13–21.77 (Error dialogs pile up on an editor); 016 @ 40.33–41.17 (Promoted app window freezes: Not Responding washout and spinner [UI-FROZEN-WASHOUT]); 024 @ 78.6–79.4 (URL rows stamped 404 [UI-DEAD-LINK-404]); 018 @ 1.70–3.30 (usage log, shot 2)
4. **Description:** Pain is shown as UI breaking rather than told. Cascade: on a redrawn editor, OS dialogs pile up down-right, one per beat (Exporting, Export failed, Missing file, Save changes?) and an error badge turns red. Freeze: a card lifts into a full app window whose title gains '(Not Responding)', the content washes out to pale grey in 3 frames and a busy spinner keeps spinning, with a leader callout. Takedown: URL rows get a red '404' and a grey 'not the page you're looking for' line. *When:* Describing a problem, a failure or a loss: crashes, slow apps, deleted repos, broken workflows.
5. **Animation sequence:** failure surface is shown (editor, window, link list) → per beat: a failure marker lands (dialog pop 3 f / title swap + washout 3 f / red 404) → spinner keeps rotating or badge stays red → optional callout label + leader
6. **Duration / easing:** 0.4–0.83 s · ease-out pops ~3 f; washout linear; promote ease-out
7. **Visual requirements:** Redrawn OS dialogs with blue/red/yellow icons (red ~#E5484D, blue ~#2F80ED, yellow ~#F2C94C est.); Windows Chrome frame + spinner ~#2D9CDB; light URL row cards with mono URL.
8. **Reproduction:** Cascade: dialogs[i] offset (i*22, i*22) px, enter opacity + scale 0.96->1 over 3 f at word times. Washout: white overlay opacity 0->0.6 over 3 f; spinner rotate = frame*12deg. 404: status cell text swap to red at its frame.
9. **Implementation params:** `{"mode": "dialogCascade|notResponding|deadLinks", "beats": "[{frame, label}]"}`
   Basis: mixed · Aliases: UI-FROZEN-WASHOUT, UI-DEAD-LINK-404

### UI-REEL-ASSEMBLY-LAYERS — Build-up on spoken words: each named part is added to a UI or preview as it is said
*common · 4 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Build-up on spoken words: each named part is added to a UI or preview as it is said
2. **Reference videos:** 017, 018, 030, 039
3. **Timestamps:** 017 @ 13.07–16.00 (Post assembles feature by feature on spoken words); 030 @ 25.8–27.6 (Layer toggles flip on spoken words and relight the preview [UI-TOGGLE-LAYER-ON-WORD]); 039 @ 25.4–28.2 (Empty timeline fills one track per spoken verb [UI-TIMELINE-TRACK-BUILD]); 018 @ 21.03–24.80 (usage log, shot 11)
4. **Description:** An empty or bare UI gains one layer per spoken noun/verb, on the word. Phone variant: a reel mock gains voice waveform, captions, a Post pill that flips orange -> green 'Posted', then a view counter. Toggle variant: the preview rewinds to a flat grey render and each toggle (Key light, Shadows, Details) flips on its word while the preview gains that render pass with a sheen. Timeline variant: dashed empty tracks fill one per verb (WORDS type in, VOICE waveform draws, FRAMES pop with glow, review strip). *When:* Listing what a tool produces or how a result is built up ('it writes, records, animates, checks').
5. **Animation sequence:** bare state shown → word 1: layer 1 blur-in / switch on (2 f) + relight (~5 f) → word n: layer n → final: status flip and/or counter
6. **Duration / easing:** 2.8–2.9 for 4 layers; per layer 0.07–0.2 s · switch instant; layer reveals linear or ease-out pops; counter expo-out
7. **Visual requirements:** Phone mock with reels UI, waveform orange ~#E07B3C, Post #D36856 -> Posted ~#2DBE5C (est.); separable render passes for the toggle variant; timeline component.
8. **Reproduction:** layers = [{word, node}]; each layer opacity/blur driven by its word frame (blur 6->0 over 2 f); toggle knob instant; render-pass image opacity interpolate over 5 f Easing.out; waveform draws via clipPath width linear.
9. **Implementation params:** `{"layers": "[{word, kind, node}]", "surface": "phone|preview|timeline"}`
   Basis: mixed · Aliases: UI-TOGGLE-LAYER-ON-WORD, UI-TIMELINE-TRACK-BUILD

### UI-LCD-INSTRUMENT-READOUT — Instrument readout mounted in the scene (LCD, thermal spot meter, oscilloscope) carries the narrated number
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Instrument readout mounted in the scene (LCD, thermal spot meter, oscilloscope) carries the narrated number
2. **Reference videos:** 041, 042, 043
3. **Timestamps:** 043 @ 21.3–28.5, 45.8–50.7, 54–59.8, 75.4–83.5, 83.5–90.4 (Amber seven-segment LCD readouts mounted on machines); 042 @ 39.93–41.0 (Thermal camera with live spot temperature [UI-THERMAL-CAM-READOUT]); 041 @ 13.93–15.97 (Oscilloscope panel with rate counter [UI-SCOPE-FREQ-READOUT])
4. **Description:** A physical/scientific instrument readout lives on or beside the object and changes in place to carry the number the narration needs. LCD: small dark panel with tiny uppercase label over amber seven-segment digits with faint unlit '8' ghosts. Thermal: false-colour image with a crosshair spot temperature that climbs linearly while the palette brightens in sync, holding at a threshold tick on a vertical scale. Scope: a dark CH1 panel slides up with a yellow sine trace that compresses into a dense block while a side card counts to the rate. *When:* Physical/science explainers where numbers belong to machines (purity, wavelength, temperature, frequency).
5. **Animation sequence:** instrument present with the set (or panel slides up ~6 f) → on the spoken number: value steps / rolls / climbs → coupled visual changes in sync (palette, trace density) → holds at the target or threshold
6. **Duration / easing:** 0.5–2.0 s · LCD: steps, digit roll or expo-out; thermal: linear ~0.47 °C/f; scope: panel spring ease-out, counter expo-out (est.)
7. **Visual requirements:** LCD: DSEG7-style font, digit core #FFEDCE, glow #E8B868, panel #181818, ghost 8s at ~10%, ~260x110 px. Thermal: palette #87110C -> #A74D14 -> #FCEF8D, scale bar right edge. Scope: ~1080x250 band at 0.58-0.70 H, trace #EBD793.
8. **Reproduction:** <LcdReadout label value ghost='88,888'/> with value from interpolate per scene. Thermal: temp = interpolate(f,[0,26],[22.7,35]); palette via LUT/CSS filter keyed to temp. Scope: panel translateY spring({damping:200}); SVG sine with cycles interpolate 1->40; counter Math.round(interpolate(f,[0,40],[0,100000],{easing:Easing.out(Easing.exp)})).
9. **Implementation params:** `{"kind": "lcd|thermal|scope", "label": "string", "from": "number", "to": "number", "frames": "number", "unit": "string"}`
   Basis: mixed · Aliases: UI-THERMAL-CAM-READOUT, UI-SCOPE-FREQ-READOUT

### UI-CODE-RENDER-SPLIT — Making-of split: rendered scene on top, its live source code below
*common · 3 reels · formats: F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Making-of split: rendered scene on top, its live source code below
2. **Reference videos:** 022, 023, 030
3. **Timestamps:** 022 @ 0.00–19.57 (Render preview over live code editor); 023 @ 0.00–19.57 (Making-of split: render on top, its source code below); 030 @ 16.13–20.20 (usage log, shot 5)
4. **Description:** The body of the reel is a fixed horizontal split: top ~57-59% plays the finished animation, bottom ~41-43% is a dark mac-style editor showing the scene file that produces it. On each render scene change the editor clears to a cursor on line 1 and re-streams the new file (~20-35 chars/frame); a maroon active-line band with a pink block cursor then walks down one line every 4-6 f, auto-scrolling, acting as a code playhead. cue('word') strings in the code carry the script, so the code doubles as the caption. *When:* Music-only 'made with code' demos; any proof that a visual is generated by code.
5. **Animation sequence:** file switch (synced to render scene change, may lag ≤9 f): editor blank + cursor → +1 f: first line → +20 f: ~12-14 lines → then line-walk 1 line / 4-6 f, keep active line 3-5 rows from top
6. **Duration / easing:** whole reel (19.57 s) s · typing constant; scroll smooth (spring); highlight steps instantly
7. **Visual requirements:** Editor bg #0F141A, title bar #12151B with traffic lights (~17 px dots at y 1168) and grey path #686D6F; code #CCCFD6 JetBrains-Mono-like 22-26 px, line pitch 37.6-37.7 px; pink keywords, yellow strings, grey comments; pink block cursor ~#E0386A, maroon band ~#21121B-#3A1424.
8. **Reproduction:** Two stacked <AbsoluteFill>s: render <Sequence> in top 1104-1140 px; <CodePane file text start/> fed from the same scene table. chars = Math.floor((frame-start)*25); activeLine = base + Math.floor((frame-walkStart)/5); translateY = -(activeLine-4)*37.6 (springed).
9. **Implementation params:** `{"scenes": "[{clip, file, source}]", "splitY": 1140, "charsPerFrame": 25, "framesPerLine": 5}`
   Basis: mixed

### UI-TOUCH-RING — Touch-point rings mark where a device registers contact
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Touch-point rings mark where a device registers contact
2. **Reference videos:** 002, 003, 037
3. **Timestamps:** 003 @ 44.3, 48, 49.4–51, 64.8–65.3, 79.5 (Touch-point rings on contact); 002 @ 5.97–12.87 (usage log, shot 3); 037 @ 33.00–38.80 (usage log, shot 8)
4. **Description:** Thin circular rings pop where a screen detects a touch: green on a detected cluster, white under pinch fingertips, faint ghosts under raindrops. Makes the invisible sensing layer visible. *When:* Explaining how touch input is sensed (touch zones, palm rejection, water), or as the contact marker under UI-TAP-DEMO.
5. **Animation sequence:** ring pops at contact (scale 0.6 -> 1, opacity 0 -> 1) → holds while contact persists → fades on lift
6. **Duration / easing:** 0.2 pop s · ease-out pop / spring
7. **Visual requirements:** 2 px stroke circles; green for detected, white for fingertips, ~20% opacity ghosts for false contacts.
8. **Reproduction:** circle r ~36 px, strokeWidth 2; scale = interpolate(spring({damping:14, stiffness:220}),[0,1],[0.6,1]); opacity 0->1 over 3 f; colour by state.
9. **Implementation params:** `{"points": "[{x, y, frame, state:'detected'|'finger'|'ghost'}]"}`
   Basis: estimated

### UI-RULE-FILE-CARD — Cream markdown file card as a container (rule + demo window, A/B result, rising script sheet)
*common · 3 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Cream markdown file card as a container (rule + demo window, A/B result, rising script sheet)
2. **Reference videos:** 015, 028, 030
3. **Timestamps:** 015 @ 7.6–15.1 (Rule card: tab label, mono filename, bold rule, demo window); 028 @ 32.27–33.67 (A/B test result card [UI-AB-VARIANT-CARD]); 030 @ 11.77–12.6 (Cream document sheet rises over a card, prefilled [UI-DOC-SHEET-RISE])
4. **Description:** A cream paper card styled as a markdown/text file carries one unit of the method: tab label, mono filename, bold rule sentence, grey mono note, and a dark rounded media window that demonstrates it live. Variants: an A/B card with two clip windows where the loser gets 'not posted' and the winner's views roll up; a cream script.txt sheet that slides up from the card's bottom edge in 4 frames, already holding the picked text, then types the rest with a red block cursor. *When:* Teaching a method as files/rules (skill folders, playbooks), showing an experiment result, or turning a choice into a written document.
5. **Animation sequence:** card lifts from a stack/folder and scales up (~8 f ease-out) or is present → media window plays / counter rolls on the winner → sheet variant: top edge enters, covers card in 4 f (expo-out), then type-on 5-8 chars/f → returns to the fanned stack
6. **Duration / easing:** 0.13 (sheet) – 1.4 (A/B) s · ease-out lift; strong expo-out sheet; linear type-on
7. **Visual requirements:** Card #ECE6CF-#F4F1E2 (#EEE9D6 A/B, #F3EEE2 sheet est.), rule title ~40-44 px bold black, filename ~20 px mono (orange on sheet), media window ~#111 rounded; A/B card 814x935 at full promote.
8. **Reproduction:** <RuleCard tab filename rule note>{demo}</RuleCard> where demo is any <Sequence>. A/B: two <OffthreadVideo> tiles + UI-STAT-PILL-COUNTUP under B. Sheet: translateY interpolate(f,[0,4],[cardH,0],{easing:Easing.out(Easing.exp)}), text.slice by frame with red block cursor.
9. **Implementation params:** `{"tab": "string", "filename": "string", "rule": "string", "note": "string", "demo": "node", "mode": "rule|abTest|sheetRise"}`
   Basis: mixed · Aliases: UI-AB-VARIANT-CARD, UI-DOC-SHEET-RISE

### UI-SCROLL-BLUR — Whip scroll/scrub with directional motion blur (page jump, timeline rewind, fast-forward to 'now')
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Whip scroll/scrub with directional motion blur (page jump, timeline rewind, fast-forward to 'now')
2. **Reference videos:** 016, 026, 039
3. **Timestamps:** 016 @ 51.07–51.40 (Whip scroll with heavy vertical blur); 039 @ 12.73–12.93, 34.2–34.4, 5.17–5.37 (Timeline whip-scrub to a time (rewind / fast-forward) [UI-TIMELINE-REWIND-SCRUB]); 039 @ 33.6–34.6 (The reel's own timeline, scrubbed to right now [UI-SELF-TIMELINE-NOW]); 026 @ 90.56–100.30 (usage log, shot 17)
4. **Description:** Instead of cutting, scrollable content whips to a far position in ~6-10 frames with streaked motion blur along the scroll axis. Page variant: a redrawn web page jumps from the hero to a deep section. Timeline variant: on a cue word the timeline whips horizontally while the timecode races (6.36 -> 0.00) and lands on frame 0, then resumes. Self-reference variant: the editor shows this very reel 'FROM 0:00', then fast-forwards to 'THIS VIDEO, RIGHT NOW' with a timecode matching real playback. *When:* Jumping to a far part of a page/document/timeline; rewind or 'right now' meta beats; switching projects.
5. **Animation sequence:** f0: content at rest → f1-f5: position eases across, blur peaks mid-move, readout races → f6+: lands, target outlined or label shown, playback resumes
6. **Duration / easing:** 0.23–1.0 s · ease-in-out (cubic)
7. **Visual requirements:** Full-length page capture or timeline component; gold labels #D8B868 for 'RIGHT NOW'.
8. **Reproduction:** pos = interpolate(f,[s,s+N],[from,to],{easing:Easing.inOut(Easing.cubic)}); directional blur via SVG feGaussianBlur stdDeviation '0 k' (vertical) or 'k 0' (horizontal) with k ∝ |dpos/df| (cap ~24); timecode = pos/pxPerSec. Self variant: feed the composition's own thumbnails; timecode = frame/fps.
9. **Implementation params:** `{"axis": "x|y", "from": "number", "to": "number", "frames": "6-30", "showTimecode": false}`
   Basis: mixed · Aliases: UI-TIMELINE-REWIND-SCRUB, UI-SELF-TIMELINE-NOW

### UI-DIEGETIC-SCREEN-INSERT — In-world screen mirrors the UI insert (state switches before the cut)
*signature · 2 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** In-world screen mirrors the UI insert (state switches before the cut)
2. **Reference videos:** 005, 037
3. **Timestamps:** 005 @ 5.2–42.4 (In-world screen mirrors the UI insert); 037 @ 64.80–69.40 (usage log, shot 16)
4. **Description:** A device in the 3D scene always shows the current state of the process (terminal, website, checklist, render log). Before cutting to a full-frame POV insert of that screen, the in-world screen switches first (~0.25 s earlier), so the insert feels motivated and continuity holds when cutting back. *When:* Reels mixing a 3D/photoreal set with full-frame UI inserts.
5. **Animation sequence:** wide: screen shows state N → screen swaps to N+1 → ~0.25 s later: hard cut to the full-frame insert → cut back: screen still shows the same state
6. **Duration / easing:** 0.25 lead s · instant swaps
7. **Visual requirements:** UI rendered as a texture on the in-scene screen and as a flat full-frame component; insert spans full width at y ~225-870 px.
8. **Reproduction:** One UI component driven by one state timeline, rendered twice: as a perspective texture in wides and full-frame in inserts. Switch state ≥7 f before the cut.
9. **Implementation params:** `{"stateTimeline": "[{frame, state}]", "leadFrames": 7}`
   Basis: measured

### UI-PROMPT-RESULT-LOOP — Prompt -> generate -> result card -> views, repeated in fixed slots
*signature · 2 reels · formats: F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Prompt -> generate -> result card -> views, repeated in fixed slots
2. **Reference videos:** 020, 027
3. **Timestamps:** 020 @ 0.00–13.00 (Prompt -> generate -> result card loop in fixed slots); 027 @ 0.00–13.50 (Prompt -> generate -> result card -> views, repeated in fixed slots)
4. **Description:** The whole reel is one redrawn chat app replaying the same state machine 3 times in near-identical ~130-frame slots: type prompt with slash command -> send flight -> header n/3 ticks -> 'Animating with /skill...' status -> preview pixel-resolves while the generated reel already plays -> card expands to ~76-79% W -> bold title blurs in -> views pill counts up -> hold -> hard cut to the next empty composer. Repetition is the argument: it works every time. *When:* Music-only template/product demos where proof is volume: N prompts, N finished results.
5. **Animation sequence:** slot f0: cut on empty composer, keyboard up (cycle 1 may cold-open mid-typing) → f+5: '/' typed; f+6 skill chip → typing 1 char/f → send flight ~6 f; header n/3 rolls → dot-matrix preview resolves ~14 f (f53-63) → card expands ~5 f (f69-75) → title blur-in 2 f (~13 f later) → views count-up 14-20 f → hold ~30 f → hard cut at slot end
6. **Duration / easing:** 4.33–4.73 per slot (130–142 f @30) s · linear typing; ease-out expand; counter expo-out (020) / easeOutQuart 20 f (027)
7. **Visual requirements:** Redrawn Claude mobile chat (bg #1B1B16, coral #CE6C52), iOS keyboard, three finished clips to embed, real view numbers.
8. **Reproduction:** <Series> of <Series.Sequence durationInFrames={131}> each rendering <PromptCycle prompt clip title views/>; every sub-step is an offset in one shared timing table so all cycles match. Expanded card x 128-980 (79% W), centre ~0.37 H.
9. **Implementation params:** `{"cycles": "[{prompt, clip, title, views}]", "slotFrames": 131, "timingTable": "object"}`
   Basis: measured

### UI-LIVE-COUNTDOWN-TIMER — Clock UI conveys time: real-time participatory countdown, or stepped time-lapse clock
*signature · 2 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Clock UI conveys time: real-time participatory countdown, or stepped time-lapse clock
2. **Reference videos:** 032, 042
3. **Timestamps:** 032 @ 8.73–39.23 (Real-time participatory countdown pill); 042 @ 64.4–64.8 (In-world menubar clock time-lapse [UI-MENUBAR-CLOCK-SKIP])
4. **Description:** A clock string drives the beat. Countdown: on the instruction verb a small dark pill appears top-right with '00:30', a '30 sec' sublabel and an orange-ringed pause icon, and counts down in real time at 1 Hz as a screen-space HUD across every camera move, so the reel itself is the 30 s hold; the VO counts the last three ticks; at 00:00 it becomes an iOS 'Timer' alert. Time-lapse: an in-world menubar clock jumps ~1 hour per frame while the battery stays at 100%, showing 'all day'. *When:* Countdown: an exercise/hold the viewer does along with the reel. Time-lapse: 'all day', 'hours later', endurance claims.
5. **Animation sequence:** countdown: pill blurs in 2-3 f with full time → first tick ~0.8 s after appearing, then 1 Hz → 00:00 on the cue word; digits fade (4 f); alert label + button fade in → time-lapse: clock text steps every frame for ~12 f
6. **Duration / easing:** countdown 30.5; time-lapse 0.4 s · step ticks; 3-5 f fades
7. **Visual requirements:** Dark translucent pill ~420x110, digits ~160x70 #F7F6F6, orange ring #E8A838 at x 0.60-0.98 W, y 0.315 H. Menubar redrawn at legible size.
8. **Reproduction:** secondsLeft = 30 - Math.floor((frame-start-24)/fps); render outside the camera transform. Time-lapse: label = format(startTime + Math.floor(frame-start)*3600 s), battery fixed.
9. **Implementation params:** `{"mode": "countdown|timelapse", "seconds": 30, "stepPerFrame": "1h"}`
   Basis: measured · Aliases: UI-MENUBAR-CLOCK-SKIP

### UI-OPTION-PICKER — N options fill a panel, then one is picked
*signature · 2 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** N options fill a panel, then one is picked
2. **Reference videos:** 013, 030
3. **Timestamps:** 013 @ 21.00–22.73, 52.77–53.97 (N options fill, then one is picked); 030 @ 10.10–12.83 (usage log, shot 3)
4. **Description:** A dark panel with a small uppercase title and N empty slots; options fade in left to right on a 3-frame stagger, a '→ YOU PICK' label appears, then the pick gets a white outline (or blue radio tick) and the others dim. In a recap the picked card expands to full screen. *When:* The tool proposes options and the human chooses (hooks, thumbnails, scripts).
5. **Animation sequence:** tiles fill, 3-f stagger (opacity + blur 6->0) → +10 f: '→ YOU PICK' → +25 f: outline on the pick, others to ~45% opacity
6. **Duration / easing:** 0.5 s · ease-out per tile (est.)
7. **Visual requirements:** Panel #141316 at ~0.07-0.94 W, 0.16-0.36 H; outline #FFFFFF 2 px r10; radio #3B82F6 (est.).
8. **Reproduction:** tiles.map((t,i)=> delay i*3: opacity + blur(6->0)); selected: border 2px #fff radius 10; others opacity 0.45.
9. **Implementation params:** `{"options": "[node]", "pickIndex": "number", "label": "→ YOU PICK"}`
   Basis: mixed

### UI-TEXT-DRAG-SELECT — Selection/range wipe across a text run or span
*signature · 2 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Selection/range wipe across a text run or span
2. **Reference videos:** 005, 039
3. **Timestamps:** 005 @ 27.18–27.93 (Text drag-select highlight); 039 @ 13.73–13.90, 42.3 (Gold range bracket marks a span [UI-TIMELINE-RANGE-BRACKET])
4. **Description:** A translucent highlight rect grows left to right over a span. Text variant: a blue selection highlight sweeps a webpage headline and body copy line by line ('copy this site') without a cursor close-up. Range variant: a translucent gold box with a thin gold border widens over a time span across the tracks with an uppercase mono label above ('FIRST SECOND'). *When:* Selecting/copying content; marking a span of time or a region that the VO names.
5. **Animation sequence:** label fades in (range) → rect width grows L->R (per line for text, ~5 f for range) → holds while discussed
6. **Duration / easing:** 0.2–0.75 s · near-linear (cursor-paced) for text; ease-out for range
7. **Visual requirements:** Selection blue ~#2F55C8 (est.); gold #C8A868 at ~18% fill with 2 px stroke.
8. **Reproduction:** Text: per-line rects whose widths are interpolated linearly across the total selected character count. Range: width = interpolate(f,[0,5],[0,spanPx],{easing:Easing.out(Easing.cubic)}).
9. **Implementation params:** `{"mode": "textSelect|rangeBracket", "lines|span": "rects", "label": "string|null", "colour": "token"}`
   Basis: mixed · Aliases: UI-TIMELINE-RANGE-BRACKET

### UI-LOCKSCREEN-NOTIF-STACK — Notification stack: system cards slide in one per spoken phrase
*signature · 2 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Notification stack: system cards slide in one per spoken phrase
2. **Reference videos:** 013, 044
3. **Timestamps:** 013 @ 0.00–3.10 (Lock-screen notification stack states the problem); 044 @ 113.70–133.43 (usage log, shot 15)
4. **Description:** A lock screen (big clock) collects dark translucent notification cards ('Your last video · 6 views', 'The one before · 13 views'...). Each card slides in from the right with motion blur and stacks below the last, one per spoken phrase; the whole stack blur-fades out before the cut. States a problem as evidence the viewer recognises from their own phone. *When:* Hooks that state a pain through accumulating evidence (low views, missed calls, alerts).
5. **Animation sequence:** f0: clock + card 1 present → per phrase: card ghost from the right (+120 px, blur 8) → +3-4 f: settled below the previous card → end: stack blur-fades out over ~3 f before the cut
6. **Duration / easing:** 0.13 per card s · ease-out, no overshoot
7. **Visual requirements:** SF-Pro-like bold clock ~0.10 H; cards ~#1C1C1E at ~80% with thumbnail, small grey label over large bold number; cards 0.13-0.27 H, centred ~0.45 W.
8. **Reproduction:** per card: translateX interpolate(f,[s,s+4],[120,0],{easing:Easing.out(Easing.cubic)}) + blur 8->0 px + opacity; y = index*(cardH+12).
9. **Implementation params:** `{"cards": "[{label, value, thumb, frame}]", "clock": "9:41"}`
   Basis: mixed

### UI-AGENT-FANOUT-LOG — Parallel agent fan-out log with a rolling window
*signature · 2 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Parallel agent fan-out log with a rolling window
2. **Reference videos:** 011, 026
3. **Timestamps:** 011 @ 4.70–8.30 (Parallel agent fan-out log with rolling window); 026 @ 139.97–144.47 (usage log, shot 22)
4. **Description:** Terminal log under 'Running N agents… (ctrl+o to expand)'. Agents append one every ~3 frames as 2-line rows (spinner + 'agent 0NN · script: <topic> · X.Xk tokens', then a highlighted model chip and the current tool call). Past ~8 rows the oldest collapse into a '+N more agents' line so the block keeps a fixed height; token counts tick every frame. Scale shown as speed. *When:* 'It runs 100 agents in parallel' type claims; any scale-of-work beat in a CLI context.
5. **Animation sequence:** f0: Running 1 agent → +2 f: 2 → +8 f: 4 → +14 f: 7 and first '+1 more' row → +24 f: 11, '+5 more' → ~8 s: ~94 more
6. **Duration / easing:** 3.6 s · step, one new agent every ~3 frames
7. **Visual requirements:** Mono ~26 px line height, body #FBF8EF, coral spinner/bullet #E45B76, blue chip ~#5A6FD0 (est.), model highlight #2A1D16; block at 34-60% H.
8. **Reproduction:** agents = Math.min(100, Math.floor((frame-start)/3)); render the last 8 rows, prepend '+{agents-8} more agents'; tokens per row = base + (frame-rowStart)*rate.
9. **Implementation params:** `{"total": 100, "framesPerAgent": 3, "windowRows": 8}`
   Basis: measured

### UI-QA-CIRCLE-FIX — Red ring flags a flaw, then the frame swaps to its fixed version
*signature · 2 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Red ring flags a flaw, then the frame swaps to its fixed version
2. **Reference videos:** 013, 039
3. **Timestamps:** 013 @ 39.80–40.57 (Red ring flags a flaw, the frame swaps to the fixed version); 039 @ 28.20–29.90 (usage log, shot 11)
4. **Description:** A panel of before-frames, each captioned with its flaw; a thin red ring draws around each problem area, then each thumbnail crossfades to the corrected frame and a green 'FIXED ✓' chip appears. Items run ~4 frames apart. *When:* Showing self-correction, QA, before/after on specific defects.
5. **Animation sequence:** ring A starts drawing; ring B +4 f → rings closed after ~12 f → A crossfades to fixed + chip (3 f); B +4 f
6. **Duration / easing:** 0.77 s · ring draw ease-in-out (est.); swap linear crossfade
7. **Visual requirements:** Before/after frame pairs, ring red ~#E5484D (est.), FIXED chip as UI-CHECKLIST-CHIP green.
8. **Reproduction:** SVG circle strokeDashoffset 1->0 (pathLength=1) over 12 f Easing.inOut(Easing.cubic); image crossfade 3-4 f; chip opacity 3 f.
9. **Implementation params:** `{"pairs": "[{before, after, flaw, ring:{x,y,r}}]", "stagger": 4}`
   Basis: mixed

### UI-STEP-WINDOW-COUNTER — Persistent step window with NN / total counter and ghost numeral
*signature · 1 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Persistent step window with NN / total counter and ghost numeral
2. **Reference videos:** 030
3. **Timestamps:** 030 @ 0–38 (Pipeline step window with counter and ghost numeral)
4. **Description:** One macOS-style dark card (traffic lights, uppercase tracked step title like RESEARCH, right-aligned blue 'NN / 09' counter, huge near-black ghost step numeral bottom-right) carries every step of a process; only the body, title, counter and ghost numeral change per step (often on a cube turn). *When:* A numbered pipeline of 5-10 steps where each step needs its own mini-scene but the frame should stay constant.
5. **Animation sequence:** card persistent → per step: title, counter and ghost numeral swap with the body transition
6. **Duration / easing:** persistent (0-38 s in 030) s · n/a (swaps ride the body transition)
7. **Visual requirements:** Ground #101010, card #191A1F, inner panels #282838, header hairline, blue counter; card ~0.10-0.90 W, 0.27-0.73 H (est.).
8. **Reproduction:** StepCard({index,total,title,children}); ghost numeral = 300 px bold at 6-8% white, clipped by the card overflow.
9. **Implementation params:** `{"index": "number", "total": "number", "title": "string", "body": "node"}`
   Basis: mixed

### UI-CURSOR-WALKTHROUGH — Cursor-driven walkthrough of a redrawn settings page
*signature · 1 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Cursor-driven walkthrough of a redrawn settings page
2. **Reference videos:** 042
3. **Timestamps:** 042 @ 74.4–84.7 (Cursor-driven settings walkthrough)
4. **Description:** On a redrawn OS/OEM settings panel, a real pointer sprite glides to the control named in the VO and clicks; a sheet springs out of the click point, sliders move and toggles flip on their spoken words. A how-to without a screen recording. *When:* Step-by-step instructions inside software ('open Battery, set the limit to 80%, turn on Optimised charging').
5. **Animation sequence:** pointer springs between waypoints, arriving just before the control's word → click: 1-2 f press (scale 0.9) → sheet scales 0.9->1 + fades in from the click point over ~5 f → slider value interpolates / toggle flips on its word
6. **Duration / easing:** 0.17 per sheet; walkthrough 4–10 s s · cursor spring between waypoints; sheet ease-out ~5 f
7. **Visual requirements:** macOS/Windows pointer sprite at true scale (~40 px tall at 1080 W, est.), redrawn panels (UI-REDRAWN-INTERFACE).
8. **Reproduction:** cursor xy = spring-interpolated waypoints (config {damping:20, stiffness:120}) with each move starting ~8 f before its word; sheet transformOrigin at click point, scale interpolate 0.9->1 + opacity over 5 f Easing.out(Easing.cubic); toggle knob translateX over 3 f.
9. **Implementation params:** `{"waypoints": "[{target, frame, action:'click'|'drag'|'hover'}]", "pointer": "mac|windows"}`
   Basis: measured

### UI-NLE-TIMELINE-STAGE — Edit timeline as the persistent stage
*signature · 1 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Edit timeline as the persistent stage
2. **Reference videos:** 039
3. **Timestamps:** 039 @ 4.9–35.3, 50.5–56.6 (Edit timeline as the persistent stage)
4. **Description:** A redrawn multi-track editor (FRAMES thumbnails, gold VOICE waveform, WORDS with per-word timestamps) is the reel's main set. A fixed centre playhead capped by the brand mark; content scrolls under it in real time; the active clip is gold-outlined and the active word bold white with gold timestamp; a gold mono readout shows 'x.xx s · frame N'. Every later beat (rewind, range brackets, tallies, track build) is staged on it. *When:* Reels about editing, timing, retention or 'how this video was made'.
5. **Animation sequence:** dissolve in from a reel's screen → plays at real time → reused per beat with scrubs/brackets
6. **Duration / easing:** up to 30 s persistent s · linear playback; scrubs ease-in-out
7. **Visual requirements:** bg #0A1219, gold waveform/outline #C8A868, pill gold #D8B868, labels #F6FAFE; tracks 0.30-0.70 H, playhead x 0.5 W.
8. **Reproduction:** <Timeline clips waveform words/>: translateX = -(frame/fps)*pxPerSec; activeWord = words.find(w => t>=w.start && t<w.end).
9. **Implementation params:** `{"clips": "[thumb]", "waveform": "number[]", "words": "[{text,start,end}]", "pxPerSec": "number"}`
   Basis: measured

### UI-QUOTE-CARD-COLLAPSE-PILL — Quote card collapses into a docked source pill
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Quote card collapses into a docked source pill
2. **Reference videos:** 021
3. **Timestamps:** 021 @ 4.57–4.70, 86.6–86.7 (Quote card collapses into a source pill)
4. **Description:** After a quote is read, the card body crops upward into its header row, which shrinks into a small cream pill ('Sam Altman, Cheeky Pint') that stays docked above the next visual as its citation. Keeps attribution on screen without a second card. *When:* Transitioning out of any quote, letter or source card into the visual it supports.
5. **Animation sequence:** f0: card full → f1-3: body height collapses (crop), next scene visible behind → f4: pill docked at the top of the new visual
6. **Duration / easing:** 0.17 (5 f) s · ease-in-out (est.)
7. **Visual requirements:** Card whose header row can stand alone as a pill; cream pill docks at ~0.26 H above the hero.
8. **Reproduction:** Animate height to headerH and width to pillW over 5 f with overflow hidden (crop, not scale), then translate to dock position.
9. **Implementation params:** `{"header": "string", "dockRect": "rect"}`
   Basis: measured

### UI-FILE-QUICKLOOK-CYCLE — Card/file expands from its slot to a centred full preview, then returns
*signature · 1 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Card/file expands from its slot to a centred full preview, then returns
2. **Reference videos:** 030
3. **Timestamps:** 030 @ 30.67–33.33 (Delivered files preview one by one in Quick Look)
4. **Description:** Items sitting in a grid or folder are promoted one at a time: each scales and translates from its slot rect to a large centred preview on its spoken word (video plays, image, text card), then shrinks back to its slot as a live thumbnail, often gaining a green check. The general 'card expand to fullscreen' move; the Quick Look variant opens a Finder folder with a cursor double-click and ends on 'Ready to post'. *When:* Revealing deliverables one by one, expanding a picked option or generated result to full size, inspecting one item from a set.
5. **Animation sequence:** container opens (cursor double-click on folder, ~9 f) → items pop into slots → on item word: FLIP slot rect -> centre rect over ~4 f → preview plays ~0.6 s → returns to slot (~4 f), check mark pops → end status line ('Ready to post')
6. **Duration / easing:** ~0.6 per item; 2.7 for three items s · ~4-frame scale ease-out (both directions)
7. **Visual requirements:** Redrawn Finder (or grid), real deliverable thumbnails, green check chip.
8. **Reproduction:** rect = lerpRect(slotRect, centreRect, p) with p from interpolate(f,[w,w+4],[0,1],Easing.out(Easing.cubic)) and back 4 f before the next word; content <OffthreadVideo> keeps playing in both states.
9. **Implementation params:** `{"items": "[{thumb, media, word}]", "centreRect": "rect (~76-79% W)", "returnToSlot": true}`
   Basis: measured

### UI-INLINE-KARAOKE-MIRROR — UI text lights word by word in sync with the caption
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** UI text lights word by word in sync with the caption
2. **Reference videos:** 040
3. **Timestamps:** 040 @ 77.10–78.50 (Real UI line lights word by word with the caption)
4. **Description:** When the VO quotes text that exists inside a redrawn UI ('iPhone Findable After Power Off'), those words inside the UI turn bold white one at a time on the same frame the caption word appears; the rest of the line stays grey. Ties the narration to the exact on-screen label. *When:* Whenever the narrator reads a UI label, setting name or button text verbatim.
5. **Animation sequence:** per word: span weight 700 + #FFF at word.start → remaining words stay grey
6. **Duration / easing:** 1.4 for five words s · instant swap per word
7. **Visual requirements:** Redrawn UI text split into word spans; active #FFFFFF, inactive ~#9AA0B4 (est.).
8. **Reproduction:** Share the caption word-timing array; span style = frame >= wordStart ? {fontWeight:700, color:'#fff'} : inactive.
9. **Implementation params:** `{"words": "[{text, start}]"}`
   Basis: measured

### UI-STRIKE-CROSS-OUT — Red strike + circled X negates a value in a UI
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Red strike + circled X negates a value in a UI
2. **Reference videos:** 031
3. **Timestamps:** 031 @ 20.47–21.80 (Red strike + circled X on a UI value)
4. **Description:** On the spoken noun, a red line draws left to right through a value in a redrawn UI (IP address, port-forward row), the text drops to grey, a red circled X pops beside it and related toggles flip off. One per item = 'you no longer need this'. *When:* Removing steps, settings or requirements ('no more port forwarding').
5. **Animation sequence:** f0: strike starts → f4: full strike, text grey → f8-10: circled X pops → repeat per item; toggles flip off
6. **Duration / easing:** 0.33 s · linear wipe 4 f; X pop ease-out 2 f
7. **Visual requirements:** Works on light cards (#FCFCFD); red ~#D84848 (est.); X ~44 px.
8. **Reproduction:** line scaleX 0->1 over 4 f, transformOrigin left; text colour -> grey; X scale 1.3->1 + opacity over 2 f.
9. **Implementation params:** `{"targets": "[{rect, frame}]"}`
   Basis: measured

### UI-PHONE-CONTROLLER-DOCK — Hand-held phone app docked as a HUD over a 3D scene
*rare · 1 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Hand-held phone app docked as a HUD over a 3D scene
2. **Reference videos:** 034
3. **Timestamps:** 034 @ 0–4.3, 36.5–38.4, 67–77.2 (Hand-held controller phone docked over the 3D scene)
4. **Description:** A phone running a redrawn controller app (live camera feed, d-pad, log) sits in the lower-left of the stage layered over the 3D world; presses update the app; it slides down and out with slight rotation whenever the camera dives or the scene moves on. *When:* Remote-control or companion-app stories set in a 3D world.
5. **Animation sequence:** phone at rest bottom-left → press: app state updates → exit: slides down with slight rotation over 8-12 f
6. **Duration / easing:** 0.3 exit s · ease-in exit (cubic)
7. **Visual requirements:** Phone render held by hands (product prop, no character), redrawn dark app UI; x 0-0.4 W, y 0.5-1.0 H.
8. **Reproduction:** Absolutely positioned layer outside the camera transform; exit translateY interpolate with Easing.in(Easing.cubic) + rotate 0->6deg over 10 f.
9. **Implementation params:** `{"app": "node", "exitFrames": 10}`
   Basis: measured

### UI-ASM-TRACE-PANEL — Disassembly/log panel with a stepping row cursor
*rare · 1 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Disassembly/log panel with a stepping row cursor
2. **Reference videos:** 024
3. **Timestamps:** 024 @ 15.0–27.0 (Disassembly panel with stepping cursor)
4. **Description:** A dark mono panel docked under the device lists instruction rows ('main+0x...'); a white triangle cursor steps row by row, the current row turns white, and a failing row turns red with a grey source footnote. *When:* Low-level debugging/exploit explanations where execution order matters.
5. **Animation sequence:** rows dim grey → cursor steps one row per beat → error row turns red + footnote
6. **Duration / easing:** per step instant (stepped) s · stepped
7. **Visual requirements:** Mono font, dark card at 0.70-0.74 H, full width minus 24 px; red error text.
8. **Reproduction:** List with activeIndex = stepTable(frame); cursor translateY = activeIndex*rowH (instant or 2 f ease-out).
9. **Implementation params:** `{"rows": "[string]", "steps": "[{frame, index}]", "errorIndex": "number|null"}`
   Basis: estimated

### UI-CUE-TOKEN-PIN — Code cue tokens lock to pins on the voice waveform
*rare · 1 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Code cue tokens lock to pins on the voice waveform
2. **Reference videos:** 030
3. **Timestamps:** 030 @ 18.17–18.57 (Code cue tokens lock to waveform pins)
4. **Description:** On 'locked', each cue('word') string in the editor gets a gold outline pill, top to bottom, and a gold pin with the same word pops onto the voice waveform at that word's time (2-frame stagger per pair). Then a playhead and frame counter start. Shows code synced to voice. *When:* Explaining that animation is timed to the voiceover.
5. **Animation sequence:** pair i (token outline + pin) pops at +2i f → playhead + frame counter start on 'frame by frame'
6. **Duration / easing:** 0.4 s · pop
7. **Visual requirements:** Code editor and waveform strip in one card; gold ~#E8B040 (est.).
8. **Reproduction:** Shared stagger index for token outline and pin; pin = vertical gold line + dot + label, scale pop 2 f.
9. **Implementation params:** `{"cues": "[{word, line, time}]", "stagger": 2}`
   Basis: measured

### UI-FILE-WRITE-REFUTE — Hypothetical UI action shown, then refuted by a source
*rare · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Hypothetical UI action shown, then refuted by a source
2. **Reference videos:** 036
3. **Timestamps:** 036 @ 5.9–8.0 (Hypothetical file write, then refuted)
4. **Description:** To voice the viewer's fear, a mono file row appears ('kitchen_2026-10-23.wav - writing to flash') with a size counter ticking +1 KB per frame; it switches to 'deleting' and is replaced by a sourced quote that refutes it. *When:* Myth-busting: show the feared behaviour literally, then disprove it.
5. **Animation sequence:** row blurs in (3 f) → counter ticks +1 KB/f → status -> 'deleting' → crossfade to quote + footnote
6. **Duration / easing:** 2.1 s · linear counter
7. **Visual requirements:** Flash chip icon, mono font, left-aligned ~0.53 H; quote card with source.
8. **Reproduction:** Row with KB = startKB + (frame-start); status string swap at frame; crossfade 4 f to quote.
9. **Implementation params:** `{"filename": "string", "kbPerFrame": 1, "refuteAt": "frame", "quote": "string"}`
   Basis: mixed

## Object motion

### OBJ-FLYIN-BLUR — Object fly-in with directional motion blur and a hard ease-out stop
*core · 18 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Object fly-in with directional motion blur and a hard ease-out stop
2. **Reference videos:** 001, 012, 015, 016, 017, 018, 019, 021, 024
3. **Timestamps:** 001 @ 0.03-0.33, 2.07-2.20 (OBJ-FLYIN-BLUR: ease-out, cubic-bezier(0.16,1,0.3,1), spec); 001 @ 6.8-7.1, 39.6-41.9 (OBJ-DROP-IN-BLUR (alias): ease-out, spec); 024 @ 2.17-2.33 (OBJ-SEAL-SLAP (alias): ease-out, no overshoot, spec); 012 @ 0.00–4.83 (OBJ-FLYIN-BLUR, shot 1); 015 @ 4.80–6.60 (OBJ-FLYIN-BLUR, shot 4)
4. **Description:** The default entrance for any object, badge or icon. It enters from off-frame (below, above, a side, or along its own diagonal) already at full speed on its first frame, smeared along its direction of travel, with a slight tilt, then settles over 3–4 frames with no overshoot. Small badges drop from above; stickers and seal pills slap onto a host's corner along their own axis on the spoken word. *When:* Any time a new object, badge, icon or label enters the stage. One per spoken item when items arrive with narration.
5. **Animation sequence:** f1: object half off-frame, smeared, tilted ~-8° → f2–5: ~150 px/frame travel → f6: at its slot (flow peak ~4300 px/s) → f6–10: settle, still by f10, no overshoot
6. **Duration / easing:** 0.06–0.74 per item (typical 0.1–0.4) s · ease-out, cubic-bezier(0.16,1,0.3,1) or near-critical spring (001, measured); 'already at speed on frame 0' is the defining feel (012, 016, 018); slaps 3 f ease-out (024)
7. **Visual requirements:** Transparent PNG or 3D render on a dark ground. Hero laptop ~460 px wide at 1080 (001); badges ~60–150 px.
8. **Reproduction:** Remotion: p = spring({frame, fps: 30, config: {damping: 27, stiffness: 260, mass: 0.7}}) (near-critical, settles in ~9 f). translateY = interpolate(p, [0, 1], [700, 0]) (from below) or [-120, 0] (badge drop); rotate = interpolate(p, [0, 1], [-8, 0]). Blur: wrap in <CameraMotionBlur shutterAngle={180} samples={8}> from @remotion/motion-blur, or SVG feGaussianBlur stdDeviation='0 N' with N = min(24, |v px/frame| / 6). Slap variant: translate 300 px along the pill's own axis over 3 f, Easing.out(Easing.cubic), same blur rule, second pill 3 f later.
9. **Implementation params:** `{"from": "bottom | top | left | right | axis", "distancePx": 700, "tiltDeg": -8, "spring": {"damping": 27, "stiffness": 260, "mass": 0.7}, "maxBlurPx": 24, "staggerFrames": 0, "onWord": null}`
   Basis: measured · Aliases: OBJ-DROP-IN-BLUR, OBJ-SEAL-SLAP

### OBJ-STAGGER-POP — Repeated items pop in one after another
*core · 15 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Repeated items pop in one after another
2. **Reference videos:** 001, 002, 012, 013, 014, 016, 017, 018, 019, 024
3. **Timestamps:** 001 @ 22.83-23.33 (OBJ-STAGGER-POP: per item ease-out pop, 3 frames, spec); 024 @ 73.4-74.4 (OBJ-RADIAL-ACCRETE-COUNT (alias): ease-out (count increments 2,6,10,16,22,22,16,10,6,2,1), spec); 002 @ 12.87–15.00 (OBJ-STAGGER-POP, shot 4); 012 @ 57.50–61.50 (OBJ-STAGGER-POP, shot 20); 013 @ 19.17–23.53 (OBJ-STAGGER-POP, shot 8)
4. **Description:** Rows, grids or clusters of similar items appear in place one after another with a ~1–3 frame stagger, each a short scale/opacity (or blur) pop, so the count reads as it builds. The order can be reading order, left to right, or radial from the centre with a big counter tallying in sync. *When:* Showing quantity, sets, grids of options, thumbnails, building a diagram's parts. Radial accretion with a counter for 'there are 115 of them'.
5. **Animation sequence:** item 0 starts at s → item i starts at s + 2i → each: scale 0.6 → 1 and opacity 0 → 1 over 3 f → radial variant: cells sorted by distance from centre; a counter shows the number revealed
6. **Duration / easing:** 0.1–1.4 for the whole set (per item 2–3 f) s · per item ease-out pop, Easing.out(Easing.back(1.2)) (001 est.); blur-in ease-out for thumbnails (013, 017, 031); radial reveal count follows ease-out (024 increments 2,6,10,16,22,22,16,10,6,2,1)
7. **Visual requirements:** Item sprites on a known grid or row layout.
8. **Reproduction:** Remotion: for item i, local = frame - (start + i * stagger); scale = interpolate(local, [0, 3], [0.6, 1], {easing: Easing.out(Easing.back(1.2)), clamp}); opacity = interpolate(local, [0, 3], [0, 1], clamp). Blur-in variant: filter blur(interpolate(local, [0, 3], [8, 0]) px). Radial variant: sort cells by distance from centre, reveal the first n(t) = round(total * Easing.out(Easing.cubic)(t)) and render n(t) in a ~200 px numeral.
9. **Implementation params:** `{"count": "n", "staggerFrames": 2, "popFrames": 3, "fromScale": 0.6, "order": "reading | ltr | radial | random", "counter": false}`
   Basis: mixed · Aliases: OBJ-RADIAL-ACCRETE-COUNT

### OBJ-DIGIT-DRUM-ROLL — Digit drums roll with vertical blur and land on a value
*core · 10 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Digit drums roll with vertical blur and land on a value
2. **Reference videos:** 006, 015, 019, 020, 024, 025, 027, 028, 033, 039
3. **Timestamps:** 006 @ 16.73-17.27 (OBJ-DIGIT-DRUM-ROLL: ease-out per wheel, spec); 015 @ 0.33–3.00 (OBJ-DIGIT-DRUM-ROLL, shot 2); 019 @ 2.13–3.17 (OBJ-DIGIT-DRUM-ROLL, shot 2); 020 @ 0.00–4.33 (OBJ-DIGIT-DRUM-ROLL, shot 1); 024 @ 91.73–99.30 (OBJ-DIGIT-DRUM-ROLL, shot 26)
4. **Description:** Each digit is a vertical strip of 0–9 seen through a window (or a 3D combination-lock wheel). The strips spin with vertical motion blur and land on the target digits, usually staggered left to right, or as an odometer-style count-up where low digits blur and high digits tick. Used for combination locks, view counters, odometers and countdowns to zero. *When:* Any number that should feel mechanical or earned: view counts, combinations, odometers, 'down to 0'.
5. **Animation sequence:** f0: wheel 1 starts spinning → f6–8: wheel 2 starts → f14: wheel 3 starts → ~f30: all landed on target digits, ease-out per wheel
6. **Duration / easing:** 0.04–2.9 (typical 0.3–0.9; single-digit ticks 1–2 f) s · ease-out per wheel (006); expo-out for count-ups (015, 020, 028); easeOutQuart over 20 f (027); near-linear with an ease-out landing for odometers (033, 039); linear scramble then resolve (025)
7. **Visual requirements:** Digit strip texture 0–9 (bevelled housing and white digits for the lock version; tabular UI numerals for counters).
8. **Reproduction:** Per digit: an overflow-hidden window; strip translateY = -digitHeight * value(t). value(t) = interpolate(f, [s_i, s_i + n], [startTurns * 10 + from, target], {easing: Easing.out(Easing.cubic)}) with s_i = s + i * 3–4 f (0.1–0.13 s). Vertical blur = min(12, |Δy per frame| / 10) px (feGaussianBlur stdDeviation='0 N'). Count-up variant: compute the number with Easing.out(Easing.exp) and derive each digit's continuous position from it so low digits blur and high digits tick.
9. **Implementation params:** `{"from": 0, "to": "number", "durationFrames": 16, "staggerFrames": 3, "direction": "ltr | rtl | simultaneous", "easing": "outCubic | outExpo | outQuart", "extraTurns": 1}`
   Basis: measured

### OBJ-ABSORB-INTO — Items fly in and get absorbed into a target
*core · 9 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Items fly in and get absorbed into a target
2. **Reference videos:** 001, 002, 012, 015, 019, 024, 025, 035, 036
3. **Timestamps:** 001 @ 17.27-18.40 (OBJ-ABSORB-INTO: ease-out in, ease-in absorb (est.), spec); 035 @ 1.30-1.57 (OBJ-FALL-AWAY-SHRINK (alias): ease-in (scale ~ exponential decay), spec); 002 @ 43.00–47.20 (OBJ-ABSORB-INTO, shot 11); 012 @ 50.90–52.20 (OBJ-ABSORB-INTO, shot 16); 015 @ 4.80–6.60 (OBJ-ABSORB-INTO, shot 4)
4. **Description:** Items fly in, rest briefly, then shrink and accelerate into a target point that glows or tints, showing 'this goes into that' (apps run on the CPU, files get packed into one bundle, tags converge on a city). Top-down variant: a dropped object shrinks exponentially toward a ground target and the edit hard-cuts on impact. *When:* 'It all goes through…', 'packed into', 'feeds', consolidation; falls from height to a target.
5. **Animation sequence:** item flies in with blur (OBJ-FLYIN-BLUR) → rests ~0.2 s on the target → scales 1 → 0.1 and fades toward the target centre over ~6 f, ease-in → target tint or glow rises; optional running total steps per absorbed item
6. **Duration / easing:** 0.2–1.1 (absorb phase 0.2–0.33) s · ease-out in, ease-in absorb (001, 024, 025); exponential ease-in for top-down falls (035)
7. **Visual requirements:** Item cards or icons and a target with a glow/tint layer (~#B5501E in 001, est.).
8. **Reproduction:** Remotion: per item, spring in from off-screen; then p = interpolate(f, [a, a + 6], [0, 1], {easing: Easing.in(Easing.cubic)}); scale 1 → 0.1, opacity 1 → 0, position lerp to the target centre; target overlay opacity 0 → 0.6. ~6 f stagger for several items. Curved paths: getPointAtLength. Fall-away: scale = interpolate(f, [0, 8], [1, 0.02], {easing: Easing.in(Easing.exp)}) with a drift toward the target, then hard cut.
9. **Implementation params:** `{"items": "node[]", "target": {"x": "px", "y": "px"}, "absorbFrames": 6, "restFrames": 6, "staggerFrames": 6, "targetGlow": 0.6, "path": "straight | curve", "runningTotal": false}`
   Basis: mixed · Aliases: OBJ-FALL-AWAY-SHRINK

### OBJ-OVERLAY-RESLOT — Dock instead of leave: a persistent element shrinks or glides to a new slot
*core · 8 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Dock instead of leave: a persistent element shrinks or glides to a new slot
2. **Reference videos:** 004, 012, 013, 016, 018, 021, 024, 044
3. **Timestamps:** 004 @ 3.783-3.95 (OBJ-OVERLAY-RESLOT: easeOutCubic over ~10 frames, spec); 021 @ 15.6–15.77, 55.2–72 (OBJ-CORNER-REFERENCE-INSET (alias): ease-out (est.), spec); 018 @ 27.20-27.37 (OBJ-MARK-DOCK-ENDCARD (alias): ease-in-out (est.), spec); 016 @ 1.33-1.67 (OBJ-SIBLING-THUMB-DOCK (alias): ease-out (est.), spec); 024 @ 52.2-52.53 (OBJ-SPIN-DOCK (alias): ease-in-out, spec)
4. **Description:** When the beat changes, an element that still matters does not leave. It glides and scales to a new slot and stays as context: an overlay card glides to a new position after a cut, the previous hero shrinks into a corner inset kept as a baseline, siblings shrink into a to-scale thumbnail strip under the promoted item, a device spins and docks beside a new host, or the big brand mark shrinks and rises to become the end-card emblem. *When:* Any element that will be referred to again: baselines ('your PC'), the rest of a set, overlays that outlive a cut, the brand mark into the CTA.
5. **Animation sequence:** f0: beat change (often on a cut) → f1–5: element scales (to 0.2–0.86) and translates to its new slot; others may fade under it → f5–10: settled; may dim to ~0.6 and get labels later
6. **Duration / easing:** 0.17–0.33 s · easeOutCubic over ~10 f for overlay glides (004, measured); ease-out for insets and strips (021, 016, est.); ease-in-out for the end-card dock and spin-dock (018, 024)
7. **Visual requirements:** One persistent element (same component across scenes) plus a defined target slot.
8. **Reproduction:** Remotion: keep the element outside the scene <Series>/<Sequence>s so it survives cuts. rect = lerpRect(fromRect, slotRect, interpolate(f, [0, n], [0, 1], {easing: Easing.out(Easing.cubic)})) applied as translate + scale. Sibling strip: per sibling scale 1 → 0.2 to row slot i, 1 f offset each. End card: scale 1 → 0.2 and translateY to the emblem slot over 5 f with Easing.inOut(Easing.cubic) while the scene fades and the background interpolates (#131419 → #1B1B16 in 018). Spin-dock: add a rotate keyframe while the new host rises from below.
9. **Implementation params:** `{"fromRect": "rect", "slotRect": "rect", "durationFrames": 10, "easing": "outCubic", "dimTo": 1, "staggerFrames": 0, "rotateDeg": 0}`
   Basis: mixed · Aliases: OBJ-CORNER-REFERENCE-INSET, OBJ-MARK-DOCK-ENDCARD, OBJ-SIBLING-THUMB-DOCK, OBJ-SPIN-DOCK

### OBJ-FLIP-REVEAL-UNDERSIDE — Flip or hinge to show another face
*core · 8 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Flip or hinge to show another face
2. **Reference videos:** 012, 017, 018, 022, 024, 041, 042, 044
3. **Timestamps:** 012 @ 5.0-5.83, 36.03-36.73 (OBJ-FLIP-REVEAL-UNDERSIDE: ease-in-out for the flip, ease-out for the hinge, spec); 017 @ 12.93-13.07 (OBJ-FLIP-REVEAL-UNDERSIDE: ease-in-out, spec); 041 @ 32.6-33.13 (OBJ-EDGE-ON-TURN-IN (alias): ease-out on rise and turn (est.), spec); 018 @ 18.37–21.03 (OBJ-FLIP-REVEAL-UNDERSIDE, shot 10); 022 @ 3.53–7.73 (OBJ-FLIP-REVEAL-UNDERSIDE, shot 3)
4. **Description:** To say 'look underneath' or 'it's actually this', the object is turned instead of cut: a laptop flips 180° to its vented underside, a chip package hinges up on one edge to show its solder balls, a print rotates on Y and its back face is a phone. Entry variant: a device rises as a thin edge-on sliver and yaws ~90° to present its face. *When:* Underside or back details, 'how it's attached', A-becomes-B transformations (picture becomes video), presenting a device's face on entry.
5. **Animation sequence:** f0: start rotation about a horizontal (or vertical) axis → f3–4: edge-on; swap to the back face → f7: settled, no overshoot → hinge: one edge stays fixed, ease-out; entry: sliver rises with blur, holds, then turns
6. **Duration / easing:** 0.14–0.7 (typical 0.17–0.23) s · ease-in-out for flips; ease-out for hinges and entry turns
7. **Visual requirements:** 3D render or two-sided card with a detailed back face; perspective 1000–1200px.
8. **Reproduction:** Remotion: rotateX (or rotateY) = interpolate(f, [0, 7], [0, 180], {easing: Easing.inOut(Easing.cubic)}) with two faces and backface-visibility: hidden, perspective 1000px. Hinge: transform-origin on the fixed edge, rotateX 0 → -70, Easing.out(Easing.cubic) over 5 f. Edge-on entry: translateY from +60% H in the first 6 f with blur, then rotateY(interpolate(f, [6, 15], [88, 0], {easing: Easing.out(Easing.cubic)})).
9. **Implementation params:** `{"axis": "x | y", "fromDeg": 0, "toDeg": 180, "durationFrames": 7, "hinge": false, "backFace": "node", "entry": false}`
   Basis: measured · Aliases: OBJ-EDGE-ON-TURN-IN

### OBJ-CLONE-STREAM — Sequential fill: copies or items travel one by one into slots, with a synced count
*common · 7 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Sequential fill: copies or items travel one by one into slots, with a synced count
2. **Reference videos:** 002, 006, 016, 019, 021, 035, 043
3. **Timestamps:** 002 @ 43.2-47.2 (OBJ-CLONE-STREAM: ease-out per thumbnail (est.), spec); 006 @ 17.6-19.4 (OBJ-CLONE-STREAM: copies ease-in; counter ease-in-out, spec); 021 @ 85.1–86.0 (OBJ-SLOT-LOAD-STREAK (alias): linear, spec); 021 @ 56.4–56.8 (OBJ-STACK-BUILD-COUNT (alias): linear steps, spec); 019 @ 117.87-118.1 (OBJ-LOCK-SPLIT (alias): ease-out, spec)
4. **Description:** Items travel one after another into the slots of a grid, stack, container or lanes, and a counter (optional) tracks how many have landed. The source can be a hero object peeling off incremented copies (000, 001, 002…), states archived as thumbnails, layers dropping onto a stack, thin streaks filling a container's slots, or one object fanning out into one clone per lane. *When:* 'Every step is saved', 'it tries all 1,000 combinations', '12 layers stacked', 'one per lane'. Counting by building.
5. **Animation sequence:** f0: hero or first item in place → every ~2–6 f: a copy leaves the source and flies (FLIP-style) to the next slot → counter updates as each lands → end: filled grid/stack; hero may fade or a cap lands last
6. **Duration / easing:** 0.23–4.0 s · per item ease-out (002) or ease-in for copies peeling away (006); linear steps for stacks and streaks (021); counters ease-in-out (006, 1,000 in 1 s) or one step per landed item (021)
7. **Visual requirements:** Item or copy asset identical to the grid tile; target container with explicit slot rects.
8. **Reproduction:** Remotion: for item i, start = s + i * every; p = interpolate(frame, [start, start + travel], [0, 1], {easing, clamp}); rect = lerpRect(sourceRect, slotRect[i], p). Stack: translateY -60 px → slot over 2 f each, counter = landed count. Streaks: each slot gets a horizontal line with a trailing gradient that translates in, 2–3 f stagger, linear. Lane split: N copies at one origin spring({damping: 200}) to lane y positions simultaneously while chips reflow to lanes. Counter (006): Math.round(1000 * easeInOutSine(t)).
9. **Implementation params:** `{"source": "hero | offframe | above", "slots": "rect[]", "everyFrames": 6, "travelFrames": 6, "simultaneous": false, "counter": {"from": 0, "to": "n", "mode": "landed | eased"}}`
   Basis: measured · Aliases: OBJ-SLOT-LOAD-STREAK, OBJ-STACK-BUILD-COUNT, OBJ-LOCK-SPLIT

### OBJ-STAMP-SLAM — Oversize slam-down: an element lands from above the camera onto a surface
*common · 7 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Oversize slam-down: an element lands from above the camera onto a surface
2. **Reference videos:** 001, 006, 012, 013, 028, 031, 035
3. **Timestamps:** 001 @ 112.20-112.47 (OBJ-STAMP-SLAM: ease-out, Easing.out(Easing.exp), no overshoot, spec); 035 @ 55.27-55.97 (OBJ-PORTRAIT-PRINT-DROP (alias): ease-out, no overshoot, spec); 031 @ 9.10-10.17 (OBJ-TAPE-X-REPAIR (alias): strips ease-out 2 f; state flip 3 f fade, spec); 006 @ 3.77–5.50 (OBJ-STAMP-SLAM, shot 2); 012 @ 53.90–56.80 (OBJ-STAMP-SLAM, shot 18)
4. **Description:** An element arrives oversized and translucent, as if dropped from just in front of the lens, and snaps down to size onto its target, sometimes with a tilt and a thin expanding shockwave ring. Hard version: verdict badges ('4.8x'), red X stamps. Soft version: a print lands tilted on a desk. Repair version: tape strips slap into an X over a crack, then the card's status flips. *When:* Verdicts and multipliers on the spoken number; 'no', 'cut', 'owned' stamps; laying a photo or document down; fixing or reviving something.
5. **Animation sequence:** f0: ~2.6x, semi-transparent, tilted → f1: ~1.8x, opaque → f2: ~1.2x → f3: 1x at -12° → f4–8: ring expands and fades (hard version only)
6. **Duration / easing:** 0.07–0.3 (slam 2–4 f); tape repair 1.07 including the state flip s · ease-out, Easing.out(Easing.exp), no overshoot (001); ease-in to impact (012); soft landing spring({damping: 200}) (035)
7. **Visual requirements:** Hard: black #0A0A0A pill, ~5 px gold stroke #E3B33A (est.), white JetBrains Mono Bold ~70 px. Soft: archival print with paper border on a textured surface. Repair: tape strip PNG with torn ends, red crack polyline (~#D84040 est.).
8. **Reproduction:** Remotion: scale = interpolate(f, [0, 3], [2.6, 1], {easing: Easing.out(Easing.exp)}); opacity interpolate(f, [0, 1], [0.4, 1]); rotate -12deg. Ring: SVG circle, 2 px stroke rgba(255,255,255,0.5), r interpolate(f, [4, 8], [70, 220]), opacity 0.6 → 0. Soft: spring({damping: 200}) on scale 1.4 → 1 and rotate -10 → -3 deg, drop shadow, label blur-in later. Tape: each strip scale 1.15 → 1 + opacity over 2 f at ±30°, second strip on the spoken word, then the status colour interpolates over 3 f.
9. **Implementation params:** `{"fromScale": 2.6, "frames": 3, "rotateDeg": -12, "ring": true, "fromOpacity": 0.4, "style": "hard | soft | tape", "onWord": "number"}`
   Basis: measured · Aliases: OBJ-PORTRAIT-PRINT-DROP, OBJ-TAPE-X-REPAIR

### OBJ-COMPONENT-LIFT-OUT — Part lifts out of its host and enlarges toward camera (or flies back in)
*common · 7 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Part lifts out of its host and enlarges toward camera (or flies back in)
2. **Reference videos:** 016, 026, 029, 036, 042, 043, 044
3. **Timestamps:** 036 @ 9.0-9.27, 82.57-82.83 (OBJ-COMPONENT-LIFT-OUT: ease-in-out (est.), spec); 026 @ 24.37-24.57 (OBJ-RACK-BLADE-PULL (alias): ease-out, spec); 029 @ 4.13-4.43 (OBJ-POINT-PLUCK-CARD (alias): ease-out, spec); 016 @ 2.50-2.83 (OBJ-SLOT-INSERT-XRAY (alias): ease-in (accelerating shrink), spec); 042 @ 3.63–8.63 (OBJ-COMPONENT-LIFT-OUT, shot 2)
4. **Description:** One part of a bigger whole is pulled out toward the camera and promoted to the main subject while the host dims: a RAM chip lifts off the board, rotates square to camera and its face dissolves into a magnified interior; a server blade slides out of its rack and its front becomes a readable screen; one tile in a dense cloud grows into a framed card. Reverse: a floating part rotates, shrinks fast and drops into its real slot inside an x-ray chassis. *When:* 'This one part', 'let's look at the blade', 'take one example', and in reverse 'and it goes here'.
5. **Animation sequence:** f0: target highlighted in place → f1–3: lifts or slides out, rotating toward square → f4–6: scaled up at the target rect; face may cross-fade into an interior view or gain leader labels → reverse: shrink and drop into the slot with ease-in, host appears translucent around it
6. **Duration / easing:** 0.2–0.33 s · spring({damping: 200}) / ease-out to camera (026, 029, 036); ease-in accelerating shrink for the insert (016)
7. **Visual requirements:** Cut-out of the part with transparent background, its slot rect in the host, an interior or card face; host render that can dim (FX-FOCUS-DIM) or go x-ray.
8. **Reproduction:** Remotion: p = spring({frame, fps, config: {damping: 200}}); rect = lerpRect(slotRect, targetRect, p); rotate = interpolate(p, [0, 1], [35, 0]); cross-fade face → interior over the last 3 f; host opacity 1 → 0.3. Blade: translateZ/scale along the slot axis. Pluck: white 3 px frame stroke opacity 0 → 1 over the first 4 f. Insert: interpolate scale 1 → 0.1, rotate, translate to the slot with Easing.in(Easing.cubic) over ~10 f, host chassis appears at f0 with see-through lower half.
9. **Implementation params:** `{"slotRect": "rect", "targetRect": "rect", "rotateFromDeg": 35, "faceSwap": null, "hostDimTo": 0.3, "direction": "out | in"}`
   Basis: mixed · Aliases: OBJ-RACK-BLADE-PULL, OBJ-POINT-PLUCK-CARD, OBJ-SLOT-INSERT-XRAY

### OBJ-DISCARD-TUMBLE — Discard tumble: irrelevant siblings rotate and fall out with blur
*common · 6 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Discard tumble: irrelevant siblings rotate and fall out with blur
2. **Reference videos:** 001, 004, 021, 029, 037, 038
3. **Timestamps:** 001 @ 9.90-10.10 (OBJ-DISCARD-TUMBLE: ease-in, Easing.in(Easing.cubic), spec); 004 @ 45.22–46.60 (OBJ-DISCARD-TUMBLE, shot 18); 021 @ 23.90–26.40 (OBJ-DISCARD-TUMBLE, shot 8); 029 @ 62.20–67.90 (OBJ-DISCARD-TUMBLE, shot 16); 037 @ 4.53–10.07 (OBJ-DISCARD-TUMBLE, shot 2)
4. **Description:** Of a row of cards or objects, the ones not under discussion tip away (left ones counter-clockwise, right ones clockwise), drop, blur and fade. The chosen one stays put. Narrows the field without a cut. *When:* 'Forget these', elimination, choosing one option from a set.
5. **Animation sequence:** f0: tilt begins → f2: ~15°, falling → f4: heavy blur, dim → f5–6: gone
6. **Duration / easing:** 0.2 s · ease-in, Easing.in(Easing.cubic)
7. **Visual requirements:** Each item on its own layer.
8. **Reproduction:** Remotion: p = interpolate(f, [0, 6], [0, 1], {easing: Easing.in(Easing.cubic)}). Side items: rotate ±18 * p deg, translateY 260 * p, translateX ∓80 * p, blur 10 * p px, opacity 1 - p; transform-origin at the bottom inner corner.
9. **Implementation params:** `{"durationFrames": 6, "rotateDeg": 18, "dropPx": 260, "driftPx": 80, "blurPx": 10, "keep": "index"}`
   Basis: measured

### OBJ-FOLDER-CARD-RISE — Masked emerge: items rise out of a host edge (and sink back)
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Masked emerge: items rise out of a host edge (and sink back)
2. **Reference videos:** 013, 025, 028, 038
3. **Timestamps:** 028 @ 7.0-34.1 (OBJ-FOLDER-CARD-RISE: ease-out, spec); 013 @ 3.17–3.37 (OBJ-WALL-RISE-GRID (alias): ease-out (est.), spec); 025 @ 2.00–2.27; retract 2.90–3.00 (OBJ-FLAG-PLANT (alias): ease-out, spec); 038 @ 27.2-27.8 (OBJ-PRINT-EJECT-DEVELOP (alias): eject ease-out, develop linear (est.), spec)
4. **Description:** Items emerge from behind an edge of a host, a pocket, the ground or a pile, as if pulled up out of it, and can sink back in. A 3D folder works as the reel's hub with phones and rule cards rising out of its pocket; a wall of thumbnails rises out of the floor as proof; a flag pole grows from a pile and its cloth unfurls; an instant print slides out of a phone's top edge and develops. *When:* A container or source that 'holds' the content (folder, device, pile, floor) and hands items out one at a time; ownership claims; 'it's just a picture'.
5. **Animation sequence:** f0: host in place; item hidden behind its edge (mask) → f1–6: item translates out of the mask, 3 f stagger for several → optional second stage: cloth unfurls, print develops, camera dollies into the wall → exit: items drop back behind the edge
6. **Duration / easing:** 0.2–0.5 (rise); develop or unfurl adds 0.1–0.25 s · ease-out / spring({damping: 200}) for the rise (013, 025, 028); spring({damping: 30}) eject with linear develop (038)
7. **Visual requirements:** Host with a clear front edge usable as a mask (folder pocket, floor line, pile top, device top). Folder (028): dark #1C1C21 body, tracked uppercase label, red #B63045 status dot, #F8F8F5 cards.
8. **Reproduction:** Remotion: draw the host front as a layer above the items (or clip items with overflow hidden at the edge line). Items: translateY from +itemHeight to 0 with spring({frame: frame - i * 3, fps, config: {damping: 200}}). Wall: scaleY 0 → 1 anchored at the base. Flag: pole translateY spring, cloth scaleX 0 → 1 then a sine wave (or sprite). Print: translateY with spring({damping: 30}) out of the phone top edge, then inner image brightness/opacity 0 → 1 over 7 f linear while the phone greys.
9. **Implementation params:** `{"hostEdgeY": "px", "items": "node[]", "staggerFrames": 3, "spring": {"damping": 200}, "secondStage": "none | unfurl | develop | dollyIn", "sinkBack": false}`
   Basis: mixed · Aliases: OBJ-WALL-RISE-GRID, OBJ-FLAG-PLANT, OBJ-PRINT-EJECT-DEVELOP

### OBJ-STICKER-POPOUT — Detail pops out of its host and floats above it on a hairline tether
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Detail pops out of its host and floats above it on a hairline tether
2. **Reference videos:** 001, 012, 024, 028
3. **Timestamps:** 001 @ 0.60-0.77, 2.60-2.77 (OBJ-STICKER-POPOUT: ease-out, cubic-bezier(0.22,1,0.36,1), spec); 012 @ 0.00–4.83 (OBJ-STICKER-POPOUT, shot 1); 024 @ 27.00–32.40 (OBJ-STICKER-POPOUT, shot 11); 028 @ 4.37–7.03 (OBJ-STICKER-POPOUT, shot 2)
4. **Description:** A tiny detail on an object (the CPU sticker on a laptop palm rest) scales up and rises to float above the object as a ~150 px badge, joined to it by a hairline. A detail on the object becomes the object's label. *When:* Naming the spec that matters, turning a small mark or part into the headline label.
5. **Animation sequence:** f0: sticker small at its spot → f1–3: growing and rising, blurred, passing over the object → f4: settled above → f5: hairline tether visible
6. **Duration / easing:** 0.13–0.17 s · ease-out, cubic-bezier(0.22,1,0.36,1) (001, measured)
7. **Visual requirements:** Badge PNG ~150 px wide at 1080; 1 px tether ~#4A4A4A.
8. **Reproduction:** Remotion: p = interpolate(f, [0, 5], [0, 1], {easing: Easing.bezier(0.22, 1, 0.36, 1)}); position = lerp(stickerXY, badgeXY, p); scale = lerp(0.2, 1, p); blur = 6 * Math.sin(Math.PI * p) px; tether SVG line opacity 0 → 1 at f5.
9. **Implementation params:** `{"from": {"x": "px", "y": "px"}, "to": {"x": "px", "y": "px"}, "fromScale": 0.2, "durationFrames": 5, "tether": true}`
   Basis: measured

### OBJ-CABLE-TRANSFER — Item rides a cable or path into another device
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Item rides a cable or path into another device
2. **Reference videos:** 024, 038, 040
3. **Timestamps:** 024 @ 63.5-64.9 (OBJ-CABLE-TRANSFER: ease-in travel, ease-out promote, spec); 038 @ 36.00–38.20 (OBJ-CABLE-TRANSFER, shot 10); 040 @ 48.07–50.30 (OBJ-CABLE-TRANSFER, shot 12)
4. **Description:** A cable draws from device A to device B, the item shrinks onto the cable and slides along it into B, then A blurs out and B is promoted to centre. *When:* Transfers, syncing, sideloading, data moving between two physical things.
5. **Animation sequence:** f0–6: cable draws → f16–20: item shrinks onto the cable start → f20–26: item travels the cable, ease-in → f26–42: source blurs out; destination promoted to centre with ease-out
6. **Duration / easing:** 1.4 s · ease-in travel, ease-out promote
7. **Visual requirements:** SVG cable path between the two device renders; file icon.
8. **Reproduction:** Remotion: cable strokeDashoffset from length to 0 over 6 f; item position = path.getPointAtLength(Easing.in(Easing.cubic)(t) * length), scale 1 → 0.3; then the destination uses OBJ-OVERLAY-RESLOT-style promotion to centre.
9. **Implementation params:** `{"pathD": "svg path", "drawFrames": 6, "travelFrames": 6, "itemScaleOnPath": 0.3, "promoteDestination": true}`
   Basis: measured

### OBJ-PIXEL-DISINTEGRATE — Object breaks into square pixel dust
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Object breaks into square pixel dust
2. **Reference videos:** 024, 036, 038
3. **Timestamps:** 024 @ 1.90-2.90, 4.90-5.30 (OBJ-PIXEL-DISINTEGRATE: linear drift, opacity ease-in, spec); 036 @ 30.80–35.60 (OBJ-PIXEL-DISINTEGRATE, shot 9); 038 @ 74.50–81.30 (OBJ-PIXEL-DISINTEGRATE, shot 19)
4. **Description:** An object dissolves into ~8 px square chips in its own colours that drift outward and fade over about a second. Reads as 'deleted', 'gone', 'digital decay'. *When:* Deletion, loss, something ceasing to exist, a product being discontinued.
5. **Animation sequence:** f0: chips appear at the edges → f10: object mostly chips → f28: last chips fade
6. **Duration / easing:** 0.4–1.0 s · linear drift, opacity ease-in
7. **Visual requirements:** Object sprite sampled into a particle grid. Text-only version lives in TXT (TXT-PROMPT-DISINTEGRATE).
8. **Reproduction:** Canvas or three.js: sample the sprite into N×N cells (~8 px); each cell gets a random outward velocity and a delay biased by distance from an edge; position += v * t (linear), opacity = 1 - Easing.in(Easing.quad)(t).
9. **Implementation params:** `{"cellPx": 8, "durationFrames": 30, "edgeBias": true, "seed": 1}`
   Basis: measured

### OBJ-LOGO-SPIN-IN — Brand mark spins up out of the vanishing point
*common · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Brand mark spins up out of the vanishing point
2. **Reference videos:** 017, 018, 025
3. **Timestamps:** 017 @ 18.07-18.17 (OBJ-LOGO-SPIN-IN: ease-out, spec); 018 @ 24.80–27.37 (OBJ-LOGO-SPIN-IN, shot 12); 025 @ 77.87–80.00 (OBJ-LOGO-SPIN-IN, shot 22)
4. **Description:** A logo mark grows from small and blurred to full size with rotational blur in about 4 frames, landing on the spoken brand name. *When:* The first mention of a brand or tool name.
5. **Animation sequence:** f0: small, radial blur → f1–2: growing and rotating → f3: sharp, full size
6. **Duration / easing:** 0.1–0.13 s · ease-out (spring damping 20)
7. **Visual requirements:** Vector logo mark (~480 px wide at 1080 in 017).
8. **Reproduction:** Remotion: scale 0.3 → 1 and rotate 90 → 0 deg with spring({frame, fps, config: {damping: 20}}); add a blurred, rotated copy at low opacity for spin blur that fades by f3.
9. **Implementation params:** `{"fromScale": 0.3, "fromRotateDeg": 90, "spring": {"damping": 20}, "onWord": "brand"}`
   Basis: measured

### OBJ-SCATTER-RAIN — Many items rain or swarm in around a static hero
*signature · 2 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Many items rain or swarm in around a static hero
2. **Reference videos:** 024, 043
3. **Timestamps:** 024 @ 0.00-1.90 (OBJ-SCATTER-RAIN: per item ease-out ~4-6 frames, no overshoot, spec); 024 @ 3.03-4.90 (OBJ-CROWD-SWARM (alias): per bubble ease-out, ~1 frame stagger, spec); 043 @ 61.90–73.93 (OBJ-SCATTER-RAIN, shot 18)
4. **Description:** Dozens to hundreds of small items arrive from off-frame, one every 1–2 frames, each with its own tilt and full motion blur on entry and a hard ease-out stop, piling up around or overrunning a static hero. Variant: small round tokens pour in from every edge to surround it ('the community'). *When:* Abundance and pressure: 'a whole library of…', 'everyone wanted one', crowds of requests or users represented as tokens.
5. **Animation sequence:** f0: hero plus first item → f4–12: large items land near the hero → f20–39: density rises to ~25 items (or a ring of tokens, then a filled stage)
6. **Duration / easing:** 0.9–1.9 s · per item ease-out over 4–6 f, no overshoot; ~1–2 f spawn stagger
7. **Visual requirements:** Transparent renders of the item family; for swarms, circular tokens 40–60 px. Use generic icons or abstract tokens, never character avatars or faces as the subject.
8. **Reproduction:** Seeded random spawn list (position on a ring outside the frame, final pose, delay). Each item: spring({frame: frame - delay, fps, config: {damping: 200}}) on translate from off-frame to its final pose plus rotation; blur proportional to velocity. Swarm variant: spawn from the nearest edge, z-sort by distance, ~1 f stagger.
9. **Implementation params:** `{"count": 25, "spawnEveryFrames": 1.5, "settleFrames": 5, "seed": 1, "source": "offframe | edges", "tokenShape": "render | circle"}`
   Basis: measured · Aliases: OBJ-CROWD-SWARM

### OBJ-LIFT-SWAP — A/B swap on the same spot
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** A/B swap on the same spot
2. **Reference videos:** 002, 023
3. **Timestamps:** 023 @ 6.33–6.50, 9.33–10.60 (OBJ-LIFT-SWAP: exit ease-in, entry ease-out, spec); 002 @ 47.73-47.93 (OBJ-DEPTH-SWAP (alias): ease-out, spec)
4. **Description:** Two objects are compared in the same place without moving the camera. Sequential: the current object lifts out through the top edge, the set holds empty for ~0.5 s, then the other descends to the same contact point. Depth: the other object rises from the bottom into the foreground while the current one scales down and slides behind it, both briefly visible. *When:* Tool A vs tool B, old vs new, 'now try it with…'.
5. **Animation sequence:** sequential: f0–9 A exits up (ease-in), ~16 f empty hold, ~13 f B enters (ease-out) → depth: f0 B peeks in at the bottom, f3 crossing, f6 B centred, A small behind at right
6. **Duration / easing:** 0.2 (depth) – 1.3 (sequential) s · exit ease-in, entry ease-out / spring({damping: 200}); depth swap Easing.out(Easing.exp) over 6 f
7. **Visual requirements:** Two hero objects that share one contact point on a persistent set.
8. **Reproduction:** Sequential: A translateY = interpolate(f, [0, 9], [0, -600], {easing: Easing.in(Easing.cubic)}); hold 15 f; B translateY from -600 to 0 with spring({damping: 200}). Depth: interpolate translateY/scale/zIndex for A and B over 6 f with Easing.out(Easing.exp); swap zIndex at the crossing frame.
9. **Implementation params:** `{"mode": "sequential | depth", "exitFrames": 9, "holdFrames": 15, "entryFrames": 13, "contactPoint": {"x": "px", "y": "px"}}`
   Basis: measured · Aliases: OBJ-DEPTH-SWAP

### OBJ-SCENE-TO-PRINT — Full-bleed scene shrinks into a photo print
*signature · 2 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Full-bleed scene shrinks into a photo print
2. **Reference videos:** 017, 018
3. **Timestamps:** 017 @ 11.00-12.93 (OBJ-SCENE-TO-PRINT: ease-out on shrink, sine on rock, spec); 018 @ 18.37–21.03 (OBJ-SCENE-TO-PRINT, shot 10)
4. **Description:** The playing scene scales down into a white-bordered print that tilts and rocks slowly in 3D, freezing it to make the point 'it's just a picture'. Often followed by a flip whose back face is a phone (OBJ-FLIP-REVEAL-UNDERSIDE). *When:* 'That was just an image', freezing a moment, turning footage into an artefact.
5. **Animation sequence:** f0: full frame → f2: white border appears → f10: settled at ~0.34 W, tilted → f10–58: slow rock
6. **Duration / easing:** 0.33 (shrink) + hold s · ease-out on shrink (spring damping 200), sine on rock
7. **Visual requirements:** Frame of the previous scene, ~8 px white border (#F5F5F5 est.), soft drop shadow.
8. **Reproduction:** Remotion: wrap the scene in a div; scale spring({damping: 200}) 1 → 0.34; border opacity 0 → 1 over 2 f; rotateZ and rotateY = Math.sin(frame / 45) * 6 deg with perspective 1200px.
9. **Implementation params:** `{"toScale": 0.34, "borderPx": 8, "rockDeg": 6, "rockPeriodFrames": 283}`
   Basis: mixed

### OBJ-THUMB-SWARM-ASSEMBLE — Thumbnail swarm assembles into a 3D data cloud
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Thumbnail swarm assembles into a 3D data cloud
2. **Reference videos:** 029
3. **Timestamps:** 029 @ 0.00-0.40, 17.93-18.85 (OBJ-THUMB-SWARM-ASSEMBLE: ease-out, expo-like settle, no overshoot, spec)
4. **Description:** Thousands of tiny image tiles fly in, some from in front of the lens (large and soft), and converge into a structured 3D point cloud where every point is a real item. The cloud then orbits slowly. *When:* Datasets, embeddings, 'every dot is a photo', scale of a collection that has structure.
5. **Animation sequence:** f0: first oversize tiles at frame edges → f3–16: frame full of tiles at mixed depth → f17–28: tiles converge into the cluster → f28+: settled; slow orbit continues
6. **Duration / easing:** 0.4–0.9 s · ease-out, expo-like settle, no overshoot
7. **Visual requirements:** Sprite atlas of ~10k thumbnails; 3D target positions (e.g. embedding coordinates); depth-of-field blur on near tiles; dark ground #121212–#222123.
8. **Reproduction:** @remotion/three InstancedMesh: per instance a random start near the camera (z close), target = its cloud position; interpolate with Easing.out(Easing.exp) and a per-instance delay of 0–6 f. Fake DOF by lowering opacity and raising size for near tiles.
9. **Implementation params:** `{"instances": 10000, "delayFramesMax": 6, "durationFrames": 27, "easing": "outExpo", "orbitDegPerSec": 3}`
   Basis: mixed

### OBJ-CAPTION-PROP-DROP — Prop introduced in the caption band, then dropped into the scene
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Prop introduced in the caption band, then dropped into the scene
2. **Reference videos:** 016
3. **Timestamps:** 016 @ 16.80-17.83 (OBJ-CAPTION-PROP-DROP: drop ease-in, ripple ease-out, spec)
4. **Description:** An object rises into the caption band right under its spoken word and shares that word's keyword-box moment. When the phrase clears, it drops down onto the stage set and lands with a ripple, linking the word to the thing. *When:* Introducing a named thing that then lives in the scene ('Windows', a tool, a part).
5. **Animation sequence:** f0: caption blank → f1–2: prop rises in; the word blurs in on top → f4–8: keyword box builds → f24–27: caption clears, prop drops → f28–32: impact ripple on the surface
6. **Duration / easing:** 1.03 s · drop Easing.in(Easing.quad) over 4 f; ripple ease-out
7. **Visual requirements:** Small UI strip or object render (~250x28 px in 016, est.); target surface.
8. **Reproduction:** Remotion: prop absolutely positioned at caption y (~0.21 H) during the phrase; then y = interpolate(f, [a, a + 4], [0.21 H, 0.30 H], {easing: Easing.in(Easing.quad)}); ripple = ellipse stroke scaling 0.2 → 1.5 with opacity 0.6 → 0 over 5 f.
9. **Implementation params:** `{"captionY": 0.21, "targetY": 0.3, "dropFrames": 4, "ripple": true}`
   Basis: measured

### OBJ-DETAIL-STRIP-WIPE — Surface detail wipes off to show the raw state
*signature · 1 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Surface detail wipes off to show the raw state
2. **Reference videos:** 033
3. **Timestamps:** 033 @ 7.73-8.20 (OBJ-DETAIL-STRIP-WIPE: ease-in-out (est.), spec)
4. **Description:** The surface detail on the hero (tyre tread) disappears in a soft top-down band, leaving the plain earlier version underneath, while camera, label and lighting hold. 'Before it was made' told by subtraction. *When:* Before/after on the same object, manufacturing stages, 'without X it looks like this'.
5. **Animation sequence:** f0: detail intact → f4–10: plain band descends from the top → f14: fully plain
6. **Duration / easing:** 0.47 s · ease-in-out (est.)
7. **Visual requirements:** Two matched renders of the object (detailed and plain) from the same camera.
8. **Reproduction:** Remotion: stack both renders; on the detailed layer animate mask-image: linear-gradient(to bottom, transparent ${y - 40}px, #000 ${y}px) with y = interpolate(f, [0, 14], [0, H], {easing: Easing.inOut(Easing.cubic)}).
9. **Implementation params:** `{"direction": "down | up | left | right", "durationFrames": 14, "softEdgePx": 40}`
   Basis: mixed

### OBJ-EXTRACT-FALL-TO-CHART — Object pulled from its host falls to become a chart origin
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Object pulled from its host falls to become a chart origin
2. **Reference videos:** 021
3. **Timestamps:** 021 @ 8.73–9.47 (OBJ-EXTRACT-FALL-TO-CHART: ease-in-out pull, then ease-in fall, spec)
4. **Description:** The product is pulled out of its real context (RAM kit out of the motherboard slot), tilts and drops with blur while the host dims, landing at the bottom-left of an empty chart where its starting value blurs in. Bridges from physical object to data. *When:* 'Its price was $108 then…': moving from the object to its numbers over time.
5. **Animation sequence:** f0–10: object slides up out of its slot → f11–21: tilts to ~-30° and falls with blur; host dims to ~30% → f22: lands at the chart origin; value blurs in
6. **Duration / easing:** 0.73 s · ease-in-out pull, then ease-in (gravity) fall
7. **Visual requirements:** Product render on its own layer, separate from the host render; chart frame ready underneath.
8. **Reproduction:** Remotion: translateY up over 10 f (Easing.inOut(Easing.cubic)); then rotate 0 → -30 and translate to the chart origin over 10 f with Easing.in(Easing.quad), blur proportional to velocity; host opacity 1 → 0.3; value label blur-in 2 f at landing.
9. **Implementation params:** `{"pullFrames": 10, "fallFrames": 10, "tiltDeg": -30, "hostDimTo": 0.3, "chartOrigin": {"x": "px", "y": "px"}}`
   Basis: measured

### OBJ-GRIPPER-PICK-PLACE — Pick-and-place: a tool carries a part to its socket, camera whips along
*signature · 1 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Pick-and-place: a tool carries a part to its socket, camera whips along
2. **Reference videos:** 043
3. **Timestamps:** 043 @ 100.77-101.90 (OBJ-GRIPPER-PICK-PLACE: ease-out drop, ease-in-out whip, spec)
4. **Description:** A gripper on a rod drops into a source grid, lifts one part, and the camera trucks sideways with motion blur carrying gripper and part to an empty socket; the part drops in, companion parts pop in around it and a sheen sweeps. *When:* Assembly and manufacturing steps, 'then it gets placed into…'.
5. **Animation sequence:** f0–4: gripper descends → f5–7: whip pan right with blur, gripper fixed to screen centre → f8–15: part placed; second part lands → f16–22: companion stacks pop ~1/frame → f30–34: sheen
6. **Duration / easing:** 1.13 s · ease-out drop, ease-in-out whip
7. **Visual requirements:** Top-down renders of source grid, part, socket and gripper on a plate (#E8E8EC est., gold frame #C8A048 est.).
8. **Reproduction:** Remotion: world container translateX over 3 f with blur(8px) during the whip while the gripper stays screen-centred; parts spring({damping: 200}) pops with 1 f stagger; sheen = FX sheen sweep.
9. **Implementation params:** `{"descendFrames": 4, "whipFrames": 3, "whipBlurPx": 8, "companionStaggerFrames": 1}`
   Basis: measured

### OBJ-LID-LIFT-FADE — Lid lifts toward camera and fades to reveal internals
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Lid lifts toward camera and fades to reveal internals
2. **Reference videos:** 041
3. **Timestamps:** 041 @ 20.33-20.73 (OBJ-LID-LIFT-FADE: ease-in on rise, linear opacity (est.), spec)
4. **Description:** A product's top cover separates and rises toward camera, growing slightly and losing opacity, until only the internals remain. No cut and no wipe; the object stays registered. *When:* 'What's inside', first look at internals of a device.
5. **Animation sequence:** f0: lid separates; thin edge of the internals shows → f4–7: lid ~1.1x, risen ~6% H → f8–10: lid at ~40% then ~15% opacity → f12: lid gone, internals fully exposed
6. **Duration / easing:** 0.4 s · ease-in on the rise, opacity Easing.in(Easing.quad) (est.)
7. **Visual requirements:** Two registered renders: closed product and the same product with the cover removed; separate cover layer.
8. **Reproduction:** Remotion: cover <Img> translateY(interpolate(f, [0, 12], [0, -110])) scale(interpolate(f, [0, 12], [1, 1.15])) opacity(interpolate(f, [6, 12], [1, 0], {easing: Easing.in(Easing.quad)})); internals layer static underneath.
9. **Implementation params:** `{"riseFrames": 12, "risePx": 110, "scaleTo": 1.15, "fadeStartFrame": 6}`
   Basis: mixed

### OBJ-ROTATE-LANDSCAPE-LAUNCH — Phone rotates to landscape as the app opens
*rare · 1 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Phone rotates to landscape as the app opens
2. **Reference videos:** 024
3. **Timestamps:** 024 @ 10.10-10.33, 66.0-66.5 (OBJ-ROTATE-LANDSCAPE-LAUNCH: ease-in-out with ~10 deg overshoot, spec)
4. **Description:** A portrait phone on its home screen rotates 90° to landscape while the app window grows from its icon to full screen, with a small overshoot past horizontal. *When:* Launching a game or video app on a phone.
5. **Animation sequence:** f0: portrait → f2: ~45°, window growing → f5: ~-10° overshoot → f7: settled landscape
6. **Duration / easing:** 0.23–0.5 s · spring with ~10° overshoot (damping 14)
7. **Visual requirements:** Phone frame component with a screen slot.
8. **Reproduction:** Remotion: rotate = interpolate(spring({frame, fps, config: {damping: 14}}), [0, 1], [0, 90]); screen content rect lerps from the icon rect to the full screen rect on the same progress.
9. **Implementation params:** `{"spring": {"damping": 14}, "fromIconRect": "rect"}`
   Basis: measured

### OBJ-BUZZ-SHAKE — Device buzz jitter on an incoming event
*rare · 1 reels · formats: F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Device buzz jitter on an incoming event
2. **Reference videos:** 023
3. **Timestamps:** 023 @ 14.73–15.80 (OBJ-BUZZ-SHAKE: oscillation (est.), spec)
4. **Description:** The device's screen swaps to the incoming event in 1 frame and the device jitters with small rotations (about ±2°) for ~1 s, selling a vibration without sound design. *When:* Notifications, calls, alarms arriving on a device.
5. **Animation sequence:** f0: event UI swaps in → f1–21: decaying jitter
6. **Duration / easing:** 1.1 s · oscillation with decay (est.)
7. **Visual requirements:** Device render with a separable screen layer parented to it.
8. **Reproduction:** Remotion: decay = interpolate(f, [0, 30], [1, 0.3]); rotate = 2 * Math.sin(f * 2.6) * decay deg; translateX = 3 * Math.sin(f * 3.1) * decay px; keep the screen UI inside the device transform.
9. **Implementation params:** `{"rotateDeg": 2, "shiftPx": 3, "durationFrames": 32}`
   Basis: mixed

### OBJ-DROP-SPLAT — Liquid drop falls and squashes into a dome
*rare · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Liquid drop falls and squashes into a dome
2. **Reference videos:** 003
3. **Timestamps:** 003 @ 62.35-62.5 (OBJ-DROP-SPLAT: ease-in fall, ease-out spread, spec)
4. **Description:** A transparent drop falls from the top, squashes on impact into a flat dome and throws a few splash droplets sideways. *When:* Liquids, coatings, adhesive, a single drop of something hitting a surface.
5. **Animation sequence:** f0: drop above the surface → f4: impact, flattened dome → f8–12: splash droplets fly
6. **Duration / easing:** 0.15 s · ease-in fall, ease-out spread
7. **Visual requirements:** Glassy drop sprite or SVG with refraction.
8. **Reproduction:** translateY with Easing.in(Easing.quad) over 4 f; at impact scaleX 1 → 1.8 and scaleY 1 → 0.4 via spring({damping: 12}); 4–6 droplet sprites on short ballistic arcs.
9. **Implementation params:** `{"fallFrames": 4, "squashX": 1.8, "squashY": 0.4, "droplets": 5}`
   Basis: measured

## Camera

### CAM-ZOOM-DIVE — Camera dive: continuous push-in to a sub-region (and the reverse pull-out)
*core · 33 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Camera dive: continuous push-in to a sub-region (and the reverse pull-out)
2. **Reference videos:** 001, 002, 003, 006, 008, 011, 012, 013, 014, 017
3. **Timestamps:** 001 @ 19.40-20.17, 26.57-27.20, 29.27-29.60, 34.10-34.50 (CAM-ZOOM-DIVE: ease-in dominant on the dive (peak at 0.73), ease-out on the isolate push, spec); 002 @ 12.87–15.00 (CAM-ZOOM-DIVE, shot 4); 003 @ 6.30–12.55 (CAM-ZOOM-DIVE, shot 2); 006 @ 15.00–19.80 (CAM-ZOOM-DIVE, shot 5); 008 @ 7.00–8.47 (CAM-ZOOM-DIVE, shot 3)
4. **Description:** Instead of cutting to a detail, the whole scene scales about the target so the camera seems to dive into it (board to chip to die, Settings window to the Processor row, wide set to one key). The surroundings darken toward black at the edges. The reverse pull-out returns to context. This is the house move for 'look closer' and the most-used pattern in the library. *When:* Narration narrows focus ('inside the chip', 'this row', 'look at the tip') or returns to context ('zoom back out'). Use it any time you would otherwise hard-cut from a whole to one of its parts.
5. **Animation sequence:** f0: wide framing; transform-origin set to the target centre → f0 to ~0.7n: scale accelerates; radial vignette rises from 0 → ~0.7n to n: target fills the stage and settles with no overshoot; surround near black (vignette ~0.85) → optional: once scale passes ~2.5x, cross-fade to a higher-detail asset of the target → pull-out: the same move reversed, usually shorter and ease-out
6. **Duration / easing:** 0.1–2.9 (typical 0.3–0.8; snap pushes 0.1–0.17; slow documentary pushes 0.9–2.9) s · ease-in-out cubic is the most common dive; accelerating ease-in for plunge dives (001 measured cubic-bezier(0.5,0,0.2,1); 014, 034, 035, 036, 042, 044); strong ease-out when the camera is already at speed on frame 1 (023, 037, 038) and for most pull-outs; near-linear for slow pushes (035)
7. **Visual requirements:** Target art at 2.5–3x final resolution (or a separate high-detail asset for the end of the dive). Dark ground so the vignette reads. Captions, HUD and footnotes live outside the scaled layer.
8. **Reproduction:** Remotion: wrap the scene in <AbsoluteFill style={{transformOrigin: `${tx}px ${ty}px`, transform: `scale(${s})`}}> with s = interpolate(frame, [0, 23], [1, 2.5], {easing: Easing.bezier(0.5, 0, 0.2, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) (001, measured). For ratios above ~3x interpolate in log space: s = Math.exp(interpolate(f, [0, n], [0, Math.log(S)], {easing})) so perceived speed is even. Vignette: an overlay with background radial-gradient(circle at target, transparent 35%, #000 100%) and opacity interpolate(f, [0, n], [0, 0.85]). Defocus variant: filter blur(6 * Math.sin(Math.PI * p) px). Pull-out: same wrapper with [S, 1] and Easing.out(Easing.cubic).
9. **Implementation params:** `{"target": {"x": "px", "y": "px"}, "fromScale": 1, "toScale": 2.5, "durationFrames": 23, "easing": "bezier(0.5,0,0.2,1) | inOutCubic | outCubic", "vignetteTo": 0.85, "direction": "in | out", "defocusPx": 0, "swapAssetAtScale": null}`
   Basis: mixed

### CAM-TRUCK-PAN — Truck or path-follow between two subjects in one set
*core · 15 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Truck or path-follow between two subjects in one set
2. **Reference videos:** 003, 012, 014, 021, 025, 032, 033, 035, 036, 037
3. **Timestamps:** 003 @ 3.55-3.9 (CAM-TRUCK-PAN: ease-out, spec); 036 @ 17.47-17.9 (CAM-FOLLOW-WIRE (alias): ease-in-out travel, ease-in dive (est.), spec); 012 @ 11.40–15.20 (CAM-TRUCK-PAN, shot 5); 014 @ 36.03–38.90 (CAM-TRUCK-PAN, shot 8); 021 @ 0.00–3.07 (CAM-TRUCK-PAN, shot 1)
4. **Description:** The camera slides sideways across one continuous set from subject A to subject B instead of cutting (finger to pen, CPU building to GPU building). The follow-the-wire variant travels along the physical cable or path that links two components, with motion blur, and usually ends by diving into the target. *When:* 'Next to it…', 'this connects to…', comparing neighbours, tracing a signal from one part to another.
5. **Animation sequence:** f0: framed on A → mid: lateral (or path) travel with slight directional blur → end: framed on B, no overshoot → follow-wire: optional hand-off into CAM-ZOOM-DIVE on the target chip
6. **Duration / easing:** 0.2–3.8 (typical 0.3–0.9; side-scroll loops up to 3 s) s · ease-out landing (003, 032); ease-in-out (012, 033, 036, 037); ease-in when the camera accelerates into the next part (035, 041 follow-wire); linear for side-scroll loops (021) and slow drifts (042)
7. **Visual requirements:** A set wider (or taller) than the frame; for follow-wire, one tall continuous composition containing both parts and the cable.
8. **Reproduction:** Wide container, translateX = interpolate(f, [0, 10], [0, -dx], {easing: Easing.out(Easing.cubic)}); horizontal blur = min(16, |Δx per frame| / 8) px via SVG feGaussianBlur stdDeviation='N 0'. Follow-wire: tall container, translateY along the cable with Easing.inOut(Easing.cubic) and velocity blur, then scale into the target (CAM-ZOOM-DIVE). For a curved path, drive x/y from an SVG path with getPointAtLength(p * length).
9. **Implementation params:** `{"axis": "x | y | path", "distancePx": 1080, "durationFrames": 10, "easing": "outCubic", "maxBlurPx": 16, "pathD": null, "endWithDive": false}`
   Basis: mixed · Aliases: CAM-FOLLOW-WIRE

### CAM-CRANE-TILT — Crane and tilt moves through one persistent 3D set
*core · 12 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Crane and tilt moves through one persistent 3D set
2. **Reference videos:** 006, 014, 022, 032, 033, 034, 036, 037, 040, 041
3. **Timestamps:** 006 @ whole reel (CAM-CRANE-TILT: ease-in-out, spec); 014 @ 57.50–64.00 (CAM-CRANE-TILT, shot 13); 022 @ 0.00–2.30 (CAM-CRANE-TILT, shot 1); 032 @ 10.60–21.50 (CAM-CRANE-TILT, shot 3); 033 @ 10.60–14.10 (CAM-CRANE-TILT, shot 7)
4. **Description:** Most of the reel is one set filmed from new angles: high overhead, low under the object, crane up and down, dive onto a part. Moves are continuous and ease-in-out, so cuts are almost unnecessary. This is the backbone of the photoreal camera-journey format. *When:* Moving between beats inside one physical scene: from the overview to a part, from the part to its consequence, top-down to grazing angle.
5. **Animation sequence:** beat A framed → 0.5–1.2 s continuous crane or tilt with ease-in-out → beat B framed; the next move starts from here
6. **Duration / easing:** 0.2–1.6 (typical 0.5–1.2) s · ease-in-out cubic dominant; near-linear drift for slow establishing moves (006, 022, 042); ease-out landing (042)
7. **Visual requirements:** One continuous 3D set (or a tall 2.5D layered set) big enough for every framing.
8. **Reproduction:** @remotion/three: keyframes [{frame, position, lookAt}]; per segment p = Easing.inOut(Easing.cubic)(progress); camera.position.lerpVectors(a.position, b.position, p); camera.lookAt(lerp(a.lookAt, b.lookAt, p)). 2.5D fallback: tall set container with translateY plus rotateX (perspective 1400px) on the same easing.
9. **Implementation params:** `{"keyframes": [{"frame": 0, "position": [0, 4, 6], "lookAt": [0, 0, 0]}], "segmentFrames": "15–36", "easing": "inOutCubic"}`
   Basis: measured

### CAM-PULLOUT-INTO-UI — Pull-out reveals the scene inside an app UI (optional dive back)
*core · 10 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Pull-out reveals the scene inside an app UI (optional dive back)
2. **Reference videos:** 003, 015, 017, 018, 019, 028, 030, 039, 040, 041
3. **Timestamps:** 003 @ 79.63-79.73 (CAM-PULLOUT-INTO-UI: ease-out with motion blur, spec); 018 @ 7.03-8.07 (CAM-PULLOUT-INTO-UI: out: ease-out; back: ease-in into settle, spec); 015 @ 0.00–0.33 (CAM-PULLOUT-INTO-UI, shot 1); 017 @ 26.33–27.37 (CAM-PULLOUT-INTO-UI, shot 13); 019 @ 121.20–125.94 (CAM-PULLOUT-INTO-UI, shot 25)
4. **Description:** The full-frame scene scales down fast into the viewport of a redrawn app screen (a reel player, a phone, a profile-grid tile, a card), reframing everything as 'this reel' or 'this tool'. It can be a pre-CTA beat, or a one-second proof flash followed by a dive back into a different tile. *When:* Meta moments ('this video was made by…'), pre-CTA, proof flashes of a creator grid, handing off from content to the app that made it.
5. **Animation sequence:** f0: scene full frame → f1–3: scene shrinks with heavy motion blur; app chrome appears around it → f5–6: settled inside the viewport; counters in the UI may start → optional round trip: hold ~0.8 s, then a different tile scales to full frame in ~4 f with ease-in into a settle
6. **Duration / easing:** 0.1–0.3 for the pull-out; 0.9–1.1 for a full round trip s · ease-out with heavy motion blur (003, 019, 028, 039); return dive ease-in then settle (018); ease-in-out for element-scale variants (039)
7. **Visual requirements:** Redrawn app shell (Instagram reel screen, profile grid with real thumbnails and counters, phone bezel). Never a screenshot of a real person's profile photo or avatar.
8. **Reproduction:** Render the scene inside the UI's viewport slot. Outer scale = interpolate(f, [0, 5], [1 / viewportScale, 1], {easing: Easing.out(Easing.cubic)}), transform-origin at the viewport centre; blur interpolate(f, [0, 4], [8, 0]) px; chrome opacity 0 to 1 over 3 f. Round trip: hold ~24 f, then scale the chosen tile from tileRect to the full frame over 4 f with Easing.in(Easing.cubic) and a 2 f settle.
9. **Implementation params:** `{"viewportRect": "rect", "durationFrames": 5, "blurPx": 8, "holdFrames": 24, "returnTile": null, "chrome": "reel | phone | profileGrid | card"}`
   Basis: measured

### CAM-ORBIT-REVEAL — Orbit reveal: a fast change of camera angle exposes the hidden dimension
*core · 9 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Orbit reveal: a fast change of camera angle exposes the hidden dimension
2. **Reference videos:** 002, 003, 012, 014, 018, 021, 029, 032, 041
3. **Timestamps:** 002 @ 3.53, 4.8-5.3, 14.8-15.27, 17.37-17.53, 67.4-69.4 (CAM-ORBIT-REVEAL: ease-out, spec); 003 @ 40.1-40.3 (CAM-ORBIT-REVEAL: ease-out, spec); 012 @ 7.60–9.10 (CAM-ORBIT-REVEAL, shot 3); 014 @ 19.75–27.83 (CAM-ORBIT-REVEAL, shot 5); 018 @ 14.57–17.17 (CAM-ORBIT-REVEAL, shot 8)
4. **Description:** The virtual camera rotates to a new angle in one continuous move to reveal how two views relate: a side cut-away rotates up to a 3/4 overhead and turns out to be one row of a 3D grid; a low-angle 3D macro of a keyboard flattens into the matching flat UI; a top-down board tilts to isometric and extrudes into a city. *When:* 'Turns out it's…' reveals, schematic to physical (or back), 2D to 3D, showing that a slice was part of a bigger structure.
5. **Animation sequence:** f0: first angle (side, macro or top-down) → f2–4: rotation with motion blur, often combined with a pull-back → f6–13: settled at the new angle, no overshoot
6. **Duration / easing:** 0.14–2.8 (fast reveals 0.14–0.5; data-cloud and anatomy orbits 0.8–2.8) s · ease-out for fast reveals (002, 003, 014, 018); ease-in-out for board and cloud orbits (012, 021, 029, 032); slow-start ease-in for a long orbit to top-down (029)
7. **Visual requirements:** A 3D scene, or a DOM/SVG layer that can be CSS-3D transformed and matches the flat UI exactly.
8. **Reproduction:** CSS 3D (002): parent perspective 1200px; child rotateX interpolate(f, [0, 5], [55, 0]) deg, scale 3 to 1, translateY to slot, Easing.out(Easing.cubic). @remotion/three (003): camera on an arc, rotation.x 0 to -55° over ~7 f, Easing.out(Easing.cubic). Add velocity blur (4–8 px peak) or <CameraMotionBlur>. A 1-frame warm flash can mask the start (018).
9. **Implementation params:** `{"fromAngle": {"rotateX": 55, "rotateY": 0}, "toAngle": {"rotateX": 0, "rotateY": 0}, "scaleFrom": 3, "scaleTo": 1, "durationFrames": 6, "easing": "outCubic", "maskFlash": false}`
   Basis: mixed

### CAM-PULLBACK-MULTIPLY — Pull-back from one instance to a wall of many
*core · 8 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Pull-back from one instance to a wall of many
2. **Reference videos:** 011, 015, 021, 026, 035, 039, 043, 044
3. **Timestamps:** 011 @ 8.30-9.80 and 29.10-30.50 (CAM-PULLBACK-MULTIPLY: ease-in-out (first), ease-in start then long ease-out tail (second, est.), spec); 015 @ 3.03-4.80 (CAM-PULLBACK-MULTIPLY: ease-out pull-back (est.), linear scroll, spec); 021 @ 39.00–43.90 (CAM-PULLBACK-MULTIPLY, shot 12); 026 @ 76.50–82.60 (CAM-PULLBACK-MULTIPLY, shot 14); 035 @ 18.60–25.73 (CAM-PULLBACK-MULTIPLY, shot 7)
4. **Description:** The camera pulls back continuously from a single full-frame object (a terminal, a reel, a comment, a value) until it is one tile among dozens or hundreds of similar tiles. Scale is shown by multiplication. Screen-locked overlays such as the headline counter do not scale. *When:* 'Thousands of these', 'every one of them', volume or social proof, 'now multiply that'.
5. **Animation sequence:** f0: one instance fills the frame → f3: first shrink; neighbours enter at the edges → mid: 5+ columns visible; optional perspective tilt and scrolling inside tiles → end: hero tile ~70 px wide at centre among ~100 tiles; optional counter runs in a fixed overlay
6. **Duration / easing:** 0.2–1.5 s · ease-in-out (011 first use); ease-in start with a long ease-out tail (011 second use, est.); ease-out (015, 021, 026, 035); ease-in over ~6 f (035 molecules)
7. **Visual requirements:** Tiled grid of near-identical live content (scrolling text or playing video); hero tile slightly outlined; dark wall (~#141414).
8. **Reproduction:** Render the grid once at world scale, wrap in a container with transform-origin at the hero tile centre and scale = Math.exp(interpolate(f, [s, e], [Math.log(S0), 0], {easing: Easing.inOut(Easing.cubic)})) so speed feels even (011). Perspective wall (015): N columns of the same list with per-column translateY = speed * frame + seed, container perspective 1200px, each column rotateY by its x offset, container scale 1 to 0.35 with spring({damping: 200}), columns dimmed by distance from centre. Keep HUD outside the container.
9. **Implementation params:** `{"heroRect": "rect", "tiles": 100, "fromScale": "1/heroTileScale", "toScale": 1, "durationFrames": 45, "easing": "inOutCubic", "perspectiveWall": false, "scrollPxPerFrame": 0, "counter": null}`
   Basis: mixed

### CAM-WHIP-TILT-BLUR — Whip within one set, heavy directional blur
*common · 4 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Whip within one set, heavy directional blur
2. **Reference videos:** 028, 034, 037, 039
3. **Timestamps:** 028 @ 17.03-17.23 (CAM-WHIP-TILT-BLUR: ease-in-out, spec); 034 @ 32.00–33.33 (CAM-WHIP-TILT-BLUR, shot 10); 037 @ 10.07–14.20 (CAM-WHIP-TILT-BLUR, shot 3); 039 @ 56.60–58.20 (CAM-WHIP-TILT-BLUR, shot 18)
4. **Description:** The camera whips from the action to something else in the same world (a goal to a stadium billboard, a part to its mirrored twin) in about 3–6 frames of heavy directional motion blur, landing on the number or subject. Vertical in the original; horizontal variants exist. *When:* Punchline reveals of a stat in the same world, 'meanwhile, over here', fast A-to-B without a cut.
5. **Animation sequence:** f0: blur starts on the action → f2–3: mid-whip, frame is a streak → f6: lands on the stat, sharp
6. **Duration / easing:** 0.07–0.2 (2–6 f) s · ease-in-out
7. **Visual requirements:** One continuous set containing both framings.
8. **Reproduction:** 3D: camera rotation.x (or .y) keyframes over 6 f with Easing.inOut(Easing.cubic) and blur proportional to angular speed. 2D: tall container translateY = interpolate(f, [0, 6], [0, -H], {easing: Easing.inOut(Easing.cubic)}), vertical blur = 40 * Math.sin(Math.PI * p) px (feGaussianBlur stdDeviation='0 N').
9. **Implementation params:** `{"axis": "y | x", "distancePx": 1920, "durationFrames": 6, "peakBlurPx": 40, "easing": "inOutCubic"}`
   Basis: measured

### CAM-POWERS-OF-TEN-DIVE — Multi-level scale dive with hand-off cross-fades
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Multi-level scale dive with hand-off cross-fades
2. **Reference videos:** 021, 035, 043
3. **Timestamps:** 021 @ 29.27–30.5 (CAM-POWERS-OF-TEN-DIVE: accelerating (est.), spec); 035 @ 16.23–18.60 (CAM-POWERS-OF-TEN-DIVE, shot 6); 043 @ 7.10–10.03 (CAM-POWERS-OF-TEN-DIVE, shot 3)
4. **Description:** One continuous push through four or more magnification levels (wafer, die field, memory bank, cell array). Each time the scale reaches the hand-off point, the next, more detailed render cross-fades in over 2–3 frames while the scale keeps going, so the whole thing reads as one camera move rather than a series of cuts. *When:* Scale hierarchies: 'how small is this', 'inside that, there is…', descending from object to its building blocks.
5. **Animation sequence:** level 1 fills the frame; scale climbs → at the hand-off scale (~3–4x) level 2 cross-fades in over 2–3 f, registered on the same zoom centre → repeat for each level, 4–14 f per level (021: f878–887, 888–896, 897–910, 911–915) → last level settles with a short ease-out
6. **Duration / easing:** 0.5–1.3 (021 measured 1.23) s · accelerating exponential scale within each level (est.); final settle ease-out
7. **Visual requirements:** One render per level, each self-similar at the hand-off and aligned to the shared zoom centre.
8. **Reproduction:** Stack N level layers centred on one point. Global progress p = interpolate(f, [0, n], [0, levels], {easing: Easing.in(Easing.quad)}). For level i: scale = Math.pow(handoff, p - i) with handoff ≈ 3.5; opacity = interpolate(p - i, [-0.12, 0, 0.88, 1], [0, 1, 1, 0], clamp). Add 2–4 px blur during each hand-off so the swap hides.
9. **Implementation params:** `{"levels": 4, "handoffScale": 3.5, "framesPerLevel": "4–14", "crossfadeFrames": "2–3", "zoomCentre": {"x": "px", "y": "px"}}`
   Basis: mixed

### CAM-DIVE-ROLL-TO-SECTION — Dive into an edge and roll into a flat cross-section
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Dive into an edge and roll into a flat cross-section
2. **Reference videos:** 022, 041, 042
3. **Timestamps:** 022 @ 7.20-8.00 (CAM-DIVE-ROLL-TO-SECTION: ease-in-out; roll 8 frames, spec); 041 @ 1.43–3.60 (CAM-DIVE-ROLL-TO-SECTION, shot 2); 042 @ 3.63–8.63 (CAM-DIVE-ROLL-TO-SECTION, shot 2)
4. **Description:** The camera pushes into the edge of a layered object until its layers fill the frame as diagonal stripes, then rolls ~45° to vertical while zooming, so the stripes become a labelled flat cross-section diagram. 3D object becomes 2D explainer without a cut. *When:* 'What's it made of', layer stacks, 'cut it open' beats on batteries, screens, pads, panels.
5. **Animation sequence:** f0–15: push into the edge → f16–19: diagonal layers fill the frame → f20–24: roll to vertical plus zoom; 3D crossfades into the 2D section → f24: section settled, labels start
6. **Duration / easing:** 0.8 (022, measured) s · ease-in-out; the roll takes 8 frames
7. **Visual requirements:** Section artwork whose layer order and colours match the 3D render.
8. **Reproduction:** Push the 3D edge render with CAM-ZOOM-DIVE, then cross-fade (3 f) into a 2D section layer animated rotate(-45deg → 0) and scale(3 → 1) with Easing.inOut(Easing.cubic) over 8 f.
9. **Implementation params:** `{"rollDeg": 45, "rollFrames": 8, "pushFrames": 16, "scaleFrom": 3, "crossfadeFrames": 3}`
   Basis: mixed

### CAM-DROSTE-RECURSION — Droste recursion: the device fills the frame and shows the reel inside itself
*common · 3 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Droste recursion: the device fills the frame and shows the reel inside itself
2. **Reference videos:** 017, 018, 034
3. **Timestamps:** 017 @ 16.43-19.03 (CAM-DROSTE-RECURSION: ease-in-out zoom, then linear push (est.), spec); 018 @ 24.80–27.37 (CAM-DROSTE-RECURSION, shot 12); 034 @ 98.17–101.68 (CAM-DROSTE-RECURSION, shot 31)
4. **Description:** A phone scales up to full frame and its screen shows the current reel, which contains the phone, which contains the reel. The caption moves inside the phone screen and a slow push continues into the nested copies. It sells 'this very video'. *When:* Self-referential beats: 'this reel', 'the video you're watching', loops and meta proof.
5. **Animation sequence:** f0: phone starts scaling → f5: bezel fills the frame, nested view visible 3–4 levels deep → f5–76: slow linear push into the nested phones
6. **Duration / easing:** 2.6 (017, measured timing) s · ease-in-out zoom for the fill, then linear push (est.)
7. **Visual requirements:** Phone bezel (warm outer rim glow ~#C8643C in 017, est.); composition renderable into itself 3–4 levels deep.
8. **Reproduction:** Remotion: <Scene depth={d}> renders its own content plus, inside the screen rect, <Scene depth={d + 1}> scaled ~0.55, capped at depth 4. Outer scale: interpolate(f, [0, 5], [1, fillScale], {easing: Easing.inOut(Easing.cubic)}), then a linear push of ~+15% over the remaining frames.
9. **Implementation params:** `{"maxDepth": 4, "nestScale": 0.55, "fillFrames": 5, "pushPercent": 15, "durationFrames": 78}`
   Basis: mixed

### CAM-SNAP-ZOOM-STEPS — Stepped snap zoom
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Stepped snap zoom
2. **Reference videos:** 012, 040
3. **Timestamps:** 012 @ 21.83-22.13, 50.9 (CAM-SNAP-ZOOM-STEPS: stepped, spec); 040 @ 16.63–20.63 (CAM-SNAP-ZOOM-STEPS, shot 4)
4. **Description:** Instead of a smooth push, framing jumps in 1-frame scale steps of about 1.4–1.6x every ~4 frames, with a slow drift between steps, landing at the target framing. It reads like a lens snapping in. Also used outward as a single snap. *When:* Punchy 'and down here…' descents where a smooth dive would feel slow; beat-synced zooms.
5. **Animation sequence:** f0: wide → f1: jump ~1.5x → f1–4: slow drift → f5: jump ~1.5x → f9: final jump to target, drift settles
6. **Duration / easing:** 0.03–0.3 s · stepped (hold-and-jump) with linear drift between steps
7. **Visual requirements:** High-resolution scene that survives 3–4x scale.
8. **Reproduction:** scale = base * Math.pow(1.5, Math.floor((f - start) / 4)) * (1 + 0.005 * ((f - start) % 4)), transform-origin at the target. Outward snap: one 1-frame change from 1 to ~0.4.
9. **Implementation params:** `{"stepRatio": 1.5, "stepEveryFrames": 4, "steps": 3, "driftPerFrame": 0.005, "direction": "in | out"}`
   Basis: measured

### CAM-MACRO-FLYTHROUGH — Macro fly-through of the subject
*signature · 1 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Macro fly-through of the subject
2. **Reference videos:** 005
3. **Timestamps:** 005 @ 43.9-47.85 (CAM-MACRO-FLYTHROUGH: ease-out (expo-like), measured from decaying frame-diff, spec)
4. **Description:** A hard cut into an extreme macro of the topic object (pastry lamination). The camera is already moving on frame 1, sweeps past a foreground element with motion blur and decelerates into a slow pull-back that reveals a backlit hero, with particles and steam throughout. *When:* Sensory openers or cutaways in photoreal object stories: texture, material, food, mechanisms.
5. **Animation sequence:** f0: inside the structure, moving fast → f6–30: foreground element sweeps past, motion decays → ~1.7 s on: near-static drift on an arc; particles keep moving
6. **Duration / easing:** 3.95 (005, measured) s · ease-out (expo-like), measured from the decaying frame difference
7. **Visual requirements:** 3D or photographic macro plate with shallow depth of field, particle layer, volumetric steam, dark warm vignette.
8. **Reproduction:** @remotion/three or <Video>: camera z = interpolate(frame, [0, 100], [near, far], {easing: Easing.out(Easing.exp)}) with a slight lateral arc; DOF blur on the foreground; particle sprites with independent drift.
9. **Implementation params:** `{"durationFrames": 118, "near": "z close", "far": "z far", "easing": "outExpo", "particles": true}`
   Basis: mixed

### CAM-DIALOGUE-COVERAGE — 3D dialogue coverage with hard cuts (excluded: character subject)
*rare · 3 reels · formats: F6-CHARACTER-SKIT-EXCLUDED*

1. **Name:** 3D dialogue coverage with hard cuts (excluded: character subject)
2. **Reference videos:** 004, 005, 013
3. **Timestamps:** 005 @ 0-75.23 (CAM-DIALOGUE-COVERAGE: n/a; cameras static or near-static drift, spec); 004 @ 3.78–7.37 (CAM-DIALOGUE-COVERAGE, shot 2); 013 @ 0.00–3.13 (CAM-DIALOGUE-COVERAGE, shot 1)
4. **Description:** A two-character conversation in one rendered 3D set covered with film grammar: establishing wide, alternating singles from 3–4 reused fixed angles, cuts on the listener, L-cut lines, a special wide for the thesis line. EXCLUDED by the no-character rule: the subject is characters talking, and the studio never builds character, avatar or presenter reels. *When:* Never for characters. The only reusable idea is generic: reuse 3–4 fixed angles of one persistent set and hard-cut between them on speech pauses. For object sets prefer CAM-CRANE-TILT (continuous) over cut coverage.
5. **Animation sequence:** wide 5.2 s → singles 1.5–3.5 s alternating → insert run 27–42 s → thesis wide 5.65 s → cutaways ~3 s each → CTA wide
6. **Duration / easing:** 3.13 mean shot (005) s · n/a; cameras static or near-static drift
7. **Visual requirements:** n/a (excluded)
8. **Reproduction:** Do not build. If the generic idea is needed for an object set: a Remotion <Series> of fixed-angle renders of one set, cut on narration pauses.
9. **Implementation params:** `{}`
   Basis: mixed

## Effects

### FX-FOCUS-DIM — Focus dim: everything except the part being talked about drops to ~35% opacity
*core · 22 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Focus dim: everything except the part being talked about drops to ~35% opacity
2. **Reference videos:** 001, 002, 003, 004, 006, 011, 013, 014, 016, 018, 019, 021, 024, 026, 028, 029, 031, 032, 036, 041, 042, 044
3. **Timestamps:** 001 @ 34.1-34.5, 37.6-66, 95.13-95.20 (Focus dim: non-active parts drop to low opacity; 0.07 s, linear, 2-3 frames); 002 @ 15.00–17.43 (logged as FX-FOCUS-DIM in shot(s) 5 (shot window, no separate spec)); 003 @ 73.67–79.63 (logged as FX-FOCUS-DIM in shot(s) 20 (shot window, no separate spec)); 004 @ 21.02–24.90 (logged as FX-FOCUS-DIM in shot(s) 8 (shot window, no separate spec; F6 skit, overlay layer only)); 006 @ 56.80–62.40 (logged as FX-FOCUS-DIM in shot(s) 14 (shot window, no separate spec))
4. **Description:** Non-active siblings (header tokens, score blocks, UI rows, inactive cards) dim to about 30–40% opacity in 2–3 frames so the named part stands alone. It is the stage-side twin of the caption's grey-out of spoken words. *When:* Whenever the narration names one part of a multi-part thing on screen (a token of a CPU name, one row of a spec sheet, one card of several). Release (back to 1) when the narration moves on. Precedes TRN-HERO-PROMOTE when the part is then lifted out. For 'everything goes off except one part', use FX-SOLE-SURVIVOR-GLOW.
5. **Animation sequence:** f0: all parts at 1.0 → f2-3: non-focus parts at ~0.35 (linear) → hold while the part is discussed → release: back to 1.0 over 2–3 f
6. **Duration / easing:** 0.07–0.1 (2–3 f30) s · linear
7. **Visual requirements:** Each part on its own layer.
8. **Reproduction:** Remotion: non-focus siblings opacity = interpolate(f,[cue,cue+3],[1,0.35],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}). Optional desaturate(0.4) for photo parts.
9. **Implementation params:** `{"dimTo": 0.35, "frames": 3, "easing": "linear", "desaturate": false}`
   Basis: measured

### FX-SHEEN-SWEEP — Specular sheen sweep across a surface, badge or text
*core · 15 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Specular sheen sweep across a surface, badge or text
2. **Reference videos:** 001, 003, 012, 014, 015, 016, 025, 028, 030, 036, 037, 038, 040, 043, 044
3. **Timestamps:** 001 @ 2.50-2.57, 10.13-10.33, 11.67-11.83, 109.7-110.3, 112.2-112.3 (Specular sheen sweeps across a surface or text; 0.17 s, linear); 003 @ 16.20–19.25 (logged as FX-SHEEN-SWEEP in shot(s) 4 (shot window, no separate spec)); 012 @ 27.10–29.87, 34.90–38.90, 50.90–52.20, 57.50–61.50 (logged as FX-SHEEN-SWEEP in shot(s) 9, 11, 16, 20 (shot window, no separate spec)); 014 @ 41.40–48.50 (logged as FX-SHEEN-SWEEP in shot(s) 10 (shot window, no separate spec)); 015 @ 4.80–6.60 (logged as FX-SHEEN-SWEEP in shot(s) 4 (shot window, no separate spec))
4. **Description:** A soft diagonal white band crosses a screen, badge, card or text left to right in 4–6 frames, masked to the object, to mark 'this is the thing'. *When:* First reveal of a hero, badge, product, spec card or keyword; a toggle turning on (relight). Once per element; several per scene is fine (001). Also drives TRN-SHEEN-MORPH.
5. **Animation sequence:** f0: band enters the left edge → f2-3: crosses the centre → f5: exits right
6. **Duration / easing:** 0.13–0.2 (4–6 f30); a slow 0.6 s pass on large screens (001 109.7) s · linear
7. **Visual requirements:** Mask equal to the object's alpha.
8. **Reproduction:** Remotion: overlay div with background linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.55) 50%, transparent 60%), backgroundSize 300% 100%, backgroundPositionX interpolate(f,[0,5],[100,-100])%, mixBlendMode 'screen', CSS mask-image = the object image.
9. **Implementation params:** `{"frames": 5, "angleDeg": 105, "peakOpacity": 0.55, "bandWidthPct": 20, "blend": "screen"}`
   Basis: measured

### FX-XRAY-CUTAWAY — X-ray: an occluding object turns translucent to show what it hides or contains
*core · 12 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** X-ray: an occluding object turns translucent to show what it hides or contains
2. **Reference videos:** 002, 003, 021, 023, 024, 032, 034, 035, 036, 037, 040, 041
3. **Timestamps:** 002 @ 63.63-64.3 (Occluding object turns into a translucent outline to reveal what it hides; 0.67 s, step); 003 @ 31.7-34.0 (Object turns translucent to show what's inside; 0.3 s, ease-out (est.)); 021 @ 15.50–17.73 (logged as FX-XRAY-CUTAWAY in shot(s) 5 (shot window, no separate spec)); 023 @ 19.20–19.57 (logged as FX-XRAY-CUTAWAY in shot(s) 8 (shot window, no separate spec)); 024 @ 27.00–32.40 (logged as FX-XRAY-CUTAWAY in shot(s) 11 (shot window, no separate spec))
4. **Description:** An object switches (1 frame) or fades (~9 frames) to a glass-like translucent shell or outline so what is under or inside it becomes visible (the key under the thumb, ions inside salt, nerves inside a body, LEDs inside a device), then returns to solid. *When:* The thing that matters is hidden behind or inside something on screen. Step switch for a quick peek; fade for an anatomy-style reveal that holds. For a reveal that travels across the surface, use FX-SWEEP-REVEAL; to go inside as a new set, use TRN-SECTION-CUT-REVEAL.
5. **Animation sequence:** f0: opaque → f1 (step) or f1-9 (fade): translucent outline/shell, inner parts visible → hold 0.3–0.7 s or longer → return to opaque (step or fade)
6. **Duration / easing:** step 0.03 (1 f); fade 0.13–0.3; holds 0.67 s (002) to several seconds (032) s · step (002); ease-out fade (003, 032)
7. **Visual requirements:** Second version of the occluder: outline stroke + ~15% fill, or a translucent shell render; inner parts on their own layer.
8. **Reproduction:** Remotion: swap <Img> on exact frames (step) or crossfade solid -> shell over 4–9 f: solid opacity 1 -> 0.15 with a 2 px light outline overlay; inner layer opacity 0 -> 1.
9. **Implementation params:** `{"mode": "step | fade", "fadeFrames": 9, "shellOpacity": 0.15, "holdFrames": 20}`
   Basis: mixed

### FX-PIXEL-RESOLVE — Pixel / dot-matrix resolve: generated media appears coarse-to-fine
*core · 9 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Pixel / dot-matrix resolve: generated media appears coarse-to-fine
2. **Reference videos:** 007, 008, 009, 010, 020, 022, 023, 024, 027
3. **Timestamps:** 007 @ 3.80-3.97, 20.00-20.23 (Pixel/mosaic block resolve from dark to image; 0.17 s, stepped (block size halves every ~2-3 frames, est.)); 008 @ 4.17-4.37, 20.10-20.40 (Media resolves out of a dot-matrix / pixel mosaic; 0.23 s, stepwise coarse-to-fine (est.)); 009 @ 3.717-3.90; 19.90-20.15 (Generated media resolves from an orange dot matrix; 0.18 s, stepped / random order); 010 @ 3.20–3.65, 19.03–21.22 (logged as FX-PIXEL-RESOLVE in shot(s) 2, 14 (shot window, no separate spec)); 020 @ 0.00–4.33, 4.33–8.67, 8.67–13.00, 13.00–17.17 (logged as FX-PIXEL-RESOLVE in shot(s) 1, 2, 3, 4 (shot window, no separate spec))
4. **Description:** A dark placeholder card shows a block or dot grid; coloured blocks fill in and refine (block size halving every ~2 f) or random blocks swap to the real frame until the full-colour media appears. Reads as 'this is being generated / rendered'. *When:* AI output appearing in a card (F4/F5), end-card thumbnails loading. Usually followed by TRN-CARD-TO-FULLSCREEN.
5. **Animation sequence:** f0: dark card with faint block/dot grid (brand-tinted) → f1-2: halftone silhouettes or coloured mosaic blocks → f2-4: blocks refine 48 -> 24 -> 12 -> 6 px → f5-7: real frame fully resolved
6. **Duration / easing:** 0.17–0.23 (5–8 f30); cards staggered by 3 f s · stepped (block size halves every ~2 f, or random block order)
7. **Visual requirements:** Target frame/clip (already playing while it resolves); dot-grid pattern in the brand accent (orange on dark brown ~#2A1A12 in 009).
8. **Reproduction:** Remotion: draw the target into a <canvas> each frame at blockSize = [48,24,12,6,1][Math.min(4, Math.floor(t/1.5))] with imageSmoothingEnabled=false (nearest-neighbour upscale), multiplied by a circular dot mask that fades out; or a block grid with per-block random reveal frame (seeded). Stagger multiple cards by 3 f.
9. **Implementation params:** `{"frames": 7, "blockSteps": [48, 24, 12, 6, 1], "order": "coarse-to-fine | random", "dotGridColor": "accent", "staggerFrames": 3}`
   Basis: mixed

### FX-PARTICLE-STREAM — Particle stream / beam: a glowing dotted trail carries a property or data from A to B
*core · 9 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Particle stream / beam: a glowing dotted trail carries a property or data from A to B
2. **Reference videos:** 002, 012, 021, 022, 038, 039, 041, 042, 043
3. **Timestamps:** 002 @ 48.2-48.45 (Dotted glowing particle trail transfers a property between objects; 0.25 s, linear flow (est.)); 012 @ 44.8-46.2 ([FX-READ-BEAM-HIGHLIGHT] Reader beam then line-by-line highlight; 1.0 s, linear); 021 @ 46.40–54.60 (logged as FX-PARTICLE-STREAM in shot(s) 14 (shot window, no separate spec)); 021 @ 39.00–43.90 (logged as FX-READ-BEAM-HIGHLIGHT in shot(s) 12 (shot window, no separate spec)); 022 @ 8.90–15.40, 15.40–19.17 (logged as FX-PARTICLE-STREAM in shot(s) 5, 6 (shot window, no separate spec))
4. **Description:** A trail of small glowing dots (or a thin comet beam) flows along a path from a source to a target; on arrival the target takes on the source's colour, or its lines highlight one by one in that colour. Shows transfer of a property, data or access. *When:* Something passes from one object to another: a property, data, a permission, 'reads without copying'. Use the beam + line-highlight variant when the point is access to a document. For an invisible electrical signal along a wire/nerve, use FX-NERVE-PULSE-GLOW.
5. **Animation sequence:** f0: trail starts at the source → f6-18: dots/beam travel the path (linear) → arrival: target tints in the source colour (2 f) or its lines highlight 2–3 f each
6. **Duration / easing:** 0.25–1.0 (8 f30 trail; 18 f30 beam + highlights) s · linear flow
7. **Visual requirements:** SVG path between the two objects; small glowing dots in the zone/legend colour (gold #F6B43D in 002, green ~#88B828 in 012).
8. **Reproduction:** Remotion: N dots along an SVG path: offset_i = (frame*speed + i*gap) % length, point = path.getPointAtLength(offset_i), opacity tail by i; glow via drop-shadow. Beam: path stroke-dasharray with animated stroke-dashoffset + glow. Line highlights: rects scaleX 0 -> 1 with transformOrigin left, staggered 2–3 f.
9. **Implementation params:** `{"path": "svg d", "mode": "dots | beam", "color": "#F6B43D", "dotPx": 6, "frames": 8, "onArrive": "tint | line-highlight", "highlightStaggerFrames": 3}`
   Basis: measured · Aliases: FX-READ-BEAM-HIGHLIGHT

### FX-GRID-PAPER-BG — Faint graph-paper grid background (both themes)
*core · 2 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Faint graph-paper grid background (both themes)
2. **Reference videos:** 024, 044
3. **Timestamps:** 024 @ whole reel (Faint graph-paper grid background in both themes; 0 s, n/a); 044 @ 14.43–28.90 (logged as FX-GRID-PAPER-BG in shot(s) 6 (shot window, no separate spec))
4. **Description:** A 60 px square grid of 1–2 px lines sits under everything: ~#181818 lines on #111111 (dark) and slightly darker lines on #F9F9F9 (light). Part of the F2 house look. *When:* Ground of every F2 chapter-flip reel, on both themes; it restyles with TRN-THEME-FLIP-CHAPTER.
5. **Animation sequence:** static
6. **Duration / easing:** 0 (static) s · n/a
7. **Visual requirements:** Tiled CSS background; tokens for both themes.
8. **Reproduction:** CSS: backgroundImage: 'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)', backgroundSize: '60px 60px', backgroundPosition: '30px 20px'. --grid-line = #181818 (dark) / ~#EDEDED (light, est.).
9. **Implementation params:** `{"pitchPx": 60, "linePx": 1, "darkLine": "#181818", "darkBg": "#111111", "lightBg": "#F9F9F9", "lightLine": "#EDEDED"}`
   Basis: mixed

### FX-SWEEP-REVEAL — Sweep reveal: a moving ring, band or edge swaps a surface to its hidden layer
*common · 7 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Sweep reveal: a moving ring, band or edge swaps a surface to its hidden layer
2. **Reference videos:** 003, 023, 035, 037, 041, 042, 043
3. **Timestamps:** 003 @ 17.73-18.5 ([FX-REVEAL-BAND] Hidden structure visible only inside a sweeping band; 0.77 s, ease-in-out); 035 @ 0.27-0.73 ([FX-SCAN-RING-CUTAWAY] Scan ring turns a solid into a cutaway; 0.47 s, linear sweep (est.)); 037 @ 16.20-16.87 ([FX-SCAN-RING-CUTAWAY] Scan-band cutaway reveal (existing ID; flat-surface variant); 0.17 s, near-linear band travel (est.); brace fade linear); 042 @ 44.6-48.0 ([FX-THERMAL-VIEW-WIPE] Vertical wipe into thermal view; 0.2 s, est. linear); 023 @ 16.20–19.20 (logged as FX-REVEAL-BAND in shot(s) 7 (shot window, no separate spec))
4. **Description:** A bright ring, soft band or hard edge travels across an object. Two registered renders sit under it; the travelling edge decides which one shows. Persistent: everything the edge has passed stays revealed (cutaway, x-rayed trackpad, thermal view). Windowed: the hidden structure shows only inside the band ('there but invisible' wire lattice). *When:* Showing the hidden structure of a surface: what's inside (persistent cutaway), something invisible that is always there (windowed band), or a switch of render mode (normal <-> thermal hard wipe). For a whole-object fade to translucent, use FX-XRAY-CUTAWAY; for opening the object into a new held set, TRN-SECTION-CUT-REVEAL.
5. **Animation sequence:** f0: edge appears at one end of the object → f2-12: edge travels (linear); behind it the hidden layer shows → end: edge exits; reveal persists (cutaway) or surface returns to plain (windowed) → optional: irrelevant internals fade (3–4 f)
6. **Duration / easing:** 0.17–0.77 (5 f30 flat band; 14 f30 ring; 6 f30 thermal wipe; 23 f30 windowed band) s · linear (ring, flat band, thermal); ease-in-out (windowed band, 003)
7. **Visual requirements:** Two perfectly registered renders of the same object (exterior + cutaway/translucent/thermal), or a structure layer with a gradient mask.
8. **Reproduction:** Remotion: stack hidden layer under the surface layer; surface clipPath inset() whose edge = interpolate(f,[0,N],[0,100])%; draw the edge: ring = SVG ellipse 1–2 px #FFFFFF at the clip edge; band = additive white div 40–60 px tall with blur 20 px riding the edge; thermal = hard edge, no glow. Windowed: structure layer with mask-image linear-gradient(90deg, transparent, #000 40%, #000 60%, transparent) of width ~0.35 W, position interpolated across.
9. **Implementation params:** `{"edge": "ring | band | hard", "direction": "left-to-right | bottom-to-top", "frames": 14, "persistent": true, "bandWidth": "0.35W", "glowPx": 20}`
   Basis: mixed · Aliases: FX-SCAN-RING-CUTAWAY, FX-REVEAL-BAND, FX-THERMAL-VIEW-WIPE

### FX-MAGNIFIER-LOUPE — Circular window: a loupe or porthole opens on an object to show magnified or interior detail
*common · 6 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Circular window: a loupe or porthole opens on an object to show magnified or interior detail
2. **Reference videos:** 001, 030, 031, 035, 041, 044
3. **Timestamps:** 001 @ 19.73-19.87 (Magnifier loupe grows from a point to show magnified detail; 0.13 s, ease-out); 035 @ 15.60-16.27 ([FX-PORTHOLE-DIVE] Porthole window then dive through; 0.13 s, ease-in); 030 @ 6.30–10.10 (logged as FX-MAGNIFIER-LOUPE in shot(s) 2 (shot window, no separate spec)); 031 @ 7.07–9.03 (logged as FX-MAGNIFIER-LOUPE in shot(s) 4 (shot window, no separate spec)); 041 @ 6.90–9.20 (logged as FX-MAGNIFIER-LOUPE in shot(s) 4 (shot window, no separate spec))
4. **Description:** A circular lens with a light rim grows from a point and shows the detail underneath at higher magnification (transistors on a die, text on a card). The porthole variant is a round window cut into an object's skin showing the interior material, labelled by a leader, which the camera can then dive through in 4 frames. *When:* Detail at a scale the shot cannot show (loupe), or the material inside an object (porthole). Use the porthole dive when the next scene is inside that material; for other portals use TRN-ZOOM-THROUGH-PORTAL.
5. **Animation sequence:** f0: small circle at the point → f2: half size → f4: full size (~260 px), stays while the camera keeps pushing → porthole dive: f0 leader draws, f2-4 porthole grows past the frame (ease-in exp), f6 interior full-bleed
6. **Duration / easing:** open 0.13 (4 f30); porthole dive 0.13 (4 f30) s · open ease-out cubic; dive ease-in exponential
7. **Visual requirements:** High-res detail/interior texture. Rim ~3 px #D9D9D9 (est.). Diameter ~260 px (est.).
8. **Reproduction:** Remotion: div borderRadius 50%, overflow hidden, rim 3 px #D9D9D9, holding the detail image at 3x counter-positioned so the target stays centred; diameter = interpolate(f,[0,4],[0,260],{easing:Easing.out(Easing.cubic)}). Dive: scale around the porthole centre interpolate(f,[0,4],[1,12],{easing:Easing.in(Easing.exp)}), swap to the interior scene when it covers the frame.
9. **Implementation params:** `{"diameterPx": 260, "magnification": 3, "rimPx": 3, "rimColor": "#D9D9D9", "openFrames": 4, "dive": false}`
   Basis: measured · Aliases: FX-PORTHOLE-DIVE

### FX-ALARM-TINT — State tint: an object washes in a semantic colour (red overload, gold charge)
*common · 6 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** State tint: an object washes in a semantic colour (red overload, gold charge)
2. **Reference videos:** 016, 023, 026, 041, 042, 043
3. **Timestamps:** 016 @ 9.8-11.8, 39.6-40.5 (Overload red tint / glow over the whole object; 0.4 s, est.); 023 @ 11.40–11.90 ([FX-CHARGE-TINT] Conductor tints gold to show it carries charge; 0.5 s, est.); 026 @ 110.17–118.07 (logged as FX-ALARM-TINT in shot(s) 19 (shot window, no separate spec)); 041 @ 78.47–82.93 (logged as FX-ALARM-TINT in shot(s) 17 (shot window, no separate spec)); 041 @ 45.97–50.07 (logged as FX-CHARGE-TINT in shot(s) 11 (shot window, no separate spec))
4. **Description:** An object (or the whole desk) is tinted, or gets a coloured bloom behind it, to show the state it is in: red when overloaded/failing, before the UI shows it; the warm legend gold of an effect when it carries the charge that triggers that effect, linking cause and effect by colour. *When:* An object's state should read before any label: overload/failure (red), carrying energy/charge (the effect's legend colour). For heat specifically use FX-HEAT-SEAM-GLOW; for damage FX-MOLTEN-CRACK-SHATTER.
5. **Animation sequence:** f0: normal → f0-6 (charge) / f0-12 (alarm): tint opacity ramps → hold while the state applies → release
6. **Duration / easing:** 0.2–0.5 (6–15 f30) s · est. ease-out
7. **Visual requirements:** Object render with a tintable layer (alpha mask) or a radial glow behind it.
8. **Reproduction:** Remotion: overlay masked to the object, mixBlendMode multiply (alarm, #B01818, opacity 0 -> 0.7) or color (charge, #E8B040, 0 -> 0.8) over 6–12 f; or a radial red glow ~1.2x object size behind it.
9. **Implementation params:** `{"color": "#B01818", "blend": "multiply | color", "opacityTo": 0.7, "frames": 12, "mode": "overlay | bloom-behind"}`
   Basis: estimated · Aliases: FX-CHARGE-TINT

### FX-RIPPLE-SPREAD — Ripple spread: a state spreads across a field of tiles/keys as a wave of light
*common · 5 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Ripple spread: a state spreads across a field of tiles/keys as a wave of light
2. **Reference videos:** 006, 011, 012, 016, 030
3. **Timestamps:** 006 @ 1.67-2.0, 41.0-42.0, 54.3-55.0, 73.5 (Beam + radial ripple / colour wash spreads across a grid; 0.3 s, ease-out); 011 @ 18.45-21.90 (Radial colour spread across a grid (reused from video_006), here as fail/pass status: ragged red flood then clean green wave; 0.85 s, near-linear radius growth…); 030 @ 0.17-0.7, 36.8-37.3 ([FX-KEYBOARD-LIGHT-WAVE] Light wave across an on-screen keyboard; 0.55 s, linear travel); 012 @ 25.50–27.10 (logged as FX-RIPPLE-SPREAD in shot(s) 8 (shot window, no separate spec)); 016 @ 15.80–21.20 (logged as FX-RIPPLE-SPREAD in shot(s) 5 (shot window, no separate spec))
4. **Description:** A state passes over a field of many items as light: a beam hits the floor and a ring expands lighting tiles; a colour band travels across a grid; a ragged red flood (fail) or a clean elliptical green wave (pass) grows from a hero tile; a soft blue band sweeps diagonally across a keyboard as it wakes. *When:* All items of a field receive a state in order from a source: activation, failure spreading, a pass confirmed, a keyboard waking. Ragged + noise for failure, clean front for success. For an instant all-at-once flash, use FX-ALL-FLASH-DECAY; for a path a finger draws, FX-SWIPE-TRAIL-GLOW.
5. **Animation sequence:** f0: source (beam contact / hero tile / left edge) → f1-9: wavefront radius or band head grows (ease-out ring; near-linear flood; linear band) → tiles inside the front take the tint → decay: tint fades back to neutral over ~1 s (status variant)
6. **Duration / easing:** 0.3–0.85 (9 f30 ring; 16 f30 band; 26 f30 flood) + ~1 s decay s · ease-out (ring, 006); near-linear radius (011); linear band travel (030)
7. **Visual requirements:** Field drawn as separate tiles/keys so each can take a tint; additive glow.
8. **Reproduction:** Remotion: per tile d = distance to origin (elliptical: dx/W + dy/H); on = d + noise(id)*0.3 < progress (ragged) or d < progress (clean); tint via mixBlendMode multiply #C44A5A (fail) / #4F9A63 (pass) at ~60%, or emissive magenta/gold; extra ring = ellipse stroke scale up + fade. Band: glow = max(0, 1 - |x + y*k - head| / width), head = interpolate(f,[0,16],[-w, W+w]).
9. **Implementation params:** `{"origin": "tile", "shape": "radial | elliptical | band", "frames": 9, "ragged": false, "color": "#4F9A63", "decayFrames": 30}`
   Basis: measured · Aliases: FX-KEYBOARD-LIGHT-WAVE

### FX-PARTICLE-FIELD — Particle field: seeded ambient or burst particles (snow, rising bubbles, confetti)
*common · 5 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Particle field: seeded ambient or burst particles (snow, rising bubbles, confetti)
2. **Reference videos:** 004, 005, 013, 023, 033
3. **Timestamps:** 004 @ 46.00-46.60 ([FX-CONFETTI-BURST] Confetti burst closer (existing ID, video_005); 0.6 s, ease-out spread (est.) (F6 skit, overlay layer only)); 005 @ 72.87-75.23 ([FX-CONFETTI-BURST] Confetti burst on the CTA keyword; 2.4 s, ballistic (fast out, gravity) (F6 skit, overlay layer only)); 023 @ 12.50–16.20 ([FX-AMBIENT-SNOW] Ambient snow particles set the context; 3.7 s, linear drift); 033 @ 49.00-51.40 ([FX-BUBBLE-RELEASE-RISE] Bubbles bud from many tips and float up; 2.4 s, linear rise); 013 @ 54.43–56.47 (logged as FX-CONFETTI-BURST in shot(s) 20 (shot window, no separate spec; F6 skit, overlay layer only))
4. **Description:** One seeded particle layer with presets. Snow: soft out-of-focus flakes drift across the background to set context without text (winter). Bubbles: tiny bubbles bud at many tips, detach in a loose stagger and rise with sideways drift (what escaped from an object). Confetti: multicolour paper bursts upward from a point and tumbles down (celebration). *When:* Context told without words (snow = winter, gloves on), the history of what left an object (bubbles = air escaping), a celebration on a payoff/CTA keyword (confetti; source reels are F6 skits, use sparingly).
5. **Animation sequence:** snow: continuous linear drift for the whole shot → bubbles: buds scale 0 -> 1 in 3 f with random delay 0–20 f, then rise 6–10 px/f with sine drift → confetti: f0 cluster, ~5 f burst upward/outward, then gravity tumble over 2+ s
6. **Duration / easing:** 0.6–3.7 (shot length) s · snow/bubbles linear; confetti ballistic (fast out, gravity)
7. **Visual requirements:** Particle sprites: snow white low opacity; bubble ~12–20 px with rim highlight in the established air colour (#4060B0-ish); confetti flat quads 20–40 px in 6–8 brights.
8. **Reproduction:** Remotion: N particles from random(seed+i). Snow: y = (y0 + frame*v) % H, x += sin(frame*0.05 + i)*8, blur 2–6 px by depth, layers behind and in front of the hero. Bubbles: per tip delay, scale spring, translateY -= 6–10 px/f. Confetti: y = y0 + vy*t + 0.5*g*t^2, vx decays exponentially, rotateX/Y over time.
9. **Implementation params:** `{"preset": "snow | bubbles | confetti", "count": 60, "seed": 1, "origin": "area | tips | point", "gravity": 0, "blurByDepthPx": [2, 6]}`
   Basis: mixed · Aliases: FX-CONFETTI-BURST, FX-AMBIENT-SNOW, FX-BUBBLE-RELEASE-RISE

### FX-SCAN-LINE — Raster scan line sweeping a matrix
*common · 5 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Raster scan line sweeping a matrix
2. **Reference videos:** 003, 004, 006, 039, 043
3. **Timestamps:** 003 @ 28.0-30.1, 45-47.5 (Raster scan line sweeping a matrix; 1.0 s, linear); 004 @ 33.68–35.72 (logged as FX-SCAN-LINE in shot(s) 12 (shot window, no separate spec; F6 skit, overlay layer only)); 006 @ 45.10–49.40, 112.10–114.40 (logged as FX-SCAN-LINE in shot(s) 12, 26 (shot window, no separate spec)); 039 @ 24.30–25.40 (logged as FX-SCAN-LINE in shot(s) 9 (shot window, no separate spec)); 043 @ 111.20–113.50 (logged as FX-SCAN-LINE in shot(s) 31 (shot window, no separate spec))
4. **Description:** A thin bright horizontal line moves down a dense matrix of values at constant speed and repeats, visualising repeated polling or scanning. *When:* Repeated polling, scanning or refresh of a grid ('it checks every cell 120 times a second'). Also the pre-roll of FX-OBSERVE-RETICLE. For revealing hidden structure, FX-SWEEP-REVEAL.
5. **Animation sequence:** line enters at the top of the matrix → linear descent → wraps and repeats
6. **Duration / easing:** ~1.0 per pass (est. period); 0.4 as a single pre-roll pass s · linear
7. **Visual requirements:** 1–2 px white line with soft glow.
8. **Reproduction:** Remotion: absolutely positioned div height 2 px, background #FFF, boxShadow 0 0 12px rgba(255,255,255,0.8); translateY = ((frame % N) / N) * matrixHeight, N = 30.
9. **Implementation params:** `{"periodFrames": 30, "linePx": 2, "glowPx": 12, "color": "#FFFFFF", "repeat": true}`
   Basis: mixed

### FX-NERVE-PULSE-GLOW — Signal pulse: a glowing spark (or comet stream) travels along a nerve, wire or cable
*common · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Signal pulse: a glowing spark (or comet stream) travels along a nerve, wire or cable
2. **Reference videos:** 032, 034, 042
3. **Timestamps:** 032 @ 0.0-4.2, 12.3-21.0, 41.5-61.65 ([FX-NERVE-SIGNAL-PULSE] Nerve command as streaming light pulses; 0.47 s, roughly constant speed per pulse (est.)); 034 @ 1.07-1.3, 20-21, 27-28, 39.63-40.3, 52.63-53.2 (Signal spark travels along nerve/wire/cable; 0.6 s, linear); 042 @ 61.33–67.23 (logged as FX-NERVE-PULSE-GLOW in shot(s) 12 (shot window, no separate spec))
4. **Description:** An invisible electrical signal drawn as a small bright spark with bloom (lime/white or blue-white) that runs at constant speed along a conductor inside a photoreal or x-rayed set; a stream variant repeats comet pulses and the target (a muscle) glows while receiving them. Always paired with a small disclosure note. *When:* Electrical or neural signals, commands along a wire or tether. Add a disclosure ('Pulse shown in green, invisible to the eye'). For a property or data moving between two objects, use FX-PARTICLE-STREAM.
5. **Animation sequence:** f0: spark appears at one end with bloom → f0-15/21: travels at constant speed → arrival: fades; target emissive ramps (stream variant) → stream: new pulse every ~8 f
6. **Duration / easing:** 0.47–0.7 per pulse (14–21 f30) s · linear (constant speed)
7. **Visual requirements:** Clear conductor path (spline); additive bloom; accent colour reserved for the invisible (lime #D8F898 in 034; blue-white/cyan in 032).
8. **Reproduction:** Remotion: point = path.getPointAtLength(interpolate(frame,[a,b],[0,len])); radial-gradient dot 20–30 px with white-hot centre, screen blend, 2–3 trailing ghost dots at decreasing opacity. Stream: spawn every 8 f, each travels 14 f per segment; target muscle filter brightness ramps when pulses arrive.
9. **Implementation params:** `{"path": "spline", "color": "#D8F898", "corePx": 24, "travelFrames": 18, "mode": "single | stream", "spawnEveryFrames": 8, "ghosts": 3, "disclosure": true}`
   Basis: mixed · Aliases: FX-NERVE-SIGNAL-PULSE

### FX-CONTACT-BLOOM — Point light bloom: a warm burst at a contact or ignition point, optionally masking a swap
*common · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Point light bloom: a warm burst at a contact or ignition point, optionally masking a swap
2. **Reference videos:** 022, 035, 042
3. **Timestamps:** 022 @ 1.33-1.50 (Gold bloom on physical contact; 0.17 s, instant attack, exponential decay); 035 @ 77.43-78.0 ([FX-FLASH-ERASE] Flare erases a landmark from a photo; 0.5 s, 3 f ramp, slow decay); 042 @ 0.00–3.63 (logged as FX-CONTACT-BLOOM in shot(s) 1 (shot window, no separate spec))
4. **Description:** A warm gold bloom with dust sparks blows out from a point for one frame, then decays over ~5 frames while the camera keeps moving. The flare variant ramps up over 3 f on a labelled target and, as it decays, the target is gone (plates swapped under the peak). *When:* A physical contact or connection lands (plug seats in port, finger touches); something vanishes on a spoken word ('gone'). For a full-frame wash on a cut, TRN-FLASH-WASH; for a whole field flashing, FX-ALL-FLASH-DECAY.
5. **Animation sequence:** f0: contact; bloom at full (frame luma spikes) → f1-5: exponential decay, sparks drift → f6: clean → flare variant: f0 spark, f3 full flare, plate swap at peak, f8-15 decay
6. **Duration / easing:** 0.17 (5 f30 decay); flare 0.5 (3 f ramp + ~12 f decay) s · instant attack, exponential decay; flare 3 f ramp, slow decay
7. **Visual requirements:** Additive radial glow sprite + dust particles, warm gold ~#F8C868; flare: two plates (with/without the target).
8. **Reproduction:** Remotion: radial-gradient(circle, rgba(248,200,104,1) 0%, rgba(248,200,104,0) 60%) div ~500 px, mixBlendMode screen, opacity = Math.exp(-(frame-hit)/2); 10–20 spark dots drifting outward. Flare: opacity ramp 0->1 over 3 f, swap plates at the peak frame, add 8–12 thin rays.
9. **Implementation params:** `{"point": [0, 0], "color": "#F8C868", "sizePx": 500, "decayTau": 2, "rampFrames": 0, "swapUnderPeak": false}`
   Basis: mixed · Aliases: FX-FLASH-ERASE

### FX-MOLTEN-CRACK-SHATTER — Molten crack shatter: glowing cracks race from a source, the shell breaks, a molten core shows
*common · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Molten crack shatter: glowing cracks race from a source, the shell breaks, a molten core shows
2. **Reference videos:** 018, 022, 042
3. **Timestamps:** 018 @ 16.30-16.87 ([FX-HEAT-CRACK-BURST] Emissive crack network spreads, then the shell bursts to reveal a molten core; 0.57 s, spread ease-out (est.), burst ease-out (est.)); 022 @ 2.30-3.53 (Molten crack propagation then shell shatter; 1.23 s, fast linear crack spread, break then long ease-out drift); 042 @ 0.00–3.63 (logged as FX-HEAT-CRACK-BURST in shot(s) 1 (shot window, no separate spec)); 042 @ 0.00–3.63 (logged as FX-MOLTEN-CRACK-SHATTER in shot(s) 1 (shot window, no separate spec))
4. **Description:** Damage drawn as heat. The scene grades orange; glowing Voronoi cracks spread from a source point across the whole surface in 4–6 frames; the cells between cracks break into thick shards that blow outward/upward (burst) or drift toward camera in slow motion (tableau), revealing a pulsing red-orange core and sparks. *When:* Destruction, overheating or a dramatised myth (the charging myth, battery damage). Burst variant as a beat on the verb; tableau variant to hold the wreckage under a sentence. Pairs with TRN-MYTH-UNDO-RESTORE for the rebuttal.
5. **Animation sequence:** f0: orange wash / grade + glowing cell cluster at the source → f1-6: crack network spreads across the surface → f5-11: shards separate and lift → burst: shards blow outward + up (spring); tableau: slow ease-out drift f11-35, core pulses
6. **Duration / easing:** 0.57 (17 f30 burst) – 1.23 (37 f30 tableau) s · crack spread linear (022) or ease-out (018); shards ease-out / spring({damping:20})
7. **Visual requirements:** Pre-fractured shell (Voronoi mesh or shard sprites); emissive crack texture revealed by a growing radial mask; glowing core layer underneath.
8. **Reproduction:** Remotion: crack layer = Voronoi SVG masked by a circle from the source, radius = interpolate(f,[0,5],[0,1.2*diag]); glow = blurred copy, crack ~#FFB060-#FFD9A0. Shards: per piece translate along outward normal * spring({damping:20}) + rotateZ; core layer (~#E0401A-#E85A20) opacity 0 -> 1 with sin pulse. three.js for a real lid.
9. **Implementation params:** `{"source": [0, 0], "crackFrames": 5, "mode": "burst | tableau", "crackColor": "#FFB060", "coreColor": "#E0401A", "gradeColor": "#FF8A30"}`
   Basis: mixed · Aliases: FX-HEAT-CRACK-BURST

### FX-OBSERVE-RETICLE — Observation reticle: viewfinder brackets lock onto a target, then a verdict
*common · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Observation reticle: viewfinder brackets lock onto a target, then a verdict
2. **Reference videos:** 006, 037, 043
3. **Timestamps:** 006 @ 3.7, 34, 47.7, 55.4, 112.25, 125, 128 (Observation reticle: scan line + viewfinder brackets lock-on; 0.4 s, ease-out); 037 @ 22.60–26.63 (logged as FX-OBSERVE-RETICLE in shot(s) 6 (shot window, no separate spec)); 043 @ 81.50–83.53 (logged as FX-OBSERVE-RETICLE in shot(s) 22 (shot window, no separate spec))
4. **Description:** 'Looking' drawn as a camera viewfinder: four corner brackets appear wide and shrink onto a target, sometimes preceded by a white horizontal scan line sweeping the field (FX-SCAN-LINE), followed by a verdict (green check, red X, or the state collapsing). *When:* Something is observed, measured, detected or checked (measurement in quantum, a sensor detects, QA checks a frame). Always end on a verdict.
5. **Animation sequence:** optional: scan line sweeps the grid (~12 f) → f0: brackets appear wide → f0-3: shrink onto the target bbox (spring) → f4+: verdict icon pops
6. **Duration / easing:** 0.4 total; lock-on 0.1 (3 f30 = 6 f60) s · spring({damping:20, stiffness:200}) (ease-out)
7. **Visual requirements:** Four L-shaped white strokes ~3 px; thin white scan line with glow.
8. **Reproduction:** Remotion: SVG with 4 corner paths (arm ~24 px) whose rect interpolates from the target bbox inflated 1.6x to the bbox with spring({frame, fps, config:{damping:20, stiffness:200}}); verdict icon scale spring from 0.
9. **Implementation params:** `{"inflate": 1.6, "strokePx": 3, "armPx": 24, "color": "#FFFFFF", "spring": {"damping": 20, "stiffness": 200}, "scanPreroll": false}`
   Basis: measured

### FX-HEAT-SEAM-GLOW — Heat as glowing seam lines
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Heat as glowing seam lines
2. **Reference videos:** 033, 041, 043
3. **Timestamps:** 033 @ 14.20-14.67 (Heat as glowing seam lines; 0.47 s, ease-out (est.)); 041 @ 63.90–66.47 (logged as FX-HEAT-SEAM-GLOW in shot(s) 14 (shot window, no separate spec)); 043 @ 20.90–26.50 (logged as FX-HEAT-SEAM-GLOW in shot(s) 7 (shot window, no separate spec))
4. **Description:** Heat is drawn as thin orange emissive lines along a machine's seams and rims, ramping up over ~0.5 s, with a 'Heat shown in colour' disclosure. No full-frame wash. *When:* Heat is present but not destructive (a press heating, a laptop warming). For failure use FX-ALARM-TINT; for damage FX-MOLTEN-CRACK-SHATTER.
5. **Animation sequence:** f0: plain steel → f4-14: orange rim lines brighten → hold while the temperature label lands
6. **Duration / easing:** 0.47 (14 f30) s · ease-out (est.)
7. **Visual requirements:** Seam paths on the object; warm emissive colour.
8. **Reproduction:** Remotion: SVG paths along the seams, stroke #E8925A 3–4 px, plus a 6 px blur glow copy; opacity interpolate(f,[0,14],[0,1],{easing:Easing.out(Easing.quad)}). Add the disclosure note.
9. **Implementation params:** `{"color": "#E8925A", "strokePx": 3.5, "glowPx": 6, "frames": 14, "disclosure": "Heat shown in colour"}`
   Basis: measured

### FX-FROST-CRACK-THAW — Freeze: frost (or an ice block) locks an object; a crack web thaws it
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Freeze: frost (or an ice block) locks an object; a crack web thaws it
2. **Reference videos:** 025, 038
3. **Timestamps:** 025 @ 118.0–118.7 ([FX-ICE-FREEZE-ENCASE] Frost then ice block grows up around an object; 0.27 s, ease-out); 038 @ 10.13-10.2, 30.6-31.8 (Frost freeze and crack-thaw resume; 0.25 s, freeze = step; thaw colour = ease-out)
4. **Description:** Frozen state drawn as frost. Freeze: the screen washes pale and desaturated with frost crystals at the edges in 1 frame, or frost crawls over an object and a clear blue ice block grows from the floor and encases it. Thaw: a white crack web spreads across the frost, the frost falls away and saturation returns, often with a mono 'RESUMED' tag. *When:* Something is frozen, paused or locked (a frozen app, savings locked away); thaw on resume. Ice-block variant when the locked thing must then move as a unit.
5. **Animation sequence:** freeze f0: pale desaturated wash + frost edges (1 frame) → ice variant f0-7: frost overlay, then ice block bottom-up with a ragged edge → thaw f0-16: crack web grows → thaw f17-23: frost drops away, saturation returns, tag appears
6. **Duration / easing:** freeze 0.03 (1 f) or 0.27 (8 f ice); thaw 0.8 (16 f cracks + 6 f clear) s · freeze step; ice ease-out; thaw colour ease-out
7. **Visual requirements:** Frost texture PNG with transparent centre (~#E8ECEF), crack-line SVG, greyscale filter on the screen layer; ice block render with alpha.
8. **Reproduction:** Remotion: screen filter saturate(1 -> 0.2) brightness(1 -> 1.3) stepped on the freeze frame; frost overlay opacity 1. Thaw: crack SVG strokeDashoffset 1 -> 0 over 16 f, then frost translateY +40 px + opacity -> 0 over 6 f, saturate back with Easing.out. Ice: clip-path inset(calc(100% - h) 0 0 0) with ragged mask, h 0 -> 100% over 8 f ease-out.
9. **Implementation params:** `{"freezeFrames": 1, "crackFrames": 16, "thawFrames": 6, "frostColor": "#E8ECEF", "mode": "frost-wash | ice-encase", "tag": "RESUMED"}`
   Basis: measured · Aliases: FX-ICE-FREEZE-ENCASE

### FX-DISINTEGRATE-REFORM — Disintegrate along a moving front: an object turns to particles (optionally settling into a new object)
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Disintegrate along a moving front: an object turns to particles (optionally settling into a new object)
2. **Reference videos:** 025, 031
3. **Timestamps:** 025 @ 0.87–1.93 (Hero logo cracks, crumbles to dust, dust re-forms as the next object; 1.0 s, crumble ease-in, settle ease-out); 031 @ 0.53-1.47 ([FX-EMBER-EDGE-DISSOLVE] Ember-edge dissolve to particles; 0.93 s, near-linear edge travel (est.))
4. **Description:** An object breaks down into particles along a moving front. Crumble: hairline craquelure, side dust jets, then a top-down crumble into gold particles that fall and settle into a new object (coin pile) which then colours in. Ember edge: a glowing copper edge sweeps across, behind it the object becomes fine blue-white particles that drift opposite the sweep and hang as a cloud. *When:* An object is destroyed or erased (ember edge) or converts into its value (brand logo -> coins). For a swirl that reassembles into a different object as a scene change, TRN-PARTICLE-REFORM.
5. **Animation sequence:** crumble f0: hairline cracks → f1-8: dust jets → f12-23: top-down crumble, particles fall → f23-25: settle into the new shape → f25-31: new object colours in → ember f0: thin orange glow at one edge; f4-24: edge advances, spray grows behind; f28: last sliver burns out, cloud only
6. **Duration / easing:** 0.93–1.0 (28–31 f30) s · crumble ease-in, settle ease-out; ember edge near-linear
7. **Visual requirements:** Object render with alpha; particle system seeded from object pixels; target render for the settle.
8. **Reproduction:** Remotion: mask the object with a moving gradient (top-down or left-right); spawn particles from pixels crossed by the front (sample the image), velocity = gravity (crumble) or -x + noise (ember), lifetime fade; ember: additive orange (~#E89A70) glow strip on the mask edge, blur 6–10 px; particles ~#C8D8F0. Settle: lerp particles to target alpha samples, then crossfade to the target render and fade its hue in.
9. **Implementation params:** `{"front": "top-down | edge-sweep", "frames": 30, "particleColor": "#C8D8F0", "edgeColor": "#E89A70", "reformTarget": null}`
   Basis: mixed · Aliases: FX-EMBER-EDGE-DISSOLVE

### FX-GHOST-ECHO — Ghost echo: a translucent duplicate of the subject in an earlier pose
*signature · 2 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Ghost echo: a translucent duplicate of the subject in an earlier pose
2. **Reference videos:** 032, 037
3. **Timestamps:** 032 @ 56.5-61.65 (Translucent ghost of the earlier action; 0.2 s, linear fade (est.)); 037 @ 48.30–53.50 (logged as FX-GHOST-ECHO in shot(s) 12 (shot window, no separate spec))
4. **Description:** A ~20% opacity duplicate of the subject in its earlier pose fades in beside the present state, showing an action that is still running (in the brain, in the system) after it physically stopped. Held to the end. *When:* An action that continues invisibly after it stopped; before/after in one frame. For a stimulus that is perceived but not there, FX-PHANTOM-HOLOGRAM.
5. **Animation sequence:** f0: ghost starts to appear on the cue word → f6: ghost settled at ~20% → held
6. **Duration / easing:** 0.2 (6 f30) fade s · linear (est.)
7. **Visual requirements:** Second render pass of the subject in the old pose, desaturated.
8. **Reproduction:** Remotion: ghost <AbsoluteFill style={{opacity: interpolate(f,[s,s+6],[0,0.2]), mixBlendMode:'screen', filter:'saturate(0)'}}>.
9. **Implementation params:** `{"opacity": 0.2, "frames": 6, "blend": "screen", "desaturate": true}`
   Basis: mixed

### FX-ALL-FLASH-DECAY — All-items flash: every item in a set flashes white in one frame and decays back
*signature · 2 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** All-items flash: every item in a set flashes white in one frame and decays back
2. **Reference videos:** 006, 043
3. **Timestamps:** 006 @ 8.633-8.9 (Every item flashes white then decays; 0.27 s, instant on, ease-out decay); 043 @ 54.00–59.80 (logged as FX-ALL-FLASH-DECAY in shot(s) 16 (shot window, no separate spec))
4. **Description:** On a quantifier ('every answer') all items of a large set (1000 tiles) go white in a single frame and fade back to grey over ~8 frames. *When:* A quantifier landing on a whole set: 'every', 'all of them'. For a spreading state, FX-RIPPLE-SPREAD; for a full-frame wash on a cut, TRN-FLASH-WASH.
5. **Animation sequence:** f0: all items white → f1-8: decay back to grey (ease-out)
6. **Duration / easing:** 0.27 (8 f30 = 16 f60) s · instant on, ease-out quad decay
7. **Visual requirements:** Items drawn individually (instanced).
8. **Reproduction:** Remotion: per item brightness/colour mix = 1 - Easing.out(Easing.quad)(clamp((frame-cue)/8)).
9. **Implementation params:** `{"frames": 8, "easing": "outQuad", "flashColor": "#FFFFFF"}`
   Basis: measured

### FX-SOLE-SURVIVOR-GLOW — Sole survivor: everything powers down except one glowing part
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Sole survivor: everything powers down except one glowing part
2. **Reference videos:** 040
3. **Timestamps:** 040 @ 1.20-1.30, 6.20-6.27, 14.5-15.6, 30.1-31.4 (Everything powers down except one gold part; 1.0 s, linear fades (est.))
4. **Description:** Screens and parts desaturate, then fade to near black region by region; one component stays lit in gold with a soft bloom and slow pulse, sometimes a gold dot glowing through black glass. Motif for 'off but not off'. *When:* 'Everything is off except X': standby radios, background processes, the one part that keeps working. For a normal focus on one part, FX-FOCUS-DIM.
5. **Animation sequence:** f0: lit scene → f1-4: secondary props desaturate → f4-30: regions fade to dark with a stagger → throughout: survivor stays gold (#E8B84A) with bloom and slow pulse
6. **Duration / easing:** ~1.0 (30 f30) s · linear fades (est.); survivor sin pulse
7. **Visual requirements:** Layered render with each part on its own layer; gold emissive version of the survivor.
8. **Reproduction:** Remotion: per layer filter saturate(s) brightness(b): s = interpolate(f,[0,4],[1,0]), b = interpolate(f,[4+d_i, 14+d_i],[1,0.05]) with per-layer delay d_i (0–16 f); survivor drop-shadow(0 0 24px #E8B84A) with opacity 0.7 + 0.3*sin(frame/8).
9. **Implementation params:** `{"survivorColor": "#E8B84A", "fadeStaggerFrames": 16, "pulsePeriodFrames": 50, "ground": "#111111"}`
   Basis: mixed

### FX-SHATTER-ISOLATE — Shatter isolate: everything around the hero breaks into shards and falls away
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Shatter isolate: everything around the hero breaks into shards and falls away
2. **Reference videos:** 012
3. **Timestamps:** 012 @ 27.23-27.8 (Surroundings shatter away to isolate the hero; 0.47 s, ease-in (gravity))
4. **Description:** On 'broke', hairline fracture rectangles flash over the chassis, then everything except the hero part breaks into angular shards that rotate and fall outward with blur and fade, leaving the hero alone on black. *When:* 'It broke' where one part remains the subject. If the whole frame should break through to a new scene, use TRN-GLASS-SHATTER.
5. **Animation sequence:** f0-3: fracture guides flash → f4: shards separate → f4-17: shards rotate and fall outward (gravity), blur, fade → f17: black around the hero
6. **Duration / easing:** 0.47–0.57 (14–17 f30) s · ease-in (gravity)
7. **Visual requirements:** Background layer split into Voronoi/rect shards; hero on its own layer.
8. **Reproduction:** Remotion: pre-cut shard polygons (clip-path); per shard seeded rotation and outward + downward velocity with y += 0.5*g*t^2, opacity -> 0, blur 0 -> 6 px.
9. **Implementation params:** `{"guideFrames": 3, "fallFrames": 13, "shards": 40, "gravity": 1.2}`
   Basis: measured

### FX-KEYWORD-RECOLOR — Keyword recolour: every instance of the spoken keyword switches to the accent
*signature · 1 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Keyword recolour: every instance of the spoken keyword switches to the accent
2. **Reference videos:** 015
3. **Timestamps:** 015 @ 4.13-4.27 (Every instance of a keyword recolours on cue; 0.13 s, near-instant (2-4 frames))
4. **Description:** On the spoken cue word every occurrence of the keyword in a busy field (and a linked counter) switches from white to gold within 2–4 frames, turning noise into one signal. *When:* A busy field of text (comment wall, log) in which the spoken keyword appears many times. For one item among identical items, FX-STRAND-LIGHT-TRACE.
5. **Animation sequence:** f0: all white → f1: counter gold → f2-5: every keyword instance gold (optional per-column delay)
6. **Duration / easing:** 0.13 (4 f30) s · near-instant
7. **Visual requirements:** Keyword rendered as its own span in every row.
8. **Reproduction:** Remotion: color = interpolateColors(frame,[cue+d, cue+d+3],['#FFFFFF','#DAB14D']) on keyword spans, d = column*1 f.
9. **Implementation params:** `{"color": "#DAB14D", "frames": 3, "columnDelayFrames": 1}`
   Basis: measured

### FX-SWIPE-TRAIL-GLOW — Swipe trail: keys latch gold as a finger passes, then a glowing trail draws the path
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Swipe trail: keys latch gold as a finger passes, then a glowing trail draws the path
2. **Reference videos:** 014
3. **Timestamps:** 014 @ 1.53-2.70 (Swipe trail with latching gold keys; 1.2 s, per-key switch ~2 frames; trail ramp 4 frames ease-out)
4. **Description:** A fingertip or invisible cursor slides over a keyboard; each key it passes switches from dark grey to warm gold and stays lit; then a glowing line (white-hot core, gold bloom, sparkle streaks) appears along the path. *When:* Showing a gesture path across a keyboard or grid (swipe typing, a drawn route).
5. **Animation sequence:** f0: first key under the finger turns gold (~2 f switch) → f0-22: further keys latch as the finger moves → f23: trail glow appears → f27: trail at full brightness
6. **Duration / easing:** 1.2 (36 f30) s · per-key switch ~2 f; trail ramp 4 f ease-out
7. **Visual requirements:** Keyboard drawn per key; path as a polyline through key centres.
8. **Reproduction:** Remotion: key fill interpolateColors when path progress passes the key centre (grey -> #C3A47A, highlight #E7D6BE); SVG polyline with stroke-dashoffset tied to finger position, 3 stacked strokes: core 3 px #FFF6E8, mid 8 px gold, outer 24 px gold with blur(12px).
9. **Implementation params:** `{"keyOn": "#C3A47A", "trailCore": "#FFF6E8", "trailStrokes": [3, 8, 24], "keySwitchFrames": 2, "trailRampFrames": 4}`
   Basis: measured

### FX-ICON-SWARM-COUNT — Icon swarm feeds a counter
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Icon swarm feeds a counter
2. **Reference videos:** 031
3. **Timestamps:** 031 @ 23.80-24.53 (Icon swarm feeds a counter; 0.73 s, counter easeOutQuad (measured: increments 265,233,200,169,136,105,72,40))
4. **Description:** Small icons (gold stars) fly up from below in a loose swarm and are absorbed into a pill while its counter rolls up with quadratic ease-out; on landing the button flips to its filled state. *When:* Social proof accumulating (stars, likes, follows) where the count is the point.
5. **Animation sequence:** f0: counter 0 → f6: first icons rising → f12: swarm at peak → f20: final value → f22: button flips to filled 'Starred'
6. **Duration / easing:** 0.73 (22 f30) s · counter easeOutQuad (measured increments 265, 233, 200, 169, 136, 105, 72, 40)
7. **Visual requirements:** Icon sprite (star #E8C818), pill component (~380x70 px).
8. **Reproduction:** Remotion: N=20 star sprites with staggered spawn (0–8 f), quadratic bezier path to the pill centre, scale 1 -> 0.3 + fade on arrival; counter = Math.round(1300 * Easing.out(Easing.quad)(t)); button state flip on the last frame.
9. **Implementation params:** `{"icons": 20, "to": 1300, "frames": 22, "iconColor": "#E8C818", "pillY": "0.36H"}`
   Basis: measured

### FX-LOGO-STARBURST-BLOOM — Brand mark starburst bloom, then the mark docks as a persistent element
*signature · 1 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Brand mark starburst bloom, then the mark docks as a persistent element
2. **Reference videos:** 039
3. **Timestamps:** 039 @ 4.90-5.17, 6.53-6.70, 18.77-19.00 (Brand asterisk blooms with spark rays, then caps the playhead; 0.25 s, ease-out bloom; ease-in-out shrink)
4. **Description:** On the spoken brand name the mark scales up to ~300 px with a soft glow and ~30 thin radial rays that shoot out and fade; it holds, then shrinks to ~80 px and docks somewhere persistent (on top of a playhead as its cap). *When:* The tool/brand name is first spoken and the mark should then live on in the scene. Use only marks we are entitled to show.
5. **Animation sequence:** f0: mark small/absent → f2-4: scale up + rays fly out → f8: rays gone, mark holds → later: 6 f shrink to ~80 px and dock
6. **Duration / easing:** 0.25 (8 f30) bloom; 0.2 (6 f30) dock s · ease-out bloom; ease-in-out shrink
7. **Visual requirements:** Brand mark SVG.
8. **Reproduction:** Remotion: mark scale spring to 300 px + drop-shadow glow; 30 rays = lines with random angle/length (seeded), strokeDashoffset outward and opacity fade over 8 f; dock: interpolate scale/position over 6 f Easing.inOut(Easing.cubic).
9. **Implementation params:** `{"bloomPx": 300, "dockPx": 80, "rays": 30, "rayFrames": 8, "dockFrames": 6, "core": "#D86858", "hot": "#F8C8B8"}`
   Basis: measured

### FX-PHANTOM-HOLOGRAM — Phantom hologram: a perceived-but-absent object drawn as a lime wireframe
*signature · 1 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Phantom hologram: a perceived-but-absent object drawn as a lime wireframe
2. **Reference videos:** 034
3. **Timestamps:** 034 @ 9.63-10.4, 42.93-43.93, 55.1, 69.6-70.3, 90.0 (Phantom stimulus as lime wireframe hologram; 0.17 s, ease-out build, linear fade)
4. **Description:** Whatever the subject is tricked into sensing (a wall, an obstacle, a shoe behind it) is drawn as a translucent lime wireframe in the 3D set, sometimes with floor ripple rings; the subject reacts, then it fades. *When:* Something perceived, predicted or simulated that is not physically there. For an earlier state of the subject, FX-GHOST-ECHO.
5. **Animation sequence:** f0-5: lime light fan spreads from the source → f6-8: outline traces up from the floor → f9-10: translucent fill + small HUD rectangles → reaction word: 3 f fade
6. **Duration / easing:** 0.17 build (5 f30 core); 0.1 fade s · ease-out build, linear fade
7. **Visual requirements:** 3D set; hologram mesh with additive lime stroke (#D8F898) and low-opacity fill (median #80985A).
8. **Reproduction:** Remotion: SVG/three outline with strokeDashoffset 1 -> 0 over 3 f, fill opacity 0 -> 0.25 over 2 f, mixBlendMode screen; ripple rings scale 0.6 -> 1.4 with opacity 1 -> 0 over 12 f.
9. **Implementation params:** `{"stroke": "#D8F898", "fillOpacity": 0.25, "traceFrames": 3, "fadeFrames": 3, "ripples": true}`
   Basis: measured

### FX-SCENE-RELIGHT-SNAP — Scene relight snap: the same set swaps night grade to day grade in 1–2 frames on a payoff word
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Scene relight snap: the same set swaps night grade to day grade in 1–2 frames on a payoff word
2. **Reference videos:** 040
3. **Timestamps:** 040 @ 2.70-2.73, 83.67-83.70 (Set relights night to day in 1-2 frames on a beat word; 0.03 s, cut)
4. **Description:** The same 3D set swaps from its night grade (purple) to its day grade (white/beige) in 1–2 frames with no camera change, exactly on a payoff word; a pin or marker pops on the same frame. Reads as 'found' / 'resolved'. *When:* A payoff inside one set ('find', 'rest.'). For a chapter boundary in F2, TRN-THEME-FLIP-CHAPTER.
5. **Animation sequence:** f0: night grade → f1: day grade (optionally one 50% frame), marker pops
6. **Duration / easing:** 0.03–0.07 (1–2 f30) s · cut
7. **Visual requirements:** Two lighting passes of the same set.
8. **Reproduction:** Remotion: two stacked renders; day opacity steps 0 -> 1 on the cue frame (optionally 0.5 for one frame).
9. **Implementation params:** `{"frames": 1, "night": "#3E3A66", "day": "#E9E6DF"}`
   Basis: measured

### FX-STRAND-LIGHT-TRACE — Strand light trace: one of many identical strands lights root to tip
*rare · 1 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Strand light trace: one of many identical strands lights root to tip
2. **Reference videos:** 033
3. **Timestamps:** 033 @ 5.47-5.60 (One-of-many strand lights root to tip; 0.13 s, linear travel, instant attack)
4. **Description:** In a field of identical thin strands, one is singled out: a warm bloom pops at its root and a gold light runs up it to the tip, then holds lit while a tracked uppercase label names it. *When:* Singling out one item among many identical items before naming it (one hair, one fibre, one wire).
5. **Animation sequence:** f0: bloom at root + label blurs in → f1-3: gold light climbs the strand → f4: whole strand lit, holds
6. **Duration / easing:** 0.13 (4 f30) s · linear travel, instant attack
7. **Visual requirements:** Strand geometry (path), dark macro background.
8. **Reproduction:** Remotion: SVG path with stroke-dasharray revealing a gold gradient stroke (#F2C46A) over 4 f + radial blur bloom at the root; label via the leader-callout text pattern.
9. **Implementation params:** `{"color": "#F2C46A", "frames": 4, "strandPx": 4}`
   Basis: mixed

### FX-DEVICE-RING-STATE — Device status ring light
*rare · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Device status ring light
2. **Reference videos:** 036
3. **Timestamps:** 036 @ 39.03-39.33, 56.5, 68.03, 85.0, 96 (Device status ring light; 0.3 s, ease-out (est.))
4. **Description:** A device's state is shown by its own light ring: an x-ray flash shows the LED dots, a coloured glow pool spreads on the surface, then the solid ring holds. Blue = listening/sent, red = mic off. *When:* A product with its own indicator light whose state is the story. Narrow.
5. **Animation sequence:** f0: LED dots lit through x-ray (1 f) → f1-7: glow pool spreads → f8-9: x-ray off, solid ring
6. **Duration / easing:** 0.3 (9 f30) s · ease-out (est.)
7. **Visual requirements:** Device render with separable ring mask; x-ray layer.
8. **Reproduction:** Remotion: ring mask filled with the state colour + radial-gradient ellipse under the device, opacity interpolate over 6 f.
9. **Implementation params:** `{"listening": "#3AA0FF", "muted": "#E03030", "frames": 9}`
   Basis: mixed

### FX-GLITCH-SLICE — Glitch slice: the frame breaks into horizontally displaced bands for ~5 frames
*rare · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Glitch slice: the frame breaks into horizontally displaced bands for ~5 frames
2. **Reference videos:** 002
3. **Timestamps:** 002 @ 12.87-13.03 (Horizontal slice-displacement glitch transition; 0.17 s, random per band, peak at the middle)
4. **Description:** The whole frame, caption included, breaks into horizontal bands that shift and smear sideways; elements being removed drop out during the glitch and the next state resolves clean. *When:* An abrupt removal or a 'fake/broken' beat. Rare in the references.
5. **Animation sequence:** f0: first bands → f2-3: heaviest smear incl. caption → f4: mostly resolved → f5: clean
6. **Duration / easing:** 0.17 (5 f30) s · random per band, peak mid
7. **Visual requirements:** Full-frame snapshot to slice.
8. **Reproduction:** Remotion: render the scene N=12 times in clipped horizontal strips (clip-path inset) with translateX = random(seed+frame+i)*amp*sin(pi*t); add a stretched duplicate for smear.
9. **Implementation params:** `{"bands": 12, "ampPx": 80, "frames": 5}`
   Basis: measured

### FX-BLINDS-WIPE — Venetian-blind wipe of a screen layer
*rare · 1 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Venetian-blind wipe of a screen layer
2. **Reference videos:** 024
3. **Timestamps:** 024 @ 22.97-23.23 (Venetian-blind wipe of a screen layer; 0.27 s, ease-in)
4. **Description:** A screen layer (emulator boot screen) thins out as ~14 horizontal slats at once, revealing the real content underneath. *When:* A placeholder/boot screen gives way to the real content. Rare.
5. **Animation sequence:** f0: thin lines appear → f4: slats half → f8: gone
6. **Duration / easing:** 0.27 (8 f30) s · ease-in
7. **Visual requirements:** Mask of horizontal bars.
8. **Reproduction:** Remotion: 14 bars, each scaleY interpolate(f,[0,8],[1,0],{easing:Easing.in(Easing.quad)}) used as the mask of the top layer.
9. **Implementation params:** `{"slats": 14, "frames": 8}`
   Basis: measured

### FX-SHOCKWAVE-DOME — Shockwave dome expanding over the horizon
*rare · 1 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Shockwave dome expanding over the horizon
2. **Reference videos:** 035
3. **Timestamps:** 035 @ 1.90-2.60 (Shockwave dome over horizon; 0.7 s, ease-out (est.))
4. **Description:** A translucent hemispherical shell with a bright rim expands from a fireball over the horizon after a whiteout. *When:* Explosions and blast radius. Narrow.
5. **Animation sequence:** f0: rim at the fireball edge → f21: dome ~2x fireball width
6. **Duration / easing:** 0.7 (21 f30) s · ease-out (est.)
7. **Visual requirements:** Fireball plate; horizon ~0.70 H.
8. **Reproduction:** Remotion: SVG half-ellipse, radial-gradient fill 10% alpha, 2 px bright rim, scale interpolate(f,[0,21],[1,2],{easing:Easing.out(Easing.cubic)}).
9. **Implementation params:** `{"frames": 21, "scaleTo": 2, "fillAlpha": 0.1, "rimPx": 2}`
   Basis: mixed

## Transitions

### TRN-BLUR-DISSOLVE — Blur dissolve (2–4 frames): soft cut between two scenes, with an opacity-only variant
*core · 24 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Blur dissolve (2–4 frames): soft cut between two scenes, with an opacity-only variant
2. **Reference videos:** 001, 002, 003, 004, 012, 013, 014, 015, 016, 018, 021, 022, 024, 025, 029, 031, 034, 035, 038, 039, 040, 041, 042, 043
3. **Timestamps:** 001 @ 22.70-22.83, 33.87-33.93 (Blur dissolve between scenes (2-4 frames); 0.13 s, linear); 022 @ 3.53-3.63, 19.17-19.27 ([TRN-CROSS-DISSOLVE] Plain 3-4 frame cross-dissolve; 0.1 s, linear); 002 @ 68.70–74.33 (logged as TRN-BLUR-DISSOLVE in shot(s) 17 (shot window, no separate spec)); 003 @ 16.20–19.25 (logged as TRN-BLUR-DISSOLVE in shot(s) 4 (shot window, no separate spec)); 004 @ 33.68–35.72 (logged as TRN-BLUR-DISSOLVE in shot(s) 12 (shot window, no separate spec; F6 skit, overlay layer only))
4. **Description:** The outgoing scene blurs, grows slightly and fades while the incoming scene fades in from a blur. At 2–4 frames it reads as a cut but stays soft. The opacity-only crossfade (no blur, no scale; ex TRN-CROSS-DISSOLVE) is the same move with blur set to 0, used for in-place swaps and for jumps between two 3D studio looks on a downbeat. *When:* Default scene change when the two scenes share no object and it is not a chapter boundary. Land the dissolve on the word that starts the new idea. Use the opacity-only variant for in-place content swaps (same layout, new content: a board swap, a footnote swap, a DM thread opening) and for dark<->white studio jumps in music-only reels. Do not use it for a chapter boundary in F2 (TRN-THEME-FLIP-CHAPTER), when the next subject is already on screen (TRN-HERO-PROMOTE), or when the scenes are spatially stacked (TRN-PUSH-UP-BLUR).
5. **Animation sequence:** f0: outgoing starts blurring and scaling up → f1: heavy blur (~20 px), dim → f2: incoming ghosting in, blurred ~12 px → f3-4: incoming clean, outgoing gone
6. **Duration / easing:** 0.067–0.17 (2–5 f30); slow defocus variant 0.33 (10 f, 035) s · linear (measured, 001, 012, 022)
7. **Visual requirements:** None beyond two full scenes. Captions usually clear on the same frames.
8. **Reproduction:** Remotion: overlap the two <Sequence>s by 4 frames. Outgoing: scale interpolate(f,[0,4],[1,1.12]), filter blur(interpolate(f,[0,4],[0,20]) px), opacity [1,0]. Incoming: opacity interpolate(f,[0,4],[0,1]), blur [12,0] px. Opacity-only variant: drop scale and blur, 3 frames (022 f575-f578).
9. **Implementation params:** `{"frames": 4, "outScaleTo": 1.12, "outBlurPx": 20, "inBlurFromPx": 12, "easing": "linear", "blur": true}`
   Basis: measured · Aliases: TRN-CROSS-DISSOLVE

### TRN-HERO-PROMOTE — Hero promote: the named element lifts to centre and scales up while the rest of the scene fades
*core · 13 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Hero promote: the named element lifts to centre and scales up while the rest of the scene fades
2. **Reference videos:** 001, 004, 012, 013, 014, 015, 016, 024, 025, 026, 038, 041, 044
3. **Timestamps:** 001 @ 7.43-7.80, 26.43-26.57 (Hero promote: one element lifts to centre and scales while the rest of the scene fades to black; 0.37 s, ease-in-out, cubic-bezier(0.65,0,0.35,1); background l…); 004 @ 33.68–35.72 (logged as TRN-HERO-PROMOTE in shot(s) 12 (shot window, no separate spec; F6 skit, overlay layer only)); 012 @ 0.00–4.83 (logged as TRN-HERO-PROMOTE in shot(s) 1 (shot window, no separate spec)); 013 @ 7.50–11.33 (logged as TRN-HERO-PROMOTE in shot(s) 4 (shot window, no separate spec; F6 skit, overlay layer only)); 014 @ 38.90–41.40 (logged as TRN-HERO-PROMOTE in shot(s) 9 (shot window, no separate spec))
4. **Description:** The element the narration names is pulled out of a busy scene, travels to the stage centre and grows to about 2x while everything else fades to black (or dims to ~20%). It replaces a cut: the next beat is about that element alone, and object continuity carries the viewer across. *When:* The narration names one item that is already visible in a busy scene and the next beat is about that item alone. First choice whenever the next scene's subject already exists in the current frame. Pick TRN-CARD-TO-FULLSCREEN instead if the element is a playing media card that should become full-bleed footage; pick TRN-ZOOM-THROUGH-PORTAL (or CAM-ZOOM-DIVE) if we need to go inside the element rather than lift it out.
5. **Animation sequence:** f0: hero starts moving from its slot (scene untouched) → f4: peak speed; background starts fading (linear) → f5: hero motion-blurred at peak, blur = 8*sin(pi*p) px → f10: hero at (540, 0.36H), scale ~1.95; settle → f11: background fully black (or held at ~20% for a dim-and-return)
6. **Duration / easing:** 0.27–0.5 (core 0.33–0.37 = 10–11 f30); dim-and-return variant holds ~2 s s · hero: cubic-bezier(0.65,0,0.35,1) (measured, 001); background: linear. Variants: ease-out lift (014, 016, 024, 028), ease-in then hard settle (013, F6).
7. **Visual requirements:** Hero on its own layer, rendered at >=2x so it stays sharp at scale ~1.95. Siblings on separate layers so they can fade or shrink independently.
8. **Reproduction:** Remotion: const p = interpolate(f,[0,10],[0,1],{easing:Easing.bezier(0.65,0,0.35,1), extrapolateRight:'clamp'}); hero translate from slot centre to (540, 0.36*1920), scale 1 -> 1.95, filter blur(8*Math.sin(Math.PI*p) px). Background opacity = interpolate(f,[4,11],[1,0]) (or [1,0.2] for dim-and-return). Optional: sibling labels fade over f-4..f-1 before the hero moves (016).
9. **Implementation params:** `{"heroLayer": "ref", "fromRect": "slot bbox", "toCenter": [540, "0.36H"], "scaleTo": 1.95, "frames": 10, "easing": "bezier(0.65,0,0.35,1)", "bgFadeFrames": [4, 11], "bgTo": 0, "peakBlurPx": 8, "labelsClearFirstFrames": 0, "returnToSlot": false}`
   Basis: mixed

### TRN-PUSH-UP-BLUR — Vertical push with motion blur (push-up streak)
*core · 13 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Vertical push with motion blur (push-up streak)
2. **Reference videos:** 002, 003, 006, 016, 026, 028, 031, 036, 039, 040, 041, 042, 044
3. **Timestamps:** 002 @ 60.13, 61.23, 74.33 (Vertical push with motion blur; 0.17 s, ease-in-out); 003 @ 12.55-12.8, 30.15-30.32, 50.95-51.08, 62.25-62.42 (Vertical push with motion blur; 0.17 s, ease-in-out, fast); 006 @ 39.6-40.1, 72.6-73.1, 125.5-125.8, 138.4-139.1 (Vertical push: current scene slides out, next slides in [reused]; 0.5 s, ease-in-out (up), ease-out with motion blur (down)); 016 @ 41.70–46.65 (logged as TRN-PUSH-UP-BLUR in shot(s) 12 (shot window, no separate spec)); 026 @ 40.43–44.77 (logged as TRN-PUSH-UP-BLUR in shot(s) 9 (shot window, no separate spec))
4. **Description:** The whole stage translates vertically like a scroll: the outgoing scene slides (and slightly shrinks) out of the top with a strong vertical motion smear while the next scene rises from below. Runs downward for a return. It says the two scenes are stacked places in one world. *When:* Moving between two places that are spatially or logically stacked: the world <-> the cross-section set, chip macro <-> grid, page <-> laptop, the next item of a vertical list. Up = forward/deeper, down = back. Prefer it over a blur dissolve whenever there is a 'next place' rather than a new topic. Combine with TRN-THEME-FLIP-CHAPTER (044 variant) when the push also crosses a chapter.
5. **Animation sequence:** f0: outgoing starts moving up (ease-in) → f2-3: both scenes visible, heavy vertical smear → f5: incoming settled (fast variant); slow variant settles at f8-15
6. **Duration / easing:** 0.13–0.5 (fast 4–5 f30: 002, 003, 016; slow 8–15 f30: 006) s · ease-in-out cubic (002, 003, 006 up); ease-out with blur on the way down (006) and for a 'rise' (016)
7. **Visual requirements:** Two full-bleed scenes. Vertical-only blur (no horizontal smear).
8. **Reproduction:** Remotion: two <AbsoluteFill>s. p = interpolate(f,[0,5],[0,1],{easing:Easing.inOut(Easing.cubic)}). Outgoing translateY(-100%*p) (optional scale 1->0.92), incoming translateY(100%*(1-p)). Directional blur via SVG filter feGaussianBlur stdDeviation={`0 ${k*|dp/df|}`} with peak ~30-40 px (est.) on the fastest frame, 0 at rest.
9. **Implementation params:** `{"direction": "up", "frames": 5, "easing": "inOutCubic", "peakBlurPx": 36, "outgoingScaleTo": 0.92}`
   Basis: measured

### TRN-LOOP-BOOKEND — Loop bookend: the reel's end hands back to its first frame (incl. opener replay as series tease)
*core · 13 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Loop bookend: the reel's end hands back to its first frame (incl. opener replay as series tease)
2. **Reference videos:** 015, 016, 017, 018, 025, 028, 029, 030, 032, 033, 036, 040, 043
3. **Timestamps:** 015 @ 0-0.33; 19.73-20.97 (Reel opens on its own payoff and ends on the prompt that makes it; 0 s, -); 016 @ 59.80-60.30 ([TRN-OPENER-REPLAY] Opening animation replays to set up the next episode; 0.5 s, ease-out); 017 @ 28.93-29.90 (Reel ends on its own first frame (existing pattern, video_015; here via crossfade back to the opening scene + empty composer); 0.17 s, linear crossfade); 018 @ 29.20–30.13 (logged as TRN-LOOP-BOOKEND in shot(s) 14 (shot window, no separate spec)); 025 @ 0.00–4.23, 133.80–136.97 (logged as TRN-LOOP-BOOKEND in shot(s) 1, 32 (shot window, no separate spec))
4. **Description:** Structural transition between the end of the reel and its own start, so autoplay loops seamlessly. Either the reel opens on its payoff and ends on the action that produces it (015), or after the CTA it crossfades back to the exact opening state (017). The opener-replay variant replays the opening animation near the end and promotes the next item, framing the reel as one episode of a series. *When:* Every reel meant to autoplay-loop: design the last 1 s to match frame 0 (same scene, empty composer, caption off). Use opener-replay when the reel is one of a series (RAM sizes, next device) and the ending should tease the next episode.
5. **Animation sequence:** crossfade mode: after the CTA, 5 f linear crossfade to the frame-0 state, hold ~22 f, loop → payoff-first mode: frame 0 = the payoff shot shown again later; the last beat types/sends the prompt that makes it → opener-replay mode: previous scene blur-dims out (3 f), opening fly-in replays at the same positions (~13 f, ease-out), next item is promoted with TRN-HERO-PROMOTE
6. **Duration / easing:** crossfade 0.17 (5 f30) + ~0.7 s hold; opener replay ~0.5 s · linear crossfade (017); replay uses the opener's own easing (ease-out, 016)
7. **Visual requirements:** Frame-0 layout reproducible as a component state; caption off or ending on its last word.
8. **Reproduction:** Remotion: build the opening scene as a component with a `state` prop; end the composition with <OpeningScene state='frame0'/> faded in over 5 frames. Opener replay: mount <OpeningStack promotedIndex={next}/> in a Sequence near the end.
9. **Implementation params:** `{"mode": "crossfade-to-frame0 | payoff-first | opener-replay", "crossfadeFrames": 5, "holdFrames": 22, "captionOff": true, "promotedIndex": null}`
   Basis: mixed · Aliases: TRN-OPENER-REPLAY

### TRN-CARD-TO-FULLSCREEN — Inline media card expands to full-bleed in 2–3 frames
*core · 12 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Inline media card expands to full-bleed in 2–3 frames
2. **Reference videos:** 007, 008, 009, 010, 013, 015, 020, 027, 028, 035, 036, 038
3. **Timestamps:** 007 @ 3.95-4.02 (Inline card expands to full screen in 4 frames; 0.067 s, ease-in (accelerating) cubic-bezier(0.55,0,1,0.45) est.); 008 @ 4.40-4.47 (In-app preview card expands to full-bleed; 0.067 s, accelerating into full frame, no overshoot (measured)); 009 @ 3.917-3.983 (Inline result card expands to fill the frame; 0.067 s, ease-in-out (fast)); 010 @ 3.55-3.65 (Inline result card expands to full-bleed; 0.1 s, ease-in-out (measured width increments .04/.15/.19/.08/.05/.01)); 013 @ 51.77–54.43 (logged as TRN-CARD-TO-FULLSCREEN in shot(s) 19 (shot window, no separate spec; F6 skit, overlay layer only))
4. **Description:** A generated result or preview card inside the app UI scales and translates from its inline rect to the full frame, accelerating, swallowing the chat chrome. The media inside keeps playing, so the clip simply continues full-bleed. It bridges 'the tool' and 'the output' without a cut. *When:* A media card inside a redrawn UI (chat result, preview, embedded reel) becomes the thing we watch. Standard move of F4/F5 promo reels right after FX-PIXEL-RESOLVE finishes. Use the partial variant (stops at 76–79% W, keeps chrome) when the UI must stay readable. For a non-media element, use TRN-HERO-PROMOTE.
5. **Animation sequence:** f0 (f30): card inline at 0.25–0.48 W (optionally nudges up-right first, 010) → f1: ~0.45–0.88 W (accelerating) → f2: full-bleed 1080x1920, radius 0; caption phrase resets on this frame
6. **Duration / easing:** 0.067–0.1 (2–3 f30; 4–6 f60); partial variant ~0.13–0.2 (4–6 f30) s · accelerating ease-in, cubic-bezier(0.55,0,1,0.45) (007, est.); ease-in-out cubic (009, 010 measured width increments .04/.15/.19/.08/.05/.01); partial variant ease-out (020, 027)
7. **Visual requirements:** The card content must be the same clip that continues full screen, rendered at full resolution; rounded-card mask whose radius animates to 0.
8. **Reproduction:** Remotion: keep one <OffthreadVideo> mounted; wrap it in a div whose left/top/width/height/borderRadius interpolate from the card rect to {0,0,1080,1920,0}: p = interpolate(f,[0,3],[0,1],{easing:Easing.in(Easing.cubic)}) (or Easing.inOut(Easing.cubic) over 3 f30). Do not restart playback. Fade UI chrome under it; reset the caption on the last frame.
9. **Implementation params:** `{"fromRect": "card bbox", "toRect": [0, 0, 1080, 1920], "frames": 3, "easing": "inCubic | inOutCubic", "radiusTo": 0, "keepPlayback": true, "partialStopW": null}`
   Basis: measured

### TRN-SHOWREEL-HARDCUT — Showreel hard-cut montage under a persistent overlay layer
*core · 8 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Showreel hard-cut montage under a persistent overlay layer
2. **Reference videos:** 007, 008, 009, 010, 011, 017, 018, 024
3. **Timestamps:** 007 @ 4.0-19.97 (Showreel hard-cut montage under persistent overlay layers; 0.0 s, none, single-frame cuts); 008 @ 4.43-18.27 (Hard-cut montage of full-bleed demo outputs under a persistent overlay layer; 13.8 s, n/a (hard cuts)); 009 @ 6.70-19.85 (Hard-cut showreel montage; cuts and caption resets land on phrase-start words; 0.0 s, n/a); 010 @ 3.65–6.25, 6.25–7.68, 7.68–8.73, 8.73–9.80, 9.80–11.03, 11.03–11.65, 11.65–12.52, 12.52–13.28, 13.28–16.55, 16.55–17.27 (logged as TRN-SHOWREEL-HARDCUT in shot(s) 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 (shot window, no separate spec)); 011 @ 25.80–26.77, 26.77–27.73, 27.73–29.10 (logged as TRN-SHOWREEL-HARDCUT in shot(s) 5, 6, 7 (shot window, no separate spec))
4. **Description:** Many finished full-bleed clips hard-cut every 0.6–1.5 s while the caption, chat thread, credits and command chip live on a separate overlay layer that does not cut. Cuts sit 0–3 frames before a phrase-start word; the new caption phrase often appears 1–2 frames before the picture cut so text leads picture. This is the only place the house uses true hard cuts. *When:* A proof montage of many outputs (social proof, 'look what it made') in F4, or the beat/slot grid of F5 music-only demos. The overlay must persist across cuts so the story continues. Never use bare hard cuts between explanatory scenes; use a continuity transition there.
5. **Animation sequence:** per clip: hold 0.6–1.5 s (median 1.0 s, one 3.5 s hold in 007) → cut frame = phrase-start word time minus 0–3 frames → caption phrase swap 1–2 frames before the cut → overlay (caption, chat, credit lower-third) continues; new credit label blurs in 2–4 f after the cut (008, 010)
6. **Duration / easing:** cut = 0 (1 frame); montage 13–16 s (007, 008, 009) s · none (single-frame cuts)
7. **Visual requirements:** A library of short high-end clips; a word-timed transcript; overlay components outside the clip Series.
8. **Reproduction:** Remotion: background = <Series> of <OffthreadVideo> whose durations come from phrase-start timestamps minus 0–3 frames; overlay <AbsoluteFill> outside the Series with its own timeline. Credit label per clip: blur-in 2 f title, 3 f stagger byline, starting 2–4 f after the cut.
9. **Implementation params:** `{"clips": [], "shotS": [0.6, 1.5], "cutLeadFrames": [0, 3], "captionLeadsCutFrames": [1, 2], "overlayPersistent": true}`
   Basis: measured

### TRN-THEME-FLIP-CHAPTER — Chapter theme flip: whole canvas ramps between dark #111 and light #F9F9F9 in 3–5 frames
*core · 7 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Chapter theme flip: whole canvas ramps between dark #111 and light #F9F9F9 in 3–5 frames
2. **Reference videos:** 019, 024, 025, 026, 042, 043, 044
3. **Timestamps:** 019 @ 12.93-13.00, 30.90-30.97, 94.00-94.07, 121.20-121.27 ([TRN-THEME-FLIP-RECT] Chapter palette flip via expanding rectangle; 0.1 s, ease-in (rect accelerates to the frame edge), est.); 024 @ 10.30-10.47, 36.37-36.50, 50.30-50.43, 79.37-79.50, 91.70-91.87, 111.5 (Whole-canvas dark/light theme flip marks a chapter; 0.133 s, linear luma ramp (measured 4 frames)); 026 @ 2.53-2.67, 14.17-14.30, 32.97-33.10, 118.00-118.13, 127.83-127.93, 144.40-144.53 ([TRN-CROSS-DISSOLVE] Chapter theme flip light <-> dark; 0.13 s, linear-ish luma ramp); 043 @ 16.43, 28.50, 59.73, 73.93, 92.37, 103.57 (Chapter theme flip (reused, variant); 0.17 s, linear crossfade with zoom blur); 044 @ 1.87-2.0, 14.43-14.53, 35.3-35.43, 52.67-52.8, 146.3-146.43 (Chapter theme flip (here with vertical blur push); 0.13 s, ease-in out, ease-out in)
4. **Description:** Each chapter owns a ground: dark #111111/#101010 or light #F9F9F9/#FAFAFA, both with the faint 60 px grid. At a chapter boundary the ground passes through mid-greys in ~4 frames. Caption, rail, cards and shadows switch to the other theme's tokens on the same frames. Stage objects may persist (pure ground fade), or the flip rides a scene change (dissolve, zoom-dive, push). The rect variant grows the new ground from just outside the focused card to full frame in 3 frames. *When:* Every chapter boundary in an F2 chapter-flip reel (5–7 chapters). Alternate dark and light; dark for hook/problem/risk, light for explanation/fix/traction (024). Land it 0.1–0.45 s before the chapter's first word. Not every boundary must flip (044 keeps DATA->ATTACK dark). Choose the method by what the stage does: objects persist -> luma-ramp; scene changes too -> ride the dissolve/zoom/push; one focused card carries over -> rect-grow. Outside F2, use FX-SCENE-RELIGHT-SNAP for a regrade inside one set.
5. **Animation sequence:** f-3..f0: outgoing caption fading (flip leads the chapter word by 0.1–0.45 s) → f0: #111111 → f1: ~#333 / #3A3A3A → f2: ~#808080 / #8A8A8A → f3: ~#CFCFCF / #D0D0D0 → f4: #F9F9F9 settled; theme tokens swapped; first word of the new phrase blurs in dark-on-light
6. **Duration / easing:** 0.1–0.2 (3 f30 rect-grow; 4 f30 luma-ramp; 4–6 f30 when riding a scene change) s · linear luma ramp (measured, 024, 026); rect-grow ease-in cubic (019, est.); push variant: ease-in out, ease-out in (044)
7. **Visual requirements:** Two complete theme token sets: bg, grid line, card fill/stroke, text, caption active/prior, keyword box. All stage assets need shadows/outlines that read on both grounds.
8. **Reproduction:** Remotion: const t = interpolate(f,[f0,f0+4],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}); bg = interpolateColors(t,[0,1],['#111111','#F9F9F9']); caption opacity 1->0 over the same frames; swap ThemeContext at f0+4. Rect-grow: absolutely positioned div in the new bg, inset animates from (card bbox - 20 px) to 0 over 3 f with Easing.in(Easing.cubic); card rides on top and re-themes on the last frame. Push variant: outgoing translateY + blur(8px), incoming spring({damping:200}) from +200 px.
9. **Implementation params:** `{"frames": 4, "dark": "#111111", "light": "#F9F9F9", "method": "luma-ramp | rect-grow | ride-dissolve | push", "leadS": [0.1, 0.45], "keepStage": true, "rectMarginPx": 20}`
   Basis: measured · Aliases: TRN-THEME-FLIP-RECT

### TRN-FLASH-WASH — Flash wash: full-frame grey-white (or warm) wash on a beat cut that decays in ~6 frames
*common · 5 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Flash wash: full-frame grey-white (or warm) wash on a beat cut that decays in ~6 frames
2. **Reference videos:** 004, 017, 018, 035, 043
3. **Timestamps:** 004 @ 21.03-21.23 (Grey-white flash on a beat cut; 0.2 s, ease-out (est.) (F6 skit, overlay layer only)); 017 @ 0.00–4.30 (logged as TRN-FLASH-WASH in shot(s) 1 (shot window, no separate spec)); 018 @ 14.57–17.17 (logged as TRN-FLASH-WASH in shot(s) 8 (shot window, no separate spec)); 035 @ 1.60–5.40 (logged as TRN-FLASH-WASH in shot(s) 2 (shot window, no separate spec)); 043 @ 111.20–113.50 (logged as TRN-FLASH-WASH in shot(s) 31 (shot window, no separate spec))
4. **Description:** A cut or camera jump is punctuated by a pale wash over the new shot that decays to nothing while the set behind darkens. Variants: whiteout that holds then resolves (explosion), amber flash that masks a camera orbit. *When:* A beat that needs punctuation: a comparison reveal, an impact, an explosion, or to hide a camera jump. Not a default scene change. For a per-item flash across a field use FX-ALL-FLASH-DECAY; for a point burst use FX-CONTACT-BLOOM.
5. **Animation sequence:** f0: cut; wash ~60% over the new shot → f3: ~35% → f6: gone (decay ease-out quad)
6. **Duration / easing:** 0.1–0.23 (6 f30 decay; whiteout 7 f hold + 2 f fade) s · ease-out quad decay (004, est.); whiteout: hold then fast fade (035)
7. **Visual requirements:** None; full-frame overlay.
8. **Reproduction:** Remotion: <AbsoluteFill style={{background:'#DDDDDD', opacity: interpolate(f,[0,6],[0.6,0],{easing:Easing.out(Easing.quad)})}}/>. Whiteout: warm cream #FBF3E6 at 1.0 for 7 f then -> 0 over 2 f. Amber variant: 1 f peak then exp decay while a camera orbit runs underneath.
9. **Implementation params:** `{"color": "#DDDDDD", "peakOpacity": 0.6, "holdFrames": 0, "decayFrames": 6, "easing": "outQuad"}`
   Basis: mixed

### TRN-ZOOM-THROUGH-PORTAL — Zoom-through: dive into a portal element (glyph, lens reflection, folder) and land in the next scene
*common · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Zoom-through: dive into a portal element (glyph, lens reflection, folder) and land in the next scene
2. **Reference videos:** 015, 028, 042
3. **Timestamps:** 015 @ 6.67-7.67 ([TRN-FOLDER-OPEN-PUSHTHROUGH] Folder flap opens and the camera pushes through it; 1.0 s, flap open ease-out; flap exit ease-in (est.)); 028 @ 26.87-27.27 ([TRN-REFLECTION-ZOOM-THROUGH] Push into a reflection, cut into it; 0.4 s, ease-in); 042 @ 70.33-70.8 ([TRN-GLYPH-ZOOM-THROUGH] Dive into a UI glyph to reach the real part; 0.47 s, ease-in (accelerating))
4. **Description:** The camera accelerates into an element that stands for, contains or reflects the next scene until its interior fills the frame, then the next scene takes over at the same screen position. Portals seen: a menubar battery glyph that opens onto the real battery cell (042), a sunglasses lens already reflecting the next scene's logo (028), a folder whose front flap swings open and falls past camera to reveal the cards inside (015). *When:* The next scene lives inside something on screen: an icon that stands for a physical part, a container holding the content, a reflective surface that already previews the next place. The portal must already show or imply the destination. Use CAM-ZOOM-DIVE (CAM family) instead for a continuous push within the same world; use FX-MAGNIFIER-LOUPE's porthole variant when the portal is a window cut into an object's skin.
5. **Animation sequence:** f0: portal visible in the current scene (glyph, lens, folder) → f0-4 (folder only): front flap rotateX 0 -> 60 deg on its bottom hinge, ease-out → f2-10: accelerating scale around the portal centre (ease-in exp/quad) → f10-12: portal interior fills the frame → f12-14: next scene appears with its hero at the portal's screen position (1-frame swap or crossfade)
6. **Duration / easing:** 0.4–0.47 (12–14 f30, glyph/reflection); 1.0 (30 f30, folder flap + push) s · ease-in exponential (042: scale 1 -> 40); ease-in quad (028); folder: flap ease-out, flap exit ease-in cubic
7. **Visual requirements:** Vector or high-res portal that scales cleanly; next scene's hero composited inside the portal (reflection/glyph interior) and aligned to its post-swap screen position. Folder: back, contents and front flap as separate layers (#F1D795 / #E8C868 / #DAB14D gold).
8. **Reproduction:** Remotion: scale = interpolate(f,[0,12],[1,40],{easing:Easing.in(Easing.exp)}) with transformOrigin at the portal centre; swap to the next <Sequence> on the frame the portal fill covers 1080x1920. Reflection: next hero drawn in the lens at matching position, Easing.in(Easing.quad) over 12 f. Folder: flap rotateX 0->60deg over 4 f (origin bottom), then flap scale 1->3 + translateY +900 px with Easing.in(Easing.cubic) over ~18 f while contents scale 1->1.35 and a warm light spill fades in.
9. **Implementation params:** `{"portalCenter": [540, 960], "scaleTo": 40, "frames": 12, "easing": "inExpo | inQuad", "swapAt": "portal covers frame", "nextHeroAligned": true, "flapOpen": false}`
   Basis: measured · Aliases: TRN-GLYPH-ZOOM-THROUGH, TRN-REFLECTION-ZOOM-THROUGH, TRN-FOLDER-OPEN-PUSHTHROUGH

### TRN-SHARED-OBJECT-MATCH — Shared-object match: one object holds its screen position while the world swaps around it
*common · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Shared-object match: one object holds its screen position while the world swaps around it
2. **Reference videos:** 006, 033, 042
3. **Timestamps:** 006 @ 28.77, 63.97-65, 113.45-113.7, 130.37 (Match transition through an object present in both scenes; 0.25 s, n/a); 033 @ 30.20–33.60 (logged as TRN-SHARED-OBJECT-MATCH in shot(s) 12 (shot window, no separate spec)); 042 @ 49.90–61.33 (logged as TRN-SHARED-OBJECT-MATCH in shot(s) 11 (shot window, no separate spec))
4. **Description:** A single object present in both scenes (a grid tile that is also a suitcase lock; a glowing chip in a fridge that is also the chip macro) stays locked at the same screen position while the environment swaps around it. The swap is hidden under a brief mask event: a glow peak, a wheel spin or a blur. *When:* Two scenes share a physical object (same asset). First choice in F3 photoreal camera journeys, where cuts are avoided. If the object itself changes identity and the world stays, use TRN-SHEEN-MORPH. If the object is going to be the only thing on screen, use TRN-HERO-PROMOTE.
5. **Animation sequence:** f0-10: camera pushes onto the shared object (CAM-ZOOM-DIVE style, ease-in-out) → f10-12: mask event peaks (bloom flash, spin blur) for 1–2 f30 (2–4 f60) → f12: new environment around the same object; camera continues
6. **Duration / easing:** mask 0.03–0.07 (1–2 f30); whole move with push 0.25–0.6 s · push ease-in-out; mask instant attack, fast decay
7. **Visual requirements:** Same asset in both scenes, aligned to the same screen rect; object on its own layer above two backgrounds.
8. **Reproduction:** Remotion: object layer on top; background A and B underneath. At the mask frame, crossfade A->B in 1–2 frames under a radial bloom (screen blend, opacity exp decay) or a rotational blur of the object; keep the object's transform continuous.
9. **Implementation params:** `{"anchorLayer": "ref", "maskEvent": "glow-peak | spin | blur", "maskFrames": 2, "pushFrames": 18}`
   Basis: measured

### TRN-PARTICLE-REFORM — Particle reform: an object breaks into particles that swirl and reassemble into another object
*common · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Particle reform: an object breaks into particles that swirl and reassemble into another object
2. **Reference videos:** 024, 028, 043
3. **Timestamps:** 024 @ 3.97-4.63 (Object shatters to particles that reassemble into another object; 0.67 s, ease-in burst, ease-out converge); 028 @ 1.23-3.50 (Particle morph between objects; 1.3 s, ease-in into the cloud, ease-out into the new shape); 043 @ 0.00–3.00 (logged as TRN-PARTICLE-REFORM in shot(s) 1 (shot window, no separate spec))
4. **Description:** The source object shatters or flakes into coloured particles, swirls (vortex) or drifts as a cloud, then converges into a different object, which turns solid. Can reverse. Says 'A becomes B' or 'these things are made of the same stuff'. *When:* A literal transformation in the story: the Switch becomes an iPhone playing the same game; three phones become the folder of their content. Expensive and showy: once per reel. For a crumble that settles under gravity (logo -> coin pile) or an object that is destroyed without reforming, use FX-DISINTEGRATE-REFORM.
5. **Animation sequence:** f0: source shatters / edges flake (ease-in) → f2-9: vortex swirl or drifting cloud, colours kept from source → f12: particles form a column/outline of the target → f18-20: target solid (ease-out) → optional: hold a few frames, then reverse
6. **Duration / easing:** 0.67–1.3 (20 f30 vortex; ~39 f30 drift + reverse) s · ease-in into the cloud, ease-out into the new shape (cubic)
7. **Visual requirements:** Source and target renders with alpha; particle system that samples both (three.js points / WebGL).
8. **Reproduction:** Remotion + @remotion/three: sample N points (2–6k, est.) from source and target alpha masks; t = interpolate(f,[0,10,20],[0,0.5,1]) with Easing.in(cubic) then Easing.out(cubic); position = lerp(src, tgt, t) + swirl(t) where swirl peaks at t=0.5 (vortex radius ~0.2 W); particle colour from source texture early, target texture late.
9. **Implementation params:** `{"source": "img", "target": "img", "particles": 4000, "frames": 20, "path": "vortex | drift", "reverse": false}`
   Basis: measured

### TRN-IRIS-FROM-BUTTON — Mask reveal from an anchor: iris from a pressed control, or a slit strip that opens a panel
*common · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Mask reveal from an anchor: iris from a pressed control, or a slit strip that opens a panel
2. **Reference videos:** 017, 018, 042
3. **Timestamps:** 017 @ 6.80-6.87, 9.13-9.20 (Iris wipe from the send button; 0.1 s, ease-in (accelerating radius)); 042 @ 34.53-35.07 ([TRN-SLIT-PANEL-EXPAND] Stage panel opens from a thin slit; 0.53 s, ease-out); 018 @ 12.40–14.57, 14.57–17.17 (logged as TRN-IRIS-FROM-BUTTON in shot(s) 7, 8 (shot window, no separate spec))
4. **Description:** The next scene is revealed through a growing clip shape anchored to something on screen. Iris: pressing send opens a circle centred on the button that reaches the frame corners in 3 frames, edged with a thin coral hairline. Slit: after a flash, the next scene appears as a thin full-width strip at the top of the stage and extends downward to full panel height. *When:* Iris when a user action (send, press, tap) causes the next scene: the reveal comes out of the control. Slit when a new panel should open inside the stage after a push-in, calmer and slower. If a card itself becomes the next scene, use TRN-CARD-TO-FULLSCREEN instead.
5. **Animation sequence:** iris f0: circle r ~60 px at the button (x ~0.80 W, y ~0.51 H) → iris f1: r ~0.7 W → iris f2-3: full frame (ease-in quad) → slit f0: white flash after a push-in blur; ~20 px strip at ~0.30 H → slit f8: strip ~40% height; f16: full panel 0.30–0.55 H (ease-out cubic)
6. **Duration / easing:** iris 0.1 (3 f30); slit 0.53 (16 f30) s · iris: ease-in quad (accelerating radius); slit: ease-out cubic
7. **Visual requirements:** Next scene as its own layer. Iris rim 1–2 px ~#D36856. Slit panel with feathered edges.
8. **Reproduction:** Remotion: iris clipPath: circle(r px at x y), r = interpolate(f,[0,3],[0,Math.hypot(1080,1920)],{easing:Easing.in(Easing.quad)}); SVG circle stroke #D36856 1.5 px at the same radius. Slit: clipPath inset(0 0 calc(100% - h) 0), h = interpolate(f,[0,16],[2,100],{easing:Easing.out(Easing.cubic)}) percent.
9. **Implementation params:** `{"shape": "circle | strip", "origin": [864, 979], "frames": 3, "easing": "inQuad | outCubic", "rimColor": "#D36856", "rimPx": 1.5}`
   Basis: measured · Aliases: TRN-SLIT-PANEL-EXPAND

### TRN-CUBE-TURN — Cube turn: the step card rotates 90 degrees as one face of a box to show the next step
*signature · 2 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Cube turn: the step card rotates 90 degrees as one face of a box to show the next step
2. **Reference videos:** 030, 042
3. **Timestamps:** 030 @ 6.27-6.57, 12.83-13.13, 30.2-30.5 (and 4 more) (Step card turns as a cube face; 0.3 s, ease-in-out (cubic), flow peak mid-turn); 042 @ 74.37–79.93 (logged as TRN-CUBE-TURN in shot(s) 14 (shot window, no separate spec))
4. **Description:** The step window is one face of a box. On each new step it gains depth, rotates ~90 degrees about its vertical axis (content moves left) and the next step's card, already rendered on the right face, settles to the front. The caption clears just before and the first word of the next sentence blurs in mid-turn. *When:* Sequential steps of the same kind shown in an identical container (step 1 of 8, step 2 of 8...). The turn says 'same frame, next step'. For a rapid list of standalone props use TRN-DECK-SLIDE-RECEDE; for unrelated scenes use TRN-BLUR-DISSOLVE.
5. **Animation sequence:** f0: flat card, previous caption gone (turn starts 0.1–0.2 s before the sentence's first word) → f1: side face shows, depth appears → f2-7: rotation, both faces visible, front face darkens → f5: footnote swaps with a 2 f crossfade at the midpoint → f8-9: new face settles
6. **Duration / easing:** 0.3–0.33 (9–10 f30, 6 instances measured) s · ease-in-out cubic, flow peak mid-turn
7. **Visual requirements:** Every step card at identical size; dark side faces; perspective camera.
8. **Reproduction:** Remotion: container style={{perspective:1600}}; inner transformStyle preserve-3d; face A rotateY(0) translateZ(w/2), face B rotateY(90deg) translateZ(w/2); inner rotateY = interpolate(f,[0,10],[0,-90],{easing:Easing.inOut(Easing.cubic)}); darken the outgoing face with brightness(1 -> 0.5).
9. **Implementation params:** `{"frames": 10, "perspectivePx": 1600, "rotateToDeg": -90, "easing": "inOutCubic", "leadS": 0.15, "footnoteCrossfadeFrames": 2}`
   Basis: measured

### TRN-CONTAINER-MORPH — Container morph: one UI element reshapes into the next element (bubble -> quote card, timeline -> folder icon)
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER, F4-UI-PRODUCT-PROMO*

1. **Name:** Container morph: one UI element reshapes into the next element (bubble -> quote card, timeline -> folder icon)
2. **Reference videos:** 021, 039
3. **Timestamps:** 021 @ 3.07–3.93 ([TRN-BUBBLE-MORPH-CARD] Speech bubble morphs into a sourced quote card; 0.13 s, ease-out (est.)); 039 @ 18.10-18.67 ([TRN-TIMELINE-FOLD-TO-FOLDER] UI folds into a folder icon; 0.57 s, ease-in then ease-out)
4. **Description:** A single rounded element interpolates its size, radius and tilt into a different element while its inner content crossfades, so one thing becomes the next without a cut. Seen as a speech bubble that grows into a sourced quote card while the illustration behind dims (021), and as a whole timeline that gains a folder outline, tilts back, collapses into a gold 3D folder icon and drops into the composer (039). *When:* A UI element should become the next element: a joke line is replaced by the real quote with its source; a whole editor becomes the file you attach. For an element that stays itself and just grows, use TRN-HERO-PROMOTE; for an element made of particles, use TRN-PARTICLE-REFORM.
5. **Animation sequence:** simple (021) f0: bubble settled; f1-2: grows, text fades; f3-4: card shape with source header and serif body; f4-24: background dims to black → fold (039) f0-2: folder outline + tab draw on the timeline; f3-8: tilt back rotateX 0 -> 40 deg + scale 1 -> 0.35; f9-12: crossfade into the 3D folder icon; f13-17: drop into the composer, chip appears
6. **Duration / easing:** 0.13 (4 f30, shape morph) to 0.57 (17 f30, fold + drop) s · ease-out (021, est.); ease-in then ease-out (039)
7. **Visual requirements:** Start and end shapes as one element whose rect/radius animate; end-state content ready (quote card ~#E9E4D8 cream with serif body; folder icon #C8A868 gold).
8. **Reproduction:** Remotion: one div; width/height/left/top/borderRadius = interpolate(f,[0,4],[from,to],{easing:Easing.out(Easing.cubic)}); inner content A opacity 1->0 over f0-2, B 0->1 over f2-4; scene brightness interpolate(f,[4,24],[1,0]). Fold: rotateX 0->40deg + scale 1->0.35 over f3-8, crossfade to folder <Img> over 3 f, then translateY into the composer with an ease-out spring.
9. **Implementation params:** `{"fromRect": "bbox", "toRect": "bbox", "radiusFrom": 24, "radiusTo": 16, "frames": 4, "contentCrossfadeFrames": 2, "bgDimTo": 0, "bgDimFrames": 20, "tiltDeg": 0}`
   Basis: measured · Aliases: TRN-BUBBLE-MORPH-CARD, TRN-TIMELINE-FOLD-TO-FOLDER

### TRN-GLASS-SHATTER — Glass shatter-through: crack web on the punch word, then shards fly at camera to reveal the next scene
*signature · 2 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Glass shatter-through: crack web on the punch word, then shards fly at camera to reveal the next scene
2. **Reference videos:** 017, 018
3. **Timestamps:** 017 @ 24.03-25.03 (Crack on the word, then shatter-through; 0.4 s, ease-in on shard flight); 018 @ 3.30–5.40 (logged as TRN-GLASS-SHATTER in shot(s) 3 (shot window, no separate spec))
4. **Description:** A radial crack web appears on the phone glass (or the frame) in a single frame on the punch word; ~0.6 s later the shards separate and fly toward camera, revealing the next scene behind. The whole frame breaks through; no hero survives. *When:* A punch word that 'breaks' the current screen and drops into what is behind it. Once per reel at most. If one hero should survive the break, use FX-SHATTER-ISOLATE.
5. **Animation sequence:** f0: crack web appears (1 frame) on the punch word → f0-16: hold → f18-24: shards separate → f26-30: shards fly out toward camera, next scene clear (ease-in)
6. **Duration / easing:** 1.0 total (30 f30) incl. 16 f hold; break-through 0.4 (12 f30) s · crack: step; shard flight ease-in
7. **Visual requirements:** Radial/Voronoi shard mesh of the current frame; crack line overlay ~#E6E6E6; next scene underneath.
8. **Reproduction:** Remotion: precompute 20–40 radial shards (est.) as clip-path polygons of the current scene from the origin; crack SVG appears on the cue frame; after the hold each shard translateZ/scale outward with rotation, Easing.in(Easing.cubic), opacity out; next scene below.
9. **Implementation params:** `{"origin": [540, "0.47H"], "holdFrames": 16, "separateFrames": 6, "flyFrames": 5, "shards": 30, "crackColor": "#E6E6E6"}`
   Basis: measured

### TRN-OBJECT-TO-MAP-PIN — Semantic zoom: object collapses into its own map pin (and the pin dives back into the object)
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Semantic zoom: object collapses into its own map pin (and the pin dives back into the object)
2. **Reference videos:** 040
3. **Timestamps:** 040 @ 2.17-2.30, 5.93-6.07 (reverse), 63.80-64.15 (Object collapses into its own map pin (and back); 0.13 s, ease-out on pull-up, ease-in on dive (est.))
4. **Description:** Switch between the object world and the map world at the same screen point. Pull-up: the 3D object shrinks ~4x and a white circular pin disc carrying a tiny glyph of the object replaces it while the map fades in beneath. Dive: the pin grows ~6x toward camera with blur and becomes the full 3D object while the city blurs out to the #111 ground. *When:* Stories that cut between 'the thing' and 'where it is' (tracking, Find My, logistics, location). Generalises to any object <-> symbol switch at one screen point. For an icon that opens onto the physical part inside it, use TRN-ZOOM-THROUGH-PORTAL.
5. **Animation sequence:** f0: 3D object on set → f1-3: object scales down ~4x, map fades/rises in → f4: white pin disc (~60–70 px) with ring pulse replaces it → reverse f0-4: pin grows ~6x with blur, ground goes #111, object solid
6. **Duration / easing:** 0.13 (4 f30) each way s · ease-out on pull-up, ease-in on dive (est.); camera scale spring({damping:200})
7. **Visual requirements:** 3D object render, map (3D city or flat), pin disc component with the same glyph.
8. **Reproduction:** Remotion: crossfade Object -> PinDisc at the same screen point over 2 f while scale interpolates 1 -> 0.25 (pull-up) or 1 -> 6 (dive); blur proportional to scale velocity on the dive; map opacity 0 -> 1 under it.
9. **Implementation params:** `{"frames": 4, "pullUpScale": 0.25, "diveScale": 6, "pinDiameterPx": 64, "pinColor": "#FFFFFF", "glyphColor": "#2A5BD7", "ground": "#111111"}`
   Basis: measured

### TRN-SHEEN-MORPH — Sheen morph: a specular sheen sweep masks a material/identity swap of one object
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Sheen morph: a specular sheen sweep masks a material/identity swap of one object
2. **Reference videos:** 014
3. **Timestamps:** 014 @ 41.40-41.77 (Sheen sweep masks a material swap; 0.37 s, linear sweep, cross-fade under it)
4. **Description:** A diagonal specular sheen crosses an object; behind the sheen the object turns into something else (gold candidate card becomes a white research paper), so the swap reads as one continuous object. *When:* An on-screen object is revealed to be something else, or changes material, while staying in place ('this suggestion is actually from a paper'). If the object stays and the world changes, use TRN-SHARED-OBJECT-MATCH. Reuses the FX-SHEEN-SWEEP band.
5. **Animation sequence:** f0: sheen enters top-left → f6: sheen mid, A fading under it → f11: B fully resolved
6. **Duration / easing:** 0.37 (11 f30) s · linear sweep; B opacity = sheen progress
7. **Visual requirements:** Two images in the same frame and aspect, registered.
8. **Reproduction:** Remotion: stack A and B; p = interpolate(f,[0,11],[0,1]); sheen = rotated (105 deg) linear-gradient strip, white 0.55 at centre, translated across with mix-blend screen; B opacity = clamp((p-0.2)/0.6).
9. **Implementation params:** `{"frames": 11, "angleDeg": 105, "bandOpacity": 0.55, "blend": "screen"}`
   Basis: measured

### TRN-WHIP-INSERT-RETURN — Whip out to a metaphor insert and whip back
*signature · 1 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Whip out to a metaphor insert and whip back
2. **Reference videos:** 033
3. **Timestamps:** 033 @ 37.63-37.90, 39.90-40.00 (Whip out to a metaphor insert and whip back; 0.27 s, ease-in out of the scene, ease-out landing)
4. **Description:** Leave the main set with a 2-frame horizontal smear, show 2 frames of the insert's empty floor, fly the metaphor object in with blur (4 f, ease-out). Return the same way: the insert smears out and a 1-frame cut lands on a new angle of the main set. *When:* A one-sentence metaphor aside inside a camera-journey reel ('like squeezing a tube'), then straight back. For a factual flat-diagram aside, use TRN-ORTHO-INSERT. For a vertical whip inside one set, use CAM-WHIP-TILT-BLUR (CAM family).
5. **Animation sequence:** f0-1: horizontal smear out of the main set (ease-in) → f2-3: empty insert floor → f4-7: metaphor object flies in with blur and settles (ease-out) → ... insert holds for the sentence ... → r0-1: insert smears out; r2: 1-frame cut onto a new angle of the main set
6. **Duration / easing:** out 0.27 (8 f30); back 0.1 (3 f30) s · ease-in out of the scene, ease-out landing (spring damping 200)
7. **Visual requirements:** Insert set with its own floor; object render.
8. **Reproduction:** Remotion: outgoing translateX(-W*p) with blur(24px) + scaleX 1.1 streak over 2 f; Sequence swap; object translateX from -W with spring({fps, frame, config:{damping:200}}) over ~4 f.
9. **Implementation params:** `{"smearFrames": 2, "emptyFloorFrames": 2, "flyInFrames": 4, "returnSmearFrames": 2, "direction": "horizontal"}`
   Basis: measured

### TRN-MYTH-UNDO-RESTORE — Myth undo: the destroyed state is reversed to the intact object as the ground flips light
*signature · 1 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Myth undo: the destroyed state is reversed to the intact object as the ground flips light
2. **Reference videos:** 042
3. **Timestamps:** 042 @ 3.53-3.67 (Myth undo: wreckage replaced by the intact object; 0.13 s, 4 frames, near-linear)
4. **Description:** On the rebuttal word the destroyed myth scene is undone: a translucent ghost of the intact object fades in over the wreckage, the wreckage streaks upward with vertical motion blur, and a white ground rises from below, leaving the intact object on light. *When:* The 'but actually' beat of a myth-bust after a destruction image (FX-MOLTEN-CRACK-SHATTER). It is a TRN-PUSH-UP-BLUR plus TRN-THEME-FLIP-CHAPTER with a ghost pre-roll; use the plain push or flip when nothing needs undoing.
5. **Animation sequence:** f0: ghost of the intact object at ~40% over the burning shards → f1: intact object solid, wreckage still behind → f2: wreckage smears upward, lower half already pale grey → f3: grey wash → f4: clean white ground, intact object
6. **Duration / easing:** 0.13 (4 f30) s · near-linear
7. **Visual requirements:** Same object rendered destroyed and intact in the same pose.
8. **Reproduction:** Remotion: intact layer opacity interpolate(f,[0,2],[0.4,1]); old scene translateY(-15%) + vertical blur 0->40 px over f1-3; background interpolateColors(f,[2,4],['#101010','#FAFAFA']).
9. **Implementation params:** `{"frames": 4, "ghostOpacityFrom": 0.4, "wreckageShiftY": "-15%", "blurPx": 40, "bgFrom": "#101010", "bgTo": "#FAFAFA"}`
   Basis: measured

### TRN-CRT-COLLAPSE-TO-AVATAR — TV-off collapse to a dot that grows into the next subject's avatar
*signature · 1 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** TV-off collapse to a dot that grows into the next subject's avatar
2. **Reference videos:** 028
3. **Timestamps:** 028 @ 18.40-18.70 (TV-off collapse to a dot that becomes the next avatar; 0.27 s, ease-in collapse, ease-out growth)
4. **Description:** The full-bleed scene squashes vertically to a glowing horizontal line, the line shrinks to a white dot, and the dot grows into the next subject's profile avatar with its handle. *When:* Handing off from a piece of footage to the account or creator it belongs to ('this was made by...'), or closing one source and opening the next. The avatar is a real profile picture, never an animated character.
5. **Animation sequence:** f0-2: scene scaleY 1 -> 0.005 (ease-in), brightness up → f3: thin glowing line at ~0.37 H → f4-5: line scaleX 1 -> 0.02 -> white dot → f6-8: dot grows into avatar + handle (spring)
6. **Duration / easing:** 0.27 (8 f30) s · ease-in collapse, ease-out/spring growth
7. **Visual requirements:** White glow line; avatar image + handle text.
8. **Reproduction:** Remotion: scene wrapper scaleY interpolate(f,[0,3],[1,0.005],{easing:Easing.in(Easing.cubic)}) with filter brightness(1->3); then scaleX [1,0.02] over f3-5; dot = 12 px white circle with 8 px glow; avatar scale spring({damping:12}) from 0.
9. **Implementation params:** `{"collapseFrames": 3, "shrinkFrames": 2, "lineY": "0.37H", "avatarSpring": {"damping": 12}}`
   Basis: measured

### TRN-RAIL-UNFOLD-TO-STACK — Chapter rail unfolds into a vertical recap table
*signature · 1 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Chapter rail unfolds into a vertical recap table
2. **Reference videos:** 044
3. **Timestamps:** 044 @ 133.43-134.6 (Horizontal chapter rail unfolds into a vertical recap table; 0.6 s, ease-in-out (est.))
4. **Description:** At the end of a chapter-rail reel the last chapter's content squashes up into the rail and clears, leaving the rail alone on an empty stage. The payload chip docks at the rail's right end. Then the chapter labels peel off one at a time and fall diagonally down-left to land as the headers of stacked rows, turning the navigation into the recap table that the rows then fill. *When:* The recap at the end of an F2 reel with a persistent chapter rail (019, 026, 044). The navigation becomes the summary.
5. **Animation sequence:** f0-4: content squashes up into the rail and clears → f13: payload hash chip docks on the rail → f23-35+: labels cascade into row slots with 3 f stagger; row outlines draw after each label lands
6. **Duration / easing:** ~1.2 total (35 f30); core label cascade 0.6 s · ease-in-out (est.)
7. **Visual requirements:** Chapter rail component and row frame component sharing the same label typography.
8. **Reproduction:** Remotion: per label i, start = 23 + 3*i; position interpolate from rail slot to row header (diagonal down-left) over 8 f with Easing.inOut(Easing.cubic); row border draw = strokeDashoffset 1->0 over 6 f after landing.
9. **Implementation params:** `{"staggerFrames": 3, "labelTravelFrames": 8, "rail": "0.28-0.31H", "table": "0.30-0.56H"}`
   Basis: mixed

### TRN-DECK-SLIDE-RECEDE — Deck deal: the next prop slides in from the right while the previous one shrinks off to the top-left
*signature · 1 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Deck deal: the next prop slides in from the right while the previous one shrinks off to the top-left
2. **Reference videos:** 026
3. **Timestamps:** 026 @ 6.07-11.0 (Prop deck: next slides in, previous recedes up-left; 0.23 s, ease-out)
4. **Description:** For a rapid list each new prop slides in from the right with horizontal motion blur while the previous one shrinks and shoots off toward the top-left, like dealing a deck. *When:* A rapid list of 3–6 parallel items (five threats, five hacks), each a standalone prop on screen for ~1 s. For sequential steps inside one identical container, use TRN-CUBE-TURN.
5. **Animation sequence:** f0: new prop enters at the right with horizontal blur → f3: previous prop shrinking up-left → f7: new prop settled at 0.33–0.55 H
6. **Duration / easing:** 0.23 (7 f30) per item s · ease-out
7. **Visual requirements:** One standalone prop per item.
8. **Reproduction:** Remotion: per item spring({damping:200}) translateX 600 -> 0 with blur(16px -> 0); previous: scale 1 -> 0.3, translate(-400,-300), blur 0 -> 12 px, opacity -> 0 over 7 f.
9. **Implementation params:** `{"frames": 7, "inFromX": 600, "prevScaleTo": 0.3, "prevTranslate": [-400, -300]}`
   Basis: measured

### TRN-FOCUS-SEESAW — Focus seesaw inside a VS split
*rare · 2 reels · formats: F4-UI-PRODUCT-PROMO*

1. **Name:** Focus seesaw inside a VS split
2. **Reference videos:** 004, 028
3. **Timestamps:** 004 @ 27.60-27.80 (Split focus seesaw; 0.2 s, ease-out (est.) (F6 skit, overlay layer only)); 028 @ 4.37–7.03 (logged as TRN-FOCUS-SEESAW in shot(s) 2 (shot window, no separate spec))
4. **Description:** Inside a VS split, the card being talked about scales up and comes forward over its neighbour while the other shrinks back; the VS badge tracks the seam. The swap lands just before the spoken possessive ('Yours'). *When:* An A-vs-B split where narration alternates between the two sides.
5. **Animation sequence:** f0: A large in front → f2: mid-swap, z-index flips → f6: B large in front
6. **Duration / easing:** 0.2 (6 f30) s · spring({damping:200}) (ease-out)
7. **Visual requirements:** Two cards.
8. **Reproduction:** Remotion: spring({damping:200}) driving scale 0.82 <-> 1.0 and x offset on both cards; z-index flips at p=0.5; VS badge x follows the seam.
9. **Implementation params:** `{"activeW": "0.45W", "inactiveScale": 0.82, "frames": 6}`
   Basis: measured

### TRN-SECTION-CUT-REVEAL — Section cut: a vertical cut slides across the closed object and opens it into a held cutaway set
*rare · 1 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Section cut: a vertical cut slides across the closed object and opens it into a held cutaway set
2. **Reference videos:** 033
3. **Timestamps:** 033 @ 17.23-17.60 (Vertical cut opens a 3D object into a cutaway; 0.37 s, ease-in-out)
4. **Description:** During a downward camera tilt, a vertical cut edge slides across the closed machine and replaces the exterior with a quarter-section cutaway of the inside, which then holds as the explanatory set. *When:* Going from outside to inside of a machine where the cutaway becomes the new set ('inside, ...'). For an effect-level reveal inside a scene (ring, band, x-ray), use FX-SWEEP-REVEAL or FX-XRAY-CUTAWAY.
5. **Animation sequence:** f0: exterior → f2-7: cut edge slides left to right, inside revealed behind it → f11: full cutaway
6. **Duration / easing:** 0.37 (11 f30) s · ease-in-out
7. **Visual requirements:** Exterior and cutaway renders from a matched camera.
8. **Reproduction:** Remotion: clipPath inset(0 0 0 X%) on the exterior layer, X = interpolate(f,[0,11],[0,100],{easing:Easing.inOut(Easing.cubic)}); 2 px light edge line on the cut.
9. **Implementation params:** `{"frames": 11, "direction": "left-to-right", "edgePx": 2}`
   Basis: measured

### TRN-SWARM-WIPE — Swarm wipe: a rain of small tiles falls through the scene and gathers into the next one
*rare · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Swarm wipe: a rain of small tiles falls through the scene and gathers into the next one
2. **Reference videos:** 029
3. **Timestamps:** 029 @ 46.90-47.37 (Thumbnail rain wipe; 0.47 s, ease-out)
4. **Description:** A cascade of photo tiles falls from the top through the current chart, which fades beneath them within 3 frames; the falling tiles then gather into the next scene's cloud. *When:* The next scene is built from many small items (a cloud of photos, data points): the items themselves carry the wipe.
5. **Animation sequence:** f0: tiles enter at the top → f1-3: chart fades under them → f4-14: tiles fill the stage and converge → f21: settled
6. **Duration / easing:** 0.47–0.7 (14–21 f30) s · ease-out
7. **Visual requirements:** Same tile atlas as the target cloud.
8. **Reproduction:** Remotion: per tile translateY from -H to target y with stagger by x (0–6 f), Easing.out(Easing.cubic); outgoing opacity 1->0 over 3 f.
9. **Implementation params:** `{"tileSizePx": [12, 20], "staggerFrames": 6, "outgoingFadeFrames": 3}`
   Basis: measured

### TRN-ORTHO-INSERT — Hard cut to a flat orthographic diagram and back
*rare · 1 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Hard cut to a flat orthographic diagram and back
2. **Reference videos:** 006
3. **Timestamps:** 006 @ 100.75-102.02 (Hard cut to a flat side-section diagram and back; 1.27 s, hard cuts)
4. **Description:** For one sentence the 3D perspective is replaced by a flat orthographic side elevation on black (plane line, inverted pillar, dimension bracket), then it cuts straight back to perspective. Both are true 1-frame cuts. *When:* One sentence needs a measured, flat diagram (dimensions, layers) inside a 3D journey. A deliberate exception to the no-hard-cut rule; the hard cut signals 'diagram mode'. For a metaphor aside use TRN-WHIP-INSERT-RETURN.
5. **Animation sequence:** cut in (luma 31 -> 17) → hold for the sentence (~1.27 s) → cut out (17 -> 31)
6. **Duration / easing:** 1.27 hold; cuts 0 s · hard cuts
7. **Visual requirements:** Orthographic camera of the same set.
8. **Reproduction:** Remotion/three: switch to an OrthographicCamera for the span; no transition.
9. **Implementation params:** `{"holdS": 1.27}`
   Basis: measured

## Diagrams & metaphors

### DIA-BAR-COUNT — Chart mark grows with a synced live counter (bar, span bar, line, disc)
*core · 12 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Chart mark grows with a synced live counter (bar, span bar, line, disc)
2. **Reference videos:** 001, 021, 035
3. **Timestamps:** 001 @ 110.43-112.13 (DIA-BAR-COUNT: Bar chart bars grow with synced live counters (expo-out) (Easing.out(Easing.exp), about 51 frames)); 021 @ 113.9–115.6 (DIA-SPAN-WIDTH-BAR: Bar width = time span, height = amount (expo-out)); 021 @ 9.5–12.2 (DIA-LINE-RIDER-CHART: Product rides the head of a price line (data-driven)); 035 @ 72.70-73.07 (DIA-YIELD-DISC-GROW: Yield disc grows with multiplier (expo-out (remaining x~0.6/frame)))
4. **Description:** A chart mark and its number move together from one progress value: bars rise from a shared baseline while their value labels ride the tops and count (winner white, loser dark grey, crown on the winner); a wide grey block for a 12-month loss vs a thin white bar shooting up for a 3-month profit; a line draws from real data with the product render riding its head and ghost copies left behind while the counter follows the raw data (dips included); a gold disc grows in area while 'about N times' counts expo-out inside it. *When:* Any spoken quantitative comparison or growth figure.
5. **Animation sequence:** baseline/axis present → mark grows with p = expo-out(frame) over ~51 f (bars) / 6-12 f (disc, span bar) → label = round(p*value) rides the mark → winner styling and crown land at the end → line variant: path draws with marker at head, counter = data[index]
6. **Duration / easing:** 0.37–2.7 s · Easing.out(Easing.exp) about 51 frames (default); expo-out remaining x0.6/frame (disc); data-driven (line rider)
7. **Visual requirements:** Bars ~90 px wide, winner #F2F2F2 with light vertical gradient, loser #4A4A4A; counter digits up to ~134 px; disc fill #896C22, label #EAD291.
8. **Reproduction:** Remotion: p = interpolate(f,[0,51],[0,1],{easing: Easing.out(Easing.exp), extrapolateRight:'clamp'}); height = p*maxH*(v/vmax); label = Math.round(p*v).toLocaleString() positioned at the bar top. Span bar: width from the time span, height expo-out. Line rider: strokeDashoffset with marker at getPointAtLength, ghost copies every N px at 25% opacity, counter = data[Math.floor(p*(n-1))]. Disc: r = sqrt(area*p).
9. **Implementation params:** `{"series": "[{label, value, colour}]", "durationFrames": 51, "easing": "expoOut", "format": "{n}", "winner": "index", "mark": "bar|span|line|disc"}`
   Basis: measured · Aliases: DIA-SPAN-WIDTH-BAR, DIA-LINE-RIDER-CHART, DIA-YIELD-DISC-GROW

### DIA-EXPLODED-LAYERS — Exploded layer stack with projection hairlines
*core · 8 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Exploded layer stack with projection hairlines
2. **Reference videos:** 002, 014
3. **Timestamps:** 002 @ 8.2-14.8 (DIA-EXPLODED-LAYERS: UI split into stacked 'what you see' / 'what you touch' layers with projection hairlines (ease-out lines, 1-frame column stagger)); 014 @ 17.1-19.7, 32.0-36.0, 60.7-63.1 (DIA-TEMPLATE-STACK: Dictionary as a stack of template layers (extrude ease-out; collapse ease-in))
4. **Description:** A flat object splits into stacked layers along depth so hidden structure becomes visible: the keyboard lifts and a second empty key grid appears below ('what you see' / 'what you touch'), hairlines drop from each visible key to its cell, cells brighten column by column. Template variant: the plane extrudes into many thin glass layers (one per dictionary word) with tag pills; a line floats through the stack and the best match lights and comes forward. *When:* 'There are two (or many) layers here' moments: UI vs touch map, data vs view, dictionary of templates.
5. **Animation sequence:** outline frame around the object (2 f) → layer B separates (translateY/Z) below layer A → hairlines drop with 1 f column stagger (f396-405) → lower layer cells brighten left to right → template variant: layers multiply upward ~20 f, tags pop 1-2 f stagger, camera cranes, match layer glows and comes forward
6. **Duration / easing:** 0.55–2.5 s · ease-out lines, 1-frame column stagger; extrude ease-out; collapse ease-in
7. **Visual requirements:** Two (or N) copies of the grid; 1 px white hairlines at ~40%; glass layers 1 px light outline, ~15% fill; small tag pills.
8. **Reproduction:** Remotion: layer B translateY(+H) (or CSS 3D translateZ(i*gap) with spring damping 200 and 2 f stagger); per-key <div> hairline scaleY 0 -> 1 with transform-origin top, delay = column index; cells opacity 0.2 -> 1 with the same stagger. Template: @remotion/three planes at z = i*gap, camera y interpolated for the crane.
9. **Implementation params:** `{"layers": "[{label, grid}]", "gap": "px", "hairlines": true, "staggerFrames": 1, "matchIndex": "optional"}`
   Basis: measured · Aliases: DIA-TEMPLATE-STACK

### DIA-NETWORK-PACKET-WIRES — Flow along wires: packets, codes or fluid travel a path
*core · 8 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Flow along wires: packets, codes or fluid travel a path
2. **Reference videos:** 019, 021, 022, 024, 033, 040
3. **Timestamps:** 019 @ 18.2-30.9 (DIA-NETWORK-PACKET-WIRES: Circuit-style wires with streaming packets (linear for traffic; ease-in-out for the routed node (est.))); 022 @ 15.40-16.67 (DIA-CIRCUIT-LOAD-CONNECT: Circuit wires to a load that powers on (descent ease-out; path follow near-linear; screen-on 2 frames)); 033 @ 32.40-35.40 (DIA-CHANNEL-DRAIN-FILL: Colour-coded fluids travel along a channel (near-linear travel)); 021 @ 92.0–97.3 (DIA-CONVEYOR-OUTPUT: Production lines as running conveyors; cuts make items fall (linear loop, ease-in fall)); 040 @ 24.60-26.90 (DIA-TRACE-CODE-HANDOFF: Codes ride a PCB trace from chip to chip (type linear; tracking pan ease-in-out (est.)))
4. **Description:** Movement through a system shown as things travelling along drawn paths at constant speed: green dots stream along orthogonal hairlines into a rack as ambient traffic while the protagonist packet (a larger white ring) takes its own route and flashes on arrival; hex rows ride a copper trace from chip to chip; a labelled electron turns a wire electric blue and powers on the load; colour-coded fluid slugs travel a channel; items loop on a conveyor and tumble off when production stops. *When:* Data transfer, current, instruction handoff, supply/production lines.
5. **Animation sequence:** paths draw with the set → ambient items loop at constant speed (phase-offset) → protagonist item follows its own route (ease-in-out) with camera tracking if long → arrival: target flashes / screen turns on / rows stack into the die and it tints → stop variant: speed -> 0, subset gets gravity + rotation and falls
6. **Duration / easing:** 0.5–12.7 (ambient loops run for the shot) s · linear for traffic; ease-in-out for the routed protagonist; falls ease-in
7. **Visual requirements:** SVG paths (grey hairlines, copper #C4743A traces, channels), dot sprites, mono code rows (#E7C46A), legend-coloured fluids (air blue #4878C8, rubber brown).
8. **Reproduction:** Remotion: each item p = ((frame*speed + phase) % len)/len, position = path.getPointAtLength(p*len); protagonist p = interpolate(frame,[a,b],[0,1],{easing: Easing.inOut(Easing.cubic)}); stroke colour lerp behind the head (wire turns blue); camera translateY follows the lead row with spring. Conveyor stop: set speed 0 at cue, items with index%3==0 get y += 0.5*g*t^2 and rotate.
9. **Implementation params:** `{"paths": "SVG path list", "speed": "px/frame", "itemCount": "int", "protagonist": "{path, startFrame, durationFrames}", "onArrive": "callback visual"}`
   Basis: mixed · Aliases: DIA-CIRCUIT-LOAD-CONNECT, DIA-TRACE-CODE-HANDOFF, DIA-INSTRUCTION-STREAM, DIA-CHANNEL-DRAIN-FILL, DIA-CONVEYOR-OUTPUT

### DIA-PAYLOAD-THREAD — Payload thread: one concrete object travels through every subsystem
*core · 6 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Payload thread: one concrete object travels through every subsystem
2. **Reference videos:** 019
3. **Timestamps:** 019 @ 8.0-86.0 (DIA-PAYLOAD-THREAD: One payload threaded through every subsystem (n/a))
4. **Description:** A single concrete, recognisable payload (a push notification card, a commit hash, a $20 payment, a deploy) is the protagonist of the whole reel. Each chapter shows what happens to that same object inside one subsystem: it becomes a git-graph node, rides wires into a rack, docks into a drive label, appears as the hash on replicas, as an event in a log, as a job in a runner. Identity is held by a constant visual signature (same hash text, avatar, branch name, colour). *When:* System-design and multi-step process reels (5-7 chapters) where abstract stages need one thing the viewer can follow. Decide the payload in the script before any scene is built.
5. **Animation sequence:** intro: payload shown as a real UI object (card / row / chip) with its identifying text legible → chapter n: payload shared-element transitions from its previous form into the new subsystem's form (node, chip, row, label) → inside a chapter it is the only fully saturated element; the rest of the system is greyed → recap: payload appears in every chapter miniature (see DIA-RECAP-ACCORDION)
6. **Duration / easing:** whole reel (78 s in 019); per–chapter appearance 0.3–1.0 s transitions s · shared-element moves ease-in-out cubic; docking ease-out; no springs with overshoot
7. **Visual requirements:** One data object with 2-4 distinctive fields (hash a3f9c1e, avatar, branch, amount) rendered in mono; a compact chip form, a card form and a row form of it.
8. **Reproduction:** Remotion: define `const payload = {hash:'a3f9c1e', author:'ines-okafor', branch:'main'}` once and pass it as props to every chapter scene (DRY). Build <PayloadChip/>, <PayloadCard/>, <PayloadRow/> sharing font (JetBrains Mono 22-28 px at 1080 W) and accent colour. Between scenes, measure the outgoing and incoming rects and interpolate x/y/scale over 10-14 f with Easing.inOut(Easing.cubic). Keep the payload at full saturation and grey everything else to ~35% opacity.
9. **Implementation params:** `{"payload": "{hash, author, label, amount}", "forms": ["chip", "card", "row", "node"], "accent": "brand colour", "transitionFrames": 12}`
   Basis: measured

### DIA-CROSS-SECTION-STACK — Persistent side-elevation cut-away set
*common · 7 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Persistent side-elevation cut-away set
2. **Reference videos:** 003, 037
3. **Timestamps:** 003 @ 0.0-12.5, 30.15-40.1, 51.05-57.6, 62.25-63.87, 68.57-72.6, 73.67-79.63 (DIA-CROSS-SECTION-STACK: Persistent side-elevation cut-away set (n/a)); 037 @ 41.20-45.80, 60.40-64.80 (DIA-STACKED-SECTION-COMPARE: Stacked same-scale cross-sections (new vs old mechanism) (n/a (layout); pivots ease-in-out (est.)))
4. **Description:** A magnified side cut-away of the product (glass, electrode pads, field arcs, sub-pixel strip, base layers) spans the full width and is the recurring home set. Each new subject (finger, stylus, glove, water, ions) drops into the same set and the layers react, so differences between subjects read as differences in one diagram. Compare variant: two same-scale cut-aways stacked vertically (new vs old mechanism) with a shared fingertip acting on each. *When:* 'How does X sense / work inside' explainers where several inputs or designs act on the same internal structure.
5. **Animation sequence:** set enters via push-up; footnote 'Magnified illustration' → subject drops in from top-left → layers react (field arcs bend, readouts change) → readout row reports values (see DIA-IN-WORLD-STAT) → compare: two sections at matched x-span, old one at 70% brightness; finger acts on each in turn
6. **Duration / easing:** set persists 5–13 s per visit; reactions 0.3–0.6 s s · subject entries ease-out; pivots ease-in-out
7. **Visual requirements:** Layered SVG/3D stack: glass sheet, electrode pads, gold field arcs (#F8E8B8 / #887848), RGB strip, base #0F1015; band at 0.55-0.75 H full width.
8. **Reproduction:** Remotion: one <CrossSection subject={...} readouts={[...]}/> component mounted once; subjects swap in as children, the stack never re-renders. Compare: two <CrossSection/> in a column with ~4% H gap; the inactive one filter brightness(0.7).
9. **Implementation params:** `{"layers": "ordered layer list", "subject": "component", "readouts": "number[]", "compare": "optional second design"}`
   Basis: mixed · Aliases: DIA-STACKED-SECTION-COMPARE

### DIA-UNIT-CHART — Unit chart: one mark = one unit (waffle, block bars, crowd, sample square, stripes, particles)
*common · 7 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Unit chart: one mark = one unit (waffle, block bars, crowd, sample square, stripes, particles)
2. **Reference videos:** 019, 021, 029, 032, 039, 044
3. **Timestamps:** 019 @ 94.57-96.0 (DIA-UNIT-BLOCK-BARS: Unit-block histogram with rolling total (ease-out (est.))); 029 @ 73.2-77.0 (DIA-VARIANCE-STRIPE-BAR: Variance stripe bar: kept vs dropped (est. ease-out)); 039 @ 35.7-50.4 (DIA-VIEWER-PARTICLE-RETENTION: Viewers as particles: retention field with END pile (counter accelerates (ease-in))); 021 @ 19.0–23.1 (DIA-WAFFLE-REGROUP-TALLY: Unit waffle regroups into owner rows with sweep tally (expo-out counter, linear sweep)); 032 @ 28.13-31.6 (DIA-RATIO-CROWD-LINEUP: Statistic staged as a lineup of identical figures (ease-in-out (est.)))
4. **Description:** Quantities are shown as countable identical marks so ratios read at a glance: a 10x10 waffle of product icons (1 icon = 1%) regroups into one row per owner with a light sweep and share count-up; month columns built from small red blocks (one per incident) under a drum-rolling total; a lineup of identical figures in doorways where the exceptions are dimmer ('1 in 4 feel nothing'); a graph-paper square with ten ringed events in 10,000 counting down as rings collapse; a bar of 512 thin stripes where the kept share fills colour; viewers as white particles drifting right with a retention curve and an END pile. *When:* Ratios, shares, rates ('N in 10,000'), incident counts, audience retention.
5. **Animation sequence:** grid/field of identical marks appears (wipe or stagger) → marks regroup, fill or highlight one unit per frame → a sweep or ring marks the subset being spoken → counter/total tracks the visible units → exceptions dim / collapse / turn colour
6. **Duration / easing:** 0.4–9.0 s · regroup spring/ease-in-out; counters expo-out or stepped; sweeps linear
7. **Visual requirements:** Small identical icons or blocks; one accent colour for the subset (red blocks, blue rings #4A9FE0, gold particles #C8A868); mono counters.
8. **Reproduction:** Remotion: compute per-unit layout for each state (grid, rows by owner) and spring between them (damping 200) with index stagger; blocks appear at start + i*1 f and total = visible count; rings array with per-ring kill frames, counter = remaining; stripes = flex row of N divs with width ~ value_i, fill colour for i < k; particles seeded: x = (t*speed + seed) mod width with dropout by retention curve.
9. **Implementation params:** `{"units": "int", "unitMeaning": "'1 icon = 1%'", "groups": "[{label, count, colour}]", "highlight": "subset", "counter": "format"}`
   Basis: mixed · Aliases: DIA-WAFFLE-REGROUP-TALLY, DIA-UNIT-BLOCK-BARS, DIA-RATIO-CROWD-LINEUP, DIA-RATE-SAMPLE-SQUARE, DIA-VARIANCE-STRIPE-BAR, DIA-VIEWER-PARTICLE-RETENTION

### DIA-TIMELINE-AXIS — Ticked axis with a sliding marker (timeline or value scale)
*common · 7 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Ticked axis with a sliding marker (timeline or value scale)
2. **Reference videos:** 001, 025, 026, 037, 039
3. **Timestamps:** 001 @ 44-48 (DIA-TIMELINE-AXIS: Tick timeline with a sliding marker and a span bracket (ease-in-out (est.))); 025 @ 4.23–7.80 (DIA-TIMELINE-NEWS-PIN: News cards rise and pin to a year timeline (ease-out)); 026 @ 88.0-90.5 (DIA-RETRY-TIMELINE: Retry timeline: red failures then green success (n/a)); 039 @ 8.9-10.0 (DIA-TRACK-RULE-FILE-LABELS: Timeline tracks labelled by the rule file that governs them (est.)); 037 @ 22.63-25.80 (DIA-THRESHOLD-SCALE-CROSS: Marker crosses a threshold tick on a labelled scale (slide near-linear; flash 1-frame attack ~8 f decay; cable travel ease-in))
4. **Description:** A horizontal ticked axis anchors time or value: a marker dot slides to the current value with a ring highlight and a bracket labels the span ('6 YEARS APART'); news cards rise one at a time and pin a thumbnail + amount at their year; red retry ticks drop at growing intervals then a tall green 200 bar; timeline tracks carry mono filename tags; a value dot slides along a Light / Medium / Firm scale and a reticle + bloom fires when it crosses the set tick. *When:* Generations, histories, retries/backoff, thresholds, any 'where on the scale is it'.
5. **Animation sequence:** axis draws with tick labels → marker slides (~18 f ease-in-out) / events drop in at their x → span bracket draws (pathLength) → threshold: label nearest the marker turns bold white; on crossing, ring scale 0.6 -> 1.4, opacity 1 -> 0 over 8 f + bloom → pins: card rises, scaled copy docks at its year
6. **Duration / easing:** 0.1–3.17 s · marker ease-in-out cubic; slide near-linear for thresholds; flash 1 f attack ~8 f decay; ticks scaleY spring
7. **Visual requirements:** 1 px grey axis, tick labels (years grey, gen numerals #F6CB44), marker dot with ring, bracket path; red #E03040 / green ticks for retries.
8. **Reproduction:** Remotion: x = scale(value); marker x interpolate over ~18 f Easing.inOut(Easing.cubic); bracket SVG path with pathLength draw; events as array with x = scale(t) and spring scaleY entrances; exponential spacing for retries (t_i = base*2^i); threshold crossing detected when x passes tickX -> mount reticle ring + radial bloom.
9. **Implementation params:** `{"domain": "[min,max]", "ticks": "[{value,label}]", "marker": "value keyframes", "events": "optional", "threshold": "optional value"}`
   Basis: mixed · Aliases: DIA-TIMELINE-NEWS-PIN, DIA-RETRY-TIMELINE, DIA-TRACK-RULE-FILE-LABELS, DIA-THRESHOLD-SCALE-CROSS

### DIA-PATH-DRAW-COMET — Path draws on led by a bright comet head
*common · 6 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Path draws on led by a bright comet head
2. **Reference videos:** 003, 014, 034
3. **Timestamps:** 014 @ 49.47-50.13 (DIA-PATH-DRAW-COMET: Polyline drawn with a bright ball head (ease-in-out per word (est.))); 034 @ 69-76, 85-92 (DIA-TRAJECTORY-TRAIL: Subject leaves a path trail (linear)); 003 @ 19.93-20.4 (DIA-LATTICE-TRACE: Grid rows trace in with comet heads, staggered (ease-out per row, ~2-frame (60 fps) stagger)); 034 @ 27.53-28.2, 67-76 (DIA-ECG-SPIKE-TRACE: Oscilloscope trace that spikes per pulse (linear draw, step spikes))
4. **Description:** A polyline draws on as a thick rounded stroke led by a bright dot, so the eye follows the path being made: a word's path through key centres, lattice rows tracing left to right with staggered comet heads, a moving subject leaving a trail on the ground, or an oscilloscope line that draws flat and spikes once per spoken 'pulse'. *When:* Swipe paths, routes, trajectories, signal traces, grid construction.
5. **Animation sequence:** head appears at first point → stroke extends segment by segment (per word ease-in-out / per row ease-out with 2 f stagger) → head rests on last point (or keeps moving with the subject) → ECG: flat line then a spike segment inserted at each cue frame
6. **Duration / easing:** 0.33–5.0 s · ease-in-out per word; ease-out per row; linear for trails and ECG
7. **Visual requirements:** Stroke ~10 px at 1080 W rounded caps; head = radial glow dot; per-word colour (#E1DEDB white, #C69C49 orange); lime ~#C8F088 for ECG; trails white ~50%.
8. **Reproduction:** Remotion: SVG path pathLength=1, strokeDashoffset = 1 - p with p = interpolate(...,{easing: Easing.inOut(Easing.cubic)}); head circle at path.getPointAtLength(p*total). Rows: delay i*2 f. Trail: path from the subject's sampled positions, dashoffset tied to frame. ECG: polyline points generated with spikes at cue frames, head at the newest point.
9. **Implementation params:** `{"points": "[x,y][]", "color": "per path", "strokePx": 10, "staggerFrames": 2, "spikesAt": "frames[] (ECG)"}`
   Basis: mixed · Aliases: DIA-LATTICE-TRACE, DIA-TRAJECTORY-TRAIL, DIA-ECG-SPIKE-TRACE

### DIA-SCALE-REFERENCE — Real-world scale reference (object over a familiar body part or thing)
*common · 6 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Real-world scale reference (object over a familiar body part or thing)
2. **Reference videos:** 001
3. **Timestamps:** 001 @ 22.0-22.7 (DIA-SCALE-REFERENCE: Real-world scale reference (object over a familiar body part) (n/a))
4. **Description:** An unfamiliar size is anchored by placing the object over a familiar reference (a die over a thumbnail photo) with black-pill dimension tags ('DIE · ABOUT 10 X 20 MM', 'THUMBNAIL · ABOUT 14 MM'). *When:* Any time a physical size is named (chips, sensors, particles).
5. **Animation sequence:** reference photo appears → object image placed at true relative scale → dimension tags pop in (each ~4 f) → hold ~0.7 s
6. **Duration / easing:** 0.7 s · tags ease-out pop
7. **Visual requirements:** Reference photo; object cut-out at correct relative scale; tags = white uppercase text on black pills.
8. **Reproduction:** Remotion: layered <Img/> with object width = refWidthPx * (objectMm / refMm); <DimTag/> component (black pill, 22 px tracked uppercase) springing in with 3 f stagger.
9. **Implementation params:** `{"object": "asset + mm", "reference": "asset + mm", "tags": "string[]"}`
   Basis: estimated

### DIA-SLOT-GRID-FILL — Empty outline slots shown up front, filled one by one as named
*common · 6 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Empty outline slots shown up front, filled one by one as named
2. **Reference videos:** 001
3. **Timestamps:** 001 @ 39.6-41.9, 72-79 (DIA-SLOT-GRID-FILL: Empty outline slots fill one by one with badges (ease-out per badge))
4. **Description:** A row or matrix of empty rounded outline boxes shows the full set up front (4 tiers, 3 brands x 3). Badges drop in as each one is named, and the active slot glows, so the viewer always knows how many are left. *When:* Lists, tiers, decoding a name part by part, any enumerated set.
5. **Animation sequence:** all empty slots visible (outline 1-2 px #3A3A3A, radius ~8 px) → on each name: badge drops in with blur spring into its slot → active slot glows; previous slots stay filled
6. **Duration / easing:** 2.3 for a full set; per badge ~0.3 s · ease-out per badge (drop-in blur spring)
7. **Visual requirements:** Slot outlines #3A3A3A radius 8 px; badges in the reel's token colours.
8. **Reproduction:** Remotion: render slots from data; each badge uses an OBJ drop-in-blur spring (translateY -40 -> 0, blur 8 -> 0, spring damping 200) at its word timestamp; active slot box-shadow glow.
9. **Implementation params:** `{"slots": "[{id, label, wordFrame}]", "layout": "row|grid"}`
   Basis: estimated

### DIA-FIELD-ARCS — Glowing field-line arcs that react to a conductor
*common · 5 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Glowing field-line arcs that react to a conductor
2. **Reference videos:** 003, 041
3. **Timestamps:** 003 @ 1.9-2.15, 25.75-26.23, 36.9-38.0, 62.6-63.0, 69.6-71 (DIA-FIELD-ARCS: Glowing field-line arcs that bend toward a conductor (ease-in-out)); 041 @ 12.8-13.93; 24.9-27.0; 72.5-78.4 (DIA-AC-POLARITY-FLIP: Alternating current shown as flipping pole marker and reversing flow (step (hard swaps)))
4. **Description:** Thin gold glowing arcs loop between neighbouring electrodes as a calm idle state. When a conductor approaches, arcs under it stretch upward and stream into it, brighter and denser; non-conductors leave them untouched. AC variant: arc direction, a tiny N/S tile and current dots flip every 3-4 frames, with a 'slowed down' disclosure. *When:* Any invisible field, charge or magnetic coupling (touch screens, wireless charging, induction).
5. **Animation sequence:** idle: arcs shimmer (dash offset crawl) → conductor nears: control points lean toward it, arcs lengthen → contact: arcs connect into conductor with bloom → AC variant: polarity swaps every 3.5 f, dot path direction reverses
6. **Duration / easing:** 0.3 reaction; AC loop 1.1 s · ease-in-out; AC uses hard steps
7. **Visual requirements:** SVG paths with additive glow, core #F8E8B8 / edge #887848 (or #EBD793 field gold, #B2693F copper current).
8. **Reproduction:** Remotion: arcs as quadratic SVG paths between electrode centres; control point y = base - h - k*proximity(conductor) interpolated with Easing.inOut(Easing.cubic) over 9 f; strokeDashoffset shimmer (frame*0.6); filter drop-shadow(0 0 6px #F8E8B8). AC: `const pol = Math.floor(frame/3.5)%2`; flip arrow markers and dot progress sign by pol.
9. **Implementation params:** `{"electrodes": "x positions", "conductor": "{x,y,isConductor}", "acPeriodFrames": 3.5}`
   Basis: mixed · Aliases: DIA-AC-POLARITY-FLIP

### DIA-VIDEO-WALL-SUBDIVIDE — Frame subdivides into an ever-denser wall of clips on word beats
*common · 5 reels · formats: F4-UI-PRODUCT-PROMO, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Frame subdivides into an ever-denser wall of clips on word beats
2. **Reference videos:** 007, 008, 009
3. **Timestamps:** 007 @ 18.07-19.97 (DIA-VIDEO-WALL-SUBDIVIDE: Frame subdivides into an ever-denser wall of clips (steps every 0.367 s)); 008 @ 18.27-18.93 (DIA-VIDEO-WALL-SUBDIVIDE: Single clip snaps into a growing wall of clips (hard steps (measured))); 009 @ 18.017-18.717 (DIA-VIDEO-WALL-SUBDIVIDE: Frame subdivides into more clip tiles on each beat (instant (1-frame swaps)))
4. **Description:** Abundance made literal: one full-bleed clip re-tiles instantly into 2x2, then 3x3, then ~4x4 gutterless 9:16 tiles that all keep playing, each split on a stressed word ('make' / 'many' / 'your'). Hard swaps, no tweening; the previous clip keeps a tile. *When:* 'As many as you want', variety, scale of output in product promos.
5. **Animation sequence:** full-bleed clip → word 1: hard swap to 2x2 → word 2: 3x3 → word 3: 4x4 → optional overlay panel enters over the wall
6. **Duration / easing:** 0.67–0.73 (steps every ~0.3–0.37 s) s · instant 1-frame swaps
7. **Visual requirements:** 9-16+ different short clips; tiles 540x960 / 360x640 / 270x480 at 1080x1920.
8. **Reproduction:** Remotion: n = [1,2,3,4][step] chosen by word-frame thresholds; CSS grid n x n, no gap; each cell <OffthreadVideo objectFit='cover'/>; keep clip 0 in cell 0 across steps.
9. **Implementation params:** `{"steps": [2, 3, 4], "stepFrames": "word frames", "clips": "src[]"}`
   Basis: measured

### DIA-REGION-TINT-LEGEND — Legend colour coding: regions or groups flood their legend colour when named
*common · 5 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Legend colour coding: regions or groups flood their legend colour when named
2. **Reference videos:** 012, 029, 031
3. **Timestamps:** 012 @ 29.9-34.0, 60.3 (DIA-REGION-TINT-LEGEND: Die regions tint in legend colours as they are named (fast fade per region)); 029 @ 48.3-52.5 (DIA-CLASS-SPLIT-CUT: Class colour frames + separating cut line (ease-out line draw)); 031 @ 12.27-14.73 (DIA-PLAYER-SLOT-ACTIVATE: Split-screen player slot activates (bar near-linear; activate 2-frame fade))
4. **Description:** A neutral diagram becomes coded on the voiceover: a lid wipe reveals a die-shot floorplan and each functional region floods its legend colour on its word (CPU purple, GPU green, memory gold) with a bracket label; thumbnails get class-coloured frames under a legend pill and a white cut line draws between the groups with an accuracy row; a dim split-screen viewport activates when its label turns from grey to its legend gold. Colours then persist for the rest of the reel. *When:* Introducing categories, components or players that later scenes will refer to by colour.
5. **Animation sequence:** neutral reveal (lid wipe 8 f with bright edge line) → on each name: region tint opacity 0 -> 0.8 over 4-6 f + bracket label → classes: frame recolour, groups separate, cut line draws left to right (~13 f) → legend row/pill updates → activate: viewport brightness 0.4 -> 1 and label colour grey -> legend over 2 f
6. **Duration / easing:** 0.2–2.5 s · fast fade per region; cut line ease-out
7. **Visual requirements:** Region masks; legend palette fixed per reel (e.g. purple #B888E8, green #88B828, gold #E8C858; orange #E87818 / blue #3898D0; P1 #3878D8 / P2 #D8A848).
8. **Reproduction:** Remotion: region masks over the base image; mix-blend colour layer per region with opacity interpolate over 4-6 f at its word timestamp; legend = a constant map {key: colour} imported everywhere (DRY). Cut line: strokeDashoffset or scaleX from the left over ~13 f Easing.out(Easing.cubic).
9. **Implementation params:** `{"legend": "{name: colour}", "regions": "[{name, mask, wordFrame}]", "persist": true}`
   Basis: mixed · Aliases: DIA-CLASS-SPLIT-CUT, DIA-PLAYER-SLOT-ACTIVATE

### DIA-FILL-TANK-LEVEL — Tank / gauge level: a container's fill shows a quantity (charge, load, freshness)
*common · 5 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Tank / gauge level: a container's fill shows a quantity (charge, load, freshness)
2. **Reference videos:** 016, 021, 038, 040, 042
3. **Timestamps:** 016 @ 4.40-11.8, 44.87-46.6 (DIA-LOAD-GAUGE: Vertical RAM gauge with traffic-light fill (ease-out (est.))); 042 @ 19.23-24.43, 32.5-34.5 (DIA-FILL-TANK-LEVEL: Battery as a two-colour particle tank (drain linear (est.), refill fast ease-out)); 038 @ 0.00-5.40, 74.5-81.3 (DIA-LIQUID-BATTERY-TANK: Battery as a glass tank of gold liquid (slosh = damped sine (est.), drain linear (est.))); 040 @ 54.37-59.0, 65.3-71.5 (DIA-GRANULE-RESERVE-DRAIN: Battery as granules with a gold reserve that drains (ease-in (est.))); 021 @ 31.0–39.0 (DIA-CELL-LEAK-REFILL: Capacitor cells as fluid tubes that leak and get refreshed (linear sweep, ease-out counter))
4. **Description:** A quantity is a fill level in a container wired to the device it powers: a glass tank of glittering gold particles drains as a ragged red front rises and the laptop screen goes black at zero; a glass tank of gold liquid sloshes when the phone is handled and drains as a particle arc into the phone; a tray of grey spent granules with a thin gold reserve strip drains top-down; a narrow vertical pill gauge fills per workload step and goes green -> yellow -> red with a red bloom; memory cells as tubes whose levels sag and snap full as a REFRESH head sweeps; a menubar battery % counts in step with where the ions sit in a lattice. *When:* Battery, RAM/load, charge, any 'how much is left' figure.
5. **Animation sequence:** container + wiring to the consumer → level changes: linear drain / step per workload / leak sag → colour thresholds (green <50%, yellow <85%, red) or red front rising → at zero: consumer goes dark; refill fast ease-out → slosh: surface damped sine kicked on gesture frames → refresh sweep: level = full when sweepX > tubeX
6. **Duration / easing:** 0.23–11.4 (often persistent across a section) s · drain linear; refill fast ease-out; gauge steps spring damping 200; slosh damped sine; refresh sweep linear
7. **Visual requirements:** Glass tank or pill track; gold fill #F3C239 / #D8A818 (or particle/granule texture); thresholds green ~#2ED573 / yellow ~#E0B030 / red ~#E03030; wires in gold.
8. **Reproduction:** Remotion: level(frame) is the single source; fill = clipPath inset(top%) or a masked layer whose boundary y = level (add noise for particle fronts); surface path y = level + A*sin(kx + wt)*exp(-t/tau) kicked on gesture frames; colour by threshold; consumer screen opacity keyed to level > 0; particle drain along a quadratic bezier with per-particle offset and fade.
9. **Implementation params:** `{"level": "0-1 keyframes", "fill": "liquid|particles|granules|solid", "thresholds": [0.5, 0.85], "consumer": "optional device", "slosh": "optional"}`
   Basis: mixed · Aliases: DIA-LIQUID-BATTERY-TANK, DIA-GRANULE-RESERVE-DRAIN, DIA-LOAD-GAUGE, DIA-CELL-LEAK-REFILL, DIA-LATTICE-LINKED-GAUGE

### DIA-VS-SPLIT — Colour-coded side-by-side compare with VS badge
*common · 5 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Colour-coded side-by-side compare with VS badge
2. **Reference videos:** 004, 038
3. **Timestamps:** 004 @ 21.0-24.9, 26.4-29.0 (DIA-VS-SPLIT: Colour-coded card pair with VS badge (ease-out pops, linear fades)); 038 @ 41.47-44.1 (DIA-BATTERY-COST-COMPARE: Twin batteries with component cost trees (stepped))
4. **Description:** Two cards (or two identical objects) side by side over a darkened set, a white circular VS badge on the seam and coloured tabs naming each side. Both play the same beat so the only variable is the one being compared; the winner's glow pulses. Cost variant: two identical battery icons (WAKE / RELOAD) with gold wire trees to the components each path uses; the expensive one drains in visible steps. *When:* A/B quality comparisons, two paths with different cost.
5. **Animation sequence:** first card in, second card fades in → VS badge pops on the seam (3 f) → side tabs fade in with 9 f stagger → content plays in sync → winner glow pulse / loser drains stepwise
6. **Duration / easing:** 0.65–0.7 s · ease-out pops, linear fades; drain stepped
7. **Visual requirements:** Pair spanning ~975 px; VS = 112 px white circle (#FDFDFD), black 900-weight 'VS'; side colours #F85865 / #4EDE9E; battery outline with striped gold fill.
8. **Reproduction:** Remotion: flex row with gap ~24 px; VS spring scale; tabs opacity with 9 f stagger. Battery: fill height = Math.floor(progress*steps)/steps; wires as SVG paths with strokeDashoffset, icons switch to gold stroke on their step.
9. **Implementation params:** `{"left": "content + label + colour", "right": "content + label + colour", "winner": "left|right", "drainSteps": "optional"}`
   Basis: measured · Aliases: DIA-BATTERY-COST-COMPARE

### DIA-HIDDEN-LAYER-OVERLAY — Invisible mechanism drawn as a glowing overlay on the real object
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Invisible mechanism drawn as a glowing overlay on the real object
2. **Reference videos:** 002, 014
3. **Timestamps:** 002 @ 0.0-5.8, 27.6-33.97, 41.97, 71.07 (DIA-HIDDEN-LAYER-OVERLAY: Invisible mechanism drawn as a glowing overlay on real UI, toggled on/off (linear fade off; on-switch can be a 3-frame flash + ripple)); 002 @ 31.2-33.07, 71.6 (DIA-ZONE-RESIZE: Target region swells while neighbours are squeezed (ease-out, no overshoot)); 014 @ 37.77-38.9 (DIA-KEY-DISTANCE-RAY: Distance rays on a key macro (rays 2 frames; whip 3 frames))
4. **Description:** The hidden system (touch zones, distance measurements) is drawn as warm translucent cells or rays over a faithful UI or macro. Toggling it off shows 'what you see', on shows 'what really happens'. State changes happen inside the overlay: the predicted zone swells ~1.8x while neighbours bow inward like a soft Voronoi; thin rays show how close a swipe came to each key centre. *When:* Explaining hidden logic behind familiar UI; myth-busts ('the keyboard isn't what it looks like').
5. **Animation sequence:** on: 3-frame flash + ripple, zones appear with % badges → off: badges fade 2 f, zones fade linearly over 6-8 f → resize: active cell outline + glow, grows with spring over 6 f; on 'squeezed' neighbours' edges bow → rays: thin lines appear in 2 f, then whip pan (3 f, blur 20px) to next key
6. **Duration / easing:** 0.17–1.1 s · linear fade off; spring damping 200 for resize (no overshoot); rays 2 f
7. **Visual requirements:** Exact UI layer + separate zone layer: rounded cells, fill gradient #E9A026 -> #F6B43D, hot #FAC75E, thin light outline, outer glow on #101010. Disclaimer footnote that zones are illustrative.
8. **Reproduction:** Remotion: two absolutely stacked layers; zone opacity = interpolate(frame,[a,a+8],[1,0]); mix-blend-mode screen; active cell box-shadow 0 0 24px rgba(246,180,61,.6). Resize: spring({damping: 200, durationInFrames: 6}) on the active cell's width/height; neighbours as SVG paths whose shared edge control points interpolate toward the active cell's new edge.
9. **Implementation params:** `{"zones": "[{id, rect, weight}]", "visible": "bool keyframes", "active": "zone id", "growth": 1.8}`
   Basis: measured · Aliases: DIA-ZONE-RESIZE, DIA-KEY-DISTANCE-RAY

### DIA-HIT-SIGNAL-TRAVEL — Causal signal chain: trigger -> signal travels a hairline -> effect (or blocked)
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Causal signal chain: trigger -> signal travels a hairline -> effect (or blocked)
2. **Reference videos:** 002, 044
3. **Timestamps:** 002 @ 16.8-17.37, 41.97-42.83 (DIA-HIT-SIGNAL-TRAVEL: Touch -> zone flash -> signal up a hairline -> key lights -> character typed (flash 3 frames, travel 3 frames ease-in-out, key glow decays)); 044 @ 76.83-78.2 (DIA-SANDBOX-PROBE-BLOCKED: Probe line from a cell hits the sandbox wall; capability card shows 'blocked' (line draw ease-out))
4. **Description:** Cause and effect made visible as a chain of short beats: a crosshair ring stays where the finger touched, the receiving zone flashes white, a dot travels up a connecting hairline, the visible key flashes and the letter appears. Blocked variant: a probe line travels from a cell toward a wall and stops with a small x, and a capability card drops in stating 'blocked'. *When:* Any 'when you do X, Y happens because Z' line; permission/sandbox boundaries (blocked).
5. **Animation sequence:** f0: crosshair ring at contact → f3-5: zone flash (3 f) → f9-11: dot travels hairline (3 f ease-in-out) → f13-17: target lights, output appears; glow decays → blocked: line draws 6 f, stops at wall, x scale-pops, status card translateY 12 px + fade over 4 f
6. **Duration / easing:** 0.3–0.57 s · flash 3 f, travel 3 f ease-in-out, decay ease-out; block line ease-out
7. **Visual requirements:** Crosshair ring (thin white circle + plus), white flash overlay, small glowing dot, 1 px hairlines; blocked: light-blue wall stroke, pink probe, red mono status.
8. **Reproduction:** Remotion: chain of <Sequence> blocks; dot y via interpolate over 3 f Easing.inOut(Easing.quad); key background interpolate #FFFFFF -> base over 8 f. Blocked: SVG line strokeDashoffset over 6 f ending at the wall intersection; x mark spring scale.
9. **Implementation params:** `{"steps": "[{target, frame}]", "travelFrames": 3, "outcome": "fires|blocked"}`
   Basis: measured · Aliases: DIA-SANDBOX-PROBE-BLOCKED

### DIA-TEARDOWN-SEQUENCE — Teardown: casing splits or parts come off to reveal the target component
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F5-MUSIC-TEMPLATE-DEMO*

1. **Name:** Teardown: casing splits or parts come off to reveal the target component
2. **Reference videos:** 021, 022
3. **Timestamps:** 021 @ 18.43–18.6 (DIA-TEARDOWN-SEQUENCE: Teardown (reused from video_022): heatspreader halves split apart to reveal the chip row (ease-in)); 022 @ 5.70-7.20 (DIA-TEARDOWN-SEQUENCE: Product teardown on white studio (screws gravity ease-in; panel fast ease-in; lift ease-out))
4. **Description:** Instead of an x-ray, the product is physically taken apart: screws spin out and fall, the bottom panel slides off fast, casing halves fly apart with blur, and the target component lifts toward camera while everything behind defocuses, setting up a dive into it. Ends with a leader label on the revealed part. *When:* Before explaining an internal component of a real device.
5. **Animation sequence:** slow push-in → screws unscrew + fall (gravity ease-in) / halves separate ±200 px with blur in 3-5 f → panel exits in ~5 f → target lifts toward camera, background defocuses → leader label 'MEMORY CHIP'
6. **Duration / easing:** 0.17–1.5 s · ease-in for falling/separating parts; lift ease-out
7. **Visual requirements:** Separable parts (screws, panel, board, pack, shell halves); white studio sweep #F0F0F2 or dark stage; contact shadow.
8. **Reproduction:** Remotion/Three.js: per-part keyframed transforms; halves translateY ±200 px with Easing.in(Easing.quad) over 5 f and motion blur proportional to velocity; DOF via BokehPass focused on the lifted part (or CSS blur on the background layer 0 -> 10 px).
9. **Implementation params:** `{"parts": "[{id, exitVector, startFrame}]", "target": "part id", "label": "string"}`
   Basis: measured

### DIA-ARC-TRANSFER — Arc transfer: an arc draws between two places and a labelled chip rides it
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Arc transfer: an arc draws between two places and a labelled chip rides it
2. **Reference videos:** 019, 026, 031
3. **Timestamps:** 019 @ 111.3-121.2 (DIA-LATENCY-ARC: Two-site latency arc (est.)); 026 @ 64.6-68.2 (DIA-LEDGER-ARC-TRANSFER: Double-entry arc transfer with zero-sum row (ease-in-out on the path)); 031 @ 15.6-17.2 (DIA-ROUTE-MAP-FASTFORWARD: Route map campaign fast-forward (per-hop ease-in-out (est.), label steps)); 026 @ 2.63-6.07 (DIA-GLOBE-TRANSACTION-ARCS: Globe with merchant nodes and currency arcs (linear accumulation))
4. **Description:** A curved arc connects two nodes (accounts, data centres, cities) and something rides it: an amount chip that lands and updates both rows (-$X / +$X, then '-$X + $X = $0.00'), votes travelling between two sites with the round-trip ms on the apex, player pins hopping waypoint to waypoint across a world map while a chapter label ticks, or many small arcs with currency tags accumulating over a globe. *When:* Transfers, replication, latency, journeys, global volume.
5. **Animation sequence:** arc draws (strokeDashoffset, ~6 f) → chip/pin travels the arc (ease-in-out, ~20 f) → landing updates both ends (rows, counters) → label on apex (ms, k of N) → fast-forward: hops every ~10 f with label stepping every 2.5 f → accumulate: a few arcs per frame, rim glow ramps
6. **Duration / easing:** 1.2–3.4 s · ease-in-out on the path; label steps; accumulation linear
7. **Visual requirements:** Dark account tiles / rack renders / dotted world map / earth render; thin white or blue (#5080E0) arcs; amount chip with avatar; mono ms label.
8. **Reproduction:** Remotion: quadratic SVG path between nodes with apex lifted 0.15-0.3 W; strokeDashoffset draw over 6 f; chip at path.getPointAtLength(p) with p eased in-out over 22 f; on landing frame swap row values and build the equation terms with 2 f blur-in. Globe: great-circle arcs over a sphere image, a few added per frame.
9. **Implementation params:** `{"from": "node", "to": "node", "label": "amount|ms|name", "hops": "optional waypoint list", "count": "1 or many"}`
   Basis: mixed · Aliases: DIA-LEDGER-ARC-TRANSFER, DIA-LATENCY-ARC, DIA-ROUTE-MAP-FASTFORWARD, DIA-GLOBE-TRANSACTION-ARCS

### DIA-CONVERGE-MERGE — Many items converge and merge into one (total, hero tag or key)
*common · 4 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Many items converge and merge into one (total, hero tag or key)
2. **Reference videos:** 025, 026, 037, 044
3. **Timestamps:** 026 @ 37.0-44.6 (DIA-KEY-CACHE-REPLAY: Idempotency key dedupe and cached replay (ease-out)); 025 @ 7.87–8.60 (DIA-MAP-FUNDS-CONVERGE: Amount tags converge on a map point while a total sums them (tags ease-in into the point, counter steps)); 044 @ 42.07-45.5 (DIA-ADDRESS-MERGE-BURST: Identical value tags merge into one hero tag, then burst into hundreds of map pins (merge ease-out (measured), pull-out ease-in-out (est.))); 044 @ 116.73-122.6 (DIA-FLOOD-STREAM-PILL: Flood of streams converges on a target with a tilted magnitude pill and ratio counter (streams linear; counter expo-out; collapse ease-out)); 037 @ 20.00-21.80 (DIA-READOUT-SUM-MERGE: Per-sensor readouts merge into one total (fast ease-in convergence (est.)))
4. **Description:** Several separate things fly to one point and become one: amount tags fly into a city while a big running total adds each one; identical IP tags merge with blur into one hero tag that then bursts into hundreds of map pins; duplicate request keys merge into one pill (dedupe); hundreds of thin streams build toward one target with a tilted magnitude pill and a ratio counter; per-sensor readouts slide together, overlap a frame and resolve into one larger total. *When:* Sums, aggregation, deduplication, anycast, DDoS-style magnitude, 'it all ends up in one place'.
5. **Animation sequence:** sources visible at their positions → converge: interpolate x/y (and scale -> 0 for absorbed tags) over 4-16 f, blur during motion → overlap 1-2 f → resolve into the single result (scale 1.6-2x, glow pulse) → optional: result bursts back out (pins) or a payoff object rises from the point
6. **Duration / easing:** 0.17–5.9 s · ease-in convergence (fast); merge ease-out; counters expo-out or stepped per arrival
7. **Visual requirements:** Source tags/readouts with mono values; a target point; result element at larger size; streams as additive pink lines (#F870B0) for the flood variant; crimson pill #780838/#B82858.
8. **Reproduction:** Remotion: each source interpolate x/y to target over 4-16 f with Easing.in(Easing.cubic) (readouts) or Easing.out(Easing.cubic) (tags), blur(0 -> 6px -> 0); crossfade to a total element scaled 1.6x; running total += value on each arrival frame and springs between sums. Flood: canvas lines from random edge points with additive blend, count grows with frame; pill rotate(-30deg); ratio counter expo-out over 6 f.
9. **Implementation params:** `{"sources": "[{xy, value}]", "target": "xy", "result": "sum|hero|dedupe", "afterBurst": "optional"}`
   Basis: mixed · Aliases: DIA-MAP-FUNDS-CONVERGE, DIA-ADDRESS-MERGE-BURST, DIA-KEY-CACHE-REPLAY, DIA-FLOOD-STREAM-PILL, DIA-READOUT-SUM-MERGE

### DIA-DATA-TOKEN-FLOW — Data table emits tokens that fly to their targets and transform
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Data table emits tokens that fly to their targets and transform
2. **Reference videos:** 002, 013
3. **Timestamps:** 002 @ 23.2-24.1, 26.0-27.47 (DIA-DATA-TOKEN-FLOW: Mono data table emits tokens that fly to UI targets and resolve into % badges (rows step; tokens ease-in-out (est.))); 013 @ 31.00–32.70 (DIA-CODE-BUILDS-WORLD: Typed code assembles the 3D set (keys ease-out per item, stagger ~1-2 frames (est.)))
4. **Description:** A mono data panel (filename title, rows typed one per frame) is the source; individual tokens lift out of their rows and fly to where they act in the scene, turning into a new form on arrival (% badges on keys). Code variant: an editor card types the scene's code and each finished line materialises its objects in the world beneath (keycaps rise as 'keys: 26' types). *When:* Showing that visible behaviour comes from data or code; 'the model looked up this word'.
5. **Animation sequence:** panel grows in (3 f) → rows type, 1 per frame (or a code line per beat) → tokens fly row -> target (ease-in-out, ~12 f) → arrival: badge scale-pop / object spring entrance keyed to the frame its line finishes
6. **Duration / easing:** 0.9–1.7 s · rows step; tokens ease-in-out; arrivals spring/ease-out with 1-2 f stagger
7. **Visual requirements:** Dark terminal panel #161616 with 1 px border, JetBrains Mono 14-16 px rows, grey counts, highlighted next letter; target objects in the scene.
8. **Reproduction:** Remotion: rows revealed by index <= frame - start; each token a <span> with interpolated x/y from its row rect to the target centre (Easing.inOut(Easing.cubic), 12 f); badge spring scale at arrival. Code variant: one timeline drives typed string length and per-object spring() entrances keyed to each line's finish frame.
9. **Implementation params:** `{"rows": "[{text, value, target}]", "rowFrames": 1, "flightFrames": 12, "arrivalForm": "badge|object"}`
   Basis: mixed · Aliases: DIA-CODE-BUILDS-WORLD

### DIA-BLACKBOX-SIGNER — Black-box transformer: inputs in one side, transformed output out the other
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Black-box transformer: inputs in one side, transformed output out the other
2. **Reference videos:** 025, 029, 040, 041
3. **Timestamps:** 025 @ 21.2–27.0, 53.7–60.6, 72–74, 97–102, 130–133 (DIA-BLACKBOX-SIGNER: Persistent process device: requests in, signed chips out, counter ticks (chips ease-out)); 041 @ 40.47-41.57 (DIA-RECTIFIER-CHIP: Chip macro converting a wave into steady flow (entry ease-out 3 f, loop)); 029 @ 4.03-7.3 (DIA-NN-FORWARD-PASS: Neural network forward pass panel (linear sweep, ease-out stream)); 025 @ 37.2–39.1 (DIA-DERIVATION-CHAIN: One-way derivation chain of mono panels (ease-out slides, linear typing)); 040 @ 46.97-47.17 (DIA-PADLOCK-CIPHER-SEAL: Padlock seals a payload, body scrambles hex (ease-out, no overshoot))
4. **Description:** A device or panel whose inside is not the point transforms what passes through it: request chips enter an HSM rack and signature chips exit while an LCD counter ticks; a sine wave enters a chip and a steady copper bar exits; input patches stream into a neural-net panel, columns glow in turn, an output column counts to the vector length; panels chain one-way with labelled arrows ('x G one way') and type their hex; a padlock drops over a payload and its body scrambles hex every 2 frames (unreadable). *When:* Hashing, signing, encryption, rectification, model inference, any 'X goes in, Y comes out' step.
5. **Animation sequence:** device/panel present (persistent across chapters if it is an anchor) → input enters left (chips spring along slots / patches stream / wave scrolls) → internal activity: column glow sweep, switches toggle every 4 f, counter ticks → output exits right or next panel unfolds below and types → seal variant: lock drops 3 f, shackle closes 3 f, hex scrambles every 2 f
6. **Duration / easing:** 0.2–5.0 s · chips ease-out; sweeps linear; panel slides ease-out; lock spring damping 200
7. **Visual requirements:** Device render or dark rounded panel, mono chips/values, labelled one-way arrows; silver padlock (#C9CDD2) with label plate.
8. **Reproduction:** Remotion: inputs and outputs as arrays of chips with x = slotX(frame - start_i) via spring; internal glow = per-column opacity keyed to frame; counters via interpolate or +1 per output. Chain: <Panel/> height spring + per-char hex reveal ~5 chars/frame. Seal: translateY spring({damping: 200}); body text = seeded random hex from Math.floor(frame/2).
9. **Implementation params:** `{"inputs": "chip list", "outputs": "chip list", "counter": "optional", "chain": "optional panel list", "scramble": "bool"}`
   Basis: mixed · Aliases: DIA-RECTIFIER-CHIP, DIA-NN-FORWARD-PASS, DIA-DERIVATION-CHAIN, DIA-PADLOCK-CIPHER-SEAL

### DIA-COUNT-POPULATE — Counter-synced populate: elements appear or light in lockstep with a counter
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Counter-synced populate: elements appear or light in lockstep with a counter
2. **Reference videos:** 006, 029, 034, 044
3. **Timestamps:** 006 @ 38.3-39.25 (DIA-DOUBLING-LIGHTUP: Doubling counter with cells lighting (stepped)); 029 @ 9.4-12.5 (DIA-AXIS-STARBURST: Dimension starburst with counter (est. accelerating count)); 044 @ 7.97-11.5 (DIA-GLOBE-CITY-COUNT: Globe grows out of a UI card, city lights pop with an expo-out city counter (counter expo-out (measured); globe scale ease-out (est.))); 034 @ 83.0-84.3 (DIA-SWARM-LEADER-RINGS: Leader ring + staggered follower rings (ease-out per ring)); 006 @ 104.5-112.1 (DIA-ROUND-STEPPER: Iteration stepper with skip-counted labels (stepped))
4. **Description:** A number and the things it counts grow together so the count is felt: qubit cells light while a big number doubles 1, 2, 4 ... 1,024 (old value ghosting up); rays multiply from one origin while 'N dimensions' climbs to 512, then collapse to three axes; orange city lights pop on a globe as a counter rolls expo-out to 330 and a '+' pops; rings pop over every follower in a swarm on the count word; an iterative algorithm compressed into skip-counted steps (ROUND 1, 2, 5, 10 ...) with a label pop and a bar that extends. *When:* Exponential growth, large counts, iterations, 'there are N of them'.
5. **Animation sequence:** origin / first element + counter at start value → count advances (doubling steps / expo-out / accelerating / skip-counted) → visible element count = f(counter) each frame → landing: final value, '+' or ring flourish → optional collapse back to a small set
6. **Duration / easing:** 0.37–3.1 s · stepped (doubling, rounds) | expo-out (globe) | accelerating ease-in (starburst); ring pops ease-out ~1 f stagger
7. **Visual requirements:** Bold counter (~70 px), elements as sprites (cells, rays, city dots #E87828, rings #FFFFFF hairline).
8. **Reproduction:** Remotion: value = interpolate(frame,[0,20],[from,to],{easing: Easing.out(Easing.exp)}) or 2^floor(t/step); render the first Math.round(value/to*N) elements; digit roll via translateY + opacity; rings: delay = i f, scale 0.8 -> 1.1, opacity 1 -> 0. Stepper: index = floor(t/0.45 s), label key change triggers scale 0.8 -> 1 over 3 f.
9. **Implementation params:** `{"from": 0, "to": "number", "curve": "expoOut|doubling|easeIn|steps", "elements": "sprite + positions", "steps": "optional explicit list"}`
   Basis: mixed · Aliases: DIA-DOUBLING-LIGHTUP, DIA-AXIS-STARBURST, DIA-GLOBE-CITY-COUNT, DIA-SWARM-LEADER-RINGS, DIA-ROUND-STEPPER

### DIA-ELAPSED-TIME-METER — Elapsed time made physical (draining prop, orbit clock, calendar fill / tear-off)
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Elapsed time made physical (draining prop, orbit clock, calendar fill / tear-off)
2. **Reference videos:** 024, 030, 040, 043
3. **Timestamps:** 030 @ 0-38 (DIA-PROP-TIME-METER: Persistent prop whose state shows elapsed time (stepwise (est.))); 040 @ 3.63-5.90 (DIA-DAYNIGHT-ORBIT-TIMER: Sun/moon orbit timer around a pinned location (orbit roughly linear; grade steps ~4 frames)); 024 @ 95.0-98.5 (DIA-CALENDAR-SPAN-FILL: Calendar days flood to show a time span (est. stepped)); 043 @ 83.53-86.30 (DIA-CALENDAR-TEAROFF-TALLY: Calendar days X'd at speed, months tear off onto a pile, step counter rolls (linear tally, ease-in page fall (~3 f)))
4. **Description:** Duration is shown by an object whose state changes with time instead of a clock readout: a coffee cup at the lower-left of every step drains and stops steaming; the sun then moon travel a circle track around a pinned city while a gold arc fills and the scene grade cycles day/sunset/night; calendar days fill yellow from a launch date while a counter advances; days get red X's at speed, months tear off onto a pile, a step counter rolls. *When:* 'It took N days', long durations compressed, a persistent progress clock across a tutorial.
5. **Animation sequence:** prop/calendar/track established → time advances: level drops step-wise / orbit angle linear / days fill or X ~2 per frame → secondary counter advances in sync → month tear: rotate -25 deg + fall ease-in over 4 f onto pile → end state: empty cup (refill bookend) / full arc / final count
6. **Duration / easing:** 2.3–38 (prop meter spans the reel) s · stepwise or linear (time is linear); tear-off ease-in ~3-4 f; grade steps ~4 f
7. **Visual requirements:** Maskable liquid prop with steam sprite; circle track with sun/moon sprites and gold arc #F2B53A; calendar grid with yellow fill #E8C13A or red X glyphs and month page sprites.
8. **Reproduction:** Remotion: drive everything from global frame. Cup: mask translateY = interpolate(frame,[0,end],[full,empty]), steam opacity tied to level > 0. Orbit: angle = interpolate(frame,[0,N],[a0,a1]); sun at centre + r*(cos, sin); elapsed arc via strokeDasharray; grade via crossfaded CSS filter layers. Calendar: daysFilled = floor(f*rate); page tear transform then park in a pile array.
9. **Implementation params:** `{"totalFrames": "int", "display": "cup|orbit|calendar|tearoff", "counter": "optional label + value range"}`
   Basis: mixed · Aliases: DIA-PROP-TIME-METER, DIA-DAYNIGHT-ORBIT-TIMER, DIA-CALENDAR-SPAN-FILL, DIA-CALENDAR-TEAROFF-TALLY

### DIA-ROLLING-WAVEFORM-TAPE — Scrolling tape under a fixed playhead
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Scrolling tape under a fixed playhead
2. **Reference videos:** 024, 025, 036
3. **Timestamps:** 036 @ 0.07-5.13, 9.27-10.83 (DIA-ROLLING-WAVEFORM-TAPE: Rolling waveform tape with erase box (linear scroll ~200 px/s (est.))); 024 @ 68.5-71.1 (DIA-FRAME-CADENCE-STRIP: Frame-rate comparison filmstrips (linear scroll)); 025 @ 83.3–105.3 (DIA-NONCE-TRACK: Sequence-number track with slot, counter and target match (coin ease-in, digit roll 2 f))
4. **Description:** A strip moves past a fixed write/read head at constant speed so time or sequence becomes position: a white waveform tape written at a right-edge playhead with each spoken word in mono, shredding inside a dashed ERASED box at the left edge; two numbered filmstrips scrolling under one playhead (every frame vs every 2nd frame) next to their devices; a number line that steps one place per event as a coin drops into the current slot and a 'next transaction' counter rolls +1. *When:* Audio buffers, frame rates, sequence numbers/nonces, anything continuous or ordered over time.
5. **Animation sequence:** tape/strip established with fixed playhead → constant linear scroll (~200 px/s) or one-step shift per event → new content written at the head (bars from audio, word labels alternating above/below) → left edge: content erased (fragments fall) / slot matches target
6. **Duration / easing:** 0.27–5.0 s · linear scroll; per-event step with coin ease-in and 2 f digit roll
7. **Visual requirements:** Waveform from VO audio, word timestamps, mono font on #111111; frame thumbnails with numbers; coin token and number line.
8. **Reproduction:** Remotion: translateX = -frame*speed; bars from useAudioData amplitudes; words placed at word.start*speed; clipPath at the erase box x with falling particles for bars crossing it. Cadence: second row index = floor(i/2). Step track: flex row translateX(-step*n) with ease-out, digit roll via translateY of a digit column.
9. **Implementation params:** `{"speedPxPerS": 200, "mode": "continuous|stepped", "rows": "1-2", "eraseAtX": "optional"}`
   Basis: mixed · Aliases: DIA-FRAME-CADENCE-STRIP, DIA-NONCE-TRACK

### DIA-IN-WORLD-STAT — Readout mounted on the object it measures
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F4-UI-PRODUCT-PROMO*

1. **Name:** Readout mounted on the object it measures
2. **Reference videos:** 003, 028, 039
3. **Timestamps:** 003 @ 30.2-40.1, 57, 62.7-63.4, 72 (DIA-NODE-READOUT-ROW: Mono value row under nodes, dipping values turn white (ease-out (decelerating steps))); 028 @ 17.2-29.4 (DIA-IN-WORLD-STAT: Payoff stat rendered inside the case's own world (expo-out (est.))); 039 @ 31.1-32.6 (DIA-TRACK-ZERO-TALLY: Track counters drum down to zero for each 'I don't' (ease-out))
4. **Description:** Numbers live on the thing they describe rather than on a separate card: a case study's views figure drum-rolls on a stadium jumbotron or a pill over a town grid in that creator's visual language; a row of mono values under each electrode sits at 100 in grey and affected nodes count down irregularly to new values and turn white, then a bracket groups them ('values illustrative'); counter pills on timeline tracks drum-roll from the real amount to 0 on each 'I don't'. *When:* Payoff stats, sensor readings, per-item counts.
5. **Animation sequence:** readout at rest value on its object → pulse runs along the row (optional) → count to target: expo-out drum roll starting ~3-5% below final / decelerating steps with jitter / roll to 0 in ~6-8 f → changed values turn white; unit blurs in on its word → bracket groups the changed values
6. **Duration / easing:** 0.3–0.5 s · expo-out / ease-out cubic (decelerating steps)
7. **Visual requirements:** Mono digits (cap height ~25 px for node rows), rest #9E9FA2, changed #F8F8F8; in-world surfaces (jumbotron #430009, pill, track header); gold counter pills #D8B868.
8. **Reproduction:** Remotion: value = interpolate(frame,[0,30],[from,to],{easing: Easing.out(Easing.cubic)}) + small per-node jitter (seeded) for sensor rows; colour switch when value != rest; digit columns blur while moving; mount on a plane in the scene (CSS 3D or three) so it inherits the camera.
9. **Implementation params:** `{"from": "number", "to": "number", "surface": "object anchor", "jitter": "optional", "unit": "string"}`
   Basis: measured · Aliases: DIA-NODE-READOUT-ROW, DIA-TRACK-ZERO-TALLY

### DIA-SPLIT-RACE — Race: two lanes or panes run at different speeds with paired counters
*common · 4 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY, F4-UI-PRODUCT-PROMO*

1. **Name:** Race: two lanes or panes run at different speeds with paired counters
2. **Reference videos:** 006, 016, 028
3. **Timestamps:** 006 @ 114.4-117.3 (DIA-SPLIT-RACE: Split-screen race with paired counters (counter expo-out)); 016 @ 32.53-35.6 (DIA-TRANSFER-SHUTTLE: Speed lanes: shuttle chips plus a big ratio counter (expo-out on counters (measured sequence))); 028 @ 27.2-29.13 (DIA-RACE-LANE-RANK: Neon race road ranking brands (ease-out (est.)))
4. **Description:** Speed or efficiency compared by running both at once: frame split vertically, classical method counts TRIES 0 to 500 expo-out while the quantum side sits at ROUND 25; two labelled lanes over a dimmed scene, the fast chip shuttling with a ghost trail while the slow one creeps, speed counters expo-count then a giant 'x450' ratio lands; a perspective neon road where competitor logos ride ahead with light trails while the subject falls back, recolours red and gets a 'LAST' pill. *When:* Speed comparisons, ranking, 'X times faster'.
5. **Animation sequence:** split or lanes appear with labels → both run: counters expo-out / chips move at their speed ratio → ratio or rank lands big (x144 -> x450, LAST pill) → losing side slides away or recolours
6. **Duration / easing:** 1.1–3.0 s · counters expo-out (500*(1-2^(-10t))); chip motion linear sawtooth; road ease-out
7. **Visual requirements:** Two clipped halves or hairline lanes; bold numerals (64 px speeds, ~149 px ratio); dimmed background (~14% luma); neon road with lane trails.
8. **Reproduction:** Remotion: two AbsoluteFills clipped to halves; counter = round(target*(1 - Math.pow(2, -10*t))); chip x = sawtooth(frame*speed_i) with 3-4 trail copies at decreasing opacity; road = 3D plane with vanishing point at 0.30 H, logos as billboards with animated z; tag spring pop.
9. **Implementation params:** `{"a": "{label, rate}", "b": "{label, rate}", "ratioLabel": "x450", "layout": "split|lanes|road"}`
   Basis: mixed · Aliases: DIA-TRANSFER-SHUTTLE, DIA-RACE-LANE-RANK

### DIA-LITERAL-METAPHOR-INSERT — Literal staging of a spoken line with props
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Literal staging of a spoken line with props
2. **Reference videos:** 005, 036
3. **Timestamps:** 005 @ 69.85-72.4 (DIA-LITERAL-METAPHOR-INSERT: Punchline as a literal object insert (static)); 036 @ 12.9-15.43 (DIA-OFFSTAGE-SPEECH-BUBBLE: Speech bubbles from off-frame speakers (est.))
4. **Description:** A joke, metaphor or imagined conversation in the voiceover is staged literally with objects: a held top-down insert of a bucket with exactly two fish for 'you already caught two', or speech bubbles with tails pointing off-frame where props stand in for the people talking. Exact counts and keywords echo the caption. *When:* Punchlines and figurative phrases; imagined dialogue that would otherwise need characters (never draw the characters).
5. **Animation sequence:** hard cut to a contrasting angle (top-down) → hold ~2.5 s with a 1-2% scale drift → caption keyword pill repeats the earlier keyword → bubble variant: bubble springs from its tail anchor, words type in by timestamp, reply bubble appears on the opposite side
6. **Duration / easing:** 2.5–2.55 hold s · static hold; bubbles spring scale from tail anchor
7. **Visual requirements:** Prop render matching the literal count; dark rounded speech bubbles with tails pointing off-frame.
8. **Reproduction:** Remotion: <Img> or 3D still at ~0.6 W, scale interpolate 1 -> 1.02 linear across the hold. Bubbles: spring({damping: 14, stiffness: 180}) scale 0 -> 1 with transformOrigin at the tail; reveal words with word timestamps; bubble fill #1C1C1E, text #F2F2F2 30 px.
9. **Implementation params:** `{"object": "prop with exact count", "holdS": 2.5, "bubbles": "[{side, words[]}]"}`
   Basis: mixed · Aliases: DIA-OFFSTAGE-SPEECH-BUBBLE

### DIA-ISO-STATION-LINE-HUB — Chapter map set the camera dives into (station line / iso TOC stack)
*common · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Chapter map set the camera dives into (station line / iso TOC stack)
2. **Reference videos:** 026, 043
3. **Timestamps:** 043 @ 14.5-16.6, 34.1-35.4, 59.8-61.9, 74.0-75.4, 92.4-93.9 (DIA-ISO-STATION-LINE-HUB: Isometric factory line with numbered stations as the chapter map (zoom ease-in, 4-6 f blur dissolve)); 026 @ 0.00-0.80 (DIA-ISO-STACK-TOC: Brand icon explodes into iso architecture stack (ease-out))
4. **Description:** One isometric set summarises the whole reel's structure and is revisited at each chapter: a factory line of numbered stations 01-05, or a brand icon that explodes into an isometric stack of subsystem layers with mono leader labels. At 'Step N' the camera zooms to station N (or layer N) and dissolves into that chapter. *When:* Multi-step processes and system architectures with 4-7 chapters; introduce on 'five steps' / the overview line.
5. **Animation sequence:** intro: full set, dark, all stations visible (or icon tilts flat, floor ripple, block splits into layers that rise with labels, f0-24) → chapter N: zoom 1 -> 2.5 toward station N centre, blur in last 3 f, 4-6 f blur dissolve into the chapter → between chapters: return to the hub, previous stations dimmed, current lit in its accent → optional: token laps stations (~0.8 s per lap)
6. **Duration / easing:** 0.8–1.5 per visit s · zoom ease-in; layer rise ease-out staggered springs
7. **Visual requirements:** Iso render of N stations with big station numbers, light (#FAFAFA) and dark (#101010) variants; per-station accent colour; mono labels on SVG leaders.
8. **Reproduction:** Remotion: <FactoryLine activeStation={n} theme={...}/> as one SVG/3D set. Camera = transform on a wrapper: scale interpolate 1 -> 2.5 toward station centre over 14 f Easing.in(Easing.cubic) with blur(0 -> 8px) in the last 3 f. Iso stack: CSS 3D rotateX(60deg) rotateZ(-45deg), layers translateZ = i*gap via spring({damping: 200}) with 2 f stagger, labels blur in on SVG leaders.
9. **Implementation params:** `{"stations": "[{n, label, accent}]", "active": "index", "theme": "light|dark", "zoom": 2.5}`
   Basis: mixed · Aliases: DIA-ISO-STACK-TOC

### DIA-COMPARE-EQUATION-TILES — Equation or phrase built from tiles that blur in on spoken words
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Equation or phrase built from tiles that blur in on spoken words
2. **Reference videos:** 014, 019, 025
3. **Timestamps:** 019 @ 104.33-105.9 (DIA-COMPARE-EQUATION-TILES: Comparison equation built from tiles (ease-out)); 025 @ 41–46 (DIA-FORMULA-TERM-BUILD: Formula whose terms receive values flown in from source cards (ease-in-out (est.))); 014 @ 55.67-56.90 (DIA-CONTEXT-CHIPS: Context words as key-cap chips (~2-frame stagger, 3-frame fade each))
4. **Description:** An argument is assembled left to right as tiles: the hero stat shrinks into a tile and slides left, an operator glyph and comparison tiles blur in one by one on the spoken words ([17.9 billion] > [2024] + [2025]). Formula variant: a typeset equation whose terms receive values flown in from source cards and recolour green, then the result prints. Context variant: surrounding words appear as key-cap chips and swap to another context to show context choosing the output. *When:* Comparisons and calculations stated in the voiceover; showing which inputs feed a formula.
5. **Animation sequence:** hero shrinks into tile + slides (4 f) → operator blurs in → each tile blur(8px -> 0) + opacity over 4 f at its word frame (chips 2 f stagger, 3 f fade) → formula: value token flies into its term, term recolours green → result panel prints
6. **Duration / easing:** 0.17–3.0 s · ease-out (no overshoot); token flights ease-in-out
7. **Visual requirements:** Mono numerals on dark tiles; KaTeX equation for formulas; rounded grey key-cap chips with 1 px light rim (~30 px text).
8. **Reproduction:** Remotion: flex row; each item gets filter blur(8px -> 0) and opacity 0 -> 1 over 4 f starting at its word timestamp. Formula: KaTeX render with per-term <span> refs; tokens interpolate from source card to term rect; term colour -> #2FD06A on arrival.
9. **Implementation params:** `{"items": "[{text, kind: value|operator, wordFrame}]", "source": "optional card per term"}`
   Basis: mixed · Aliases: DIA-FORMULA-TERM-BUILD, DIA-CONTEXT-CHIPS

### DIA-SCALE-ZOOM-INSET — Scale change via projection hairlines: magnify a region or shrink to a sliver
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Scale change via projection hairlines: magnify a region or shrink to a sliver
2. **Reference videos:** 026, 029, 036
3. **Timestamps:** 029 @ 45.9-46.9 (DIA-INSET-ZOOM-WINDOW: Rectangular inset zoom on a tiny chart region (est. ease-out)); 026 @ 82.7-83.8 (DIA-NESTED-TIMESCALE-ZOOM: Nested time-scale bars (year -> minute) (ease-out)); 036 @ 90.27-91.2 (DIA-WINDOW-TO-TIMELINE-SLIVER: Live window zooms out into a sliver of the day (ease-in-out (est.)))
4. **Description:** Moving between scales without a cut: a dark inset rectangle opens over a chart with leader lines from a tiny x-axis region and shows magnified bars, one highlighted red; a segmented year bar projects hairlines from one tick to a new full-width day bar below, then hour, then minute, the last filling red to the downtime budget; a live buffer row shrinks into the 'now' end-cap of a ONE DAY axis to show how small it is. *When:* Tiny shares, nested time units (99.99% uptime), 'how small is this really'.
5. **Animation sequence:** anchor region highlighted on the source → projection lines (trapezoid) draw 2 f → new scale opens: inset scales from 0 at the anchor / next bar fills segments 4 f → repeat per level (~8 f per level) → accent fill on the final level (red) → shrink variant: row scales/translates into the end-cap, axis fades in, pins spring in
6. **Duration / easing:** 0.27–1.1 s · ease-out (zoom-in); ease-in-out (shrink)
7. **Visual requirements:** Grey segmented bars, mono unit labels, trapezoid projection hairlines, red accent #E01E4A; dark inset panel ~230x200 px.
8. **Reproduction:** Remotion: levels array, each <Sequence> offset 8 f: trapezoid SVG polygon from tick [x0,x1] to full width [0,W] opacity 0 -> 0.4 over 2 f, segments scaleX fill over 4 f. Inset: rect scale 0 -> 1 from the anchor point with Easing.out(Easing.cubic), contents rendered with their own y scale. Shrink: interpolate the row's rect to the end-cap rect.
9. **Implementation params:** `{"levels": "[{label, segments, focusSegment}]", "framesPerLevel": 8, "accent": "#E01E4A", "direction": "in|out"}`
   Basis: mixed · Aliases: DIA-INSET-ZOOM-WINDOW, DIA-NESTED-TIMESCALE-ZOOM, DIA-WINDOW-TO-TIMELINE-SLIVER

### DIA-DIMENSION-CALLOUT — Measurement bracket with expo-out counter (and red overflow equation)
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Measurement bracket with expo-out counter (and red overflow equation)
2. **Reference videos:** 002
3. **Timestamps:** 002 @ 36.2, 51.23-55.6 (DIA-DIMENSION-CALLOUT: Measurement bracket with expo-out px counter (and red overflow equation) (expo-out (per-frame steps shrink ~0.88x)))
4. **Description:** A dimension bracket grows beside a UI element while its label counts up in px and lands on the spoken number. Overflow variant: unit boxes are laid along a row; those past the container edge turn red and an equation 'N x size = total' explains the overflow. *When:* Sizes, widths, budgets that exceed a container.
5. **Animation sequence:** bracket starts at 0 length → length and number share one expo-out progress (steps shrink ~0.88x per frame) → lands on the spoken value → overflow: unit boxes laid out, out-of-bounds turn #DF3644, equation builds
6. **Duration / easing:** 0.67 s · expo-out (per-frame steps shrink ~0.88x)
7. **Visual requirements:** Bold white number + small grey 'px' unit; bracket hairline; red #DF3644 for overflow.
8. **Reproduction:** Remotion: value = target*(1 - Math.pow(0.88, f)); bracket length = value*pxPerUnit; Math.round for display. Overflow: boxes map with x = i*size, colour red when x + size > containerW.
9. **Implementation params:** `{"target": "number", "unit": "px", "decay": 0.88, "container": "optional width for overflow"}`
   Basis: measured

### DIA-CAPACITY-DESK — Capacity container: grid fills, overflows, compresses, pages out, reserves or scales out
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Capacity container: grid fills, overflows, compresses, pages out, reserves or scales out
2. **Reference videos:** 016, 026, 044
3. **Timestamps:** 016 @ 15.8-50.0 (DIA-CAPACITY-DESK: Memory as a desk: capacity grid, ruler and traffic-light fill (cards ease-out drop; bar fill ease-out (est.))); 016 @ 29.83-30.90, 37.2 (DIA-DRAWER-PAGING: Drawer slides out of the desk and items file into it (ease-out)); 016 @ 28.03-28.73 (DIA-COMPRESS-PACK: Idle items frost and squeeze into a packed block (linear frost, ease-in-out pack (est.))); 044 @ 62.07-63.2 (DIA-LAYER-STRIP-REPACK: Duplicated layers strip off as streaks; bare items repack into a dense grid (streaks ease-out, repack ease-in-out (measured frames, curve est.))); 026 @ 115.9-118.0 (DIA-RESERVED-CAPACITY: Reserved capacity slice with rate counters (n/a))
4. **Description:** Capacity is a grid of equal cells (1 square = 256 MB) with a ruler and a traffic-light fill bar. Items are cards that occupy cells; when it is full the next card overhangs the edge (red underline on the limit). Operations on the same set: idle items frost grey and squeeze into a 'COMPRESSED' block; a drawer slides out under the desk and thumbnails file into it (paging to disk); duplicated layers strip off as streaks and the bare items repack into a denser grid; a slice of capacity is tinted and reserved while low-priority requests get red reject tags; a hot shard glows red and a new rack slides in taking half the key range. *When:* Memory, storage, servers, quotas, multi-tenancy: anything with a limit and strategies for running out.
5. **Animation sequence:** grid revealed, ruler labels blur in (3 f stagger) → items drop into cells (ease-out), bar fills and recolours → overflow: card slides past the edge and overhangs → compress: grayscale + 60% opacity, then scale ~0.5 into a packed block + tag → page out: drawer slides out 4 f, thumbnails drop in 3 f stagger, bar drops a colour → strip/repack: rows fly off at ~30 deg with blur, names interpolate to a tighter grid → reserve: slice tint + reject tags; scale-out: new unit slides in, routing table rewrites
6. **Duration / easing:** 0.4–5.4 per operation; set persists ~35 s in 016 s · cards ease-out drop; bar fill ease-out; pack ease-in-out; streaks ease-out; drawer spring
7. **Visual requirements:** 3/4-view grid surface (CSS 3D rotateX ~50 deg, 4x4), mono 0-4 GB ruler, cards for items, frosted variant, drawer part, red status tags.
8. **Reproduction:** Remotion: CSS 3D plane with a CSS grid; cards absolutely placed by cell index; bar width = used/total, colour by threshold (<50% green, <85% yellow, else red). Compress: filter grayscale(1) + opacity 0.6, then interpolate each card to a packed slot at scale 0.5. Strip: rows translate + rotate(-25deg) + blur ~ velocity. Drawer: translateY spring; thumbnails Sequence offset 3 f. Reserve: overlay rect on the last N cells. Scale-out: new rack spring from x+300, table rows as state.
9. **Implementation params:** `{"cells": 16, "cellUnit": "256 MB", "items": "[{id, cells, state}]", "ops": "fill|overflow|compress|page|strip|reserve|scaleOut"}`
   Basis: mixed · Aliases: DIA-DRAWER-PAGING, DIA-COMPRESS-PACK, DIA-LAYER-STRIP-REPACK, DIA-RESERVED-CAPACITY, DIA-SHARD-SPLIT

### DIA-RING-BUFFER-SLOTS — Ordered store: slots/stack with write pointer; append, reflow, evict or overwrite
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Ordered store: slots/stack with write pointer; append, reflow, evict or overwrite
2. **Reference videos:** 025, 036, 038
3. **Timestamps:** 036 @ 18.0-35.6, 38.9-44, 66.97-70.9, 85.6-90.3 (DIA-RING-BUFFER-SLOTS: Ring-buffer slot row with write pointer (ease-in collapse (est.), step pointer ~2-3 f/slot)); 036 @ 52.3-57.0 (DIA-PHONEME-NEAR-MISS: Syllable tiles over near-miss words (est.)); 038 @ 51.63-59.93 (DIA-SHELF-QUEUE-EVICT: Memory shelf with oldest-first eviction (exit ease-in, reflow ease-out (est.))); 025 @ 52–53.7 (DIA-BLOCK-STACK-APPEND: Block slams onto a chain stack with vertical blur (ease-out, no overshoot))
4. **Description:** A fixed or growing ordered store makes retention rules visible: six addressed slots with a write pointer and a loop-back bracket, where the oldest slot brightens, its word glitches and its waveform collapses before being overwritten; app cards on a shelf ordered by age, a new card enters right, the row reflows and the oldest tilts and flies out left; dashed syllable tiles over near-miss words fill blue on a false match; a new block slams onto a chain stack with heavy vertical blur in ~3 frames, pushing the stack down. *When:* Buffers, caches, queues, logs, blockchains, LRU eviction, wake-word listening.
5. **Animation sequence:** store shown with addresses / ages → write pointer steps one slot (~2-3 f per slot) or new item enters → oldest slot brightens -> glitch -> collapse (scaleY) -> empty -> greys up for write → evict: oldest rotates -25 deg, translateX -300 px with blur while others slide → append: block drops from -120 px in 3 f with velocity blur, siblings shift one row → match: slot fills blue with 2 f stagger
6. **Duration / easing:** 0.1–0.4 per operation s · collapse ease-in; pointer steps; exit ease-in, reflow ease-out; append ease-out no overshoot
7. **Visual requirements:** Dark slot cards #121316 with 1 px outline, mono addresses (0x00-0x05), waveform glyphs #DFDFDD, blue #3878E8 for matched/sent; block cards with height/tx/hash.
8. **Reproduction:** Remotion: array of slot components keyed by writeIndex = floor(frame/stepFrames) % n; collapse via scaleY interpolate; pointer translateX = writeIndex*slotW; reflow: each card x from its index via spring; evicted card rotate(-25deg) translateX(-300px) blur(8px). Append: translateY from -120 px with blur proportional to velocity over 3 f.
9. **Implementation params:** `{"capacity": "int or growing", "policy": "ring|fifo|stack", "stepFrames": 3, "items": "[{label, glyph}]"}`
   Basis: mixed · Aliases: DIA-SHELF-QUEUE-EVICT, DIA-PHONEME-NEAR-MISS, DIA-BLOCK-STACK-APPEND

### DIA-TILE-FLIP-WAVE — Grid cells change state in a sweeping wave
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Grid cells change state in a sweeping wave
2. **Reference videos:** 024, 038, 043
3. **Timestamps:** 038 @ 19.8-24.4, 33.7-38.0 (DIA-MEMORY-BITMAP-STATE: Memory slot as a dot-matrix of the app's exact state (resolve ease-in-out (est.), sweep ease-in-out (est.))); 024 @ 58.27-59.63 (DIA-TILE-FLIP-WAVE: Tile grid flips state in a diagonal wave synced to a counter (linear; counter +614/frame)); 043 @ 45.30-45.73 (DIA-STEP-REPEAT-EXPOSE: Step-and-repeat exposure: slide, flash, imprint (2 f whip, 1 f flash, ~3 f decay))
4. **Description:** A grid converts from one state to another cell by cell along a sweep so the process reads as progress: dark tiles flip to green Metal tiles in a diagonal wave from top-left while a big counter counts linearly (two stay dark for the remainder); a memory slot's random grey bits resolve into a halftone of the app's exact frozen frame, and closing erases it with a soft-edged sweep; a wafer field whips one die-width sideways in 2 frames, a lit square flashes, and the circuit pattern imprints there, every 5 frames. *When:* Conversion, porting, saving/restoring state, repeated manufacturing steps.
5. **Animation sequence:** grid covers the area → wave front advances: delay = (r + c)*k → each cell flips (scaleY 1 -> 0 -> 1, sprite swaps at midpoint) / dot brightness mixes to the image → counter tracks converted cells → erase: feathered gradient mask sweeps left to right → step-repeat: slide 2 f, flash 1 f, decay 3 f, repeat every 5 f
6. **Duration / easing:** 0.3–1.36 s · linear wave; flips ease-in-out; sweep ease-in-out; flash 1 f attack 3 f decay
7. **Visual requirements:** Tile sprite in two states; dot grid (#C8C8D8 / #282828) + screenshot to threshold; coated wafer texture with lilac-white light square.
8. **Reproduction:** Remotion: for tile (r,c) t0 = start + (r+c)*k; scaleY = |cos(pi*clamp((f - t0)/6))|, swap sprite when past midpoint; counter = round(interpolate(f,[start,end],[0,total])) linear. Bitmap: canvas grid, brightness = mix(random, halftone(img), progress with diagonal stagger); wipe = mask linear-gradient with animated x. Step-repeat: i = floor(f/5), translateX -i*fieldW with 2 f ease, flash opacity 1 -> 0 over 3 f.
9. **Implementation params:** `{"rows": "int", "cols": "int", "k": "frames per diagonal", "from": "state A", "to": "state B", "counter": "optional"}`
   Basis: mixed · Aliases: DIA-MEMORY-BITMAP-STATE, DIA-STEP-REPEAT-EXPOSE

### DIA-QUORUM-TALLY — Row of members stamped valid / voting with a k-of-N counter
*common · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Row of members stamped valid / voting with a k-of-N counter
2. **Reference videos:** 019, 025
3. **Timestamps:** 019 @ 42.6-43.5 (DIA-QUORUM-TALLY: Replica quorum vote (votes irregular (8 then 6 frames apart))); 025 @ 47–56, 75–77, 131–133 (DIA-VERIFY-DEVICE-ROW: Row of devices stamping valid/invalid chips (ease-out pops))
4. **Description:** Agreement across many parties: N replica rows receive green checks in non-sequential order while a 'k of N' header counter rolls up; at majority the old hash rolls out and every row updates top to bottom. Verify variant: laptop, phone and servers each get a green 'valid' chip in a stagger; flipping one digit (0 -> 1, red) turns every chip red 'invalid'. *When:* Consensus, replication, signature verification, 'everyone checks independently'.
5. **Animation sequence:** members listed with current value → checks/chips land irregularly (8 then 6 f apart) or 2-3 f stagger → counter rolls per vote → majority: rows update with 1 f stagger → invalidate: one red digit flip, all chips recolour red
6. **Duration / easing:** 0.7–1.0 s · votes irregular; chips ease-out pops; digit roll 2 f
7. **Visual requirements:** Rack rows / device renders with mono hash text, check icon, green/red status chips.
8. **Reproduction:** Remotion: array of vote frames; counter via vertical digit roll; on majority map rows with delay i*1 f; chips spring pop with 2-3 f stagger; invalid state recolours with 2 f stagger.
9. **Implementation params:** `{"members": "[{label, value}]", "votes": "frames[]", "quorum": "k", "invalidateFrame": "optional"}`
   Basis: mixed · Aliases: DIA-VERIFY-DEVICE-ROW

### DIA-SOURCE-IN-WORLD — Cited source brought into the diagram world
*common · 3 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Cited source brought into the diagram world
2. **Reference videos:** 014, 032, 036
3. **Timestamps:** 032 @ 21.67-24.6 (DIA-IN-WORLD-ARCHIVE-WALL: Historical source hung on the set wall (pan ease-out (est.), labels 2-frame blur-in)); 014 @ 44.13-45.2 (DIA-SOURCE-FIGURE-TRACE: Explainer line traced over a source figure (est. ease-out)); 036 @ 59.07-59.9 (DIA-CITED-TABLE-TALLY: Cited phrase expands into its table and total (expo-out counter (remaining x0.7 per frame)))
4. **Description:** Instead of a detached citation card, the source becomes part of the scene: the discoverer's portrait and paper hang as framed pictures on the set's own wall and the camera trucks over with leader labels (name, life dates, year); the reel's own gold glowing trail is drawn over the original figure in the paper; a highlighted paper phrase expands into a white table card whose rows tick in while a mono total counts expo-out to the cited figure. *When:* History beats, citations, 'according to the study'.
5. **Animation sequence:** source appears in-world (frame on wall / paper figure / highlighted phrase) → camera truck ~18 f ease-out or card pushes in from the right → labels blur in 2 f on their words / trail draws over the figure / rows reveal every 2 f → total counts expo-out (remaining x0.7 per frame) and locks; SUM row
6. **Duration / easing:** 0.2–2.9 s · pan ease-out cubic; labels 2 f blur-in; counter expo-out
7. **Visual requirements:** Archival textures in the 3D set; tracked uppercase labels ~24 px; white card #FFFFFF with #111 text; mono total.
8. **Reproduction:** Remotion: camera x interpolate Easing.out(Easing.cubic) over 18 f; reuse a leader-callout component with startFrame per word; trail = SVG path over the image with strokeDashoffset; table value = target*(1 - Math.pow(0.7, frame)), rows revealed every 2 f.
9. **Implementation params:** `{"source": "image|paper|table", "labels": "[{text, wordFrame}]", "total": "optional"}`
   Basis: mixed · Aliases: DIA-IN-WORLD-ARCHIVE-WALL, DIA-SOURCE-FIGURE-TRACE, DIA-CITED-TABLE-TALLY

### DIA-RECAP-ACCORDION — Chapter recap accordion with scene miniatures
*common · 3 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Chapter recap accordion with scene miniatures
2. **Reference videos:** 019, 026
3. **Timestamps:** 019 @ 87.13-94.0 (DIA-RECAP-ACCORDION: Chapter recap accordion with scene thumbnails (ease-out (est.))); 026 @ 118.07-127.9 (DIA-RECAP-ACCORDION: Recap accordion of chapter miniatures (ease-out))
4. **Description:** At the end, chapter rows drop in (tilted then flattening, or cascading down from the chapter rail). On each recap clause the matching row expands to show a live miniature of that chapter's hero visual with an outline, then compresses to a header + thumbnail as the next expands. A vertical dot timeline runs down the left. *When:* Recaps of chapter-flip explainers (F2), 4-6 chapters.
5. **Animation sequence:** rows drop in with perspective tilt -> flat (5 f) or cascade unfold ~1 f stagger → previous scene docks as the first thumbnail → row N expands on its clause (height spring), outline in accent, miniature blurs in → collapses to header + thumbnail as N+1 expands, ~1.5-2 s each
6. **Duration / easing:** 0.3 per expand; 7–10 s total s · ease-out; row height spring damping 200
7. **Visual requirements:** Scaled-down (0.35x) live renders of earlier scenes; accent outline (purple in 026); dot timeline.
8. **Reproduction:** Remotion: list of rows with height = spring keyed to activeIndex; reuse each chapter scene component at scale 0.35 inside its row (DRY: same components as the chapters); content blur 6 -> 0 on expand.
9. **Implementation params:** `{"chapters": "[{title, Scene}]", "activeIndexByFrame": "keyframes", "accent": "colour"}`
   Basis: mixed

### DIA-METAPHOR-SET — Persistent physical metaphor set
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Persistent physical metaphor set
2. **Reference videos:** 001, 025
3. **Timestamps:** 001 @ 15.50-33.90 (DIA-METAPHOR-KITCHEN: Tech concept explained as physical metaphor (cores = cooks) (n/a)); 025 @ 82.4–83.3, 105.3–108.1 (DIA-CLAW-GRAB: Claw-machine grabber as 'program takes control' (ease-in-out)); 025 @ 31.4–32.4, 112.8–113.5 (DIA-SPLIT-PILE: Asset pile splits into sub-piles by owner or type (ease-in-out (est.)))
4. **Description:** An abstract system is drawn as one persistent physical scene (processor = kitchen with cooks, assets = a coin pile, control = an arcade claw). The set never resets: each spoken term adds exactly one physical change to it (more cooks, faster chopping, wider counter, pile splits into owner piles, claw lowers when permission matches). The metaphor carries the explanation for many seconds. *When:* When 3+ related terms need explaining and a familiar physical system maps cleanly onto them. Each term gets one visible, countable change.
5. **Animation sequence:** set establishes: stations / pile / props pop in with 2-3 f stagger → term 1: one element added or counted up (cooks 1 -> 14) → term 2: a rate or size parameter changes (chop speed from GHz, counter width for cache) → optional: camera isolates two elements (zoom-dive) to compare → pile/split variant: one pile separates into labelled sub-piles → claw variant: labelled claw lowers, closes, retracts
6. **Duration / easing:** 5–18 s as a set; individual changes 0.2–0.7 s s · pops ease-out; splits ease-in-out; claw ease-in-out with prong rotation
7. **Visual requirements:** A consistent illustration kit for the metaphor (same lighting, same angle, top-down or 3/4) with data-driven counts. Labels as leader callouts.
8. **Reproduction:** Remotion: one React tree for the whole set with props driven by the script (e.g. {cooks: 14, ghz: 5.2, cacheWidth: 1.4}). Counts animate by mounting items with spring({damping: 200}) and 2 f stagger; looping actions use `frame % Math.round(30/rate)`. Splits: interpolate each sub-pile from the pile centre to its slot over 18-21 f with Easing.inOut(Easing.cubic) then blur-in its label. Claw: translateY spring + prong rotate 0 -> 18 deg. Reuse a CAM zoom-dive wrapper for focus.
9. **Implementation params:** `{"mapping": "{term: physicalChange}", "counts": "numbers driving instance counts", "rate": "loop speed", "camera": "focus targets"}`
   Basis: mixed · Aliases: DIA-METAPHOR-KITCHEN, DIA-CLAW-GRAB, DIA-SPLIT-PILE

### DIA-MORPH-INTO-METAPHOR — Real object physically morphs into its metaphor (and back)
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Real object physically morphs into its metaphor (and back)
2. **Reference videos:** 012, 016
3. **Timestamps:** 012 @ 8.1-25.5 (DIA-BOARD-CITY-EXTRUDE: Circuit board becomes an isometric city (ease-in-out tilt, ease-out extrude)); 012 @ 39.37-41.4, 49.6-50.77 (DIA-MORPH-INTO-METAPHOR: Real part morphs into the metaphor object and back (ease-in-out)); 016 @ 12.40-13.53 (DIA-MORPH-INTO-METAPHOR: Real object physically becomes its metaphor (tilt ease-in-out (est.), crossfade linear))
4. **Description:** The real part (RAM stick, memory package, motherboard) transforms in one continuous move into the metaphor object: the PCB tips back into a desk top, a die embosses into a round meeting table, a flat board tilts isometric and its chips extrude into buildings. Material and markings carry over so the viewer believes they are the same thing. The reverse plays on exit. *When:* Right after the real object is named, to hand off to a metaphor set (DIA-METAPHOR-SET / DIA-CAPACITY-DESK) without a cut.
5. **Animation sequence:** f0: real object flat / top-down, centred → f0-12: tilt (rotateX 0 -> 50 deg) or camera dive into the surface → f8-20: extrusion / new parts grow (legs, base, buildings, disc embosses) → f15-26: texture crossfades from real (PCB green, gold contacts) to metaphor (charcoal top) → label types ' = DESK' / 'UNIFIED MEMORY' at ~2 chars/frame → board-city: each building's windows light in its legend colour when named, 3-line leader label → exit: same timeline reversed
6. **Duration / easing:** 0.45–1.13 morph; held set afterwards s · tilt ease-in-out (cubic); extrude ease-out; texture crossfade linear
7. **Visual requirements:** Two matched states sharing silhouette and texture (same gold, same part numbers), or one 3D model with animatable material.
8. **Reproduction:** Remotion: perspective container (perspective 1600 px), interpolate rotateX 0 -> 50 deg over 12 f Easing.inOut(Easing.cubic); fade in base/legs layers with translateY 40 -> 0; crossfade real texture -> dark fill (#2A2C30) linearly over 10 f; type the label suffix by slicing at 2 chars/frame. For the city variant use @remotion/three boxes extruded from the board texture (scaleY 0 -> h, ease-out, 1 f stagger) and animate window emissive colour per building on its word.
9. **Implementation params:** `{"fromAsset": "real object", "toAsset": "metaphor object", "tiltDeg": 50, "morphFrames": 30, "label": "'RAM = DESK'", "reverseOnExit": true}`
   Basis: measured · Aliases: DIA-BOARD-CITY-EXTRUDE

### DIA-MATERIAL-ACTION — One physical action on a material leaves a visible result
*signature · 2 reels · formats: F2-CHAPTER-FLIP-SYSTEM, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** One physical action on a material leaves a visible result
2. **Reference videos:** 033, 042
3. **Timestamps:** 033 @ 9.20-10.80 (DIA-FINGER-PRESS-DENT: Fingertip press leaves a dent (ease-out in, ease-in out)); 033 @ 42.00-44.00 (DIA-MOLD-RELEASE-RESIDUE: Mold pulls away, leaving the residue standing (ease-in slide, ease-out pull-back)); 042 @ 57.17-57.97 (DIA-MATERIAL-CRACK-SEEP: Grain crack with seeping reaction molecules (crack 4 f ease-out)); 033 @ 18.30-19.30 (DIA-INNER-INFLATE-PRESS: Inner balloon inflates and presses outward (ease-in-out (est.)))
4. **Description:** A material property or manufacturing step is proved by doing one physical thing to it: a fingertip presses clay and leaves a dent that stays; a mold slides away and the filaments it held remain standing; a crack opens in a grain cluster and reaction molecules seep in glowing orange; an inner bladder inflates and presses soft material against the mold. Cause becomes effect in one move and the result persists into the next shot. *When:* Manufacturing, materials and degradation explainers; whenever the voiceover names a property (soft, brittle, pressed, released).
5. **Animation sequence:** actor enters (finger on a 35 deg diagonal / mold slides / zoom into grains / bladder at rest) → contact or action on the keyword → visible result forms (dent, standing hairs, crack, outward bulge) → result persists; camera may pull back through it
6. **Duration / easing:** 0.8–2.0 s · ease-out in, ease-in out (press); ease-in slide + ease-out pull-back (mold); crack 4 f ease-out
7. **Visual requirements:** Material surface that can show a decal/displacement; actor asset (finger render, mold block, bladder); orange glow for damage.
8. **Reproduction:** Remotion: actor translate along its path with spring({damping: 200}); at contact frame mount the result decal (radial-gradient dent scale 0 -> 1 over 6 f / jagged crack path strokeDashoffset over 4 f at 8-12 px width / strand sprites with ±3 deg jitter). Bladder: scaleX from centre with spring while the material layer offsets outward in sync. Keep the result layer mounted into the next scene.
9. **Implementation params:** `{"actor": "finger|mold|crack|bladder", "contactFrame": "word frame", "result": "dent|strands|crack|bulge", "persist": true}`
   Basis: mixed · Aliases: DIA-FINGER-PRESS-DENT, DIA-MOLD-RELEASE-RESIDUE, DIA-MATERIAL-CRACK-SEEP, DIA-INNER-INFLATE-PRESS

### DIA-CHAMBER-HEAT-FLOOD — Energy builds up (sparks multiply, loops circulate) then the region floods hot
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Energy builds up (sparks multiply, loops circulate) then the region floods hot
2. **Reference videos:** 035, 041
3. **Timestamps:** 035 @ 64.40-71.0 (DIA-CHAMBER-HEAT-FLOOD: Chamber ignites and floods with heat (ramp then settle (est.))); 035 @ 30.87-31.70 (DIA-CHAIN-REACTION-SPARKS: Branching chain reaction in a lattice (discrete steps ~5-6 f)); 041 @ 46.4-50.07 (DIA-EDDY-LOOPS-HEAT: Eddy-current loops inside metal, then heat flood (stagger build; heat ease-out 4 f))
4. **Description:** Energy accumulating inside a region is shown in two beats: discrete carriers multiply (one spark becomes two, four, a cluster; or closed dot loops form and circulate in metal), then on the payoff word the whole region floods with molten gold / orange-red heat, sometimes spreading to a neighbouring chamber. *When:* Chain reactions, induction heating, ignition, overheating.
5. **Animation sequence:** generation 0: single spark / object tints gold → generations every 5-6 f: count doubles, sparks travel to neighbour nodes / loops appear one by one → flood on the keyword: fill opacity ramps over 4 f, radial zoom smear → optional: glow spreads to the next chamber after a delay
6. **Duration / easing:** 0.6–3.7 s · discrete steps ~5-6 f; flood ease-out 4 f (ramp then settle)
7. **Visual requirements:** Lattice or schematic chambers; radial-gradient spark sprite (#F6C337); dot-ring loops (#F5C64A); heat layer #E0602A / gold #C89A40.
8. **Reproduction:** Remotion: generation n spawns at f0 + n*6, each spark a radial-gradient sprite with 1 f attack travelling to a neighbour node; loops = SVG circles stroke-dasharray '2 8' with animated dashoffset; heat = mix-blend multiply layer opacity 0 -> 0.9 over 4 f plus a CSS blur on a scaled copy for the radial smear.
9. **Implementation params:** `{"generationFrames": 6, "maxGenerations": 5, "floodFrame": "word frame", "spreadDelayFrames": "optional"}`
   Basis: mixed · Aliases: DIA-CHAIN-REACTION-SPARKS, DIA-EDDY-LOOPS-HEAT

### DIA-BEACON-CODE-RINGS — Broadcast pulse rings from an emitter (and a reply)
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Broadcast pulse rings from an emitter (and a reply)
2. **Reference videos:** 040, 041
3. **Timestamps:** 040 @ 32.7-38.8 (DIA-BEACON-CODE-RINGS: Beacon rings carrying the current code (ease-out expand + linear fade (est.))); 041 @ 50.4-56.2 (DIA-PING-REPLY-RAMP: Ping, reply, power ramp handshake (ramp ease-out (frame values 1.9, 3.3, 4.4, 5.3, 6.1, 6.6, 7.0, 7.2, 7.4, 7.5)))
4. **Description:** A broadcast or ping drawn as thin rings expanding from the emitter on a fixed period, optionally carrying the current code as text along each ring. Handshake variant: a pulse fires at two candidates, only the valid one answers with reply arcs in a new legend colour, the other desaturates, and a power meter ramps from 0.2 W to 7.5 W. *When:* Radio beacons, NFC/Qi handshakes, pings, discovery protocols.
5. **Animation sequence:** ring spawns at radius 0 → expands to ~0.4 W over ~12-36 f while fading → next ring every 12 f; code text swaps when its clock ticks → reply variant: pulse fires, valid device answers with green arcs, non-responder greys, meter ramps over 11 f
6. **Duration / easing:** 0.4 ring period; handshake 5.8 s · ring expand ease-out + linear fade; meter ramp ease-out cubic
7. **Visual requirements:** Gold hairline ring (#D9A93E, 2 px), mono text on path (~18 px), small clock icon; wattmeter widget (dark rounded box ~320x140, big value, sparkline); reply green #2FD06A.
8. **Reproduction:** Remotion: for k rings r = ((frame - k*12) % 36)/36 * R, opacity 1 - r/R; SVG <textPath> on each circle for the code. Reply: watts = interpolate(f,[0,11],[0.2,7.5],{easing: Easing.out(Easing.cubic)}).toFixed(1); non-responder filter saturate(0) brightness(0.7).
9. **Implementation params:** `{"periodFrames": 12, "maxRadius": "0.4 W", "code": "string per tick", "reply": "optional {validId, meterFrom, meterTo}"}`
   Basis: mixed · Aliases: DIA-PING-REPLY-RAMP

### DIA-BLUEPRINT-DRAW — Schematic / blueprint line-draws itself (also over source footage)
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER, F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Schematic / blueprint line-draws itself (also over source footage)
2. **Reference videos:** 031, 035
3. **Timestamps:** 031 @ 10.77-11.8 (DIA-BLUEPRINT-DRAW: Blueprint sheet draws itself (linear stroke draw (est.))); 035 @ 81.33-84.4 (DIA-SCHEMATIC-RECAP-OVERLAY: Schematic redrawn over the opening footage as recap (4 f draws/fades)); 035 @ 62.27-62.53 (DIA-ASSEMBLE-TO-SCHEMATIC: Props assemble into a schematic (ease-in-out (est.)))
4. **Description:** A diagram builds by stroke-drawing: an empty blueprint panel gains its outline, dashed inner part, numbered callouts and a table whose rows fill one by one. Assemble variant: loose scene props fly together and resolve into a schematic while its outline draws. Recap variant: the explainer's schematic redraws as a thin outline over the opening footage and fills, tying the diagram back to reality. *When:* Revealing how something is built; turning a scene into its abstract diagram; recap over the opening shot.
5. **Animation sequence:** empty panel / props in place → outline paths draw (strokeDashoffset) staggered 2-4 f → callouts + table rows appear 4 f apart → title block completes → assemble: props interpolate to schematic positions as outline closes (5 f) → recap: outline draws 4 f over footage, chambers fill with texture
6. **Duration / easing:** 0.2–3.1 s · linear stroke draw; assemble ease-in-out; 4 f draws/fades
7. **Visual requirements:** Blueprint blue ~#1A3A80 with ~#B8D0F0 hairlines and mono text; or a thin outline (~#8A8070) over footage.
8. **Reproduction:** Remotion: SVG with each path pathLength=1 and strokeDashoffset 1 -> 0 over 4-6 f, staggered 2-4 f; table rows opacity stagger 4 f; particles/props interpolate from scene positions to schematic grid positions; overlay variant sits above an <OffthreadVideo> with mix-blend screen.
9. **Implementation params:** `{"paths": "ordered SVG paths", "staggerFrames": 3, "rows": "string[]", "overFootage": "optional video src"}`
   Basis: mixed · Aliases: DIA-SCHEMATIC-RECAP-OVERLAY, DIA-ASSEMBLE-TO-SCHEMATIC

### DIA-HUB-SPOKE — Connection hairlines: hub to satellites (control / dependency), can break
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER, F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Connection hairlines: hub to satellites (control / dependency), can break
2. **Reference videos:** 025, 038
3. **Timestamps:** 025 @ 14.87–16.9 (DIA-HUB-SPOKE-AMOUNTS: Hub logo with spokes to chain logos and amounts (ease-out (est.))); 025 @ 116–118.6 (DIA-ISSUER-STRINGS: Issuer logo strings hairlines to every coin (central control) (ease-out draws (est.))); 038 @ 71.0-74.5 (DIA-PROCESS-TETHER-RELEASE: App tethered to a glowing core; swipe releases it (ease-out glow decay))
4. **Description:** Relationships drawn as thin lines from one source to the things it touches: satellite logos pop out radially on hairline spokes from a central brand with their amounts; an issuer logo strings pale-blue hairlines to every coin it controls (strings fade when the freeze lands); a stuck app is tethered to a glowing CPU core by a gold hairline that thins and breaks when the card is swiped, and the core cools to grey. *When:* Control, ownership, dependency, 'who is connected to what'; releasing a dependency.
5. **Animation sequence:** hub appears → spokes/strings draw from hub anchor to each target (ease-out, stagger) → targets pop with labels → break variant: target moves away, tether stretches, thins and snaps; hub glow decays to outline
6. **Duration / easing:** 0.27–1.5 s · ease-out draws and pops; glow decay ease-out
7. **Visual requirements:** Hub logo/core; hairlines 1-2 px (pale blue, gold #F3C239); satellites with amount labels.
8. **Reproduction:** Remotion: polar layout for satellites (angle = i*2pi/n), spring pop with 2-3 f stagger; SVG lines strokeDashoffset from hub anchor; tether = SVG line recomputed per frame from card anchor to core centre, strokeWidth interpolate 2 -> 0 before snap; core filter drop-shadow and brightness interpolated to 0.
9. **Implementation params:** `{"hub": "asset", "targets": "[{asset, label}]", "layout": "radial|existing positions", "breakFrame": "optional"}`
   Basis: mixed · Aliases: DIA-HUB-SPOKE-AMOUNTS, DIA-ISSUER-STRINGS, DIA-PROCESS-TETHER-RELEASE

### DIA-SHAPE-OVERLAY-COMPARE — Glass template cards overlaid to compare shapes
*signature · 2 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Glass template cards overlaid to compare shapes
2. **Reference videos:** 014
3. **Timestamps:** 014 @ 28.2-31.6, 39.9-41.4, 49.3-57.5 (DIA-WORD-SHAPE-CARD: Glass template card of a word's shape (ease-out)); 014 @ 28.23-28.80, 49.5-55.5 (DIA-SHAPE-OVERLAY-COMPARE: Overlay two word shapes to compare (ease-out, no overshoot))
4. **Description:** Shapes are carried on translucent glass cards the size of the source surface (faint key grid visible, label in the top corner); a second card slides in and lands exactly on the first so the viewer sees whether the lines coincide, or two coloured lines are drawn on one card. Active candidates are gold-tinted, others clear. *When:* Pattern matching, template comparison, 'which one fits'.
5. **Animation sequence:** card lifts off the source plane → label fades in top-left, line draws (see DIA-PATH-DRAW-COMET) → second card slides from the edge and settles on top (spring, opacity 0.6) → match highlights / mismatch visible
6. **Duration / easing:** 0.5–0.57 s · ease-out, no overshoot (spring damping 200)
7. **Visual requirements:** Rounded rect, 1-2 px light stroke rgba(255,240,210,0.6), ~15% fill, backdrop blur, gold glass tint #A08A5A at ~40%; labels at opposite corners.
8. **Reproduction:** Remotion: div with backdrop-filter blur(6px), border 1.5px rgba(255,240,210,0.6), rotateX for perspective, SVG polyline inside; second card translateX from -W to 0 with spring({damping: 200}) and opacity 0.6.
9. **Implementation params:** `{"cards": "[{label, polyline, tint}]", "mode": "slideOver|sameCard"}`
   Basis: mixed · Aliases: DIA-WORD-SHAPE-CARD

### DIA-AMPLITUDE-FIELD — Persistent instanced field whose per-cell values tell the story
*signature · 1 reels · formats: F3-PHOTOREAL-CAMERA-JOURNEY*

1. **Name:** Persistent instanced field whose per-cell values tell the story
2. **Reference videos:** 006
3. **Timestamps:** 006 @ 1.7-146 (backbone) (DIA-AMPLITUDE-FIELD: 3D tile grid on pillars as a probability-amplitude field (per step: ease-out 0.25-0.3 s))
4. **Description:** A large instanced grid (1,000 tiles on pillars) is the single set for a whole explainer. Pillar height and glow encode the variable (probability amplitude). Every step of the story is a state change of the same field: uniform glow, drain, one pillar rising, flip below an average plane, mirror, rise x3, repeated rounds. *When:* An algorithm or process acting on many values at once (search, amplification, distributions) where showing all values together is the point.
5. **Animation sequence:** establish: uniform field, magenta glow → drain: all pillars lower, one stays → flip: target pillar inverts below the plane (0.3 s) → AVERAGE plane fades in, mirror about it → rise x3 → rounds repeat with DIA-COUNT-POPULATE style stepper
6. **Duration / easing:** backbone across the reel (1.7–146 s); each state change 0.25–0.3 s s · ease-out 0.25-0.3 s per step (spring damping 200)
7. **Visual requirements:** Instanced mesh (1000 instances), black studio, emissive material, translucent reference plane.
8. **Reproduction:** @remotion/three: InstancedMesh, per-instance height from an amplitude array; between states lerp arrays with spring({damping: 200}); colour via emissive lerp (#D040C0-#FF60E0); camera keyframed position/lookAt. Keep the array as the single source of truth for every step.
9. **Implementation params:** `{"count": 1000, "values": "number[] per state", "states": "list of named arrays", "plane": "optional reference value"}`
   Basis: mixed

### DIA-PROCESS-PREVIEW-MORPH — Whole process previewed as one continuous morph chain (reversed as bookend)
*signature · 1 reels · formats: F2-CHAPTER-FLIP-SYSTEM*

1. **Name:** Whole process previewed as one continuous morph chain (reversed as bookend)
2. **Reference videos:** 043
3. **Timestamps:** 043 @ 1.40-2.47 and 112.20-112.70 (DIA-PROCESS-PREVIEW-MORPH: Whole process previewed as a 1 s morph chain, reversed at the end (ease-in into each stage, snap on arrival (est.)))
4. **Description:** The hook compresses an entire pipeline into ~1 s of one continuous particle morph: raw material swirls into a column, rings into a wafer, dies print onto it, scatter and vortex into the finished product. The payoff line plays the chain in reverse (product crumbles back to sand). *When:* Hooks of manufacturing/process reels; bookend at the end.
5. **Animation sequence:** grains lift into a twisting column → column hollows into a ring → ring flattens into a wafer with sheen → dies print under a scan bar → dies scatter and swirl → package assembled + shockwave ring → end: same progress 1 -> 0
6. **Duration / easing:** 1.07 (forward); ~0.5 reverse s · ease-in into each stage, snap on arrival
7. **Visual requirements:** Particle system on #101010; stage renders sharing scale; lilac scan bar #C8B8F0.
8. **Reproduction:** Remotion: <ProcessMorph stages={[pile, column, ring, wafer, dies, chip]}/> driven by one progress value; Three.js instanced particles lerp between per-stage target position arrays with Easing.in(Easing.cubic) per segment; play progress 1 -> 0 for the bookend.
9. **Implementation params:** `{"stages": "target position arrays", "framesPerStage": 5, "reverse": true}`
   Basis: measured

### DIA-TABLE-SCATTER-MORPH — Chart morph: the same data marks re-lay out into a new chart
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Chart morph: the same data marks re-lay out into a new chart
2. **Reference videos:** 029
3. **Timestamps:** 029 @ 62.3-62.87, 67.93-68.47 (DIA-TABLE-SCATTER-MORPH: Dataframe <-> scatter morph (ease-out)); 029 @ 43.53-44.47 (DIA-SCATTER-TO-SCREE: Scatter morphs into a 3D scree chart (ease-out)); 029 @ 59.17-62.0 (DIA-CLASS-MERGE-BLOB: Separated classes collapse into one mixed blob (ease-in-out))
4. **Description:** Data keeps its identity while the chart type changes: dataframe rows dissolve into dots that land in a scatter and column headers rotate into axis labels (and back); a 2D scatter tilts into a 3D floor, points dissolve and variance bars rise with the label pills sliding onto their bars; two separated coloured classes converge and flatten into one overlapping blob when projected to 2D, proving information loss with an error count. *When:* Transitions between representations of the same dataset; showing what a transformation keeps or loses.
5. **Animation sequence:** source chart present → frame/plane tilts (rotateX) or panel rises → marks interpolate from source layout to target layout with 1 f index stagger → headers/pills migrate to their new roles (rotate 0 -> -90 deg for axis labels) → new axis labels fade in; result header cuts in
6. **Duration / easing:** 0.55–0.94 s · ease-out (morph); ease-in-out for merge
7. **Visual requirements:** Dark panel #1E1F22, mono numbers, PC1 blue #3898D0, PC2 orange #E87818, grey tail #888888.
8. **Reproduction:** Remotion: shared-element interpolation of each mark from its source rect/point to its target rect/point; row index stagger 1 f; header DOM rect -> axis label rect with rotate 0 -> -90 deg; plane tilt rotateX 0 -> 55 deg; bars scaleY spring with index delay.
9. **Implementation params:** `{"data": "rows", "from": "table|scatter|blob", "to": "scatter|scree|blob", "staggerFrames": 1}`
   Basis: measured · Aliases: DIA-SCATTER-TO-SCREE, DIA-CLASS-MERGE-BLOB

### DIA-PROJECT-ONTO-PLANE — Projection: points drop onto a plane or axis and pile into a histogram
*signature · 1 reels · formats: F1-DARK-STAGE-EXPLAINER*

1. **Name:** Projection: points drop onto a plane or axis and pile into a histogram
2. **Reference videos:** 029
3. **Timestamps:** 029 @ 15.3-17.0, 37.3-37.87 (DIA-PROJECT-ONTO-PLANE: Points drop flat onto a projection plane (ease-in (gravity-like), no bounce)); 029 @ 20.1-24.6, 24.6-29.6 (DIA-PROJECTION-HISTOGRAM-SWEEP: Projection histogram sweep to find max spread (ease-in-out rotation, ease-out counter))
4. **Description:** Dimensionality reduction shown physically: each point hangs on a hairline above a translucent plane and all slide down onto it together with gravity-like acceleration. Histogram variant: every point drops a hairline to a coloured direction arrow, the projections pile into a histogram, and the cloud rotates so the histogram widens while a pill counts the variance %. *When:* PCA, projections, 'flattening' data, finding the direction of max spread.
5. **Animation sequence:** points above plane on hairlines → accelerating fall (ease-in), hairlines shorten → all on plane, slight motion blur gone → histogram variant: direction rotates (ease-in-out), bins recomputed per frame, % pill counts, arrow lifts into the cloud at max
6. **Duration / easing:** 0.57–3.5 s · ease-in (gravity-like), no bounce; rotation ease-in-out; counter ease-out
7. **Visual requirements:** Translucent plane (~10% white fill, 40% white border) ~700 px wide in 3/4 view; thin hairlines; histogram bars tinted by point colour.
8. **Reproduction:** Remotion: z(t) = z0*(1 - Easing.in(Easing.quad)(t)); hairline from point to its plane foot. Histogram: project positions onto d(t) each frame, bin into ~30 bins, render bars; rotate d with Easing.inOut(Easing.cubic); % = variance along d / total variance.
9. **Implementation params:** `{"points": "3D positions", "plane": "normal", "direction": "angle keyframes", "bins": 30}`
   Basis: measured · Aliases: DIA-PROJECTION-HISTOGRAM-SWEEP

### DIA-NEGATION-STRIKE — Red negation mark: strike-through row or empty ghost slot
*rare · 2 reels · formats: F1-DARK-STAGE-EXPLAINER, F4-UI-PRODUCT-PROMO*

1. **Name:** Red negation mark: strike-through row or empty ghost slot
2. **Reference videos:** 012, 028
3. **Timestamps:** 012 @ 46.4-48.6 (DIA-GHOST-SLOT-ZERO: Absence shown as a red ghost slot filled by a dropped zero (ease-in fall, ease-out ring)); 028 @ 7.60-8.55 (DIA-NEGATION-STRIKE: Red strike-through across a row (ease-out (est.)))
4. **Description:** Saying 'no' visually: row items swap to identical copies, then one red line draws left to right through the whole row ('isn't a template'). Absence variant: where the old way would put a copy, a red dashed empty rectangle with an X appears; on 'Zero' a glossy red 3D '0' drops into the slot, squashes, sends a ring ripple, and a leader label names it. *When:* Myth-busts, 'zero copies', 'not this'.
5. **Animation sequence:** items or ghost slot visible → strike: ~6 px red line draws over 5 f and holds → zero: '0' falls 6 f ease-in, squash scaleY 0.9 on impact, ring scale 1 -> 2 / opacity 1 -> 0 over 10 f, label
6. **Duration / easing:** 0.13–0.2 s · ease-out cubic (strike); ease-in fall + ease-out ring
7. **Visual requirements:** Red #C93951 line with slight glow; dashed red outline ~#E84868; 3D numeral asset.
8. **Reproduction:** Remotion: SVG line strokeDashoffset = interpolate(frame,[0,5],[len,0],{easing: Easing.out(Easing.cubic)}); zero: translateY with Easing.in(Easing.quad) over 6 f, scaleY 0.9 on the impact frame, ring as border circle scaling 1 -> 2.
9. **Implementation params:** `{"mode": "strike|ghostZero", "targetRect": "rect", "colour": "#C93951"}`
   Basis: measured · Aliases: DIA-GHOST-SLOT-ZERO
