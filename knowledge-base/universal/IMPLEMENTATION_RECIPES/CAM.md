# CAM recipes (34)

## U-CAM-CONNECTOR-HOP-NODE-TOUR: Camera travels along connectors from node to node, then reveals the network
*signature · 12 clips · max craft 4 · complexity 3 · basis estimated*

**Communicates:** These items are linked; follow the thread and you will see how they connect.  
**Why it works:** The camera path itself draws the relationship: travelling along a string or arrow makes the link felt, each stop is a readable close-up, and the final wide proves the web exists.

**Sequence**
1. open wide for a beat (optional) or tight on the first node
2. hold on node A while its content reads
3. camera eases along the connector (connector may draw ahead, or a small shape darts and the camera chases it)
4. land on node B with a slight rotate/tilt to the connector angle
5. repeat; legs may speed up toward the end
6. pull back to the whole network or settle on the hub where connectors converge

**Timing:** duration_s: 0.5-1.5 per leg, 0.6-1.5 holds; pull-back 0.5-1.6; pacing: hold-travel-hold rhythm; shorten later legs to build momentum  
**Easing:** Each leg C.heavy or inOut.cubic (slow push-off, decisive arrival); slight overshoot into a node is optional via spring damping 0.85. Rotation follows the connector angle with the same ease. Pull-back C.heavy.  
**Motion character:** Deliberate, weighted travel with motion blur at peak speed; nodes settle with a small follow-through tilt.

**Build** (`NodeTourCamera`; props: nodes: array of {x, y, rot, holdFrames}; edges: path per leg; legFrames: frames per leg; endMode: 'pullback' | 'hub')
- Lay nodes and connector paths in one world container.
- Build camera keys: for each leg, centre moves along the connector path sampled with progress(frame, s, legFrames, C.heavy); rotation tweens to the connector angle.
- Add directional blur proportional to camera speed (difference of positions between frames).
- Draw connectors ahead of the camera with stroke-dashoffset.
- End with a key that fits the whole board (or centres the hub) using C.heavy.

**Needs:** node layout with positions, connector paths, per-node content · **Tools:** remotion; svg; r3f  
**Use for:** investigations, story maps, org or concept maps, feature trees, roadmaps, testimonial boards  
**Avoid for:** fast hooks under 3 s; unrelated items (connectors imply causation)  
**Variations:** arrow draws toward frame edge and the camera follows it to discover the next point; darting shape fired from a hub leads the camera to each satellite; two-stop short form for a single comparison; 3D evidence board with rack focus per stop  
**Combines with:** U-CAM-RIDE-DRAW-TIP-REVEAL; U-CAM-EASED-TOUR-THEN-OVERVIEW; U-CAM-RACK-FOCUS-ARRIVAL  
**Sources:** l2fyiema [0.5, 13.9], 2c8pv0q2 [0.5, 6.2], 41on3m76 [0.8, 7.2], 450wrueg [1.3, 5.5]

## U-CAM-RIDE-DRAW-TIP-REVEAL: Camera rides the drawing tip, then pulls out to the whole shape
*signature · 10 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** Each step of a process or route matters on its own, and together they form one shape the viewer only sees at the end.  
**Why it works:** Withholding the overview turns a diagram into a journey: the eye is locked to the moving tip, so every label lands full-frame, and the final pull-out is a payoff that recontextualises everything already read.

**Sequence**
1. frame tight (2.5-4x) on the stroke origin
2. stroke draws; camera translation is locked to the tip position each frame
3. at each node the tip pauses briefly while the label writes on
4. after the last node, camera eases out to fit the whole shape (or hard-cuts wide)
5. full shape holds with a title

**Timing:** duration_s: 0.5-1.5 per step; pull-out 0.4-1.0; pacing: steady per-step rhythm, pull-out shorter and faster than the steps; hold the overview at least 1 s  
**Easing:** Tip progress per leg C.drift (ease-in-out) or near-linear; camera follows the tip exactly (no separate ease) or with drag() lag of a few frames. Pull-out C.heavy or out.expo for a decisive land.  
**Motion character:** Smooth, glued follow; slight lag gives weight. The pull-out is the one big move and should feel like a breath out.

**Build** (`TipFollowCamera`; props: path: SVG path d; nodes: array of {t, label}; zoom: close scale (e.g. 3); revealAt: frame of pull-out)
- Measure the path (getPointAtLength on a hidden path or precomputed samples).
- Drive draw progress per leg with progress(frame, legStart, legDur, C.drift); stroke-dashoffset reveals it.
- Camera centre = point at current length (optionally drag() for lag); scale = zoom.
- At revealAt tween scale to fit-bounds and centre to bbox centre with C.heavy.
- Labels: TextFx TypeOn keyed to each node's arrival frame.

**Needs:** an SVG path with known length and node positions · **Tools:** remotion; svg  
**Use for:** roadmaps, step lists, timelines, cycles, growth charts, journeys  
**Avoid for:** content where the overall shape is the first thing the viewer needs; very many nodes (tour becomes tedious)  
**Variations:** hard cut to the wide instead of a pull-out; whip across to the next unvisited edge instead of following every segment; progress-bar fill head instead of a line; steep perspective chase on a chart before a flat wide  
**Combines with:** U-CAM-CONNECTOR-HOP-NODE-TOUR; U-CAM-CLOSE-TO-CONTEXT-PULLBACK; U-CAM-PULLOUT-KEEPS-PACE  
**Sources:** 4wuv3jes [1.6, 12.6], vutbovas [1.0, 2.9], 2ljs88p0 [0.1, 7.8], clgxgnxj [0.9, 4.8]

## U-CAM-CLOSE-TO-CONTEXT-PULLBACK: Start too close to read, pull back to reveal the subject
*signature · 8 clips · max craft 4 · complexity 2 · basis estimated*

**Communicates:** Curiosity first, understanding second.  
**Why it works:** An abstract macro frame creates a question; the reveal answers it in one fast move, which is a strong hook.

**Sequence**
1. open on an illegible macro crop (blurred, tilted or rolled)
2. camera pulls back fast while rotating to level and focusing
3. decelerates as the subject becomes readable
4. full subject in context

**Timing:** duration_s: 0.3-2.0; pacing: fast start, long settle; often the first second of a piece  
**Easing:** out.expo or C.land: almost all scale change happens early. Roll and focus share the same ease.  
**Motion character:** Explosive start, soft landing.

**Build** (`MacroReveal`; props: fromScale: 6-12; fromRoll: deg; fromBlur: px; frames: number)
- Single key from {scale: fromScale, roll, blur} to identity with curve('out.expo').
- Apply blur filter tied to the same progress.
- Optional hard cut instead of the pull for the macro-to-wide.

