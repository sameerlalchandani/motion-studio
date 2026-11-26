# LOGO recipes (37)

## U-LOGO-RADIAL-MULTIPLY: One mark or point multiplies radially into a symmetric figure
*signature · 4 clips · max craft 4 · complexity 2 · basis measured*

**Communicates:** One idea generates a system.  
**Why it works:** Rotational copies around a common centre create symmetry the eye finds satisfying and turn a single mark into a richer emblem or a set of related items.

**Sequence**
1. Single element appears (tumbling tile, spinning mark or glowing point)
2. Copies spawn from its centre
3. Each rotates or travels to its angular offset (quarter turns, pinwheel steps, ring nodes)
4. Figure settles; optional ring or outline draws through the copies and can reshape into a window for the next image

**Timing:** duration_s: 0.3-1.7; pacing: Burst is short (0.3-0.6 s); pinwheel shedding can run ~1.6 s.  
**Easing:** Spawn on LIB['out.cubic'] with a slight overshoot via springTo damping 0.7; pinwheel on LIB['inOut.cubic']; nodes then drift with C.drift.  
**Motion character:** Crisp, mechanical symmetry; overshoot small.

**Build** (`RadialMultiply`; props: item: ReactNode; count: number; angleStep: deg; radius: px; mode: 'burst' | 'shed' | 'nodes')
- For copy i: angle = i*angleStep; pos = polar(radius*p, angle); rotate = angle*p where p = springTo(...)
- 'shed': copies appear one at a time at the rotating master's current angle, with react(i)
- 'nodes': points split from centre, then a gradient ring (strokeDashoffset) draws through them
- Frame-to-window: outline rect path morphs to a wider aspect, image fills it with a mask

**Needs:** Mark or tile; optional ring path. · **Tools:** remotion; svg  
**Use for:** Emblem builds, 'system' or 'platform' stories, transitions into feature showcases.  
**Avoid for:** Asymmetric marks that look broken when rotated.  
**Variations:** Plus-shaped cross of four quarter-turn copies; Pinwheel shed by a spinning tile; Point splits into ring nodes; Satellites fenced by an outline that becomes a window  
**Combines with:** U-LOGO-SPLIT-INTO-SIBLINGS; U-LOGO-ORBIT-AROUND-CORE  
**Sources:** ofwwug96 [2.2, 2.6], 68xz6b0t [1.0, 2.0], 8vbwclco [0.8, 2.4], rmpxztsz [1.2, 2.9]

## U-LOGO-CONTENT-COLLAPSES-INTO-MARK: Busy content funnels, squashes or collapses into the mark
*signature · 4 clips · max craft 4 · complexity 3 · basis measured*

**Communicates:** All of this comes from one brand.  
**Why it works:** Collapse turns a montage into a single point of attribution: the content's energy is literally absorbed into the logo, which makes an ending feel earned.

**Sequence**
1. Content shown (cards around a title, a spinning card ring, a montage)
2. Content accelerates inward (radius shrinks, cards squash scaleX toward a tile)
3. All overlap as one small shape, which flips edge-on or blurs
4. Returns as the mark (glass tile, badge), grows to size
5. Wordmark slides out beside it or a sheen sweeps it

**Timing:** duration_s: 1.0-3.0; pacing: Collapse ~0.3-0.6 s, then flip/grow ~0.4-0.8 s.  
**Easing:** Collapse on LIB['in.cubic'] (accelerating in); flip and grow on C.land; squash on C.whip.  
**Motion character:** Implosive then calm; motion blur at peak speed.

**Build** (`CollapseIntoMark`; props: items: ReactNode[]; mark: ReactNode; mode: 'funnel' | 'ring' | 'squash')
- Funnel: each card position tween to centre with LIB['in.cubic'], scale to 0.2, add blur
- Ring: radius tween to 0 while spin speed rises; at r=0 swap to the single tile
- Flip tile rotateY 0 to 90 (swap content) to 0 on C.land
- Glass: backdrop-filter blur + white 12% fill + 1px highlight border

**Needs:** Content cards; mark; optional glass tile treatment. · **Tools:** remotion  
**Use for:** Outros after a montage, product idents ending a feature tour.  
**Avoid for:** Openers (there is nothing to collapse yet).  
**Variations:** Card ring collapses into a frosted glass tile; Content card squashes sideways into the tile beside it; Montage shrinks to a dot that flips into the mark  
**Combines with:** U-LOGO-LOCKUP-MAKE-ROOM; U-LOGO-EDGE-ON-FLIP-BEAT  
**Sources:** olj6ytsc [14.2, 16.5], cw04is4g [1.0, 2.7], y5dt8eg8 [0.0, 3.2], uvz1jhwv [0.3, 2.8]

## U-LOGO-EDGE-ON-FLIP-BEAT: Edge-on flip as a beat: the mark turns to a sliver and back
*signature · 3 clips · max craft 4 · complexity 2 · basis measured*

**Communicates:** A heartbeat or step change carried by the brand itself.  
**Why it works:** Passing through edge-on hides the mark for one or two frames, which is a natural place to swap content; repeated, it becomes a metronome the viewer syncs to.

**Sequence**
1. Mark face-on
2. Rotates on Y (or tumbles on X) to edge-on
3. Content behind/beside swaps while the face is hidden
4. Returns face-on as the new label arrives
5. Repeat per step; a final flip to edge-on can be the exit

**Timing:** duration_s: 0.35-0.6 per flip; pacing: Cycle ~1 s per step when used as a metronome; single flip as a closing accent.  
**Easing:** LIB['inOut.cubic'] per half-turn; label arrives with C.land as the face settles.  
**Motion character:** Crisp and regular; optional rim light catching at edge-on.

**Build** (`FlipBeatCoin`; props: mark: ReactNode; beats: number[] (frames); axis: 'x' | 'y'; labels: string[]?)
- rotate = 180 * floor-per-beat + 180 * progress(frame, beat, 11, LIB['inOut.cubic'])
- Show back face as the same mark (backface mirrored) or render a rim: stack 6 copies at translateZ -1..-6 in a darker tone
- Swap label index when |cos(rotation)| < 0.1
- In R3F: a CylinderGeometry coin in Studio with a rim light

**Needs:** Mark, optional rim geometry; labels. · **Tools:** remotion; r3f?  
**Use for:** Process steps, idle loops, closing accents, feature lists keyed to the logo.  
**Avoid for:** Text-heavy marks (mirror image is visible mid-turn).  
**Variations:** Idle loop of slow flips; Single closing flip after everything is in place; Final flip as the exit  
**Combines with:** U-LOGO-TUMBLE-RESOLVES-FRONTAL; U-LOGO-ROW-ACCENT-PASS  
**Sources:** phf7yt5z [3.3, 7.27], qmunr0u8 [6.8, 7.4], 38cm6qud [0.5, 3.67]

## U-LOGO-LIGHT-REVEALS-STILL-MARK: The mark never moves; light uncovers it
*signature · 3 clips · max craft 4 · complexity 3 · basis measured*

**Communicates:** Gravitas: the brand was always there, now you can see it.  
**Why it works:** Withholding motion from the subject and moving only light creates stillness and suspense; the reveal feels cinematic and premium.

**Sequence**
1. Near-black frame
2. Light appears (crack of a door, a highlight, a horizon glow)
3. Light widens or slides; the name is visible only where lit
4. Brightness rises to full
5. Optional dissolve from the lit/metal version to the flat logo

**Timing:** duration_s: 0.7-6.6; pacing: Door/wedge ~0.7 s crack-to-full; metal highlights can run ~6 s for slow idents.  
**Easing:** Light growth on LIB['inOut.sine'] or C.heavy; dissolve linear over ~0.7 s.  
**Motion character:** Still subject, moving light; no bounce.

**Build** (`LightReveal`; props: mark: ReactNode; light: 'wedge' | 'sweep' | 'horizon'; frames: number)
- Wedge: polygon from door base whose far edge angle widens with door angle; use it as a mask over the name
- Sweep: gradient highlight stripes moving across a dark mark with mix-blend 'screen'
- Horizon: radial gradient arc at bottom; name opacity/brightness grey to white on C.land
- Metal: R3F Studio extruded mark, animate a rect light position; crossfade to flat SVG

**Needs:** Mark; light shape (wedge polygon, gradient arc); optional 3D metal version. · **Tools:** remotion; r3f?  
**Use for:** Premium and cinematic idents, title cards, story openings.  
**Avoid for:** Fast social hooks.  
**Variations:** Door opens and casts the name in its light; Moving highlights bring a metal logo out of black; Wordmark brightens over a glowing planet rim  
**Combines with:** U-LOGO-OUTLINE-THEN-FILL; U-LOGO-TUMBLE-RESOLVES-FRONTAL  
**Sources:** snm48ntg [2.2, 3.2], ty22gk2j [8.0, 10.0], b83u0301 [0.0, 6.6]

