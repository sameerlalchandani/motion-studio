# STORY recipes (23)

## U-STORY-ODD-ONE-OUT-IN-CROWD: One lit or coloured figure in a uniform crowd
*signature · 2 clips · max craft 4 · complexity 3 · basis estimated*

**Communicates:** Stand out, be the different one, or 'this is you'.  
**Why it works:** Pop-out: a single difference in colour or brightness is found instantly regardless of how big the crowd is, so the message lands wordlessly in under a second and leaves room for one line of copy. A looping crowd holds attention without new content.

**Sequence**
1. Crowd establishes (rows fade up back to front, or walkers already looping)
2. Camera drifts or rolls toward a level, readable framing
3. Hero brightens or is revealed in colour
4. Camera settles near the hero; copy sits beside it; crowd keeps looping

**Timing:** duration_s: 2-3 establish, then hold as a loop; pacing: Opening hook or title card; slow, calm, single idea  
**Easing:** Camera on C.heavy for the settle, then C.drift breathing. Glow/brightness ramps on out.sine (opacity and colour never on springs). Walk cycles are linear loops.  
**Motion character:** Slow and even; motion comes from the ambient crowd, while the hero is calm and centred.

**Build** (`CrowdIsolation`; props: count: number of walkers; hero: index or position; mode: 'colour'|'light'; view: 'topdown3d'|'rows2d'; copy: ReactNode)
- Place walkers deterministically with rand(seed) per lane; position along lane = (frame * speed + phase) mod laneLength (frame-pure loop)
- 3D: Studio canvas with instanced meshes in a desaturated material; hero gets a full-colour material and an Environment tint pool behind it
- 2D: SVG rows with parallax offsets per depth; hero fill/glow ramps with tween(..., LIB['out.sine'])
- Camera: Camera keyframes rolling from tilted to level on C.heavy, then wiggle() at low amplitude for breath

**Needs:** Flat silhouette set or low-poly walkers with a walk loop; one hero asset; one accent colour. · **Tools:** remotion; r3f; svg  
**Use for:** Brand or personal positioning, recruitment, 'be different' hooks, title cards.  
**Avoid for:** Data-heavy content; pieces that need more than one message; crowds that must be diverse (identical silhouettes read as anonymous).  
**Variations:** Hero walks against the flow; Hero stops while others keep moving; Light spreads from the hero to neighbours; Hero is a real photo among flat silhouettes  
**Combines with:** U-STORY-MANY-TO-ONE  
**Sources:** vfbz0cr1 [0.3, 6.0], lgseqhue [0.3, 3.0]

## U-STORY-SHAPE-BECOMES-SPEAKER: A speech-bubble shape turns out to be the speaker
*signature · 1 clips · max craft 4 · complexity 3 · basis estimated*

**Communicates:** Here is what was said; and here is who said it, as a payoff.  
**Why it works:** One shape plays two roles: the viewer reads it as a speech bubble, then it reveals itself as a person. The twist rewards attention and makes the attribution memorable. The tail always points at the active line, which links the shape to the words.

**Sequence**
1. Dome rests at the bottom
2. Tail spike grows toward where line 1 will land
3. Line 1 swings in on a large arc and settles
4. Line 1 swings out; the tail slides to point at line 2 as it swings in
5. Dome reshapes into shoulders, a head ellipse pops up, the name line appears in the accent colour

**Timing:** duration_s: ~0.6 per line swing; ~0.7 morph; full piece ~4.5 + hold (measured hold windows); pacing: Quote or testimonial; 2-3 lines then the reveal  
**Easing:** Lines swing on an arc around a pivot below frame with C.land and slight motion blur; tail slides ahead of the text (anticipation) on C.whip; morph on LIB['inOut.cubic']; head pops on spring({response:0.35, damping:0.7}).  
**Motion character:** Follow-through: the tail leads and the text follows its swing; the morph is smooth and the head pop is the only bouncy moment.

**Build** (`BubbleToSpeaker`; props: lines: string[]; name: string; accent: colour token)
- Author dome-with-tail and shoulders as SVG paths with the same number of points; interpolate point-by-point (or use flubber) for the morph
- Tail x position animates toward each line's anchor 3-4 frames before the line arrives
- Lines rotate around a pivot ~1.5 frame heights below frame: rotate from 25deg to 0 on C.land, then 0 to -25deg on C.leave
- Head ellipse scales from 0 on springTo(..., {response:0.35, damping:0.7}); name line TextFx MaskRise

**Needs:** 2-3 short lines; one accent colour; a dome path and a shoulders path with matching point counts. · **Tools:** remotion; svg  
**Use for:** Testimonials, quotes, interview pull-outs, dialogue.  
**Avoid for:** Long quotes; pieces where the speaker must be photographic from the start.  
**Variations:** Bubble becomes a product silhouette; Two bubbles for a dialogue; Bubble becomes a logo mark  
**Combines with:** U-STORY-WINDUP-PAYOFF  
**Sources:** 84c8v7gg [0.7, 4.5]

## U-STORY-LITERAL-METAPHOR-FIGURES: One surreal cut-out figure literalises each copy beat
*signature · 1 clips · max craft 4 · complexity 2 · basis measured*

**Communicates:** Each line of copy as a single, memorable picture.  
**Why it works:** Surreal visual metaphors stop the scroll; a consistent monochrome print treatment unifies mismatched stock, and one accent colour ties it to the brand.

**Sequence**
1. Hard cut to the ground colour
2. Figure appears with a small push
3. Headline overlaps the figure
4. Cut on ~1 s to the next beat

