# DIA recipes (32)

## U-DIA-SOURCE-TO-DESTINATION-LINK: Source makes room, a connector draws, the destination lands on arrival
*signature · 8 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** A leads to B: this causes, links to or becomes that.  
**Why it works:** The destination appears exactly when the line touches it, so cause and effect are fused in one beat; moving the source aside first tells the viewer something else is coming and where to look.

**Sequence**
1. Source holds centre-frame
2. Source shrinks/slides aside (or the whole frame reframes) to open space
3. Connector draws from the source edge
4. Destination pops, fades or scales in at the exact frame the tip arrives
5. Optional: payload builds at the destination (cards pile in on a diagonal offset)
6. Optional idle: the linked pair breathes slowly while held

**Timing:** duration_s: 0.8-2.0 total; pacing: Reframe 0.5-0.6 s, draw 0.6-1.3 s, pop 0.2-0.3 s. One link per idea; chain several with U-DIA-CAMERA-TOURS-CHAIN-THEN-WIDE.  
**Easing:** Reframe C.heavy; connector LIB['inOut.quad'] for hand-drawn or C.land for clean lines; destination pop spring({response:0.35, damping:0.6}) or withBounce(C.land, 0.3).  
**Motion character:** Two-beat: a weighty shift, then a quick line with a bouncy landing. The colour of the line can blend from source colour to destination colour as it travels.

**Build** (`LinkPop`; props: from: ReactNode; to: ReactNode; path: 'straight'|'arc'|'loop'|'wobble'; colorFrom: token; colorTo: token; payload: optional ReactNode[] stacked at the destination)
- Tween the source's x/scale aside with C.heavy over 0.5 s.
- Path from source edge to destination centre; for 'wobble' add noise1-based offsets baked per point (seeded, frame-independent shape). Draw strokes with @remotion/paths (evolvePath / getLength) so strokeDashoffset is a pure function of frame; for dashed lines animate a clip/mask along the path instead of the dash offset so dashes do not crawl.
- Interpolate stroke colour between colorFrom and colorTo by draw progress.
- Destination scale via springTo starting at the frame where draw progress hits 1.
- Payload cards: stagger by react(i), each offset diagonally, spring with light overshoot.
- Optional idle breathe: scale 1 +/- 0.015 on a 2.4 s sine after the build.

**Needs:** Two elements and a short connector. · **Tools:** remotion; svg  
**Use for:** Cause-effect, 'this goes to there', linking content to a channel or platform, before-to-after, simple two-node relations.  
**Avoid for:** Many-to-many relations; anything where the destination must be visible before the link is explained.  
**Variations:** Hand-drawn wobbly arrow, destination pops as the arrowhead lands; Loop in the connector for a playful tone; Destination is a stack of cards that pile in behind each other; Empty rings draw around both labels first, then the dashed link appears, then the pair breathes; Each node carries a small media card that pops with it  
**Combines with:** U-DIA-CAMERA-TOURS-CHAIN-THEN-WIDE; U-DIA-CAMERA-CHASES-DRAWING-TIP  
**Sources:** 42d1wdbj [3.8, 5.2], lpge2i70 [1.5, 3.3], 1b38fpyq [0.0, 1.4], wj4r42cg [3.5, 4.3]

## U-DIA-CAMERA-CHASES-DRAWING-TIP: Camera chases the tip of a drawing line to the next idea
*signature · 5 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Follow this thought: one idea leads physically to the next.  
**Why it works:** Keeping the growing tip near frame centre turns a static diagram into a journey; the destination stays hidden until the line reaches it, giving each node a small reveal. The final pull-back pays off with the whole route at once.

**Sequence**
1. Start node appears close-up
2. Stroke begins drawing; camera starts following with a slight lag
3. Tip arrives at the next node; text appears beside each passed segment
4. Repeat or split into branches at the end
5. Camera pulls back to reveal the whole route; a closing stroke can complete a loop/infinity shape during the pull-back

**Timing:** duration_s: draw 0.5-1.7 per segment; pull-back 0.5-3; pacing: Draw and camera share one eased progress so they arrive together; hold 0.3-0.5 s on each node.  
**Easing:** Shared progress LIB['inOut.cubic']; camera offset via drag() so it trails the tip by a few frames; pull-back C.heavy.  
**Motion character:** Smooth, continuous travel with camera inertia; nothing pops hard. Loops in the stroke add play without breaking flow.

**Build** (`TipChaseDiagram`; props: path: SVG path d in world coords; nodes: {at: 0-1 along path, label}[]; segments: draw ranges per beat; finalFrame: world rect for the pull-back)
- Compute draw progress p(frame) per segment with LIB['inOut.cubic'].
- Get the tip with getPointAtLength(path, p*len) from @remotion/paths.
- Camera centre = drag(tip) (lag 2-4 frames) clamped inside world bounds; apply as a translate on the world group.
- Reveal node labels when p passes their 'at' value.
- Final beat: interpolate camera scale/translate to finalFrame with C.heavy while any closing stroke finishes.

**Needs:** A path defined in world space and node positions along it. · **Tools:** remotion; svg  
**Use for:** Idea-to-outcome stories, cause-effect chains, process narration with voice-over, 'how we got here'.  
**Avoid for:** Comparisons that need everything visible at once; very short beats (<1.5 s).  
**Variations:** Stroke closes into an infinity/loop symbol during the pull-back; Line forks into two outcomes at the end; Arrow tip pans from cause icon to effect icon, then recentres on both; Dashed path with decorative loops between two words  
**Combines with:** U-DIA-CYCLE-CLOSES-ON-LAST-EDGE; U-DIA-ONE-NODE-TO-WHOLE-MAP; U-DIA-PATH-REVEALS-MILESTONES-ON-CONTACT  
**Sources:** wd6g6ese [1.0, 6.4], 1og6y97p [1.8, 4.3], oz0vu6bh [0.9, 3.3], cskvgzqx [0.8, 2.4]

## U-DIA-PATH-REVEALS-MILESTONES-ON-CONTACT: A path draws through nodes and each node wakes up as it is reached
*signature · 5 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** A sequence of steps, revealed in order as we get to them.  
**Why it works:** The draw head acts as a cursor: each label appears only on contact, so the viewer reads in the intended order and nothing is revealed early. Pausing between bursts gives narration room.

**Sequence**
1. Start label or bare nodes appear
2. Path draws to node 1; node pops and its label appears
3. Optional hold while the narration speaks
4. Draw to the next node; repeat
5. All nodes change colour together to mark completion

**Timing:** duration_s: segments 0.1-0.7 each; total 0.8-14; pacing: Measured narration-paced version: short 0.1-0.7 s bursts separated by 2-3 s holds. Fast version: one continuous ~1-1.7 s draw with ~0.2 s label pops.  
**Easing:** Per-segment C.land (burst then settle); continuous version LIB['inOut.quad']; node pops spring with light overshoot.  
**Motion character:** Crisp bursts and still holds; or a single smooth sweep.

**Build** (`MilestonePath`; props: d: path; nodes: {at: px along path, label, side}[]; beats: frames when each segment starts (from words.json via timeline.ts); completeColor: token)
- Use t.at(word) from lib/timeline.ts to schedule each segment start.
- Draw length L(frame) = segment start length + C.land(progress) * segment length. Draw strokes with @remotion/paths (evolvePath / getLength) so strokeDashoffset is a pure function of frame; for dashed lines animate a clip/mask along the path instead of the dash offset so dashes do not crawl.
- Node i appears when L >= nodes[i].at: springTo scale, label MaskRise.
- Completion: after the last node, interpolate all node fills to completeColor over 0.2 s.

**Needs:** Path, node positions (as path lengths) and labels; voice-over timestamps for the narration-paced version. · **Tools:** remotion; svg  
**Use for:** Roadmaps, step lists, process explainers under voice-over, timelines, numbered sub-points.  
**Avoid for:** Non-linear relationships.  
**Variations:** Wave path with dots on alternating crests and troughs; Dot rides a U-shaped ramp, drawing an arc with sub-points set along it; Numbered dots pop along a wavy connector between two states; Pre-placed bare dots that get labels as the line passes  
**Combines with:** U-DIA-CAMERA-CHASES-DRAWING-TIP; U-DIA-PROGRESS-FILL-UNLOCKS-NODES; U-DIA-DIRECT-VS-DETOUR-PATH  
**Sources:** 89ex5nkc [0.7, 2.4], 7svc4ate [1.97, 14.2], pvzwqtge [0.5, 2.4], zbi8bp6u [3.2, 4.0]