## U-LOGO-CONTAINER-MORPH-HOLDS-TEXT: The container shape morphs and becomes the vessel for the brand name
*signature · 2 clips · max craft 4 · complexity 3 · basis measured*

**Communicates:** Form and message change together; the shape is the transition.  
**Why it works:** Morphing the container (ribbon to horn, circle to rounded square) while its text deletes and retypes means the frame never cuts; the eye follows the shape into the new state.

**Sequence**
1. Container in its first state (wide ribbon, round badge with a word)
2. Retract or squash: ribbon trims to a short stub, circle squashes toward a square
3. Hold a beat (~0.4 s)
4. Expand into the new shape (horn flaring on a concave taper) or settle as the square
5. Text fills in: letters fade left to right inside the flare, or the old word deletes backwards and the new one types

**Timing:** duration_s: 0.6-3; pacing: Morph 0.1-0.9 s; retype ~2 frames per letter.  
**Easing:** Flare on C.land; retract on LIB['inOut.cubic']; fast morphs can be stepped on twos with a slight boil.  
**Motion character:** Elastic shape logic, crisp text.

**Build** (`ContainerMorphText`; props: paths: string[] (shape states); texts: string[]; morphFrames: number)
- Interpolate path points between states (same point count) with the chosen ease
- Horn: polygon whose right-end height grows on a concave taper as x extends
- Text clipped by the container; TypeOn for retype; per-letter fade for the flare

**Needs:** Container path states with matching point counts. · **Tools:** remotion; svg  
**Use for:** Idents with a strong brand shape; before/after word swaps.  
**Avoid for:** Brands without a shape language.  
**Variations:** Badge morph with word erase and retype; Ribbon retracts then flares into a horn  
**Combines with:** U-LOGO-LOCKUP-MAKE-ROOM; U-LOGO-MARK-AS-WIPER  
**Sources:** ulztdhxu [1.9, 5.0], 53xyvnfr [1.97, 2.53]

## U-LOGO-DIVE-THROUGH-MARK: Camera dives into a mark until its colour becomes the next scene
*signature · 1 clips · max craft 4 · complexity 2 · basis estimated*

**Communicates:** Step into the brand's world.  
**Why it works:** Exponential scale into one element turns it into a portal; the colour field it leaves behind becomes the next background, so the cut is invisible.

**Sequence**
1. Word holds with one letter replaced by a coloured orb or mark
2. Scale accelerates toward that element; neighbours blur past the edges
3. Gradient fills the frame
4. Gradient begins to flow; next scene's content builds on it

**Timing:** duration_s: 0.6-0.8; pacing: A transition beat between intro and content.  
**Easing:** LIB['in.expo'] for the dive (accelerating), then a gentle C.drift on the gradient flow.  
**Motion character:** Accelerating, committed; no settle until the new scene.

**Build** (`DiveThroughMark`; props: target: {x,y} (dive point); frames: number; toScale: number (~40))
- scale = tween(frame, s, frames, 1, toScale, LIB['in.expo']) with transformOrigin at target
- Add horizontal blur proportional to d(scale)/dframe for neighbours
- Underneath, mount the next scene's gradient background; crossfade when scale > toScale*0.6

**Needs:** Mark or orb with a gradient that works full-frame. · **Tools:** remotion; svg  
**Use for:** Intro to app demo, hook to body handoff, brand colour world openings.  
**Avoid for:** Mid-sequence where continuity of layout matters.  
**Variations:** Dive into the last letter of a headline instead of a mark  
**Combines with:** U-LOGO-OPEN-INSIDE-MARK-PULL-BACK; U-LOGO-MARK-REPLACES-LETTER  
**Sources:** azim48qo [0.8, 1.5]

## U-LOGO-RING-CLOSE-TRIGGERS-MARK: A drawn ring or outline closes and its completion delivers the mark
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Something was being completed, and the brand is what completion looks like.  
**Why it works:** A stroke sweeping round a closed path is a progress bar the eye reads without instruction; the viewer waits for the gap to close, so the payoff (mark pops, icon swaps, badge stops upright) lands exactly where attention peaks.

**Sequence**
1. Start from a point or a faint placeholder (dim icon, dashed circle, nothing)
2. Stroke extends from 12 o'clock (or from a dot) and travels the closed path, turning corners if rectangular
3. Optionally the mark inside rotates in step with the sweep, as if wound up by it
4. At closure: inner glyph scale-pops, the placeholder icon swaps to the brand mark, or a sticker-like mark slaps into the drawn slot
5. Hold; ring may keep a soft glow

**Timing:** duration_s: 1.0-2.5; pacing: The draw is the build-up (1-1.5 s); the payoff is a fast 0.15-0.4 s pop so the close reads as a beat.  
**Easing:** Draw near-linear or C.drift so the speed feels mechanical; payoff with springTo (damping ~0.6) or withBounce(C.land, 0.35). A winding mark uses C.land so it decelerates to upright with the ring.  
**Motion character:** Even, mechanical sweep then one elastic snap; the only overshoot is on the payoff.

**Build** (`RingCloseReveal`; props: shape: 'circle' | 'roundRect' | 'dashed'; drawFrames: number; payload: ReactNode (mark); payoff: 'pop' | 'swap' | 'slap' | 'wind'; placeholder: ReactNode? (shown before closure))
- Measure path length once with getTotalLength(); drive strokeDashoffset from progress(frame, start, drawFrames, C.drift)
- Put a small radial-gradient dot at getPointAtLength(len*p) for the glowing head
- payoff 'pop': scale = springTo(frame, closeFrame, 0, 1, {damping: 0.6}); 'swap': crossfade placeholder to mark over 3 frames at closeFrame
- 'wind': rotate the mark by (1-p)*-360 eased with C.land so it stops upright as the ring closes
- 'slap': mark scale 1.25 to 1 with withBounce plus a 6-frame skew 'curl' for a sticker feel

**Needs:** Mark as SVG or PNG; enclosing shape path; optional second (placeholder) icon. · **Tools:** remotion; svg  
**Use for:** Creator idents, 'find me on' handoffs, completion or achievement moments, app badges.  
**Avoid for:** Marks without a clear enclosing shape; scenes that already use a progress ring for data.  
**Variations:** Rounded-rect frame for app-icon shapes; Segmented ring, one segment per platform before the swap; Dashed placeholder held empty ~1 s to build anticipation before the mark arrives  
**Combines with:** U-LOGO-OUTLINE-THEN-FILL; U-LOGO-LIQUID-LEVEL-IN-MARK; U-LOGO-HERO-POP-RETREAT-TO-LOCKUP  
**Sources:** 7kcyutuc [0.1, 1.7], 02mgovcf [8.1, 9.8], wh1toi1c [1.4, 4.4], yxg4qj33 [0.4, 3.0]

## U-LOGO-OUTLINE-THEN-FILL: The mark exists first as light or line on its contour, then the fill sweeps in
*common · 4 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** The brand is being drawn into existence: precise, engineered, worth the wait.  
**Why it works:** Showing the silhouette before the mass gives the viewer the shape to recognise first; the fill then reads as confirmation. Light on the edges also implies quality and material.

**Sequence**
1. Dark frame, mark invisible or a soft blur of light
2. Contour appears: orbs travel the edges leaving short streaks, or a blur collapses to a crisp outline, or 6-8 offset outline copies draw and converge
3. Optional: lockup swings up from edge-on while still an outline
4. Fill sweeps across diagonally or left to right (optionally white first with a shine, then a second sweep recolours to brand)
5. Mark settles to final size; glow fades

**Timing:** duration_s: 1.6-4.5; pacing: Long tracing phase (1.5-3 s) for idents; the fill is the quick release (0.5-1 s).  
**Easing:** Tracing on C.drift or linear; focus pull on LIB['out.expo']; fill wipe on C.reveal so most of the coverage happens early. Swing-up from edge-on on C.land.  
**Motion character:** Patient and luminous; no bounce. Echo copies converge with slight drag() lag per copy.

**Build** (`OutlineFillReveal`; props: paths: string[] (outline d); trace: 'orbs' | 'blur' | 'echo' | 'stroke'; fillStages: Array<{color, frames}>; swingUp: boolean)
- Outline: strokeDasharray = len, strokeDashoffset from progress(...); for 'orbs' render 2-3 dots at different path offsets and draw only a short trailing dash segment behind each
- 'blur': filter blur from 24px to 0 on LIB['out.expo'] while stroke opacity rises
- 'echo': N copies of the outline at y offsets (i-N/2)*6px converging with drag(frame, start, dur, lag)
- Fill: clipPath rect sweeping diagonally (rotate 25deg) with C.reveal; second stage uses a second clip with brand gradient
- Fade outline opacity out over the last 6 frames of the fill