**Timing:** duration_s: ~1 per beat (measured cuts); pacing: Rhythmic montage of copy beats  
**Easing:** Figure push 1 -> 1.04 on C.drift; headline TextFx Cut or MaskRise; beats are hard cuts.  
**Motion character:** Punchy cuts, nearly static figures with a small push.

**Build** (`MetaphorBeats`; props: beats: {figure, line}[]; accent: colour token)
- Sequence per beat, ~30 frames
- Apply a consistent halftone/threshold treatment to every figure (SVG filter or pre-processed)
- Figure scale tween on C.drift; headline enters at frame 2

**Needs:** Halftone-treated cut-outs (one per beat), a strong single accent colour. · **Tools:** remotion  
**Use for:** Announcements, social hooks, brand manifestos.  
**Avoid for:** Literal product demos; corporate-conservative tones.  
**Variations:** Figures animate with simple puppet rotations; Accent colour circles behind heads  
**Combines with:** U-STORY-RECURRING-MOTIF  
**Sources:** wwbgen31 [5.9, 9.2]

## U-STORY-PRESENTER-STEERS-BEATS: A presenter cut-out choreographs each point
*common · 4 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** A guide is walking you through: each move of the body marks a new point and shows you where to look.  
**Why it works:** Gaze and gesture are the strongest attention cues: viewers look where a body faces or points. Moving or re-posing the presenter changes the layout without a cut, so each point feels new but continuous.

**Sequence**
1. Presenter enters on one side; text appears on the side they face
2. On the next point the text clears first
3. Presenter slides (or hops) across and mirrors at the midpoint, or swaps to a new pose in place
4. New text appears on the newly faced side 3-6 frames after the body settles
5. Final beat: a pointing or offering pose aimed at the key line or the camera (CTA)

**Timing:** duration_s: 0.4-0.6 per slide; 1-2.5 per point; pacing: List reveals and intros; one body move per point, never moving while the viewer reads  
**Easing:** Body slides on C.heavy (slow push-off, decisive arrival). Mirror flip: scaleX through 0 over 3-4 frames on C.whip at the midpoint. Pose swaps are cuts. Labels pop on spring({response:0.3, damping:0.7}); text enters with TextFx MaskRise.  
**Motion character:** Weighted body move with a clean stop, followed by quick light text; text overlaps the end of the body move by a few frames.

**Build** (`PresenterBeats`; props: poses: Record<string,string> pose images; beats: {text, side:'left'|'right', pose}[]; slideFrames: number, default 16; beatFrames: number[] from the voiceover timeline)
- For each beat compute x with tween(frame, beatStart, slideFrames, xPrev, xSide, C.heavy)
- scaleX = side sign; when side changes, interpolate |scaleX| 1 -> 0 -> 1 around the slide midpoint with C.whip
- Pose image switches on the beat frame (cut)
- Text for the beat starts at beatStart + slideFrames + react(1) and uses TextFx MaskRise; previous text exits on C.leave before the slide
- Optional labels: pop with springTo(..., {response:0.3, damping:0.7}) at react(i) offsets around the pointer tip

**Needs:** Presenter cut-out in 1-4 poses (neutral, pointing, offering); optional pointer prop; 3-5 short lines. · **Tools:** remotion  
**Use for:** Coach or creator intros, educational list videos, Q-and-A hooks, CTAs with an offering gesture.  
**Avoid for:** Pieces without a presenter or mascot; very fast montages; mirrored flips when clothing carries text or logos (mirroring reverses them, use a second pose instead).  
**Variations:** Mascot hops with arc() instead of sliding; Pointer taps each label as it appears; Character steps aside to free space for an answer word; Each pose triggers a word highlight; Final content card rises over the whole set-up to say 'let's begin'  
**Combines with:** U-STORY-SEARCH-QUERY-CTA; U-STORY-BURST-SETTLES-ON-FACE  
**Sources:** tzowqji1 [1.4, 6.5], rdagk17r [0.2, 2.9], lnoqol7h [0.1, 3.5], 0t8qj6v9 [0.5, 3.8]

## U-STORY-MANY-TO-ONE: Abundance narrows to one survivor
*common · 3 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** 'Out of all of these, this one' or 'from everyone to you': selection and focus.  
**Why it works:** Showing the many first makes the choice feel earned; subtraction turns the survivor into the conclusion. Keeping the survivor on the same axis or slot as the crowd makes the narrowing feel inevitable rather than a new scene.

**Sequence**
1. Build the many with uneven stagger (react offsets)
2. Hold 0.4-0.8 s so the abundance registers
3. Remove all but one: drop, sink or disperse, with uneven offsets
4. Survivor moves to centre or rises on the same axis, optionally transformed
5. Context marks or the takeaway line pop beside it

**Timing:** duration_s: 2-4 total; removal ~0.5, recentre 0.5-0.8; pacing: Hook or section turn; works as the pivot from context to the point  
**Easing:** Entrances C.land with react(i); removals C.leave (accelerate out, never settle); survivor recentres on C.land or spring({response:0.5, damping:0.85}). Disperse variant: particles drift on C.drift with opacity on out.sine (no springs on opacity).  
**Motion character:** Busy, crowded build, then a clean decisive clear; survivor arrives with mild settle and no bounce.

**Build** (`ManyToOne`; props: items: ReactNode[]; keep: index of the survivor; removal: 'drop'|'sink'|'disperse'|'fade-grey'; layout: 'row'|'crowd'|'lines'; takeaway: optional ReactNode)
- Lay out items on a grid from layout; entrance y/opacity with tween(..., C.land) at react(i)
- At removeStart, each non-survivor animates out with tween(..., C.leave) at react(i, 0.6); 'sink' moves down out of frame, 'disperse' splits into seeded particles via rand()
- Survivor: x/y from slot to centre with springTo(..., {response:0.5, damping:0.85}); optional image swap to the 'transformed' version at the midpoint
- Takeaway pops at survivor settle + react(1)

