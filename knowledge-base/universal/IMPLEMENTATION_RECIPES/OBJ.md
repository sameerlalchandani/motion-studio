# OBJ recipes (34)

## U-OBJ-DROP-IMPACT-SETTLE: Gravity drop that lands and settles on a surface
*signature · 5 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This thing has arrived and has weight; it is now on the table for discussion.  
**Why it works:** Gravity is the one motion every viewer reads without learning. An ease-in fall plus a damped landing proves mass, and the contact moment gives the eye a hard point to lock onto.

**Sequence**
1. object starts above frame (or near the lens for a z-drop) slightly rotated, with vertical blur
2. falls on an ease-in so it is fastest at contact
3. contact: scale or y overshoot, a small rotation correction, optional thin outline flash
4. damped settle (2-8 decaying wobbles) while the shadow tightens
5. rest; the next object, if any, lands on top and partly covers it

**Timing:** duration_s: 0.4-1.0 per object; stacks 0.6-1.1 s apart; pacing: an opener or a beat-marker inside a scene; the settle can run under the first words of the caption  
**Easing:** Fall: LIB['in.cubic'] or C.leave wrapped in withBounce(base, seconds, {freq: 2.4-4, decay: 5-7}) so the arrival speed rings. Paper z-drop: spring({response: 0.35, damping: 0.35-0.5}) on scale for the many-wobble settle.  
**Motion character:** Heavy in, quick decisive contact, small fast settle. Rotation settles a few frames after position (overlap). Blur only while fast.

**Build** (`DropSettle`; props: from: {x,y,rot,scale} start pose; landAt: frame of contact; bounce: withBounce options; flash: boolean outline flash on contact)
- y = mix(from.y, restY, withBounce(LIB['in.cubic'], durS)(progress(f, start, d)))
- rotation settles with springTo from from.rot to restRot, starting 2 f after contact
- motion blur = blur(px) proportional to |dy/df| from the same pure function (sample f and f-1)
- ContactShadow opacity and size keyed to height above surface
- for stacks, offset each item's start by react(i, 3) and raise its zIndex

**Needs:** one cut-out or flat object with alpha; a surface or shadow to land on · **Tools:** remotion; svg  
**Use for:** hooks, announcing a document/offer/metaphor object, building a pile of evidence  
**Avoid for:** calm, weightless or luxury pacing where a slam feels crude  
**Variations:** z-drop from the lens with underdamped scale wobble under fixed light; top-down desk toss of several flat items at angles; cards stacking on an isometric floor with an outline flash per landing; metaphor object (padlock with chains) slamming over content  
**Combines with:** U-OBJ-RAIN-PILE-UP; U-OBJ-LOAD-REACTS-TO-LANDINGS; letter-by-letter caption drop; camera micro-shake on impact  
**Sources:** yshrhc3r [0.1, 1.4], gdma0jek [3.1, 4.5], mqe46i3b [0.0, 2.9], ogdkjfsu [0.0, 0.67], o1k5hp3e [1.7, 2.9]

## U-OBJ-RIDE-THE-RIBBON: Items ride a sweeping ribbon across the frame
*signature · 2 clips · max craft 4 · complexity 3 · basis estimated*

**Communicates:** Flow, togetherness, momentum: things carried along one path.  
**Why it works:** The ribbon is both path and graphic; items pinned to its crests move with it, so one stroke animates the whole composition, and the bends make negative space for words.

**Sequence**
1. ribbon head sweeps in, drawing its length
2. items ride its crests (positioned by path length)
3. short words appear in the negative space of each bend
4. ribbon exits or widens into the next scene

**Timing:** duration_s: ~1.7-2 total; pacing: words timed per bend  
**Easing:** Draw progress LIB['inOut.cubic']; items positioned at path.getPointAtLength(L*p - offset_i); fluid, no stops.  
**Motion character:** Fluid, continuous, wave-like.

**Build** (`RibbonRide`; props: d: SVG path; riders: array of {node, offset}; width: stroke px)
- precompute samples of the path once (useMemo)
- dashoffset = L*(1-p), p = progress(f, s, 51, LIB['inOut.cubic'])
- rider i position = sample(L*p - offset_i); rotation = tangent angle
- words: fade/scale in when p passes their bend

**Needs:** SVG path with precomputed length samples · **Tools:** remotion; svg  
**Use for:** community, collaboration, product flow  
**Avoid for:** static data  
**Variations:** avatars on crests; product on a colour swoosh with corner text pairs  
**Combines with:** U-OBJ-CURVED-PATH-TRAVEL  
**Sources:** ulztdhxu [0.2, 1.9], ji58ebgd [0.7, 2.9]

## U-OBJ-SPIN-LAND-CARD-ENTRANCE: Card spins through 3D and lands flat and readable
*common · 4 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Here is the thing to read; it arrived with energy and is now still.  
**Why it works:** Big rotation hides the card's face until the last moment, so landing flat becomes a reveal. Hard deceleration puts almost all the spin in the first third, leaving the rest of the time for reading.

**Sequence**
1. card appears edge-on as a thin sliver (or is tossed up from the bottom edge, or skids in flat on a table)
2. rotates 360-540 degrees on Y (or X) while scaling up / travelling
3. decelerates hard so rotation is mostly done in the first 30-40 %
4. lands flat or in a gentle tilt with a 2-4 frame wobble
5. optional glint sweep; caption follows

**Timing:** duration_s: 0.5-0.9 for the spin; toss versions up to 2.0 total; pacing: first beat of a scene; caption enters ~0.3 s after landing  
**Easing:** LIB['out.expo'] on rotation and scale (measured: 0.5 s exponential ease-out, ~540 degrees); landing wobble spring({response: 0.25, damping: 0.6}). Toss arc: arc() up with C.land, then C.heavy fall.  
**Motion character:** Fast, decisive, nearly all motion up front; tiny follow-through wobble only. Motion blur during the fastest frames.

**Build** (`SpinLandCard`; props: turns: 1-1.5 rotations; axis: 'y' | 'x'; path: 'sliver' | 'toss' | 'skid' | 'travel'; restTilt: final rotateX/Y degrees)
- r = progress(f, start, 15, LIB['out.expo'])
- rotateY = mix(turns*360, restTilt, r); scale = mix(0.1, 1, r)
- add a small post-landing wobble with springTo on rotateZ
- backface: render a separate back plane, toggled by cos(rotateY) < 0
- optional light sweep: gradient band translated across once after landing

**Needs:** card art with front/back; perspective container · **Tools:** remotion; css-3d; r3f?  
**Use for:** product/feature card intros, testimonial cards, social media cards  
**Avoid for:** dense UI cards that must stay legible throughout  
**Variations:** spin from sliver (measured); full-turn spin while travelling across, landing tilted under a headline; toss up from bottom, overshoot past centre, fall back, spin-settle; skids flat on a table in perspective then snaps upright with a glint  
**Combines with:** U-OBJ-FACE-DOWN-FLIP-REVEAL; U-OBJ-DROP-IMPACT-SETTLE; headline mask-rise  
**Sources:** ranxk7fw [0.0, 0.6], s1p9gwf0 [1.8, 3.8], k34llxw9 [0.3, 4.5], 5cqtpzbb [1.5, 2.3]

