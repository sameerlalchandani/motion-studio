# DATA recipes (38)

## U-DATA-TIP-RIDER-LABEL: Label rides the head of a drawing line
*signature · 5 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The value is being produced right now, at this point in time; the number and the line are the same thing.  
**Why it works:** The eye follows the moving head anyway; putting the number, icon or dot there removes the saccade between chart and label, so the viewer reads value and shape in one gaze. A counting label on the tip turns an abstract curve into a live readout.

**Sequence**
1. axes or card present (optionally drawn first)
2. line starts drawing from the origin with the head object attached
3. head label counts the current value as the tip moves (or vertex labels pop as the tip reaches each point)
4. line reaches the end; head settles with a short follow-through drift; final value holds or a value tag appears beside the badge
5. optional second series repeats the move

**Timing:** duration_s: 1.4–2.0 per series; pacing: the line draw is the beat; hold the final value 0.5–1 s before cutting away  
**Easing:** Draw progress on LIB['inOut.sine'] or C.drift for a calm reveal; near-linear with an ease-out tail (LIB['out.cubic']) when the data itself should set the pace. The head follows the path exactly; give it 2–4 frames of drag() follow-through at the end.  
**Motion character:** Light and steady; the head is weightless and locked to the curve, with a tiny drift after the line stops. No overshoot on the line itself.

**Build** (`TipRiderLine`; props: points: [x,y][] in chart space; value: final number; head: 'pill' | 'badge' | 'dot'; drawFrames: frames for the full draw)
- Build the SVG path from points; measure total length once with getTotalLength in a useMemo (or precompute lengths per segment).
- p = progress(frame, start, drawFrames, LIB['inOut.sine']); set strokeDasharray=len, strokeDashoffset=len*(1-p).
- Head position = getPointAtLength(len*p); render the head component translated there (billboard, no rotation).
- Pill text = format(interpolated value at p) with tabular-nums; for vertex labels, show label i when p passes cumulative length of vertex i, with a 6-frame MaskRise.
- After the end, add drag() follow-through of 2–4 px and fade the dot glow down if head='dot'.

**Needs:** a polyline or smooth path of the series, final value, optional icon/logo · **Tools:** remotion; svg  
**Use for:** growth stories, single-metric reveals, social stat posts, SaaS results, before/after headlines  
**Avoid for:** dense multi-series charts (heads collide); data where exact intermediate values must not be implied  
**Variations:** pill changes colour past a threshold; dot leaves a fading trail; camera follows the head (see U-DATA-FOLLOW-CAM-HEAD); two series drawn one after another, each with its own badge  
**Combines with:** U-DATA-FOLLOW-CAM-HEAD; U-DATA-TREND-PHASE-COLOUR; U-DATA-LINE-THEN-LAYERS; U-DATA-COUNTER-LOCKED-FILL  
**Sources:** is9jxwzn [0.1, 2.1], o0e8sl8d [0.1, 3.9], 57kaj74e [1.3, 2.7], woy84ocz [0.6, 2.5]

## U-DATA-TREND-PHASE-COLOUR: Colour marks the phases of the trend
*signature · 5 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Good vs bad stretches of the story: the dip, the danger, the recovery, without needing a legend.  
**Why it works:** Colour is pre-attentive: viewers register red/green or neutral/accent before reading anything. Changing colour exactly at the turning point turns a chart into a narrative with acts.

**Sequence**
1. line draws in neutral
2. at the turning point the stroke (or glow, or dot) switches to the meaning colour
3. label pops at the trough or peak
4. line returns to neutral or switches to the recovery colour as it climbs
5. optional: view recentres on the peak and a vertical marker splits the chart into two coloured halves

**Timing:** duration_s: 1.5–2.6; pacing: colour switch in ≤0.2 s exactly at the turning vertex; drop ~0.9 s, recovery ~1.7 s  
**Easing:** Draw on near-linear progress so the turn lands where the data says; colour switch is a short cross-fade (4–6 frames, linear). Reframe to the peak on C.heavy.  
**Motion character:** Steady draw, crisp colour event; the colour change is the accent, not a move.

**Build** (`PhaseColourLine`; props: points: [x,y][]; phases: {fromIndex, toIndex, color}[]; glow: boolean under-glow patch)
- Split the path into phase sub-paths at the turning indices; draw them sequentially with one global length-based progress.
- Each sub-path uses its own stroke colour; or one gradient stroke with stops at the turning x positions.
- Under-glow: a blurred circle at the head whose colour cross-fades when the head passes a phase boundary (Environment tint pools work as the glow).
- Pop the trough/peak label with a spring on scale only (never spring opacity).

**Needs:** series values and the index of each turning point; meaning colours from the theme · **Tools:** remotion; svg  
**Use for:** dip-and-recovery stories, risk curves, before/after a product, markets  
**Avoid for:** colour-blind-critical contexts without a second cue (add labels or line style); brand palettes without red/green  
**Variations:** glow intensity mapped to slope; split the whole chart at the peak with a vertical marker and fill the falling side red; recovery drawn in a second accent  
**Combines with:** U-DATA-TIP-RIDER-LABEL; U-DATA-AMBIENT-TREND-ECHO; U-DATA-VERDICT-TINT  
**Sources:** 6gv1bf8c [2.3, 7.2], tgrg3u7c [1.63, 2.63], u8l1d2hi [0.8, 2.5], 6ix84ugr [0.38, 1.75]

## U-DATA-BAR-CASCADE-GROW: Bars grow in a cascade with labels riding the caps
*signature · 5 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** Ranked or compared quantities, built so the viewer reads each bar as it arrives.  
**Why it works:** A cascade gives each bar its own moment and an order; labels riding the cap keep the value attached to the motion. Overshoot adds physical weight; fanning out adds energy.

**Sequence**
1. axis/ruler appears (or labels list first)
2. bars grow one after another from the axis (optionally fanning out from a bunch)
3. cap labels ride the tips
4. settle with a small overshoot
5. optional winner highlight

**Timing:** duration_s: 0.6–1 per bar, 0.2–0.3 s stagger; fan-out ~0.8 s total; pacing: complete the set in 1–3 s  
**Easing:** Calm: C.land. Physical: withBounce(C.land, 1, {share:0.4}) or spring({response:0.45, damping:0.7}) on height (measured elastic ~1 s per bar). Fan-out: LIB['out.expo'] on x. Use react(i) offsets.  
**Motion character:** Weighty grow with a felt landing; avoid more than one visible bounce for premium tone.

**Build** (`CascadeBars`; props: values: number[]; labels: string[]; orientation: 'v' | 'h' | 'mirrored'; fanOut: boolean; bounce: boolean)
- h_i = full_i * (bounce ? springTo(frame, start + react(i), 0, 1, {response:0.45, damping:0.7}) : progress(frame, start + react(i), 18, C.land)).
- fanOut: x_i = mix(centerX, finalX_i, progress(frame, start, 24, LIB['out.expo'])).
- Cap label y follows the bar top; value text counts with the same progress.
- Mirrored: two rects per row growing from the centre line in opposite directions.

**Needs:** values, labels, scale max · **Tools:** remotion; svg  
**Use for:** rankings, comparisons, survey results, two-group comparisons (mirrored)  
**Avoid for:** many categories (>8) in portrait  
**Variations:** one overshoot only for a calmer feel; counters at bar ends; winner row glows; bars race simultaneously; ticks highlight as each bar reaches them  
**Combines with:** U-DATA-LIT-BAR-OBJECTS; U-DATA-RANK-PEDESTALS; U-DATA-VERDICT-TINT  
**Sources:** 7syaxwv0 [0.4, 3.5], tgbafz03 [0.0, 0.8], lvnc147u [0.1, 1.9], 0m2znq8l [0.3, 6.4]

## U-DATA-SEGMENT-BRINGS-LABEL: Segments arrive one by one, each bringing its label
*common · 6 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** A whole broken into named parts, read in order, with colour and name always arriving together.  
**Why it works:** Pairing each segment with its label in time removes the legend lookup; the viewer never has to match colours. Leader lines physically connect the data to the words.

**Sequence**
1. track or first segment appears
2. segment i sweeps in
3. its label arrives: simultaneously (legend row) or right after (leader line draws out, label reveals)
4. repeat for each segment
5. optional centre total counts up

**Timing:** duration_s: 0.5–1 per segment, ~0.5–0.8 per leader; pacing: steady cadence; total 3–6 s  
**Easing:** Segment sweep LIB['inOut.cubic'] or C.land; leader draw C.reveal; label MaskRise.  
**Motion character:** Orderly, informational, calm.