**Needs:** 4-8 similar items and one clear survivor; matched style across items. · **Tools:** remotion; svg  
**Use for:** Product picks, 'from everyone to you' intros, key-takeaway endings, feature selection.  
**Avoid for:** Comparisons where the others must stay visible; content with no single answer.  
**Variations:** Others fade to grey instead of leaving; Survivor zooms to full frame; Crowd sinks and a different, personalised figure rises in the same spot; Lines strike through before vanishing; Reverse it to show scale (one becomes many)  
**Combines with:** U-STORY-ODD-ONE-OUT-IN-CROWD; U-STORY-SUBJECT-SWAP-STUTTER  
**Sources:** gjc39njy [1.5, 3.7], ljscm9fv [1.8, 4.4], c159utsp [1.97, 7.2]

## U-STORY-SUBJECT-SWAP-STUTTER: Rapid subject swaps inside a locked frame
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Range or inclusiveness: 'many looks, one person' or 'this is for everyone', said in about a second.  
**Why it works:** With position, scale and caption locked, the only thing that changes is the subject, so the eye reads the difference instead of tracking motion. Hard cuts at a steady 7-9 frame rhythm act like a flip-book and make a beat-friendly hook.

**Sequence**
1. Lock the frame: subject rect, caption and accent block positions are fixed for the whole beat
2. Swap the subject image on a hard cut every 7-9 frames (4-8 swaps)
3. While swaps run, build the layout around it (accent block rises, hairlines draw, name slides in)
4. Final subject holds at least 1 s and scales up ~3 % to mark the landing

**Timing:** duration_s: 1.0-1.5 for the swap run, then a 1 s+ hold; pacing: Opening hook or intro card; swaps at 0.25-0.3 s each; optionally decelerate the last 2-3 swaps  
**Easing:** Swaps are cuts (no easing). Surrounding layout enters on C.land; the final 3 % scale settles on spring({response:0.5, damping:1}). For a decelerating run, space swap times with LIB['ramp.slowDown'].  
**Motion character:** Staccato, mechanical rhythm in the subject against calm, settled layout motion; no overshoot on the subject itself.

**Build** (`SwapStutter`; props: images: string[] pre-aligned stills; rect: {x,y,w,h} locked frame; swapFrames: number, default 8; decelerate: boolean: stretch the last swaps; holdFrames: number for the final look)
- Precompute cumulative swap start frames (constant, or eased with LIB['ramp.slowDown'] when decelerate)
- index = last start <= frame; render only images[index] inside the locked rect (preload all with <Img> to avoid flashes)
- Layout layers animate independently with tween(..., C.land) and react(i) offsets
- Final image: scale = springTo(frame, lastStart, 1, 1.03, {response:0.5, damping:1})

**Needs:** 4-8 photos of one person (or several people) aligned to the same eye line and shoulder width; cut-outs if a backdrop builds behind. · **Tools:** remotion  
**Use for:** Personal intros, team/community cards, 'for everyone' product claims, fashion or range showcases.  
**Avoid for:** Subjects that cannot be shot in matched framing; serious or calm pieces where flicker reads as noise; photosensitive audiences if contrast between swaps is extreme.  
**Variations:** Background colour swaps in sync with the subject; Swaps slow to a stop on the final look; Box colour changes per person; Swap only clothing layer on a single body cut-out  
**Combines with:** U-STORY-PRESENTER-STEERS-BEATS; U-STORY-MANY-TO-ONE  
**Sources:** 0tc4y79j [0.1, 1.5], yvu0ekaw [4.8, 6.0]

## U-STORY-PATH-RIDE-STEPS: Camera rides a drawn line through the steps
*occasional · 2 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** The steps form one journey, or the problem leads to the solution.  
**Why it works:** One continuous line ties separate points into a sequence, so a list never feels like slides. The leading dot gives the eye a single target, and following it keeps the scale readable even in portrait.

**Sequence**
1. Dot enters drawing the stroke behind it
2. Camera tracks the dot so it stays near a fixed screen anchor
3. At each bend the dot slows and a step label staggers in beside it
4. Earlier labels leave with the camera move
5. The path ends at a goal (arrow, answer element or final step) which holds

**Timing:** duration_s: ~1.4 per step; scroll legs ~0.9; pacing: Process steps or problem-to-solution transitions; 3-5 stops  
**Easing:** Path progress per leg on LIB['inOut.sine'] so the dot slows where labels land. Camera follows with drag() lag of a few px for follow-through. Labels use TextFx TrackIn or a per-letter stagger with C.reveal.  
**Motion character:** Smooth, continuous, gliding; slight camera lag behind the dot; no hard stops.

**Build** (`PathRide`; props: d: SVG path string; stops: {at:0..1, label}[]; legFrames: number per leg; anchor: {x,y} screen anchor for the dot)
- Precompute a length lookup table for the path (SVGPathElement.getPointAtLength at build time, or add @remotion/paths)
- progress = piecewise: for leg i use tween(frame, legStart_i, legFrames, stops[i].at, stops[i+1].at, LIB['inOut.sine'])
- Stroke: strokeDasharray = L, strokeDashoffset = L * (1 - progress); dot at the sampled point
- World translate = anchor - point, offset by drag(frame, legStart, legFrames, lagPx) for follow-through
- Label i enters at legEnd_i with TextFx TrackIn; exits naturally as the world scrolls