## U-OBJ-POCKET-EMERGE-REVEAL: Content slides out of a container that masks it
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** A message, document or file is being delivered or unlocked.  
**Why it works:** The container's front layer acts as a physical mask, so the reveal has a real-world reason. The flap opening is a clear 'about to' beat before the payoff.

**Sequence**
1. container approaches or rises into frame
2. flap folds back on its hinge in 3D (or shackle opens)
3. inner card slides up, clipped by the front layer
4. card clears the pocket with a slight overshoot
5. title/header fills in on the card

**Timing:** duration_s: flap 0.3-0.6; card rise 0.5-0.8; whole 0.9-2.2; pacing: an invite, announcement or 'here's the file' beat  
**Easing:** Flap C.whip; card rise C.land with spring({response: 0.4, damping: 0.75}) at the end; container approach C.heavy.  
**Motion character:** Sequential: flap then card, each finishing before the next starts; small overshoot on the card.

**Build** (`PocketReveal`; props: container: 'envelope' | 'folder' | 'lock'; content: ReactNode; rise: px)
- render back layer, content, then front layer in that order
- flap rotateX = mix(0, -180, progress(f, s, 9, C.whip)) with transform-origin top
- content translateY = springTo(f, s+9, rise, 0, {response: 0.4, damping: 0.75})
- front layer clips the content naturally by stacking order; no mask needed

**Needs:** container split into back, flap and front layers · **Tools:** remotion; css-3d; svg  
**Use for:** invitations, announcements, documents, secure files, newsletters  
**Avoid for:** fast list content  
**Variations:** envelope flap and card rise; document pulled out of a folder sandwich; padlock fused with a document, shackle locks and later releases it  
**Combines with:** U-OBJ-FROSTED-FOLDER-FAN; type mask-rise  
**Sources:** lds8nxu4 [0.4, 2.6], oifbl59y [2.4, 3.3], w3yo0gb6 [0.5, 4.7], ue5j4pv2 [0.1, 7.0]

## U-OBJ-RAIN-PILE-UP: Objects rain in, collide and settle into a pile
*common · 4 clips · max craft 2 · complexity 3 · basis estimated*

**Communicates:** Abundance, many items, 'all of this'; or the items literally pushing the old message aside.  
**Why it works:** Each object behaving physically (drop, tumble, roll) sells a real world; varied timings stop it looking like a stagger, and the final pile is a satisfying composition.

**Sequence**
1. optional: stage or container slides up into the lower third
2. objects drop one by one with uneven spacing
3. each falls ease-in, bounces with squash, knocks the others
4. optional: falling objects hit the headline and push it out of frame
5. pile settles; small final wobble

**Timing:** duration_s: 1.3-2.2 total; 0.2-0.5 s between drops; pacing: hook or abundance beat; let the last object land on the key word  
**Easing:** Per object: LIB['in.cubic'] fall wrapped in withBounce; squash on contact; offsets from rand(seed) not even steps. For true collisions, pre-bake a 2D physics sim to keyframes (frame-pure).  
**Motion character:** Varied, heavy, chaotic then calm; each object has a different behaviour.

**Build** (`PileUp`; props: items: array of {node, restX, restY, restRot}; mode: 'drop' | 'tumble' | 'roll' per item; seed: number)
- start_i = s + Math.round(sum of rand(seed+i)*8 + 6)
- y = mix(-200, restY, withBounce(LIB['in.cubic'], 0.5)(progress(...)))
- tumble: rotation increases with fall progress then springs to restRot
- squash: scaleY = 1 - 0.15*bump(contact window)
- headline knock: when an item crosses its y, tween the headline off with C.leave

**Needs:** 3-10 object cut-outs or models; optional pre-baked physics · **Tools:** remotion; r3f?  
**Use for:** product range, 'everything you need', abundance hooks  
**Avoid for:** single-hero minimal scenes  
**Variations:** mixed physics behaviours on a mirrored floor; objects into a vessel; props onto a stage that rose first; objects knock the hook headline away  
**Combines with:** U-OBJ-DROP-IMPACT-SETTLE; U-OBJ-LOAD-REACTS-TO-LANDINGS  
**Sources:** dcrtya2k [0.1, 1.57], s85iaia1 [0.3, 2.2], fj7fqz09 [0.6, 1.9], nh2gi30h [1.2, 2.92]

## U-OBJ-INCREMENTAL-STACK-BUILD: Parts arrive one by one and build a structure
*common · 4 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Growth, building up, pieces fitting together, a path forming.  
**Why it works:** Each new piece is a countable step; locking into place shows progress. Re-centring the group after each addition keeps the composition balanced, so it always looks finished.

**Sequence**
1. first piece lands
2. next piece arrives from alternating sides (or rises from the floor) and snaps to its slot
3. whole group slides so it stays centred
4. repeat until complete; labels pop beside finished pieces
5. optional: a traveller uses the built steps

**Timing:** duration_s: 0.1-0.8 per piece (measured 0.27 s for blocks); pacing: steady cadence; speed up for many small parts (coin discs ~0.1 s)  
**Easing:** Pieces C.land with a 2-3 f settle via spring({response: 0.25, damping: 0.7}); re-centre group with C.heavy over the piece's duration.  
**Motion character:** Crisp, mechanical, contact snaps; small settle, no wobble.

**Build** (`StackBuild`; props: pieces: array of {slotX, slotY, from}; cadence: frames per piece; recentre: boolean)
- start_i = s + i*cadence
- pos_i = tween(f, start_i, cadence, from_i, slot_i, C.land) + small springTo settle
- groupX = -centroid of pieces landed so far, tweened with C.heavy
- labels: scale-pop after lock

**Needs:** piece art with clear interlock edges · **Tools:** remotion; svg  
**Use for:** growth, frameworks, integrations, savings, 'step by step'  
**Avoid for:** unrelated items that do not form a whole  
**Variations:** blocks from alternating sides into a pyramid (measured); interlocking puzzle pieces with re-centring; coin stacks growing beside a mascot; steps rising from the floor ahead of a traveller  
**Combines with:** U-OBJ-BOUNCE-HOP-GUIDE; U-OBJ-FACE-DOWN-FLIP-REVEAL  
**Sources:** j2kr3s63 [1.2, 2.9], eg5c64uv [0.4, 4.9], w0medora [0.1, 3.0], o7yc4m8p [1.9, 3.6]

## U-OBJ-FACE-DOWN-FLIP-REVEAL: Face-down cards flip to reveal, alone or as a ripple
*common · 3 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Something hidden is about to be shown; compare these, or here is the answer.  
**Why it works:** A face-down card is a promise. Holding it creates curiosity; flipping pays it off. A staggered row turns many reveals into one wave the eye can ride.

**Sequence**
1. cards arrive face-down (rise or slide in)
2. hold: optionally shrink slightly or breathe to tease (up to ~2 s)
3. flip on Y, one after another (0.15-0.2 s offsets), right-to-left or left-to-right
4. each lands face-up with a small wobble
5. group holds, then exits together (drop out the bottom)

**Timing:** duration_s: ~0.3 per flip, 0.15-0.2 s offsets, ~1 s total for a row incl. settle (measured); pacing: flip on the spoken reveal word; for A vs B, the second flip answers the first  
**Easing:** Flip: C.whip or LIB['inOut.cubic'] over 9 f; landing wobble spring({response: 0.3, damping: 0.6}) on rotateZ; offsets via react(i) for a natural, uneven ripple.  
**Motion character:** Crisp hinge, quick wobble, no drift. Tease hold is nearly still.