**Needs:** Vector mark with clean outline paths (stroke version) and fill version. · **Tools:** remotion; svg  
**Use for:** Premium or tech brand idents, intros, outros where 3-6 s can be spent on the mark alone.  
**Avoid for:** Fast social hooks; marks with very complex interiors (outline becomes noise).  
**Variations:** Two-stage fill: white with a shine, then brand colour; Edge-on swing-up while still outline; Echo-outline stack that collapses into one  
**Combines with:** U-LOGO-RING-CLOSE-TRIGGERS-MARK; U-LOGO-LIGHT-REVEALS-STILL-MARK; U-LOGO-TUMBLE-RESOLVES-FRONTAL  
**Sources:** 7l2wmgy7 [0.4, 4.4], tqptpmbf [0.0, 1.6], lf3qpi42 [0.0, 3.5], dom19hcl [1.1, 3.7]

## U-LOGO-LOCKUP-MAKE-ROOM: Mark and wordmark make room for each other, the move revealing the name
*common · 4 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Symbol first, then its name: the full identity assembles as one gesture.  
**Why it works:** Tying the wordmark's mask to the mark's moving edge makes the name appear to come out from behind the symbol, so the lockup feels like one object, not two layers.

**Sequence**
1. Mark appears alone centred (pop, rise, or a thin sliver opening to full height)
2. Short hold
3. Mark eases sideways; the wordmark is revealed from the mark's trailing edge
4. Stacked variant: wordmark reveals first, mark drops in above and nudges it down
5. Optional flourish (small tail curl, sparkle) on the settle

**Timing:** duration_s: 0.8-3.0; pacing: Each step 0.5-0.8 s; the slide is the money move.  
**Easing:** Slide on C.heavy or LIB['inOut.cubic']; mask edge follows the mark's x exactly; drop-in with springTo damping 0.75.  
**Motion character:** Clean, weighted, one object pushing another.

**Build** (`LockupMakeRoom`; props: mark: ReactNode; wordmark: ReactNode; layout: 'horizontal' | 'stacked'; intro: 'pop' | 'bar' | 'rise')
- markX = tween(frame, s, 20, 0, -lockupW/2 + markW/2, C.heavy)
- Wordmark inside a div with overflow hidden whose left edge = markX + markW/2; the wordmark itself translates with the mark so it is uncovered, not slid
- 'bar' intro: scaleY from 0.04 to 1 on C.land
- 'rise' intro: springTo from below; an intro word exits upward with C.leave on contact

**Needs:** Symbol and wordmark as separate layers. · **Tools:** remotion  
**Use for:** Every logo ident, outro end cards, app intros.  
**Avoid for:** Marks without a separate symbol.  
**Variations:** Mark springs up and shoves an intro word ('Meet') off frame first; Mark opens from a flat sliver; Stacked lockup: mark drops on top  
**Combines with:** U-LOGO-HERO-POP-RETREAT-TO-LOCKUP; U-LOGO-MARK-AS-WIPER; U-LOGO-OPEN-INSIDE-MARK-PULL-BACK  
**Sources:** h71wbdtw [4.2, 7.2], a7v2d6e8 [1.6, 2.4], ssl73wcq [0.3, 2.7], 1qnxm1xc [5.8, 7.4]

## U-LOGO-TUMBLE-RESOLVES-FRONTAL: Mark tumbles or flies through 3D space and decelerates to dead frontal
*common · 4 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** A physical object arrives and presents itself.  
**Why it works:** Rotation through edge-on states shows the mark has thickness and weight; a long deceleration to perfectly frontal reads as the object choosing to face the viewer.

**Sequence**
1. Mark enters small and far, or from below rotated ~60-85 degrees on X (lying on a floor), or on a curved flyby
2. Spins through edge-on on one or more axes while travelling toward its rest position
3. Decelerates to face-on; small rotational overshoot and a damped wobble
4. Optional: crossfade 3D/chrome version to flat 2D version

**Timing:** duration_s: 1.2-2.5; pacing: Opening move of an ident; 1-2 s of spin, ~0.4-0.6 s settle.  
**Easing:** Rotation on C.land or LIB['out.quart'] (long ease-out); settle with withBounce(C.land, 1.2, {freq: 2, decay: 7}) on rotation only. Flyby snap-back on LIB['out.expo'].  
**Motion character:** Weighted, gyroscopic; overshoot is small (3-6 degrees) and dies fast.

**Build** (`TumbleToFront`; props: mark: ReactNode; from: {rx, ry, rz, y, scale}; frames: number; toFlat: boolean)
- rx/ry/rz = tween(frame, s, frames, from, 0, C.land) then add a damped wiggle: withBounce on the last 30%
- Translate from below or along arc() for flyby variants
- toFlat: mount the flat SVG on top and crossfade over 18 frames after rest
- 3D: extrude the SVG path (ExtrudeGeometry) inside Studio with HDRI for chrome

**Needs:** Mark (flat) and optionally an extruded 3D version. · **Tools:** remotion; r3f?  
**Use for:** Creator and channel idents, product logos, 3D brand intros.  
**Avoid for:** Minimal editorial brands that need stillness.  
**Variations:** Rise up from a floor plane on X; Multi-axis tumble from far away; Flyby circling the viewer then snapping back to the slot  
**Combines with:** U-LOGO-EDGE-ON-FLIP-BEAT; U-LOGO-OUTLINE-THEN-FILL; U-LOGO-LIGHT-REVEALS-STILL-MARK  
**Sources:** t7779jgo [0.3, 1.9], f57sxz2x [0.9, 2.1], ktxc6wd6 [0.1, 2.8], cn81hopn [0.3, 2.8]

## U-LOGO-ORBIT-AROUND-CORE: Marks or letters orbit a central core on tilted rings with depth
*common · 4 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** An ecosystem: the brand at the centre, everything else revolving around it.  
**Why it works:** Elliptical orbits with scale and occlusion by depth read as 3D with almost no cost; a fast whirl that decays to a slow drift shows energy, then calm.

**Sequence**
1. Core scales in with title
2. Satellites appear on ring paths (or letters scale in at the equator)
3. Rings whirl fast and decay to a slow drift, at different speeds
4. Near-side satellites scale up and pass in front; far-side pass behind the core
5. Optional slow camera pull-back to show the whole system

**Timing:** duration_s: 1.2-4; pacing: Whirl ~1 s decelerating, then linear drift as a held background.  
**Easing:** Angular velocity decays on C.land into constant drift; pull-back on C.heavy.  
**Motion character:** Gyroscopic energy settling into calm; depth sorting makes it feel solid.

**Build** (`OrbitSystem`; props: core: ReactNode; rings: Array<{radius, tilt, items: ReactNode[], speed}>; whirlFrames: number)
- angle(frame) = a0 + speed*frame + spinBoost*(1 - C.land(progress(frame, s, whirlFrames)))
- For each item: depth = sin(angle); scale = 0.75 + 0.25*depth; zIndex above core when depth > 0
- Letters ring: same maths per glyph, rotateY to face tangent, opacity dim on far side
- Pull-back: scale the whole group 1.25 to 1 on C.heavy

**Needs:** Core element, 3-12 satellite marks or a name. · **Tools:** remotion; svg; r3f?  
**Use for:** Ecosystem or integration stories, partner lists, claims surrounded by proof, idents.  
**Avoid for:** Busy scenes; marks that must stay legible while small.  
**Variations:** Name letters orbiting the mark; Two marks swapping sides on a half-orbit; Concentric rings around a claim  
**Combines with:** U-LOGO-DEPTH-CLOUD-SETTLES-TO-RING; U-LOGO-RADIAL-MULTIPLY  
**Sources:** 848y4pjm [0.3, 4.0], ty22gk2j [1.9, 4.0], 79c9wp1l [1.2, 6.2], 49au38ux [3.8, 5.0]

## U-LOGO-CRACK-OPEN-REVEAL: Mark cracks along a jagged line and opens to release or swallow something
*common · 4 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** There is something inside the brand: a surprise, a feature, a message.  
**Why it works:** A zigzag crack is universally read as 'breaking open'; the hinge or shell motion creates a moment of suspense, and what pops out inherits the mark's attention.