**Build** (`SegmentLabelDonut`; props: segments: {share, color, label}[]; labelMode: 'legend' | 'leader'; segFrames: frames per segment)
- Segment i arc from cumulative start to end, swept with dashoffset over segFrames using C.land, starting at react-scaled offsets.
- Leader: polyline from the segment mid-angle on the outer radius → elbow → label x; draw with dashoffset on C.reveal after the segment completes.
- Legend row i: MaskRise at the same frame the segment starts.
- Optional centre total = sum of completed shares, counting.

**Needs:** category shares, names, colours · **Tools:** remotion; svg  
**Use for:** market share, budget splits, survey results, editorial explainers  
**Avoid for:** more than ~6 segments; fast social hooks (too slow)  
**Variations:** active slice pops outward when named; labels on alternating sides; centre label swaps per segment; wedge rotates around the disc and settles before its callout  
**Combines with:** U-DATA-EMPTY-TRACK-FIRST; U-DATA-DOT-MATRIX-SWEEP; U-DATA-COUNTER-LOCKED-FILL  
**Sources:** 8v1d0hfu [0.5, 5.5], kndnqw8x [2.0, 6.7], 58nw93hu [0.9, 3.3], ey5quod0 [1.3, 7.4]

## U-DATA-MILESTONE-TRACK: A moving head activates milestones along a track
*common · 4 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** A journey through stages: from start to goal, step by step, with each step acknowledged.  
**Why it works:** A single travelling head gives the eye one thing to follow, and each milestone reveal is a reward. It is a progress bar turned into a story.

**Sequence**
1. track (and milestones) present in neutral, or drawn first
2. head leaves the start label
3. on each milestone: light it, reveal its label (letters build or MaskRise), optional press/squash
4. head reaches the goal and colours the goal label
5. hold

**Timing:** duration_s: 0.35–0.65 per segment (short tracks) up to ~2 s per item (timelines); pacing: even rhythm per milestone; matches a musical pulse well  
**Easing:** Head travel: near-linear inside a segment with a soft ease at each stop (LIB['inOut.quad']); bouncing ball uses arc() for parabolic hops; tab press uses spring({response:0.25, damping:0.6}).  
**Motion character:** Rhythmic and cumulative; each stop is a small accent, the whole is a steady march.

**Build** (`MilestoneTrack`; props: path: SVG path or polyline; stops: {at: 0–1 along path, label}[]; head: 'colour' | 'fill' | 'ball'; segFrames: frames per segment)
- Head progress along the path as a piecewise function: segment i from stops[i-1].at to stops[i].at over segFrames with LIB['inOut.quad'].
- 'colour' head: draw a second accent stroke with dashoffset following the head.
- 'ball' head: position from arc() between consecutive stops; squash on landing frames.
- At each arrival frame, light the stop (colour cross-fade) and reveal its label with TrackIn.

**Needs:** ordered milestones with labels and positions; start/goal values · **Tools:** remotion; svg  
**Use for:** roadmaps, onboarding steps, income goals, timelines, process stages  
**Avoid for:** continuous quantities without discrete stages  
**Variations:** labels flip to a check when passed; tick marks at stages; staircase path; a moving dot with a trail instead of a colour front; vertical track for portrait  
**Combines with:** U-DATA-TARGET-FIRST; U-DATA-CAMERA-TOUR-STOPS; U-DATA-TIP-RIDER-LABEL  
**Sources:** 89ex5nkc [2.8, 4.6], 0h20e64i [0.1, 7.9], 5p0v2exw [0.7, 2.4], wehr0orh [0.5, 7.3]

## U-DATA-LINE-RACE: Two series race on shared timing
*common · 3 clips · max craft 2 · complexity 2 · basis measured*

**Communicates:** A head-to-head comparison: which option grows faster, overtakes, or pulls away.  
**Why it works:** Drawing both series on one clock turns a comparison into a race, which the brain reads as competition with a winner. Equal timing makes differences in slope the only variable, so the contrast is obvious without reading axes.

**Sequence**
1. empty axes (or twin charts) appear
2. both lines start together (or one a beat later for an offset race)
3. lines diverge; optional crossover where the order flips
4. both reach the end on the same frame; labels name each line
5. hold on the final gap

**Timing:** duration_s: 1.1–2.4 for the race; long-form month-by-month races ~0.8 s per interval; pacing: the crossover or the divergence point should land on a beat  
**Easing:** A shared progress driver on LIB['in.cubic']→linear (accelerating) when the story is momentum, LIB['inOut.sine'] for a neutral comparison. Never ease the two lines differently: the curve shape must carry the difference.  
**Motion character:** Synchronous, mechanical fairness; the drama comes from slope, not from easing.

**Build** (`LineRace`; props: series: {points, color, label, icon?}[]; offsetFrames: start delay of the second series (0 = simultaneous); layout: 'shared' | 'twin')
- One progress p from progress(frame, start, dur, ease); series i uses clamp01(p - offset_i/dur).
- Draw each path with dashoffset as in TipRiderLine; heads ride the tips.
- Detect the crossover x from the data and schedule a small flash/scale pulse on both heads at that frame.
- When p=1, reveal labels with react(i) offsets.

**Needs:** two aligned series on the same x domain, two colours, optional icons · **Tools:** remotion; svg  
**Use for:** competitor comparisons, with/without product, linear vs exponential arguments  
**Avoid for:** more than three series; data where the lines overlap closely for most of the time  
**Variations:** counter beside each head; flash at the crossing; camera follows the leader; hold and call out the final gap with a bracket  
**Combines with:** U-DATA-TIP-RIDER-LABEL; U-DATA-FOLLOW-CAM-HEAD; U-DATA-VERDICT-TINT  
**Sources:** g87nmf6j [0.0, 2.4], w5t10oi5 [0.3, 9.9], 0nkqwdiu [0.6, 2.4]

## U-DATA-AMBIENT-TREND-ECHO: Surroundings echo the chart's direction
*common · 3 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** The feeling of the trend (falling, surging) extended beyond the chart into the whole frame.  
**Why it works:** Peripheral motion in the same direction as the data reinforces the message for viewers who do not read the chart; it is the emotional subtitle.

**Sequence**
1. line starts drawing
2. ambient elements start moving in the trend direction (or pop around the subject)
3. intensity follows the line (denser/brighter at the steepest part)
4. settle with the line

**Timing:** duration_s: 1.1–2; pacing: ambient motion runs continuously during the draw  
**Easing:** Ambient drift linear or C.drift; badge pops with spring({response:0.3, damping:0.65}).  
**Motion character:** Continuous, light background motion; pops are small and playful.

**Build** (`TrendEcho`; props: direction: 'up' | 'down'; count: number of ambient items; seed: rand seed)
- Place items at rand(seed+i) positions outside the chart path's bounding area.
- Each item y = y0 + dir * speed * (frame - start) (frame-pure), opacity fades in/out at its edges.
- Optionally scale density with the line slope at the current head position.

**Needs:** the chart plus a small icon set (arrows, badges) or a character · **Tools:** remotion; svg  
**Use for:** social growth posts, emotional finance stories, creator results  
**Avoid for:** sober reports; charts that are already busy  
**Variations:** arrows converge on the end point; glow pulses with each drop; arrows up on a rising line  
**Combines with:** U-DATA-TREND-PHASE-COLOUR; U-DATA-TIP-RIDER-LABEL  
**Sources:** h0j0gcus [1.2, 3.3], w4gm9caz [1.9, 3.0], mdo9og3e [0.1, 2.2]

## U-DATA-COUNTER-LOCKED-FILL: One progress value drives both the mark and the number
*common · 3 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** The number and the shape are one fact; the viewer trusts the figure because the graphic moves with it.  
**Why it works:** When the counter and the fill share one clock and one curve, every intermediate frame is self-consistent, which feels precise and premium. A mismatched counter breaks trust instantly.

**Sequence**
1. ring/chart appears (optionally oversized)
2. fill sweeps while the counter counts with the same progress
3. optional scale settle of the ring to its resting size during the sweep
4. both land on the same frame; small pop or glow

**Timing:** duration_s: 0.9–3.3; pacing: single continuous move; the landing frame is the hit  
**Easing:** Shared ease, typically LIB['out.expo'] or C.land so the last digits slow down; never linear for the counter alone. Ring scale settle on C.heavy.  
**Motion character:** Unified and precise; decelerating arrival gives weight to the final number.

**Build** (`LockedCounterFill`; props: value: final; max: ring full value; mark: 'wedge' | 'ring' | 'line'; ease: curve name)
- p = progress(frame, start, dur, curve(ease)); value_now = value * p.
- Wedge: SVG arc path from -90° to -90° + 360°*(value/max)*p.
- Counter text = format(value_now) with tabular-nums; for rim text use textPath on an arc above the ring.
- Ring scale = tween(frame, start, dur, 1.6, 1, C.heavy) for the pull-out variant.