**Needs:** One SVG path designed around the stops; 3-5 short labels. · **Tools:** remotion; svg  
**Use for:** Process steps, roadmaps, financial plans, problem-to-solution hooks.  
**Avoid for:** Non-sequential content; more than 6 stops (too long a ride); dense labels.  
**Variations:** Line becomes a price chart; Nodes drop pins at each stop; Vertical path for portrait scroll; Path in brand colour drawn ahead of the camera; End on a pull-back to the whole path  
**Combines with:** U-STORY-PULL-BACK-TO-WHOLE; U-STORY-FIXED-READ-POINT-TIMELINE  
**Sources:** 99fwv53b [4.2, 9.2], 0xdw3f3n [4.2, 6.6]

## U-STORY-PULL-BACK-TO-WHOLE: Tracked close, then pull back to the whole
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Here is the whole picture: a summary or the destination after the details.  
**Why it works:** Close tracking hides the overall shape, so the pull-back gives a closure moment where the parts become one figure. Leaving headroom for the summary line makes the reveal and the conclusion one beat. Enlarging the final element reads as 'goal' without a label.

**Sequence**
1. Last tracked element settles
2. Short beat (~0.2 s)
3. Camera scales out to fit the whole result with headroom
4. Destination node is larger or starts a gentle pulse
5. Headline fades or rises in the headroom; small mark below

**Timing:** duration_s: pull-back 0.5-1.0; headline ~0.8 starting at ~70 % of the pull-back; pacing: Ends a tracked sequence; the summary beat of a list or process  
**Easing:** Pull-back on C.heavy (slow push-off, decisive arrival). Headline TextFx MaskRise with C.reveal. Destination pulse via scale tween on LIB['inOut.sine'] looping.  
**Motion character:** Weighty, single camera move with a firm stop; text arrives light after it.

**Build** (`PullBackReveal`; props: bounds: {x,y,w,h} of the whole result; headroom: 0..0.4 share of frame height; headline: ReactNode; goalIndex: optional emphasised node)
- Use Camera keyframes: tracking keys first, then a final key at scale = min(stageW / bounds.w, stageH * (1 - headroom) / bounds.h)
- Ease the final key with C.heavy over 15-30 frames
- Goal node scale 1.4-1.6x of the others; optional pulse
- Headline: TextFx MaskRise starting at pullStart + 0.7 * pullFrames

**Needs:** A layout that reads at both scales; known bounds of the whole result. · **Tools:** remotion  
**Use for:** End of a process ride, domino or chain reactions, roadmaps, list summaries.  
**Avoid for:** Sequences where the whole is visually messy; tiny details that become unreadable when small.  
**Variations:** Final node glows or pulses after the pull-back; A time axis appears on the pull-back; Reverse: start wide, punch in on one part  
**Combines with:** U-STORY-PATH-RIDE-STEPS; U-STORY-ZOOM-OUT-REVERSES-MEANING; U-STORY-CLUE-CLOSEUPS-THEN-WIDE  
**Sources:** jduqxkn4 [6.9, 8.4], 8u6jik4g [7.47, 8.0]

## U-STORY-SEARCH-QUERY-CTA: Call to action framed as a search
*occasional · 2 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** You were already looking for this; here is the answer and the one action to take.  
**Why it works:** Search UI is instantly familiar, so the instruction reads as something the viewer can copy. Framing the creator as the result positions them as the answer to a question already in the viewer's head.

**Sequence**
1. Empty search bar appears
2. Query or keyword types in
3. Cursor clicks send (or the view pulls back to a page)
4. Result row: avatar and name, then the CTA line types

**Timing:** duration_s: ~2-4 total; typing ~1; pacing: Outro CTA or hook opener  
**Easing:** Bar enters on C.land; typing via TextFx TypeOn at a steady rate; click is a 2-frame scale dip to 0.95 and back on C.whip; result row C.land.  
**Motion character:** Light, UI-like, crisp; small click feedback.

**Build** (`SearchCTA`; props: query: string; result: {avatar, name, cta}; mode: 'send'|'result')
- Pill enters with tween(..., C.land)
- TypeOn the query
- mode 'send': cursor arc() to the button, click scale dip
- mode 'result': pull back with Camera then result row enters at react(i)

**Needs:** Generic search UI (no real brands), avatar, short keyword or question. · **Tools:** remotion  
**Use for:** Comment-to-get CTAs, creator outros, 'looking for X?' hooks.  
**Avoid for:** Premium or cinematic tones; content where a real search brand would be implied (keep the UI generic).  
**Variations:** Keyword highlighted with a marker; Comment bubble instead of a search bar; Autocomplete suggestions list the offer; Result card with a thumbnail  
**Combines with:** U-STORY-PRESENTER-STEERS-BEATS  
**Sources:** jfo8lct5 [0.1, 4.0], 1qnxm1xc [3.1, 5.3]

## U-STORY-MOSAIC-TEASE-RESOLVE: Pixelated tease, staggered resolve
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Something is coming (tease), then here it is (payoff).  
**Why it works:** Mosaic is a universal 'hidden' cue, so it creates curiosity without words; resolving items one at a time gives each its own landing.

**Sequence**
1. Mosaic tiles pop in with overshoot, ~0.3 s apart
2. Hold unreadable
3. (later) Centre item resolves and its label types
4. Next items resolve ~1 s apart
5. Hold on the clear row