**Needs:** high-res or vector subject · **Tools:** remotion  
**Use for:** hooks, character reveals, headline openers  
**Avoid for:** mid-sequence beats where orientation matters  
**Variations:** roll 120 degrees between corners of a shape before pulling out; cut from macro to wide; punch tight on the key data point, then pull back to the full chart  
**Combines with:** U-CAM-ONE-OF-MANY-PULLBACK; U-CAM-RIDE-DRAW-TIP-REVEAL; U-CAM-RACK-FOCUS-ARRIVAL  
**Sources:** vfbz0cr1 [0.3, 2.4], 5x45c4u0 [0.5, 1.0], 6nqi1mjh [0.0, 1.8], 3e60qbhw [4.9, 6.6]

## U-CAM-BUILD-FOLLOW-THEN-PULLOUT: Camera favours the newest item as a set builds, then pulls back to all
*signature · 6 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Here is the next one... and the next... and look how much it adds up to.  
**Why it works:** Keeping the newest item large gives each addition hero treatment without separate scenes; the final pull-back converts the sequence into a total, which is satisfying closure.

**Sequence**
1. tight on item 1 as it builds
2. item 2 enters; camera steps toward it so it dominates
3. repeat per item; older items slide to the edge
4. after the last item, pull back to frame the full set
5. hold

**Timing:** duration_s: 0.3-1.5 per item; pull-back 0.5-1.2; pacing: steps on beats; pull-back marks the end of the list  
**Easing:** Steps inOut.cubic or C.heavy (0.3-0.7 s); item entries C.land; pull-back C.heavy. Can step on twos for a stylised feel.  
**Motion character:** Rhythmic, forward-leaning; each step slightly anticipates the item's arrival.

**Build** (`BuildFollowCamera`; props: items: array of {x, y, enterFrame}; zoom: step scale; outroFrame: frame of pull-back)
- For each item, key the camera centre to the item at enterFrame - 4 (camera arrives just before content).
- Ease C.heavy over 0.4-0.7 s.
- Item entry via TextFx or a C.land scale.
- At outroFrame tween to fit-all.

**Needs:** ordered items with entry frames · **Tools:** remotion  
**Use for:** numbered lists, multi-line titles, card collections, chat stacks  
**Avoid for:** items needing comparison side by side from the start  
**Variations:** pixelated upcoming lines resolve as the camera arrives; camera chases each typing line of a multi-scale title; tilted camera over a stack of message cards  
**Combines with:** U-CAM-EASED-TOUR-THEN-OVERVIEW; U-CAM-ONE-OF-MANY-PULLBACK  
**Sources:** 70hpdvme [4.2, 7.8], m2z0n9a2 [0.1, 6.0], 8lj6c4cz [0.2, 7.4], ucf3mt5l [1.5, 8.4]

## U-CAM-DIVE-TO-DETAIL-RETURN: Dive from the overview to one key detail, then return
*signature · 6 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This small thing is the one that matters.  
**Why it works:** A sudden scale change singles out a detail far smaller than readable size; returning to the overview keeps the viewer oriented about where it lives.

**Sequence**
1. overview holds
2. fast push toward the detail (blur during travel)
3. detail acts: toggle switches, cursor clicks, icon fills, line highlights
4. hold ~1 s
5. return to overview (or whip off at an angle and reset)

**Timing:** duration_s: 0.1-0.9 dive, 1-2 s hold, 0.3-2 s return; pacing: dive fast, return slower  
**Easing:** Dive C.whip or in.expo into out.expo; return C.heavy. Snap variants use 3-frame punches with a tiny spring settle (damping 0.7).  
**Motion character:** Punchy in, relaxed out.

**Build** (`DetailDive`; props: target: {x, y, scale}; diveFrames: number; holdFrames: number; returnFrames: number)
- camAt keys: overview -> target (C.whip) -> hold -> overview (C.heavy).
- Motion blur from velocity during the dive.
- Trigger the detail action at arrival frame.

**Needs:** vector or high-res UI/document · **Tools:** remotion  
**Use for:** product demos, feature callouts, document evidence  
**Avoid for:** raster UI too low-res to zoom  
**Variations:** 3-frame snap punch for tiny toggles; dive into an icon until huge, icon fills with accent; whip off at a steep angle before reset; card swings into perspective for the close-up  
**Combines with:** U-CAM-FOLLOW-UI-ACTION; U-CAM-PRESENTER-CONTENT-PUNCH; U-CAM-ZOOM-THROUGH-PORTAL  
**Sources:** qmy0wh20 [1.3, 2.5], oqzmtwtt [7.8, 11.3], o82tk5av [2.2, 4.7], rhd46uao [4.9, 5.3]

## U-CAM-EASED-TOUR-THEN-OVERVIEW: Glide tour of a fixed arrangement, item by item, ending on the wide
*signature · 5 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Every piece deserves a look, and they belong to one collection.  
**Why it works:** One continuous world replaces cuts, so the viewer keeps spatial orientation; equal eased legs create a calm rhythm, and the final wide confirms the whole.

**Sequence**
1. show the whole or a single hero first
2. camera eases to item 1 and holds
3. next leg to item 2 (slight orbit or tilt adds depth)
4. repeat for each item
5. return to the full arrangement

**Timing:** duration_s: 0.8-2.5 per leg, 0.5-1.5 holds; pacing: even beats, a slower final pull-out  
**Easing:** C.heavy or inOut.cubic per leg; final overview C.heavy with a longer duration. Rhythmic feeds can use a periodic ease (~1.2 s period).  
**Motion character:** Calm, measured, no overshoot; optional slight orbit gives dimensionality.

**Build** (`LayoutTour`; props: stops: array of {x, y, scale, holdFrames}; legFrames: frames per leg; endKey: overview key)
- Place all items in one world container.
- Generate camAt keys from stops (ease C.heavy).
- Optionally blur non-current items by distance from camera centre.
- Append overview key; hold 1 s.

**Needs:** a fixed layout of 4-9 items · **Tools:** remotion; r3f  
**Use for:** portfolios, galleries, feature grids, product line-ups  
**Avoid for:** urgent hooks; content with one key message  
**Variations:** hero first, pull back to reveal grid, then tour; rhythmic evenly spaced pushes through a feed; tour around a hub step by step  
**Combines with:** U-CAM-ONE-OF-MANY-PULLBACK; U-CAM-WHIP-HOP-TOUR; U-CAM-SNAP-CUT-TOUR  
**Sources:** 6btq5tks [0.5, 6.5], 31lhbacs [0.1, 3.8], g850an7e [0.1, 12.4], o5dm0nyv [1.3, 8.4]

## U-CAM-WHIP-HOP-TOUR: Blurred whip-pans hop between stops on one big layout
*signature · 5 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Energy and abundance: lots to see, moving fast.  
**Why it works:** The whip hides the in-between with blur, so the eye jumps instantly and lands on a sharp, centred item; it keeps cut-like pace without breaking world continuity.

