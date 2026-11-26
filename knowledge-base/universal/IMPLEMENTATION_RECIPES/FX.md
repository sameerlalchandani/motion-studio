# FX recipes (29)

## U-FX-ON-TWOS-BOIL: On-twos stepping with per-step boil
*signature · 8 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** Made by hand: the piece is crafted, analogue, a little alive, not a default digital tween.  
**Why it works:** Halving the update rate removes the frictionless smoothness that reads as software; a fresh tiny offset each step mimics the re-registration error of drawn or stop-motion frames, so even a hold keeps a faint pulse.

**Sequence**
1. Animate normally against the real frame clock.
2. Quantise the time each layer reads: f2 = floor(frame / step) * step (step 2 = on twos, 3 = on threes).
3. Each step, add a seeded offset: x, y of 1-3 px and rotation under 0.5 deg, re-rolled from rand(seed + stepIndex).
4. Keep the main path continuous (offsets ride on top of it, they never replace it).
5. Optional: stop or shrink the boil on the final read hold.

**Timing:** duration_s: continuous for the scene; pacing: 15 updates/s inside 30 fps (on twos); 10/s for on threes; the boil should be felt more than seen (1-2 px on type, up to 6 px on collage layers).  
**Easing:** Use the normal curves (C.land for entrances, C.heavy for camera) on the underlying move; the stepping is applied after easing. No easing on the jitter itself: it is a hard per-step jump.  
**Motion character:** Choppy cadence, zero overshoot from the jitter, constant low-level nervous energy; weight comes from the underlying eased move.

**Build** (`OnTwos`; props: step: frames per held pose (2|3); amp: {x,y,rot} max offsets in px/deg; seed: per-layer seed; settleAt: optional frame after which amp goes to 0)
- const f = useCurrentFrame(); const k = Math.floor(f / step); const fq = k * step;
- Render children through a context or render-prop that receives fq instead of f, so their own tweens step.
- Offsets: dx = (rand(seed*97 + k) * 2 - 1) * amp.x, same for dy and rot with different seed salts.
- Wrap in a div with transform translate(dx,dy) rotate(rot); never put the boil on the same element as the main move (follow the wiggle rule in motion.ts).
- Give each layer its own seed; text layer gets the smallest amp.

**Needs:** None beyond the layers; a paper or grain texture strengthens it. · **Tools:** remotion  
**Use for:** Collage, paper and print aesthetics, hand-drawn explainers, retro or creator-led titles, de-sleeking 3D.  
**Avoid for:** Premium-tech or Apple-calm pieces, long reading holds of small text, UI demos that must look like the real product.  
**Variations:** On threes for a rougher stop-motion feel.; Boil only on accent moments or beats.; Boil only the background grid while foreground stays smooth (keeps UI legible).; Line boil: redraw stroke paths with tiny vertex noise per step instead of moving the layer.  
**Combines with:** U-FX-SETTLING-BOIL; U-FX-AGED-FILM-STACK; U-FX-HAND-DRAWN-MARK; U-FX-ECHO-RINGS  
**Sources:** ih37vfdt [0.0, 4.0], 03dpkfn5 [0.4, 4.0], 2g1c1xmn [1.8, 7.5], 53xyvnfr [0.3, 4.6]

## U-FX-LIGHT-MASK-REVEAL: Copy exists only where the light falls
*signature · 3 clips · max craft 4 · complexity 2 · basis measured*

**Communicates:** Attention and arrival: this is being put in the spotlight, revealed rather than just shown.  
**Why it works:** A visible light source motivates the reveal physically, so it feels cinematic instead of a fade; partial reveals inside the cone build curiosity, and the soft penumbra adds depth with a single shape.

**Sequence**
1. Dark frame with the copy barely visible (10-20% luminance).
2. Source arrives (bulb drops and swings, fixture slides in, or wedge rotates in from a corner).
3. Light switches on (optional 2-4 frame flicker).
4. Light sweeps or sways across the copy; only the lit area shows the bright text.
5. Light settles centred for the full read, keeping a slow sway so the hold stays alive.

**Timing:** duration_s: 0.6–2.5; pacing: Wedge sweep ~0.6 s (measured); a damped bulb swing ~1.8 s then ~0.7 s flicker; fixture sweeps ~0.8–1 s each.  
**Easing:** Sweep: C.land (arrives at speed, long settle). Swinging source: spring with response ~0.9 s, damping ~0.25-0.35 so it swings a few times before settling. Residual sway: wiggle on rotation at freq ~0.3.  
**Motion character:** Physical, pendular; the light lags the source slightly; no hard stops.

**Build** (`LightReveal`; props: shape: 'cone' | 'radial'; source: {x,y} in frame fractions; angle: beam direction over time; softness: penumbra px; text: ReactNode)
- Layer 1: dim text (opacity ~0.15).
- Layer 2: bright text with text-shadow glow, masked by a CSS mask-image: a conic-gradient wedge (cone) or radial-gradient (bulb) positioned at the source.
- Angle or source position driven frame-pure: springTo for the swing, tween with C.land for a sweep.
- Layer 3 (optional): the light itself as a blurred gradient with screen blend so the ground is lit too.
- Flicker-on: multiply the mask alpha by a fixed per-frame table (e.g. [1,0.2,1,1,0.4,1]) over the first few frames.

**Needs:** Dark scene; the text set twice; optional source graphic (bulb, fixture). · **Tools:** remotion; svg  
**Use for:** Title cards, names and intros, logo reveals, 'introducing' moments.  
**Avoid for:** Dense information, bright or white grounds (needs darkness to work), fast cutty edits.  
**Variations:** Two beams cross and mix colours.; Beam follows a moving subject.; Colour temperature warms as the light settles.; Several bulbs each light a different word.  
**Combines with:** U-FX-SPOTLIGHT-POINTER; U-FX-TEXT-POWER-ON  
**Sources:** n6ps31au [0.0, 5.1], 46ami9hv [0.27, 0.97], qg6vaahw [2.8, 5.8]

## U-FX-ORBIT-CONVERGE-IMPACT: Orbiting light converges and its impact births the title
*common · 4 clips · max craft 2 · complexity 3 · basis estimated*

**Communicates:** Build-up then arrival: the title is the result of the energy the viewer just watched.  
**Why it works:** Orbit is visible anticipation: the tightening path works like a countdown and keeps pointing at the centre, so when the impact lands the title feels caused, not placed. Crossing in front and behind adds depth to a flat word.

**Sequence**
1. Light point(s) enter from the edges.
2. They orbit the centre; radius shrinks and angular speed rises (or loops widen around a dim word).
3. Optional: in-front/behind crossing via z-order swap with the text.
4. Impact at the centre (collision, dive or ring contraction).
5. Title pops (scale overshoot) with a glow flash; trails fade.

**Timing:** duration_s: 1.8–2.5 (up to 4.5 for the loop-tracing variant); pacing: Orbit ~1.5 s accelerating, impact on one frame, title settle ~0.4-0.6 s.  
**Easing:** Orbit angle on an ease-in (LIB in.quad-like, or C.wind then accelerate); radius shrink on C.heavy; title pop on a spring (response ~0.35, damping ~0.6) or withBounce(C.land).  
**Motion character:** Accelerating tension, sharp release, springy arrival.