**Needs:** final value, maximum (for share), icon · **Tools:** remotion; svg  
**Use for:** savings, balances, completion rates, share of total, finance apps  
**Avoid for:** values that are not proportional to a fill (e.g. unbounded counts on a ring)  
**Variations:** ring segments in category colours; final value pops in scale; colour shifts from red to green on crossing a target; bar chart instead of a ring  
**Combines with:** U-DATA-SEGMENT-BRINGS-LABEL; U-DATA-LANDING-OVERSCALE; U-DATA-TIP-RIDER-LABEL  
**Sources:** y1j7g4ae [0.0, 3.3], s6gzadxv [1.6, 3.0], b4h8j7vm [1.2, 2.1]

## U-DATA-EMPTY-TRACK-FIRST: Draw the empty containers, then fill the values
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Here is the scale (100%), now here is how much: the empty track sets the maximum before the value arrives.  
**Why it works:** Showing capacity first gives every value a reference, so the viewer reads proportion, not just size. Two passes also double the rhythm: a slow structural pass, then a fast payoff pass.

**Sequence**
1. containers draw/rise one by one (slow, structural)
2. short hold on the empty set
3. values fill in a quick cascade (faster than the containers)
4. optional label or leader line on each value

**Timing:** duration_s: 2–4; pacing: containers ~0.3–0.6 s each with ~0.3–0.4 s stagger; values ~0.25 s stagger; the value pass should feel twice as fast  
**Easing:** Containers C.land; values spring({response:0.35, damping:0.7}) for a lively overshoot inside the tube, or LIB['out.cubic'] for ring arcs. Use react(i) offsets, not an even stagger.  
**Motion character:** Calm build, energetic payoff.

**Build** (`TrackThenFill`; props: values: 0–1 shares; shape: 'tube' | 'ring'; trackStart: frame; fillStart: frame)
- Track i: height (or arc length) = tween(frame, trackStart + react(i), 12, 0, full, C.land).
- Fill i: springTo(frame, fillStart + react(i, 0.6), 0, values[i]) mapped to height/arc.
- Ring arcs via strokeDasharray on a circle with rotate(-90deg).

**Needs:** values with a known maximum · **Tools:** remotion; svg  
**Use for:** survey results, skill/score bars, completion rates, KPI rows  
**Avoid for:** single numbers without a natural maximum  
**Variations:** counters at the tube tops; highest bar changes colour; rings nested concentrically; segment pops outward on arrival  
**Combines with:** U-DATA-SEGMENT-BRINGS-LABEL; U-DATA-RING-ROW-SEQUENCE; U-DATA-TARGET-FIRST  
**Sources:** kmjrv7zw [1.6, 5.9], 493mb012 [0.3, 3.9], 11h4ery1 [1.0, 3.2]

## U-DATA-TUG-OF-WAR: Contest swings before a decisive win
*common · 3 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** A real contest with a clear winner: tension, then resolution.  
**Why it works:** Back-and-forth motion builds suspense (anticipation) and makes the final surge feel earned; the decisive flood or runaway is a satisfying release.

**Sequence**
1. bar appears split near 50/50
2. boundary pushes one way, holds, pushes back (2–3 swings)
3. pause
4. one side surges and floods the whole bar (or shoots out of frame)
5. winner colour/glow holds

**Timing:** duration_s: 4–8; pacing: ~0.4 s per push with ~0.8 s holds (measured holds); surge ~0.6–1 s  
**Easing:** Each push: spring({response:0.3, damping:0.6}) for a visible overshoot; final surge: anticipate() small counter-move, then C.heavy or LIB['out.expo'].  
**Motion character:** Springy and physical, rising tension, then a heavy decisive move.

**Build** (`TugOfWarBar`; props: swings: boundary positions 0–1 before the final; winner: 'a' | 'b'; holdFrames: frames between pushes)
- Boundary x = piecewise springTo between swing values, each starting after holdFrames.
- Final: anticipate(frame, t, x_last, winner ? 1 : 0, {amount: 0.04}).
- Two rects sharing the boundary; on the final, the losing colour cross-fades out (colour linear, not sprung).
- Optional spark at the boundary on each push.

**Needs:** two sides, a final winner; swing values (invented swings must be labelled as illustrative) · **Tools:** remotion; svg  
**Use for:** A vs B comparisons, polls, product battles, 'which wins' hooks  
**Avoid for:** close or ambiguous results  
**Variations:** percent counters at each end; ends in a stalemate split; three bars; loser crumbles; runaway winner leaves frame and the camera follows  
**Combines with:** U-DATA-VERDICT-TINT; U-DATA-LINE-RACE; U-DATA-RATE-CONTRAST-BARS  
**Sources:** 3a5kvwca [1.0, 5.3], j6obhgz5 [0.9, 5.4], q98f49w6 [0.0, 8.5]

## U-DATA-CAMERA-TOUR-STOPS: Camera tours the data, stopping on each item
*common · 3 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** A countdown or a walk-through: each item gets its own close-up moment in order.  
**Why it works:** A wide shot shows the structure; the tour then gives each value a full-frame moment, like a presenter pointing. Accelerating hops build urgency (time running out).

**Sequence**
1. establishing wide shot of the whole data set
2. camera moves to item 1, holds
3. moves to item 2, holds …
4. optional acceleration across stops
5. final stop holds, or pull back to all

**Timing:** duration_s: 4–8; pacing: ~1.3 s per stop (measured) for rankings; 0.2–0.3 s per hop for accelerating countdowns  
**Easing:** Each camera move C.heavy (slow push-off, decisive arrival); for accelerating hops, shorten segment durations with ramp(…, LIB['ramp.speedUp']). Depth blur on non-focused items.  
**Motion character:** Guided, presenter-like; weighty moves with clean holds.

**Build** (`DataTour`; props: stops: {x, y, scale, hold}[]; moveFrames: frames per move (array for acceleration))
- Build Camera keyframes: for each stop a move (C.heavy) followed by a hold.
- Acceleration: moveFrames_i = round(base * (1 - i/(n+2))).
- Blur items by distance from the current focus: filter blur(min(8, d/200)px).
- Highlight marker position tweens with the camera, leading by 2 frames.

**Needs:** item positions in a large layout, ranking order · **Tools:** remotion; svg  
**Use for:** rankings, countdowns, comparisons across people/items, deadlines  
**Avoid for:** short clips (<3 s); sets with more than ~6 stops unless accelerating  
**Variations:** hops leave trailing marks; tempo matched to a beat; marker skips ahead in bursts; final pull-back shows everything  
**Combines with:** U-DATA-RANK-PEDESTALS; U-DATA-VERDICT-TINT; U-DATA-FOLLOW-CAM-HEAD; U-DATA-MILESTONE-TRACK  
**Sources:** f10hha7o [0.8, 8.5], mkbadzcm [0.1, 4.2], pinz1aww [0.0, 2.9]

## U-DATA-UNIT-GRID-FILL: Units in a grid light up one by one
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Count and proportion as individual units (people, days, items): this many out of all of them.  
**Why it works:** Isotype-style units make numbers human and countable; flagging them one by one gives the statistic a pace, and the random order keeps it organic.

**Sequence**
1. neutral grid or crowd present (or filling in fast)
2. units flip to the flag colour one by one (random or ordered)
3. optional pre-flash before locking
4. final proportion holds

**Timing:** duration_s: 1.5–2.5; pacing: ~0.1 s flash, 0.15–0.25 s between units; grid build ~0.6 s total  
**Easing:** Flip: colour step with a 2-frame flash (linear); grid entry C.land with a tight stagger by column.  
**Motion character:** Granular, accumulating, slightly unsettling for negative stats.

**Build** (`UnitGrid`; props: total: number; flagged: number; order: 'random' | 'reading'; seed: number)
- Positions on a grid (or jittered crowd with rand(seed+i)).
- Choose flagged indices: random permutation from rand(seed).
- Flip frame f_k = start + k*gap; colour = frame < f_k ? base : frame < f_k+3 ? flash : flag.
- Optional counter = number of units with frame ≥ f_k.

**Needs:** unit icon, total and flagged counts · **Tools:** remotion; svg; r3f?  
**Use for:** '1 in 5 people', days used/left, library volume, attendance  
**Avoid for:** large exact numbers (>200 units become texture)  
**Variations:** flags in brand colour; flagged figures step forward; count ticks up as they flip; checkmarks instead of fills; grid scrolls slowly after filling  
**Combines with:** U-DATA-DOT-MATRIX-SWEEP; U-DATA-VERDICT-TINT; U-DATA-CAMERA-TOUR-STOPS  
**Sources:** 6nqi1mjh [2.0, 3.7], h3fqrj8y [2.0, 4.4], 1yja2yhz [5.9, 6.5]