**Build** (`FlipReveal`; props: cards: array of {front, back}; order: 'ltr' | 'rtl'; holdFrames: tease length; start: frame of first flip)
- flipStart_i = start + react(order==='rtl' ? n-1-i : i, 1.4)
- rotY = mix(180, 0, progress(f, flipStart_i, 9, C.whip))
- show back face when rotY > 90
- landing wobble: rotateZ = springTo(f, flipStart_i+9, 3, 0, {response: 0.3, damping: 0.55})
- tease: scale = 1 - 0.04*progress(f, holdStart, holdFrames, C.drift)

**Needs:** front and back art per card · **Tools:** remotion; css-3d  
**Use for:** reveals, comparisons, 'three reasons', results, before/after  
**Avoid for:** content that must be visible immediately  
**Variations:** ripple across a row (measured); two cards for A vs B; single card with a long tease hold then a quick flip  
**Combines with:** U-OBJ-SPIN-LAND-CARD-ENTRANCE; U-OBJ-INCREMENTAL-STACK-BUILD  
**Sources:** 9srx7u6j [3.1, 4.1], 1sipqo42 [3.1, 4.2], d8s001f0 [0.7, 4.1]

## U-OBJ-PIVOT-OSCILLATION-LOOP: Pivot-driven pendulum or rocking loop
*common · 3 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Balance, back-and-forth, cause and effect, or simply 'alive'; the loop stands for an ongoing process.  
**Why it works:** Motion around a fixed pivot with cosine timing is predictable, so the eye relaxes; slow extremes and fast middles feel physically right and loop seamlessly.

**Sequence**
1. system at rest
2. end element swings out on a cosine curve
3. strike or reversal at the low/extreme point, with an impact flash for the cradle
4. opposite element swings out
5. repeat seamlessly

**Timing:** duration_s: half-cycle 0.5-2.0 (measured 1.33 s for the cradle); pacing: background loop under narration; can be phase-locked to beat  
**Easing:** Angle = A*cos(2*pi*t/T): pure sine, no bezier; for the cradle use |sin| halves so the struck ball starts at the contact moment.  
**Motion character:** Smooth, symmetric, weighty; only the ends move, middle elements stay still.

**Build** (`PivotLoop`; props: period: frames per full cycle; amp: degrees; mode: 'cradle' | 'seesaw' | 'limb')
- t = (f % period)/period
- cradle: left angle = -amp*max(0, sin(2*pi*t)), right = amp*max(0, -sin(2*pi*t)); flash when angle crosses 0
- seesaw: beam rotation = amp*sin(2*pi*t)
- limb: transform-origin at the joint, rotation = amp*sin(2*pi*t)

**Needs:** pivot points; for split-limb, a cut-out with the limb on its own layer · **Tools:** remotion; svg  
**Use for:** trade-offs, momentum, cause/effect, idle loops for a still photo  
**Avoid for:** scenes that need a clear ending  
**Variations:** Newton's cradle with impact flash (measured); see-saw with two coloured weights for two options; single waving hand on a still photo  
**Combines with:** U-OBJ-TETHERED-HANG-SWING; U-OBJ-LOAD-REACTS-TO-LANDINGS  
**Sources:** 28i2lo6r [0.0, 5.33], urs8zn7a [0.0, 7.97], zkomloq1 [0.6, 4.7]

## U-OBJ-HELD-PROP-PRESENT: Hand or presenter holds the prop up into frame
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Look at this; a person is showing it to you.  
**Why it works:** A hand implies a presenter and a point of view; swinging the prop upright from a pivot at the wrist reads as natural presentation, and a halo disc behind it frames the subject.

**Sequence**
1. background disc grows from a dot (optional)
2. hand with prop sweeps up from a corner, rotating upright around the wrist
3. prop lands centred in front of the disc
4. camera eases in onto the prop's content, or the prop gently floats above an open palm

**Timing:** duration_s: swing 1.0-1.5; push-in ~1; pacing: scene opener for the 'show me' moment  
**Easing:** Swing C.land with rotation lagging via drag(); disc scale C.reveal; float wiggle({y: 6}, {freq: 0.3}).  
**Motion character:** Arcing, wrist-pivot rotation with slight overshoot and settle; hover is slow and small.

**Build** (`HeldProp`; props: prop: ReactNode (Phone3D screen, card); fromCorner: 'bl'|'br'|'bottom'; halo: boolean; pushIn: boolean)
- halo scale = tween(f, s, 30, 0, 1, C.reveal)
- group transform-origin at the wrist; rotate from -60 to 0 with C.land, translate from off-frame with arc()
- pushIn: wrap scene in Camera keyframes ending at scale 1.15
- float variant: translateY = wiggle(f, {y: 6}).y

**Needs:** hand art aligned to the prop; screen content · **Tools:** remotion; three? (Phone3D for the device)  
**Use for:** app reveals, news hooks, testimonials, presenter cut-outs  
**Avoid for:** scenes without a human angle  
**Variations:** illustrated hand swings a phone in front of a halo disc; newspaper held by two hands rises over the previous scene; presenter with a card hovering over an open palm  
**Combines with:** U-OBJ-HAND-TO-HAND-HANDOFF; Phone3D; camera push-in  
**Sources:** 2hbwakwc [0.3, 3.0], reip4xai [3.3, 5.7], 8lxk2tnf [0.4, 5.0]

## U-OBJ-BOUNCE-HOP-GUIDE: Bouncing ball hops between points to guide attention
*common · 3 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Follow me: progression from one point to the next, toward a goal or conclusion.  
**Why it works:** A bouncing actor is a natural pointer; its arcs read as effort, pauses build curiosity about the next destination, and landing on the final element marks the conclusion.

**Sequence**
1. actor pops in
2. hops to point A with squash on landing
3. brief pause (0.4-0.9 s)
4. hops onward; repeat
5. final leap lands on the goal or the next layout's key line

**Timing:** duration_s: hops 0.3-0.4 each; holds 0.4-0.9 (holds measured); pacing: stop-start; each landing on a word or point  
**Easing:** arc() per hop with y on a parabola (frame-pure: y = h*4p(1-p)); squash 3 f on landing; holds static.  
**Motion character:** Bouncy, playful, rhythmic; squash and stretch.

**Build** (`HopGuide`; props: points: array of {x,y,hold}; hopFrames: per hop; height: arc px)
- build a schedule of hop and hold windows from points
- in a hop: p = progress(...); x = mix(a.x, b.x, p); y = mix(a.y, b.y, p) - height*4*p*(1-p)
- squash: scaleX 1.2 / scaleY 0.8 for 3 f after landing, back with spring

**Needs:** ball; point coordinates · **Tools:** remotion; svg  
**Use for:** step lists, journeys, comparisons, pre-roll curiosity  
**Avoid for:** serious or premium tone  
**Variations:** ball climbs a staircase to a goal; ball carries attention to the conclusion in the next layout; stop-start hops as a pre-roll before the reveal  
**Combines with:** U-OBJ-INCREMENTAL-STACK-BUILD; U-OBJ-LEAP-TRAJECTORY-TRAIL  
**Sources:** o8f31vh7 [1.3, 3.4], xgy2xy9c [2.4, 3.8], ixc4fvfk [0.3, 2.8]