**Build** (`OrbitImpact`; props: points: 1|2; orbitFrames: frames; r0: start radius px; turns: number of revolutions; impactAt: derived frame; title: ReactNode)
- p = progress(frame, start, orbitFrames, ease-in); angle = turns * 2pi * p; radius = mix(r0, 0, C.heavy(p)).
- Point position = centre + (cos, sin*ellipseY) * radius; two points use angle + pi.
- Trail: sample the last 8 positions (recompute positions for frame-1..frame-8, frame-pure) and draw a tapered polyline with decreasing width/opacity.
- Behind/in front: if sin(angle) < 0 render the comet before the title, else after.
- At impactAt: title scale via springTo from 0.6 to 1, glow flash opacity exp decay over 10 frames; optional rotate from 90 to 0 deg on C.land.

**Needs:** Title text; comet/trail drawing. · **Tools:** remotion; svg  
**Use for:** Title cards, logo reveals, hook openers, 'two things combine' messages (two points collide).  
**Avoid for:** Calm editorial intros; repeated use in one piece.  
**Variations:** Two dots are two logos (merger/partnership).; Collision bursts particles before the text.; Rings contract into a target instead of points.; Stroke traces an infinity shape around the word.  
**Combines with:** U-FX-TEXT-POWER-ON; U-FX-ECHO-RINGS; U-FX-TELEGRAPHED-SHATTER  
**Sources:** pbq728v4 [0.3, 2.1], 0l3gsa65 [0.6, 3.2], nxp9f3di [0.2, 2.4], ns0s4xf2 [0.5, 6.0]

## U-FX-TELEGRAPHED-SHATTER: Telegraph the break, then shatter
*common · 4 clips · max craft 2 · complexity 3 · basis estimated*

**Communicates:** Payoff of a visible threat: something broke through, ended, or was destroyed on purpose.  
**Why it works:** Visible anticipation (a striker, heat, tremble or push) lets the viewer predict the break, so the shatter pays off an expectation instead of looking like random destruction; crack lines are the last warning beat.

**Sequence**
1. Subject holds.
2. Telegraph: striker hovers on slow arcs, or subject trembles/rocks and heats in colour, or scales as if pushed.
3. Crack lines appear (1-3 frames each).
4. Break: shards separate from the impact point or toward camera.
5. Shards fall with gravity and spin, or drift slowly and hang for a calm ending.

**Timing:** duration_s: 2–3.5; pacing: Telegraph ~1.2-2 s, impact ~0.15 s, debris ~0.5-1.3 s (slow-drift ending ~3 s).  
**Easing:** Telegraph tremble: noise1 on scale/position with rising amplitude; push on C.wind. Shards: initial velocity then gravity (frame-pure kinematics: y = v0*t + 0.5*g*t^2). Slow-drift variant: C.land on separation then linear drift.  
**Motion character:** Tension rising, violent release, gravity-led follow-through.

**Build** (`TelegraphedShatter`; props: cause: 'striker' | 'heat' | 'push'; breakAt: frame; shards: count; gravity: px/s^2 (0 for drift); seed: number)
- Precompute shard polygons with a seeded Voronoi over the subject bounds (stable per seed).
- Telegraph from breakAt - telegraphFrames: amplitude ramps; colour mix toward the heat colour; or striker arc() path above the subject.
- Cracks: draw 2-4 seeded polylines from the impact point over 3-6 frames before breakAt.
- After breakAt each shard i: t = (frame - breakAt)/fps; pos = centroid + v_i*t + [0, 0.5*g*t^2]; rot = w_i*t; opacity fades in the last 30%.
- Velocities point away from the impact point with seeded spread.

**Needs:** Subject rendered as image/text that can be split into polygons (Voronoi or precomputed shards). · **Tools:** remotion; svg; r3f  
**Use for:** Title cards and section transitions, 'breaking' news, myth-busting, endings that need a lingering beat (slow drift).  
**Avoid for:** Calm brand stories; reading-critical text; overuse.  
**Variations:** Shards reassemble into the next word.; Next scene visible through the hole.; Striker bounces off and the text wobbles instead.; Slow-drift ending: shards hang in the air.  
**Combines with:** U-FX-ORBIT-CONVERGE-IMPACT; U-FX-CUT-SEAM-SPLIT; U-FX-HIT-FRAME-FLIP  
**Sources:** ofh3ljfx [0.8, 3.4], 8ppjdxfq [0.0, 2.5], wt04oyo8 [0.8, 3.2], nbf2gtkp [6.3, 9.9]

## U-FX-SPOTLIGHT-POINTER: Light as a silent pointer
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Look here: the subject is chosen before anything is said about it.  
**Why it works:** The eye goes to the brightest region first; shrinking or moving the light redirects attention without arrows or labels, and darkening neighbours keeps the context visible but quiet.

**Sequence**
1. Even, soft light across all items (or darkness).
2. Light narrows or travels to the chosen item; neighbours drop to ~30-40% brightness.
3. Payoff lands inside the light (logo scales in, card expands, label appears).
4. For loops: light leaves a fading tint on the previous item and an arrival ripple on the next, then moves on.

**Timing:** duration_s: 0.7 per focus change; loops ~1.2 s travel + ~1.7 s rest; pacing: Change focus between beats of voiceover; rest long enough to read the lit item.  
**Easing:** Pool tighten: C.whip-free; use LIB inOut.sine or C.heavy for a confident move. Orb travel: arc() from motion.ts with ease-in-out, arrival ripple on C.land.  
**Motion character:** Calm and deliberate; the light glides, never snaps.

**Build** (`SpotlightPointer`; props: targets: array of {x,y,r}; schedule: frame at which each target is focused; dim: neighbour brightness 0..1; orb: boolean: show a travelling light orb)
- Compute the active target index from frame and schedule; interpolate pool centre and radius between targets with C.heavy.
- Draw the pool as a radial-gradient overlay (transparent centre to black at dim) or drive Environment keyX/keyY.
- If orb: position = arc(frame, start, from, to); add a short tapered trail by sampling the last 4-6 positions with falling opacity.
- On arrival spawn a ring: radius tween 0 to 1.6r on C.land, opacity 1 to 0.
- Previous target keeps a tint that fades over ~1 s.

**Needs:** A dark or mid-dark scene with items positioned; Environment.tsx key light/vignette can carry the pool. · **Tools:** remotion; svg  
**Use for:** Feature lists, pillars, cycles, picking one option from many, logo reveals after a montage.  
**Avoid for:** Scenes where all items must be read together; very bright grounds.  
**Variations:** Light moves card to card before settling on the hero.; Orb pauses beside the node instead of covering it.; Node expands into a card on arrival.; Static shaft that slowly drifts like a projector beam.  
**Combines with:** U-FX-LIGHT-MASK-REVEAL; U-FX-HALO-RING-STAGE  
**Sources:** dos4c84m [1.3, 2.0], 01ehrhsg [0.6, 8.6], bf2y3fvg [0.0, 2.23]

## U-FX-HIT-FRAME-FLIP: Single-frame image flip as punctuation
*common · 3 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** Impact: a beat, a cut point, a moment that matters.  
**Why it works:** A one or two frame state flip (invert, colour wash) is registered almost subliminally as a jolt, giving punch without a white flash or a camera shake; it also hides the cut that follows.

**Sequence**
1. Content holds for a beat.
2. On the hit frame: invert (or wash with the accent colour) for 1-2 frames.
3. Return to normal; wash variant decays over ~0.5 s.
4. Cut or push to the next scene right after.

