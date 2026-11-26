# MAP recipes (9)

## U-MAP-LEADER-DOT-LINKS-REGIONS: A travelling dot links regions along a route
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Order and connection between places (a route through many), or cause and direction (a strike or flow from A to B).  
**Why it works:** One moving light ties many labels into a sequence without arrows; the eye has a single target. An arc's height builds tension before the landing, so a payoff at arrival reads as a consequence.

**Sequence**
1. Regions framed
2. Dot leaves the origin, drawing a trail
3. Follows a channel through each region (or rises in an arc)
4. Regions light up as it passes, or the dot lands on the target
5. Arrival payoff: highlight, pulse or impact burst

**Timing:** duration_s: single arc ~1 + burst ~0.8; full meander ~4.8 at near-constant speed; pacing: Route overviews, trade or attack flows, process-on-a-map  
**Easing:** Meander: near-constant speed (C.linear on arc length) so it reads as travel; single arc: LIB['inOut.sine'] so it hangs at the peak. Trail fades on out.sine; burst scale on LIB['out.expo'].  
**Motion character:** Smooth, continuous; the arc version adds a hang at the peak and a sharp hit on landing.

**Build** (`RouteDot`; props: path: SVG path d; regions: {id, at:0..1}[]; mode: 'meander'|'arc'; arrival: 'highlight'|'burst'|'none')
- Precompute a length lookup for the path (SVGPathElement.getPointAtLength at build time or @remotion/paths)
- progress: linear for meander, LIB['inOut.sine'] for arc; dot at the sampled point
- Trail: draw the path with strokeDashoffset trailing 10-20 % behind the dot and a gradient fade; dotted variant uses strokeDasharray
- Region i lights up when progress >= regions[i].at; burst at arrival via seeded particles (rand)

**Needs:** Region shapes or a map; one path per route (SVG); optional impact effect. · **Tools:** remotion; svg  
**Use for:** Supply chains, migrations, historical routes, money or goods flows, conflict explainers.  
**Avoid for:** Routes where exact geography matters but the path is schematic; very many simultaneous flows (use a network view).  
**Variations:** Regions light up as the dot passes; Dot pauses at each region; Money or goods instead of a strike; Multiple arcs from one hub  
**Combines with:** U-MAP-CURVED-MAP-PIN-FLIGHT; U-MAP-RING-NETWORK-BADGES  
**Sources:** gjqqyuw7 [0.6, 5.4], 1d99q2xx [1.3, 3.6]

## U-MAP-CURVED-MAP-PIN-FLIGHT: Camera flies a curved map, pinning a photo at each stop
*occasional · 1 clips · max craft 3 · complexity 4 · basis estimated*

**Communicates:** This story spans places; these people belong to these places.  
**Why it works:** Bending a flat map sells travel across the world without building a full globe, and pinned photos tie people to locations like an investigator's board.

**Sequence**
1. Camera glides over the curved map
2. Descends toward region A
3. Photo drops in from above with a growing shadow; pin lands
4. Short push closer, then ease out
5. Fly to region B and repeat
6. Optional final pull-out showing all pins

**Timing:** duration_s: flights ~2; drops ~0.4; ~4 per stop; pacing: Documentary or character-roster intro; 2-4 stops  
**Easing:** Flights on C.heavy (slow push-off, decisive arrival); photo drop on withBounce(LIB['in.cubic'], 0.4) with a tiny settle; pin on spring({response:0.3, damping:0.7}); push-in on C.drift.  
**Motion character:** Weighty, cinematic camera; the photo drop is the one physical, slightly bouncy moment.

**Build** (`CurvedMapFlight`; props: map: texture url; stops: {lat, lon, photo, label}[]; flightFrames: number; dwellFrames: number)
- In a Studio canvas, map the texture onto a sphere segment of large radius (gentle curve)
- Convert each stop to a camera target on the sphere; camera position per frame = slerp between targets with progress on C.heavy
- Photo plane per stop: y from +h to 0 with withBounce, shadow opacity and blur tied to height
- Pin scale with springTo; optional dotted route drawn between stops

**Needs:** A large map texture (original or public-domain), one photo per stop, a pin graphic. · **Tools:** remotion; r3f  
**Use for:** Documentary intros, travel stories, character or office rosters, global expansion stories.  
**Avoid for:** Precise geographic data (curvature distorts); flat UI explainers.  
**Variations:** Dotted route draws between pins; Date labels on photos; Final pull-out showing all pins  
**Combines with:** U-MAP-LEADER-DOT-LINKS-REGIONS; U-MAP-SLOPED-STRING-THEN-LATER  
**Sources:** 139w28ov [0.1, 12.5]

## U-MAP-YEAR-TICKER-REWIND: Year ticker rewinds and eases onto the era
*occasional · 1 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** We are going back in time to this year.  
**Why it works:** Older years entering from one side plus a long deceleration feels like rewinding to a date, setting a history segment without voiceover.

**Sequence**
1. Tight on an archive image
2. Pull back and rotate slightly
3. Year row starts sliding toward older years
4. Row decelerates
5. Settles with the target year left of centre; title holds centre