## U-DIA-SIGNAL-FAN-OUT: One signal travels, then fans into many labelled outputs
*signature · 1 clips · max craft 4 · complexity 3 · basis measured*

**Communicates:** One input becomes many results.  
**Why it works:** Collapsing a word into a dot makes the input abstract and portable; the travelling pulse shows transmission, and the sudden fan of curves is a satisfying one-to-many release.

**Sequence**
1. Word smears horizontally into a dot
2. Dot travels along a line that carries a travelling wave
3. From the dot, many curved lines burst out and fan across the frame
4. Frame reframes so the origin sits at the edge
5. Labels type on at line ends

**Timing:** duration_s: smear 0.25; travel ~0.7; fan ~0.4; labels ~0.4; pacing: Measured: the whole beat is about 2 s; the fan is the fastest part.  
**Easing:** Smear LIB['in.expo']; travel C.land; fan LIB['out.expo'] staggered by tiny react(i) offsets; labels TypeOn.  
**Motion character:** Compressed energy then explosive spread; lines vary slightly in length and timing so the fan feels organic.

**Build** (`SignalFan`; props: word: string; outputs: string[]; origin: [x,y]; spreadDeg: number)
- Smear: scaleX 1 -> 3, scaleY 1 -> 0.1, blur 0 -> 8 px over 0.25 s, then swap to a glowing dot.
- Travel line: path drawn behind the dot; add a sine displacement y = A sin(k x - w t) windowed around the dot position.
- Fan: n cubic paths from origin to label points spread over spreadDeg; draw with LIB['out.expo'] starting at react(i)*0.3.
- Camera: tween translate so origin moves to the edge as the fan opens.
- Labels: TypeOn at 90% of their line.

**Needs:** Input word and 5-12 output labels. · **Tools:** remotion; svg  
**Use for:** One prompt to many outputs, a broadcast, one feature touching many use cases.  
**Avoid for:** Calm or serious tones; fewer than 4 outputs.  
**Variations:** Lines converge instead (many to one); Each line carries a pulse to its label; Colour-coded lines per category  
**Combines with:** U-DIA-CONVERGE-AND-IGNITE; U-DIA-HUB-RADIAL-BRANCH-GROW  
**Sources:** kdsdars9 [2.5, 4.9]

## U-DIA-SUBJECT-CALLOUT-TETHERS: Leader lines grow from a subject to its callouts
*common · 8 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** These labels are facts about this one thing, and each points at the exact part it describes.  
**Why it works:** A drawn line is a pointing gesture: the eye follows the growing tip from the subject to the label, so reading order and attribution are both set by motion instead of by layout alone.

**Sequence**
1. Subject lands and settles
2. Optional: frame pushes toward one side or the subject yaws a few degrees toward the next callout
3. Leader line draws out from an anchor point on the subject
4. Label or card fades/blurs or pops in at the tip as the line finishes
5. Repeat for the next callout, alternating sides or fanning symmetrically from the centre one
6. Hold the full annotated frame

**Timing:** duration_s: 0.4-0.8 per callout; 1.4-2.6 total; pacing: Callouts 0.3-0.8 s apart; leave the final frame up for at least 1 s so all labels can be read.  
**Easing:** Line draw C.land or LIB['out.cubic'] (fast leave, soft arrival); label entrance C.reveal; optional subject yaw LIB['inOut.sine']. Hand-drawn loops read better near-linear (LIB['inOut.quad']).  
**Motion character:** Light and precise; the line is the actor, the subject stays still apart from a tiny yaw or breathe. No overshoot on lines; small overshoot allowed on card pops.

**Build** (`CalloutTethers`; props: subject: ReactNode; callouts: {anchor:[x,y], label:[x,y], text, style:'hairline'|'elbow'|'loop'|'dotted'}[]; stagger: seconds between callouts; yawToward: boolean)
- Place the subject; define anchor and label points in stage coordinates so they adapt per aspect.
- Build each leader as a cubic/elbow path from anchor to label; Draw strokes with @remotion/paths (evolvePath / getLength) so strokeDashoffset is a pure function of frame; for dashed lines animate a clip/mask along the path instead of the dash offset so dashes do not crawl.
- Start callout i at start + react(i) offsets so the rhythm is not mechanical; draw over dur(lengthPx, 0.7).
- Trigger the label at 85% of its line's progress with a MaskRise or blur-to-sharp entrance.
- If yawToward, tween the subject's rotateY toward the side of the active callout with LIB['inOut.sine'].

**Needs:** A subject with clear anchor points and 2-5 short labels. · **Tools:** remotion; svg  
**Use for:** Feature callouts on a product or screenshot, person intros (what I do), anatomy of an object, pointing at parts of a photo.  
**Avoid for:** Dense specs (more than 5 callouts), anything where labels would cover the subject, precise engineering drawings when loose squiggles are used.  
**Variations:** Centre callout first in a close-up, then pull back and fan the others symmetrically; Compass: short zig-zag leaders on all four sides, nearly simultaneous; Last leader is a loose squiggle ending on a big question mark; Leaders start from objects inside a photo and lead to cards at the frame edges; A presenter's pointing hand is the anchor, arrows sweep to list slots  
**Combines with:** U-DIA-BRUSH-FLICK-CALLOUT; U-DIA-REBALANCING-FRAME; U-DIA-ONE-NODE-TO-WHOLE-MAP  
**Sources:** v0c0xi5k [6.3, 8.3], yb20hal2 [1.1, 2.9], 2ynn3ju8 [1.3, 3.6], 45b0b85m [1.6, 2.3]

## U-DIA-HUB-RADIAL-BRANCH-GROW: Branches grow out of a hub, one by one, ending in labels or media
*common · 6 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Everything here comes from (or feeds) this one centre.  
**Why it works:** Sequential branches give each satellite its own moment, while the shared origin keeps the relationship obvious. Colour per branch makes categories legible.

**Sequence**
1. Hub lands
2. Branch 1 draws out (from the hub edge or from behind it)
3. Its end item pops or writes on
4. Next branches follow with overlap
5. Optional second fan on the other side after a camera swing
6. Optional pull-back to show the full map with the hub tethered to its sources

**Timing:** duration_s: 0.4-0.8 per branch; 1.5-3 total; pacing: Overlap branches by ~50% so the burst feels organic; end items pop with overshoot.  
**Easing:** Branch draw C.land; end-item pop spring({response:0.35, damping:0.6}); camera swing C.heavy.  
**Motion character:** Organic growth with overlapping timing; optional line-boil jitter (redraw the wobble every 2-3 frames) for a hand-drawn feel.

**Build** (`HubBranches`; props: hub: ReactNode; items: {angle or pos, label|media, color}[]; lineStyle: 'curve'|'elbow'|'dotted-loop'|'hand'; boil: boolean)
- Lay out satellites by angle (landscape) or by rows below the hub (portrait) from the theme's stage rect.
- Branch i starts at start + i*0.6*branchDur + react(i). Draw strokes with @remotion/paths (evolvePath / getLength) so strokeDashoffset is a pure function of frame; for dashed lines animate a clip/mask along the path instead of the dash offset so dashes do not crawl.
- If boil, pick one of 3 pre-jittered path variants by floor(frame/3)%3.
- End item: springTo scale 0->1 at draw completion.
- Branches that emerge from behind the hub sit below it in z-order.

**Needs:** Hub content plus 3-6 labelled satellites. · **Tools:** remotion; svg  
**Use for:** Mind maps, topic overviews, 'what we cover', one person/product and its outputs, a headline and its sources.  
**Avoid for:** Sequential processes (use a path), more than ~6 satellites at once.  
**Variations:** Hand-drawn arrows to colour-coded corner labels; Dashed elbows dropping to circular thumbnails; Dotted loops ending in pop-out cards; Halo of glowing icons growing from behind a person; Sub-branches above a chain node, then a camera swing to a second fan below  
**Combines with:** U-DIA-REBALANCING-FRAME; U-DIA-ONE-NODE-TO-WHOLE-MAP; U-DIA-SPRING-SATELLITE-BURST  
**Sources:** io92dxln [0.7, 2.9], ld9zl061 [1.6, 4.3], d5z0ypri [0.7, 2.7], 57na5oc9 [1.0, 2.4]