**Sequence**
1. land on stop A, hold
2. whip toward stop B: fast acceleration, heavy blur
3. snap-settle sharp on B
4. repeat
5. optional final whip out to the whole

**Timing:** duration_s: 0.15-0.5 per whip, 0.5-1 s holds; pacing: punchy; sync whips to beats  
**Easing:** C.whip (hang, snap, hang) or inOut.expo; blur amount = camera velocity. A small spring settle (damping 0.75) on landing reads as a hand-held whip.  
**Motion character:** Snappy, high energy, slight overshoot on landings.

**Build** (`WhipTour`; props: stops: positions; whipFrames: 4-15; holdFrames: frames)
- Camera keys with ease C.whip.
- Compute per-frame velocity from camAt(frame) - camAt(frame-1); apply directional blur (SVG feGaussianBlur stdDeviation on the axis, or stacked offset copies).
- Optional punch: add a short scale bump on landing.

**Needs:** large layout, motion blur · **Tools:** remotion  
**Use for:** testimonial walls, social proof, diagram sections, fast lists  
**Avoid for:** calm or premium-luxury tones  
**Variations:** whip, punch-in, then slow settle pull-back; whip along a diagram line to each section then whip out; whips across one oversized character to reveal its parts; whip down from a success card to a contrasting failure card  
**Combines with:** U-CAM-EASED-TOUR-THEN-OVERVIEW; U-CAM-STEPPED-PUNCH-ZOOM  
**Sources:** rtkxs7al [0.0, 2.63], 16zw6fcl [0.3, 8.6], ci0b4xpw [3.4, 8.2], qdul6jtc [1.2, 4.0]

## U-CAM-SNAP-CUT-TOUR: Jump-cut tour of tight framings before the wide
*signature · 5 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** Detail, detail, detail, then the whole picture.  
**Why it works:** Instant reframes without travel keep pace high and feel editorial, while staying in one designed world; the wide at the end assembles the fragments.

**Sequence**
1. wide or first tight crop
2. hard jump (0-2 frames) to the next tight framing
3. label builds in the crop
4. repeat every 0.5-1 s
5. cut or quick pull-out to the full board

**Timing:** duration_s: 0.45-1.0 per crop; pacing: metronomic; good on beat grids  
**Easing:** Jumps are instant or 1-2 frame snaps (C.whip compressed); labels C.reveal; the final pull-out out.expo.  
**Motion character:** Staccato, graphic, confident.

**Build** (`SnapTour`; props: crops: array of {x, y, scale, frames}; snapFrames: 0-2)
- Camera keys with dur 0-2 frames between crops.
- Optional target box draws around the next crop just before the jump.
- Final key: fit-all over 6-10 frames, out.expo.

**Needs:** one large composed layout · **Tools:** remotion  
**Use for:** feature lists, mood boards, HUD/tech reveals, documentary boards  
**Avoid for:** calm narrative pieces  
**Variations:** dashed target box then zoomed crop, repeated deeper (zoom chain); quarter-by-quarter snaps around an orbit diagram; stepped jumps further along one line of type  
**Combines with:** U-CAM-STEPPED-PUNCH-ZOOM; U-CAM-EASED-TOUR-THEN-OVERVIEW  
**Sources:** 6zxjkd0g [3.0, 5.4], j4rcoucy [2.2, 7.4], onibdfhc [1.5, 9.1], qmunr0u8 [0.1, 5.3]

## U-CAM-CYLINDER-CAROUSEL: Cards on a rotating cylinder take turns at the front
*signature · 5 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** A collection that keeps going.  
**Why it works:** Rotation brings each item forward in turn with natural scale and depth changes; constant motion is hypnotic for backgrounds and showcases.

**Sequence**
1. cards fly in from depth or swoop in oversized
2. assemble on the cylinder
3. rotate steadily; front card grows, rear cards shrink and darken
4. optional slow-down

**Timing:** duration_s: ~4 s per revolution; entry 0.6-2.5; pacing: continuous loop under other content  
**Easing:** Rotation linear; entry out.expo; settle out.expo over several seconds.  
**Motion character:** Hypnotic, steady.

**Build** (`CylinderRing`; props: items: nodes; radius: px; degPerSecond: number; inside: bool)
- Each card: rotateY(i*360/N + angle) translateZ(radius).
- angle = frame/fps * degPerSecond.
- Fade/darken by cos(angle) to fake lighting.
- Entry: cards from z -2000 with out.expo staggered by react(i).

**Needs:** N media cards · **Tools:** remotion; r3f  
**Use for:** portfolio reels, media collections, background loops  
**Avoid for:** reading card text  
**Variations:** shallow flattened ring with depth swaps; inside-cylinder panels sliding past; multi-row column assembling from specks  
**Combines with:** U-CAM-SPIN-DOWN-TO-PICK; U-CAM-ORBIT-SWARM  
**Sources:** 85g7czg8 [0.3, 8.0], eyv9ck49 [0.1, 8.0], q5nqlbvx [4.0, 7.4], jw2nvylp [0.0, 7.3]

## U-CAM-PRESENTER-CONTENT-PUNCH: Camera alternates between presenter and the content they show
*common · 7 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Look at what I'm showing you, then back to me.  
**Why it works:** The presenter supplies trust and gesture; the punch-in supplies legibility. Keeping a hand or arm in frame preserves the link between person and content.

**Sequence**
1. wide two-shot
2. presenter gestures or points; content pops where they aim
3. camera punches or glides in on the content (hand stays at the edge)
4. hold for reading
5. return to the wide or whip to the next item

**Timing:** duration_s: 0.3-0.7 per move, 0.5-2.2 s holds; pacing: moves on speech emphasis  
**Easing:** Snaps C.whip with blur; softer glides C.heavy following the pointing line.  
**Motion character:** Conversational and quick; overshoot is fine for energetic tones.

**Build** (`PresenterPunch`; props: wide: key; targets: array of {x, y, scale, at, hold}; style: 'snap' | 'glide')
- Wrap presenter + content layers in one camera container.
- Key camera to each target at gesture frames (C.whip for snaps, C.heavy for glides).
- Keep the hand inside frame by choosing centre offsets.
- Return to wide key.

**Needs:** presenter footage with gesture timings · **Tools:** remotion  
**Use for:** talking-head explainers, UGC, tutorials, reviews  
**Avoid for:** no presenter  
**Variations:** close-up first, then context beside the presenter; follow the line of a pointing arm; group entry then push-and-return  
**Combines with:** U-CAM-DIVE-TO-DETAIL-RETURN  
**Sources:** 6dk584i3 [0.4, 5.7], sddqhboz [2.3, 6.2], nv1df6es [2.7, 5.3], eon58oen [2.6, 5.1]