**Timing:** duration_s: pops ~0.2; each resolve 0.2-0.3; beats ~1.1 apart; pacing: Tease in the hook, resolve later as the payoff  
**Easing:** Pops on spring({response:0.3, damping:0.65}); de-pixelate block size stepped down over 6-8 frames (C.whip).  
**Motion character:** Snappy pops; resolves as quick snaps rather than fades.

**Build** (`MosaicTease`; props: items: {img,label}[]; order: number[] resolve order; beatFrames: number)
- Pixelate by drawing each image to a small canvas (w/block) and scaling up with imageSmoothing off; block derived from frame
- Tile pops via springTo at react(i)
- Resolve: block steps 32 -> 16 -> 8 -> 1 over ~7 frames
- Label TypeOn at resolve end

**Needs:** Item images; a pixelate effect (canvas downsample or SVG filter). · **Tools:** remotion  
**Use for:** Launch teasers, feature lists, lineup reveals.  
**Avoid for:** Content where the hidden items are not worth the wait.  
**Variations:** Blur instead of mosaic; Silhouettes first; Resolve on beat hits; Ranked order left to right  
**Combines with:** U-STORY-FLIP-ONE-OF-THREE  
**Sources:** 8vbwclco [2.7, 3.6], gpcobsrt [1.8, 4.3]

## U-STORY-ALARM-COLOUR-BEAT: One element turns alarm colour as the problem is named
*occasional · 2 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Something is wrong here; then, optionally, here is the fix.  
**Why it works:** A single warning-coloured element is the cheapest possible problem signal; keeping everything else neutral makes it impossible to miss. Speech-paced captions read like spoken words so the beat works muted.

**Sequence**
1. Neutral subject in place
2. Caption states the subject
3. Red element draws or tint spreads; number appears
4. Caption escalates
5. Optional: final caption offers the fix and the element flips to green

**Timing:** duration_s: ~0.8 for a tint flip; 0.5-1 per caption; pacing: Hook opener; problem beat before the solution  
**Easing:** Captions swap as cuts; red line draws on C.land; tint ramps on out.sine over ~6 frames (no springs on colour).  
**Motion character:** Quick and blunt; motion is minimal, colour does the work.

**Build** (`AlarmBeat`; props: captions: {text, at}[]; alarm: 'line'|'tint'; fixAt: optional frame where it flips to green)
- Captions: render the caption whose at <= frame (cut swaps)
- Line: strokeDashoffset on C.land; tint: overlay opacity on LIB['out.sine']
- Fix flip: interpolate colour red -> green and reverse the line direction

**Needs:** One subject, one tintable element or trend line, 4-6 short phrases. · **Tools:** remotion; svg  
**Use for:** Problem-solution hooks, warnings, finance or health stats.  
**Avoid for:** Brand palettes where red is the main colour; pieces needing nuance.  
**Variations:** Line turns green and reverses on the fix line; Number counts down live; Green success flip  
**Combines with:** U-STORY-NUMBER-THEN-CONTEXT; U-STORY-ZOOM-OUT-REVERSES-MEANING  
**Sources:** 1g7g5mj4 [0.5, 5.0], qos83if0 [3.0, 3.8]

## U-STORY-WINDUP-PAYOFF: Long wind-up, then a payoff that deflates or detonates
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Something big is about to happen; then a surprising (comic) or satisfying (explosive) resolution that carries the title.  
**Why it works:** A visible promise (looming object, burning fuse) creates tension; a brief pause before the payoff sharpens it. Deflating the expectation is comic misdirection that makes the title memorable; fulfilling it makes the blast feel caused rather than random.

**Sequence**
1. Object slowly enlarges or the fuse runs
2. Brief pause or sputter at the peak (anticipation)
3. Snap: small recoil or hard cut
4. Payoff fires with overshoot: tiny flag on a rod, or a burst that fills the frame
5. Payoff settles (flag sways) and the title reads

**Timing:** duration_s: build 0.5-3.5, pause 0.2-0.4, pop ~0.5, settle/sway ~1.3; pacing: Title card or hook-to-content transition  
**Easing:** Build on C.heavy (slow, inevitable); pause is a hold; recoil via anticipate(); rod shoots out with withBounce(C.leave, 0.5); flag sway via wiggle() decaying; blast scale on LIB['out.expo'].  
**Motion character:** Slow, ominous build then a sudden, light snap with overshoot; comic timing lives in the pause length.

**Build** (`WindupPayoff`; props: object: ReactNode; outputPoint: {x,y}; payoff: 'flag'|'burst'; title: string; buildFrames: number; pauseFrames: number)
- Object scale 1 -> 1.25 over buildFrames on C.heavy
- Hold pauseFrames, then anticipate() a small backward recoil
- Flag: rod length from 0 to L with withBounce(C.leave, 0.5); flag rotation = wiggle(frame, {r: 6}) fading out
- Burst: radial particles via rand(seed) and a white overlay ramping on LIB['out.expo']

**Needs:** An object with an output point; flag/banner or burst asset. · **Tools:** remotion  
**Use for:** Title cards, playful history or documentary intros, hype transitions.  
**Avoid for:** Serious subjects where a weapon or blast is inappropriate; replace with neutral objects (cannon of confetti, box with a sign).  
**Variations:** Cannon pops a banner; Box springs a sign; Fuse runs to a logo; Confetti instead of fire  
**Combines with:** U-STORY-SHAPE-BECOMES-SPEAKER  
**Sources:** z7jyb7a5 [0.4, 6.0], obifprqq [1.4, 3.3]