**Timing:** duration_s: ~3.6 ticker, long ease-out; pacing: History intro or chapter opener  
**Easing:** Ticker offset on LIB['out.expo'] or LIB['ramp.slowDown'] (fast start, long settle); pull-back on C.heavy; title TextFx MaskRise after the ticker mostly settles.  
**Motion character:** Fast spin that slows like a dial; no overshoot.

**Build** (`YearTicker`; props: from: number; to: number; frames: number; landingX: screen x of the target year)
- Lay years in a row with fixed spacing; offsetX = mix(startOffset, landingOffset, progress(frame, s, frames, LIB['out.expo']))
- Optional per-item opacity falloff toward the edges
- Background group pulls back with Camera on C.heavy
- Highlight the landing year colour at settle

**Needs:** A sequence of years; an archive-style backdrop (original or licensed). · **Tools:** remotion  
**Use for:** History segments, 'back in year X' openers, anniversaries.  
**Avoid for:** Forward-looking pieces (unless reversed); many dates at once.  
**Variations:** Forward scroll for 'the future'; Highlight the landing year; Vertical year drum  
**Combines with:** U-MAP-SLOPED-STRING-THEN-LATER  
**Sources:** 3xt8vpun [0.8, 4.5]

## U-MAP-HEADING-CONE-SEARCH: Heading-cone torch searches a dark map, then locks on
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Looking for the right direction, then finding it.  
**Why it works:** The familiar maps-app heading cone turns 'searching' into a literal, tense visual; only fragments are visible, and the lock-on is a clear resolution.

**Sequence**
1. Full map visible
2. Map darkens outside the cone
3. Cone sweeps in several directions
4. Cone stops on a target icon
5. Camera zooms in; CTA button pops

**Timing:** duration_s: sweeps ~0.5-0.8 each; zoom ~0.7; pacing: App demo or hook; 3-5 sweeps  
**Easing:** Each sweep on LIB['inOut.sine'] with tiny holds; lock-on on C.whip; zoom on C.heavy; button spring({response:0.35, damping:0.75}).  
**Motion character:** Searching, hesitant sweeps, then one decisive snap.

**Build** (`HeadingConeSearch`; props: map: ReactNode; angles: number[] sweep sequence (deg); target: {x,y})
- Mask: SVG path for a wedge (dot at apex, 40-60deg spread, soft edge via blur) used as mask over the map; a dark layer outside
- angle per frame = tween between angles[i] on LIB['inOut.sine']
- Lock-on: final tween to the target bearing on C.whip; then Camera zoom on C.heavy
- Button pops with springTo

**Needs:** A map texture, a dot, a wedge mask, a target icon. · **Tools:** remotion; svg  
**Use for:** Navigation or discovery apps, 'find your path' hooks, goal-setting stories.  
**Avoid for:** Content where hiding most of the frame loses needed context.  
**Variations:** Cone reveals several candidate goals; Cone widens on lock-on; Route line draws to the goal  
**Combines with:** U-MAP-SEARCH-PILL-PULL-OUT; U-MAP-LEADER-DOT-LINKS-REGIONS  
**Sources:** 6s5npcxh [0.7, 5.0]

## U-MAP-SEARCH-PILL-PULL-OUT: Map pulls out while a search pill fills in
*occasional · 1 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Searching across a whole area: scope plus a concrete UI action.  
**Why it works:** Zooming out implies scope (a whole city), and the pill anchors the feature in recognisable UI.

**Sequence**
1. Map close and washed out
2. Pulls out and darkens
3. Pill fades in
4. Status dot and query text appear

**Timing:** duration_s: ~2; pacing: Feature showcase beat inside a product piece  
**Easing:** Pull-out on LIB['out.cubic'] (ease-out); darken on out.sine; pill on C.land; text TextFx TypeOn.  
**Motion character:** Smooth, premium, single move.

**Build** (`SearchPillPullOut`; props: map: ReactNode; status: string; query: string)
- Map group scale 2.2 -> 1 on LIB['out.cubic']; brightness 1.4 -> 0.7
- Pill opacity and blur in on C.land at ~60 % of the pull-out
- Status dot pulse; query TypeOn

**Needs:** Map image, pill UI. · **Tools:** remotion  
**Use for:** Location or search features, delivery and booking apps.  
**Avoid for:** Non-geographic features.  
**Variations:** Pins drop after the search; Results list rises from the pill  
**Combines with:** U-MAP-HEADING-CONE-SEARCH; U-MAP-WHIP-THROUGH-PINS-CLEARS-STAGE  
**Sources:** 07sujx2r [5.63, 7.6]

## U-MAP-WHIP-THROUGH-PINS-CLEARS-STAGE: Map whips through collecting pins, then clears the stage for the title
*occasional · 1 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Global reach or many locations, said in two seconds, before the real topic.  
**Why it works:** The map gives context fast, and its exit doubles as the transition so the title gets a clean stage.

**Sequence**
1. Blurred whip-in
2. Slow pan while pins pop
3. Blurred whip-out
4. Brief empty beat
5. Title types