## U-CAM-ONE-OF-MANY-PULLBACK: Pull back to reveal the hero is one of many
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This is not a one-off; there are many more like it.  
**Why it works:** The viewer invests in a single item first, then the reveal multiplies that investment into scale.

**Sequence**
1. single item full-frame, content builds
2. camera pulls back; neighbours enter from all edges
3. optional: grid tilts into a steep plane and the camera glides across
4. optional: only the hero stays sharp, others soft

**Timing:** duration_s: 0.8-1.7 pull-back; pacing: after the hero has been read  
**Easing:** C.heavy or out.expo; tilt starts in the last third with C.drift.  
**Motion character:** Expansive, smooth.

**Build** (`OneOfManyReveal`; props: hero: node; grid: items; fromScale: number; tilt: deg)
- Grid world with hero at centre.
- Scale camera fromScale -> fit with C.heavy.
- Optional CSS 3D rotateX on the grid plane during the last third.
- Blur non-hero tiles by distance.

**Needs:** many similar items · **Tools:** remotion; r3f  
**Use for:** UGC/testimonial volume, community, library size, many questions  
**Avoid for:** unique items  
**Variations:** pull back then lines draw from the block to the frame edges; hero stays sharp, others soft  
**Combines with:** U-CAM-EASED-TOUR-THEN-OVERVIEW; U-CAM-ANGLED-PLANE-TRACK  
**Sources:** 4lnja4ue [1.1, 3.9], d5fwq84h [0.1, 1.8], 7so1kvy2 [1.8, 5.5], d54k5cth [7.9, 9.0]

## U-CAM-LATERAL-TRUCK-PARALLAX: Sideways truck past subjects at different depths
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Next subject, same world.  
**Why it works:** Parallax between foreground, subject and backdrop gives cheap but convincing depth, and a blurred foreground passing the lens makes handoffs feel physical.

**Sequence**
1. subject A framed with its title
2. camera trucks sideways; foreground layer moves fastest, backdrop slowest
3. next subject passes large and blurred in front, then settles sharp as the new hero
4. previous subject shrinks or slides out
5. repeat; optional final pull back to the whole row

**Timing:** duration_s: 0.5-2 per truck; pacing: even beats per subject  
**Easing:** C.heavy per truck; last stop eases longer. Layer offsets = camera x * depth factor.  
**Motion character:** Smooth, dimensional.

**Build** (`ParallaxTruck`; props: layers: array of {depth, children}; stops: x positions)
- Camera x keyed per stop with C.heavy.
- Each layer translateX = -camX * depth.
- Blur foreground by depth; scale subject when it becomes hero.

**Needs:** cut-out subjects and layered props · **Tools:** remotion  
**Use for:** lists of people/products/features, character line-ups  
**Avoid for:** flat UI-only content  
**Variations:** layout slides like a conveyor, pushing title stack off one edge; close truck along angled panels then quick pull back  
**Combines with:** U-CAM-ANGLED-PLANE-TRACK; U-CAM-BUILD-FOLLOW-THEN-PULLOUT  
**Sources:** fkemo744 [0.0, 6.9], zksvp17e [1.5, 4.2], 4inf7wr8 [1.6, 4.0], 12t8wsm5 [0.3, 2.3]

## U-CAM-DEPTH-WAYPOINT-TOUR: Fly between labels hung at different depths and angles
*common · 4 clips · max craft 3 · complexity 4 · basis estimated*

**Communicates:** One idea at a time, inside a spatial world.  
**Why it works:** Each word or label gets its own face-on moment, and the travel between them through real depth (with roll to match tilt and focus pulls) makes a phrase feel like a place.

**Sequence**
1. face waypoint 1 (others blurred)
2. fly to waypoint 2, rolling to match its tilt; previous rushes past
3. focus pulls to the new waypoint
4. repeat
5. optional final wide

**Timing:** duration_s: 0.8-1.5 per move, 1.2-2 s holds; pacing: one word/label per beat  
**Easing:** C.heavy per move; roll same ease; focus via blur tied to distance from focal plane.  
**Motion character:** Floating, cinematic.

**Build** (`WaypointFlight`; props: waypoints: array of {pos, rot, holdFrames})
- Interpolate camera position with C.heavy per leg; slerp orientation to face each waypoint.
- Blur per object by |z - focusZ|.
- Use Studio for lighting if objects are 3D.

**Needs:** 3D scene · **Tools:** r3f; remotion  
**Use for:** kinetic phrases, feature labels around a product, pedestal showcases  
**Avoid for:** long text  
**Variations:** pedestal row: push past each item to the next; labels around a single footage plane  
**Combines with:** U-CAM-PLUNGE-THROUGH-CROWD-TO-ONE; U-CAM-RACK-FOCUS-ARRIVAL  
**Sources:** lmw2l6pf [0.1, 7.9], bie18hko [0.0, 8.2], m72ugvvm [1.4, 4.8], 2ouhzqg2 [1.5, 5.2]

## U-CAM-TILTED-SCREEN-DRIFT: Screenshot on a tilted 3D plane explored by a slow drifting camera
*common · 4 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** A premium look at the product interface.  
**Why it works:** Perspective and shallow focus turn a flat screenshot into an object; slow continuous drift keeps it alive without demanding attention.

**Sequence**
1. slab arrives (fast fly-in from depth or fades in)
2. camera pushes close and glides diagonally
3. a focus band travels across the UI
4. pull back to the whole page or pose changes to lead with another corner

**Timing:** duration_s: 3-6; pacing: background-level continuous movement; moves of ~1-1.5 s if stepped  
**Easing:** Arrival out.expo (~0.4 s), then C.drift or linear drift; pose changes inOut.cubic with no holds.  
**Motion character:** Calm, floating, premium.

**Build** (`ScreenSlab`; props: src: image; poses: array of {rx, ry, rz, z, x, y}; focusBand: bool)
- Plane with perspective; tween between poses with C.drift.
- Focus band: mask gradient blur that slides across.
- Fixed light beam layer that does not move with camera (parallax contrast).

**Needs:** high-res screenshot · **Tools:** remotion; r3f  
**Use for:** SaaS/web product showcases, landing page reveals  
**Avoid for:** reading UI detail  
**Variations:** corner-led pose cycle; fixed light beam behind; fast fly-in handing off to slow drift  
**Combines with:** U-CAM-FOLLOW-UI-ACTION; U-CAM-FLAT-TO-PERSPECTIVE-SWING  
**Sources:** 5x42zq19 [2.9, 7.2], 5080r8ne [1.3, 4.6], 9p1zwgjj [0.1, 8.0], z3bupywr [0.3, 7.0]