**Timing:** duration_s: 0.03–0.07 flip; 0.5 wash decay; pacing: Use at most once per 3-5 s; place on the strongest beat (measured 1-frame invert, ~2-frame invert).  
**Easing:** Flip is a hard cut in and out. Wash decay: C.leave reversed or exponential (fast at first).  
**Motion character:** Sharp, percussive, instantaneous.

**Build** (`HitFlip`; props: at: frame; frames: 1-2; mode: 'invert' | 'wash'; color: wash colour; decay: frames for wash)
- Invert: wrapper style filter = frame in [at, at+frames) ? 'invert(1)' : 'none'.
- Wash: overlay div with the accent colour, mix-blend-mode screen (or color), opacity = frame>=at ? Math.exp(-(frame-at)/(decay/3)) : 0.
- Schedule from words timing (t.at) so the flip lands on the stressed word.

**Needs:** None. · **Tools:** remotion  
**Use for:** Hooks, edit points in fast montages, stat strikes, editorial collage cuts.  
**Avoid for:** Calm premium pieces; repeated use (loses meaning fast); photosensitive concerns at high rates.  
**Variations:** Invert only the type.; Two negative frames on consecutive beats.; Red wash for a down-trend.  
**Combines with:** U-FX-VERDICT-BAR; U-FX-ALTERNATING-LIGHT-POOLS; U-FX-CUT-SEAM-SPLIT  
**Sources:** 97fa1k78 [0.93, 1.33], p1ethihw [0.75, 1.4], 1dvemlbj [0.7, 1.3]

## U-FX-VERDICT-BAR: One fast bar across the subject delivers the verdict
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** No, wrong, censored, anonymous: a judgement made in one stroke.  
**Why it works:** A single bar laid across a subject is a universal graphic sign (strike-through, censor bar); the dot or snap gives a split-second anticipation so the stroke lands, and marking the loser is faster to read than labelling the winner.

**Sequence**
1. Subjects settled.
2. A small dot appears at one end (2-5 frames).
3. Bar extends across the subject fast.
4. Bloom tints the struck item; hold with a slight glow pulse.
5. Optional: the kept option scales up or gets a tick.

**Timing:** duration_s: 0.2–0.6; pacing: Dot ~0.15 s, extend ~0.2-0.4 s; land on the word that delivers the verdict.  
**Easing:** Extend on C.whip or out.quad (fast ease-out) so it slaps and stops; bloom pulse inOut.sine.  
**Motion character:** Fast, decisive, single stroke; no overshoot.

**Build** (`VerdictBar`; props: from: {x,y}; to: {x,y}; at: frame; color: meaning colour; thickness: px; glow: boolean; dot: boolean)
- Dot: circle at from, scale 0 to 1 over 4 frames on C.land.
- Bar: line from 'from' to mix(from, to, C.whip(progress(frame, at+4, 9))) with round caps.
- Glow: blurred duplicate at 50% opacity; tint the struck card with a colour overlay rising to 0.25.
- Redaction mode: rectangle scaleX 0 to 1 from the left with transform-origin left, no glow.

**Needs:** Meaning colour (reject red, or theme.meaning equivalent). · **Tools:** remotion; svg  
**Use for:** Comparisons, myth vs fact, 'don't do this', provocative hooks, anonymity/privacy topics.  
**Avoid for:** Gentle or positive messages; multiple strikes in a row.  
**Variations:** Two slashes for an X.; Slash then the subject shatters.; Green tick for the right answer.; Glitch-displaced censor bar; text inside the bar.  
**Combines with:** U-FX-COLOUR-RECAST; U-FX-HIT-FRAME-FLIP; U-FX-TELEGRAPHED-SHATTER  
**Sources:** d01iu9so [1.7, 2.6], u2fo659y [2.0, 2.7], 2drye1v5 [2.2, 2.7]

## U-FX-SETTLING-BOIL: Boil that dies down when it is time to read
*occasional · 2 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Energy while travelling, clarity on arrival: the frame calms down exactly when the message lands.  
**Why it works:** Tying jitter amplitude to motion speed makes the shake feel caused by the move (like a handheld or a hand-drawn camera), and its decay is itself a settle cue that tells the viewer to read now.

**Sequence**
1. Flash or cut in.
2. Start the camera move with strong stepped jitter (on twos).
3. Scale jitter amplitude by the camera's current speed (or a separate decay envelope).
4. As the camera settles, amplitude ramps to ~0; keep at most a faint flicker during the hold.
5. Optionally re-trigger a short burst on the next move or beat.

**Timing:** duration_s: 2–3 (decay); pacing: Jitter on 2–3 frame steps during travel; decay over roughly the same span as the camera's ease-out.  
**Easing:** Camera on C.heavy; amplitude envelope = 1 - C.land(progress), or derive from the camera's per-frame velocity so they share a curve.  
**Motion character:** Nervous and rough at speed, settling into stillness; no overshoot.

**Build** (`SettlingBoil`; props: moveStart: frame; moveDur: frames; peakPx: max jitter px; step: 2|3; seed: number)
- p = progress(frame, moveStart, moveDur, C.heavy); speed = derivative approximated by p(frame) - p(frame-1), normalised to its max.
- amp = peakPx * speedNorm (or peakPx * (1 - C.land(p)) for a simpler envelope).
- k = floor(frame / step); dx = (rand(seed + k) * 2 - 1) * amp; dy, rot likewise.
- Apply to a wrapper around the whole plate; leave the headline outside or start it after amp < 1.

**Needs:** A move to drive it (camera push, pan, or element travel). · **Tools:** remotion  
**Use for:** Documentary and history openers, retro title cards, stat reveals after a move.  
**Avoid for:** Clean product or UI work; scenes without a camera move (the cause of the shake is missing).  
**Variations:** Re-trigger a short burst on each beat.; Keep a 0.5 px floor boil during the hold for texture.; Decay rotation faster than position.  
**Combines with:** U-FX-ON-TWOS-BOIL; U-FX-AGED-FILM-STACK  
**Sources:** l7g8xtog [0.2, 3.5], 0g73mxs4 [0.0, 6.0]

## U-FX-PERIMETER-GLINT-LOOP: Glints run the outline to keep a held frame alive
*occasional · 2 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** The frame is live and waiting; the centre content is stable and important.  
**Why it works:** Peripheral motion keeps the eye from registering a freeze while leaving the centre untouched, so text can hold for seconds; moving around the outline also traces the object's shape and frames it.

**Sequence**
1. Panel and text settle.
2. Outline draws on or is already present.
3. Two glints start at different points on the perimeter.
4. They travel at constant speed and loop seamlessly through the hold.

**Timing:** duration_s: 2.5–3 per lap; pacing: Constant speed for the whole hold; start after the content has landed.  
**Easing:** Linear along the path (constant speed reads as ambient, easing would read as an event).  
**Motion character:** Steady, quiet, mechanical; no acceleration.

**Build** (`PerimeterGlint`; props: path: SVG path d or rect; count: 1-2; lapSec: seconds per lap; segment: fraction of perimeter)
- Measure path length L once (getTotalLength in a useMemo or precomputed for rects).
- For each glint i: offset = ((frame / (lapSec*fps)) + i / count) % 1.
- Draw the path with strokeDasharray = `${segment*L} ${L}` and strokeDashoffset = -offset*L, a glow via a blurred duplicate.
- Optional comet: 3 stacked dashes with decreasing opacity and slightly lagging offsets.