## U-STORY-BURST-SETTLES-ON-FACE: Visual burst resolves on one human face
*occasional · 2 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Lots is going on; here is how to feel about it, or here is the answer.  
**Why it works:** A burst raises curiosity fast; the sudden settle after rapid motion stops the scroll. A face tells the viewer how to feel, and defocusing the pile hands all attention to the person.

**Sequence**
1. 3-5 context shots or cards arrive in under 0.6 s each
2. Optional: question marks pop at the edges
3. Pile defocuses (rack focus) or a hard cut lands on the portrait
4. Portrait holds with a slow push-in
5. Headline wipes in above

**Timing:** duration_s: burst ~1.7-2.5; hold ~1.6 (measured cuts); pacing: Hook opener; the settle is the stop  
**Easing:** Cards fly in on C.land at react(i, 0.5) with alternating tilt; defocus blur ramps on out.sine; portrait rise on C.land; push-in on C.drift; headline TextFx Wipe.  
**Motion character:** Frantic, stepped (can animate on twos), then a sudden calm hold.

**Build** (`BurstToFace`; props: burst: media[]; face: media; headline: string; mode: 'cuts'|'pile')
- 'cuts': Sequence each burst item for 10-18 frames
- 'pile': cards enter from depth with scale 1.4 -> 1 and rotate +/-8deg on C.land at react(i, 0.5); question marks pop with spring({response:0.3, damping:0.6})
- Defocus the pile with CSS blur ramping 0 -> 10px
- Face rises from below on C.land, then scale 1 -> 1.04 on C.drift; headline Wipe after landing

**Needs:** 3-5 context images or clips; one expressive portrait or cut-out. · **Tools:** remotion  
**Use for:** Social hooks, reaction-led stories, creator intros.  
**Avoid for:** Brand pieces without a human; slow premium tones.  
**Variations:** Freeze-frame on the face; Zoom-snap on the eyes; Images are headlines; Figure is a product; Silhouette first, then colour  
**Combines with:** U-STORY-PRESENTER-STEERS-BEATS; U-STORY-KEYWORD-ACROSS-SOURCES  
**Sources:** cf1fhml4 [0.0, 4.1], 8yz63ayc [0.1, 1.8]

## U-STORY-ZOOM-OUT-REVERSES-MEANING: Pull-out turns a dip into a blip
*occasional · 1 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Perspective changes the story: the same data, seen wider, says the opposite.  
**Why it works:** The viewer commits to the first reading, then the reframe overturns it on screen, which literally shows a change of perspective. The caption rewrite names the new reading so the reversal lands.

**Sequence**
1. Tight frame; red down segment draws
2. Downbeat caption holds
3. Line turns up and changes colour
4. Frame pulls back to reveal the long history on both sides
5. Upbeat caption replaces the first

**Timing:** duration_s: phase 1 ~2.3; turn + pull-back ~0.9 (measured); pacing: Hook or testimonial reframe; the turn is the beat  
**Easing:** Line draw linear-ish with C.land at its end; pull-back on LIB['inOut.cubic'] (measured as ease-in-out); caption swap with TextFx Wipe or Cut.  
**Motion character:** Calm, then a single smooth reframe; no overshoot.

**Build** (`ZoomOutReframe`; props: series: number[]; dipRange: [i0,i1]; captions: [before, after])
- Render the full series as an SVG path; scale/translate a group so dipRange fills the frame
- Draw the dip with strokeDashoffset; switch stroke colour at the turn
- Animate the group transform to identity with tween(..., LIB['inOut.cubic'])
- Swap captions with TextFx at the end of the pull-back

**Needs:** One long series with a real local dip. · **Tools:** remotion; svg  
**Use for:** Investing or long-term mindset messages, testimonials, 'zoom out' arguments.  
**Avoid for:** Data where the wider view does not actually reverse the reading (would be misleading).  
**Variations:** Reverse: zoom out to show a rise was a blip in a crash; Add a time axis that appears on pull-back  
**Combines with:** U-STORY-PULL-BACK-TO-WHOLE; U-STORY-ALARM-COLOUR-BEAT  
**Sources:** 29xr66ck [0.1, 3.33]

## U-STORY-CLUE-CLOSEUPS-THEN-WIDE: Clue close-ups before the connected wide
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** There is a hidden connection; piece it together.  
**Why it works:** Withholding the wide shot makes viewers assemble the picture themselves, so the final reveal pays off curiosity they built.

**Sequence**
1. Close-up of item A with a string leaving frame
2. Cut to item B
3. Cut to item C
4. Short flash to the wide; board settles

**Timing:** duration_s: close-ups 1.3-1.6 each with slow drift; flash ~0.15; pacing: Intro or hook; 3-4 close-ups then the wide  
**Easing:** Close-up drift on C.drift; the wide settles with a small scale from 1.03 to 1 on C.land.  
**Motion character:** Slow, investigative drift, then one sharp reveal.

**Build** (`ClueBoard`; props: board: ReactNode at full size; closeups: {x,y,scale}[] crops; shotFrames: number)
- Render the board once; each shot is a Camera key on the same board (scale + translate)
- Drift within each shot with tween(..., C.drift)
- Flash: a 4-frame white overlay before the wide
- Optional: strings draw on in the wide with strokeDashoffset

**Needs:** One large board layout that can be cropped at high resolution. · **Tools:** remotion  
**Use for:** Documentary intros, mystery or 'how it's connected' stories.  
**Avoid for:** Content without real connections; fast product spots.  
**Variations:** Strings draw on in the wide; Each close-up adds a caption  
**Combines with:** U-STORY-PULL-BACK-TO-WHOLE  
**Sources:** tx4l5r70 [2.0, 7.4]