**Sequence**
1. Mark holds whole (~1 s)
2. Zigzag crack appears
3. Top half lifts on a hinge, arcs off to one side, or opens like a mouth
4. Inner content pops up with overshoot (or caption is pulled into the gap)
5. Hold; optional snap shut

**Timing:** duration_s: 1.3-3; pacing: Crack near-instant; open ~0.3-0.7 s; pop ~0.2 s; repeat ~0.5 s apart for rows.  
**Easing:** Open on C.land with a hinge rotation; shell arc via arc(); inner pop springTo damping 0.55; snap shut on LIB['in.cubic'].  
**Motion character:** Cartoon-physical; snappy hinge, bouncy pop.

**Build** (`CrackOpenMark`; props: mark: ReactNode; crackPath: string; mode: 'hinge' | 'shell' | 'jaws'; inner: ReactNode)
- Clip the mark twice with complementary clipPaths along crackPath
- 'hinge': top half rotate -35deg around the crack's end point on C.land
- 'shell': top half follows arc() to the side and lands with a small bounce
- Inner: scale springTo 0 to 1 from the gap

**Needs:** Round mark split into two layers along a zigzag path; inner content. · **Tools:** remotion; svg  
**Use for:** Announcements, feature reveals, playful brand idents, comparison rows.  
**Avoid for:** Serious or corporate tone; marks that should not be 'damaged'.  
**Variations:** Hatch a smaller logo; Swallow the caption like a mouth, then snap shut; Row of orbs cracking in sequence under a typed headline  
**Combines with:** U-LOGO-SPLIT-INTO-SIBLINGS; U-LOGO-BOUNCE-ROW-POP-DROP  
**Sources:** c0py7d6k [2.2, 3.6], dface5j5 [2.3, 3.6], 5i9xia58 [1.6, 4.7], b7e78ymp [0.3, 6.0]

## U-LOGO-BOUNCE-ROW-POP-DROP: Badges jump in from below with overshoot, bob as a group, then drop out in order
*common · 4 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** A lively crowd of logos (partners, platforms, features) in a playful, social tone.  
**Why it works:** Staggered jumps with overshoot read as personality; alternating heights and a shared bob make the group feel like characters; ordered exit gives closure.

**Sequence**
1. Badge 1 launches from below frame with blur and lands with overshoot
2. Badges 2..n follow ~0.2-0.25 s apart into a zigzag
3. Group bobs (and may drift sideways or spread)
4. Badges drop out in order

**Timing:** duration_s: 2.5-4; pacing: ~1 s in, ~1.2-1.5 s hold, ~1 s out.  
**Easing:** Launch with springTo damping ~0.5 (visible overshoot); bob with wiggle on y; drop with C.leave. Often stepped on twos for a hand-made feel.  
**Motion character:** Bouncy, cartoony, stepped on twos.

**Build** (`BounceRow`; props: items: ReactNode[]; zigzag: px; staggerFrames: number; onTwos: boolean)
- Item i: y = springTo(frame, s + react(i)*stagger, 300, slotY, {damping: 0.5})
- Bob: add wiggle(frame, {y: 6}) after landing
- Exit: tween to +300 with C.leave in order
- onTwos: quantise frame = frame - frame % 2 before all maths

**Needs:** 3-6 round marks. · **Tools:** remotion  
**Use for:** Social creators, partner and platform lists, playful brands.  
**Avoid for:** Premium or calm tones.  
**Variations:** Single logo jump-in, grow-and-rock, drop-out; Cluster pops bunched then spreads to zigzag  
**Combines with:** U-LOGO-STEPPED-SPOTLIGHT-ROW; U-LOGO-SELF-RECENTRING-ROW; U-LOGO-BACKDROP-DEMOTES-ON-ARRIVAL  
**Sources:** 8n7zynou [0.4, 3.9], 4zuoo8k9 [0.3, 4.0], vorro171 [0.4, 3.6], rwo3nw04 [0.1, 3.1]

## U-LOGO-MARK-AS-CHARACTER: The mark becomes part of a character: head, torso, or a mascot's prop
*common · 4 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** The brand has a personality and acts out a trait.  
**Why it works:** Giving the logo a body (or a body to the logo) anthropomorphises it instantly; a recognisable pose communicates a trait (thoughtful, strong, professional) in one frame.

**Sequence**
1. Mark appears (flip, pop, or slide in with blur)
2. Silhouette fades up beneath or bursts out from behind with overshoot
3. Pose holds; label pops beside
4. Optional accent pulse (flex) or idle loop (disc rotates, character blinks)

**Timing:** duration_s: 0.5-10; pacing: Entry 0.5-2.5 s; idle loops run as long as needed.  
**Easing:** Silhouette burst springTo damping 0.55; head flip on LIB['inOut.cubic']; idle rotation linear.  
**Motion character:** Charming, characterful.

**Build** (`MarkCharacter`; props: mark: ReactNode; body: ReactNode; pose: string; idle: boolean)
- Body anchored so the mark sits at the neck point
- Burst: body scale 0 to 1 from behind the mark with springTo
- Idle: disc rotate frame*0.6 deg; blink every ~2 s with a 3-frame scaleY

**Needs:** Round mark; silhouette art. · **Tools:** remotion; svg  
**Use for:** Mascot-friendly brands, social creators, recruitment and team intros.  
**Avoid for:** Serious corporate or luxury brands.  
**Variations:** Badge becomes a suited presenter's head; Logo as head of a posed silhouette; Arms sprout from the mark and flex; Mascot hugs the turning disc  
**Combines with:** U-LOGO-MARK-LANDS-ON-REAL-OBJECT; U-LOGO-HERO-POP-RETREAT-TO-LOCKUP  
**Sources:** p1um23h8 [4.6, 9.0], ean37cla [0.1, 1.0], ogdkjfsu [1.17, 3.2], irjvyi2q [0.3, 10.0]

## U-LOGO-LIQUID-LEVEL-IN-MARK: Liquid level rises, sloshes and drains inside the mark or its ring
*common · 3 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Loading, filling up, energy: the brand charges and settles.  
**Why it works:** A wavy liquid surface is instantly physical; its tilt and slosh give life to a static mark, and draining back reveals the clean logo as the end state or makes a seamless loop.

**Sequence**
1. Empty container with the mark visible (or a dark frame for the silhouette variant)
2. Outline arc sweeps from 12 o'clock while liquid rises with a tilted, moving wave surface
3. Full: hold with sloshing surface, glow peaks (the mark may be fully covered)
4. Reverse: arc unwinds, liquid drains, mark reappears; loop or end on the flat mark

**Timing:** duration_s: 2.7-8; pacing: Fill ~3 s, hold ~1-1.5 s, drain ~1.5-3 s; good as a looping idle.  
**Easing:** Level on LIB['inOut.sine'] (slow in/out like real fluid); wave phase linear in time; tilt amplitude damped with withBounce at the hold.  
**Motion character:** Heavy, viscous, never snappy; surface keeps moving even when the level holds.

**Build** (`LiquidFillMark`; props: mask: ReactNode (container shape); fillFrames: number; holdFrames: number; drainFrames: number; waveAmp: px; loop: boolean)
- level = rise then fall built from progress(...) segments with LIB['inOut.sine']
- Surface path: sample x across width, y = levelY + amp*sin(x*k + frame*w) + tilt*(x-cx); close the path to the bottom
- Clip the liquid path with the mark shape (SVG clipPath)
- Ring arc = strokeDashoffset tied to the same level value so both stay in sync
- Silhouette variant: start with bright banded fill + bloom, let bands sink and fade to the flat brand colour

**Needs:** Mark as a mask shape; brand colour; optional ring path. · **Tools:** remotion; svg  
**Use for:** Loader-style idents, wellness or drink brands, 'charging' metaphors, loops for live streams.  
**Avoid for:** Short hooks under 2 s; marks that must stay readable the whole time (the liquid covers it).  
**Variations:** Liquid-light bands that drain to a flat mark (no ring); Ring-only gauge without covering the mark  
**Combines with:** U-LOGO-RING-CLOSE-TRIGGERS-MARK; U-LOGO-OUTLINE-THEN-FILL  
**Sources:** zzscn38a [0.1, 7.9], u9kn7q1t [0.3, 7.4], 821ufteu [0.7, 3.4]

## U-LOGO-OPEN-INSIDE-MARK-PULL-BACK: Open inside the mark, then pull back fast to the logo
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** You were already inside the brand; now see it whole.  
**Why it works:** The first frame is abstract colour and shape, which creates a question; the pull-back answers it in under a second. Strong ease-out makes it feel like the mark lands rather than shrinks.