**Needs:** An outline path (rect, rounded rect or silhouette path). · **Tools:** remotion; svg  
**Use for:** Title plates, announcement cards, CTA buttons, held stats, product silhouettes in a hold.  
**Avoid for:** Busy frames that already move; more than two glints (looks like a casino sign).  
**Variations:** One comet with a fading tail.; Border draws on first, then glints start.; Dots ride a dashed path around a silhouette.; Glints pulse on beats.  
**Combines with:** U-FX-ECHO-RINGS; U-FX-TEXT-POWER-ON  
**Sources:** h4doerde [0.5, 6.95], 0x6xaarp [3.7, 6.1]

## U-FX-TEXT-POWER-ON: Text powers on: flicker or overexposed charge that settles to colour
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** The type is a light source with energy behind it: switched on, charged, alive.  
**Why it works:** A luminance envelope (unstable on, then stable) is how real lamps and tubes behave, so the text reads as a physical emitter; the cool-down from white to colour sells energy being absorbed.

**Sequence**
1. Text starts dark or as a faint tube outline.
2. Power-up: brightness flickers through a fixed irregular table, or appears overexposed white with a wide bloom.
3. Brightness stabilises; fill cools from white to final colour while bloom shrinks.
4. During a long hold, rare 2-4 frame brightness dips.
5. Exit: dim out together with the ambient layer.

**Timing:** duration_s: 0.9–1.5 power-up; 1 fade; pacing: Flicker dips of 2-4 frames, irregular, no more than one every ~1.5 s during a hold.  
**Easing:** Cool-down: C.land on colour and bloom radius. Flicker is a hand-authored table, not a curve.  
**Motion character:** Electric, unstable then calm; no positional motion needed.

**Build** (`PowerOnText`; props: mode: 'flicker' | 'charge'; at: frame; color: final colour; flicker: array of brightness values per frame)
- Brightness b(frame): flicker mode reads FLICKER[frame-at] then 1; charge mode b = 1.
- Colour: mix white to final with C.land over ~20 frames (charge).
- Glow: 2-3 text-shadows whose blur radius = mix(40, 12, p) px and opacity = b.
- Hold dips: deterministic list of frames from rand(seed + i) where b drops to 0.4 for 2-3 frames.

**Needs:** Dark scene; optional rain/particles layer. · **Tools:** remotion; svg  
**Use for:** Title cards, game or night-life themes, 'charged' brand moments, intros.  
**Avoid for:** Calm editorial or premium-minimal pieces; light themes.  
**Variations:** Neon tube with visible unlit outline before power-up.; Reflection of the sign on a wet floor.; Fire heat-up instead of white charge.; Snow or dust instead of rain.  
**Combines with:** U-FX-LIGHT-MASK-REVEAL; U-FX-ORBIT-CONVERGE-IMPACT  
**Sources:** kzp0uyqt [0.0, 8.0], 8vav3qen [0.0, 1.0]

## U-FX-COLOUR-RECAST: Recolour an element to change its meaning
*occasional · 2 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Same thing, new status: danger, failure, success, past, or premium neutral.  
**Why it works:** Colour carries meaning faster than words; changing only the grade keeps the content identical so the viewer reads the change as a verdict on it.

**Sequence**
1. Element holds in its neutral or full-colour state.
2. Grade shifts over ~0.7-1 s (tint rises or saturation drains).
3. New state holds.

**Timing:** duration_s: 0.7–1.0; pacing: Land the change on the word that names the new status.  
**Easing:** LIB inOut.sine; a meaning change should feel deliberate, not snappy.  
**Motion character:** Smooth, no positional motion.

**Build** (`Recast`; props: mode: 'tint' | 'drain'; color: meaning colour; at: frame; dur: frames)
- p = progress(frame, at, dur, LIB['inOut.sine']).
- Tint: overlay the meaning colour with mix-blend-mode: color at opacity p, plus a saturate(1 + p*0.5).
- Drain: filter saturate(1 - p) and add an emboss via a 1 px light/dark inner shadow pair at opacity p.

**Needs:** Meaning colours from the theme (theme.meaning.*). · **Tools:** remotion; svg  
**Use for:** Process steps (fail/pass), myths vs facts, before/after, logo end frames that must sit under any content.  
**Avoid for:** Elements whose colour is the brand itself and must stay true.  
**Variations:** Green for success.; Desaturate for 'old' or 'past'.; Reverse: grey to colour as the payoff.  
**Combines with:** U-FX-VERDICT-BAR; U-FX-SPOTLIGHT-POINTER  
**Sources:** 2s2ihhq1 [4.6, 5.3], erap3yrx [2.4, 3.3]

## U-FX-CUT-SEAM-SPLIT: Cut lines appear, a beat of stillness, then the pieces part
*occasional · 2 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** Decisive break: something was cut, split or collapsed in one stroke.  
**Why it works:** The pause between the cut and the separation is the sword-cut beat: the viewer registers the lines, expects the break, and the delayed release makes the blade feel impossibly sharp. A shared seam across all objects makes collapse feel total.

**Sequence**
1. Stable subject.
2. Cut: thin bright streaks cross (each ~0.1 s), or a 2-3 frame glitch flash.
3. Hold ~0.3 s with faint seams visible.
4. Pieces slide apart perpendicular to their cut lines (and tilt slightly).
5. Pieces keep drifting slowly or reveal a second image underneath.

**Timing:** duration_s: ~0.9–1.0; pacing: Blades ~0.3 s total, pause ~0.3 s, split ~0.3 s (measured).  
**Easing:** Blades linear and fast. Split: C.land for the separation, then a slow linear drift.  
**Motion character:** Sharp then heavy; stillness is part of the motion.

**Build** (`SeamSplit`; props: cuts: array of lines {x1,y1,x2,y2} in fractions; cutAt: frame; pause: frames; gap: px separation; reveal: optional node under the pieces)
- Precompute polygons by splitting the rect with the cut lines (half-plane clipping).
- Render the subject once per polygon with clip-path: polygon(...).
- Streaks: thin gradients drawn along each cut, scaleX 0 to 1 over 3 frames, staggered 3 frames.
- After cutAt + streaks + pause: each piece translates along its cut's normal by gap * C.land(p), rotation +/- 2-4 deg.
- Seams during pause: 1 px dark lines along cuts.

**Needs:** The subject as an image or layer that can be clip-pathed into polygons. · **Tools:** remotion; svg; r3f  
**Use for:** Section transitions, 'broken' or 'disrupted' messages, before/after reveals, dramatic hooks.  
**Avoid for:** Friendly or calm tones; content that must stay intact.  
**Variations:** Split reveals a second image underneath.; Slash text instead of an image.; Slow-motion fall of the halves.; Shared vertical seam across a whole 3D scene.  
**Combines with:** U-FX-HIT-FRAME-FLIP; U-FX-TELEGRAPHED-SHATTER  
**Sources:** t7vdh8dq [1.37, 2.37], zm3bg664 [1.7, 2.3]

## U-FX-HALO-RING-STAGE: Glow ring forms behind a UI element as its stage
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This element is the centre of the system; it is locked on and ready.  
**Why it works:** A single coloured light source gives a dark UI a focal point and brand colour; the ring frames without boxing, and a 3D settle (tilted to face-on) reads as the system locking on.

**Sequence**
1. Ring appears as a tilted ellipse or a full soft blob.
2. It spins/opens toward the camera or hollows out from the centre.
3. UI element fades/scales in at the centre.
4. Interaction starts (typing, a click); ring breathes slowly or pulses on events.