## U-DATA-COUNT-THEN-LEAP: Believable count, then a leap to the real figure
*common · 3 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Explosive, unexpected growth: the result beat the normal pace.  
**Why it works:** The slow count sets an expectation; breaking it with a sudden jump creates surprise, which is memorable. The hold before the jump is anticipation.

**Sequence**
1. number counts at a realistic pace
2. optional hold on a round value (~0.5 s)
3. single-frame or very fast leap to the final figure
4. pop (scale overshoot) and/or echo smear, settle

**Timing:** duration_s: 1.5–2.8; pacing: count ~1.9–2 s, hold ~0.5 s, jump ~0.25 s  
**Easing:** Count LIB['out.quad'] (slowing as it approaches the round number); jump instant with spring({response:0.25, damping:0.55}) scale overshoot; echo copies fade linearly over 4–6 frames.  
**Motion character:** Measured, then explosive.

**Build** (`CountThenLeap`; props: mid: number reached by counting; final: number after the leap; holdFrames: pause; echo: boolean)
- value = frame < t1 ? mix(start, mid, progress(frame, s, t1-s, LIB['out.quad'])) : frame < t2 ? mid : final.
- Scale = frame ≥ t2 ? springTo(frame, t2, 1.35, 1, {response:0.25, damping:0.55}) : 1.
- Echo: 3 copies of the final number offset by the jump direction, opacity 0.5→0 over 5 frames.

**Needs:** a realistic midpoint and a final value · **Tools:** remotion  
**Use for:** creator growth, viral results, before/after a product  
**Avoid for:** sober reporting where the jump would read as fake  
**Variations:** screen shake on the jump; colour flash on the digits; confetti or glow at the pop; push-in toward the number; highlight ring around it  
**Combines with:** U-DATA-LANDING-OVERSCALE; U-DATA-PERSPECTIVE-CARD; U-DATA-MAGNITUDE-STEPS  
**Sources:** tqo8qqsd [0.0, 2.2], h5n9vpxz [0.0, 2.8], 0ns81ea6 [1.0, 1.8]

## U-DATA-COUNTER-WITH-SPATIAL-MOVE: Hero counter counts while its framing moves
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** A headline number with energy and scale; the move gives it a stage.  
**Why it works:** A counter alone is static in layout; pairing it with a spatial move (rise, framing, container opening, oversize bleed) gives the eye motion at two scales and makes the number feel monumental.

**Sequence**
1. number enters (rises / container opens / already oversized)
2. counts during the move
3. framing elements arrive or the container settles
4. landing accent (gloss sweep, overshoot)

**Timing:** duration_s: 1–3; pacing: count and move share one duration; accent on landing  
**Easing:** Rise C.land; container open C.whip; count LIB['out.expo']; framing stacks C.land with react(i).  
**Motion character:** Bold, monumental; the count and the move land together.

**Build** (`HeroCounterMove`; props: value: number; move: 'rise' | 'frame' | 'open' | 'bleed'; dur: frames)
- Count and move share progress p = progress(frame, s, dur, …).
- 'rise': y = mix(below, rest, C.land(p)).
- 'frame': stacks enter after p>0.6 from top/bottom with react(i).
- 'open': container width/height from a corner with C.whip; gloss: a skewed gradient translateX over 9 frames at landing.

**Needs:** the number; framing assets (cards, object) · **Tools:** remotion  
**Use for:** social hooks, launch stats, user counts, prices  
**Avoid for:** multiple numbers at once  
**Variations:** stacks fan open on landing; number overshoots and settles; camera pulls back to reveal the full number; cursor double-clicks to expand the card  
**Combines with:** U-DATA-COUNT-THEN-LEAP; U-DATA-LANDING-OVERSCALE; U-DATA-DEPTH-FIELD-OBJECTS  
**Sources:** bb7og5f3 [0.1, 2.9], yk3g3nhx [0.4, 1.6], 1yiz6fd7 [0.6, 2.5]

## U-DATA-TYPED-FIGURES: Figures and labels typed on character by character
*common · 3 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** The number is being written or calculated now; deliberate, explanatory.  
**Why it works:** Typing paces reading exactly to the reveal and implies authorship or computation; refitting a growing equation keeps it legible without cuts.

**Sequence**
1. cursor appears
2. characters type on (per term for equations)
3. hold between terms
4. line rescales/recentres as it grows
5. result lands (optionally counted instead of typed)

**Timing:** duration_s: 1–6; pacing: ~0.08–0.1 s per character; ~1.2 s holds between terms (measured)  
**Easing:** Characters appear instantly (step); refit scale/translate on C.land over ~8 frames after each term.  
**Motion character:** Deliberate, mechanical, steady.

**Build** (`TypedFigures`; props: terms: string[]; charFrames: frames per character; holdFrames: between terms; cursor: 'block' | 'bar' | null)
- Use TextFx TypeOn per term with computed start frames.
- Measure the line width (fixed font metrics or precomputed) and set scale = min(1, safeWidth/width) tweened with C.land after each term.
- Block cursor: rect positioned after the last visible character.

**Needs:** the figures/terms as strings · **Tools:** remotion  
**Use for:** calculations, pricing breakdowns, editorial/print-themed explainers  
**Avoid for:** fast hooks; large numbers that should feel explosive (use a count)  
**Variations:** digits roll instead of type; result counts up instead of typing; highlight box on the result; cursor blinks on the final digit  
**Combines with:** U-DATA-COUNT-THEN-LEAP; U-DATA-SEGMENT-BRINGS-LABEL  
**Sources:** qy74tpx6 [0.3, 5.9], 6gdg9qkw [3.5, 5.1], 0a0meqps [0.5, 6.6]

## U-DATA-BASELINE-LIFT: Line rises from a flat baseline to its values
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The data was 'nothing' and becomes something: shape emerges from zero rather than being written left to right.  
**Why it works:** A flat line is a clear neutral state; lifting vertices shows magnitude as motion along the value axis, which reads more physically than a left-to-right draw. Holding flat also lets copy land before the data does.

**Sequence**
1. line exists flat on the baseline (optionally drawn as a flat stroke first)
2. hold while the caption reads
3. vertices rise to their values: staggered left to right, or all together
4. optional second series lifts the same way
5. settle; optional area fill afterwards

**Timing:** duration_s: 0.5 per vertex with ~0.4 stagger, or ~1.2 all at once; pacing: hold flat until the caption has landed, then lift on a beat  
**Easing:** Per-vertex spring({response: 0.4, damping: 0.8}) for a felt landing, or C.land for each vertex. All-at-once morph: LIB['out.expo'] so most travel happens early.  
**Motion character:** Springy but tidy: a small overshoot per vertex, the line segments stretch between moving points.

**Build** (`BaselineLiftLine`; props: values: number[]; stagger: frames between vertices (0 = together); spring: {response, damping})
- y_i(frame) = mix(baselineY, valueY_i, springTo(frame, start + i*stagger, 0, 1, {response:0.4, damping:0.8}))
- Rebuild the path d from current vertex positions each frame (frame-pure).
- Dots sit on vertices; optional area polygon shares the same y_i.

**Needs:** categorical or time series values, baseline value · **Tools:** remotion; svg  
**Use for:** trend reveals that need a beat of setup, comparing two series on the same categories  
**Avoid for:** time series with many points (stagger gets long); stories about direction over time where a left-to-right draw reads better  
**Variations:** points drop from above instead of rising; lift then fill the area under the line; translucent category columns behind the line so it also reads as a bar grid  
**Combines with:** U-DATA-LINE-THEN-LAYERS; U-DATA-FOLLOW-CAM-HEAD; U-DATA-BAR-CASCADE-GROW  
**Sources:** p7msyzjt [2.2, 6.5], 1alqpt38 [0.1, 4.3]

## U-DATA-FOLLOW-CAM-HEAD: Camera rides the newest data point
*occasional · 2 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** Live, unfolding data: you are inside the chart, experiencing the trend as it happens, like watching a ticker.  
**Why it works:** Keeping the newest point at a fixed screen position converts data change into camera motion, which feels immersive and urgent. Zoom hides the full shape until a final pull-back, creating a reveal.

**Sequence**
1. start zoomed on the first point
2. each new point appears/rises; the camera eases to re-centre on it
3. crosshair guides and value badge travel with the head
4. at the end pull back to show the whole line, or hold on the last value with the caption

**Timing:** duration_s: 3.5–5; pacing: ~0.2 s per point rise, 0.5–0.8 s per camera move; let the camera lag the point by 2–4 frames  
**Easing:** Point rise: C.land (measured ~0.2 s). Camera: C.heavy or spring({response:0.5, damping:1}) toward the target so it lags and settles without overshoot.  
**Motion character:** Point snaps, camera follows with weight; gives a handheld tracking feel without shake.