## U-STORY-NUMBER-THEN-CONTEXT: Number alone first, then context dimmed under the line
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** This number matters; here is what it means.  
**Why it works:** A lone number grabs attention without competition; the footage then adds context but dims once the caption lands so it never fights the words.

**Sequence**
1. Figure types on and holds
2. Figure blurs out
3. Footage card flips or rises in
4. Caption types across the card
5. Card dims

**Timing:** duration_s: ~1.3 per beat; transitions ~0.4; pacing: Stat hook  
**Easing:** Figure TextFx TypeOn; blur-out on C.leave; card on C.land; dim to ~50 % brightness on out.sine.  
**Motion character:** Deliberate, three clear beats.

**Build** (`StatThenContext`; props: figure: string; clip: video src; caption: string)
- Figure TypeOn, then filter blur 0 -> 12px with opacity out on C.leave
- Card enters with a rotateY flip or rise on C.land
- Caption TypeOn; dim overlay ramps after caption end

**Needs:** One figure, one clip, one caption. · **Tools:** remotion  
**Use for:** Stat-led hooks, news-style explainers.  
**Avoid for:** Several numbers at once.  
**Variations:** Figure counts up instead of typing; Card slides up from the bottom  
**Combines with:** U-STORY-ALARM-COLOUR-BEAT  
**Sources:** b7pqdexy [0.1, 3.9]

## U-STORY-BODY-COUNT-TO-LIST: Counting on fingers becomes the numbered list
*occasional · 1 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Only five steps: small, countable, graspable.  
**Why it works:** The body metaphor makes the count feel small and human; carrying the badges from the hand into the list keeps the count continuous.

**Sequence**
1. Punch in to each fingertip
2. Badge outline draws, numeral fades in
3. Pull back to show all five
4. Hand recedes; badges glide into a column
5. Labels fade in beside each number

**Timing:** duration_s: ~1 per fingertip; regroup ~1.5; pacing: List intro  
**Easing:** Punch-ins on C.heavy; badge outlines strokeDashoffset on C.land; regroup with arc() per badge at react(i) offsets.  
**Motion character:** Methodical, one beat per finger, then a fluid regroup.

**Build** (`FingerCount`; props: hand: image; tips: {x,y}[5]; labels: string[5])
- Camera keys punch to each tip
- Badges drawn at tips
- Regroup: each badge travels with arc() to its list slot, start offset react(i)
- Labels TextFx TrackIn

**Needs:** Clean hand cut-out; exactly five steps. · **Tools:** remotion; svg  
**Use for:** Five-step guides, checklists.  
**Avoid for:** Lists that are not 5 (or 10 with two hands).  
**Variations:** Fingers fold as each step completes; Two hands for ten items  
**Combines with:** U-STORY-PATH-RIDE-STEPS  
**Sources:** 1i0gs6zm [2.3, 9.6]

## U-STORY-COMIC-CONFLICT-CLOUD: Two rivals collapse into a cartoon fight cloud
*occasional · 1 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** These two are in conflict; a comparison or rivalry.  
**Why it works:** The fight cloud is universally understood comic shorthand; keeping the faces makes it about specific people or brands.

**Sequence**
1. Character A pops in
2. Pull back; character B pops in; A points
3. Hit: cloud bursts and replaces both bodies
4. Faces bob on top; stars flick out; loop

**Timing:** duration_s: pops ~0.2; cloud loop period ~0.5; pacing: Comparison hook  
**Easing:** Pops spring({response:0.3, damping:0.6}); cloud boil is a looping frame cycle; faces bob with wiggle().  
**Motion character:** Bouncy, cartoony, looping.

**Build** (`FightCloud`; props: a: face img; b: face img)
- Pops with springTo
- Cloud: 4-6 drawn frames cycled with frame % n
- Faces positioned on the cloud with wiggle offsets; stars via rand() bursts

**Needs:** Two cut-outs, face images, a cloud loop asset. · **Tools:** remotion  
**Use for:** Comparisons, rivalries, playful debates.  
**Avoid for:** Serious or corporate comparisons.  
**Variations:** Winner pops out of the cloud; Cloud in brand colours  
**Combines with:** U-STORY-BURST-SETTLES-ON-FACE  
**Sources:** rsamnwid [0.8, 9.1]

## U-STORY-POV-SEARCH-MASK: Binocular point-of-view search
*occasional · 1 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** We are looking for something; you find it with us.  
**Why it works:** The twin-circle mask is instantly read as searching, and the point of view makes the viewer do the finding.

**Sequence**
1. Character raises binoculars
2. Match cut to the twin-circle POV
3. POV pans; targets pop up in the lenses
4. Cut back to wide
5. Found targets pop into a row

**Timing:** duration_s: POV ~3 with 2-3 pops; end pops ~0.3 apart; pacing: Hook or 'looking for X' setup  
**Easing:** POV pan on C.drift with brief holds; target pops spring({response:0.3, damping:0.65}).  
**Motion character:** Playful, searching, then satisfying pops.

**Build** (`PovSearch`; props: backdrop: ReactNode; targets: {img, x, y}[])
- Mask: SVG clipPath of two circles
- Pan the backdrop under the mask with tween(..., C.drift) between hold points
- Targets pop when the mask centre passes them

**Needs:** Seeker figure, backdrop, 1-3 target cut-outs. · **Tools:** remotion; svg  
**Use for:** Hiring, 'looking for' hooks, product-finding stories.  
**Avoid for:** Premium minimal tones.  
**Variations:** Telescope single circle; Magnifying glass over a UI; Scope crosshair  
**Combines with:** U-STORY-MANY-TO-ONE  
**Sources:** 9nyek4wv [2.3, 8.3]