**Timing:** duration_s: 0.8–1.2; pacing: Settle finishes before the interaction; one slow breath every 2-3 s during the hold.  
**Easing:** Settle on C.land; hollowing on out.quad; breath on inOut.sine.  
**Motion character:** Smooth, weighty, confident; small spin, no overshoot.

**Build** (`HaloStage`; props: color: accent; radius: px; thickness: px; at: frame; mode: 'settle' | 'hollow')
- Settle: div with border-radius 50%, thick border in accent, filter blur(12-24px), plus a sharper inner copy; transform perspective(1200px) rotateX(mix(60,10,C.land(p))) rotateZ(mix(-40,0,p)).
- Hollow: radial-gradient whose inner transparent stop grows from 0 to (1 - thickness/radius) on out.quad.
- Children centred, scale-in from 0.92 on C.land, starting ~60% into the settle.

**Needs:** Dark scene; brand accent colour. · **Tools:** remotion; svg; r3f  
**Use for:** AI or search prompts, product intros, feature callouts in SaaS demos.  
**Avoid for:** Light themes, busy frames, content-dense screens.  
**Variations:** Ring pulses on each typed word.; Ring collapses into the submit button.; Colour shifts per feature.; Ring rotates slowly through the hold.  
**Combines with:** U-FX-HORIZON-GLOW-STAGE; U-FX-SPOTLIGHT-POINTER; U-FX-GLASS-OVER-LIGHT  
**Sources:** ty22gk2j [5.9, 8.0], assd4vsg [0.0, 1.2]

## U-FX-HORIZON-GLOW-STAGE: Glowing horizon arc as stage light and transition edge
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Keynote-grade launch: something is rising, premium and calm.  
**Why it works:** A huge horizon of light gives an empty black frame depth and scale with one element; reusing its rise and sink as the beat-to-beat device gives a whole sequence one consistent, premium rhythm.

**Sequence**
1. Dark.
2. Arc rises; the line above it brightens as if lit from below.
3. Hold.
4. Arc sinks, line dims/leaves.
5. Next line builds; arc returns. Alternative swap: the line rolls over the arc's edge (masked by it) to exit and the next rolls in.

**Timing:** duration_s: ~0.8 per arc move; pacing: One rise per message; holds of 1.5-3 s.  
**Easing:** C.heavy or inOut.sine for the rise and sink; text roll on C.reveal.  
**Motion character:** Slow, grand, weighty; nothing snaps.

**Build** (`HorizonStage`; props: color: accent; riseAt: frames array; height: rim height as fraction of frame; curve: arc radius)
- Draw a very large circle (radius ~2-3x frame width) centred below frame; its top rim at y = mix(1.05, height, rise).
- Rim: thin bright stroke; glow: blurred duplicate plus a radial gradient above the rim.
- rise(frame) from tween with C.heavy between scheduled states.
- Text opacity/brightness = clamp01(rise) so the light seems to cause it; for the roll swap, mask text with the circle so it disappears below the rim.

**Needs:** Dark scene and an accent colour. · **Tools:** remotion; svg  
**Use for:** Launch announcements, product name reveals, 'now available', keynote-style hooks.  
**Avoid for:** Playful or retro tones; light themes.  
**Variations:** Straight line horizon with underglow as a UI floor.; Arc colour shifts per beat.; Product rises over the horizon.  
**Combines with:** U-FX-HALO-RING-STAGE; U-FX-TEXT-POWER-ON  
**Sources:** g2z6c6wv [0.3, 8.0], wo8fjrqi [1.1, 5.0]

## U-FX-GLASS-OVER-LIGHT: Frosted glass surface over emissive colour
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Premium, physical, considered: the content sits on a real material.  
**Why it works:** Blurred colour seen through frost, plus a rim highlight, gives depth and material with very few elements; the light behind the glass is the only colour so the content stays calm.

**Sequence**
1. Glass shapes slide or grow in.
2. Emissive shards drift in behind, glowing through.
3. Optional: one reflection streak sweeps across the glass once.
4. Content animates on the card.

**Timing:** duration_s: ~1.5 build; pacing: Build once, then hold; a single sweep, never a looping shine.  
**Easing:** Entrances on C.land; shard drift on C.drift; streak on C.reveal.  
**Motion character:** Calm, smooth, expensive; minimal overshoot.

**Build** (`GlassCard`; props: blur: px; tint: rgba; rim: rim highlight strength; behind: ReactNode of emissive shapes; sweepAt: optional frame)
- Behind layer: saturated shapes with filter blur(6px) and slight drift via wiggle.
- Card: background rgba(255,255,255,0.06), backdrop-filter blur(blur) saturate(1.4), 1 px top border at higher alpha, inner shadow.
- Reflection: a diagonal linear-gradient strip inside the card, translateX tween with C.reveal at sweepAt.
- Note: verify backdrop-filter renders in the Remotion Chrome build; fall back to rendering a blurred copy of the behind layer clipped to the card.

**Needs:** Dark ground and an accent palette for the emissive shapes. · **Tools:** remotion; r3f  
**Use for:** Finance and stat cards, product heroes, premium SaaS UI, chart stories.  
**Avoid for:** Retro or hand-made looks; light themes without enough contrast behind the glass.  
**Variations:** Streak sweeps once across the card.; Shards change colour per scene.; Stacked glass panels at different blur levels for depth.  
**Combines with:** U-FX-HALO-RING-STAGE; U-FX-ENERGY-EDGE-WIPE  
**Sources:** u8l1d2hi [0.0, 5.0], qpsp1fwo [0.5, 2.0]

## U-FX-ECHO-RINGS: Echo rings radiate from a subject
*occasional · 2 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** This is the centre of attention; it makes waves.  
**Why it works:** Concentric offsets frame the subject like a target and pull the eye inward while moving outward; following the subject's own silhouette makes the burst feel like it came from that object, and boiling edges keep vector shapes alive.

**Sequence**
1. Subject appears.
2. First ring/outline appears tight to the edge.
3. More rings spawn and expand outward at different speeds.
4. Subject scales to full (optional rotation).
5. Rings settle into a static poster pattern or drift out.

**Timing:** duration_s: 0.4–1.0; pacing: Burst ~0.4 s ease-out (measured); stagger rings by 2-4 frames.  
**Easing:** Ring scale on C.land with per-ring stagger from react(i); subject rotation on C.wind then settle.  
**Motion character:** Punchy outward pulse, then calm.

**Build** (`EchoRings`; props: shape: 'circle' | silhouette path; count: 3-6; colors: array (alternating); at: frame; boil: boolean)
- For ring i: start = at + react(i) frames; s = C.land(progress(frame, start, 12)); offset = mix(0, i*gap, s).
- Contour rings: SVG feMorphology dilate by offset on the silhouette, or stroke the path with strokeWidth = 2*offset behind a fill, layered back to front.
- Boil: on twos, add a small seeded radius noise to the circle path per step.
- Settle: stop expansion at fixed offsets for the poster frame.

**Needs:** Silhouette path for contour rings (or circles for simple rings). · **Tools:** remotion; svg  
**Use for:** Hooks, announcements, logo or product spotlights, poster-like frames.  
**Avoid for:** Busy layouts; calm editorial tones.  
**Variations:** Squares instead of rings.; Rings pulse on beat.; Rings in a gradient ramp.; Rings around a product or logo.  
**Combines with:** U-FX-ON-TWOS-BOIL; U-FX-ORBIT-CONVERGE-IMPACT; U-FX-PERIMETER-GLINT-LOOP  
**Sources:** ocryhsx7 [0.38, 1.4], xorpdtqw [1.1, 2.0]