## U-DIA-ONE-NODE-TO-WHOLE-MAP: Start close on one node, pull back to reveal the whole map
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This one thing sits inside a bigger picture.  
**Why it works:** Opening tight establishes the subject without competition; the pull-back is a scale reveal that answers 'what is this connected to?' in one move. Returning to the hub afterwards restates the main point.

**Sequence**
1. Hub fills the frame (optionally with a decode/blur-in)
2. Camera pulls back (or hard-cuts wide) as satellites/branches appear
3. Edges draw between nodes one after another
4. Hold the whole map
5. Optional: push back into the hub so the main term ends the shot

**Timing:** duration_s: pull-out 0.8-2; full build 1.8-7; return 0.9; pacing: Fast pull with a hard ease-out for energy, or slow 5-7 s build under narration; edges 0.15 s apart.  
**Easing:** Pull-out LIB['out.expo'] (fast start, long settle) or C.heavy for slow builds; return push LIB['in.cubic'] with motion blur.  
**Motion character:** Big scale change with a long settle; satellites ride the zoom rather than having their own entrances.

**Build** (`PullBackMap`; props: hub: ReactNode; map: ReactNode; startScale: number (3-6); edges: {from,to}[]; returnToHub: boolean)
- Render the map in world space; wrap in a Camera with scale tween startScale -> 1 around the hub point.
- Satellites fade/scale in during the first 60% of the pull.
- Edges draw after the pull settles, each 0.15 s apart, with evolvePath.
- If returnToHub, add a final camera keyframe back to hub scale with LIB['in.cubic'] and a 4-frame blur.

**Needs:** A map designed at full size with a clear hub. · **Tools:** remotion; svg  
**Use for:** Topic intros, ecosystem overviews, 'part of something bigger', mind maps under narration.  
**Avoid for:** Content where the satellites matter more than the hub.  
**Variations:** Hard cut from a close camera ride to the wide labelled diagram; Squiggly branches grow during the pull-back; Pull-out then push back so the hub ends the shot; Pull-out first, then wire edges between nodes  
**Combines with:** U-DIA-HUB-RADIAL-BRANCH-GROW; U-DIA-OVERVIEW-THEN-FOCUS-STEP; U-DIA-CAMERA-CHASES-DRAWING-TIP  
**Sources:** 12bn4zp6 [0.1, 4.2], shhq67ri [0.0, 10.9], 3scmaydt [0.0, 2.8], xtx6r8yn [0.0, 1.8]

## U-DIA-SPRING-SATELLITE-BURST: Hub throws its members out on springs (and can reabsorb them)
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** One core contains or powers many parts.  
**Why it works:** Satellites overshooting their orbit and recoiling feel physically ejected, which reads as energy and connection. Pulling them back in makes the loop seamless and says 'they all belong to the core'.

**Sequence**
1. Hub settles
2. Satellites burst out from behind the hub past their final radius
3. They recoil inward and settle evenly spaced (cables settle with follow-through)
4. Brief drift/hold
5. Optional: satellites are pulled back one by one, returning to the opening frame for a loop; or the hub regrows as they tuck behind it

**Timing:** duration_s: burst 0.3-0.5; recoil/settle 0.3-0.6; return 0.4-0.7 staggered; pacing: Whole cycle 2-3.5 s; loopable.  
**Easing:** Out: spring({response:0.45, damping:0.55}) for visible overshoot; return LIB['in.cubic'] staggered with react(i).  
**Motion character:** Elastic, energetic; follow-through on cables (drag()) lagging the tiles by a few frames.

**Build** (`SatelliteBurst`; props: hub: ReactNode; items: ReactNode[]; radius: px; reabsorb: boolean; cables: boolean)
- Angle_i = i * 2PI/n (+ offset); radius r_i(frame) = springTo(frame, start + i*1, 0, radius, {damping:0.55}).
- Satellites render below the hub in z-order so they appear from behind it.
- Cables: quadratic curve from hub to satellite with control point = drag(satellite position) for follow-through.
- If reabsorb: second keyframe radius -> 0 with LIB['in.cubic'] starting at start+hold+react(i).
- The hub can shrink to ~0.85 while satellites are out and return to 1 as they come back.

**Needs:** Hub plus 4-6 satellite assets. · **Tools:** remotion; svg  
**Use for:** Ecosystems, integrations, 'one app, many features', loopable logo/brand stingers.  
**Avoid for:** Ordered steps; serious or sombre tones.  
**Variations:** Tiles launched with trailing cables that stay attached; Hero card shrinks, three examples slide out above with dashed links, then snap back behind it; Settle onto a visible orbit line; Loop variant that ends on the opening frame  
**Combines with:** U-DIA-ORBITING-FACTORS; U-DIA-HUB-RADIAL-BRANCH-GROW  
**Sources:** qnaaca17 [1.0, 3.2], q3j0aee7 [0.7, 1.8], gh6cmkyh [1.8, 5.5], 2s2ihhq1 [0.4, 4.4]

## U-DIA-ORBITING-FACTORS: Labels or tiles orbit a central subject
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** These factors all act on, or belong to, this core.  
**Why it works:** Continuous orbit keeps a static concept alive; passing in front of and behind the subject adds depth, and different ring speeds suggest a system of parts.

**Sequence**
1. Subject in place (optionally after a pull-back from an overscaled start)
2. Orbiting items enter one at a time onto their path
3. Items circle at constant speed, swapping depth as they pass behind
4. Optional rack focus settles the scene

**Timing:** duration_s: one revolution 3-8 s; entries 0.3 s apart; pacing: Constant angular speed; slower outer rings.  
**Easing:** Orbit linear (C.linear); entrances C.land; focus pull LIB['out.cubic'].  
**Motion character:** Steady, hypnotic; depth sorting and a slight scale/blur for far-side items sell 3D.

**Build** (`OrbitRing`; props: items: ReactNode[]; rings: {rx, ry, speedDegPerS}[]; tiltDeg: number; spokes: boolean)
- theta_i(frame) = theta0_i + speed * frame/fps.
- x = rx cos(theta), y = ry sin(theta); depth = sin(theta).
- zIndex and scale (0.85-1) from depth; items with depth < 0 render behind the subject and get 1-2 px blur.
- Counter-rotate labels so text stays upright.
- Optional opener: Camera scale from 2.5 -> 1 with LIB['out.expo'].

**Needs:** Subject plus 3-8 labels or tiles. · **Tools:** remotion; svg; r3f  
**Use for:** Factors around a subject, feature sets, integration ecosystems, background loops.  
**Avoid for:** Ordered sequences, data that needs reading at a fixed position.  
**Variations:** Concentric rings with different speeds; Rotating hub-and-spoke wheel of media circles with glowing spokes; Labels on a tilted ellipse passing behind a 3D object  
**Combines with:** U-DIA-SPRING-SATELLITE-BURST; U-DIA-ONE-NODE-TO-WHOLE-MAP  
**Sources:** 11p6feq3 [2.6, 5.7], 8hhpont9 [1.4, 3.3], 5kod09qp [0.0, 3.5]

## U-DIA-DIRECT-VS-DETOUR-PATH: Straight path races a scribbled detour between the same points
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Our way is direct; the other way wanders and wastes time.  
**Why it works:** Same endpoints, different routes: the viewer compares shape and duration directly. Drawing both at honest speeds lets the time gap itself make the argument.

**Sequence**
1. Endpoints/milestones appear
2. Straight line draws (or is already drawn) quickly
3. Scribble/zig-zag draws between the same points, visibly slower
4. Each milestone pings when reached
5. Optional: the row duplicates downward first so both paths share endpoints exactly

**Timing:** duration_s: straight 1.2-1.8; detour 2.5-4; pacing: Detour ~2-3x the straight time; run both together for a race or straight first as reference.  
**Easing:** Straight C.land; detour near-linear (LIB['inOut.sine']) so it feels laborious; ping out.expo.  
**Motion character:** Confident vs meandering; glow rides the detour's tip and fades on arrival.