**Timing:** duration_s: whips ~0.4-0.5; pan ~1.3; pacing: Intro or title card  
**Easing:** Whips on C.whip with directional blur proportional to velocity; pan on C.linear; pins spring({response:0.3, damping:0.65}) at react(i).  
**Motion character:** Fast-slow-fast; the slow pan is the readable middle.

**Build** (`MapWhipPins`; props: map: ReactNode; pins: {x,y,icon}[]; title: string)
- x(frame) piecewise: whip-in on C.whip, linear pan, whip-out on C.whip
- Motion blur: CSS blur or stacked offset copies scaled by |dx/dt|
- Pins pop with springTo when they enter the visible band
- Title TypeOn after a 6-8 frame empty beat

**Needs:** Wide map asset, pin/badge icons. · **Tools:** remotion  
**Use for:** Company intros, global network claims, office lists.  
**Avoid for:** When locations must be read precisely.  
**Variations:** Pins drop with stems; Map zooms into one city instead of exiting  
**Combines with:** U-MAP-SEARCH-PILL-PULL-OUT  
**Sources:** ps56v3zr [0.0, 3.6]

## U-MAP-FIXED-SPOT-AXIS-WHIP: Axis whips between stops so each photo lands in the same spot
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Then versus now; time passed between these two.  
**Why it works:** A fixed focal spot lets the viewer compare images without searching; the whip says time passed.

**Sequence**
1. Pin scales up from small with overshoot
2. Short hold
3. Axis slides one stop with motion blur
4. Next pin rests at centre

**Timing:** duration_s: pop ~0.3; slide ~0.6; pacing: Before/after or timeline comparisons  
**Easing:** Pop spring({response:0.3, damping:0.6}); slide on C.whip with velocity blur.  
**Motion character:** Bouncy pops, snappy slides.

**Build** (`AxisWhip`; props: stops: {img, label}[]; spacing: px between stops; stopFrames: number)
- Axis translateX = -i * spacing, tween between stops on C.whip
- Pin at the active stop: scale springTo 0 -> 1 after the slide
- Optional blur proportional to slide velocity

**Needs:** One image per stop. · **Tools:** remotion; svg  
**Use for:** Before/after, timelines, growth stories.  
**Avoid for:** Many stops where viewers need the overview (add a final zoom-out).  
**Variations:** Vertical axis; Zoom-out at the end to show all stops  
**Combines with:** U-MAP-SLOPED-STRING-THEN-LATER; U-MAP-YEAR-TICKER-REWIND  
**Sources:** xt3a5lig [0.1, 1.8]

## U-MAP-RING-NETWORK-BADGES: Badges on a ring around a region, linked as the ring draws
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** A clean network of locations around one place.  
**Why it works:** Abstracting locations onto a symmetric ring reads instantly and avoids cluttered pin placement.

**Sequence**
1. Region shape visible
2. Badge 1 pops at the top
3. Ring draws clockwise to badge 2, which pops
4. Continues to the last badge
5. Ring closes

**Timing:** duration_s: ~0.3 per quarter; pacing: Feature or coverage slide  
**Easing:** Ring segments strokeDashoffset on C.land; badges spring({response:0.3, damping:0.7}).  
**Motion character:** Tidy, rhythmic, clockwise.

**Build** (`RingNetwork`; props: region: SVG path; badges: ReactNode[]; radius: number)
- Badge angle = -90deg + i * 360/n
- Ring circle with strokeDasharray = circumference; offset tweened per segment
- Badge i pops when segment i-1 finishes

**Needs:** Region outline, 3-6 badges. · **Tools:** remotion; svg  
**Use for:** Coverage maps, branch networks, partner lists.  
**Avoid for:** When true positions matter (add leader lines).  
**Variations:** Leader lines from badges to true locations; Ring rotates slowly  
**Combines with:** U-MAP-LEADER-DOT-LINKS-REGIONS  
**Sources:** y04nlj5w [1.1, 2.4]

## U-MAP-SLOPED-STRING-THEN-LATER: A sloped string joins two pinned photos as then and later
*occasional · 1 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** This came first, that came later.  
**Why it works:** Size and height difference plus the string's direction create order without dates or arrows.

**Sequence**
1. Pan reveals the larger photo
2. String runs down-right
3. Smaller photo pinned at its end

**Timing:** duration_s: ~1.4 ease-out; pacing: History or comparison beat  
**Easing:** Pan and string on LIB['out.cubic']; pin pop spring({response:0.3, damping:0.75}).  
**Motion character:** Calm, documentary.

**Build** (`StringPair`; props: a: img; b: img)
- Camera pan on LIB['out.cubic']
- String: line with slight sag (quadratic curve), strokeDashoffset
- Second photo and pin pop at the string end

**Needs:** Two images. · **Tools:** remotion; svg  
**Use for:** History, before/after, cause and effect.  
**Avoid for:** More than 3-4 items (becomes a board).  
**Variations:** More photos along a sagging string  
**Combines with:** U-MAP-CURVED-MAP-PIN-FLIGHT; U-MAP-FIXED-SPOT-AXIS-WHIP  
**Sources:** zpkn8vvg [0.3, 1.7]
