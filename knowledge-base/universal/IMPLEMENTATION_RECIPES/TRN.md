# TRN recipes (28)

## U-TRN-ACCENT-SHAPE-FLOODS-FRAME: A small accent shape swells until it is the next background
*signature · 7 clips · max craft 4 · complexity 1 · basis measured*

**Communicates:** A small signal grows into the whole world: emphasis that becomes the next context.  
**Why it works:** The shape is introduced small, so the viewer tracks it; its growth is one continuous gesture that both covers the old scene and supplies the new background, so there is no hidden cut at all. The collapse-then-burst variant adds anticipation.

**Sequence**
1. Pop the shape in small (spring with mild overshoot) next to the current text.
2. Optional: let it carry the next word or icon for a short read (0.3–0.5 s).
3. Optional anticipation: shrink to a dot for 3–5 frames.
4. Scale with steep ease-in until the edge passes the farthest corner.
5. Its colour (or the ring's interior) is now the background; the next content lands on it.

**Timing:** duration_s: 0.3–1.5 (clock-wipe 0.4 + swell 0.2 measured); pacing: Short burst at the end of a line; the growth itself is fast, the setup can breathe.  
**Easing:** Entry pop: spring({damping: 0.7}) or withBounce(C.land). Swell: LIB['in.cubic'] to LIB['in.expo']; ring growth kdsdars9-style is a slower ease-in over ~1.5 s. Collapse anticipation: C.wind.  
**Motion character:** Light pop with overshoot, a beat of stillness, then a heavy accelerating swell with no settle.

**Build** (`ShapeFlood`; props: shape: 'circle'|'ring'|'rect'|svg path; origin: {x,y} px; color: token; ring: boolean: interior reveals next scene; start: frame; popFrames: number; swellFrames: number)
- pop: s0 = springTo(frame, start, 0, 1, {damping: 0.7})
- R = hypot(max(origin.x, W-origin.x), max(origin.y, H-origin.y)) * 1.05
- swell: r = mix(r0, R, progress(frame, start+pop+hold, swellFrames, LIB['in.cubic']))
- ring mode: render next scene clipped to a circle of radius r - ringWidth(p); otherwise render the shape fill and mount next on top once r >= R
- optional collapse: r scaled by anticipate(...) before the swell

**Needs:** An accent colour token and the next scene designed on that colour. · **Tools:** remotion; svg  
**Use for:** Theme or chapter changes, CTA reveals after a click, brand-colour end cards, social reels that need a quick topic switch.  
**Avoid for:** Scenes where the background must stay continuous (location footage); too many uses in one piece reads as a preset.  
**Variations:** Iris ring: only the rim is coloured and the interior shows the next scene.; Band grows in height instead of a circle.; Use the brand mark's own outline as the growing shape.; Collapse a clicked button to a dot first for anticipation.  
**Combines with:** U-TRN-THEME-INVERT-AROUND-SUBJECT; U-TRN-DIVE-INTO-STROKE-FILL; U-TRN-CONTAINER-SHAPE-MORPH; UI: cursor click press  
**Sources:** kdsdars9 [7.8, 9.5], 6i49guc5 [2.0, 3.0], 8klmz1dp [1.3, 2.7], ocryhsx7 [2.0, 3.0]

## U-TRN-WHIP-SMEAR-HANDOFF: The whole frame whips away with directional blur; the next scene enters on the same vector
*signature · 7 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** Fast change of place or topic with continuous momentum.  
**Why it works:** Motion blur at peak velocity makes the cut frame unreadable, and matching direction between outgoing and incoming motion makes the brain stitch them into one camera move.

**Sequence**
1. Optional build: slow creep or push (C.drift) for 0.5–1 s.
2. Outgoing layers accelerate together along one vector, blur rising with speed.
3. Cut at the velocity peak.
4. Incoming scene enters from the opposite side at the same speed and decelerates.
5. Optional second small push re-frames the new content.

**Timing:** duration_s: 0.3–0.9 for the whip (cut measured at the peak); pacing: Snappy; can be preceded by a slow creep for contrast.  
**Easing:** C.whip across the whole move with the cut at its midpoint, or C.leave out / C.land in split at the cut. Blur radius proportional to |velocity|.  
**Motion character:** Hang, snap, hang; strong directional blur, no overshoot (a 1% settle at most).

**Build** (`WhipHandoff`; props: dir: 'left'|'right'|'up'|'down'; start: frame; dur: frames (9–15); from: ReactNode; to: ReactNode)
- p = progress(frame, start, dur, C.whip); cut at p=0.5
- out: offset = mix(0, -D, p/0.5) for p<0.5; in: offset = mix(D, 0, (p-0.5)/0.5)
- velocity v = derivative of offset; apply filter: blur via SVG feGaussianBlur stdDeviation='v*k 0' (directional)
- move all overlays inside the same transformed group

**Needs:** Both scenes as layers; a blur filter or multi-sample motion blur. · **Tools:** remotion  
**Use for:** Talking-head edits, UI page changes, energetic explainers, tutorials, footage-to-graphics handoffs.  
**Avoid for:** Slow luxury tones; very frequent use (more than every 3–4 s gets tiring).  
**Variations:** Slow creep then whip.; Vertical whip plus a small settling push.; Scrolling scale races and lands on a value, then flings off.; Presenter is whipped out and a pointer and badge converge in the cleared space.  
**Combines with:** U-TRN-BLURRED-PUSH-CHAIN; U-TRN-CARRIER-OBJECT-WIPE; TXT: word-by-word captions  
**Sources:** u2ul2o1y [2.2, 3.1], a87ytzdz [3.6, 4.7], zyefcos8 [0.1, 2.3], ny99l5tc [1.7, 2.8]

## U-TRN-CONVERGE-INTO-ONE: Many elements converge into one object that becomes the next UI
*signature · 6 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** All of this collapses into one simple thing: complexity in, one product or answer out.  
**Why it works:** Convergence is a visual argument for simplification. Because the scattered elements physically become the next object, the viewer feels cause and effect, and the eye ends exactly where the next scene's interaction happens.

**Sequence**
1. Scatter: items drift or pop in across depth at varied tilts.
2. Rising energy: drift speeds up (optional shuffle).
3. Converge: all fly to one point with uneven stagger, shrinking and straightening.
4. Merge: they stack or collapse into a dot or outline.
5. Morph: the merged shape stretches into the next UI element (pill, frame) and fills with content.

**Timing:** duration_s: 0.9–4 (merge ~0.5 s, fill ~0.3 s measured; converge ~0.7 s + morph ~0.6 s est.); pacing: Converge fast, then give the morph a beat so the new object can be read.  
**Easing:** Converge: C.leave on position with react(i) offsets (accelerates in, never settles); merge to dot C.whip; stretch into the pill spring({response: 0.4, damping: 0.8}) for a touch of give.  
**Motion character:** Gathering acceleration, then an elastic stretch with small follow-through.

**Build** (`ConvergeMorph`; props: items: {node, from:{x,y,rot,s}}[]; target: {x,y}; morphTo: {w,h,radius}; start: frame)
- each item i: si = start + react(i)*2; pos = arc(frame, si, item.from, target, {weight: 0.8}); s,rot tween to 0.2,0 with C.leave
- contents opacity fades out at 50% of travel (outline-only arrival)
- at merge frame render one rounded rect: w = springTo(frame, m, 16, morphTo.w), h = springTo(..., 16, morphTo.h); add horizontal blur proportional to dw/dt
- fill: crossfade new content inside the rect, optionally tween rim colour

**Needs:** 5–20 item assets and the target UI element. · **Tools:** remotion; svg  
**Use for:** AI tools, search products, 'all in one' propositions, aggregators, feature-to-product summaries.  
**Avoid for:** Content where the scattered items need to remain separate or comparable.  
**Variations:** Outgoing title scatters while incoming cards converge (a crossing exchange).; Two cards counter-slide then merge.; Outlines only arrive and merge into a hollow frame.  
**Combines with:** U-TRN-CONTAINER-SHAPE-MORPH; U-TRN-DOT-BLOOM-REVEAL; UI: prompt typing; U-TRN-ELEMENTS-BECOME-LAYOUT  
**Sources:** y79fj9ok [5.1, 7.3], gpt5i05n [2.07, 4.3], hyx447n0 [4.3, 6.4], ev7ws4va [0.3, 2.6]

## U-TRN-DIVE-INTO-WINDOW: Dive through an opening that already shows the next scene
*signature · 5 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Go inside: the content lives in this device, logo or thumbnail.  
**Why it works:** The next scene is visible before the move, so the viewer is primed and the dive feels like entering, not cutting. Scale continuity hides the seam.

**Sequence**
1. Show the container with the next scene playing inside its opening.
2. Hold ~0.3 s for the preview to register.
3. Scale around the opening's centre with exponential ease-in while moving it to frame centre.
4. When the opening's edges pass the frame, drop the container; the next scene continues 1:1.
5. Tiny residual settle (1.03 to 1) on the new scene.

**Timing:** duration_s: 0.3–1.6 (dive itself 0.3–0.5); pacing: Fast dive, hard settle; place on a beat.  
**Easing:** Log-scale with LIB['in.expo'] for the dive; residual settle C.land over 6–8 frames. Iris variant: LIB['inOut.cubic'].  
**Motion character:** Accelerating push, abrupt arrival with a tiny settle.

**Build** (`WindowDive`; props: window: {x,y,w,h,radius} or SVG mask path; start: frame; dur: frames; children: container scene; next: incoming scene)
- render next inside the window via clip-path so it plays before the dive
- p = progress(frame, start, dur, LIB['in.expo']); s = exp(p*log(W/window.w*1.05))
- translate window centre toward frame centre by p; transform-origin at window centre
- at p=1 unmount container, render next full-frame with scale tween 1.03->1 (C.land)

**Needs:** Next scene renderable inside a mask; container art. · **Tools:** remotion; r3f?  
**Use for:** App demos, portfolio or gallery grids, logo-to-footage intros, device mockups.  
**Avoid for:** Openings smaller than ~5% of frame width (the dive becomes too steep to read).  
**Variations:** Thumbnail out of a grid slot.; Device screen dive with a host holding it.; Lens or round feature iris.; Reverse as exit: full frame shrinks back into its thumbnail.  
**Combines with:** U-TRN-DIVE-INTO-STROKE-FILL; U-TRN-OBJECT-RUSHES-LENS; UI: device screen scroll; U-TRN-ELEMENTS-BECOME-LAYOUT  
**Sources:** 3uym8lj7 [0.0, 1.6], 0pdnucv6 [3.2, 4.4], 9tn6tb27 [0.55, 1.0], pzwzqxoz [1.8, 2.1]

## U-TRN-OBJECT-RUSHES-LENS: An object in the scene rushes the lens to hide the cut
*signature · 5 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Momentum; the scene moves toward you and hands over.  
**Why it works:** A foreground object occluding the lens is a natural wipe; the blur at peak speed hides the seam and the wipe uses something already on screen, so it feels motivated.

**Sequence**
1. Pick an object already in the scene.
2. Optional tiny pull-back (anticipation, 2–3 frames).
3. Accelerate it toward camera (scale up) with motion blur.
4. Cut under it at ~90% frame coverage.
5. It continues past or its colour floods briefly; the next scene is revealed.

**Timing:** duration_s: 0.2–1.5 (0.2–0.8 per pass typical); pacing: End-of-scene exit; chains well as a queue (one pass per item).  
**Easing:** Scale: LIB['in.expo'] or C.leave; diagonal travel C.heavy; optional anticipation C.wind via anticipate(...).  
**Motion character:** Sudden acceleration, no settle; heavy blur at the peak.

**Build** (`LensRush`; props: node: ReactNode; from: {x,y,s}; start: frame; dur: frames; next: ReactNode)
- s = exp(mix(log(from.s), log(from.s*40), progress(frame, start, dur, LIB['in.expo'])))
- position moves toward frame centre with the same progress
- blur(px) = clamp(ds/dt * k, 0, 30)
- mount next behind; unmount node when its rendered width exceeds 3x frame width

**Needs:** Object asset at high resolution or vector. · **Tools:** remotion; r3f?  
**Use for:** Product stingers, social reels, collages, icon line-ups.  
**Avoid for:** Quiet scenes; objects with fine detail that pixelates at huge scale (use vector or high-res).  
**Variations:** Depth queue: each object takes its turn.; Object returns in a new role in the next scene.; Diagonal sweep toward camera with tilt.  
**Combines with:** U-TRN-DIVE-INTO-WINDOW; U-TRN-DEPTH-SLAM-EXCHANGE; U-TRN-FIELD-BURSTS-PAST-CAMERA  
**Sources:** c61l3k0y [0.3, 4.7], w5ewhfxe [1.4, 1.7], uh4stk4u [0.5, 1.8], hj8h9qk6 [1.5, 1.9]

## U-TRN-CARRIER-OBJECT-WIPE: A meaningful object crosses the frame and the scene changes in its wake
*signature · 5 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The subject itself drives the story forward.  
**Why it works:** The wipe edge is a recognisable object with its own motivation (it swings, runs, rolls), so the change feels caused by something in the world instead of applied by an editor. Often the carrier stays as part of the new composition.

**Sequence**
1. Carrier enters from off-frame on an arc or straight path.
2. As its body covers the old content, swap that content behind it (mask follows the carrier's trailing edge).
3. Carrier exits or decelerates and settles beside the new content.
4. Small overshoot and settle if it stays.

**Timing:** duration_s: 0.3–4 (most 0.3–0.7); pacing: Matches the carrier's character: a dash is 0.3 s, a swing 0.5 s, a rolling sheet longer.  
**Easing:** Swing: arc(...) plus withBounce(C.land) on rotation for the pendulum settle. Dash: C.land (hard ease-out). Pass-through letters: C.whip with motion blur.  
**Motion character:** Characterful: weight, arc and settle belong to the carrier.

**Build** (`CarrierWipe`; props: carrier: ReactNode; path: points or arc; edge: function(frame) -> wipe x/angle; before: ReactNode; after: ReactNode; settle: boolean)
- carrier position from arc(frame, start, from, to) or tween(..., C.land)
- wipe mask x = carrier trailing edge x; render after clipped to the uncovered side
- if settle: rotation = tween with withBounce(C.land, s) for the pendulum
- giant letters: render text at 3–5x frame height, translate across with C.whip and mask by glyph alpha

**Needs:** A carrier asset with alpha; a mask matched to its trailing edge. · **Tools:** remotion; svg; r3f?  
**Use for:** Character-led explainers, brand marks with personality, editorial titles, end cards.  
**Avoid for:** When no object in the story can plausibly cross the frame.  
**Variations:** Swinging prop that settles as decoration.; Presenter dash.; Brand mark swells and sweeps.; Oversized letterforms as the wipe.; Rolling curled sheet.  
**Combines with:** U-TRN-GRAPHIC-PANEL-SWEEP; U-TRN-WHIP-SMEAR-HANDOFF; TXT: swap-replace headline  
**Sources:** 05ttdx1b [2.8, 3.3], jf2ft937 [0.7, 1.0], 8sam579m [2.9, 3.6], cffng2gp [10.6, 11.1]

## U-TRN-EDGE-ON-FLIP-SWAP: Rotate to edge-on, swap at the invisible frame, rotate on
*signature · 5 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Turn the page: the other side of the same thing.  
**Why it works:** At 90 degrees a flat card has zero width, so a content swap there is literally invisible; continuing the rotation keeps one physical object in the viewer's mind.

**Sequence**
1. Optional lean (anticipation) a few degrees the other way.
2. Rotate fast toward 90 degrees.
3. Swap content (and size, if morphing into a different object) at the edge-on frame.
4. Continue rotating from -90 toward 0, slower.
5. Settle with a small damped wobble or stop just short of flat.

**Timing:** duration_s: 0.4–2.0 (fast flip ~0.3 s, settle ~0.8 s); pacing: Quick into edge-on, slower out; reads as one gesture.  
**Easing:** First half: LIB['in.cubic']; second half: C.land or spring({response: 0.5, damping: 0.7}) for the wobble. Lean: anticipate(...).  
**Motion character:** Snappy with follow-through; slight wobble when it lands.

**Build** (`EdgeFlip`; props: front: ReactNode; back: ReactNode; axis: 'x'|'y'; start: frame; inFrames: number; outFrames: number; lean: deg)
- a1 = tween(frame, start, inFrames, 0, 90, LIB['in.cubic'])
- a2 = springTo(frame, start+inFrames, -90, 0, {response: 0.5, damping: 0.7})
- show front while frame < start+inFrames else back; rotate group by a1 or a2
- optional size morph: tween width/height across the swap

**Needs:** Front and back content at the same aspect (or a size tween across the swap). · **Tools:** remotion; r3f?  
**Use for:** Before/after, feature swaps, label-to-device reveals, screen-to-screen UI changes.  
**Avoid for:** Full-frame footage without a card frame.  
**Variations:** Door swing with a sliding hinge.; Label spins into a device.; Lean-then-spin with anticipation.; Media swap inside a tilted card.  
**Combines with:** U-TRN-PEEL-AWAY; U-TRN-PLANE-TILT-HANDOFF; LOGO: card flip reveal  
**Sources:** 8vwc1sas [1.5, 3.2], f4460m1o [0.8, 2.6], pzjqpyvv [0.3, 1.4], 864xyjql [0.2, 2.2]

## U-TRN-DIVE-INTO-STROKE-FILL: Dive into a stroke until its colour becomes the next ground
*signature · 4 clips · max craft 4 · complexity 2 · basis measured*

**Communicates:** This idea flows straight into the next one; the detail we were looking at is the door.  
**Why it works:** The eye is already parked on the stroke, so aiming the zoom there costs no re-orientation. Once the stroke fills the frame there is a single flat colour on screen, a perfect invisible cut point. The accelerating scale reads as momentum and lands the next beat on energy.

**Sequence**
1. Finish the outgoing content (line drawn, word settled); hold 4–8 frames.
2. Pick an aim point inside the thickest part of the stroke (last chart segment, a letter's stem).
3. Scale about that point exponentially while translating it to frame centre; no blur needed because the colour is flat.
4. At full coverage hold the flat colour 1–2 frames.
5. Start the next scene on the same colour as its background and land its first element with C.land.

**Timing:** duration_s: 0.5–0.9 (measured 0.83 and 0.87); pacing: Ends a beat that built up (a chart reaching its peak, a key word); the next beat starts on the flat colour, so the cut sits exactly on the downbeat.  
**Easing:** Interpolate log(scale) with LIB['in.expo'] (or C.leave) so speed keeps rising to the last frame; measured clips end near 1.5x scale per frame. Reverse pull-out uses LIB['out.expo'].  
**Motion character:** Pure acceleration, no overshoot, no settle on the dive; all the weight is at the end.

**Build** (`StrokeDive`; props: aim: {x,y} point inside the stroke in px; fill: colour token of the stroke; start: frame; dur: frames (15–26 at 30 fps); children: outgoing scene; next: incoming scene)
- p = progress(frame, start, dur, LIB['in.expo'])
- s = exp(mix(0, log(maxScale), p)) where maxScale = frame diagonal / stroke width * 1.2
- translate so aim moves to centre: t = mix(aim, centre, p); apply transform-origin at aim
- after start+dur render a full-frame rect of fill for 2 frames, then next with background = fill
- reverse variant: swap to out.expo and run s from maxScale to 1 on the incoming scene

**Needs:** An outgoing element with a solid fill area; next scene background matched to that colour. · **Tools:** remotion; svg  
**Use for:** Data reveals that pivot to a result, wordmark intros, kinetic-type sequences, chapter changes inside one colour story.  
**Avoid for:** Thin hairline strokes (they cannot fill the frame cleanly), photographic subjects without a flat region, calm or slow edits.  
**Variations:** Reverse it as an opener: start in an abstract macro crop and pull out.; Dive into a chart's peak to land on the result number.; Dive into a logo letter to reach the brand colour end card.  
**Combines with:** U-TRN-ACCENT-SHAPE-FLOODS-FRAME; U-TRN-DIVE-INTO-WINDOW; TXT: masked word rise on the new colour; UI/data: line chart draw-on  
**Sources:** rprnsxt5 [2.9, 3.73], hgi539aq [0.3, 1.17], xbc10add [2.5, 3.0], vbg4np35 [3.75, 4.3]

## U-TRN-LEAD-LINE-GUIDES-EYE: A drawn line leads the eye and the camera to the next scene
*signature · 4 clips · max craft 4 · complexity 2 · basis measured*

**Communicates:** This leads to that: sequence, causality, a journey.  
**Why it works:** A moving line head is the strongest possible gaze guide; when the camera follows it, the scene change becomes travel instead of a cut, and the connection between the two scenes is literally drawn.

**Sequence**
1. Line starts at the current element's edge.
2. Line draws forward with a visible head (dot, glow).
3. Camera follows with a small lag so the head leads.
4. Line ends at the next element, which lands or lights up.
5. Optional: line retracts or stays as a connector.

**Timing:** duration_s: 1.2–4 (measured 1.2 s draw; ribbon sweep ~0.5 s fast then ~3 s slower pan); pacing: Works as connective tissue between steps; keep the draw slightly ahead of the camera.  
**Easing:** Draw: C.heavy or LIB['inOut.cubic'] on dashoffset. Camera: same curve delayed 2–4 frames with drag(...) so it trails. Ribbon variant: fast sweep with C.whip then C.drift pan.  
**Motion character:** Smooth, guided, continuous; follow-through as the camera catches up.

**Build** (`LeadLine`; props: path: SVG d string on the world canvas; style: 'glow'|'dashed'|'ribbon'; start: frame; dur: frames; cameraLag: frames)
- L = path length; p = progress(frame, start, dur, C.heavy); strokeDashoffset = L*(1-p)
- head = getPointAtLength(L*p) (precompute samples)
- camera = translate(-headLagged + centre) where headLagged uses progress(frame-cameraLag, ...)
- dashed: animate a mask over a static dashed stroke so dashes don't crawl

**Needs:** Both scenes placed on one large canvas; an SVG path between them. · **Tools:** remotion; svg; r3f?  
**Use for:** Step sequences, timelines, user journeys, data stories, brand-colour narratives.  
**Avoid for:** Fast montages; content without a sequential relationship.  
**Variations:** Wide brand ribbon the camera rides.; Glowing thin line with a dot head between stacked steps.; Dashed connector between cards.; Line retracts after delivering the eye.  
**Combines with:** U-TRN-BLURRED-PUSH-CHAIN; U-TRN-DIVE-INTO-STROKE-FILL; UI: path draw-on  
**Sources:** iwyudhw2 [3.6, 7.6], 2i5f06a6 [1.8, 3.1], qo467z6k [6.2, 7.4], 2xzj00bh [1.2, 3.2]

## U-TRN-BREAK-AND-FALL: The outgoing image breaks and its pieces fall away
*common · 4 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** Breaking with the old: disruption, a before/after, an ending.  
**Why it works:** Gravity is the most legible motion there is; a short crack or slice before the fall builds anticipation, and staged pieces with a pause make the reveal feel physical rather than a preset.

**Sequence**
1. Mark the break: a thin light line, crack or grid seams appear (2–4 frames, optional flash).
2. Pieces separate a few px and tilt slightly (the creep).
3. Pieces fall with gravity, staggered; the first slides, later ones drop.
4. Optional pause before the last piece so the reveal lands in two beats.
5. Next scene is revealed underneath, static, then its own entrance plays.

**Timing:** duration_s: 0.7–2.6 (blade version 1.07 s measured: pieces ~0.35 s each, ~0.3 s pause); pacing: Use as an act break; the pause before the last piece is the detail that sells it.  
**Easing:** Falls: LIB['in.cubic'] or C.leave on y (gravity), C.linear on rotation; crack creep C.drift. Stagger with react(i) so offsets are uneven.  
**Motion character:** Heavy, accelerating, with rotation drift; no settle (pieces leave frame).

**Build** (`BreakAndFall`; props: pieces: polygon[] in px (or 'grid' rows/cols or a blade line); start: frame; pauseBeforeLast: frames; children: outgoing scene; next: incoming scene)
- render next underneath; render children once per piece with clip-path: polygon(...)
- piece i starts at start + crackFrames + react(i)*k (+ pause for the last)
- y = tween(frame, si, f, 0, H*1.2, LIB['in.cubic']); x drift small; rot = tween(..., 0, ±8..25deg, C.linear)
- crack: draw the seam lines with stroke-dashoffset over 3 frames plus an optional 2-frame white flash

**Needs:** Outgoing frame rendered as a reusable layer that can be clipped into polygons. · **Tools:** remotion; svg; r3f?  
**Use for:** Before/after reveals, myth-busting, chapter breaks, dramatic intros, list exits.  
**Avoid for:** Premium calm tones, faces cut through the middle, frequent use.  
**Variations:** Single blade slice in two pieces with a staged pause.; Grid crack that creeps then scatters.; Pre-separated cards falling as a staggered exit.; Glass shards tumbling toward camera.  
**Combines with:** U-TRN-PIECEWISE-ASSEMBLE; U-TRN-LIGHT-LEAK-FLASH; TXT: headline stamp on the revealed scene  
**Sources:** xru7t28w [1.0, 2.07], 1qj447yl [0.6, 2.4], 03uc2we1 [1.0, 2.6], 9srx7u6j [6.3, 7.6]

## U-TRN-BLURRED-PUSH-CHAIN: Items push each other along one axis, feed-style
*common · 4 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** Next, next, next: a sequence or a feed.  
**Why it works:** Physical contact (one item pushing the next) explains the order without labels, and a single shared axis lets the eye stay in one place.

**Sequence**
1. Items laid on one strip.
2. Strip moves one item-length with blur on the move.
3. Hold for a read.
4. Repeat; the final item (title) decelerates longer.

**Timing:** duration_s: 0.3–0.5 per push; strip version 2.2 s with a 0.7 s final ease-out (measured); pacing: Push and hold on a steady beat.  
**Easing:** Each push: C.whip; final title C.land. Blur tied to velocity.  
**Motion character:** Snappy, rhythmic, no overshoot.

**Build** (`PushChain`; props: items: ReactNode[]; axis: 'x'|'y'; framesPer: number; pushFrames: number)
- k = item index reached; offset = -(k + progress(local, 0, pushFrames, C.whip)) * itemSize
- directional blur proportional to velocity
- final item uses C.land with a longer duration

**Needs:** Items of equal size. · **Tools:** remotion  
**Use for:** Step lists, logo walls, feeds, galleries with a closing title.  
**Avoid for:** Long reading content per item.  
**Variations:** Title rides in as the last car of an image train.; Vertical feed scroll.; Logo cards with captions.  
**Combines with:** U-TRN-WHIP-SMEAR-HANDOFF; U-TRN-LEAD-LINE-GUIDES-EYE; U-TRN-DEPTH-SLAM-EXCHANGE  
**Sources:** y73f6wd3 [0.5, 2.7], othpjsd8 [2.2, 4.5], i6fmyzk1 [4.3, 6.5]

## U-TRN-DISTORTION-PEAK-CUT: A whole-frame distortion peaks and the cut hides at the peak
*common · 4 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Digital disruption, energy, a jump.  
**Why it works:** At the distortion peak neither scene is readable, so the cut is free; symmetric build and release makes it feel like one event.

**Sequence**
1. Distortion ramps up over 3–5 frames.
2. Peak: frame unreadable (1–2 frames), swap scenes.
3. Distortion releases onto the next scene.

**Timing:** duration_s: 0.3–0.4 (measured 0.37 s); pacing: Hard rhythmic accent; repeatable on beats.  
**Easing:** Ramp LIB['in.cubic'] up, hard stop or LIB['out.cubic'] down; glitch variants use stepped (no easing) values.  
**Motion character:** Jittery, abrupt.

**Build** (`DistortCut`; props: mode: 'hslice'|'vslice'|'mosh'|'twirl'; start: frame; dur: frames; from: ReactNode; to: ReactNode)
- k = sin(pi * progress(frame, start, dur)) as intensity
- slices: render N clipped copies, each offset by rand(i + floor(frame/2))*k*maxOffset
- swap from->to at the middle frame
- mosh: overlay two-colour flood blocks with opacity k; twirl needs a shader (skip if no WebGL)

**Needs:** Displacement via slices (DOM clip) or a canvas/WebGL pass. · **Tools:** remotion  
**Use for:** Tech, gaming, music-led edits, hype reels.  
**Avoid for:** Calm, premium or accessibility-sensitive pieces (flashing).  
**Variations:** Horizontal slice smear.; Vertical strip smear with a noise frame.; Colour-flood datamosh.; Twirl warp.  
**Combines with:** U-TRN-COVER-BURST-IN-PLACE-SWAP; U-TRN-ANCHOR-LOCKED-MATCH-CUT; FX: RGB split  
**Sources:** s5bb1ypy [3.5, 6.27], txetu8he [3.3, 3.6], bxwtgogl [0.9, 1.3], lflfxvzq [7.1, 7.5]

## U-TRN-ANCHOR-LOCKED-MATCH-CUT: One element stays locked while the world cuts around it
*common · 3 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** Whatever the context, this thing is constant: the brand, the keyword, the promise.  
**Why it works:** With one element pixel-locked, the eye never has to re-find the subject, so cuts can be extremely fast without fatigue. The difference between plates becomes the message (variety, range, ubiquity).

**Sequence**
1. Fix the anchor's position and size; never animate it during the run.
2. Cut the plates on a steady grid (beat or fixed frame count).
3. Optionally alternate the anchor's colourway every other plate.
4. Optionally give each plate a slow push-in toward the anchor so the run feels alive.
5. End by letting the anchor finally move or be joined by the payoff line.

**Timing:** duration_s: 0.2–2 per plate (measured 0.23 s and ~1–2 s); pacing: Hard cuts on the beat; fast runs of 7 frames per plate feel energetic, 1–2 s plates feel editorial.  
**Easing:** Cuts are instant. The optional per-plate push uses C.linear or C.drift so speed is identical across plates and the cut stays invisible.  
**Motion character:** Anchor completely still; all energy lives in the cuts.

**Build** (`AnchorCycle`; props: anchor: ReactNode; plates: ReactNode[]; framesPerPlate: number or beat frames[]; alternateAnchorStyle: boolean)
- i = floor((frame - start) / framesPerPlate) clamped to plates.length-1 (or look up beat frames from timeline)
- render plates[i] full-frame; optional push: scale = mix(1, 1.06, local progress, C.linear)
- render anchor absolutely at a fixed position above plates; pick style by i % 2
- keep anchor outside any Sequence that remounts so it never re-animates

**Needs:** A set of 5–30 plates of the same framing; one anchor asset. · **Tools:** remotion  
**Use for:** Showing range (many templates, styles, uses), keyword emphasis, brand stingers, social hooks.  
**Avoid for:** Content where the plates need to be read in detail; viewers with photosensitivity at very fast rates (keep under ~3 flashes per second of high-contrast change).  
**Variations:** Radial zoom blur on the plates while the centred word stays sharp.; Backdrop locked, centrepiece swaps (inverse).; Anchor colourway alternates on every cut.  
**Combines with:** U-TRN-THEME-INVERT-AROUND-SUBJECT; U-TRN-COVER-BURST-IN-PLACE-SWAP; TXT: keyword highlight box  
**Sources:** fh10digd [0.0, 6.53], ouyets9e [0.0, 4.2], cewj0fsx [0.0, 3.9]

## U-TRN-DEPTH-SLAM-EXCHANGE: New layer slams in from in front of the camera as the old one recedes
*common · 3 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Next! Each new item outranks the last; momentum and accumulation.  
**Why it works:** Two opposite depth motions (one toward, one away) read as a single push through space. The incoming element arriving from oversized gives it impact; the outgoing one staying visible as a smaller layer preserves context.

**Sequence**
1. Outgoing layer starts receding (scale down, slight dim).
2. Incoming layer appears oversized, tilted and blurred, filling or exceeding the frame.
3. Incoming scale crashes down to its rest size; tilt and blur resolve together.
4. Small settle (1–3% overshoot) as it lands; receding layer keeps drifting.
5. Optional: flash a tiled repeat of the incoming card for 1–2 frames at the midpoint.

**Timing:** duration_s: 0.3–1.5 (punch measured at 0.34 s; slam ~0.3 + settle ~0.6); pacing: Repeats well as a chain, one slam per item on the beat.  
**Easing:** Incoming scale: C.land (arrives at speed, long settle) or LIB['out.expo']; for a harder hit withBounce(C.land, s, {share: 0.3}). Outgoing: C.heavy. Punch variant: in to the midpoint with LIB['in.cubic'], hard ease-out after.  
**Motion character:** Heavy, impact-led; slight overshoot on landing; the outgoing layer overlaps and keeps moving after the hit.

**Build** (`DepthSlam`; props: items: ReactNode[]; framesPer: number; inScale: number (1.6–2.5); tiltDeg: number; keepBehind: number of previous items still visible)
- for item i with start si: sIn = tween(frame, si, 9, inScale, 1, C.land); rot = tween(frame, si, 9, tiltDeg, 0, C.land)
- blur = 12px * (1 - progress(frame, si, 6, C.land))
- previous items: s = tween(frame, si, 18, 1, 0.7, C.heavy) with dim; render behind
- punch variant: add radial blur via several scaled copies at low opacity during frames si-3..si+3

**Needs:** Several media cards with matching aspect. · **Tools:** remotion; r3f?  
**Use for:** Montages of clips, feature lists, testimonials, energetic product reels.  
**Avoid for:** Calm premium pieces, long-form explainers where each item needs quiet reading time.  
**Variations:** Radial punch with a one-frame tiled flash.; Cut-outs swoop from in front into a collage.; Leave a stack of receding cards to show accumulation.  
**Combines with:** U-TRN-OBJECT-RUSHES-LENS; U-TRN-BLURRED-PUSH-CHAIN; TXT: kinetic stack  
**Sources:** s73o4gxc [2.13, 2.47], zd7xfgnd [0.6, 5.0], euf0oi7x [2.3, 3.8]

## U-TRN-DOT-BLOOM-REVEAL: A dot field blooms over the frame, then thins to reveal the result
*common · 3 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Processing: something is being generated or transformed between input and output.  
**Why it works:** A dot field is a visual stand-in for computation; it covers the swap completely at its densest point while still looking like part of the product. Fast fill and slower clear keep it from feeling like a loading screen.

**Sequence**
1. Click or trigger on the input.
2. Dots appear sparsely near the origin and spread outward as a radial wave.
3. Grid reaches full density covering the UI; swap scenes underneath.
4. Dots thin out in a random or reverse-radial order revealing the result.
5. Result settles; optional last dots fade.

**Timing:** duration_s: 0.7–2.0 (measured: fill ~0.5 s, reveal ~0.5 s); pacing: Sits between a cause (click) and an effect (result); fill faster than clear.  
**Easing:** Wave front radius: LIB['out.cubic'] (fast fill). Clear: per-dot thresholds against a C.drift progress; per-dot pop is a 3-frame scale with C.land.  
**Motion character:** Light, granular, digital; no overshoot.

**Build** (`DotBloom`; props: origin: {x,y}; pitch: px between dots; colors: token[]; fillFrames: number; clearFrames: number; before: ReactNode; after: ReactNode)
- precompute grid points; each dot gets d = distance to origin and r = rand(seed+i)
- fill: dot visible when d < R(frame) where R = tween(frame, start, fillFrames, 0, maxD, LIB['out.cubic'])
- swap before->after when coverage is full
- clear: dot hidden when r < progress(frame, start+fillFrames, clearFrames, C.drift)
- render dots on one canvas or a single SVG with <circle>; avoid thousands of DOM nodes

**Needs:** Input UI state and result state; accent colour token. · **Tools:** remotion; svg  
**Use for:** AI or generation products, search and processing steps, data transforms, before/after style changes.  
**Avoid for:** Organic or handmade brands; scenes where the before and after should be seen at once.  
**Variations:** Noise-grain version for a mood change.; Coloured accent dots spelling a shape at full density.; Reverse-radial clear back into the click point.  
**Combines with:** UI: cursor click press; UI: typing into a prompt field; U-TRN-CONVERGE-INTO-ONE  
**Sources:** z3dovp2p [3.5, 4.6], 5wjyhejn [1.9, 4.2], cg1a2jbn [1.6, 2.3]

## U-TRN-ELEMENTS-BECOME-LAYOUT: Hero elements travel into their role in the next layout
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** These are the pieces, and here is the structure they belong to: introduction then organisation.  
**Why it works:** Showing an element big first gives it attention; moving it (not cutting) into a smaller slot tells the viewer it is the same thing now organised, so the layout explains itself.

**Sequence**
1. Pop the elements in at hero size with overshoot, staggered.
2. Hold for a read.
3. Move them together to their slots on gentle arcs, shrinking.
4. Remaining slots or the band appear as they arrive.
5. New content (title, rows) fills around them.

**Timing:** duration_s: 1.0–3.0 (pops ~0.3 s each, travel ~1 s); pacing: Opening of a list or comparison section.  
**Easing:** Pops: spring({damping: 0.65}). Travel: arc(...) which uses C.land on x and C.heavy on y so the path curves naturally; stagger with react(i).  
**Motion character:** Bouncy introduction, calm organised travel; slight overlap between elements.

**Build** (`HeroToSlots`; props: items: ReactNode[]; heroRects: rect[]; slotRects: rect[]; start: frame; holdFrames: number)
- pop each item: s = springTo(frame, start + i*4, 0, 1, {damping: 0.65})
- travel: pos = arc(frame, start+hold+react(i), heroCentre_i, slotCentre_i, {weight: 1.2}); scale tween to slot/hero size
- render unfilled slots with an outline once travel passes 60%

**Needs:** Element assets and a defined destination layout. · **Tools:** remotion  
**Use for:** Listicles, step-by-step guides, comparisons, product line-ups.  
**Avoid for:** Single-subject scenes.  
**Variations:** Mirrored entries lock onto a shared band.; Hero item shrinks into the first slot of a list.; Reverse: slot item grows into hero for detail.  
**Combines with:** U-TRN-DIVE-INTO-WINDOW; U-TRN-CONVERGE-INTO-ONE; UI: stagger-cascade list fill  
**Sources:** 3jm3rzfi [0.1, 3.0], qjl8k3gr [2.5, 5.1], gpi0bl2r [1.9, 3.3]

## U-TRN-FIELD-BURSTS-PAST-CAMERA: A field of elements bursts outward past the camera
*common · 3 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Explosion of possibilities; clearing the stage for the one important thing.  
**Why it works:** Radial outward motion from the centre pulls focus to the centre by contrast; elements leaving past the camera feel like the viewer is moving forward.

**Sequence**
1. Field is calm (grid or drift).
2. Each element gets a vector away from the centre.
3. All accelerate outward and grow, with tumble and blur, staggered by distance from centre.
4. Headline grows from the centre as they leave.

**Timing:** duration_s: 0.6–1.8 (measured 0.67 s); pacing: Short and explosive.  
**Easing:** Outward: C.leave or LIB['in.expo']; headline grow C.land.  
**Motion character:** Explosive, accelerating, no settle; rotation drift.

**Build** (`RadialBurst`; props: items: {node, x, y}[]; centre: {x,y}; start: frame; dur: frames; payoff: ReactNode)
- v_i = normalize(item - centre); delay_i = round(|item-centre| / maxD * 3)
- p = progress(frame, start+delay_i, dur, C.leave); pos = item + v_i*p*D; s = 1 + p*3; rot = p*rand(i)*60
- payoff scale tween 0.6->1 with C.land from start+2

**Needs:** Field elements as separate layers. · **Tools:** remotion; r3f?  
**Use for:** Hook reveals, end of a gallery, 'everything you need' moments.  
**Avoid for:** Calm or minimal tones.  
**Variations:** Grid tiles shatter outward.; Bubbles burst past the lens.; Collapse to a tile first, then burst.  
**Combines with:** U-TRN-OBJECT-RUSHES-LENS; TXT: scale-in headline  
**Sources:** oin631za [3.33, 4.0], ai3pa3sx [4.0, 4.8], aky9f9zm [4.7, 7.17]

## U-TRN-THEME-INVERT-AROUND-SUBJECT: The ground inverts while the subject holds still
*common · 3 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** Mood or chapter shift without losing the subject: night to day, problem to solution.  
**Why it works:** Holding the subject still while the colour context flips isolates the meaning of the change to tone alone; contrast inversion is a strong, cheap signal.

**Sequence**
1. Subject settles.
2. Background colour changes by a contracting soft iris, a fade, or a hard palette cut.
3. Subject colour inverts at the midpoint so it stays readable.
4. Next content fades up on the new ground.

**Timing:** duration_s: 0.3–0.8 (measured 0.45 s fade; palette flip held ~0.8 s); pacing: A breath between sections; or a rhythmic accent on a continuous move.  
**Easing:** Fade: C.linear (measured near linear); iris contraction LIB['in.cubic']; palette flip is a hard cut.  
**Motion character:** Still subject, tonal change only.

**Build** (`GroundInvert`; props: from: theme token; to: theme token; mode: 'fade'|'iris'|'cut'; start: frame; dur: frames)
- fade: background = interpolateColors(progress(frame,start,dur), [0,1], [from.bg, to.bg])
- iris: draw from.bg as a circle whose radius shrinks to 0 with LIB['in.cubic'] over to.bg
- subject colour switches at p=0.5 (or follows luminance threshold)
- theme.ts THEMES gives the paired dark/light tokens

**Needs:** Light and dark versions of the subject (theme tokens). · **Tools:** remotion  
**Use for:** Logo end cards, light/dark product themes, problem-to-solution turns.  
**Avoid for:** Busy photographic backgrounds.  
**Variations:** Soft iris collapse.; Linear fade black to white.; Palette flip on a continuous move.  
**Combines with:** U-TRN-ACCENT-SHAPE-FLOODS-FRAME; U-TRN-ANCHOR-LOCKED-MATCH-CUT; LOGO: end-card lockup  
**Sources:** 6zh1ctqx [1.3, 1.6], 7l2wmgy7 [5.0, 5.45], ut8ed48z [1.46, 2.29]

## U-TRN-FOCUS-HANDOFF: Rack focus hands the frame to a new subject
*common · 3 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Shift of attention: what mattered recedes, the next subject takes over.  
**Why it works:** Depth-of-field is how cameras direct attention; blur is a soft, cinematic way to demote content without removing it.

**Sequence**
1. Outgoing layer blur rises and brightness drops.
2. Incoming subject rises or fades in sharp in front.
3. Optional: background crossfades to the next scene while blurred.
4. Background may refocus on the new scene.

**Timing:** duration_s: 0.8–2.0; pacing: Calm; a narrative turn rather than a cut.  
**Easing:** Blur and dim: LIB['inOut.sine']; subject rise C.land. Engine Scene already has a 4-frame blur dissolve for short versions.  
**Motion character:** Soft, no overshoot.

**Build** (`FocusHandoff`; props: back: ReactNode; front: ReactNode; start: frame; dur: frames; maxBlur: px)
- b = tween(frame, start, dur, 0, maxBlur, LIB['inOut.sine']); back filter blur(b) brightness(1-0.35*p)
- front y = tween(frame, start+4, dur, 60, 0, C.land); opacity follows
- for short dissolves reuse Camera.tsx Scene blur dissolve

**Needs:** Layered scene. · **Tools:** remotion  
**Use for:** Narrative explainers, problem-to-guide turns, calm brand closers.  
**Avoid for:** High-energy edits.  
**Variations:** Background swaps while blurred around a sharp constant.; Lockup blurs into a single line.  
**Combines with:** U-TRN-ANCHOR-LOCKED-MATCH-CUT; TXT: blur-in line  
**Sources:** p6dknael [3.4, 4.2], p1um23h8 [4.8, 7.2], juhld1qd [0.37, 1.6]

## U-TRN-SPLIT-PART-CENTRE: Content parts from the centre to make room
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Make way: the new thing arrives between the old ones.  
**Why it works:** Symmetric parting draws the eye to the centre seam where the next element appears; physical shoving shows the new item has weight.

**Sequence**
1. Seam appears at centre.
2. Halves move apart symmetrically (or are pushed by the growing element).
3. Incoming element grows or settles in the gap.

**Timing:** duration_s: 0.4–1.0; pacing: Opening or exit beat.  
**Easing:** Parting exit: C.leave with blur; pushed parting: C.heavy; panel opening C.land.  
**Motion character:** Symmetric, decisive.

**Build** (`SplitPart`; props: axis: 'x'|'y'; a: ReactNode; b: ReactNode; middle: ReactNode; start: frame; dur: frames)
- d = tween(frame, start, dur, 0, gap, C.heavy); a translate -d, b translate +d
- middle width = 2*d (pushed variant) or middle scale tween with C.land

**Needs:** Two separable halves. · **Tools:** remotion  
**Use for:** Title openers, product reveals between words, exits of two-line phrases.  
**Avoid for:** Asymmetric layouts.  
**Variations:** Card grows between words.; Panels part to reveal a recoiling title.; Two-line phrase splits to exit.  
**Combines with:** TXT: split headline; U-TRN-GRAPHIC-PANEL-SWEEP  
**Sources:** komdpa90 [2.4, 3.5], dxigeh1z [0.0, 0.97], zr2ipn29 [2.1, 2.6]

## U-TRN-GRAPHIC-PANEL-SWEEP: A flat graphic panel sweeps in and shoves the old content
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** A clean graphic break with energy; old content is pushed, not faded.  
**Why it works:** Panels with an angled or layered edge read as designed motion; letting the outgoing text ride the panel keeps continuity.

**Sequence**
1. Panel enters from an edge with a slanted or layered leading edge.
2. Outgoing text is pushed or rides along (tilting, blurring).
3. Panel settles as the new background or exits.
4. Optional: panel outline morphs into a meaningful glyph.

**Timing:** duration_s: 0.6–1.3; pacing: Mid-energy section change.  
**Easing:** Sweep: C.land (strong ease-out); stripes C.linear with offsets; morph spring.  
**Motion character:** Graphic, layered parallax, small settle.

**Build** (`PanelSweep`; props: panels: {color, angleDeg, speed}[]; dir: direction; start: frame; dur: frames; rider: ReactNode (outgoing text))
- each panel offset = tween(frame, start + i*2, dur*speed, D, 0, C.land)
- panel shape is a polygon with the slanted edge
- rider translate follows panel leading edge, rotate to angle, blur rising

**Needs:** Brand colour tokens. · **Tools:** remotion; svg  
**Use for:** Editorial reels, social explainers, bold brand pieces.  
**Avoid for:** Premium minimal tones.  
**Variations:** Slanted plane with riding header.; Layered stripe panels with rotated labels.; Shape pushes then morphs into a glyph.  
**Combines with:** U-TRN-CARRIER-OBJECT-WIPE; U-TRN-SPLIT-PART-CENTRE; TXT: rotated label  
**Sources:** l50bjgnb [1.4, 2.0], e400qz9z [2.2, 3.5], axoiic4g [2.0, 2.9]

## U-TRN-PLANE-TILT-HANDOFF: The frame becomes a plane in space that tilts out or in
*common · 3 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Stepping back to see the screen as an object, then entering again.  
**Why it works:** Turning the flat frame into a plane reveals depth and makes room for a 3D hero without a cut.

**Sequence**
1. Full-frame scene is a plane.
2. Plane rotates on X and recedes (or rises from the floor).
3. Space opens for a new object or the plane travels.
4. Plane returns to fill the frame or is replaced.

**Timing:** duration_s: 1.4–5; pacing: Slower, spacious move.  
**Easing:** C.heavy for big plane moves; C.land when rising to fill; spin-in C.land.  
**Motion character:** Weighty, smooth.

**Build** (`PlaneTilt`; props: scene: ReactNode; start: frame; dur: frames; tiltDeg: number; z: number)
- rotX = tween(frame, start, dur, 0, tiltDeg, C.heavy); translateZ = tween(..., 0, -z)
- render scene inside a perspective container (perspective ~1600px)
- optional 3D hero in Studio canvas on top

**Needs:** Scene renderable as a texture or a CSS-3D layer. · **Tools:** remotion; r3f?  
**Use for:** Product UI to 3D hero handoffs, app demos.  
**Avoid for:** Fast cutting.  
**Variations:** Rise from the floor.; Tilt away for a 3D emblem.; Pull out to a slab and back.  
**Combines with:** U-TRN-EDGE-ON-FLIP-SWAP; U-TRN-DIVE-INTO-WINDOW  
**Sources:** 3a0b9ldt [0.6, 2.2], b4h8j7vm [2.5, 4.1], 3reoqhoz [0.1, 4.9]

## U-TRN-COVER-BURST-IN-PLACE-SWAP: A brief burst covers a held element while its content swaps
*common · 3 clips · max craft 2 · complexity 1 · basis measured*

**Communicates:** Same slot, new value: cycling stats, options or ideas.  
**Why it works:** Keeping the container fixed makes the swap easy to read; a short cover (glitch, burst, passing object) supplies the energy and hides the swap.

**Sequence**
1. Container holds content.
2. Cover effect hits (or an object crosses it) for 6–9 frames.
3. Content swaps under the cover.
4. Cover clears; hold; repeat on an interval.

**Timing:** duration_s: 0.2–0.6 per swap (measured 0.3 s every 2 s); pacing: Regular interval or on a passing trigger.  
**Easing:** Cover is stepped/jittered; burst shape pops with spring({damping: 0.5}).  
**Motion character:** Punchy, contained.

**Build** (`CoverSwap`; props: items: ReactNode[]; interval: frames; cover: 'glitch'|'burst'|'pass'; coverFrames: number)
- i = floor((frame-start)/interval); local = (frame-start) % interval
- cover active when local < coverFrames; swap index at coverFrames/2
- glitch: 3–5 stripe clips offset by rand(frame); burst: SVG star shape scaled by spring

**Needs:** Content variants for the slot. · **Tools:** remotion; svg  
**Use for:** Stats cycling, option carousels, comic explainers.  
**Avoid for:** Content needing a smooth continuous read.  
**Variations:** Scan-stripe glitch every few seconds.; Passing icon triggers each swap.; Cartoon burst cover.  
**Combines with:** U-TRN-DISTORTION-PEAK-CUT; U-TRN-ANCHOR-LOCKED-MATCH-CUT; TXT: swap-replace  
**Sources:** hnn43n5u [1.85, 6.2], 6224ixog [0.9, 3.0], n8uhti8k [2.3, 2.9]

## U-TRN-CONTAINER-SHAPE-MORPH: One container morphs shape to host the next message
*occasional · 2 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Same thread, new topic: the conversation continues inside the same object.  
**Why it works:** The container is the continuity; changing only its geometry (corner radius, size, aspect) signals a new idea without losing the viewer's anchor. Shape change is easier to follow than a cut.

**Sequence**
1. Empty the container (contents fade or drop out, 4–6 frames).
2. Morph geometry: width, height, corner radius in one move.
3. Optional overshoot of size (fill the frame) before contracting.
4. Refill with the next message once the geometry settles.

**Timing:** duration_s: 0.35–1.0 (measured: rise 0.3 s, shrink 0.4 s with small settle); pacing: Quick; it is a pivot, not a scene.  
**Easing:** Geometry: C.whip for a decisive change or spring({response: 0.45, damping: 0.8}) for a soft settle; rise from the bottom edge with C.land.  
**Motion character:** Elastic but controlled; one small settle at the end.

**Build** (`MorphBox`; props: keys: [{frame, w, h, radius, glow}]; content: ReactNode per key)
- interpolate w, h, radius between keys with springTo or tween(..., C.whip)
- render a div with border-radius = min(radius, h/2) to avoid invalid pills
- content opacity 0 during morphs, MaskRise after each key settles
- glow: box-shadow spread tied to radius change for the horizon variant

**Needs:** A container component whose width, height and radius are animatable. · **Tools:** remotion; svg  
**Use for:** Product UI stories, chat or search interfaces, explainer topic pivots.  
**Avoid for:** Scenes without a clear container element.  
**Variations:** Horizon arc rises into a box then shrinks to a pill.; Square card rounds into a circle.; Pill stretches into a full card for the answer.  
**Combines with:** U-TRN-CONVERGE-INTO-ONE; U-TRN-ACCENT-SHAPE-FLOODS-FRAME; UI: prompt field typing  
**Sources:** s3n28nru [1.2, 2.2], is9jxwzn [2.9, 3.3]

## U-TRN-ORGANIC-MATTE-SPREAD: An organic matte, ink or burn, eats the old scene
*occasional · 2 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Organic, handmade change; erasing or burning away the old.  
**Why it works:** Noise-edged mattes feel physical and less mechanical than geometric wipes; several growth points cover the frame quickly.

**Sequence**
1. Seeds appear.
2. Matte grows from each seed with a noisy edge.
3. Blobs merge until the frame is covered.
4. Foreground subject (if any) stays above the matte.

**Timing:** duration_s: 0.7; pacing: Short accent between scenes.  
**Easing:** Threshold: LIB['out.cubic'] (blobs) or LIB['in.cubic'] (burn accelerating).  
**Motion character:** Organic, irregular.

**Build** (`NoiseMatte`; props: seeds: {x,y}[]; start: frame; dur: frames; edge: colour for burn or ink rim)
- for each pixel/cell: v = min over seeds of distance/maxD + noise1(...)*0.15
- covered when v < progress(frame, start, dur, curve)
- render via canvas or SVG feTurbulence + feComponentTransfer threshold
- edge band (v within 0.02 of threshold) tinted with edge colour

**Needs:** Noise function (engine noise1 or a canvas/WebGL shader). · **Tools:** remotion; svg  
**Use for:** Hand-drawn, editorial, documentary tones; cleaning a busy background.  
**Avoid for:** Clean tech UI pieces.  
**Variations:** Ink blobs from several points.; Burn hole from one point with a charred edge.  
**Combines with:** U-TRN-FOCUS-HANDOFF; FX: grain  
**Sources:** t70oxcpm [4.0, 4.7], mnqp2n6e [1.2, 1.9]

## U-TRN-PIECEWISE-ASSEMBLE: The incoming image assembles itself from offset rectangles
*occasional · 2 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Piecing it together: discovery, building a place or story.  
**Why it works:** Detail crops arrive first and the whole image last, giving a built-in zoom-out; small leftover offsets feel crafted.

**Sequence**
1. Blurred copy fills the frame.
2. First slice appears close-up.
3. Remaining slices pop in, staggered.
4. All scale down and rotate toward zero.
5. Settle with hairline offsets.

**Timing:** duration_s: 1.3–1.8 (measured ~1.8 s, ~0.1 s stagger); pacing: Title cards and chapter openers.  
**Easing:** Assembly: C.land (quick in, long ease-out); patches snap with no easing.  
**Motion character:** Converging, calm settle.

**Build** (`SliceAssemble`; props: src: image; slices: rect[]; start: frame; stagger: frames)
- each slice renders the image clipped to its rect with transform-origin at the rect centre
- s = tween(frame, start+i*stagger, 40, 1.4, 1.0, C.land); rot = tween(..., rand(i)*6-3, rand(i)*0.6, C.land)
- blurred full image behind at low opacity

**Needs:** One high-res photo. · **Tools:** remotion  
**Use for:** Location reveals, history chapters, photo essays.  
**Avoid for:** Faces; low-res images.  
**Variations:** Perfect alignment at the end.; Reverse as an exit.; Patches snap on behind a cut-out subject.  
**Combines with:** U-TRN-BREAK-AND-FALL; TXT: title over photo  
**Sources:** 036i3qei [0.4, 2.3], yaufarul [2.3, 3.6]

## U-TRN-LIGHT-LEAK-FLASH: A warm light-leak burnout hides the cut
*occasional · 2 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Memory, film, nostalgia; a flash of time passing.  
**Why it works:** Overexposure removes all detail, so any change underneath is hidden; the warm colour feels analog.

**Sequence**
1. Leak gradient sweeps in from an edge.
2. Peak blows out most of the frame (2–4 frames).
3. Swap underneath.
4. Leak clears revealing the next scene (or the same image re-cast in a new context).

**Timing:** duration_s: 0.3–0.4; pacing: Quick accent.  
**Easing:** Opacity up LIB['in.cubic'], down LIB['out.cubic']; sweep C.drift.  
**Motion character:** Soft, glowing.

**Build** (`LightLeak`; props: start: frame; dur: frames; tint: warm colour; from: edge)
- radial gradient layer with mix-blend-mode: screen
- intensity = sin(pi * progress(frame,start,dur))
- swap scenes at the peak frame

**Needs:** A procedural gradient (no stock overlay needed). · **Tools:** remotion  
**Use for:** Documentary, nostalgia, lifestyle and prop scenes.  
**Avoid for:** Clinical UI pieces; dark theme in strict brand palettes that forbid glow.  
**Variations:** Re-cast the same image in a new layout after the flash.; Pure flash between prop scenes.  
**Combines with:** U-TRN-BREAK-AND-FALL; U-TRN-ELEMENTS-BECOME-LAYOUT  
**Sources:** 942lvxw4 [1.2, 1.6], a4w3myqq [0.9, 1.4]

## U-TRN-PEEL-AWAY: A card peels off like a sticker to uncover the next
*occasional · 1 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Reveal underneath; playful, tactile.  
**Why it works:** Peeling is a familiar physical action; keeping the same spot makes it a clean in-place swap.

**Sequence**
1. Corner lifts with a highlight.
2. Curl travels diagonally across the card.
3. Card leaves; the card below is revealed.

**Timing:** duration_s: 0.4; pacing: Quick in-place swap.  
**Easing:** LIB['in.cubic'] on the curl position.  
**Motion character:** Tactile, accelerating.

**Build** (`PeelSwap`; props: top: ReactNode; under: ReactNode; corner: 'tr'|'br'...; start: frame; dur: frames)
- fold line moves from the corner across the diagonal with LIB['in.cubic']
- top clipped to the unpeeled side; mirrored copy clipped to the flap with a gradient and shadow
- under rendered below

**Needs:** Card art front and back. · **Tools:** remotion; svg; r3f?  
**Use for:** Playful UI, stickers, before/after.  
**Avoid for:** Serious tones.  
**Variations:** Peel as exit only.; Multiple stickers peel in sequence.  
**Combines with:** U-TRN-EDGE-ON-FLIP-SWAP; U-TRN-COVER-BURST-IN-PLACE-SWAP  
**Sources:** 4jituut3 [4.3, 4.7]