**Build** (`FollowCamChart`; props: points: [x,y][]; zoom: camera scale while following; lagFrames: camera delay)
- Compute the head position h(frame) from the draw/lift progress.
- camera target = h(frame - lagFrames); camera pos = springTo toward target per segment, or smooth with a C.heavy tween between consecutive points.
- Render chart in a group with transform translate(-cam)*scale(zoom) around the frame centre.
- Crosshair lines are drawn in chart space through h; badge in screen space at the projected head.
- Final pull-back: tween zoom → 1 and cam → chart centre with C.heavy.

**Needs:** series values, chart larger than the frame · **Tools:** remotion; svg  
**Use for:** price/stock style stories, growth journeys, anything framed as 'live'  
**Avoid for:** precise reading of values against the axis (axis leaves frame); static comparisons  
**Variations:** multiple badges racing; zoom out at the end to reveal the whole curve; points drop instead of rise  
**Combines with:** U-DATA-TIP-RIDER-LABEL; U-DATA-BASELINE-LIFT; U-DATA-LINE-RACE; U-DATA-CAMERA-TOUR-STOPS  
**Sources:** 3e60qbhw [0.2, 4.9], 5nggcxsx [0.2, 3.8]

## U-DATA-CUT-REFRAME-DETAIL: Hard-cut reframes between chart detail and whole
*occasional · 2 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** This part matters: the cut is an editorial pointer at the key segment or figure.  
**Why it works:** A hard cut is faster and more confident than a zoom; it borrows film grammar (insert shot) so the viewer instantly knows the detail is the point. Starting tight and cutting wide is a reveal in reverse.

**Sequence**
1. full card, line draws
2. hard cut to a tight reframe of the key segment (or start tight)
3. hold ~1 s, optional callout
4. hard cut back to the full card (or the full card eases from tilt to flat)
5. card exits; caption takes its place

**Timing:** duration_s: 2.5–3.5 for the whole beat; pacing: instant cuts; ~1 s hold on the detail; cut on a beat  
**Easing:** Cuts have no easing. Inside each shot keep a slow push (C.drift) so the frame never feels frozen; the tilt-to-flat settle uses C.heavy.  
**Motion character:** Editorial and punchy; motion inside shots is minimal so the cut does the work.

**Build** (`CutReframe`; props: focus: {x,y,scale} of the detail framing; cuts: frames where the framing switches)
- Render the chart once inside a group; camera state = framing for the current cut interval (step function of frame).
- Inside each interval add a tiny tween of scale +2% with C.drift.
- Optional: wrap the wide state in a 3D rotateY/rotateX that tweens to 0 with C.heavy.

**Needs:** the chart composition rendered at two scales (same component, two camera states) · **Tools:** remotion; svg  
**Use for:** trend reveals with one key moment, metric cards, social stat hooks  
**Avoid for:** slow explainers where continuity matters more than punch  
**Variations:** punch-in on the beat; punch-in adds a callout label; two successive punch-ins at increasing scale  
**Combines with:** U-DATA-TIP-RIDER-LABEL; U-DATA-PERSPECTIVE-CARD; U-DATA-TREND-PHASE-COLOUR  
**Sources:** 7tljvy1u [2.4, 3.43], i5b3db5k [0.1, 3.1]

## U-DATA-PERSPECTIVE-CARD: Chart card in 3D perspective while the data moves
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** A real product screen or report, shown with production value; the angle says 'this is a thing', the snap to flat says 'now read it'.  
**Why it works:** Perspective adds depth and premium feel to flat UI; resolving the tilt right before the data moves hands the viewer a readable chart at the right moment.

**Sequence**
1. card appears at an angle (axes draw while tilted)
2. either: stay tilted while all counters roll up together; or: rotate to face-on quickly
3. data line climbs with its counter
4. hold

**Timing:** duration_s: 2–5; pacing: tilt hold ~2 s, flatten <0.3 s, counters ~2 s  
**Easing:** Flatten on C.whip (hang, snap, hang). Counter roll-up on LIB['out.expo'] so the last digits settle slowly.  
**Motion character:** Weighty card, quick decisive snap; counters smooth.

**Build** (`PerspectiveChartCard`; props: tilt: {x,y} degrees; flattenAt: frame or null to stay tilted; children: chart/dashboard)
- Wrap the card in a div with perspective; rotation = flattenAt ? tween(frame, flattenAt, 8, tilt, 0, C.whip) : tilt.
- Counters: value = mix(0, target, progress(frame, s, 60, LIB['out.expo'])) with tabular-nums.
- Add shadow() from Environment under the card.

**Needs:** the dashboard/chart as a component; metric values · **Tools:** remotion; svg  
**Use for:** SaaS dashboards, analytics results, creator stats  
**Avoid for:** dense charts that must be read closely while tilted  
**Variations:** card tilts back as the line peaks; counters land in sequence with highlight pulses; flatten on a beat  
**Combines with:** U-DATA-CUT-REFRAME-DETAIL; U-DATA-COUNTER-LOCKED-FILL; U-DATA-MAGNITUDE-STEPS  
**Sources:** jd9r3ch0 [0.0, 2.0], g8tobl77 [0.1, 5.3]

## U-DATA-TARGET-FIRST: Mark the target, then let the data reach it
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** A goal or threshold exists, and here is the moment it is reached.  
**Why it works:** Showing the target first creates anticipation; the viewer watches the data approach and feels the arrival. Captions synced to each touch give the chart a script.

**Sequence**
1. target guides or tick drawn on the empty chart
2. line or fill travels toward the first target
3. on touch: value pill pops, caption swaps
4. continue to the next target
5. final touch holds, or the line continues off-frame ('and counting')

**Timing:** duration_s: 0.6–0.8 per segment; 1.3 s fill; pacing: each touch is a caption beat  
**Easing:** Segment draw on C.land so it decelerates into the guide; pill pop spring({response:0.3, damping:0.7}) on scale.  
**Motion character:** Purposeful approach, satisfying contact; small overshoot on the pill only.

**Build** (`TargetFirstChart`; props: targets: {value, caption}[]; points: series reaching each target)
- Draw guides with dashoffset over 10 frames first.
- Schedule segment i draw from touch i-1 to touch i with C.land.
- At touch frames, pop the pill (springTo scale 0→1) and swap the caption via TextFx Cut.
- Optional: extend the last segment past the frame edge.

**Needs:** series, target values, caption per target · **Tools:** remotion; svg  
**Use for:** user milestones, goals reached, thresholds crossed, onboarding progress  
**Avoid for:** data with no meaningful target  
**Variations:** several ticks with the fill stepping tick to tick; guides in brand colours; line continues off-frame to imply 'and counting'  
**Combines with:** U-DATA-MILESTONE-TRACK; U-DATA-TIP-RIDER-LABEL; U-DATA-VERDICT-TINT  
**Sources:** d8sh3e2m [0.6, 3.6], co5qr3q9 [0.8, 4.9]

## U-DATA-LINE-THEN-LAYERS: Line makes its point first, supporting layers arrive after
*occasional · 2 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Shape first, detail second: the trend is the message, the context and emphasis follow.  
**Why it works:** Withholding the grid and the fill gives the line a clean stage; adding layers afterwards reads as emphasis (the area flood says 'this much') or as confirmation (the grid says 'this is real data').

**Sequence**
1. line draws on an empty ground
2. hold briefly
3. supporting layer arrives: area fill floods up/in, or grid and labels rack into focus
4. hold the finished chart

**Timing:** duration_s: 0.7–0.9 for the layer; pacing: layer arrives right after the line settles, before attention drifts  
**Easing:** Area flood: opacity on LIB['inOut.sine'] (or a clip wipe on C.reveal). Grid focus: blur 12→0 px and opacity 0→1 on C.land.  
**Motion character:** Calm; a second, softer wave after the main draw.

**Build** (`LineThenLayers`; props: layers: ('area' | 'grid' | 'labels')[]; layerStart: frame after the line ends)
- Draw the line as usual.
- Area: polygon from the same points closed to the baseline; fillOpacity = progress(frame, layerStart, 21, LIB['inOut.sine']) or a clipPath rect wiping left to right.
- Grid/labels: CSS filter blur(mix(12,0,p)px), opacity p with C.land.

**Needs:** series; optional grid and labels · **Tools:** remotion; svg  
**Use for:** clean editorial charts, finance and growth stories  
**Avoid for:** charts where precise reading is needed from the first frame  
**Variations:** fill wipes left to right; gradient fill; annotations focus in one by one  
**Combines with:** U-DATA-TIP-RIDER-LABEL; U-DATA-BASELINE-LIFT; U-DATA-TREND-PHASE-COLOUR  
**Sources:** vutbovas [3.3, 4.0], i3xoej6f [3.6, 4.5]