**Build** (`PathRace`; props: points: [x,y][] shared milestones; detour: 'scribble'|'zigzag'; directDur: s; detourDur: s; layout: 'columns'|'rows')
- Generate the scribble once from seeded noise1 loops between each pair of points (fixed shape).
- Draw both paths with evolvePath; per-segment timing so each milestone gets its own ping.
- Glow head: radial gradient at getPointAtLength(progress).
- Ping: ring scale 1 -> 2, opacity 1 -> 0 when a path reaches a milestone.

**Needs:** Shared endpoints and a pre-baked scribble path. · **Tools:** remotion; svg  
**Use for:** Efficiency comparisons, old vs new workflow, product vs competitor, shortcut stories.  
**Avoid for:** Neutral comparisons where neither side should look bad.  
**Variations:** Race with both drawing at once; Straight drawn first as reference, then detour under it; Single row duplicates downward before the detour draws  
**Combines with:** U-DIA-PATH-REVEALS-MILESTONES-ON-CONTACT  
**Sources:** gr1e4jov [1.3, 10.0], jj0oe72q [2.5, 7.5], vq8cljvy [0.4, 7.0]

## U-DIA-SET-RELATION-RINGS: Rings move and resize to show overlap or containment
*common · 3 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** How two ideas relate: overlapping, one inside the other, or each containing the other.  
**Why it works:** Set relations are spatial; animating from separate rings into the final arrangement shows the relation forming instead of asking the viewer to decode a static Venn diagram.

**Sequence**
1. Two equal rings draw on apart, each with its label
2. Rings grow and slide toward each other into overlap, or one grows over the other while the other shrinks inside it
3. Colour shifts to mark the container/overlap
4. Optional: alternate swells (each ring inflates to swallow the other, then returns)

**Timing:** duration_s: 0.8-1 per move; hold ~1; pacing: One relation per beat; hold long enough to read labels.  
**Easing:** LIB['inOut.cubic'] with a few frames of motion blur on the move; ring draw C.land.  
**Motion character:** Smooth geometric morphs; labels stay in their exclusive regions.

**Build** (`SetRings`; props: relation: 'overlap'|'contain'|'mutual'; labels: [string,string]; colors: tokens)
- Ring draw: circle path evolvePath.
- Tween centres and radii to the relation's target geometry with LIB['inOut.cubic'].
- Directional blur during the move (filter blur 0 -> 4 -> 0).
- Colour: interpolate stroke/fill at the end of the move.
- 'mutual': sequence two swells, each ring scaling ~1.8x from its own centre and back.

**Needs:** Two labels and the target relation. · **Tools:** remotion; svg  
**Use for:** Venn relations, subset/superset, 'X is part of Y', mutual dependence.  
**Avoid for:** More than three sets.  
**Variations:** Separate rings slide into a Venn overlap; Peer rings resolve into container and subset; Alternating swell for mutual containment  
**Combines with:** U-DIA-SOURCE-TO-DESTINATION-LINK  
**Sources:** f25azqoz [1.4, 2.4], 4qwifvv2 [1.6, 2.4], 175nw848 [0.4, 6.0]

## U-DIA-SPINE-WITH-SIDE-LABELS: A spine grows and labels extend sideways from it, alternating
*common · 3 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** An ordered list or timeline, built one entry at a time.  
**Why it works:** The spine is the single axis of order; labels stretching out of it read as entries belonging to that axis, and alternating sides keeps density even while doubling the space for text.

**Sequence**
1. Spine/rail begins to grow
2. At each step a marker appears
3. A label container stretches sideways out of the spine (mask reveal), the text resolves on it
4. Alternate sides; continue down the spine

**Timing:** duration_s: 0.3-0.4 per stretch; 0.2-0.6 between entries; pacing: Rhythmic, even spacing; 4-6 entries in about 2-4 s.  
**Easing:** Stretch LIB['out.quart'] (fast extension, soft stop); spine growth linear or C.land per segment.  
**Motion character:** Clean and rhythmic; containers feel like they slide out of the line.

**Build** (`SpineList`; props: entries: {text, side?:'l'|'r', icon?}[]; orientation: 'vertical'|'horizontal'; barStyle: 'pill'|'brush')
- Spine length grows to the next marker's position per entry (C.land).
- Container: clip-path inset from the spine side, width 0 -> full with LIB['out.quart'].
- Text: Wipe or MaskRise from TextFx, starting 0.1 s after the container.
- Brush style: use a rough-edged mask image for the bar reveal.
- Stagger entries by react(i) on top of the base interval.

**Needs:** 3-6 short entries. · **Tools:** remotion; svg  
**Use for:** Timelines, step lists, team lists, agenda, history.  
**Avoid for:** Non-ordered sets; long label text.  
**Variations:** Zig-zag staircase of avatars with bands that extend into labels; Arrow-shaped markers on a rail with rough brush bars wiping outward; Alternating labels out of a growing trunk  
**Combines with:** U-DIA-REBALANCING-FRAME; U-DIA-TREE-DROPS-FROM-PARENT  
**Sources:** a57a787e [1.2, 4.2], cfyc8bqy [0.3, 2.4], lp2fx2or [3.3, 4.6]

## U-DIA-CYCLE-CLOSES-ON-LAST-EDGE: A ring is built node by node and the last edge closes it
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** These steps form a loop: the end feeds the beginning.  
**Why it works:** Each node arriving with its own arc builds sequence; holding back the final edge makes the closure a payoff. Drawing it while the camera pulls back lets the viewer see the shape complete as it comes into full view.

**Sequence**
1. First node appears
2. An arc draws from it; the next node appears only as the arc reaches it
3. Repeat around the ring (or a cursor clicks each empty outline node to fill it)
4. The last arc closes back to node 1, ideally during a camera pull-back
5. Centre mark/object appears once the loop is closed

**Timing:** duration_s: ~0.7-1.2 per node; arcs ~0.5; pacing: Even step rhythm; closing edge slightly longer and overlapped with the pull-back (~1.1 s).  
**Easing:** Arcs linear or C.land; node pops spring with light overshoot; pull-back LIB['inOut.cubic'].  
**Motion character:** Steady build, satisfying click of closure.

**Build** (`ClosingRing`; props: nodes: string[]; cursor: boolean; pullBack: boolean; centre: ReactNode optional)
- Arc i from node i to i+1 drawn with evolvePath; node i+1 springs in at arc completion.
- Cursor variant: cursor arc()-moves to the next node, clicks (scale 0.9 dip), fills icon + label, then the edge draws back to the previous node.
- Final arc draws while the Camera scale tweens out.
- Centre element fades/scales in after closure.

**Needs:** Node labels and ring geometry. · **Tools:** remotion; svg  
**Use for:** Cycles, flywheels, closed-loop processes, team rituals.  
**Avoid for:** Open-ended processes.  
**Variations:** Arc-delivered nodes; Cursor clicks build a node ring around a central object; Last edge draws during the pull-back  
**Combines with:** U-DIA-CYCLE-STEP-TRAVELLER; U-DIA-CHAOS-SETTLES-INTO-STRUCTURE  
**Sources:** fcl9ce6u [0.8, 4.7], rq5gpfec [0.0, 4.9], vwbvbsbg [4.9, 7.1]

## U-DIA-BRUSH-FLICK-CALLOUT: Tapered brush flick carries a label off an image edge
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** A quick, confident aside about this image, written by a human hand.  
**Why it works:** A tapered stroke has speed built into its shape (thick start, thin tail), so even a short flick feels gestural and editorial; the camera push makes the annotation feel discovered rather than placed.

**Sequence**
1. Camera eases close to one edge of the image
2. A tapered stroke flicks out fast, curving toward the label spot
3. Label flickers or types on at the tip
4. Second stroke (optional) leaves from the same origin to a different height
5. Camera backs out to show image and labels together

**Timing:** duration_s: stroke 0.2-0.4; full cycle 1.2-2.6; pacing: Strokes are the fastest thing on screen; the camera move around them is slow.  
**Easing:** Stroke LIB['out.expo'] (almost all length in the first third); camera C.heavy in and out.  
**Motion character:** Snappy stroke against a slow, weighty camera; no overshoot.