## U-FX-AGED-FILM-STACK: Old-projection treatment: grade, weave, dust and stepped frames together
*occasional · 1 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** This is a memory or an artefact: warm, nostalgic, physical film.  
**Why it works:** Each layer alone looks like a filter; together (tone, light, dirt, weave and stepped time) they hit enough cues that the brain accepts the image as projected film. Stepped timing matters most: smooth vector motion breaks the illusion.

**Sequence**
1. Open on a light-leak flash.
2. Hold a constant duotone grade, dust layer and blind-light bands.
3. Quantise all animation to 2-frame holds.
4. Add a small seeded frame offset (weave) every step.

**Timing:** duration_s: whole scene; pacing: 2-frame holds at 30 fps (measured); weave 1-2 px per step; dust re-seeded per step.  
**Easing:** Underlying moves on C.land / C.heavy; treatment layers are stepped, not eased.  
**Motion character:** Slightly unsteady, warm, never sharp.

**Build** (`AgedFilm`; props: duotone: [shadow, highlight] colours; weavePx: number; step: 2; leakAt: frame of the opening leak)
- Wrap the scene; quantise the frame passed down (see U-FX-ON-TWOS-BOIL).
- Duotone via an SVG feColorMatrix to luminance then feComponentTransfer table mapped to the two colours.
- Light bands: a rotated repeating-linear-gradient with heavy blur, multiplied over the scene.
- Dust: a few dozen dots positioned by rand(seed + stepIndex), opacity 0.2-0.5.
- Weave: translate the whole wrapper by rand-based 1-2 px each step.
- Leak: a radial warm gradient with screen blend that fades over ~0.3 s at leakAt.

**Needs:** Dust/grain texture (generated noise is fine), a duotone pair from the theme. · **Tools:** remotion; svg  
**Use for:** Heritage brands, retrospectives, nostalgic product stories, history explainers.  
**Avoid for:** Futuristic tech, anything that must look current or clinical.  
**Variations:** Cyan-tone instead of sepia.; On threes for a rougher feel.; Swap blind bands for a leaf-shadow gobo.  
**Combines with:** U-FX-ON-TWOS-BOIL; U-FX-SETTLING-BOIL; U-FX-GOBO-SHADOW-DRIFT  
**Sources:** 2hbwakwc [0.0, 5.0]

## U-FX-GOBO-SHADOW-DRIFT: Window-light shadows drift across the set
*occasional · 1 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** A real room in real daylight; time passing gently.  
**Why it works:** Cast-shadow patterns are a strong physical cue for place and time; slow drift gives an empty frame life before the hero arrives, at almost no cost.

**Sequence**
1. Blind-shadow bands drift slowly across the wall.
2. Edges soften over time.
3. Gobo swaps to a window-grid shape (cross-fade) as the hero card lands.

**Timing:** duration_s: whole scene; pacing: Slow linear drift; one gobo change per scene at most (~3.5 s in the source).  
**Easing:** Linear or C.drift for the travel; cross-fade between gobo shapes over ~0.5 s with inOut.sine.  
**Motion character:** Barely moving, warm, ambient.

**Build** (`GoboDrift`; props: shape: 'blinds' | 'window' | 'leaves'; angle: deg; driftPx: px over the scene; softness: blur px)
- Blinds: repeating-linear-gradient at angle with blur(softness); translate by tween(frame, 0, sceneDur, 0, driftPx, C.linear).
- Window: two crossed gradient bars in a grid.
- Blend with multiply at 20-35% opacity; warm the light areas slightly with a screen layer.

**Needs:** Flat or textured background; generated gradient bands are enough. · **Tools:** remotion; svg  
**Use for:** Lifestyle, cosy product posts, warm intros, slideshow backdrops.  
**Avoid for:** Dark techy scenes; data-heavy frames.  
**Variations:** Leaf-shadow gobo with slow sway (wiggle).; Light warms in colour over time.  
**Combines with:** U-FX-AGED-FILM-STACK; U-FX-IDLE-PAPER-FLUTTER  
**Sources:** s1p9gwf0 [0.0, 4.5]

## U-FX-IDLE-PAPER-FLUTTER: A breeze lifts the corner of a held card
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** A physical object in a quiet real space; patience during a long read.  
**Why it works:** Secondary motion on the object, not the text, keeps a long hold alive without hurting legibility, and irregular timing reads as natural air, not a loop.

**Sequence**
1. Card settles.
2. Corner lifts slowly (~1 s), shadow under it grows.
3. Corner drops back.
4. Repeat at irregular gaps (e.g. 2.3 s, then 3.7-4.3 s).

**Timing:** duration_s: ~1 per lift; pacing: Irregular intervals so it never feels like a loop.  
**Easing:** inOut.sine for lift and drop.  
**Motion character:** Light, soft, airy; small amplitude.

**Build** (`CornerFlutter`; props: corner: 'tr'|'br'|...; lifts: array of start frames; size: corner size px)
- Clip the card to leave a triangular corner; render the corner as a separate polygon.
- lift = max over lifts of a bump: sin(pi * progress(frame, s, 30, LIB['inOut.sine'])).
- Corner: rotate around the fold line by lift * 25 deg with perspective; darken its underside gradient; grow ContactShadow by lift.

**Needs:** A card with a separable corner layer. · **Tools:** remotion; svg  
**Use for:** Quotes, testimonials, retro title cards, documentary inserts.  
**Avoid for:** Digital UI or glass aesthetics.  
**Variations:** Two corners flutter out of phase.; Whole card drifts slightly.  
**Combines with:** U-FX-GOBO-SHADOW-DRIFT; U-FX-ON-TWOS-BOIL  
**Sources:** yshrhc3r [2.0, 5.0]

## U-FX-ALTERNATING-LIGHT-POOLS: Alternating coloured light pools set the mood
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Urgency, alarm or emergency context without any props.  
**Why it works:** Colour pairs plus rhythm are learned signals (siren, caution); placing them as pools behind the content keeps the layout readable while the mood is unmistakable.

**Sequence**
1. Pool A rises fast.
2. A falls slowly as B rises on the other side.
3. Repeat for the scene.

**Timing:** duration_s: ~0.45 per colour, continuous; pacing: Fast in, slower out; can lock to beats.  
**Easing:** Rise on out.quad, fall on LIB inOut.sine (or exponential decay).  
**Motion character:** Pulsing, rhythmic, no movement of the pools themselves.

**Build** (`AlternatingPools`; props: colors: [a, b]; periodSec: seconds per colour; strength: 0..1)
- phase = (frame / (periodSec*fps)) % 2; pool A intensity = phase<1 ? env(phase) : 0, B mirrored.
- env(p) = rise over first 25% then decay.
- Render as two radial gradients or pass as Environment tints with per-frame strength.

**Needs:** None; Environment tints can carry the pools. · **Tools:** remotion  
**Use for:** Breaking news, warnings, crime or security stories, urgency hooks.  
**Avoid for:** Calm or premium pieces; photosensitive audiences at high rates (stay under 3 flashes/s).  
**Variations:** Amber caution lights.; Pulse synced to the beat.  
**Combines with:** U-FX-HIT-FRAME-FLIP  
**Sources:** ir3yg21p [0.0, 7.03]