## U-DATA-TWO-BEAT-SHARE: A share revealed in two beats with a pause between
*occasional · 2 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** A split of a whole, told as two separate statements: 'this part… and the rest'.  
**Why it works:** The pause turns a static proportion into a sentence with a comma; each share gets its own moment, so the small share is not lost next to the big one.

**Sequence**
1. start state: a single line (pie) or an empty bar
2. first share opens/fills
3. hold ~0.3–0.6 s
4. second share sweeps to complete the whole

**Timing:** duration_s: 1.5–3; pacing: first share 0.5–1.5 s, pause, second share 0.8–0.9 s  
**Easing:** Both beats on LIB['out.cubic'] or C.land (decelerating into rest); the pause is a true hold.  
**Motion character:** Deliberate, conversational.

**Build** (`TwoBeatShare`; props: share: first share 0–1; form: 'pie' | 'bar'; pauseFrames: hold between beats)
- Beat 1: arc/width 0→share with C.land.
- Hold pauseFrames.
- Beat 2: second arc from share→1 with C.land, in the contrast colour.

**Needs:** two shares summing to 100% · **Tools:** remotion; svg  
**Use for:** majority/minority facts, survey splits, time or budget splits  
**Avoid for:** more than two categories (use U-DATA-SEGMENT-BRINGS-LABEL)  
**Variations:** percentage counters ride the fill edge; vertical bar; counter in the big slice; wedge pops outward afterward  
**Combines with:** U-DATA-COUNTER-LOCKED-FILL; U-DATA-VERDICT-TINT  
**Sources:** n9nm8lg0 [1.0, 4.5], a7ewfe1p [0.0, 3.1]

## U-DATA-DOT-MATRIX-SWEEP: Dot-matrix half ring filled by an angular sweep
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Proportions as countable units: precise, editorial, a little technical.  
**Why it works:** Discrete dots switching on make the fill feel granular and measured (like a print infographic or LED panel); the sweep is a familiar gauge motion, so it reads instantly.

**Sequence**
1. empty dot grid (or nothing)
2. an invisible angular sweep passes; dots behind it switch on in their segment colour
3. each completed segment draws a leader to its label
4. hold

**Timing:** duration_s: 2.8–3.5 total, ~1 s per segment; pacing: near-linear sweep; leaders between segments  
**Easing:** Sweep angle near-linear (LIB['inOut.sine'] overall); each dot switches with a 2–3 frame scale pop.  
**Motion character:** Mechanical and granular, like an instrument.

**Build** (`DotMatrixGauge`; props: segments: {share, color, label}[]; rows: concentric rows; dotsPerRow: number)
- Precompute dot positions on concentric semicircles with their angle θ.
- Sweep angle a(frame) = π * progress(frame, start, dur, LIB['inOut.sine']).
- Dot is on when θ ≤ a; colour = segment owning θ; scale = clamp01((a-θ)/δ) for a short pop.
- When a passes a segment end, start its leader draw (C.reveal) and label MaskRise.

**Needs:** segment shares; dot grid density · **Tools:** remotion; svg  
**Use for:** editorial infographics, survey shares, election/seat style results  
**Avoid for:** tiny screens (dots blur together); emotional hooks  
**Variations:** dots pop with scale; full circle; dots fall in from above; numbers count beside labels  
**Combines with:** U-DATA-SEGMENT-BRINGS-LABEL; U-DATA-UNIT-GRID-FILL  
**Sources:** xbbufi5q [1.9, 5.4], m1l9syd4 [2.0, 4.8]

## U-DATA-RING-ROW-SEQUENCE: A row of identical rings read as a sequence
*occasional · 2 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Comparison across small multiples: stages of completion, or how time is split.  
**Why it works:** Identical containers make differences in the fill the only variable; filling left to right in order turns a set of stats into a progression.

**Sequence**
1. empty rings present
2. arc 1 fills
3. arc 2 fills (stagger)
4. …
5. final ring completes (optional pulse/check)

**Timing:** duration_s: ~0.6–0.8 per ring, 0.35 s stagger; pacing: steady; final ring gets the accent  
**Easing:** LIB['out.cubic'] per arc; clock hands linear.  
**Motion character:** Even, orderly.

**Build** (`RingRow`; props: items: {value | range, label}[]; dial: 'ring' | 'clock')
- Each ring: arc via dashoffset, start = base + react(i), C.land/out.cubic.
- Clock variant: arc from range.start to range.end angle; hand angle = linear progress over the same range.

**Needs:** values per ring (or time ranges per dial) · **Tools:** remotion; svg  
**Use for:** process stages, time allocation, multi-stat rows  
**Avoid for:** single numbers  
**Variations:** final ring pulses or checks at 100%; single dial with three coloured arcs; arcs fill as wedges  
**Combines with:** U-DATA-EMPTY-TRACK-FIRST; U-DATA-SEGMENT-BRINGS-LABEL  
**Sources:** 6zvnyuem [2.4, 4.0], ptviu6mv [2.6, 9.7]

## U-DATA-HELD-BACK-READING: Gauge reading held back until context is set
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** First the context, then the verdict: the number is the punchline.  
**Why it works:** Withholding the number makes the viewer process the setup and wait for the payoff; dimming the context into a backdrop reuses it as stage set for the reading.

**Sequence**
1. context builds (media pile or text)
2. context dims/blurs to a backdrop
3. gauge sweeps or the number appears
4. hold on the reading

**Timing:** duration_s: 2–7 including setup; pacing: number arrives only after the setup has been read  
**Easing:** Dim on LIB['inOut.sine']; gauge sweep C.land.  
**Motion character:** Patient, then pointed.

**Build** (`HeldBackGauge`; props: revealAt: frame after the setup; context: ReactNode)
- Context opacity/brightness tween down from revealAt - 15.
- Gauge arc sweeps from revealAt with C.land; percentage counts with the same progress.

**Needs:** context media or text, percentage · **Tools:** remotion; svg  
**Use for:** survey results, 'X% of people…' hooks  
**Avoid for:** fast cuts where the number should lead  
**Variations:** needle instead of fill; counter rolls with the arc; pile blurs instead of darkens; ring pulses when the number lands  
**Combines with:** U-DATA-COUNTER-LOCKED-FILL; U-DATA-RING-SPLITS-FOR-CLAIM  
**Sources:** ai6iw9r2 [1.3, 7.2], 275jdgw4 [0.0, 7.8]

## U-DATA-RATE-CONTRAST-BARS: Bars move at different speeds; the speed is the message
*occasional · 2 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Speed or efficiency difference: fast vs slow, or everyone catching up.  
**Why it works:** Time is the encoded variable, so the viewer feels the difference rather than reading it; a crawling bar is mildly frustrating, which sells the fast one.

**Sequence**
1. bars start together
2. one completes fast (or advances steadily); others crawl/stall
3. pause
4. optional: laggards surge and the group changes colour together

**Timing:** duration_s: 2–5; pacing: fast bar ~0.5 s; slow bar stepped over the rest of the clip  
**Easing:** Fast bar LIB['inOut.cubic']; slow bar stepped linear (small discrete jumps); surge LIB['out.cubic'].  
**Motion character:** Deliberately uneven.

**Build** (`RateContrastBars`; props: bars: {label, durFrames, stepped?}[])
- Width_i = progress(frame, start, durFrames_i, ease_i).
- Stepped: floor(p*steps)/steps with tiny tweens between steps.
- Surge: on a set frame, tween stalled bars to the leader's value.

**Needs:** two processes and their relative speed · **Tools:** remotion; svg  
**Use for:** workflow speed claims, tool comparisons, catch-up stories  
**Avoid for:** quantity comparisons (use U-DATA-BAR-CASCADE-GROW)  
**Variations:** percentage counters beside bars; slow bar gives up and resets; laggards surge at different times; bars end at 100% with a check  
**Combines with:** U-DATA-TUG-OF-WAR; U-DATA-VERDICT-TINT  
**Sources:** fr848vjt [1.4, 5.83], 2q38453m [0.4, 4.9]

## U-DATA-LIT-BAR-OBJECTS: Bars staged as lit objects on a horizon
*occasional · 2 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Data with presence and scale: the bars are objects in a world, not ink on a page.  
**Why it works:** Lighting and a ground plane give bars mass and depth; a moving horizon (spinning globe) adds life to an otherwise static result and implies global reach.

**Sequence**
1. horizon present (globe spinning or dark floor)
2. bars rise from the surface
3. labels appear on top faces
4. continuous slow horizon motion keeps the shot alive