**Build** (`BrushFlickCallout`; props: origin: [x,y] on the image edge; targets: {to:[x,y], text}[]; color: accent token)
- Build each stroke as a filled tapered outline (offset the centreline by a width that falls from w to 0).
- Reveal it with a mask path drawn along the centreline using evolvePath, progress eased LIB['out.expo'] over ~0.3 s.
- Label: TypeOn or flicker (opacity keyed to rand(frame) for 4-6 frames) starting at 80% stroke progress.
- Wrap the scene in Camera keyframes: push in with C.heavy before the first stroke, pull out after the last.

**Needs:** An image and a tapered-stroke shape (variable-width path or a filled outline revealed by a mask). · **Tools:** remotion; svg  
**Use for:** Editorial, documentary, portfolio and premium explainers that annotate photography.  
**Avoid for:** Technical diagrams, many callouts, UI-heavy screens.  
**Variations:** Two strokes fanned from one origin at different heights; Stroke draws back from the label to the image; Colour per label category  
**Combines with:** U-DIA-SUBJECT-CALLOUT-TETHERS  
**Sources:** l7qme9mz [1.0, 3.6], qi1wyno3 [2.0, 3.2]

## U-DIA-REBALANCING-FRAME: Frame recentres on the cluster each time a node is added
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** The idea is growing, and it stays whole and balanced as it grows.  
**Why it works:** Recentring on the bounding box keeps composition balanced at every step, so the viewer never sees a lopsided half-diagram; the shift itself is a subtle 'something was added' cue.

**Sequence**
1. Root alone, centred
2. Child appears (draws a branch or slides from behind the root)
3. Whole group glides so its new bounding box is centred
4. Repeat per child

**Timing:** duration_s: 0.7-0.9 per added node; pacing: Start the rebalance as the child lands, not after; let both moves overlap.  
**Easing:** Group glide C.land or LIB['out.cubic']; children ease-out, slight spring on cards.  
**Motion character:** Calm and self-correcting; the group has gentle weight.

**Build** (`RebalancingGroup`; props: nodes: {pos, appearAt}[]; safeRect: stage rect from useStage; fitScale: boolean)
- For each frame, compute the bounding box of nodes whose appearAt <= frame (target box).
- Tween the group offset from the previous box centre to the new one starting at each appearAt, with C.land over ~0.6 s (frame-pure: evaluate from the step list, not from state).
- If fitScale, tween scale = min(1, safe/boxSize) the same way.
- Children enter from behind the root (z below) with ease-out translate.

**Needs:** Final positions of every node in group space. · **Tools:** remotion; svg  
**Use for:** Brainstorm builds, branching options, gradually assembled ecosystems, any diagram built step by step on a centred stage.  
**Avoid for:** Layouts where element positions carry meaning (maps, timelines with fixed positions).  
**Variations:** Children branch upward from a root label with drawn connectors; Ideas slide out from behind the core and drift to orbit-like positions; Scale-to-fit when the cluster outgrows the frame  
**Combines with:** U-DIA-HUB-RADIAL-BRANCH-GROW; U-DIA-SUBJECT-CALLOUT-TETHERS  
**Sources:** lqdoabju [2.3, 4.6], by6pbp8b [0.9, 3.93]

## U-DIA-PACKETS-FLOW-ALONG-EDGES: Dots stream along the connectors of a drawn network
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Value, data or money is moving through this system right now.  
**Why it works:** Moving dots turn static lines into live pipes; direction of flow tells you who gives and who receives, and a live counter ties the motion to a concrete result.

**Sequence**
1. Network draws itself (nodes stagger in, edges draw)
2. Dots begin travelling along each edge (toward the hub, or both ways)
3. Counter rolls up while dots arrive (optional)
4. Flow loops indefinitely under the rest of the scene

**Timing:** duration_s: build 0.6-1; flow continuous; pacing: Node stagger ~0.25 s; dot speed constant, spacing even.  
**Easing:** Dots linear along the path (constant speed reads as flow); build C.land.  
**Motion character:** Steady, mechanical, alive. Two-way shuttling reads as communication, one-way as accumulation.

**Build** (`PacketFlow`; props: edges: {d, direction:'in'|'out'|'both'}[]; dotsPerEdge: number; speedPxPerS: number; counter: {from,to} optional)
- Draw the network with evolvePath first.
- For each edge, dot k position = getPointAtLength(d, ((frame*speed/fps + k*len/n) % len)); reverse for 'out'.
- 'both' = two dot sets with opposite directions and a small lateral offset.
- Fade dots in/out at path ends (opacity by distance to ends).
- Counter: tween value with C.land over the flow window; render with tabular numerals.

**Needs:** Edge paths and a direction per edge. · **Tools:** remotion; svg  
**Use for:** Payments, data sync, integrations, aggregation into a total, network effects.  
**Avoid for:** One-off cause-effect beats.  
**Variations:** Circuit-board right-angle traces with two-way dots; Curved spokes feeding a live total; Dots change colour when they pass a node  
**Combines with:** U-DIA-HUB-RADIAL-BRANCH-GROW; U-DIA-CONVERGE-AND-IGNITE  
**Sources:** ecf7abl8 [0.6, 3.6], x4lox86e [0.5, 8.5]

## U-DIA-CONVERGE-AND-IGNITE: Inputs converge on one point and the result ignites there
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** These inputs combine to create this result.  
**Why it works:** Lines bending inward build anticipation; the glow burst at the merge point is the release, so the result feels produced by its inputs.

**Sequence**
1. Sources are on screen
2. Curved wires grow from each source and bend toward one point
3. Wires meet; result node bursts in with a glow
4. Glow fades; result settles and may grow slightly

**Timing:** duration_s: draw 0.8-1.8; burst 0.5-0.6; pacing: Draw accelerates into the merge; burst is the fastest moment.  
**Easing:** Wire draw LIB['in.cubic'] (accelerate into impact); burst scale withBounce(C.land, 0.5); glow opacity out.expo decay.  
**Motion character:** Build-up then release; slight overshoot on the result.

**Build** (`ConvergeIgnite`; props: sources: [x,y][]; merge: [x,y]; result: ReactNode; glowColor: token)
- Cubic paths from each source curving inward to merge; draw all together with LIB['in.cubic'].
- At draw end: result scale 0 -> 1 with withBounce; a radial-gradient glow behind it scales 0.6 -> 1.6 while opacity falls 1 -> 0 (out.expo).
- Bloom variant: blurred colour blob behind the result grows and drifts.

**Needs:** Source positions and a merge point. · **Tools:** remotion; svg  
**Use for:** A + B = C, many inputs one action, merging data, 'Run' or 'Generate' moments.  
**Avoid for:** Branching outcomes (use U-DIA-SIGNAL-FAN-OUT).  
**Variations:** Many cards wire into a single pill button that blooms colour; Two curves meet and the result flashes white  
**Combines with:** U-DIA-SIGNAL-FAN-OUT; U-DIA-PACKETS-FLOW-ALONG-EDGES  
**Sources:** b8gmuv7v [2.0, 4.6], qo467z6k [2.2, 5.5]

## U-DIA-PROGRESS-FILL-UNLOCKS-NODES: A fill travels along a pre-drawn path and unlocks each node
*occasional · 2 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Progress toward a goal, step by step.  
**Why it works:** Showing the whole route first sets expectations; a bright fill climbing it is a progress bar with a story, and each node changing state (blurred to sharp, dim to lit) rewards every step. A locked goal opening at the end gives closure.

**Sequence**
1. Whole path and dimmed nodes visible
2. Fill starts from the viewer's side / start node
3. Each node resolves (sharpens, lights, labels) as the fill reaches it
4. Final goal unlocks or the flag lights

**Timing:** duration_s: ~1-1.3 per node; resolve ~0.3; pacing: Steady crawl, constant per node; total 5-12 s.  
**Easing:** Fill linear within each segment (LIB['inOut.sine'] per step for stepwise variants); node resolve LIB['out.cubic'].  
**Motion character:** Patient and steady; a soft glow leads the fill.

**Build** (`UnlockPath`; props: d: path; nodes: {at, icon, label}[]; goal: ReactNode; perspective: boolean)
- Render the dashed base path at low contrast.
- Overlay a solid bright copy masked by evolvePath progress.
- Node state s_i = clamp01((L - at_i)/resolveLen); blur(8*(1-s)) or pixelate via an SVG feComponentTransfer/scale trick; opacity mix(0.4,1,s).
- Glow head at getPointAtLength(L).
- Goal: icon swap (lock -> open) with a small spring at the end.
- Perspective: draw the path in a 3D-projected space or pre-distort points by 1/z.