## U-STORY-RECURRING-MOTIF: One accent shape stitches the chapters together
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** These separate chapters are one designed story.  
**Why it works:** Viewers track a repeated shape subconsciously, so cuts feel connected; letting the motif grow into the next backing doubles as a transition.

**Sequence**
1. Chapter 1: disc halo behind the subject
2. Connector phrase on plain ground
3. Small dot appears and grows into the next backing disc
4. Later chapter: the same disc behind the product

**Timing:** duration_s: dot-to-disc ~0.6; pacing: Across a whole multi-chapter piece  
**Easing:** Dot growth on C.land; scale matched to the next subject's halo so it lands exactly.  
**Motion character:** Calm, consistent, the motif never bounces.

**Build** (`MotifCarry`; props: shape: ReactNode; stations: {frame, x, y, r}[])
- One absolutely positioned shape outside the chapter Sequences
- Between stations tween x, y, r on C.land
- Chapter content renders above it

**Needs:** One accent shape used consistently. · **Tools:** remotion  
**Use for:** Documentaries, brand histories, multi-chapter explainers.  
**Avoid for:** Single-beat clips.  
**Variations:** Motif changes colour per era; Motif becomes a progress marker  
**Combines with:** U-STORY-LITERAL-METAPHOR-FIGURES  
**Sources:** ky5pwo12 [0.0, 16.9]

## U-STORY-KEYWORD-ACROSS-SOURCES: Same keyword highlighted across a montage of pages
*occasional · 1 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Everyone is talking about this.  
**Why it works:** Repetition across sources signals importance faster than narration; keeping the word at the same screen spot makes it read across cuts.

**Sequence**
1. Shot 1: highlight swipes on the word
2. Blur cut
3. Shot 2: word already highlighted in a new layout
4. Repeat 2-3 more

**Timing:** duration_s: ~0.7-1.4 per shot (measured cuts); pacing: Hook or documentary intro; shots can accelerate  
**Easing:** Highlight wipe on C.reveal; drift on C.drift; blur cuts ~4 frames.  
**Motion character:** Brisk, drifting, rhythmic.

**Build** (`KeywordMontage`; props: pages: ReactNode[]; anchor: {x,y} keyword position)
- Each page positioned so its keyword sits at anchor
- Highlight rect scaleX on C.reveal in shot 1 only
- Scene blur dissolve (Camera Scene) between shots

**Needs:** 3+ original page layouts sharing the keyword. · **Tools:** remotion  
**Use for:** News hooks, trends, 'everyone says' claims.  
**Avoid for:** Claims without real sources (do not fake publications).  
**Variations:** Pages stack on top of each other; Shots accelerate; Final shot zooms into the word  
**Combines with:** U-STORY-BURST-SETTLES-ON-FACE  
**Sources:** 7lmv4rft [0.0, 4.2]

## U-STORY-FLIP-ONE-OF-THREE: Flip one of three cards, then punch in
*occasional · 1 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** A choice was made; here is the reveal.  
**Why it works:** Three hidden options set up a choice; flipping only one plus a hard punch-in delivers a mini reveal without explanation.

**Sequence**
1. Cards dealt into a row
2. Short hold
3. Centre card turns edge-on, then face-up
4. ~0.25 s hold
5. Hard cut to close-up

**Timing:** duration_s: flip ~0.25; punch on a cut (measured); pacing: Hook opener or stat reveal  
**Easing:** Deal on C.land at react(i); flip rotateY on C.whip; punch is a cut.  
**Motion character:** Snappy, decisive, game-like.

**Build** (`FlipOneOfThree`; props: back: ReactNode; face: ReactNode; index: which card flips)
- Deal with tween(..., C.land) at react(i)
- rotateY 0 -> 180deg on C.whip with backface-visibility hidden
- Sequence cut to the close-up

**Needs:** Card back and face art. · **Tools:** remotion  
**Use for:** Reveals, picks, stat hooks.  
**Avoid for:** Content with no choice or surprise.  
**Variations:** Flip all three in sequence; Zoom continuously instead of cutting  
**Combines with:** U-STORY-MOSAIC-TEASE-RESOLVE  
**Sources:** 42d1wdbj [0.4, 2.9]

## U-STORY-FIXED-READ-POINT-TIMELINE: Timeline scrolls stop to stop under a fixed read point
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Time passes in steps; each stop is a chapter.  
**Why it works:** A fixed read position means the eye never hunts, and the scroll itself says time has passed.

**Sequence**
1. Year A dot and caption
2. Hold
3. Scroll one stop
4. Year B dot and media card settle

**Timing:** duration_s: ~0.5 per scroll; pacing: Timelines and history intros  
**Easing:** Scroll on LIB['inOut.cubic'] (or C.whip for snappier); card settle on C.land.  
**Motion character:** Even, stepwise, tidy.

**Build** (`StopScrollTimeline`; props: stops: {label, media}[]; anchorY: screen y of the read point; stopFrames: number)
- World y = anchorY - stopY[i] interpolated per stop with tween
- Dot and card for the active stop enter at scroll end + react(1)
- Optional progress fill along the line

**Needs:** List of dated stops. · **Tools:** remotion; svg  
**Use for:** Company histories, personal timelines.  
**Avoid for:** Many stops (>6) in a short clip.  
**Variations:** Horizontal timeline for landscape; Progress fill along the line  
**Combines with:** U-STORY-PATH-RIDE-STEPS  
**Sources:** 8g3gtn89 [2.1, 3.8]