**Timing:** duration_s: 3+ (loopable); pacing: rise ~1 s, then continuous linear spin  
**Easing:** Rise C.land; spin linear; glow static or slow C.drift breathing.  
**Motion character:** Monumental, calm, slow.

**Build** (`HorizonBars`; props: values: number[]; horizon: 'globe' | 'floor'; spinSpeed: deg/s)
- R3F: Studio scene, sphere with a dot-map texture; group rotation.y = spinSpeed * frame/fps (frame-pure).
- Boxes parented to a non-rotating group at the crown; height scale = tween(frame, s + react(i), 30, 0, v_i, C.land), pivot at the base.
- 2.5D floor variant: SVG rects with a vertical gradient (bright at base), a blurred ellipse for bloom on the floor, ContactShadow-like soft shadow.

**Needs:** 3–5 values, labels; globe texture if using the planet horizon · **Tools:** remotion; r3f; svg  
**Use for:** global stats, premium reports, tech/finance brand moments  
**Avoid for:** exact value reading; many categories  
**Variations:** bars stand at real map locations; reflections on a glossy floor; glow tracks the tallest bar; bars grow on the beat  
**Combines with:** U-DATA-BAR-CASCADE-GROW; U-DATA-DEPTH-FIELD-OBJECTS; U-DATA-CAMERA-TOUR-STOPS  
**Sources:** e1av60ao [0.0, 3.08], tgbafz03 [0.0, 4.2]

## U-DATA-RANK-PEDESTALS: Pedestals rise to form a ranking
*occasional · 2 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Ranking: who is first, who is second, as a physical podium or staircase.  
**Why it works:** A podium is a universal symbol for ranking; height plus order gives two cues at once. Winner-first front-loads the answer; reverse order builds suspense.

**Sequence**
1. empty floor
2. pedestals rise from below frame in rank order (winner first, or ascending)
3. items land on top
4. hold

**Timing:** duration_s: 1–1.5; pacing: ~0.3–0.6 s per rise, 0.2–0.4 s apart  
**Easing:** C.land with slight motion blur on fast frames; items on top spring({response:0.35, damping:0.75}).  
**Motion character:** Quick, proud, upward.

**Build** (`RankPedestals`; props: items: {label, icon, rank}[]; order: 'winner-first' | 'ascending' | 'reverse')
- Rise order from the order prop; y = tween(frame, s + react(k), 12, frameBottom, restY, C.land).
- Item on top follows with a 3-frame drag() and spring on scale.

**Needs:** ranked items, logos/badges · **Tools:** remotion; svg  
**Use for:** top-3 lists, awards, leaderboards  
**Avoid for:** close values where height differences mislead  
**Variations:** reverse order for suspense (3rd, 2nd, 1st); confetti on the winner; pedestals as bars with counters; final pedestal glows  
**Combines with:** U-DATA-CAMERA-TOUR-STOPS; U-DATA-BAR-CASCADE-GROW  
**Sources:** psryalzn [0.3, 1.3], 6vpzh1jw [0.4, 1.5]

## U-DATA-VERDICT-TINT: Colour delivers the verdict after a neutral beat
*occasional · 2 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Judgement: this one is bad, that one is good; or: this is the danger number.  
**Why it works:** Holding neutral first lets the viewer compare without bias; the simultaneous colour change is a clear, instant verdict. Changing only the numeral keeps the rest of the design calm.

**Sequence**
1. neutral presentation
2. beat (0.5–1 s)
3. colour flips at once on the outline/numeral
4. optional icon stamp (check/cross)

**Timing:** duration_s: 0.1 colour flip after a 0.5–1 s neutral hold; pacing: flip on a beat  
**Easing:** Colour change within 1–3 frames (linear); never spring colour. Optional scale pulse spring({response:0.25, damping:0.6}).  
**Motion character:** Crisp, decisive.

**Build** (`VerdictTint`; props: at: frame; targets: {id, color}[]; stamp: boolean)
- Colour = frame < at ? neutral : verdict colour (cross-fade over 2 frames).
- Optional stamp icon with springTo scale 1.4→1.
- Loser can desaturate via filter saturate(0.2).

**Needs:** two options or a target value; theme meaning colours · **Tools:** remotion; svg  
**Use for:** do/don't comparisons, deadlines, thresholds  
**Avoid for:** audiences or brands where red/green reads ambiguously (add icons)  
**Variations:** check and cross icons stamp on; losing card desaturates; the marker itself shifts hue; numeral shakes  
**Combines with:** U-DATA-TUG-OF-WAR; U-DATA-CAMERA-TOUR-STOPS; U-DATA-CARDS-THEN-METRICS; U-DATA-TREND-PHASE-COLOUR  
**Sources:** mkbadzcm [4.1, 4.4], v3zayup2 [3.7, 7.3]

## U-DATA-CARDS-THEN-METRICS: Content cards enter, then their metrics light up
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** These pieces of content performed; look at their numbers.  
**Why it works:** Separating the entrance (what) from the highlight (how well) gives two clear beats; the outline draws the eye to the metric without moving the layout.

**Sequence**
1. cards fly up into place one after another with motion blur
2. lock into the row
3. beat
4. row pushes in slightly; metric pills get outlines (staggered)

**Timing:** duration_s: ~2; pacing: entries ~0.4 s strong ease-out; push ~0.4 s  
**Easing:** Entries LIB['out.expo'] with directional blur on fast frames; push C.heavy; outline draw C.reveal.  
**Motion character:** Snappy entrance, calm emphasis.

**Build** (`CardsThenMetrics`; props: cards: {thumb, metric}[]; highlightAt: frame)
- Card y = tween(frame, s + react(i), 12, below, rest, LIB['out.expo']); blur = |dy/dt| mapped to px.
- At highlightAt: group scale tween 1→1.05 C.heavy; pill outlines drawn with dashoffset C.reveal at react(i).

**Needs:** thumbnails and metric values · **Tools:** remotion  
**Use for:** creator results, A/B content comparisons, social proof  
**Avoid for:** non-content data  
**Variations:** counts roll up; winner card scales up; loser card dims  
**Combines with:** U-DATA-VERDICT-TINT; U-DATA-MAGNITUDE-STEPS  
**Sources:** a0hr3gih [0.5, 2.6], vkr3jodw [0.3, 2.5]

## U-DATA-DEPTH-FIELD-OBJECTS: Data-themed objects drift through depth around the subject
*occasional · 2 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** An atmosphere of the data (markets, rewards) surrounding the subject; abundance or volatility.  
**Why it works:** Layered depth with blur makes flat data feel cinematic; tying density to the counter makes growth visible as abundance.

**Sequence**
1. subject present
2. objects rise or fall through the depth layers
3. density/speed tied to the counter or the story
4. continuous drift after the main beat

**Timing:** duration_s: 1.5–7; pacing: rise ~1.5 s ease-out, then linear drift; density ramps over ~3 s  
**Easing:** Entry LIB['out.cubic']; then linear drift with wiggle() for organic sway.  
**Motion character:** Floaty, ambient, layered parallax.

**Build** (`DepthFieldObjects`; props: count: number; layers: 3; direction: 'up' | 'down'; densityAt: (frame) => 0–1)
- For object i: depth layer z = i % layers; speed and size scale with z; blur stronger for the nearest layer.
- y = y0 + dir * speed_z * frame (wrap with modulo for loops); x from rand(seed+i).
- Visible when rand(seed+i+99) < densityAt(frame).

**Needs:** object sprites or simple shapes; subject · **Tools:** remotion; svg; r3f?  
**Use for:** finance/crypto atmosphere, rewards, creator earnings  
**Avoid for:** precise data reading  
**Variations:** red candles falling for loss; candles snap into a real chart at the end; coins, hearts or followers instead; bursts on each digit milestone  
**Combines with:** U-DATA-COUNTER-WITH-SPATIAL-MOVE; U-DATA-LIT-BAR-OBJECTS  
**Sources:** me2tb0a2 [0.7, 6.9], lvfcary0 [0.4, 7.6]

## U-DATA-LANDING-OVERSCALE: Final number overshoots its slot on landing
*occasional · 2 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** The number is too big to contain: emphasis at the moment of arrival.  
**Why it works:** Breaking the layout grid for a fraction of a second is a strong emphasis cue; switching to compact notation reinforces 'big' and improves legibility.

**Sequence**
1. number counts up in place
2. lands; scales to ~1.3–1.6× over neighbours (optionally reformatting to K/M)
3. settles back into the slot

**Timing:** duration_s: 1.2–1.5 count + 0.25–0.4 pop; pacing: the pop is the beat  
**Easing:** spring({response:0.3, damping:0.6}) on scale; anchor transform-origin at the slot's text origin.  
**Motion character:** Elastic, playful, confident.