**Needs:** Path, node positions, goal element; pixelate filter or blur for locked nodes. · **Tools:** remotion; svg  
**Use for:** Roadmaps, onboarding progress, course modules, journeys to a goal.  
**Avoid for:** Short beats under 3 s; non-linear processes.  
**Variations:** Forced-perspective road climbing to a flag; Serpentine route with pixelated tool icons that sharpen  
**Combines with:** U-DIA-PATH-REVEALS-MILESTONES-ON-CONTACT; U-DIA-SERPENTINE-STEP-LAYOUT  
**Sources:** z4veo3v8 [1.17, 11.7], abnu0ps5 [0.1, 4.8]

## U-DIA-TREE-DROPS-FROM-PARENT: A tree drops from its parent: stem, crossbar, threads, children
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** This parent contains or leads to these children.  
**Why it works:** Drawing in the order stem -> crossbar -> drops mirrors how we read hierarchies top-down; children arriving at staggered heights or swaying like a mobile adds life to a rigid org chart.

**Sequence**
1. Parent appears
2. Stem draws down, splits along a crossbar
3. Threads drop to each child; children lower in (staggered heights)
4. Labels appear, then outlines draw around each child
5. Optional gentle sway on the hanging children

**Timing:** duration_s: 1.8-2.3 total; outlines ~0.2 s stagger; pacing: Single continuous build, no holds until the end.  
**Easing:** Lines C.land; children lowering LIB['out.cubic']; sway wiggle() with small amplitude.  
**Motion character:** Orderly and connected; the mobile variant adds a pendulum sway.

**Build** (`DropTree`; props: parent: ReactNode; children: ReactNode[]; sway: boolean)
- Stem, crossbar and drops as one path set; draw stem, then crossbar from centre outward, then drops with react(i) stagger.
- Children translate down from the crossbar to their (optionally staggered) y with LIB['out.cubic'].
- Outlines: rect paths drawn with evolvePath 0.2 s apart.
- Sway: rotate each child around its thread top by wiggle({rot: 2}).

**Needs:** Parent and 3-6 children. · **Tools:** remotion; svg  
**Use for:** Org charts, product families, brand architecture, categories and subcategories.  
**Avoid for:** Deep trees (>2 levels) in one shot.  
**Variations:** Mobile: children hang at different heights and sway; Outlines draw around children after labels  
**Combines with:** U-DIA-SPINE-WITH-SIDE-LABELS; U-DIA-GRAVITY-STACKED-HIERARCHY  
**Sources:** 3u94fjs2 [0.0, 2.3], 1cw9dzrp [2.6, 4.4]

## U-DIA-CAMERA-TOURS-CHAIN-THEN-WIDE: Camera steps along a chain beat by beat, then widens to the whole
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Step by step, this is how it flows, and here is the whole system.  
**Why it works:** Showing one link per narrated clause keeps attention local; the final wide shot (often with a feedback loop drawing back to the start) gives the big picture and the cycle at once.

**Sequence**
1. First node centred
2. With each clause, an arrow draws and the camera slides to centre the next node
3. At the end, camera pulls back to the whole chain
4. A dashed line draws from the end back to the start (feedback loop) or a payoff happens at the last node

**Timing:** duration_s: 0.6 per move; loop draw ~1.6; total 4-9; pacing: Move on each narration clause; holds fill the gaps.  
**Easing:** Camera C.heavy per move; arrows C.land; loop draw LIB['inOut.cubic'].  
**Motion character:** Deliberate, stepwise; one move per idea.

**Build** (`ChainTour`; props: nodes: ReactNode[]; beats: frames per step from words.json; feedbackLoop: boolean; payoff: ReactNode optional)
- Place nodes on a world row.
- Camera keyframes: centre node i at beats[i] with C.heavy.
- Arrow i draws over the same window.
- Final keyframe: fit all nodes; draw the return path (arc below the row) with a dashed mask reveal.
- Payoff: stacked items drop in at the last node with a light bounce.

**Needs:** Chain nodes and narration timestamps. · **Tools:** remotion; svg  
**Use for:** Pipelines, supply chains, funding stories, 'how money/data moves'.  
**Avoid for:** Short 2-node relations (use U-DIA-SOURCE-TO-DESTINATION-LINK).  
**Variations:** Feedback loop drawn back from end to start; Final node triggers a pile of items dropping in  
**Combines with:** U-DIA-SOURCE-TO-DESTINATION-LINK; U-DIA-CAMERA-CHASES-DRAWING-TIP  
**Sources:** gvpzz68b [0.3, 8.6], 6f80323d [1.9, 6.5]

## U-DIA-CYCLE-STEP-TRAVELLER: A single traveller steps around a closed loop, stage by stage
*occasional · 2 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** This is a repeating cycle; here is each stage in order.  
**Why it works:** One moving token gives the eye a single focus; each stop reveals one stage label, so the cycle is read in order and its closure is felt when the traveller returns home.

**Sequence**
1. Ring/polygon outline and core label visible
2. Traveller sits at stage 1 with its label
3. Glides a quarter (or one edge) with a bright trailing arc; the travelled edge turns solid
4. Previous label fades, next label blurs in; badge stamps at the corner
5. Repeat; final pull-back shows the closed shape and the centre mark

**Timing:** duration_s: glide ~1.2-1.5; rest ~1.5 per stage; pacing: Measured: ~1.2 s glide, ~1.5 s rest. Rests carry narration.  
**Easing:** Glide LIB['inOut.cubic'] (measured ease-in-out peaks); camera follow drag() with lag; pull-back C.heavy.  
**Motion character:** Calm, rhythmic, inevitable; trail fades behind the traveller.

**Build** (`CycleTraveller`; props: stages: string[]; shape: 'circle'|'polygon'; glide: s; rest: s; followCam: boolean)
- Stage i occupies [i*(glide+rest), ...]; traveller arc-length = (i + LIB['inOut.cubic'](glideProgress)) * L/n.
- Position via getPointAtLength on the closed path.
- Trail: draw a solid copy of the path from (pos - trailLen) to pos with an opacity gradient; polygon variant leaves travelled edges solid.
- Labels: outgoing fades, incoming blur-in at arrival.
- followCam: Camera centred on drag(traveller) then final fit.

**Needs:** Stage labels (3-6) and a closed path. · **Tools:** remotion; svg  
**Use for:** Lifecycles, feedback loops, habit loops, iterative processes.  
**Avoid for:** Linear processes with a definite end.  
**Variations:** Ring segment lights up behind the dot; Dashed polygon turns solid edge by edge with badges stamped at corners; Stage cards expand at each stop  
**Combines with:** U-DIA-CYCLE-CLOSES-ON-LAST-EDGE; U-DIA-CAMERA-CHASES-DRAWING-TIP  
**Sources:** nqqyas9n [0.1, 7.5], 85zgcrfo [0.1, 10.6]

## U-DIA-FLOW-THROUGH-STAGES: Objects fall through staged containers that react as they pass
*occasional · 2 clips · max craft 2 · complexity 3 · basis estimated*

**Communicates:** How things move through a process (a funnel, a pipeline of accounts or stages).  
**Why it works:** Gravity is an intuitive flow model: items visibly passing each stage, and stages flashing as they pass, make throughput and order obvious without any arrows.

**Sequence**
1. Containers/tiers build (dropped in one by one)
2. Items start falling from the top
3. Each item drops through openings from stage to stage
4. Stages flash or glow as items pass
5. Camera follows the stream downstream (optional)

**Timing:** duration_s: build ~1; stream continuous at ~3-4 items/s; tier flash ~0.3; pacing: Continuous, loopable stream under narration.  
**Easing:** Fall LIB['in.quad'] (gravity), small bounce on landing via withBounce; tier flash out.expo decay.  
**Motion character:** Physical, playful, steady.

**Build** (`GravityStages`; props: stages: {label, rect, opening}[]; rate: items per second; item: ReactNode)
- Pre-compute each item's path as keyframes (spawn time = i/rate): fall to stage k opening, slide along floor, fall to next.
- Evaluate position per frame from those keyframes (frame-pure; no simulation state).
- Each stage flash intensity = sum of exp decays from item pass times.
- Randomise x offsets with rand(i).