## U-OBJ-IMPACT-PAYOFF-STRIKE: Actor teases, then strikes a target and the payoff replaces it
*common · 3 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Breakthrough: after effort or hesitation, the change happens.  
**Why it works:** Repeated near-misses or a slowing orbit build anticipation; the final hit releases it, and swapping the target for the payoff makes the cause visible.

**Sequence**
1. actor circles the target or bumps it without effect (1-3 times)
2. slowing at extremes, building tension
3. final strike: actor accelerates in
4. target shatters or is knocked aside
5. payoff word or object settles in its place

**Timing:** duration_s: tease 1-4; strike ~0.3; shatter ~0.8; pacing: strike on the key word of the line  
**Easing:** Tease: sine with slow extremes; strike C.whip or ease-in; shatter pieces LIB['out.expo'] outward with gravity; payoff spring({damping: 0.7}).  
**Motion character:** Teasing, then violent, then settled.

**Build** (`StrikePayoff`; props: teases: number of near-misses; strikeAt: frame; payoff: ReactNode)
- tease path: angle = A*sin(...) around target with slowing at extremes
- strike: pos = tween(..., C.whip)
- shatter: pieces get velocity from rand(seed+i) and y += g*t^2
- payoff: scale springTo from 0.6 to 1 starting at strike

**Needs:** shatter pieces (pre-cut shapes) · **Tools:** remotion; svg  
**Use for:** breakthroughs, problem-solution, swapping an old word for a new one  
**Avoid for:** gentle, calm tones  
**Variations:** teasing orbit then strike; near-miss bounces then break; collider block slams a word and the new word settles  
**Combines with:** U-OBJ-CONVERGE-HOLD-SNAP-LOCK  
**Sources:** dey8zfxc [0.0, 3.7], isnfluhi [0.6, 7.8], cdlect3v [2.3, 3.4]

## U-OBJ-HERO-SATELLITE-POPS: Hero arrives, then satellite items pop out around it
*common · 3 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** This subject, and what comes with it: options, notifications, themes.  
**Why it works:** The hero sets the anchor; satellites radiating from it show relationships without lines, and their stagger reads as the hero 'producing' them.

**Sequence**
1. hero rockets in (from bottom with blur, or swings upright from the edge)
2. settles centre
3. satellites pop out from behind/around it with stagger
4. optional key word drops over the hero

**Timing:** duration_s: hero 0.5-1.2; pops ~0.3 each, 0.15-0.6 s apart; pacing: hook opener; pills timed to spoken options  
**Easing:** Hero C.land (with blur proportional to speed); satellites spring({response: 0.3, damping: 0.6}) on scale from the hero's centre, react(i) offsets.  
**Motion character:** Energetic arrival, bouncy satellites.

**Build** (`HeroSatellites`; props: hero: node; satellites: array of {node, angle, radius})
- hero y = tween(f, s, 15, H, 0, C.land); blur from velocity
- satellite i: r = springTo(f, s+15+react(i,2), 0, radius_i); pos = polar(angle_i, r); scale same spring

**Needs:** hero cut-out; satellite icons/chips · **Tools:** remotion  
**Use for:** choices, app notifications, persona intros  
**Avoid for:** more than ~6 satellites  
**Variations:** person bursts in with a radial ring of themed 3D icons; phone swings upright with notification chips; faceless avatar shoots up and frames two choice pills  
**Combines with:** U-OBJ-CONTAINER-SPILLS-CONTENTS; U-OBJ-ABSTRACT-CROWD-SWELL  
**Sources:** 5oq9n9bv [0.2, 1.8], vn9anubh [0.8, 2.0], lzb9jdep [0.5, 3.2]

## U-OBJ-ABSTRACT-CROWD-SWELL: Simple head shapes swell up to form a crowd
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** People: users, community, audience, scale of adoption.  
**Why it works:** Faceless circles read as people without casting or identity issues; popping them up in growing numbers literalises 'more and more people'.

**Sequence**
1. first heads rise from below the frame edge
2. more pop up faster in growing numbers and colours
3. mound fills; optional phones pop up behind as if raised
4. hold with subtle bobbing

**Timing:** duration_s: 1.2-1.5; pops ~0.15, 0.1-0.3 s apart, accelerating; pacing: under 'thousands of users' type lines  
**Easing:** Each head springTo on y {response: 0.3, damping: 0.65}; start offsets from an accelerating schedule (ramp) + rand jitter.  
**Motion character:** Bubbly, accelerating, friendly.

**Build** (`CrowdSwell`; props: count: number; colors: theme meaning colours; seed: number)
- positions: poisson-ish mound from rand(seed)
- start_i = s + round(total * ramp-curve(i/count))
- y_i = springTo(f, start_i, +200, rest_i, {response: 0.3, damping: 0.65})

**Needs:** none beyond shapes · **Tools:** remotion; svg  
**Use for:** community, user growth, events  
**Avoid for:** specific named people  
**Variations:** sphere-head avatars rising in front of a globe; heads with phones raised behind; colourful crowd swell  
**Combines with:** U-OBJ-HERO-SATELLITE-POPS  
**Sources:** 99fwv53b [2.0, 3.5], ogxd1viu [0.3, 1.6], vbgx8h2p [0.3, 1.8]

## U-OBJ-PAPER-FALL-SETTLE: Paper sheet falls, curls and settles like real paper
*occasional · 2 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Tactile, crafted, human; a note or clipping rather than a UI card.  
**Why it works:** Paper falls with drag: it slows, rocks and curls, which reads as real material and gives a premium hand-made feel.

**Sequence**
1. sheet enters from a frame corner, rotating
2. decelerates hard while still rotating; rocks back past rest once
3. settles with curled corners and a gentle hover
4. optional companion: a rolled sheet flutters in, slips behind the hero, later unrolls and flies off the other side

**Timing:** duration_s: settle 0.4-1.2; companion exit ~1.5 with flutter; pacing: opener for a media card; idle hover underneath copy  
**Easing:** Entry LIB['out.quart'] on position, rotation lagging by 2-3 f via drag(); rock spring({response: 0.5, damping: 0.55}); hover wiggle({y: 4, rot: 1}, {freq: 0.3}).  
**Motion character:** Light, airy, with lag and overshoot on rotation; never a hard stop.

**Build** (`PaperDrop`; props: fromCorner: 'tl'|'tr'|'bl'|'br'; curl: 0-1 corner curl; companion: boolean)
- pos = tween(f, start, 30, offscreen, rest, LIB['out.quart'])
- rot = rest + drag(f, start, 30, 25) plus springTo rock
- hover with wiggle after settle
- curl: corner triangle with gradient, its size eased with C.land
- companion: zIndex flips behind the hero at the crossing frame

**Needs:** paper texture with alpha; optional bend shader or segmented plane · **Tools:** remotion; r3f?; svg  
**Use for:** scrapbook, editorial, story-driven explainers, social posts  
**Avoid for:** clean tech UI or data-heavy scenes  
**Variations:** single falling card with hover; rolled companion that tucks behind and exits fluttering  
**Combines with:** U-OBJ-PINNED-CORNER-FLUTTER; U-OBJ-DROP-IMPACT-SETTLE  
**Sources:** ri5bk39v [0.0, 1.2], 6v8a6x36 [0.6, 3.6]