## U-CAM-ROSTRUM-DOCUMENT: Rostrum camera explores a printed page in slow stops
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Evidence from the record.  
**Why it works:** The documentary rostrum move (slide plus a few degrees of rotation, easing to near-stop) mimics a reader's eye over an archive and lends authority.

**Sequence**
1. start tight on a region (portrait, headline)
2. glide and rotate a few degrees to the next block
3. ease to near-stop
4. repeat; optionally defocus-jump between regions

**Timing:** duration_s: 1.2-2 per move; pacing: slow, reflective  
**Easing:** inOut.sine / C.drift; rotation 2-8 degrees on same ease. Defocus jump: blur in/out ~0.3 s each.  
**Motion character:** Gentle, deliberate, never fully still (Ken Burns).

**Build** (`RostrumCam`; props: stops: array of {x, y, scale, rot})
- camAt keys extended with rotation, ease C.drift.
- Add a very slow continuous drift between keys so it never freezes.

**Needs:** a composed page · **Tools:** remotion  
**Use for:** history, biographies, investigations, news  
**Avoid for:** modern product stories  
**Variations:** defocus jump between regions; low perspective skim from face to headline  
**Combines with:** U-CAM-FLAT-LAY-TOUR; U-CAM-HANDHELD-NOISE  
**Sources:** 0g73mxs4 [0.0, 4.3], 942lvxw4 [1.6, 8.27], vl24lxux [0.0, 5.5], 1gmd47dq [3.0, 3.7]

## U-CAM-FLAT-LAY-TOUR: Overhead camera tours a desk of props, one beat per stop
*common · 4 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Pieces of a story laid out on a table.  
**Why it works:** A top-down camera that glides and rolls feels tactile and curated; placing type on the props themselves makes words part of the world.

**Sequence**
1. overhead wide or close on first prop
2. glide and roll 10-25 degrees to the next area
3. one event per stop (sticker lands, label appears, magnifier slides)
4. repeat; optional continuous slow rotation and zoom

**Timing:** duration_s: 0.8-2 per glide, ~2-3 s per stop; pacing: unhurried storytelling  
**Easing:** C.heavy glides with overlapping roll; continuous variant C.drift.  
**Motion character:** Tactile, curated, overlapping.

**Build** (`FlatLayTour`; props: stops: array of {x, y, rot, scale, event})
- Desk world with props and in-plane text.
- camAt keys with rotation; C.heavy.
- Per-stop event fired at arrival frame.
- Environment for key light and vignette.

**Needs:** prop cut-outs or 3D props · **Tools:** remotion; r3f  
**Use for:** investigations, crafts, case files, product scatter  
**Avoid for:** abstract topics  
**Variations:** continuous rotating overhead; spotlit drift settling on one object among copies  
**Combines with:** U-CAM-ROSTRUM-DOCUMENT  
**Sources:** 7ttpxiq2 [0.5, 12.3], gj27sj1h [0.3, 10.3], jqtdwn0h [0.0, 6.53], h3fqrj8y [0.3, 2.3]

## U-CAM-PLUNGE-THROUGH-CROWD-TO-ONE: Plunge through layers of similar objects to land on the one
*common · 3 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Out of all these options, this is the one.  
**Why it works:** Objects rushing past the lens give real speed and depth; the sudden calm on a single centred subject reads as selection.

**Sequence**
1. slow drift over the cluster
2. camera accelerates forward; near objects swing out past the edges with blur
3. brief clear moment
4. hero holds centre, crowned or backed by a colour card

**Timing:** duration_s: 1-3 total; plunge ~1; pacing: slow build, fast plunge, hard stop  
**Easing:** Plunge in.expo or ramp.speedUp into a hard stop (out.expo over 4-6 frames).  
**Motion character:** Accelerating, rushing, abrupt settle.

**Build** (`DepthPlunge`; props: count: objects; depthRange: z span; hero: node)
- Place objects with rand(seed) positions over a z range.
- Camera z = tween(frame, s, d, z0, z1, curve('in.expo')).
- Fade/blur objects as they pass behind the camera.
- Hero at z1 with a hard settle.

**Needs:** instanced objects in depth · **Tools:** remotion; r3f  
**Use for:** choose-us, winner reveals, finding the signal  
**Avoid for:** neutral comparisons  
**Variations:** through a crowd of figures to one; through floating UI cards to a hero word  
**Combines with:** U-CAM-DEPTH-WAYPOINT-TOUR; U-CAM-ZOOM-THROUGH-PORTAL  
**Sources:** 57kaj74e [0.0, 1.1], id3p92jn [0.0, 3.6], z2dugjhz [1.7, 2.7]

## U-CAM-REFRAME-MAKE-ROOM: Reframe a settled title to make room for the next element
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Same idea, now with its proof or partner.  
**Why it works:** Moving the camera (rather than re-laying out) keeps the title as an anchor while opening negative space where the next element lands.

**Sequence**
1. title settled centre
2. camera scales/shifts so the title moves aside (can crop it at the edge)
3. newcomer enters into the freed space during the move

**Timing:** duration_s: 0.5-2; pacing: newcomer starts within the reframe, not after  
**Easing:** C.heavy for the reframe; newcomer C.land offset by 2-4 frames (react()).  
**Motion character:** Overlapping, efficient.

**Build** (`MakeRoomReframe`; props: shift: {x, y, scale}; enterOffset: frames)
- camAt key to the shifted framing (C.heavy).
- Incoming element enters with C.land at reframe start + react(1).

**Needs:** title and one incoming element · **Tools:** remotion  
**Use for:** title + illustration, headline + card, text + logo  
**Avoid for:** full-screen statements  
**Variations:** blurred zoom-out shrinks oversized text to one side for a logo; stepped lateral drift that half-crops the headline  
**Combines with:** U-CAM-HERO-TO-SATELLITE-PAN  
**Sources:** 0x6xaarp [3.0, 3.7], 5xyxc3u5 [1.1, 1.8], 8pe21iqd [2.6, 4.8]

## U-CAM-HERO-TO-SATELLITE-PAN: Pan from a hero to smaller companions, then frame them together
*common · 3 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Main idea, plus its supporting pieces.  
**Why it works:** Each satellite gets its own discovery moment, and the final framing explains the hierarchy by relative size.

**Sequence**
1. hero pops in, holds
2. camera sways to satellite A (blur)
3. sways back past the hero to satellite B
4. recentre and pull back to show all

**Timing:** duration_s: 2-3 total; pacing: sways ~0.5 s each  
**Easing:** inOut.cubic sways; pull back C.heavy.  
**Motion character:** Pendulum-like.

**Build** (`SatellitePan`; props: hero: pos; satellites: pos[])
- camAt keys hero -> each satellite -> fit-all.