**Build** (`OverscaleLanding`; props: value: number; compact: boolean; peakScale: 1.3–1.6)
- Count with progress(…, LIB['out.cubic']).
- At land frame: scale = springTo(frame, land, peakScale, 1, {response:0.3, damping:0.6}), starting from peakScale.
- Text = frame < land ? full digits : compact form.

**Needs:** final value and its compact form · **Tools:** remotion  
**Use for:** UI stat callouts, social metrics  
**Avoid for:** dense dashboards where overlap would obscure important text  
**Variations:** colour flash; brief glow; neighbouring text dims during the pop; currency symbol bounces separately  
**Combines with:** U-DATA-COUNT-THEN-LEAP; U-DATA-COUNTER-LOCKED-FILL  
**Sources:** 998d21my [2.4, 2.9], 0g6m213m [0.0, 1.5]

## U-DATA-MAGNITUDE-STEPS: Counter climbs in discrete magnitude steps
*occasional · 2 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Growth by orders of magnitude: each step is a level-up.  
**Why it works:** Discrete jumps read as milestones and are legible at every step (no blurred digits); synchronising many counters or adding a push-in makes the escalation feel bigger.

**Sequence**
1. start value
2. step to the next magnitude on each beat (instant swap)
3. optional camera push during the steps
4. hold on the final milestone

**Timing:** duration_s: 1.5–2.5; pacing: ~0.5 s per step; steps on the beat  
**Easing:** Swaps are instant (cut); push-in C.heavy or LIB['out.cubic'].  
**Motion character:** Rhythmic, escalating.

**Build** (`MagnitudeSteps`; props: steps: string[] or number[]; stepFrames: frames per step; sync: boolean (all tiles together))
- idx = min(steps.length-1, floor((frame - s)/stepFrames)).
- Text = format(steps[idx]); scale tick = springTo(frame, s + idx*stepFrames, 1.08, 1).
- Optional push: camera scale tween over the whole sequence.

**Needs:** list of milestone values · **Tools:** remotion  
**Use for:** views/followers milestones, scale claims  
**Avoid for:** precise values  
**Variations:** smooth roll instead of steps; scale pop on the final number; staggered per tile; one hero counter enlarges at the end  
**Combines with:** U-DATA-PERSPECTIVE-CARD; U-DATA-COUNT-THEN-LEAP; U-DATA-CARDS-THEN-METRICS  
**Sources:** snslhxky [1.0, 3.0], mg7tdjxf [3.8, 5.7]

## U-DATA-RING-SPLITS-FOR-CLAIM: Completed ring cleaves open to frame the claim
*occasional · 1 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** The metric is complete, and it opens the door to the statement it supports.  
**Why it works:** Reusing the chart as the frame for the next line keeps visual continuity and turns the end of the data into a transition.

**Sequence**
1. arc completes to a full ring
2. ring splits vertically
3. halves slide apart
4. claim text revealed in the opening

**Timing:** duration_s: ~1.1; pacing: complete ~0.6 s, split ~0.5 s  
**Easing:** Complete on C.land; split on C.whip.  
**Motion character:** Mechanical, decisive.

**Build** (`RingSplit`; props: splitAt: frame; gap: px)
- Ring complete via dashoffset.
- At splitAt render two half-ring paths clipped left/right; translateX ±gap with C.whip.
- Text clipped to the gap rect so it is revealed by the opening.

**Needs:** ring value, claim text · **Tools:** remotion; svg  
**Use for:** stat-to-headline transitions  
**Avoid for:** multi-segment rings  
**Variations:** horizontal split; halves become brackets around a number  
**Combines with:** U-DATA-COUNTER-LOCKED-FILL; U-DATA-HELD-BACK-READING  
**Sources:** 1j2hx0no [3.1, 4.3]

## U-DATA-PHYSICS-SORT: Items fall and sort themselves into bins
*occasional · 1 clips · max craft 2 · complexity 3 · basis estimated*

**Communicates:** A split or distribution built from individual items, as if by nature.  
**Why it works:** Physics makes the result feel inevitable and playful; piles are an intuitive bar chart.

**Sequence**
1. items drop from above
2. hit the divider and bounce left or right
3. settle into bins
4. piles show the proportion

**Timing:** duration_s: ~2; pacing: continuous stream, quick settle  
**Easing:** Precomputed gravity + restitution (bounce damping) per item; no curves.  
**Motion character:** Playful, bouncy, physical.

**Build** (`PhysicsSort`; props: counts: number[]; seed: number)
- Precompute trajectories offline (or deterministically per item with rand(seed+i)): fall, divider bounce, bin landing.
- Render positions by frame lookup (frame-pure); stack landing positions into piles.

**Needs:** counts per bin, item icon · **Tools:** remotion; svg  
**Use for:** playful splits, preferences, A/B outcomes  
**Avoid for:** serious or precise data  
**Variations:** three bins; items are logos or faces; counters above bins tick up  
**Combines with:** U-DATA-UNIT-GRID-FILL  
**Sources:** t3cug153 [0.0, 2.0]

## U-DATA-LIQUID-LEVEL: Progress shown as a rising liquid level
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Charging, filling up, accumulating energy or resources.  
**Why it works:** A liquid surface is alive even when the level moves slowly; it reads as physical accumulation.

**Sequence**
1. container present, empty
2. feed starts (dots travel along cables)
3. fill rises with a wavy surface
4. stops at the target level (or overflows into the next scene)

**Timing:** duration_s: ~4.8 near-linear rise; pacing: long and steady under narration  
**Easing:** Level near-linear (or LIB['out.sine'] to settle); surface wave continuous.  
**Motion character:** Organic, continuous.

**Build** (`LiquidLevel`; props: level: 0–1 target; dur: frames; waveAmp: px)
- Surface y(x) = levelY + waveAmp*sin(2π(x/λ + frame/30)).
- Path from the surface down to the container bottom, clipped by the container shape.
- Feed dots along cable paths with getPointAtLength at (frame*speed + i*gap) % len.

**Needs:** container shape, target level · **Tools:** remotion; svg  
**Use for:** battery/energy, savings building up, progress toward a goal  
**Avoid for:** fast reveals  
**Variations:** stop at a percentage with a counter; container overflows into the next scene  
**Combines with:** U-DATA-COUNTER-LOCKED-FILL; U-DATA-EMPTY-TRACK-FIRST  
**Sources:** 19v9y3ml [3.4, 8.2]

## U-DATA-RULER-SETTLE: A tick ruler slides to settle on a reading
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** A measurement being taken: the value is read off an instrument.  
**Why it works:** A moving scale against a fixed pointer mimics analogue instruments; the settle gives the value authority.

**Sequence**
1. ruler visible, scrolling
2. decelerates
3. the target value aligns with the pointer/caption
4. hold

**Timing:** duration_s: ~0.8; pacing: settle on the beat of the caption  
**Easing:** C.land, or withBounce for a needle-like overshoot and settle.  
**Motion character:** Precise, mechanical.

**Build** (`RulerSettle`; props: value: number; range: [min,max]; orientation: 'v' | 'h')
- Ruler offset = tween(frame, s, 24, startOffset, offsetFor(value), C.land).
- Render only ticks within the viewport (frame-pure).

**Needs:** value and scale range · **Tools:** remotion; svg  
**Use for:** measurements, scores, temperatures, levels  
**Avoid for:** multiple values  
**Variations:** horizontal ruler; overshoot and settle  
**Combines with:** U-DATA-TARGET-FIRST  
**Sources:** esj7gohe [2.6, 3.4]

## U-DATA-CHART-BEHIND-AUDIENCE: Chart rises from behind a foreground audience
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Everyone is watching this number: public attention on the data.  
**Why it works:** A foreground silhouette layer adds depth and a point of view, turning a chart into a scene with an audience.

**Sequence**
1. crowd present
2. chart card rises from behind the crowd
3. line draws
4. hold

**Timing:** duration_s: ~2.5; pacing: rise ~0.6 s, draw ~2 s  
**Easing:** Rise C.land; draw LIB['inOut.sine']; crowd slight parallax with C.drift.  
**Motion character:** Staged, theatrical.

**Build** (`AudienceChart`; props: chart: ReactNode)
- Crowd layer in front (z order), card behind with y tween from below the crowd line.
- Line draw inside the card; crowd x offset small (parallax).

**Needs:** silhouette crowd asset, chart · **Tools:** remotion; svg  
**Use for:** market sentiment, public interest, live-event stats  
**Avoid for:** private or personal data stories  
**Variations:** bar chart instead; screen shows a video; heads turn to follow  
**Combines with:** U-DATA-TIP-RIDER-LABEL; U-DATA-UNIT-GRID-FILL  
**Sources:** qed1n0x6 [0.0, 2.4]