## U-OBJ-PINNED-CORNER-FLUTTER: Sheet pinned at one corner swings open or flutters
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** A note on the wall, alive and handmade; a 'write this down' moment.  
**Why it works:** A fixed pin plus a moving free edge is instant physical logic; irregular gusts keep a still layout breathing without demanding attention.

**Sequence**
1. note starts folded or edge-on at its pin
2. swings open around the pinned corner and overshoots slightly
3. settles flat
4. idle: free corners lift and drop in irregular gusts

**Timing:** duration_s: unfold ~0.7; gusts 0.5-1 s, irregular; pacing: entry at the start of a list; loop under VO  
**Easing:** Unfold LIB['out.cubic'] + spring({damping: 0.6}) swing; idle gusts from noise1 so no two notes sync.  
**Motion character:** Hinge rotation around a corner pivot, small overshoot, irregular idle.

**Build** (`PinnedNote`; props: pin: corner; gust: amplitude in degrees; seed: per-note noise seed)
- transform-origin at the pin corner
- open = springTo(f, start, -80, 0, {response: 0.45, damping: 0.6}) on rotateY
- idle lift = 6 * max(0, noise1(f/18, seed)) degrees on rotateX of the free edge
- shade overlay opacity tied to lift

**Needs:** note art; wall texture · **Tools:** remotion; css-3d  
**Use for:** lists, to-dos, brainstorm boards, idle backgrounds  
**Avoid for:** fast cuts; nothing to read if the notes keep moving a lot  
**Variations:** taped note unfolding onto a wall; board of notes fluttering as an idle loop  
**Combines with:** U-OBJ-PAPER-FALL-SETTLE  
**Sources:** 7fu9hu66 [0.2, 0.9], ze2800ud [0.0, 12.0]

## U-OBJ-TETHERED-HANG-SWING: Objects hang on strings and swing with spring physics
*occasional · 2 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** Connected items in a chain or a gallery that feels physical and alive.  
**Why it works:** A tether gives every motion a pivot, so drops become bounces and camera moves become swings: secondary motion for free that sells depth and weight.

**Sequence**
1. first item hangs from the top
2. next item drops from it on a tether, overshoots and bounces on the string
3. label appears once it settles
4. repeat down the chain; or: on each camera move, hanging items lag and swing, then damp

**Timing:** duration_s: ~1.2 s elastic settle per item, ~2 s spacing (measured); swing damps over ~1 s; pacing: one item per spoken point; swings follow camera moves  
**Easing:** Drop: spring({response: 0.5, damping: 0.4}) on tether length; swing: rotation = drag-like damped sine driven by camera acceleration (withBounce on a linear base).  
**Motion character:** Elastic, pendulum, overlapping: the object lags its pivot.

**Build** (`TetherChain`; props: items: array of {label}; spacing: frames between drops; stiffness: spring options)
- item i start = i*spacing
- len_i = springTo(f, start_i, 0, L, {response: 0.5, damping: 0.4})
- y_i = y_{i-1} + len_i; path = dotted SVG line between them
- swing variant: angle = A*exp(-k*t)*sin(w*t) where t counts from each camera move start

**Needs:** string drawing (SVG path), item art · **Tools:** remotion; svg; r3f?  
**Use for:** timelines, steps, galleries, playful explainers  
**Avoid for:** formal or financial content  
**Variations:** yo-yo chain of markers dropping one by one; hanging media cards in 3D that swing after camera moves  
**Combines with:** U-OBJ-PIVOT-OSCILLATION-LOOP  
**Sources:** 6y9tujk4 [3.6, 8.3], 0z0e5zgw [0.3, 5.0]

## U-OBJ-HAND-TO-HAND-HANDOFF: Object passed or tossed between two hands
*occasional · 2 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Transfer: ownership, a swap, a hand-over from one party to another.  
**Why it works:** Two hands make the change of owner literal; the toss arc gives a clear before/after and lets the object change face mid-air.

**Sequence**
1. first hand presents the object and waits
2. object flips/rotates (optional face change)
3. tossed in an arc, or second hand arrives and takes it
4. catch with a slight dip
5. first hand withdraws empty

**Timing:** duration_s: 1.4-3.7 per hand-off; ~0.5 s per hand move; pacing: one hand-off per idea; the swap lands on the key word  
**Easing:** Hand moves C.land in, C.leave out; toss arc() with a C.heavy y-curve; catch dip spring({response: 0.3, damping: 0.6}).  
**Motion character:** Human, overlapping: the object lags the hand slightly (drag), catch absorbs energy.

**Build** (`HandOff`; props: from: side; to: side; mode: 'toss' | 'take'; faceSwap: boolean)
- hand A pos = tween(...C.land); hold
- object pos = arc(f, tossStart, A, B, {weight: 0.8})
- flip on Y during the arc; swap face at 90 degrees
- catch dip: y += 12 * (1 - springTo(...))
- hand A exits with C.leave at exitDur

**Needs:** two hand cut-outs (open palm, gripping), object art with two faces · **Tools:** remotion  
**Use for:** handover, trade, switching providers, giving/receiving  
**Avoid for:** abstract data with no human angle  
**Variations:** toss with a mid-air face flip; second hand takes it, first leaves empty  
**Combines with:** U-OBJ-HELD-PROP-PRESENT  
**Sources:** ah71jy6j [2.5, 3.9], x5zjdmbp [0.3, 4.0]

## U-OBJ-FROSTED-FOLDER-FAN: Cards fan out of a glassy folder and tuck back
*occasional · 2 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** A collection: files, projects, options kept in one place.  
**Why it works:** The frosted front keeps the cards visible but softened while inside, so the fan-out feels like the content stepping forward; the tuck-back closes the loop cleanly.

**Sequence**
1. folder tilts open
2. three cards rise and fan (rotations -15, 0, +15 degrees), staggered
3. hold
4. cards drop back in with reverse stagger; folder closes

**Timing:** duration_s: ~1 each way, ~1 hold; pacing: loopable; use as section opener for a portfolio or file topic  
**Easing:** LIB['inOut.cubic'] for the fan; react(i) offsets; frosted panel = backdrop blur over the lower half of the cards.  
**Motion character:** Smooth, symmetrical, soft glass; no bounce.

**Build** (`FolderFan`; props: cards: 3 nodes; spread: degrees; hold: frames)
- card i: rise = tween(f, s+react(i), 30, 0, -H, LIB['inOut.cubic']); rot = (i-1)*spread
- front panel above the cards with blurred copy of the cards clipped to its rect
- reverse for the tuck

**Needs:** card art; blur support (CSS backdrop-filter or a blurred duplicate) · **Tools:** remotion; r3f?  
**Use for:** portfolios, file/asset management, 'our projects', collections  
**Avoid for:** single-item reveals  
**Variations:** portrait and landscape staging  
**Combines with:** U-OBJ-POCKET-EMERGE-REVEAL  
**Sources:** wqjsarni [0.0, 3.0], n5strzsf [0.0, 3.0]

## U-OBJ-LOAD-REACTS-TO-LANDINGS: A load or balance reacts to every landing
*occasional · 2 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Weighing, burden, trade-off: each new item changes the balance.  
**Why it works:** The reaction (beam dips, plank tips) makes each item's weight visible, so accumulation becomes a story of cause and effect rather than a list.