**Needs:** hero + 1-3 smaller items · **Tools:** remotion  
**Use for:** brand and sub-brands, core idea and supports  
**Avoid for:** equal-weight lists  
**Variations:** lines connect satellites on the pull-back; vertical sway  
**Combines with:** U-CAM-REFRAME-MAKE-ROOM; U-CAM-CONNECTOR-HOP-NODE-TOUR  
**Sources:** 08py7trp [0.7, 2.9], x7h6w42o [0.0, 2.83], efeim33t [0.3, 3.6]

## U-CAM-ANGLED-PLANE-TRACK: Track along cards laid on a steep perspective plane
*common · 3 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** A sequence or timeline with momentum.  
**Why it works:** Perspective makes each card swing through a hero position and smear away, giving speed and order at once.

**Sequence**
1. brief overview flash (optional)
2. camera swoops to a tilted close view
3. tracks along the row; each card passes through hero position
4. progress line fills between markers

**Timing:** duration_s: 1.2-1.7 per card; pacing: near-linear travel, or eased steps  
**Easing:** Near-linear track or C.drift steps; swoop-in out.expo.  
**Motion character:** Flowing, conveyor-like.

**Build** (`PlaneTrack`; props: tilt: deg; cards: nodes; speed: cards per second)
- Container with perspective; plane rotateY(tilt).
- translateX along plane by tween(..., C.linear) or stepped C.drift.
- Infinite loop variant: modulo card positions.

**Needs:** CSS 3D or R3F · **Tools:** remotion; r3f  
**Use for:** timelines, galleries, feeds  
**Avoid for:** dense text  
**Variations:** infinite oblique conveyor loop  
**Combines with:** U-CAM-LATERAL-TRUCK-PARALLAX; U-CAM-FLAT-TO-PERSPECTIVE-SWING  
**Sources:** i07a6aip [0.0, 10.0], 8vyjrr07 [0.5, 6.9], fkhvyz8s [0.0, 9.6]

## U-CAM-VERTICAL-TILT-HANDOFF: Camera tilts down the same world to the next point
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** This leads to that.  
**Why it works:** A vertical move in one continuous world links two stacked compositions; a guide line or whip makes it read as connection rather than scroll.

**Sequence**
1. first composition holds
2. guide line grows down (optional) or camera whips down with blur
3. arrive on second composition; card rises in or push-in on its number

**Timing:** duration_s: 0.4-1.8; pacing: single move between beats  
**Easing:** Tilt C.heavy; whip variant C.whip with blur; arrival push C.land.  
**Motion character:** Directed, gravity-led.

**Build** (`TiltHandoff`; props: dy: px; guide: bool)
- camAt y key with C.heavy.
- Guide line stroke-dashoffset tied to the same progress.

**Needs:** two stacked compositions · **Tools:** remotion; svg  
**Use for:** problem to solution, hero to social proof, success vs failure contrast  
**Avoid for:** landscape layouts with little vertical room  
**Variations:** guide line leads; whip down to a contrasting card  
**Combines with:** U-CAM-WHIP-HOP-TOUR; U-CAM-CONNECTOR-HOP-NODE-TOUR  
**Sources:** lztxj0lt [2.3, 3.8], snslhxky [3.0, 5.3], 0htithrj [0.9, 2.7]

## U-CAM-FLAT-TO-PERSPECTIVE-SWING: Flat layout swings into a perspective hero angle and keeps turning
*common · 3 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** It just became dimensional and important.  
**Why it works:** Built flat, then tipped into 3D: the change of dimension signals a shift from information to showcase.

**Sequence**
1. element builds flat
2. quick rotation into perspective (or swoop close along it with blur)
3. camera pushes close or the plane keeps slowly turning

**Timing:** duration_s: 0.15-2.7; pacing: fast tip, slow continuation  
**Easing:** Tip out.expo or C.land (0.15-1.2 s), then linear drift.  
**Motion character:** Snap then float.

**Build** (`PerspectiveTip`; props: toRot: {x, y, z}; drift: deg/s)
- Tween rotation 0 -> toRot with C.land.
- Continue rotation linearly by drift.

**Needs:** CSS 3D · **Tools:** remotion  
**Use for:** headline bands, list finales, product hero angles  
**Avoid for:** text that must stay readable after the tip  
**Variations:** swoop through a finished list leaving it tilted  
**Combines with:** U-CAM-TILTED-SCREEN-DRIFT; U-CAM-ANGLED-PLANE-TRACK  
**Sources:** 97fa1k78 [1.4, 3.0], gm9tb0r0 [7.5, 8.7], 29f6cnqo [2.6, 5.3]

## U-CAM-PULLOUT-KEEPS-PACE: Camera widens to keep up with something growing
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This is getting bigger than the frame can hold; the scale of the result is the point.  
**Why it works:** When the zoom is tied to progress, the camera itself seems to struggle to contain the growth, which dramatises acceleration or distance far more than a static chart.

**Sequence**
1. tight on the start; tip moves slowly
2. as the tip accelerates or climbs, camera scale decreases in step
3. tip stays near the frame edge, as if barely kept in
4. goal or peak arrives in frame; camera settles

**Timing:** duration_s: 1.8-3; pacing: slow start, fastest at the end; one continuous move  
**Easing:** Camera scale is a function of tip position (fit tip + margin), smoothed with drag(); tip progress uses an ease-in (in.cubic or ramp.speedUp) to sell acceleration, ending on out.expo settle.  
**Motion character:** Elastic, slightly lagging, ends on a confident settle.

**Build** (`GrowthFitCamera`; props: series: points; margin: px kept around tip; minScale: final fit scale)
- Compute tip point from progress(frame, s, d, curve('ramp.speedUp')).
- Target scale = min(start, frameSize / (bbox(origin, tip) + margin)).
- Smooth target with drag() so the camera lags then catches up.
- Clamp to minScale at the end and hold.

**Needs:** path or data series with tip position · **Tools:** remotion; svg  
**Use for:** exponential growth, milestones reached, distance travelled  
**Avoid for:** flat or declining data  
**Variations:** marker climbing a route to a summit; counter beside the tip  
**Combines with:** U-CAM-RIDE-DRAW-TIP-REVEAL  
**Sources:** i3xoej6f [0.3, 3.5], 0tpjzr0f [0.7, 2.9]

## U-CAM-FOLLOW-UI-ACTION: Camera follows the cursor or caret across an oversized interface
*occasional · 2 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Watch the product do its thing, step by step.  
**Why it works:** Scaling the UI so only one element fits means each action is legible on a phone screen; following the caret creates a natural reading path from input to result.

**Sequence**
1. zoom into the input as typing starts
2. camera tracks the caret sideways
3. glide to the send/submit control just as the cursor clicks
4. track to the result

**Timing:** duration_s: 0.3 push, 1.5 per glide; total 3-5; pacing: camera arrives a few frames before each action  
**Easing:** Glides C.heavy; caret follow uses drag() lag so the camera feels operated, not glued.  
**Motion character:** Smooth, purposeful, slightly lagged.