**Sequence**
1. Frame is filled by the mark (soft, blurred, colour field with a giant glyph edge)
2. Fast scale-down, blur clears as edges appear
3. Mark lands small with a slight overshoot or a strong ease-out
4. Optional: secondary icons pop out from behind it, or the mark slides aside for the name

**Timing:** duration_s: 0.3-1.0; pacing: Opening beat of a piece; the pull-back itself 0.3-0.9 s, then a short hold.  
**Easing:** Scale on LIB['out.expo'] or C.land (exponential ease-out); blur tied to scale; optional springTo overshoot (damping 0.7) at landing.  
**Motion character:** Explosive start, long settle; no anticipation.

**Build** (`PullBackFromMark`; props: fromScale: number (~15-25); frames: number; blurMax: px; satellites: ReactNode[]?)
- scale = tween(frame, s, frames, fromScale, 1, LIB['out.expo']); blur = (scale-1)/(fromScale-1)*blurMax
- transformOrigin at a point inside the mark chosen so the opening frame is a pleasing colour field
- Satellites: start hidden behind the mark, translate outward with arc() and a small tilt, staggered with react(i)

**Needs:** Vector mark (must scale to 20x cleanly). · **Tools:** remotion; svg  
**Use for:** Intros, app and AI product idents, hook openers that need an abstract first frame.  
**Avoid for:** Marks whose fragments look like nothing recognisable even in context; very long build-ups.  
**Variations:** The same giant mark grows again later as a wipe into the next scene; Secondary icons burst out from behind on landing  
**Combines with:** U-LOGO-DIVE-THROUGH-MARK; U-LOGO-LOCKUP-MAKE-ROOM; U-LOGO-RING-SHOCKWAVE  
**Sources:** 8sam579m [0.0, 1.5], tsnj2aip [0.3, 2.1], yt6mre9t [0.37, 1.3]

## U-LOGO-ROLL-IN-PARK: Round badge rolls in with rotation locked to distance and parks upright
*common · 3 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** A physical token arrives with momentum and finds its place.  
**Why it works:** Locking rotation to travel (angle = distance / radius) is physically correct, so the badge feels real; stopping with the mark upright is a satisfying alignment.

**Sequence**
1. Destination established (floor, socket, slope)
2. Badge rolls in from the frame edge, rotation tied to travel
3. Decelerates and stops with the mark upright (drops into a socket or reaches a plateau)
4. Hold; optional roll-out the other side as exit, or props pop in beside it

**Timing:** duration_s: 0.7-2.1; pacing: Roll-in ~0.7-1 s, hold ~1 s, optional roll-out ~0.3 s.  
**Easing:** Position on C.land; rotation derived from position, never eased separately. Seat into socket with springTo damping 0.8.  
**Motion character:** Momentum and friction; tiny settle rock at rest.

**Build** (`RollingBadge`; props: mark: ReactNode; radius: px; fromX: px; toX: px; exit: boolean)
- x = tween(frame, s, dur, fromX, toX, C.land); rotation = (x - toX) / radius radians so it ends at 0
- Socket: recessed circle with inner shadow; on arrival drop y by 6px with springTo
- Slope variant: rotate the whole world group and scroll it down while the badge climbs

**Needs:** Circular mark; floor or socket graphic. · **Tools:** remotion; svg  
**Use for:** Logo bumpers, achievement or 'arrival' metaphors, coin-like marks.  
**Avoid for:** Non-circular marks.  
**Variations:** Rolls into a waiting socket; Climbs a slope to a summit where props pop in  
**Combines with:** U-LOGO-RING-CLOSE-TRIGGERS-MARK; U-LOGO-SUPPORT-FALLS-AWAY  
**Sources:** 9dyq7r26 [1.5, 3.6], zeu2axmk [1.4, 2.1], 6wgzc9tj [0.0, 1.2]

## U-LOGO-STEPPED-SPOTLIGHT-ROW: Packed row steps sideways, each member swells in the centre spotlight, then spreads evenly
*common · 3 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Every member of the set gets its moment, and then they stand together as equals.  
**Why it works:** A carousel that pauses on each item gives individual focus without cuts; ending evenly spaced resolves the tension into a calm group shot. Shortening hold per step scales to any count.

**Sequence**
1. Logos whip in and bunch together
2. Row shrinks slightly
3. Row steps sideways; the centre logo swells (~1.3x)
4. Repeat per logo
5. Row spreads to even gaps and holds

**Timing:** duration_s: 4-7; pacing: ~0.6-0.8 s per step including ~0.5 s hold.  
**Easing:** Each step on C.whip so it rests readable; swell on LIB['out.cubic']; directional blur during steps.  
**Motion character:** Rhythmic, mechanical carousel.

**Build** (`SpotlightRow`; props: items: ReactNode[]; stepFrames: number; swell: number)
- Row offset = -stepIndex*gap, eased per step with C.whip
- Item scale = 1 + (swell-1)*max(0, 1 - |x|/gap)
- Final spread: tween gap from tight to even with C.land

**Needs:** 3-6 logos. · **Tools:** remotion  
**Use for:** Partner logos, product range, feature icons.  
**Avoid for:** Single-mark idents.  
**Variations:** Shorter holds for 5+ items  
**Combines with:** U-LOGO-BOUNCE-ROW-POP-DROP; U-LOGO-CARD-CONVEYOR-SWING; U-LOGO-SELF-RECENTRING-ROW  
**Sources:** nepfeaxd [0.1, 6.4], 3m9m32cq [0.1, 7.2], ik57gkq4 [0.1, 4.4]

## U-LOGO-BACKDROP-DEMOTES-ON-ARRIVAL: As the marks arrive, the layer behind them blurs, greys or smokes over
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Attention is being handed over: look here now.  
**Why it works:** Demoting the background (blur, desaturation, darker glass) increases contrast for the new layer without moving it, so the handoff is clear and calm.

**Sequence**
1. Hero layer plays sharp
2. Marks spring or spin in (stagger ~0.15 s)
3. Simultaneously the hero desaturates, blurs or its glass darkens
4. Text builds on the demoted layer if needed

**Timing:** duration_s: 0.8-2.5; pacing: Demotion runs over the arrival, ~0.4-0.9 s.  
**Easing:** Demotion on LIB['inOut.sine']; arrivals with springTo damping 0.6 or coin spins on C.land.  
**Motion character:** Calm background, energetic foreground.

**Build** (`BackdropDemote`; props: backdrop: ReactNode; arrivals: ReactNode[]; effect: 'blur' | 'grey' | 'smoke')
- Backdrop filter: blur(0 to 8px) grayscale(0 to 0.8) brightness tweened with LIB['inOut.sine']
- Smoke: overlay rgba(0,0,0,a) with backdrop-filter blur on the card
- Arrivals staggered with react(i)

**Needs:** Hero footage or card; marks. · **Tools:** remotion  
**Use for:** Partner badges over a hero, logo over footage, object-to-text handoffs.  
**Avoid for:** Scenes where the background must stay readable.  
**Variations:** Badges lock onto the lower edge of a card; Glass card turns smoked to push the mark back for text; Footage drains to grey as two coin marks spin in  
**Combines with:** U-LOGO-BOUNCE-ROW-POP-DROP; U-LOGO-DEPTH-CLOUD-SETTLES-TO-RING  
**Sources:** vb0e3dzy [1.3, 3.6], quaxhrdf [1.4, 3.6], copsi20q [4.1, 4.9]

## U-LOGO-RING-SHOCKWAVE: An expanding ring from the mark flips the frame's colour or opens a hub
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Impact: the brand arrives and changes the world around it.  
**Why it works:** A ring travelling outward is a shockwave the eye follows to the edges; using it as the boundary of a colour change performs the scene transition and emphasises the logo in one move.