**Sequence**
1. system hangs level
2. item drops onto one side; beam dips and overshoots
3. damped settle at a new tilt
4. second item on the other side: beam swings over and settles the other way
5. flurry: later items arrive faster, the pile gets messier; camera pushes in

**Timing:** duration_s: drops ~0.3; beam settle ~0.8 damped; flurry ~0.2 s apart; pacing: first drops spaced (~0.8 s), then accelerate for overwhelm  
**Easing:** Drops LIB['in.cubic']; beam angle springTo with {response: 0.6, damping: 0.5}; items on the pans follow the beam end (child of the beam pivot).  
**Motion character:** Weighty, pendulum overshoot, accumulating chaos.

**Build** (`BalanceRig`; props: drops: array of {side, frame, weight}; maxTilt: degrees)
- target(f) = clamp(sum of weights landed by f, -maxTilt, maxTilt)
- angle = chain of springTo calls, each starting at a landing frame from the previous target to the new one
- pan positions = pivot +/- (L*cos a, L*sin a); pans hang vertical
- item y before landing: fall to the pan's current position

**Needs:** pivoted beam rig; item art · **Tools:** remotion; svg  
**Use for:** pros/cons, workload, comparisons, risk vs reward  
**Avoid for:** neutral lists with no weighting  
**Variations:** hanging two-pan scale; plank on a figure's head with a growing messy pile  
**Combines with:** U-OBJ-RAIN-PILE-UP; U-OBJ-PIVOT-OSCILLATION-LOOP  
**Sources:** p81igziz [0.5, 5.5], zhp0vg24 [0.8, 4.4]

## U-OBJ-ORBIT-AROUND-SUBJECT: Labels or media orbit a still central subject
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Everything revolves around this; many things surround a calm centre.  
**Why it works:** Tilted elliptical orbits pass in front of and behind the subject, creating depth with simple 2D, while the subject stays calm and readable.

**Sequence**
1. subject in place
2. orbit paths draw or the band forms (~0.4 s)
3. items travel slowly along the orbits, switching z-order behind the subject at the far side
4. continuous until the scene changes

**Timing:** duration_s: one revolution several seconds; band ~1 panel per second; pacing: background loop under narration  
**Easing:** Linear around the orbit (constant angular speed); formation C.land.  
**Motion character:** Calm, constant, meditative.

**Build** (`OrbitRing`; props: items: nodes; rx: px; ry: px; tilt: deg; period: frames)
- a_i = 2*pi*(f/period + i/n)
- x = rx*cos a, y = ry*sin a, rotated by tilt
- zIndex: behind subject when sin a < 0; scale = 0.9 + 0.1*sin a
- band variant: panels placed on a cylinder in R3F rotating at constant speed

**Needs:** subject cut-out split into front and back layers if items pass through · **Tools:** remotion; svg; r3f?  
**Use for:** ecosystems, focus/calm metaphors, features around a core  
**Avoid for:** more than ~6 orbiting items (clutter)  
**Variations:** two tilted orbits with labels; video band wrapping a person like a belt  
**Combines with:** U-OBJ-IDLE-HERO-LOOP  
**Sources:** 9myndgr1 [0.1, 4.27], hxx8q666 [1.2, 6.0]

## U-OBJ-CONVERGE-HOLD-SNAP-LOCK: Pieces converge, hold just short, then lock together on one beat
*occasional · 2 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Integration: many parts connect into one system at once.  
**Why it works:** Stopping just short creates suspense; the simultaneous snap with a punch-in and ring turns connection into an event. The pause is what makes the hit land.

**Sequence**
1. inputs approach on C.land and stop just short
2. hold ~1.3 s (or tick-rotate pieces into alignment)
3. all snap in on a single frame
4. camera punches in slightly; ring expands; flash
5. centre fills or glows (state 'on')

**Timing:** duration_s: approach ~1.5; wait ~1.3; snap 1 frame; ring ~0.8 (measured); pacing: snap on the key word or a beat drop  
**Easing:** Approach C.land; ticks C.whip in 3 f steps; snap is a cut; ring scale LIB['out.expo'], opacity linear fade; punch-in springTo scale 1 to 1.04 {response: 0.3, damping: 0.8}.  
**Motion character:** Calm, then decisive single-frame snap, then energy outward.

**Build** (`SnapLock`; props: inputs: array of {from, dock}; holdFrames: number; ring: boolean)
- approach: pos = tween(f, s, 45, from, dock - gap, C.land)
- at snapFrame: pos = dock (hard step)
- ring: scale = mix(0.5, 3, progress(f, snap, 24, LIB['out.expo'])), opacity = 1 - progress
- punch: wrap in a group with scale springTo after snap
- fill: tween fill level after snap

**Needs:** central object; connector art · **Tools:** remotion; svg  
**Use for:** integrations, merges, power-on, 'it all connects'  
**Avoid for:** gradual processes  
**Variations:** many labelled connectors plug in at once (measured); two pieces tick-rotate into alignment, then accelerate and flash-lock  
**Combines with:** U-OBJ-IMPACT-PAYOFF-STRIKE; U-OBJ-CONTAINER-SPILLS-CONTENTS  
**Sources:** 19v9y3ml [0.3, 4.3], g57nqbn4 [0.1, 4.3]

## U-OBJ-CONTAINER-SPILLS-CONTENTS: Container opens and ejects what builds the next graphic
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** What's inside: the contents of a product, file or idea, unpacked.  
**Why it works:** Opening a container gives a reason for new elements to appear, and ejected pieces carry the layout into the next graphic, so the cut feels caused.

**Sequence**
1. container sits (optionally clicked by a cursor)
2. it parts along a seam or pops open
3. contents burst out with overshoot and slight rotation
4. pieces regroup into the next graphic (timeline, icon row)

**Timing:** duration_s: open ~0.3; burst ~0.7; regroup ~1-2; pacing: click/open on the cue word  
**Easing:** Open C.whip; burst overshoot via spring({response: 0.35, damping: 0.6}); regroup C.land with react(i) offsets.  
**Motion character:** Pop, overshoot, then orderly.

**Build** (`SpillOut`; props: items: nodes with target positions; openAt: frame)
- halves translateY +/- gap with C.whip
- item i: from centre to burst point via springTo, then to final slot via tween C.land at react(i)
- glow: drop-shadow opacity pulse during burst

**Needs:** container split in two halves; content icons · **Tools:** remotion; svg  
**Use for:** feature unpacking, 'what's inside', data breakdowns  
**Avoid for:** minimal single-message scenes  
**Variations:** object splits on a seam and icons spill; clicked icon ejects a bar that splits into a timeline  
**Combines with:** U-OBJ-HERO-SATELLITE-POPS; cursor click simulation  
**Sources:** 0xdw3f3n [1.0, 2.0], oq9u0uyf [1.3, 4.9]

## U-OBJ-CURVED-PATH-TRAVEL: Object travels a curved path while growing into place
*occasional · 2 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Arrival from far away; a small thing on a big world.  
**Why it works:** Curved paths feel natural and organic compared to straight lines; growing scale on the way sells approach from depth.

**Sequence**
1. object tiny in a corner
2. travels an arc toward its spot, scaling up (or rolling along the curve)
3. settles; headline slides in beside it

**Timing:** duration_s: 0.6-2.2; pacing: opener; headline follows quickly  
**Easing:** arc() from motion.ts (different curves on x and y); rolling = rotation = distance / radius.  
**Motion character:** Smooth, organic, gentle.