**Needs:** Stage geometry and an item sprite. · **Tools:** remotion; svg  
**Use for:** Funnels, money flow between accounts, conversion stages, filtering.  
**Avoid for:** Abstract relations without direction.  
**Variations:** Funnel built from dropped rings, tiers flash as items pass; Coins pouring through a chain of labelled containers  
**Combines with:** U-DIA-BINARY-VERDICT-BY-PHYSICS; U-DIA-GRAVITY-STACKED-HIERARCHY  
**Sources:** ds0hxgap [0.3, 10.6], yqadhrt8 [0.1, 3.3]

## U-DIA-BINARY-VERDICT-BY-PHYSICS: Items are judged physically: attracted, absorbed or bounced off
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** One side accepts or attracts this; the other rejects or repels it.  
**Why it works:** Physical reactions (snap, absorb, ricochet) carry an instant emotional verdict; using the same input for both sides makes the comparison fair and the difference undeniable.

**Sequence**
1. Two receivers in place
2. Token falls toward one side
3. It snaps on and stacks / is absorbed with a pulse, or ricochets off
4. Repeat for the other side or for more tokens, building two piles

**Timing:** duration_s: falls 0.3-0.4; ricochet ~0.5; pulse ~0.4; drop series ~2; pacing: Alternate sides so the contrast is clear; repeat the same input.  
**Easing:** Fall LIB['in.cubic']; snap with a hard stop (no overshoot) for attraction; ricochet arc() with gravity; pulse out.expo.  
**Motion character:** Weighty and physical; contrast between a clean snap and a bouncy reject.

**Build** (`PhysicsVerdict`; props: receivers: {pos, behaviour:'attract'|'absorb'|'reject'}[]; tokens: {label, target}[])
- Token fall: y with LIB['in.cubic'] to the receiver's contact point.
- attract: x/y snap to the stack slot (stackIndex * h) in 3 frames.
- absorb: scale down into receiver + ring pulse scale 1 -> 2, opacity 1 -> 0.
- reject: arc() bounce away with rotation, then fall off frame.
- Stagger tokens by react(i).

**Needs:** Two receivers and tokens. · **Tools:** remotion; svg; r3f  
**Use for:** Us vs them, good vs bad fit, what attracts customers, sorting.  
**Avoid for:** Neutral comparisons.  
**Variations:** Magnet poles building two stacks of labelled tokens; Same object dropped on two options: one ricochets, one absorbs and pulses  
**Combines with:** U-DIA-FLOW-THROUGH-STAGES; U-DIA-DIRECT-VS-DETOUR-PATH  
**Sources:** s3h9g21u [2.0, 4.0], 61oxwws0 [0.9, 4.3]

## U-DIA-EVIDENCE-BOARD: Investigator board: marker rings and string link a hub to evidence
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** We are connecting the dots: these clues all point to one conclusion.  
**Why it works:** The detective-board look borrows an instantly recognised visual language for investigation; marker circles and strings drawn on top of photos give urgency and a sense of discovery.

**Sequence**
1. Board and photos in place (or pinned in)
2. A marker ring is scribbled around the hub title
3. Arrows/strings draw from the hub to each photo
4. A second ring circles the key detail in each photo
5. Camera drifts or cuts between connections

**Timing:** duration_s: 0.3-0.5 per stroke; total 3-8; pacing: Stroke-by-stroke write-on; camera does slow drifts between.  
**Easing:** Marker write-on near-linear (LIB['inOut.sine']); camera C.drift.  
**Motion character:** Urgent, handmade; slight line jitter.

**Build** (`EvidenceBoard`; props: hub: string; photos: {src, pos, circleAt?}[]; links: 'string'|'arrow')
- Marker ring: a slightly overlapping ellipse path (start and end overshoot) drawn with evolvePath and wiggle-jittered points.
- Strings: straight lines from pin to pin drawn in order; arrows as hand-drawn curves.
- Photos pin in with a small drop + rotation settle.
- Camera: slow C.drift moves between links.

**Needs:** Photos, a hub title, texture background. · **Tools:** remotion; svg  
**Use for:** Investigations, true-story explainers, 'why did this happen', mystery hooks.  
**Avoid for:** Upbeat product marketing, clean corporate tones.  
**Variations:** Red string between pinned prints, rectangle with diagonals; Marker rings and arrows on grid paper  
**Combines with:** U-DIA-SUBJECT-CALLOUT-TETHERS; U-DIA-CAMERA-TOURS-CHAIN-THEN-WIDE  
**Sources:** 6zxjkd0g [1.2, 5.4], tx4l5r70 [0.4, 8.6]

## U-DIA-OVERVIEW-THEN-FOCUS-STEP: Flash the whole map, then push in on one step while the rest blurs
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Here is the whole process; now we zoom into this part.  
**Why it works:** A quick overview gives orientation; the push plus depth-of-field isolates one step without removing context.

**Sequence**
1. Whole map shown for a beat
2. Camera pushes toward one step
3. Other nodes defocus and dim
4. The focused step becomes the next scene

**Timing:** duration_s: overview 0.4-1; push 0.4-0.8; pacing: Use as a chapter opener; repeat per step.  
**Easing:** Push C.heavy; blur ramps with the same progress.  
**Motion character:** Decisive push, soft falloff on the unfocused nodes.

**Build** (`FocusStep`; props: map: ReactNode; target: node id; holdOverview: seconds)
- Hold the map for holdOverview.
- Camera keyframe to the target's rect with C.heavy.
- Blur each non-target node by mix(0, 8px, p) scaled by distance; dim opacity to 0.4.

**Needs:** A process map. · **Tools:** remotion; svg  
**Use for:** Chaptered explainers, multi-step product tours.  
**Avoid for:** Single-idea scenes.  
**Variations:** Return to overview between steps; Focus with a ring highlight instead of blur  
**Combines with:** U-DIA-ONE-NODE-TO-WHOLE-MAP  
**Sources:** mzfdpnuv [0.0, 0.8]

## U-DIA-CHAOS-SETTLES-INTO-STRUCTURE: Loose nodes swirl, link up and lock into a shape
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Scattered parts come together into one working system.  
**Why it works:** A decaying spin turns randomness into order in front of the viewer; edges drawing during the swirl make the connection feel earned before the labels name it.

**Sequence**
1. Nodes drift on a shared orbit
2. Edges draw between them one by one while they spin
3. Spin decays until the shape locks
4. Nodes recolour and labels pop at each corner

**Timing:** duration_s: swirl 2-2.5 decaying; labels ~0.6; pacing: Lock just before the narration names the system.  
**Easing:** Angular velocity decays exponentially (ramp with LIB['ramp.slowDown']); label pops spring with light overshoot.  
**Motion character:** Loose and floaty becoming crisp; the lock is the beat.

**Build** (`SwirlLock`; props: nodes: final positions; spinDeg: total extra rotation; edgesOrder: pairs)
- Rotation(frame) = spinDeg * (1 - ease(progress)) using LIB['ramp.slowDown'] or out.expo; radius also eases from scattered to final.
- Edges are drawn between current node positions (path rebuilt per frame) with a dash-length progress.
- At lock frame tween node fill colour and spring in labels.

**Needs:** Final polygon positions and labels. · **Tools:** remotion; svg  
**Use for:** Teams, frameworks, triads (people/process/tools), integration stories.  
**Avoid for:** Large networks.  
**Variations:** Nodes fly in from off-frame instead of orbiting; Final shape is a pentagon with a centre mark  
**Combines with:** U-DIA-CYCLE-CLOSES-ON-LAST-EDGE  
**Sources:** 694ruhzf [0.1, 3.6]

## U-DIA-SERPENTINE-STEP-LAYOUT: Many steps snake in rows joined by one line with U-turns
*occasional · 1 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** A long process with a single continuous thread.  
**Why it works:** Reading left-right then right-left with rounded U-turns fits 8-12 steps on one screen without losing the sense of one continuous path.

**Sequence**
1. Layout is revealed whole by a camera pull-out
2. Optional: connector draws through rows in reading order

**Timing:** duration_s: static layout; reveal 1-1.5; pacing: Use after the steps have been introduced individually.  
**Easing:** Pull-out C.heavy; optional draw LIB['inOut.quad'].  
**Motion character:** Calm; the layout does the work.