**Build** (`UIFollowCam`; props: uiScale: number; waypoints: array of {x, y, at}; lagFrames: number)
- Render UI at uiScale inside a camera container.
- Camera centre follows caret x during typing via drag(); waypoints for button and result keyed C.heavy.
- Cursor click sim at arrival frames.

**Needs:** vector UI mock with element positions and action timings · **Tools:** remotion  
**Use for:** SaaS demos, prompt-to-result flows, onboarding  
**Avoid for:** dense dashboards where context is needed  
**Variations:** single-axis strip of UI scrolled like a film; end with pull-back to full window  
**Combines with:** U-CAM-DIVE-TO-DETAIL-RETURN; U-CAM-TILTED-SCREEN-DRIFT  
**Sources:** assd4vsg [1.1, 4.6], zsfsk4fh [0.5, 5.6]

## U-CAM-PULLBACK-INTO-SCREEN: Pull back to show the footage is on a screen
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** What you were watching lives inside something: a TV, an editor, a device.  
**Why it works:** Recontextualising the full-frame image adds a narrative layer (viewers watching, the tool that made it) without a cut.

**Sequence**
1. footage full-frame
2. pull back: bezel or UI edges appear
3. keep pulling to the room or full app
4. optional: tilt down and glide along a timeline

**Timing:** duration_s: 1.4-2.3; pacing: one smooth move, then a slow drift  
**Easing:** C.heavy; follow-on drift C.drift.  
**Motion character:** Smooth, narrative.

**Build** (`ScreenPullback`; props: screenRect: rect in container; frames: number)
- Footage mapped to the screen rect.
- Camera scale = fullFrame/screenRect at start -> 1 with C.heavy.

**Needs:** container artwork with a screen rectangle · **Tools:** remotion  
**Use for:** documentary framing, tool demos, nostalgia  
**Avoid for:** short hooks  
**Variations:** pull into an editor, then glide along its timeline  
**Combines with:** U-CAM-CLOSE-TO-CONTEXT-PULLBACK; U-CAM-TILTED-SCREEN-DRIFT  
**Sources:** reip4xai [10.1, 12.4], cuwfdux1 [0.2, 5.0]

## U-CAM-LOCKED-SUBJECT-SCROLLING-WORLD: Subject stays centred while the world scrolls beneath
*occasional · 2 clips · max craft 2 · complexity 2 · basis measured*

**Communicates:** Ongoing travel or progress.  
**Why it works:** Locking the camera to a moving subject makes the background carry the motion, so the subject is always readable and the journey feels continuous.

**Sequence**
1. subject centred
2. world scrolls/rotates at steady speed
3. subject bobs lightly
4. arrive at destination

**Timing:** duration_s: 2-6; pacing: constant  
**Easing:** Linear travel (constant speed) with a light wiggle() bob on the subject.  
**Motion character:** Steady, treadmill-like.

**Build** (`FollowWorld`; props: path: route; speed: px/frame)
- Subject point on path at linear progress.
- World transform = -point, rotate to path tangent optionally.
- Subject bob via wiggle().

**Needs:** tileable backdrop or long route path · **Tools:** remotion; svg  
**Use for:** journeys, maps, delivery, progress  
**Avoid for:** short punchy beats  
**Variations:** route rotates under the subject  
**Combines with:** U-CAM-RIDE-DRAW-TIP-REVEAL  
**Sources:** tzda41co [0.0, 6.07], 3z9l27tu [0.5, 3.3]

## U-CAM-ZOOM-THROUGH-PORTAL: Dive into an element until it becomes the next scene
*occasional · 2 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** Go inside this.  
**Why it works:** The element's face filling the frame acts as a natural wipe; the scene change feels caused by the camera's motion.

**Sequence**
1. target settled
2. camera accelerates into it
3. face fills the frame (washes out or holds colour)
4. emerge in the new space

**Timing:** duration_s: 0.5-1.5 dive; pacing: transition between scenes  
**Easing:** in.expo or C.leave into the fill; new scene enters out.expo; land can add a short shake.  
**Motion character:** Accelerating, decisive.

**Build** (`PortalDive`; props: target: {x, y}; frames: number)
- Camera scale 1 -> 30 about target with curve('in.expo').
- Cross over to next scene once face covers frame.
- Next scene scales in from 1.15 with out.expo.

**Needs:** target with a fillable face · **Tools:** remotion; r3f  
**Use for:** scene transitions, title to content  
**Avoid for:** subtle tones  
**Variations:** dive into a glowing card until it washes out  
**Combines with:** U-CAM-PLUNGE-THROUGH-CROWD-TO-ONE; U-CAM-DIVE-TO-DETAIL-RETURN; U-CAM-IMPACT-JOLT  
**Sources:** 6y9tujk4 [3.0, 3.6], q5nqlbvx [10.0, 17.5]

## U-CAM-SPIN-DOWN-TO-PICK: Carousel spins fast and coasts to stop on the chosen card
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Out of all of these, this one.  
**Why it works:** Slot-machine deceleration builds suspense; stopping dead centre makes the selection feel fated.

**Sequence**
1. cards scatter then rush into a ring (optional)
2. ring spins up fast with blur
3. bleeds speed
4. stops with the target card front

**Timing:** duration_s: 3-9; pacing: long tail of deceleration  
**Easing:** Angle uses out.expo (or ease-in-out with long tail) solved so the final angle lands the target card.  
**Motion character:** Suspenseful, mechanical.

**Build** (`SpinPick`; props: targetIndex: int; turns: number)
- final = turns*360 + targetIndex*360/N; angle = tween(frame, s, d, 0, final, curve('out.expo')).
- Blur by angular velocity.

**Needs:** ring of cards · **Tools:** remotion  
**Use for:** reveals, winners, random picks  
**Avoid for:** neutral lists  
**Variations:** scatter-to-ring gather first  
**Combines with:** U-CAM-CYLINDER-CAROUSEL  
**Sources:** 4m4n5klk [0.6, 5.1], dpja3yu9 [0.0, 9.1]

## U-CAM-ORBIT-SWARM: Tiles orbit a centre, then collapse or keep tumbling
*occasional · 2 clips · max craft 2 · complexity 3 · basis estimated*

**Communicates:** Lots of content circling one idea.  
**Why it works:** Orbit around a central line or object establishes it as the hub; collapsing the ring to a point is a clean exit.

**Sequence**
1. tiles fly in and orbit
2. orbit continues (tiles tumble)
3. camera pulls back fast so the ring shrinks to a point (exit)

**Timing:** duration_s: ~4 per revolution; collapse 0.6; pacing: loop or short sting  
**Easing:** Orbit linear; collapse C.leave.  
**Motion character:** Loose, cyclonic.