**Build** (`ArcTravel`; props: from: {x,y,scale}; to: {x,y,scale})
- pos = arc(f, s, from, to)
- scale = tween(f, s, d, from.scale, to.scale, C.land)
- roll variant: angle along a circle; self-rotation = arcLength/r

**Needs:** none · **Tools:** remotion; svg  
**Use for:** logos, icons, brand marks  
**Avoid for:** urgent or punchy beats  
**Variations:** icon floats in on an arc and grows; mark rolls along a giant horizon curve  
**Combines with:** U-OBJ-RIDE-THE-RIBBON  
**Sources:** 87azrfc8 [0.1, 2.3], 2etw64to [0.1, 3.3]

## U-OBJ-SAME-SLOT-STATE-CHAIN: One object stays in place while its state changes to tell a story
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Evolution: versions, generations or steps of the same thing.  
**Why it works:** Keeping position fixed isolates the change; a rotation or morph between states hides the swap and makes each change feel like a step.

**Sequence**
1. object state 1 with caption
2. rotate (or morph) in place; swap the asset at the midpoint
3. annotation frame rotates along
4. state 2 with new caption; repeat

**Timing:** duration_s: 0.6-1 per state change; pacing: one state per spoken step  
**Easing:** LIB['inOut.cubic'] on rotation; swap at peak motion blur; morphs C.whip.  
**Motion character:** Controlled turns, steady rhythm.

**Build** (`StateChain`; props: states: array of {node, caption}; perState: frames)
- k = floor((f-s)/perState); local progress p
- rotation = k*90 + 90*progress(..., LIB['inOut.cubic'])
- render state k before p=0.5, state k+1 after
- captions crossfade at the swap

**Needs:** aligned assets per state (same pivot and footprint) · **Tools:** remotion  
**Use for:** product history, version comparisons, step changes  
**Avoid for:** unrelated items  
**Variations:** rotate-to-swap product generations; icon morph chain: badge to sphere to clock  
**Combines with:** U-OBJ-RAPID-VARIANT-CYCLE  
**Sources:** bxm98q37 [1.4, 4.8], m9vx463x [2.0, 4.5]

## U-OBJ-IDLE-HERO-LOOP: Single hero object stays alive with a slow idle loop
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** This is the subject; it is alive while you read.  
**Why it works:** Constant gentle motion keeps attention without competing with text; a slow rotation shows 3D form, a breathing blob feels organic.

**Sequence**
1. hero enters (drop or ease-out)
2. settles
3. idle: constant slow rotation or outline morph
4. text arrives alongside

**Timing:** duration_s: loop indefinitely; rotation ~20 deg/s; blob ~1 s period; pacing: under a question or a statement  
**Easing:** Linear rotation; blob outline from noise1 per control point.  
**Motion character:** Calm, continuous, never stops.

**Build** (`IdleHero`; props: mode: 'rotate' | 'blob'; speed: deg per second)
- rotate: rotationY = (f/fps)*speed in R3F Studio
- blob: 8 control points, radius_i = R*(1+0.06*noise1(f/30, i)); smooth closed path
- text: slides from behind with z-order below the hero

**Needs:** 3D glyph or blob path · **Tools:** remotion; r3f?; svg  
**Use for:** questions, concept intros, solution characters  
**Avoid for:** busy scenes  
**Variations:** idle-rotating 3D symbol; breathing gradient orb  
**Combines with:** U-OBJ-ORBIT-AROUND-SUBJECT  
**Sources:** q8arhz2n [0.1, 3.8], ezx6apzn [2.6, 6.0]

## U-OBJ-LEAP-TRAJECTORY-TRAIL: Character leap that leaves its trajectory drawn behind
*occasional · 1 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** A journey from A to B, and proof of the distance covered.  
**Why it works:** Anticipation sells the effort, and the dotted trail stays as a record, turning a moment of motion into a diagram of progress.

**Sequence**
1. figure crouches (wind-up)
2. leaps; rise slower than a pure parabola
3. dotted path draws behind as it flies
4. lands on the far ledge with a squash
5. trail remains

**Timing:** duration_s: ~0.25 wind-up, ~0.8 rise, ~1.2 descent (measured); pacing: one leap per transition or milestone  
**Easing:** anticipate() for the wind-up; arc() with C.land on x and C.heavy on y; trail = stroke-dashoffset following the same sampled path.  
**Motion character:** Anticipation, hang time at the apex, firm landing.

**Build** (`LeapTrail`; props: from: {x,y}; to: {x,y}; apex: px)
- wind-up: scaleY 0.85 over 7 f with C.wind
- pos = arc(f, s+7, from, to, {dur: 60})
- trail: precompute path samples; draw dashed polyline up to current p
- landing squash with springTo

**Needs:** figure art; SVG path · **Tools:** remotion; svg  
**Use for:** career journeys, milestones, before/after  
**Avoid for:** dense data scenes  
**Variations:** multiple leaps forming a dotted journey map  
**Combines with:** U-OBJ-BOUNCE-HOP-GUIDE  
**Sources:** ehwfhho7 [2.375, 4.8]

## U-OBJ-MASCOT-MOOD-SWAP: Minimal mascot face changes mood as factors build
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** How this situation feels: the emotional verdict of the data.  
**Why it works:** A two-feature face is instantly readable; its slow shift from smile to frown makes abstract factors feel personal.

**Sequence**
1. face neutral or smiling
2. factors arrive one by one
3. mouth curve and eyes shift gradually
4. final mood holds over the result

**Timing:** duration_s: ~3 gradual; pacing: spans a whole explanation beat  
**Easing:** Mouth curvature interpolated with C.drift; glow pulses with sine.  
**Motion character:** Slow, continuous, emotional.

**Build** (`MoodFace`; props: mood: -1..1 over time)
- mouth path: quadratic curve with control y = mix(-k, k, mood)
- eyes squash slightly with negative mood
- mood(f) = tween over the factor beats with C.drift

**Needs:** face drawn as SVG paths · **Tools:** remotion; svg  
**Use for:** risk, sentiment, health of a system  
**Avoid for:** serious medical or tragic topics  
**Variations:**   
**Combines with:** U-OBJ-ORBIT-AROUND-SUBJECT  
**Sources:** 11p6feq3 [1.97, 7.3]

## U-OBJ-PROP-WEDGE-IN-CAPTION: Prop whips in and wedges between caption lines
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** The topic as an object, sitting inside the sentence.  
**Why it works:** The prop's stopping point becomes the hinge of the type layout; it illustrates the caption without extra words.

**Sequence**
1. first word pops
2. prop sweeps in from the edge with velocity blur
3. decelerates into the gap
4. remaining words pop around it

**Timing:** duration_s: sweep ~0.5; pacing: hook in the first second  
**Easing:** LIB['out.expo'] with blur tied to velocity.  
**Motion character:** Snappy whip, hard stop.

**Build** (`PropWedge`; props: prop: node; from: 'left' | 'right' | 'top')
- x = tween(f, s, 15, offscreen, gapX, LIB['out.expo'])
- blur = k*|x(f)-x(f-1)|
- words scale-pop with react(i)

**Needs:** cut-out prop · **Tools:** remotion  
**Use for:** social hooks about money, food, gadgets  
**Avoid for:** corporate captions  
**Variations:** prop drops from top with bounce; two props from opposite sides  
**Combines with:** U-OBJ-DROP-IMPACT-SETTLE  
**Sources:** 0h8mlpk7 [0.3, 0.9]