**Build** (`SerpentineSteps`; props: steps: string[]; perRow: number)
- Lay out rows; reverse every other row's x order.
- Build one path through all nodes with arc U-turns at row ends.
- Reveal via Camera pull-out or draw the path with evolvePath.

**Needs:** 8-12 short step labels. · **Tools:** remotion; svg  
**Use for:** Recaps of many steps, 'the whole journey' summary.  
**Avoid for:** Introducing each step for the first time.  
**Variations:** Combine with a progress fill (U-DIA-PROGRESS-FILL-UNLOCKS-NODES)  
**Combines with:** U-DIA-PROGRESS-FILL-UNLOCKS-NODES; U-DIA-ONE-NODE-TO-WHOLE-MAP  
**Sources:** 4wuv3jes [12.6, 14.0]

## U-DIA-STEP-ROW-TILTS-TO-FLOOR: A readable step row tilts back onto a floor plane
*occasional · 1 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** These steps form a path we are about to walk.  
**Why it works:** Building flat keeps text legible; tilting afterwards turns the list into a physical road with depth, a scene change without a cut.

**Sequence**
1. Steps build flat one by one
2. The whole row rotates back into perspective as if laid on a floor
3. Optional: camera travels along it

**Timing:** duration_s: 0.5 per step; tilt ~0.8; pacing: Tilt after the last step has been read.  
**Easing:** Tilt LIB['inOut.cubic']; steps C.land.  
**Motion character:** Weighty single rotation of a rigid plane.

**Build** (`TiltRow`; props: steps: string[]; tiltDeg: number; axis: 'x'|'y')
- Build cards with stagger.
- Wrap in a container with perspective 1200px; tween rotateX (and slight rotateZ) to tiltDeg with LIB['inOut.cubic'].
- Optionally travel a Camera along the floor afterwards.

**Needs:** Step cards. · **Tools:** remotion; css-3d  
**Use for:** Roadmaps, transitions from list to journey.  
**Avoid for:** Text-heavy steps (unreadable after tilt).  
**Variations:** Tilt onto a wall instead of a floor  
**Combines with:** U-DIA-PROGRESS-FILL-UNLOCKS-NODES  
**Sources:** spw8uegb [0.4, 4.0]

## U-DIA-OBJECT-ASSEMBLES-PER-STEP: A central object gains one fragment per step until complete
*occasional · 1 clips · max craft 2 · complexity 3 · basis estimated*

**Communicates:** Each step contributes one part of the whole.  
**Why it works:** Tying every step to a visible fragment makes progress cumulative; the final pull-out shows the complete object surrounded by the steps that built it.

**Sequence**
1. Incomplete object shown
2. Camera pans to step 1's quadrant; label appears; a fragment snaps into the object
3. Repeat per step
4. Pull-out reveals the whole object and every step

**Timing:** duration_s: ~1.5 per step; pull-out ~1.4; pacing: One step per narrated point.  
**Easing:** Camera LIB['inOut.cubic']; fragment snap spring({damping:0.7}) with drag() follow-through.  
**Motion character:** Building, satisfying clicks.

**Build** (`AssembleObject`; props: fragments: {shape, from:[x,y]}[]; steps: string[])
- Each fragment travels from its step's quadrant to its slot with springTo.
- Camera keyframes per step quadrant, then fit-all.

**Needs:** An object split into fragments. · **Tools:** remotion; svg  
**Use for:** Frameworks with 3-5 pillars, 'what makes X', product anatomy builds.  
**Avoid for:** Unrelated lists.  
**Variations:** Fragments fly from the step label into the object  
**Combines with:** U-DIA-CAMERA-TOURS-CHAIN-THEN-WIDE  
**Sources:** x7o07za4 [0.5, 8.4]

## U-DIA-ARC-GAUGE-COLLECTOR: A semicircular gauge collects list items around a flipping centre coin
*occasional · 1 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** A set of items, each named in turn, all belonging to one centre.  
**Why it works:** Positions around the arc give order and a sense of filling up; the centre coin flipping edge-on to swap its icon makes each new item a small event without moving the layout.

**Sequence**
1. Arc draws, first label at the left base
2. Next label fades in at the next angle
3. Coin squashes to edge-on in X, swaps icon, expands
4. Repeat to the right base

**Timing:** duration_s: ~0.8-1.0 per item; flip ~0.17; pacing: Measured: about one item per second; flip is very short.  
**Easing:** Flip LIB['inOut.quad'] on scaleX 1 -> 0 -> 1; labels C.reveal.  
**Motion character:** Neat and mechanical; the flip is a quick wink.

**Build** (`ArcGauge`; props: items: {label, icon}[]; arcDeg: 180|360)
- Label i at angle = -180 + i*arcDeg/(n-1).
- Coin: scaleX keyframes per item (0.085 s down, 0.085 s up) swapping icon at scaleX=0.
- Optional arc fill: stroke progress = i/(n-1).

**Needs:** Item labels and icons. · **Tools:** remotion; svg  
**Use for:** Lists of 4-7 features or benefits, 'everything included'.  
**Avoid for:** Long labels.  
**Variations:** Full circle for a cycle; Arc fills with colour as items add; Numbers instead of icons  
**Combines with:** U-DIA-CYCLE-STEP-TRAVELLER  
**Sources:** 7dc04jos [4.5, 7.6]

## U-DIA-DOMINO-ESCALATION: Labelled blocks of growing size knock each other over
*occasional · 1 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Small actions compound into big results.  
**Why it works:** Dominoes are a universal metaphor for chain reaction; growing sizes make the escalation literal, and following the impact point keeps tension before the wide reveal of the whole fallen chain.

**Sequence**
1. First small block tips
2. Each fall hits the next, bigger block; frame tracks the impact point
3. Camera widens to reveal the whole fallen chain

**Timing:** duration_s: 1.0-1.4 per fall; total 4-6; pacing: Falls can accelerate slightly; abrupt stops on impact.  
**Easing:** Rotation LIB['in.cubic'] then hard stop; camera follow C.heavy.  
**Motion character:** Heavy, compounding, abrupt impacts.

**Build** (`DominoChain`; props: blocks: {label, h}[]; perFall: s)
- Block i rotates around its base edge 0 -> ~75 deg starting when block i-1 reaches contact angle.
- Camera x follows the active impact point with drag(); final keyframe fits all.

**Needs:** Block sizes and labels. · **Tools:** remotion; r3f  
**Use for:** Compounding growth, habit stacking, chain reactions.  
**Avoid for:** Cycles or parallel factors.  
**Variations:** Equal blocks for plain chain reactions  
**Combines with:** U-DIA-CAMERA-TOURS-CHAIN-THEN-WIDE  
**Sources:** jduqxkn4 [1.4, 7.0]

## U-DIA-GRAVITY-STACKED-HIERARCHY: Hierarchy tiers drop onto each other, then focus climbs to the top
*occasional · 1 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** These levels build on each other, and the top is what matters.  
**Why it works:** Dropping largest-first builds a stable base the eye accepts as foundation; climbing to the apex with a callout points at the goal.

**Sequence**
1. Base tier drops in
2. Smaller tiers drop on top, largest to smallest
3. Camera rises to the top tier
4. Callout labels it

**Timing:** duration_s: ~0.35 between drops; push ~0.7; pacing: Quick build, slower climb.  
**Easing:** Drops LIB['in.quad'] with withBounce on landing; push C.heavy.  
**Motion character:** Weighty stacking, satisfying landings.

**Build** (`DropStack`; props: tiers: {label, w}[]; apexCallout: string)
- Tier i falls from above frame to its slot at start + 0.35*i with LIB['in.quad'] + withBounce.
- Camera keyframe to the apex; draw a callout with U-DIA-SUBJECT-CALLOUT-TETHERS.

**Needs:** Tier shapes and labels. · **Tools:** remotion; svg  
**Use for:** Maslow-style hierarchies, foundations-to-goal stories.  
**Avoid for:** Equal-weight lists.  
**Variations:** Inverted stack for funnels  
**Combines with:** U-DIA-SUBJECT-CALLOUT-TETHERS; U-DIA-FLOW-THROUGH-STAGES  
**Sources:** g1bqtoj8 [0.2, 2.4]