**Sequence**
1. Mark pops in (or a dot appears)
2. Ring grows from behind it
3. Inside the ring the background (or the mark's tint) is the new state
4. Ring reaches the frame edges; ground is now brand colour; optional title fades into the inner disc

**Timing:** duration_s: 0.5-2; pacing: Single hit 0.5-0.8 s; concentric hub ~2 s.  
**Easing:** Ring radius on LIB['out.expo'] or C.land; ring thickness thins as it grows; concentric rings staggered with react(i).  
**Motion character:** One hard hit, then quiet.

**Build** (`RingShockwave`; props: mark: ReactNode; from: color; to: color; rings: number)
- r = tween(frame, s, dur, 0, halfDiagonal, LIB['out.expo'])
- New background drawn in a circle clipPath of radius r; ring stroke at r with width shrinking
- Two-state mark: render the mark twice, inner tint clipped by the circle, outer tint by its inverse

**Needs:** Mark, two colour states. · **Tools:** remotion; svg  
**Use for:** Logo hits, colour-world transitions, outro CTAs, process hubs.  
**Avoid for:** Subtle editorial pieces.  
**Variations:** Ring as a two-state mask over an oversized mark; Concentric ripple hub that holds a title  
**Combines with:** U-LOGO-OPEN-INSIDE-MARK-PULL-BACK; U-LOGO-HERO-POP-RETREAT-TO-LOCKUP  
**Sources:** 0nhbfwiv [1.85, 2.4], v9e4szij [0.1, 0.9], dwo5v9by [0.4, 2.4]

## U-LOGO-PIXEL-MOSAIC-RESOLVE: Mark resolves from coarse pixel blocks to crisp vector in steps
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Loading from low resolution to full fidelity: digital, gaming, retro-tech.  
**Why it works:** Stepped resolution is a familiar digital loading cue; holding each step gives a rhythm and the final snap to crisp feels like focus arriving.

**Sequence**
1. Empty frame, optional small hot spark
2. Mark appears as coarse blocks (~8% of mark width)
3. Blocks halve in size every few frames, colour fringe and glow reduce
4. Clean vector mark; glow settles

**Timing:** duration_s: 1.2-1.5; pacing: 3-4 discrete steps of ~6-8 frames each; no tweening between steps.  
**Easing:** Stepped (no easing between levels); scale and glow under the blocks on C.land.  
**Motion character:** Digital, quantised, crisp; the only smooth motion is overall scale.

**Build** (`MosaicResolveMark`; props: steps: number[] (block sizes px); stepFrames: number; fringe: boolean)
- Render the mark to an offscreen canvas at width/blockSize, draw it back scaled up with imageSmoothingEnabled=false
- Pick blockSize by Math.floor(progress*steps.length) so it changes in hard steps
- Fringe: draw red and blue copies offset by blockSize/4 with 'screen' blending, opacity falling per step
- Final step swaps to the real SVG

**Needs:** Raster or vector mark rendered at small sizes. · **Tools:** remotion; canvas  
**Use for:** Gaming, tech, retro, AI or 'rendering' brands; logo bumpers.  
**Avoid for:** Luxury or organic brands; small marks where blocks are unreadable.  
**Variations:** Spark that grows while pixelated; Reverse (crisp to blocks) as an exit  
**Combines with:** U-LOGO-HERO-POP-RETREAT-TO-LOCKUP  
**Sources:** 9dpjosjk [1.2, 2.8], 0sxrwpjd [1.9, 3.2]

## U-LOGO-HERO-POP-RETREAT-TO-LOCKUP: Mark gets a big solo pop, then retreats to its lockup slot
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** This is the brand (big moment), and here is its proper name and context (calm lockup).  
**Why it works:** A solo hero beat gives recognition; shrinking into a slot next to the name hands attention to the text without a cut, and the travel connects the two.

**Sequence**
1. Mark spins or pops up from a point with overshoot
2. Brief hold at hero size (~0.5 s)
3. Mark shrinks to ~20-35% and travels to its slot, with a little blur
4. Name drops or types in beside/below; tagline types

**Timing:** duration_s: 1.5-2.0; pacing: Hero pop ~0.4 s, hold ~0.5 s, retreat ~0.5 s, then text.  
**Easing:** Pop: springTo damping ~0.55 (visible overshoot); retreat: C.heavy so it pushes off slowly and lands decisively; text with TextFx MaskRise.  
**Motion character:** Elastic first beat, then a disciplined, weighted move.

**Build** (`HeroRetreatLockup`; props: mark: ReactNode; heroScale: number; slot: {x,y,scale}; name: string; tagline: string?)
- scale/pos: springTo for the pop, then tween(..., C.heavy) from hero to slot
- Motion blur via a 2-frame ghost copy at 30% opacity during the retreat
- Name via TextFx MaskRise starting on the retreat's last 4 frames; tagline via TypeOn

**Needs:** Icon mark, name, optional tagline. · **Tools:** remotion  
**Use for:** Channel outros, app intros, title cards with a strong icon.  
**Avoid for:** Wordmark-only brands.  
**Variations:** Icon shrinks into a small badge slot beside a channel name while an avatar builds around it  
**Combines with:** U-LOGO-LOCKUP-MAKE-ROOM; U-LOGO-RING-CLOSE-TRIGGERS-MARK; U-LOGO-OPEN-INSIDE-MARK-PULL-BACK  
**Sources:** tawg3h7z [0.1, 2.0], 13p64xjs [0.3, 1.9]

## U-LOGO-MARK-AS-WIPER: The mark travels as a wiper whose edge swaps one line of text for the next
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The brand is the agent of change; everything it passes over becomes its message.  
**Why it works:** The mark's edge doubles as a mask boundary, so the logo is on screen the whole time while copy changes. The viewer tracks one object, and every swap is brand-attributed.

**Sequence**
1. Mark lands centre
2. Mark slides right: line 1 revealed in its wake
3. Mark slides back: its leading edge hides line 1 while its trailing edge reveals line 2
4. Repeat per line
5. Final pass: mark scales up and exits (or settles beside the name), revealing the closing line

**Timing:** duration_s: 0.6-0.8 per pass; pacing: One pass per line; total 3-6 s for a short claim sequence.  
**Easing:** Each pass on C.whip (hang, snap, hang) so the text is readable while the mark rests; final exit on C.leave.  
**Motion character:** Shuttle-like, rhythmic; slight tilt into the direction of travel.

**Build** (`MarkWiper`; props: mark: ReactNode; lines: string[]; passFrames: number)
- Keep markX(frame) as a piecewise tween over passes with C.whip
- Line i visible where x is behind the trailing edge for that pass: clipPath inset from markX
- Tilt mark rotate = 6deg * sign(velocity) with drag() lag
- Final line revealed by a last full-width pass

**Needs:** Mark with a mostly straight leading and trailing edge; 2-5 short lines. · **Tools:** remotion  
**Use for:** Hook openers, claim sequences, brand manifesto lines.  
**Avoid for:** Long sentences; marks with ragged or transparent edges (the clip line looks wrong).  
**Variations:** Mark enters from the frame edge once, wiping an old word into the brand name  
**Combines with:** U-LOGO-LOCKUP-MAKE-ROOM; U-LOGO-LEADER-REVEALS-IN-WAKE  
**Sources:** o26dea9q [1.0, 6.8], b584hhnz [4.0, 5.3]

## U-LOGO-SPLIT-INTO-SIBLINGS: One mark splits sideways into two or three siblings
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** One becomes many: a family, a duo, a range.  
**Why it works:** Copies emerging from behind the original keep identity continuous; anticipation (swell and tremble) before the split makes the pop feel earned.

**Sequence**
1. Single mark holds
2. Optional swell ~20% with tremble (anticipation)
3. Copies emerge from behind and travel outward on mirrored paths
4. Inner marks spin and settle; particles drift; caption types

**Timing:** duration_s: 0.8-2; pacing: Split itself ~0.2-0.8 s.  
**Easing:** anticipate() for the swell; split on springTo damping 0.65; spin decay on C.land.  
**Motion character:** Mirrored, springy.

**Build** (`SplitSiblings`; props: mark: ReactNode; count: 2 | 3; spacing: px; confetti: boolean)
- Copies start at x=0 behind (zIndex lower), translate to ±spacing with springTo
- Swell: anticipate(frame, s, 1, 1.2)
- Particles: rand(seed) directions, drift with C.drift, fade

**Needs:** Mark. · **Tools:** remotion  
**Use for:** Product ranges, duos, announcements.  
**Avoid for:** Single-brand idents where copies dilute the mark.  
**Variations:** Two marks spring apart with mirrored tilts and confetti  
**Combines with:** U-LOGO-RADIAL-MULTIPLY; U-LOGO-BOUNCE-ROW-POP-DROP  
**Sources:** pj9bdvzt [2.8, 3.6], xl1amlgo [1.2, 4.8]

## U-LOGO-ROW-ACCENT-PASS: Once a row of marks is built, an accent passes through each in turn
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Each member is alive and distinct.  
**Why it works:** A sequential highlight after the build gives the eye a path across the set and adds a finishing sparkle without new layout motion.

**Sequence**
1. Row builds (e.g. coins spin in on Y and shrink to slots)
2. Glint or coloured rim ignites on mark 1
3. Passes to mark 2, 3 ~0.3-0.4 s apart
4. All keep a subtle flicker or rest

**Timing:** duration_s: 1.5-2.5; pacing: Accent pass ~0.3-0.4 s apart.  
**Easing:** Glint on C.reveal; ignite with a quick LIB['out.expo'] glow then wiggle flicker.  
**Motion character:** Light and quick.

**Build** (`RowAccentPass`; props: items: ReactNode[]; mode: 'glint' | 'aura'; gapFrames: number)
- Glint: gradient stripe clipped to each mark, translateX on C.reveal at start i*gap
- Aura: blurred coloured ring behind each mark, opacity spike then wiggle(frame,{o:0.15})

**Needs:** Row of marks. · **Tools:** remotion  
**Use for:** Partner rows, team or feature sets.  
**Avoid for:** Single logo.  
**Variations:** Coin-spin entries before the glint  
**Combines with:** U-LOGO-EDGE-ON-FLIP-BEAT; U-LOGO-BOUNCE-ROW-POP-DROP  
**Sources:** fczwj3un [0.0, 2.4], jw7m8khi [1.5, 2.4]

## U-LOGO-LINE-ENDS-IN-MARK: A drawn line travels and the mark pops at its end point
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Everything leads here: the trend, the statement, the story ends at the brand.  
**Why it works:** The eye follows a drawing line's tip; placing the logo at the terminus turns the line into an arrow pointing at the brand.

**Sequence**
1. Statement or chart is read
2. Headline lifts aside, or the chart line keeps drawing
3. Line draws to its end point
4. Mark pops on the end vertex with a glow and stays locked to it

**Timing:** duration_s: 1-2; pacing: Draw ~0.8-1 s; pop ~0.2 s.  
**Easing:** Draw on LIB['inOut.cubic']; pop springTo damping 0.55.  
**Motion character:** Directed, conclusive.

**Build** (`LineToMark`; props: path: string; mark: ReactNode; drawFrames: number)
- strokeDashoffset driven by progress; mark at getPointAtLength(total) popping when p reaches 1
- Glow: duplicate mark blurred 12px at 60% opacity

**Needs:** Line path; mark. · **Tools:** remotion; svg  
**Use for:** Data stories ending on the brand, statement-to-logo outros.  
**Avoid for:** Scenes without a line motif.  
**Variations:** Mark rides the tip of a rising chart line; Curve draws down from a headline in an S  
**Combines with:** U-LOGO-RING-CLOSE-TRIGGERS-MARK; U-LOGO-LEADER-REVEALS-IN-WAKE  
**Sources:** 29xr66ck [3.5, 5.33], u4ufnhqa [2.0, 3.0]

## U-LOGO-LEADER-REVEALS-IN-WAKE: A travelling leader (ball, spark trail) reveals the name or card in its wake
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The brand is written into being by a guiding hand.  
**Why it works:** A small moving object gives the eye a pacing guide; content appearing just behind it feels caused by it, like handwriting.

**Sequence**
1. Leader enters from a corner on a long curve
2. Slows at an apex; the first part of the name appears beneath
3. Sweeps on; the second part appears (accent colour)
4. Leader exits; trail retracts or fades; card rotates level

**Timing:** duration_s: 0.9-3.3; pacing: Slow-in at the apex, fast sweeps between.  
**Easing:** Path progress on a custom ramp (LIB['ramp.slowMid']); reveal opacity tied to the leader passing each word.  
**Motion character:** Graceful, calligraphic.

**Build** (`LeaderReveal`; props: path: string; parts: Array<{node, atProgress}>; frames: number)
- Leader position = getPointAtLength(len*ease(p)); trail = dash segment behind it
- Each part fades/masks in when p passes atProgress (TextFx Sweep)
- Spark variant: particles spawned at leader position each frame with rand(seed), fading over 10 frames; card clip follows the trail's edge

**Needs:** Path; wordmark split into parts. · **Tools:** remotion; svg  
**Use for:** Outros, wordmark reveals with two parts.  
**Avoid for:** Dense layouts.  
**Variations:** Spark trail wipes a card into existence diagonally  
**Combines with:** U-LOGO-LINE-ENDS-IN-MARK; U-LOGO-MARK-AS-WIPER  
**Sources:** pxzhooa3 [0.1, 3.4], l6q2p6s1 [0.3, 1.2]

## U-LOGO-SUPPORT-FALLS-AWAY: The stage or container under the mark falls away and the mark takes the stage
*occasional · 2 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** The brand stands on its own.  
**Why it works:** Removing what held the logo (a tile, a glowing dome) while the logo stays creates an implied rise and promotes it from object-in-scene to hero.

**Sequence**
1. Logo sits in a container or on a stage
2. Container surface turns grainy and dissolves outward, or stage and pillars drop out of frame
3. Logo glides to centre and scales up ~15%
4. Tagline condenses beneath

**Timing:** duration_s: 1.6-2.5; pacing: Dissolve ~1.6 s or drop ~0.5 s; logo move ~0.6 s.  
**Easing:** Drop on LIB['in.cubic']; logo settle on C.land; grain spread linear.  
**Motion character:** Quiet, elevating.

**Build** (`SupportFallsAway`; props: mark: ReactNode; support: ReactNode; mode: 'grain' | 'drop')
- 'grain': mask the support with a noise threshold rising over time (SVG feTurbulence + feComponentTransfer)
- 'drop': support translateY to +H on LIB['in.cubic']
- Mark: tween to centre and scale 1.15 on C.land

**Needs:** Logo; container/stage layer. · **Tools:** remotion  
**Use for:** Idents moving from product context to brand.  
**Avoid for:** Mid-scene logo moments.  
**Variations:** Container dissolves to grain; Stage and light pillars drop away  
**Combines with:** U-LOGO-LIGHT-REVEALS-STILL-MARK; U-LOGO-LOCKUP-MAKE-ROOM  
**Sources:** ta7h57ed [2.2, 4.0], caqwq9bd [0.3, 1.9]

## U-LOGO-MARK-LANDS-ON-REAL-OBJECT: A graphic mark is placed onto a real-world surface or prop
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** The brand lives in the real world.  
**Why it works:** Mixing a flat graphic with photography grounds the mark; a slap or drop onto a surface reads as physical placement.

**Sequence**
1. Real-world plate established (person with empty prop, street object)
2. Mark floats around or stickers slap on one by one (scale 1.3 to 1)
3. Mark drops neatly onto the prop or the stickers settle

**Timing:** duration_s: 0.9-3.3; pacing: Float ~3 s, landing ~0.3 s; slaps ~0.15 s each, 0.2-0.3 s apart.  
**Easing:** Slaps with withBounce on scale; drop with C.land and a tiny squash.  
**Motion character:** Tactile, playful.

**Build** (`MarkOnRealObject`; props: plate: ReactNode; marks: ReactNode[]; targets: Array<{x,y,rot,skew}>)
- Slap: scale 1.3 to 1 with withBounce(C.land, 0.25); slight random rotation per sticker via rand()
- Float: path with wiggle; final drop C.land
- Add a soft drop shadow matching the plate's light

**Needs:** Real-world plate; die-cut mark with white border. · **Tools:** remotion  
**Use for:** Street-culture and social brands, merch.  
**Avoid for:** Pure graphic pieces without footage.  
**Variations:** Stickers slapped onto a street object; Mark floats around a host and lands on their tray  
**Combines with:** U-LOGO-MARK-AS-CHARACTER  
**Sources:** 2g0pk97d [0.9, 4.2], jser0n0p [0.9, 2.1]

## U-LOGO-CARD-CONVEYOR-SWING: Conveyor of thick cards swinging from edge-on to face-on, one at a time
*occasional · 1 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** A collection presented one by one, each with a moment of its own.  
**Why it works:** Edge-on to face-on rotation tied to horizontal travel gives a continuous rhythm; overlapping exit and entry keeps the stream unbroken.

**Sequence**
1. Card enters at left, edge-on
2. Rotates face-on while moving to centre
3. Brief idle at centre
4. Drifts right with growing tilt as the next card swings in

**Timing:** duration_s: ~2.4 per card; pacing: Entry swing ~0.4 s, hold ~0.6 s, exit ~0.6 s, overlapping.  
**Easing:** Entry C.land, exit C.leave; overlap so the next entry starts as the previous exit begins.  
**Motion character:** Smooth follow-through; tilt lags travel slightly (drag()).

**Build** (`CardConveyor`; props: cards: ReactNode[]; cycleFrames: number)
- Per card i: local = frame - i*cycle; x and ry tweened through enter/hold/exit segments
- Exit tilt ry = -35deg on C.leave
- Thickness: Box in R3F or 8 stacked divs with translateZ

**Needs:** N logo cards. · **Tools:** remotion; r3f?  
**Use for:** Logo walls, partner lists, portfolio of brands.  
**Avoid for:** Single-logo idents.  
**Variations:** Vertical conveyor for portrait  
**Combines with:** U-LOGO-STEPPED-SPOTLIGHT-ROW; U-LOGO-EDGE-ON-FLIP-BEAT  
**Sources:** gr82qwuv [0.4, 10.3]

## U-LOGO-DEPTH-CLOUD-SETTLES-TO-RING: Out-of-focus logo cloud near the lens drifts back into a sharp ring around a claim
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Many voices converge around one message.  
**Why it works:** Starting oversized and defocused puts the logos in the viewer's space; pulling back and sharpening is a rack focus that gathers proof around the claim.

**Sequence**
1. Logos large, blurred, partly off-frame
2. Drift inward at staggered rates
3. Blur clears as each reaches its slot
4. Ring complete around the copy

**Timing:** duration_s: 1.5-1.8; pacing: Opening beat of a social-proof scene.  
**Easing:** C.land per item with react(i) offsets; blur tied to scale.  
**Motion character:** Floaty, parallax-rich.

**Build** (`DepthCloudRing`; props: logos: ReactNode[]; claim: string)
- Each logo: scale 3 to 1, blur 20 to 0, position from outside to ring slot, all on C.land, start offset react(i)

**Needs:** Logos, claim. · **Tools:** remotion  
**Use for:** Integrations, testimonials, 'used by' scenes.  
**Avoid for:** Single-brand idents.  
**Variations:** Settle into a grid instead of a ring  
**Combines with:** U-LOGO-ORBIT-AROUND-CORE; U-LOGO-BACKDROP-DEMOTES-ON-ARRIVAL  
**Sources:** vyevo1dz [0.0, 1.8]

## U-LOGO-SELF-RECENTRING-ROW: Row grows by arrival and recentres so the frame stays balanced
*occasional · 1 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** The list grows but always looks composed.  
**Why it works:** Shrinking and recentring on every arrival keeps the composition balanced at each frame; accelerating stagger builds momentum.

**Sequence**
1. Item 1 pops in centred and large
2. Item 2 slides in from the right; whole row shrinks and recentres
3. Items 3+ follow faster
4. Row settles evenly

**Timing:** duration_s: 1.0-1.5; pacing: Accelerating stagger.  
**Easing:** Each re-layout on C.land; arrivals on LIB['out.cubic'].  
**Motion character:** Smooth, self-correcting.

**Build** (`RecentringRow`; props: items: ReactNode[]; arrivals: number[] (frames))
- Compute layout for n visible items; tween each item's x and the row scale between layouts with C.land

**Needs:** Items. · **Tools:** remotion  
**Use for:** Logo lists, 'and also' feature additions.  
**Avoid for:** Static grids.  
**Variations:** Vertical stack for portrait  
**Combines with:** U-LOGO-BOUNCE-ROW-POP-DROP; U-LOGO-STEPPED-SPOTLIGHT-ROW  
**Sources:** r74226ky [0.0, 1.37]

## U-LOGO-PHASE-LAGGED-PAIR: Two marks share one motion path with a phase lag
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Two things in harmony: a partnership or a duo.  
**Why it works:** Same path, small delay: the seesaw reads as companionship and adds follow-through without new choreography.

**Sequence**
1. Mark A rises from below
2. Mark B follows a few frames later
3. Both glide sideways on a gentle wave
4. Both sink out

**Timing:** duration_s: ~3; pacing: Entry/exit ~0.4 s each.  
**Easing:** Entry C.land, exit C.leave; path y = sin wave.  
**Motion character:** Soft, companionable.

**Build** (`PhaseLagPair`; props: a: ReactNode; b: ReactNode; lagFrames: number)
- pos(t) shared function; B uses pos(frame - lag)

**Needs:** Two marks. · **Tools:** remotion  
**Use for:** Collaborations, duos.  
**Avoid for:** Single-brand idents.  
**Variations:** Three marks in a chain  
**Combines with:** U-LOGO-SPLIT-INTO-SIBLINGS  
**Sources:** npqmgo7z [0.3, 3.3]

## U-LOGO-PUSH-OUT-CHAIN: Each new version of the badge collides with and shoves out the last
*occasional · 1 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Many colourways, one identity.  
**Why it works:** Physical collision makes each swap feel causal rather than a cut, and varying the entry direction keeps the chain lively.

**Sequence**
1. Badge A settles centre
2. Badge B enters from an edge and collides
3. A is pushed off-frame, B wobbles to centre
4. Repeat from a new direction

**Timing:** duration_s: ~1 per swap; pacing: Chain of 3-6 swaps.  
**Easing:** Entry C.land into contact; pushed badge C.leave; wobble withBounce.  
**Motion character:** Elastic, physical.

**Build** (`PushOutChain`; props: variants: ReactNode[]; directions: Array<'l'|'r'|'t'|'b'>)
- Contact frame c: incoming x reaches badge edge; outgoing gets velocity and exits with C.leave from c

**Needs:** Badge variants. · **Tools:** remotion  
**Use for:** Colourway or variant showcases.  
**Avoid for:** Single static identity.  
**Variations:** Products instead of colourways  
**Combines with:** U-LOGO-BOUNCE-ROW-POP-DROP  
**Sources:** nbf2gtkp [1.3, 5.9]

## U-LOGO-MARK-REPLACES-LETTER: The mark stands in for a letter of a word
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** The brand is part of the language of the message.  
**Why it works:** Swapping one letter for the logo makes the word and the brand one unit; the eye notices the anomaly and remembers it.

**Sequence**
1. Word lands (whip)
2. Letters settle
3. Logo tile pops into the letter gap with slight overshoot
4. Glow settles

**Timing:** duration_s: ~0.5; pacing: A punctuating beat at the end of a line.  
**Easing:** Pop springTo damping 0.6.  
**Motion character:** Punchy.

**Build** (`LetterSwapMark`; props: word: string; index: number; mark: ReactNode)
- Render word with the letter at index replaced by a spacer of cap-height width; place the tile there and springTo its scale

**Needs:** Word; mark tile. · **Tools:** remotion  
**Use for:** Hook openers, title cards.  
**Avoid for:** Long copy.  
**Variations:** Orb replaces a letter, then the camera dives into it  
**Combines with:** U-LOGO-DIVE-THROUGH-MARK  
**Sources:** zxagl3nd [5.4, 5.9]

## U-LOGO-SHUFFLED-LETTER-RESOLVE: Wordmark letters appear one at a time in shuffled order
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Assembling, decoding, thinking.  
**Why it works:** Random order prevents reading until near the end, so completion becomes the reveal.

**Sequence**
1. Mark fades up
2. Letters pop in dim in a shuffled order
3. Each brightens with a touch of blur clearing
4. Last gap fills

**Timing:** duration_s: ~1.1; pacing: ~0.1 s per letter.  
**Easing:** Per-letter opacity/blur on C.land; order from rand(seed).  
**Motion character:** Crisp, digital.

**Build** (`ShuffledLetters`; props: text: string; seed: number; perLetterFrames: number)
- Order = indices shuffled with rand(seed); letter i starts at order.indexOf(i)*perLetter; TextFx Scramble is a close variant

**Needs:** Wordmark as text. · **Tools:** remotion  
**Use for:** Tech and AI brands, outro lockups.  
**Avoid for:** Long names.  
**Variations:** Scramble glyphs before settling  
**Combines with:** U-LOGO-LOCKUP-MAKE-ROOM  
**Sources:** riul8gpm [0.3, 1.4]

## U-LOGO-RULE-AS-TWO-SIDED-MASK: A horizontal rule acts as a two-sided mask: elements rise above and drop below it
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** A neat, layered lockup with a hint of play.  
**Why it works:** One line serving as both horizon and mask gives two reveals for one gesture; small characters peeking over it add charm.

**Sequence**
1. Rule draws
2. Top elements rise out of the rule (clipped below it)
3. Brand line and second element slide down from it (clipped above it)

**Timing:** duration_s: ~0.4-0.8; pacing: Fast, one gesture.  
**Easing:** C.reveal for both reveals; rule draw on C.land.  
**Motion character:** Neat and quick.

**Build** (`RuleMaskLockup`; props: top: ReactNode; bottom: ReactNode)
- Two overflow-hidden containers meeting at the rule; translateY from ±100% to 0 with C.reveal (TextFx MaskRise both ways)

**Needs:** Rule; two lines. · **Tools:** remotion  
**Use for:** Lockups, lower thirds, intros.  
**Avoid for:** Busy scenes.  
**Variations:** Characters peeking over the ledge  
**Combines with:** U-LOGO-LOCKUP-MAKE-ROOM  
**Sources:** vpcjrkjq [0.4, 0.8]