## U-OBJ-SCREEN-PROP-GLOW-REVEAL: Screen prop flares white and the answer resolves from the glow
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The answer appears on the screen, like a broadcast.  
**Why it works:** The bloom hides the swap and draws the eye to the screen; resolving text out of light feels like a signal coming in.

**Sequence**
1. TV swings up into place
2. screen blooms white
3. answer text resolves out of the glow

**Timing:** duration_s: ~1; pacing: the answer to a question in the previous line  
**Easing:** Swing C.land; bloom opacity C.reveal up then LIB['out.cubic'] down; text blur 12px to 0.  
**Motion character:** Swing then glow, soft resolve.

**Build** (`ScreenFlare`; props: text: string)
- rotation springTo from -20 to -6
- white overlay on screen mask: opacity peak at 6 f then fade 12 f
- text filter blur = mix(12, 0, ...)

**Needs:** TV prop with screen mask · **Tools:** remotion  
**Use for:** Q&A reveals, retro themes  
**Avoid for:** clean minimal UI  
**Variations:** phone screen bloom  
**Combines with:** U-OBJ-HELD-PROP-PRESENT  
**Sources:** jivcmhgz [0.6, 1.6]

## U-OBJ-RAPID-VARIANT-CYCLE: Locked frame, product hard-cuts through its variants
*occasional · 1 clips · max craft 2 · complexity 1 · basis measured*

**Communicates:** Range: it comes in many colours/styles.  
**Why it works:** Everything else is locked, so the only change is the variant; a fast steady beat makes the range feel big.

**Sequence**
1. frame locked
2. product hard-cuts to the next variant every 0.233 s
3. lands on the hero variant

**Timing:** duration_s: 0.233 per variant (measured); pacing: ~7 frames at 30 fps; can sync to beat  
**Easing:** None: hard cuts.  
**Motion character:** Staccato, rhythmic.

**Build** (`VariantCycle`; props: variants: nodes; framesPer: 7)
- i = min(n-1, floor((f-s)/framesPer))
- render variants[i]; no tween

**Needs:** variant assets perfectly aligned · **Tools:** remotion  
**Use for:** colour ranges, styles, options  
**Avoid for:** variants that need explanation  
**Variations:** slowing cadence to land on the hero  
**Combines with:** U-OBJ-SAME-SLOT-STATE-CHAIN  
**Sources:** vsuyfc19 [1.03, 2.9]

## U-OBJ-ROUNDEL-RING-BUILD: Spinning seed snaps into a disc and rings pop outward
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** A badge, target or seal being stamped into existence.  
**Why it works:** A small spinning element gives a focus; the snap to a large disc and outward rings is a satisfying build that ends as a clean emblem.

**Sequence**
1. badge spins in while its outline draws
2. snaps to a large disc
3. concentric rings pop outward one by one

**Timing:** duration_s: ~1.5; pops ~0.1 each; pacing: logo or badge moment  
**Easing:** Spin LIB['out.expo']; ring pops spring({response: 0.25, damping: 0.6}).  
**Motion character:** Spin, snap, pop-pop-pop.

**Build** (`RoundelBuild`; props: rings: number)
- rotation = mix(360, 0, progress(..., LIB['out.expo']))
- outline stroke-dashoffset with C.land
- ring i scale springTo at s + 6 + 3i

**Needs:** none · **Tools:** remotion; svg  
**Use for:** badges, stickers, targets, seals  
**Avoid for:** long content  
**Variations:**   
**Combines with:** U-OBJ-CONVERGE-HOLD-SNAP-LOCK  
**Sources:** 8xo14lq7 [0.5, 2.0]

## U-OBJ-TILT-AND-SLICE: Flat image tilts into perspective and slices into panels
*occasional · 1 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** How one wide asset breaks into parts (carousel, panels).  
**Why it works:** The tilt signals 'object', the slices show the structure; dashed guides make it diagrammatic.

**Sequence**
1. image flat
2. tilts back into shallow 3D
3. splits into equal slices with gaps
4. dashed guides appear in the gaps

**Timing:** duration_s: tilt ~1; split ~0.3; pacing: explanatory beat  
**Easing:** Tilt LIB['inOut.cubic']; split spring({response: 0.3, damping: 0.7}).  
**Motion character:** Measured then crisp.

**Build** (`TiltSlice`; props: slices: number; gap: px)
- parent rotateX tween
- each slice = same image with background-position offset
- slice x offset = (i - (n-1)/2)*gap*spring progress

**Needs:** wide image · **Tools:** remotion; css-3d  
**Use for:** carousel posts, panoramas, modular layouts  
**Avoid for:** portrait-only content  
**Variations:**   
**Combines with:**   
**Sources:** 0tfysofu [2.0, 3.6]

## U-OBJ-SLOW-FALL-DRIFT: Cut-out falls in slow motion through empty space
*occasional · 1 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Loss of control, suspension, a dreamlike pause.  
**Why it works:** Slow, near-linear motion in an empty frame feels like time stretched; slight growth suggests approach toward the viewer.

**Sequence**
1. cut-out enters from one side
2. drifts slowly across, rotating a little
3. grows slightly as it approaches camera

**Timing:** duration_s: ~2.6 continuous; pacing: atmospheric hook  
**Easing:** Near-linear (LIB['inOut.sine'] at most); scale 1 to 1.1 linear.  
**Motion character:** Weightless, slow, uninterrupted.

**Build** (`SlowFall`; props: from: {x,y}; to: {x,y})
- pos = mix(from, to, progress(f, s, 78, LIB['inOut.sine']))
- rotation slow linear drift
- scale linear 1 to 1.1

**Needs:** cut-out with grain · **Tools:** remotion  
**Use for:** editorial, emotional hooks  
**Avoid for:** energetic promos  
**Variations:**   
**Combines with:**   
**Sources:** a55wgk8t [0.3, 2.9]

## U-OBJ-WHIP-LINE-FETCH: Flexible line lashes out and fetches content into its slot
*occasional · 1 clips · max craft 2 · complexity 3 · basis estimated*

**Communicates:** Grabbing what you need; the tool pulls content in for you.  
**Why it works:** A lashing line has clear cause and effect; the fast-out, eased-back rhythm reads like a whip or a tongue and gives the content an energetic arrival.

**Sequence**
1. line lashes out from the anchor
2. hooks an item off-screen
3. pulls it into its slot
4. retracts

**Timing:** duration_s: 0.6-1.2 per fetch; pacing: fast out, ease-out arrival  
**Easing:** Out C.whip; return C.land; line shape follows a lagging bezier via drag().  
**Motion character:** Elastic, whippy, follow-through on the line.

**Build** (`WhipFetch`; props: anchor: {x,y}; target: {x,y}; slot: {x,y})
- tip = tween to target with C.whip, then to slot with C.land
- control point lags tip via drag()
- item attaches to tip after the hook frame

**Needs:** SVG path with animated control points · **Tools:** remotion; svg  
**Use for:** automation, fetching data, playful tools  
**Avoid for:** calm scenes  
**Variations:**   
**Combines with:** U-OBJ-CONTAINER-SPILLS-CONTENTS  
**Sources:** dafpqnbx [1.2, 3.6]