## U-FX-BLOCK-FLICKER-LAND: Brief dark-block flicker hides a scale jump
*occasional · 1 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** A digital accent, a signal snapping into place.  
**Why it works:** A few rectangular single-frame occlusions add a glitch flavour without RGB-split cliches, and they mask the least elegant part of a fast scale.

**Sequence**
1. Object starts scaling.
2. 1-3 rectangles appear on random patches, each for 2-3 frames.
3. Rectangles stop before the object settles.
4. Object lands clean.

**Timing:** duration_s: ~0.6; pacing: Flicker only during the first two thirds of the scale.  
**Easing:** Scale on C.land; rectangles are hold-interpolated (no easing).  
**Motion character:** Crisp, minimal, deliberate rather than noisy.

**Build** (`BlockFlicker`; props: at: frame; dur: frames; count: 1-3; color: block colour; seed: number)
- For each block i: on-window start = at + floor(rand(seed+i) * dur*0.6), length 2-3 frames.
- Position and size from rand within the subject's bounds.
- Render absolutely positioned divs only inside their windows.

**Needs:** None. · **Tools:** remotion  
**Use for:** Editorial collage, minimal creator edits, hook openers.  
**Avoid for:** Anything needing a calm reveal; overuse turns it into the generic glitch look.  
**Variations:** Blocks in the accent colour.; Blocks reveal a different image inside.  
**Combines with:** U-FX-HIT-FRAME-FLIP  
**Sources:** j0o76v0u [1.6, 2.2]

## U-FX-ENERGY-EDGE-WIPE: Reveal with a glowing leading edge
*occasional · 1 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Something was energised or switched into a new state.  
**Why it works:** Giving the wipe a visible energy edge gives the reveal a source and direction, so it reads as caused rather than as a generic fade.

**Sequence**
1. Card on black.
2. Bright edge enters and sweeps around (radial/clock wipe).
3. New background appears inside the swept area.
4. Edge fades; card now sits as glass over the new background.

**Timing:** duration_s: ~1.4; pacing: One sweep per reveal.  
**Easing:** inOut.sine or C.heavy on the sweep angle.  
**Motion character:** Energetic but controlled; one revolution.

**Build** (`EdgeWipe`; props: at: frame; dur: frames; color: edge colour; centre: {x,y})
- angle = 360 * progress(frame, at, dur, LIB['inOut.sine']).
- New background masked by conic-gradient(from -90deg, black angle, transparent angle).
- Edge: a thin bright line at the current angle (rotate a div from the centre) with glow; slight noise1 jitter on its width for the crackle.
- Fade edge out over 6 frames after completion.

**Needs:** Old and new backgrounds. · **Tools:** remotion; svg  
**Use for:** Feature reveals, before/after backgrounds, SaaS hero moments.  
**Avoid for:** Calm editorial pieces; repeated use in one video.  
**Variations:** Edge in brand colour.; Linear sweep with a light bar instead of a ring.; Edge leaves sparks on the card border.  
**Combines with:** U-FX-GLASS-OVER-LIGHT  
**Sources:** bqm1ritv [1.2, 2.6]

## U-FX-LIGHT-TRAIL-TOKENS: Moving tokens drag thick glowing trails
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Activity and engagement made visible: people, data or signals flowing.  
**Why it works:** Trails turn abstract activity into visible energy and record the path, filling the frame with colour while the tokens stay small.

**Sequence**
1. Tokens enter from edges.
2. They loop around the card on fast arcs.
3. Trails taper and fade from the tail.
4. Tokens converge on the card.

**Timing:** duration_s: ~1.8; pacing: Fast arcs; trail lifetime ~0.4-0.6 s.  
**Easing:** Paths parameterised with C.land so tokens arrive quickly and settle; trail opacity linear to 0.  
**Motion character:** Swoopy, playful, energetic.

**Build** (`TrailTokens`; props: tokens: array of {path, color, start}; trailFrames: frames of history)
- Each token: point on its SVG path at length = L * C.land(progress(frame, start, dur)).
- Trail: recompute positions for frame-k, k = 0..trailFrames, build a polyline; stroke width tapers from full to 0, opacity fades.
- Glow: blurred duplicate of the trail stroke.

**Needs:** Token assets; path definitions. · **Tools:** remotion; svg  
**Use for:** Social or community features, collaboration, notifications, data flowing into a product.  
**Avoid for:** Minimal or premium calm pieces; more than ~5 tokens (clutter).  
**Variations:** Trails in brand colour only.; Trails settle into a chart line.  
**Combines with:** U-FX-ORBIT-CONVERGE-IMPACT; U-FX-SPOTLIGHT-POINTER  
**Sources:** pkt1duq3 [2.8, 4.6]

## U-FX-OBJECT-SWARM-CLEAR: A swarm of hero objects carries the frame away
*occasional · 1 clips · max craft 2 · complexity 3 · basis estimated*

**Communicates:** Abundance, value, hype: there is a lot of this.  
**Why it works:** Many copies of one object read instantly as plenty, and when the swarm fills the frame it doubles as the transition, so the effect and the cut are one gesture.

**Sequence**
1. Title holds.
2. First objects enter from below.
3. Swarm densifies with motion blur.
4. Title smears out under it.
5. Swarm clears into the next scene.

**Timing:** duration_s: ~1.5; pacing: Accelerating; cut at peak density.  
**Easing:** Spawn rate ramps up (ease-in); each object travels on C.leave with random spin.  
**Motion character:** Chaotic but directional; heavy objects tumble.

**Build** (`ObjectSwarm`; props: count: number; start: frame; dur: frames; asset: ReactNode or model; direction: 'up' | 'down')
- For i in count: spawn frame = start + dur * in.quad(i/count); x = rand(i); spin = rand(i+50)*720.
- Position y = mix(1.2, -0.2, C.leave(progress(frame, spawn, 20))) * height.
- Motion blur: a few trailing copies at lower opacity or Remotion's CameraMotionBlur.
- Cut to the next scene at peak density.

**Needs:** Object asset (2D or 3D). · **Tools:** remotion; r3f  
**Use for:** Finance (coins), product drops, 'so many features' hooks, transitions in hype edits.  
**Avoid for:** Calm or minimal pieces; brands that should feel scarce or luxury.  
**Variations:** Objects fall from the top.; Swarm forms the next title's shape.  
**Combines with:** U-FX-PRESS-BURST-CLEAR  
**Sources:** wb1hlux5 [0.9, 2.4]

## U-FX-DEPTH-WOVEN-RIBBON: Translucent ribbon weaves through depth layers
*occasional · 1 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Unity and depth: several separate images belong to one system or story.  
**Why it works:** One brand-coloured element crossing every layer ties unrelated photos together, and alternating in front/behind reinforces the depth stack without a 3D camera.

**Sequence**
1. Ribbon visible from the first frame.
2. Wave phase shifts continuously.
3. Z-order alternates with foreground props along its length.

**Timing:** duration_s: continuous; pacing: Sine undulation with a ~3-4 s period.  
**Easing:** Pure sine phase (linear time), which reads as fluid and endless.  
**Motion character:** Slow, flowing, calm.

**Build** (`WovenRibbon`; props: color: accent; amp: px; periodSec: seconds; segments: array of {from,to,front:boolean})
- Ribbon centreline y(x) = base + amp * sin(2pi*(x/wavelength - frame/(periodSec*fps))).
- Build a filled path with constant thickness around the centreline.
- Split into segments by x range; render front segments above the foreground layer and back segments below it (same path, clipped by x).
- Opacity ~0.6-0.75 so layers show through.