**Build** (`OrbitSwarm`; props: items: nodes; radius: px)
- Positions on orbit with per-tile phase and tilt from rand(i).
- Collapse: camera scale -> 0.05 with C.leave.

**Needs:** tiles · **Tools:** remotion; r3f  
**Use for:** media reels, hub-of-content intros  
**Avoid for:** ordered lists  
**Variations:** tumbling cyclone loop  
**Combines with:** U-CAM-CYLINDER-CAROUSEL  
**Sources:** 1g0d2v0b [0.0, 8.0], s7tilswo [0.2, 2.8]

## U-CAM-RACK-FOCUS-ARRIVAL: Focus pulls in as the subject arrives
*occasional · 2 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Now it's clear.  
**Why it works:** Blur-to-sharp mimics a lens finding its subject; tying the snap to frontal alignment rewards waiting.

**Sequence**
1. subject enters close and blurred
2. camera orbits or holds
3. focus snaps or eases sharp as it reaches frontal

**Timing:** duration_s: 0.2 snap to 1.5 ease; build up to 5; pacing: resolve on the key word  
**Easing:** Blur radius out.expo (snap) or C.drift (ease).  
**Motion character:** Optical.

**Build** (`FocusArrive`; props: fromBlur: px; at: frame)
- blur = tween(frame, at, d, fromBlur, 0, curve('out.expo')).
- Combine with slow orbit rotation.

**Needs:** blur filter · **Tools:** remotion  
**Use for:** title reveals, card stacks  
**Avoid for:** text-heavy frames  
**Variations:** defocused orbit resolving frontal  
**Combines with:** U-CAM-DEPTH-WAYPOINT-TOUR; U-CAM-CLOSE-TO-CONTEXT-PULLBACK  
**Sources:** 527mldth [0.2, 2.4], dt0bdlyd [0.4, 5.6]

## U-CAM-DEPTH-DEMOTE-PREVIOUS: Previous scene recedes and blurs as the new element takes the foreground
*occasional · 2 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** That's settled; now this.  
**Why it works:** Pushing the old content back in depth and focus keeps context while making the new element unmistakably primary.

**Sequence**
1. current scene resolves (e.g. a lock snaps on)
2. camera tilts or scene scales down and blurs
3. new card swings in large and sharp or label grows in the clear space

**Timing:** duration_s: 0.6-0.9; pacing: one beat  
**Easing:** C.heavy; new element C.land with small overshoot.  
**Motion character:** Layered, overlapping.

**Build** (`DemoteSwap`; props: backScale: 0.8; backBlur: px)
- Tween old layer scale and blur with C.heavy.
- New layer enters with C.land at +react(1).

**Needs:** two layers · **Tools:** remotion  
**Use for:** problem then answer, step completion  
**Avoid for:** scenes where old and new must be compared side by side  
**Variations:** tilt up so the old subject sinks into a blurred foreground  
**Combines with:** U-CAM-RACK-FOCUS-ARRIVAL  
**Sources:** tdrijyim [1.4, 2.9], 7qfiqp3u [2.1, 6.8]

## U-CAM-HANDHELD-NOISE: Handheld noise on the virtual camera
*occasional · 2 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Real, raw, in the moment.  
**Why it works:** Small noisy offsets break the synthetic stillness of graphics; decaying it to zero gives a sense of settling.

**Sequence**
1. layout enters
2. noise wiggle applied to the whole camera
3. optionally decays to stillness during a push-in

**Timing:** duration_s: ~1 decay or persistent; pacing: 2-4 Hz, a few px  
**Easing:** wiggle() with freq ~0.1-0.15 per frame, amplitude a few px; decay multiplier exp(-t/0.35 s).  
**Motion character:** Organic, unsettled.

**Build** (`HandheldWrap`; props: amp: px; rotAmp: deg; decay: seconds | null)
- offsets = wiggle(frame, {x: amp, y: amp, r: rotAmp}).
- Multiply by decay envelope if set.
- Scale up slightly to overscan.

**Needs:** none · **Tools:** remotion  
**Use for:** UGC feel, documentary, gritty edits  
**Avoid for:** clean premium tones  
**Variations:** decaying wobble on a photo push  
**Combines with:** U-CAM-IMPACT-JOLT; U-CAM-ROSTRUM-DOCUMENT  
**Sources:** 2nw9o4j7 [0.4, 10.0], 0o5gpn6f [0.0, 2.6]

## U-CAM-STEPPED-PUNCH-ZOOM: Zoom changes in hard single-frame jumps
*occasional · 2 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Emphasis, beat by beat.  
**Why it works:** Removing in-betweens makes zoom feel like an edit, landing hard on rhythm; a tiny counter-move first adds anticipation.

**Sequence**
1. lockup settled
2. optional: eases slightly smaller (anticipation)
3. jumps to a larger scale in one frame
4. repeat steps tighter and further along the line, or freeze

**Timing:** duration_s: ~0.25 between jumps; pacing: on beats  
**Easing:** Hold interpolation (step); anticipation C.wind ~0.3 s.  
**Motion character:** Percussive.

**Build** (`StepZoom`; props: steps: array of {at, scale, x})
- Scale = last step with at <= frame (no interpolation).
- Optional anticipate() before the first jump.

**Needs:** none · **Tools:** remotion  
**Use for:** hooks, music-driven type  
**Avoid for:** smooth premium edits  
**Variations:** pull back then one-frame punch-in that freezes  
**Combines with:** U-CAM-SNAP-CUT-TOUR; U-CAM-WHIP-HOP-TOUR  
**Sources:** ckvbhjfv [0.3, 1.3], fr1r7g3h [1.3, 1.8]

## U-CAM-IMPACT-JOLT: Frame jolts and the shake dies away on impact
*occasional · 1 clips · max craft 2 · complexity 1 · basis measured*

**Communicates:** That landed hard.  
**Why it works:** A short exponentially decaying shake transfers the impact of an arrival to the whole frame.

**Sequence**
1. element pops on
2. frame shakes strongly per frame
3. shake decays to zero in ~1 s

**Timing:** duration_s: ~1.1; pacing: on the hit  
**Easing:** Random per-frame offsets (rand(seed+frame)) times exp decay.  
**Motion character:** Violent then calm.

**Build** (`ImpactShake`; props: at: frame; amp: px; decayS: seconds)
- amp(t) = amp*exp(-t/decayS); x,y = (rand(f)-0.5)*2*amp(t).

**Needs:** none · **Tools:** remotion  
**Use for:** stat hits, reveals, dramatic beats  
**Avoid for:** calm tones; overuse  
**Variations:** combine with a scale burst  
**Combines with:** U-CAM-HANDHELD-NOISE; U-CAM-ZOOM-THROUGH-PORTAL  
**Sources:** jgne3x3o [0.0, 1.2]