**Needs:** At least 2-3 depth layers. · **Tools:** remotion; svg  
**Use for:** Documentary intros, brand stories, premium title sequences.  
**Avoid for:** Fast cut edits; flat single-layer layouts (nothing to weave through).  
**Variations:** Two counter-moving ribbons.; Ribbon carries text on its path.  
**Combines with:** U-FX-ON-TWOS-BOIL  
**Sources:** fkemo744 [0.0, 6.9]

## U-FX-PRESS-BURST-CLEAR: A press detonates the element into a frame-clearing burst
*occasional · 1 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Satisfying action with a big consequence: this click unlocks something.  
**Why it works:** Exaggerating the click's feedback into a full-frame burst amplifies the satisfaction and turns the interaction itself into the transition to the payoff.

**Sequence**
1. Cursor arrives and rests.
2. Button dips (press).
3. Button disintegrates from the cursor point.
4. Fragments expand to fill the frame.
5. Fragments fade; payoff appears.

**Timing:** duration_s: ~1.0; pacing: Press ~0.07 s; burst ~0.4 s to fill; ~0.5 s fade (measured).  
**Easing:** Press: 2-frame dip. Burst: out.quad/C.land on radius (fast then slowing). Fade: linear.  
**Motion character:** Snappy press, explosive but soft release.

**Build** (`PressBurst`; props: at: press frame; origin: {x,y}; count: fragments; color: button colour)
- Press: button scale 0.94 for 2 frames at at.
- Fragments: seeded small squares/circles; distance = maxR * C.land(progress(frame, at+2, 12)) * rand(i)^0.5 along a seeded angle.
- Opacity fade over the next 15 frames; button hidden from at+2.
- Payoff enters under the fading fragments.

**Needs:** Cursor and button UI. · **Tools:** remotion; svg  
**Use for:** CTAs, 'get started' moments, app demos that end on a payoff, outros.  
**Avoid for:** Realistic product walkthroughs (no real UI does this).  
**Variations:** Fragments re-form into the headline.; Confetti in brand colours.  
**Combines with:** U-FX-OBJECT-SWARM-CLEAR; U-FX-TELEGRAPHED-SHATTER  
**Sources:** dwugvsl7 [2.5, 3.9]

## U-FX-NOISE-DISSOLVE-EXIT: Tip back, blur and crumble to grain
*occasional · 1 clips · max craft 2 · complexity 2 · basis measured*

**Communicates:** Fading out of relevance, destroyed or forgotten, without violence.  
**Why it works:** Losing focus and form together in under a second reads as disintegration without a particle simulation; the tilt adds a sense of falling away.

**Sequence**
1. Card tilts back ~15 deg.
2. Heavy blur ramps on.
3. Surface turns to grain (noise threshold rising).
4. Grain thins to black.

**Timing:** duration_s: ~0.9; pacing: Accelerating blur then linear fade (measured).  
**Easing:** Tilt and blur on an ease-in (C.leave); grain threshold linear.  
**Motion character:** Falling away, dissolving, quiet.

**Build** (`GrainDissolve`; props: at: frame; dur: frames; tilt: deg)
- p = progress(frame, at, dur, C.leave); transform perspective(1000px) rotateX(tilt*p); filter blur(p*16px).
- Mask with an SVG feTurbulence (fixed seed) thresholded by feComponentTransfer whose cutoff = p, so pixels drop out as grain.
- Final 30%: opacity to 0.

**Needs:** SVG turbulence or a noise texture. · **Tools:** remotion; svg  
**Use for:** Section exits, 'old way' being discarded, memory fading.  
**Avoid for:** Entrances of key content (unless reversed deliberately).  
**Variations:** Grain blows sideways.; Reverse to assemble a card from noise.  
**Combines with:** U-FX-DOT-MATRIX-RESOLVE  
**Sources:** ffozk83r [2.9, 3.8]

## U-FX-HAND-DRAWN-MARK: A visible hand circles the key detail
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** A person is pointing this out to you personally.  
**Why it works:** A visible hand makes emphasis feel human and deliberate; the wobble and overshoot of the stroke read as hand-made, not UI.

**Sequence**
1. Pen hand slides in from the edge.
2. Stroke draws around the target with uneven speed, overshooting its start.
3. Hand exits.
4. Stroke stays.

**Timing:** duration_s: ~1.0; pacing: Stroke ~0.4 s with uneven speed; hand in/out ~0.3 s each.  
**Easing:** Hand travel C.land in, C.leave out; stroke progress follows the pen tip with a slight noise on speed.  
**Motion character:** Human, loose, quick.

**Build** (`HandMark`; props: target: {x,y,w,h}; at: frame; color: accent; hand: image src or null)
- Stroke path: ellipse around target with seeded radius noise and a 15-25 deg overshoot past the start.
- Draw via strokeDashoffset; progress p = progress(frame, at, 12) warped by a small noise1 term for uneven speed.
- Hand image positioned at getPointAtLength(p*L) offset to the pen tip; enters/exits along the edge vector.

**Needs:** Hand cut-out image (or skip the hand and keep only the wobbly stroke). · **Tools:** remotion; svg  
**Use for:** Creator explainers, personal intros, highlighting a figure or a detail in a screenshot.  
**Avoid for:** Corporate or premium-tech polish.  
**Variations:** Underline, arrow or tick instead of a circle.; Boil the finished stroke on twos.  
**Combines with:** U-FX-ON-TWOS-BOIL; U-FX-VERDICT-BAR  
**Sources:** cp8l3wqm [2.8, 3.6]

## U-FX-DOT-MATRIX-RESOLVE: Footage resolves out of an LED dot grid
*occasional · 1 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** A signal being received; the image is being computed into existence.  
**Why it works:** The low-resolution stage withholds detail and builds anticipation; the clean resolve is the payoff. Sampling the real footage keeps the dots meaningful, not decorative.

**Sequence**
1. Random dots spawn.
2. Density ramps to a full grid.
3. Grid samples the footage colours.
4. Hold as an LED image.
5. Cross-fade to clean footage.

**Timing:** duration_s: ~2.3; pacing: Spawn to full ~0.5 s; LED hold ~1 s; resolve ~0.8 s (measured).  
**Easing:** Spawn order by seeded random rank (linear); resolve cross-fade on inOut.sine.  
**Motion character:** Digital, precise, calm.

**Build** (`DotMatrixResolve`; props: src: image/video; cell: px per dot; at: frame; spawnFrames: number; holdFrames: number; resolveFrames: number)
- Precompute a tiny downsampled colour grid of the source (offline script or canvas read of a still frame).
- Dot i visible when frame >= at + rank_i * spawnFrames (rank from rand(i)).
- Draw dots as circles (radius ~0.4 cell) on a canvas or SVG.
- Resolve: cross-fade the source over the grid; optionally scale dots down to 0 as the image fades in.

**Needs:** Footage or image to sample; a low-res downsample of it. · **Tools:** remotion; svg  
**Use for:** Tech and AI explainers, outros with footage, section transitions into video.  
**Avoid for:** Warm or hand-made pieces.  
**Variations:** Dots fill along a direction (arrow).; Dots in a single brand colour only.; Reverse: image breaks into dots to exit.  
**Combines with:** U-FX-NOISE-DISSOLVE-EXIT  
**Sources:** abkgzgnl [4.07, 6.4]
