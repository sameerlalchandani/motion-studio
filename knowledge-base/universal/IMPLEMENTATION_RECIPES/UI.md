# UI recipes (41)

## U-UI-LINE-GROWS-INTO-PANEL: A line or seed shape grows into the panel, then the content fills in
*signature · 6 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This interface is being built in front of you, on purpose.  
**Why it works:** Starting from a hairline or tiny square makes the container feel designed rather than pasted; growing on one axis, then the other, gives two readable beats before any content appears.

**Sequence**
1. a hairline draws (or a caret bar / small square appears)
2. it thickens or widens into a bar
3. the bar grows on the other axis into the panel with final radius
4. content arrives in reading order: title, media, body, buttons

**Timing:** duration_s: 0.5–1.2 for the shape; content 0.3 per part; pacing: An opener or a section change; content stagger 0.2–0.6 s apart.  
**Easing:** Line draw on C.reveal; axis growth on C.land; content on react(i) offsets (uneven) with C.land.  
**Motion character:** Clean and architectural; no overshoot on the shape, light overshoot allowed on content pops.

**Build** (`PanelFromLine`; props: axisOrder: 'x-then-y' | 'y-then-x'; seed: 'line' | 'caret' | 'square' | 'guides'; parts: content layers in reading order)
- Draw the line with scaleX from 0 (transform-origin centre) on C.reveal.
- Animate height from line thickness to panel height on C.land; animate borderRadius from 1 px to final over the same span.
- Mount parts with opacity/translateY from react(i) offsets after the panel settles.
- For the guides variant, draw two crossing SVG lines first and scale the card from their intersection.

**Needs:** one rect element, content layers · **Tools:** remotion; svg  
**Use for:** intros, profile reveals, OS-style prompts, posts  
**Avoid for:** busy openers or scenes already full of UI  
**Variations:** design-tool crossing guides as the seed; the bar splits into two cards; media wipes up from the bottom after the shape lands  
**Combines with:** U-UI-READING-ORDER-ASSEMBLY; U-UI-SEED-STRETCHES-TO-PROMPT  
**Sources:** mlgquur4 [0.0, 1.4], 02mgovcf [0.0, 1.0], 4zq39n5q [0.1, 4.6], kn9po8pd [0.1, 2.6], millgybw [1.2, 2.3]

## U-UI-ITEM-ABSORBED-BY-TARGET: An item travels into a target that receives it
*signature · 6 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This goes in there: upload, attach, follow, connect.  
**Why it works:** Motion between two UI elements shows a relationship that a static layout can't; the receiver reacting (bounce, wobble, growth) confirms the hand-off physically.

**Sequence**
1. item floats, or a cursor grabs it
2. it travels on an arc to the receiver
3. on arrival it shrinks or splits into the receiver (thumbnails, icon, docked avatar)
4. receiver reacts: bounce, tilt like a tray, or grows to fit
5. receiver shows its filled state

**Timing:** duration_s: 0.6–1.3 travel; 0.3–0.4 absorb; pacing: One clear beat; follow with the outcome.  
**Easing:** Travel with arc() on weight 1; absorb on C.leave (ease-in) for the shrink; receiver reaction springTo damping 0.6–0.7 (physical).  
**Motion character:** Weighty receiver, light item; follow-through on the receiver only.

**Build** (`AbsorbIntoTarget`; props: from: {x, y, scale, rot}; to: {x, y}; receiverReact: 'bounce' | 'tray' | 'grow'; split: number of thumbnails or 0)
- Move the item with arc(frame, start, from, to, {weight: 1}).
- In the last 8 frames scale to 0 (or to thumbnail size) with C.leave.
- Trigger the receiver: rotate/scale via springTo with damping 0.65 starting on arrival.
- If split > 0, fan thumbnails to their slots with react(i) offsets and widen the receiver with C.land.

**Needs:** item asset, receiver component, optional cursor · **Tools:** remotion  
**Use for:** uploads, attachments, follow buttons, integrations, app launch  
**Avoid for:** abstract concepts with no clear container  
**Variations:** cursor drag-and-drop; stack splits into a row of thumbnails; avatar rolls into a button; big app icon shrinks to a corner as the input fades in  
**Combines with:** U-UI-CURSOR-CLICK-STATE-FLIP; U-UI-SEED-STRETCHES-TO-PROMPT; U-UI-COLLAPSE-INTO-CTA  
**Sources:** wo8fjrqi [1.9, 3.2], mchc85kr [0.9, 2.9], y8a6z4k5 [7.8, 11.2], 3r0fl51v [1.0, 2.1], 2eqi2kz5 [1.8, 2.9]

## U-UI-CURSOR-CLICK-STATE-FLIP: A simulated cursor clicks and the control flips state
*signature · 6 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** It's this easy: one click and it's done.  
**Why it works:** A familiar cursor gesture is instantly legible; the press dip, then the colour/label change, gives cause and effect within half a second.

**Sequence**
1. cursor glides in on a curve and slows
2. short pause on target
3. press: cursor and control dip ~4–6%
4. control swaps colour/label/icon; toggle knob slides
5. optional ring pulse or decoration swap
6. cursor drifts off or moves to the next control

**Timing:** duration_s: glide 0.6–1.0; press 0.15; swap 0.2–0.35; pacing: 1–1.5 s per click; series of clicks ~1 s apart.  
**Easing:** Glide on C.land with arc(); press on C.whip down and springTo back (damping 0.7); toggle knob LIB inOut.cubic (measured ~0.35 s).  
**Motion character:** Crisp; the press has a small squash, the control a small elastic rebound.

**Build** (`CursorClick`; props: path: array of {x, y, holdFrames}; targets: controls with idle/active render; pressFrames: number)
- Move the cursor through waypoints with arc() per leg; ease each leg C.land.
- On each press frame scale cursor and control to 0.95 for 3 frames, then springTo back.
- Swap control state at the bottom of the press (progress on C.whip for colour).
- Toggle: slide knob with tween over ~10 frames at 30 fps; swap track decoration with a cross-fade.

**Needs:** cursor asset, control with two states · **Tools:** remotion; svg  
**Use for:** subscribe/follow asks, feature toggles, settings demos, before/after metaphors  
**Avoid for:** pieces with no interactive moment  
**Variations:** dot-cursor with a ring flash then colour fill; button flips then steps aside for the next instruction; toggle decoration swaps (day to night) as a metaphor; a second control wiggles after its click  
**Combines with:** U-UI-CLICK-SHOCKWAVE-RING; U-UI-CLICK-SPAWNS-OUTPUT; U-UI-COLLAPSE-INTO-CTA; U-UI-ITEMS-COMPLETE-IN-ORDER  
**Sources:** fcl9ce6u [5.5, 6.9], k6322rc6 [3.0, 5.5], bv8wuzs0 [0.7, 3.2], r0pmzp94 [0.1, 5.9], tfoj23o8 [4.0, 5.2]

## U-UI-CLICK-SPAWNS-OUTPUT: A click releases its output from the button itself
*signature · 6 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Press this and you get all of this.  
**Why it works:** Outputs that emerge from the clicked element prove causation; fanning or stacking them shows abundance in one beat.

**Sequence**
1. cursor or tap presses the source
2. outputs scale up from the source's position
3. they fan, stack or spin out to resting spots
4. optional: each extra click releases one more
5. hold the cluster

**Timing:** duration_s: 0.8–1.4; 0.15–0.2 stagger; pacing: The payoff after a setup beat.  
**Easing:** Outputs: springTo response 0.4, damping 0.7 (springy ease-out); positions via arc(); stagger with react(i).  
**Motion character:** Energetic burst with slight overshoot; cards may rotate a few degrees and settle.

**Build** (`ClickSpawn`; props: source: {x, y}; outputs: array of {x, y, rot, node}; mode: 'burst' | 'perClick' | 'cascadeBelow')
- All outputs start at the source position at scale 0.2.
- Output i moves with arc(frame, start + react(i), source, target_i) and scales with springTo.
- perClick: start output i on the i-th press frame.
- cascadeBelow: build the card's parts top-down after it lands.

**Needs:** source control, 3–6 output cards · **Tools:** remotion  
**Use for:** generators, search, AI results, profile creation, editors  
**Avoid for:** calm premium pieces  
**Variations:** each click spits one card; a tap on a line of text springs up a deck of results; a folder click releases tracks and a playhead; an icon performs its literal function  
**Combines with:** U-UI-CURSOR-CLICK-STATE-FLIP; U-UI-QUERY-THEN-RESULTS; U-UI-CLICK-SHOCKWAVE-RING  
**Sources:** bhimtsfl [0.0, 2.6], qqjrkf7j [2.2, 4.0], ji5ir68i [2.8, 4.2], w7t9fv94 [0.5, 3.5], 75of6ddo [1.0, 3.0]

## U-UI-ITEMS-COMPLETE-IN-ORDER: Items complete one by one, with the camera or caption stepping along
*signature · 6 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Step by step, everything gets done.  
**Why it works:** Each item gets its own moment and a satisfying state change; syncing ticks to caption swaps or camera steps ties the list to the story's rhythm, and a wide-close-wide shape frames the list as finished.

**Sequence**
1. wide: all items pending
2. optional: camera pushes and tilts into item 1
3. item completes (tick, toggle red to green, marker flips, ring closes, slot fills)
4. camera or caption steps to the next item
5. repeat
6. pull back: everything done

**Timing:** duration_s: 0.3–0.7 per tick; camera-led ~1.7 per item (measured); pacing: Steady cadence; sync ticks to caption changes or beats.  
**Easing:** Ticks snap on C.whip; marker flips rotate on C.land; camera steps C.heavy or LIB inOut.cubic; rings via progress linear then ease-out on close.  
**Motion character:** Satisfying, repetitive; each completion is a crisp event.

**Build** (`CompleteInOrder`; props: items: labels; stepFrames: number; mode: 'tick' | 'toggle' | 'marker' | 'ring' | 'slot'; camera: boolean)
- Step i starts at start + i*stepFrames.
- Render each item's state from progress(frame, step_i, 8, C.whip).
- Camera mode: tween camera y to row i on C.heavy before each step; tilt the list in rotateX 35–50°.
- Pull back to flat at the end with C.heavy.

**Needs:** list of 3–5 items, tick/toggle component, optional cursor · **Tools:** remotion  
**Use for:** checklists, onboarding, workflows, feature toggles, processes  
**Avoid for:** long lists (gets repetitive past ~5)  
**Variations:** rows drop in with per-row loading rings; markers flip warning to success; slots fill as the camera visits; a slider shows the step  
**Combines with:** U-UI-CURSOR-CLICK-STATE-FLIP; U-UI-PROGRESS-FILL-AS-CUE; U-UI-TILTED-PAGE-CAMERA-SKIM  
**Sources:** ed94mosx [3.4, 12.4], o11y1v2v [1.0, 3.0], g2fxov2o [3.1, 11.0], nzmhgsz2 [3.0, 4.3], gwr9p1vb [0.3, 2.0]

## U-UI-PROGRESS-FILL-AS-CUE: A progress fill drives the next event
*signature · 6 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Progress, then payoff: when it is full, something happens.  
**Why it works:** A filling bar or ring is universally read as time or effort; tying labels, callouts or a check to its arrival points makes the fill the conductor of the scene.

**Sequence**
1. bar or ring starts empty
2. fill travels (may shift colour along a ramp)
3. each step label brightens as the fill reaches its dot
4. on completion: callout arrows draw out, a check draws, or a label pops
5. optional hand-drawn arrow points from a moment on the bar to a label

**Timing:** duration_s: 0.8–1.1 per fill; ~1 per step; pacing: The fill is the clock; events hang off it.  
**Easing:** Fill linear (reads as time) or LIB inOut.cubic per step; arrows path-draw on C.reveal; check draw on C.land.  
**Motion character:** Steady fill, snappy payoffs.

**Build** (`ProgressCue`; props: steps: labels with positions 0..1; fillFrames: number; onComplete: 'arrows' | 'check' | 'pop'; colorRamp: optional gradient stops)
- fill = progress(frame, start, fillFrames) (linear or eased).
- Label i active when fill >= steps[i].pos; brighten with a 4-frame fade.
- On completion, draw SVG paths with strokeDashoffset on C.reveal, 3-frame stagger.
- Colour ramp: interpolate hue by fill.

**Needs:** bar/ring component, step labels · **Tools:** remotion; svg  
**Use for:** processes, downloads, tutorials, timelines, steps  
**Avoid for:** static information  
**Variations:** label pill fills like a loading bar; ring completes into a drawn check; bar colour shifts warm to cool; looping hand-drawn arrow from a timeline point  
**Combines with:** U-UI-COLLAPSE-INTO-CTA; U-UI-ITEMS-COMPLETE-IN-ORDER; U-UI-ZERO-SUM-REBALANCE  
**Sources:** e4guwlb9 [0.6, 3.3], n37tbqlv [3.5, 5.6], 2hm711gy [1.5, 3.4], onj7xdye [0.3, 1.8], hant70s5 [3.0, 4.0]

## U-UI-SET-PASSES-FIXED-FOCUS: A list moves past a fixed focus marker, and the item on it is featured
*signature · 6 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Which one? This one. Shows a range while still featuring single items.  
**Why it works:** A fixed pointer or centre line gives the eye an anchor; stepped motion makes each featured item readable, and curving the column (drum) makes a flat list feel physical.

**Sequence**
1. list holds with item N on the focus line, enlarged
2. list snaps one step; the new item grows, the old shrinks
3. hold, repeat
4. variant: list spins fast then decelerates onto the chosen item, which lights up
5. variant: list fixed, highlight hops along it to a target

**Timing:** duration_s: snap 0.2–0.6 (measured); hold 0.9–2.3 (measured); pacing: Stepped rhythm; good for beat-synced lists.  
**Easing:** Steps on C.whip or LIB inOut.cubic (measured 0.2 s snap); size by distance from focus; decelerating spin on LIB out.expo.  
**Motion character:** Mechanical, precise; distance-based scaling gives depth.

**Build** (`FocusPicker`; props: items: labels; stepFrames: number; holdFrames: number; curve: 'flat' | 'drum'; spinTo: optional index for decelerating mode)
- offset = sum of eased steps: for each step k, progress(frame, k*(step+hold), stepFrames, C.whip).
- Item y = (i - offset) * rowH; scale/opacity = f(|i - offset|).
- Drum: x shift or rotateX proportional to distance.
- Spin mode: offset = tween(frame, start, dur, 0, spinTo + n*len, LIB['out.expo']).

**Needs:** ordered list of short labels, pointer glyph · **Tools:** remotion  
**Use for:** months, plans, options, category countdowns, 'which one?' hooks  
**Avoid for:** long phrases; lists over ~20 items  
**Variations:** horizontal peek carousel with a curve drawing per card; prize-wheel strip decelerating; calendar highlight hopping to a date  
**Combines with:** U-UI-DEAL-THEN-PICK; U-UI-FEED-FOCUS-REACTS  
**Sources:** 0hzhwxqv [1.4, 6.2], v99fo37t [3.4, 13.2], 54chbxbd [0.5, 9.4], kd571h91 [0.1, 3.7], 1kvyfk5r [0.0, 2.9]

## U-UI-SEED-STRETCHES-TO-PROMPT: A dot, orb or icon stretches into a prompt or search pill
*signature · 5 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Here is where you ask; the product is ready to listen.  
**Why it works:** A small round seed (glowing orb, outlined ring, icon) carries identity, and stretching it sideways turns that identity into a usable field; the left end often keeps the seed as the field's icon, so nothing is lost.

**Sequence**
1. seed appears and pulses once
2. it elongates horizontally into a pill; the seed remains as the left icon
3. prompt or query types in
4. optionally the field grows taller for a second line
5. optional press pulse, then exit or hand-off

**Timing:** duration_s: 0.6–0.9 stretch; typing ~20 chars/s; pacing: Opening beat of a product demo.  
**Easing:** Stretch on C.land or LIB inOut.sine for the orb; a single scale pulse on press with springTo damping 0.75.  
**Motion character:** Smooth, liquid; the seed's glow keeps breathing slowly via wiggle at low amplitude.

**Build** (`SeedToPrompt`; props: seed: 'orb' | 'ring' | 'icon'; finalWidth: px; prompt: string; multiline: boolean)
- Render the pill as one rect; animate width from seed diameter to finalWidth with tween(..., C.land) while keeping height fixed.
- Keep the seed glyph pinned to the left padding of the rect.
- Type the prompt with TextFx TypeOn starting 4 frames after the width settles.
- For multiline, tween height when the typed text reaches the line limit.

**Needs:** pill component, seed glyph, prompt copy · **Tools:** remotion  
**Use for:** AI and search products, prompt-led demos  
**Avoid for:** products with no input step  
**Variations:** field grows taller as text wraps; wordmark above the bar, the group scales up while typing; press pulse then sink away  
**Combines with:** U-UI-QUERY-THEN-RESULTS; U-UI-CLICK-SHOCKWAVE-RING; U-UI-ENERGY-RUNS-THROUGH-COMPONENT; U-UI-SINGLE-CONTAINER-STATE-MORPH  
**Sources:** 6g0hfzu3 [0.4, 2.2], 7so1kvy2 [0.2, 1.0], km27szap [0.3, 5.6], s8rz3abh [0.4, 2.6], bxhna5hy [0.2, 3.2]

## U-UI-TILT-SETTLES-AS-CONTENT-FILLS: A tilted card swings flat while its content completes
*signature · 5 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The result is arriving and resolving: it ends clear and front-on.  
**Why it works:** Two motions resolving on the same frame (rotation to flat, number/chart/avatars to final) read as one cause; the 3D rotation adds depth to a flat UI capture without a 3D scene.

**Sequence**
1. card enters rotated a few to 20 degrees in 3D (may arrive on an arc)
2. it eases toward front-on
3. meanwhile content builds: count-up, bars, chart, avatars
4. both finish together
5. optional slow sway after

**Timing:** duration_s: 1.1–2.5; pacing: One beat per card; the shared end frame is the accent.  
**Easing:** Rotation on C.land or C.heavy; content progress on the same curve and end frame; avatar pops springTo damping 0.7; sway via wiggle.  
**Motion character:** Smooth, settling; the content gives the motion its purpose.

**Build** (`TiltSettle`; props: fromRot: {x, y, z} degrees; durFrames: number; content: render(t: 0..1))
- t = progress(frame, start, durFrames, C.land).
- Wrapper: perspective 1400 px; card rotate = fromRot * (1 - t).
- Pass t to content (counter value, bar lengths, chart heights) so both end on the same frame.
- Optional entry on arc() with tilt correction.

**Needs:** card capture, metric or chart data · **Tools:** remotion  
**Use for:** growth claims, analytics, member counts, progress dashboards  
**Avoid for:** content that needs to be read during the motion  
**Variations:** curved swoop entry that straightens; avatars pop in as it flattens; bar fills staggered while the card sways  
**Combines with:** U-UI-METRIC-COUNT-ON-CARD; U-UI-SPIN-IN-LANDING-ACCENT; U-UI-SCREEN-FLOATS-AT-ANGLE  
**Sources:** ctzdekek [1.4, 3.6], 75gxtgie [0.0, 2.6], ugrzz2bd [0.0, 1.2], tvcdsgzk [0.8, 2.2], 6b8io26k [0.3, 1.6]

## U-UI-SINGLE-CONTAINER-STATE-MORPH: One container morphs through every state of the flow
*signature · 2 clips · max craft 4 · complexity 3 · basis estimated*

**Communicates:** A whole product loop (ask, work, result) is one continuous action, not a series of screens.  
**Why it works:** The eye never has to re-find the subject: one outline keeps its identity while width, height and corner radius change, so state changes read as the product thinking rather than as cuts.

**Sequence**
1. container appears as a small pill or circle
2. width grows into an input bar; placeholder, then prompt types
3. cursor or tap sends
4. container contracts into a status pill; label cycles through working states
5. pill shrinks to a dot
6. dot expands to a result card or full frame

**Timing:** duration_s: 0.6–0.8 per morph; holds 0.6–1.5 between; pacing: Each morph is a beat; content inside only changes while the shape is still or nearly still.  
**Easing:** Size/radius morphs on C.heavy (or LIB inOut.cubic) with a felt-not-seen settle: springTo damping 0.85, response 0.45. Content cross-blurs on C.whip.  
**Motion character:** Elastic but disciplined: tiny settle at each new size, no bounce on opacity; content lags the shape by 3–5 frames.

**Build** (`MorphingContainer`; props: states: array of {w, h, radius, content, holdFrames}; morphFrames: frames per transition; accent: fill for active states)
- Keep one <div> with width/height/borderRadius driven per frame; never mount a new container per state.
- For state i, interpolate w/h/radius from states[i-1] to states[i] with springTo(frame, start_i, 0, 1, {damping:0.85}).
- Render content for the current state with opacity/blur from progress(frame, start_i + 4, 6, C.whip); fade the previous content out over the first 4 frames.
- Clip content with overflow hidden so text never spills while the shape is small.
- For the final state, scale the dot past the frame edges (C.heavy) and reveal the next scene inside it.

**Needs:** one shape whose width, height and radius are animatable; state copy list · **Tools:** remotion  
**Use for:** AI tools, chat agents, search products, onboarding flows, launch films  
**Avoid for:** multi-panel dashboards or any story that needs several things on screen at once  
**Variations:** the dot becomes the logo; status pill carries a thin progress bar; the card ends as a toast confirmation  
**Combines with:** U-UI-COLLAPSE-INTO-CTA; U-UI-SEED-STRETCHES-TO-PROMPT; U-UI-CLICK-SHOCKWAVE-RING; U-UI-SCALE-HANDOFF-FULLFRAME  
**Sources:** ubga0eam [1.0, 8.2], oqzmtwtt [0.3, 6.0]

## U-UI-INLINE-CHIP-IN-SENTENCE: A live input chip sits inside a sentence and grows into the product
*signature · 1 clips · max craft 4 · complexity 2 · basis estimated*

**Communicates:** The product is part of the promise: the sentence literally contains the interface.  
**Why it works:** Copy and product share one line, so the viewer reads the claim and sees the UI at once; the words either side hold still, which makes the chip's growth the only motion.

**Sequence**
1. sentence fades in with an empty chip in the gap
2. a prompt types inside the chip
3. chip widens and grows taller
4. the full card shows mid-sentence
5. hold

**Timing:** duration_s: 0.8 typing + 0.4 expand; pacing: One beat inside a hook or headline scene.  
**Easing:** Expansion on C.land (fast start, long settle); the surrounding words should not move, or move on drag() by a few px only.  
**Motion character:** Light and quick; the chip grows like a text field auto-sizing.

**Build** (`InlineChipSentence`; props: before: string; after: string; prompt: string; expandTo: {w, h})
- Lay out before/chip/after in a flex row; measure the chip box from props, not the DOM.
- Type the prompt with TextFx TypeOn inside the chip.
- Tween chip width/height with C.land; let flex reposition the after-words, or pin them and reveal the card under them.
- Swap chip content to the card at 60% of the expansion.

**Needs:** short sentence, chip component · **Tools:** remotion  
**Use for:** AI tools, search, form-based products, hooks  
**Avoid for:** products without an input  
**Variations:** chip holds an image or a toggle; chip expands into the full app screen  
**Combines with:** U-UI-SEED-STRETCHES-TO-PROMPT; U-UI-SCALE-HANDOFF-FULLFRAME  
**Sources:** azim48qo [2.6, 4.2]

## U-UI-READING-ORDER-ASSEMBLY: A card assembles part by part in reading order, and can leave in reverse
*common · 6 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Here is a real post or profile; read it as it appears.  
**Why it works:** Building in the order the eye would read (shell, author, text, counters, actions) guides attention part by part; reversing the same timeline for the exit is economical and feels designed.

**Sequence**
1. shell appears
2. avatar pops
3. name and handle blur or type in
4. body text
5. counters and actions
6. optional content row slides in from one side
7. hold
8. exit: play the build backwards

**Timing:** duration_s: build 1–2.8; exit ~2; pacing: Stagger 0.1–0.3 s per part.  
**Easing:** Parts on C.land with react(i) offsets; avatar springTo damping 0.7; exit is the mirrored timeline (use C.leave if not mirrored).  
**Motion character:** Light, orderly; no part moves after it lands.

**Build** (`ReadingOrderCard`; props: parts: ordered nodes; offsets: frames (default react(i)); exitMirror: boolean)
- Define one function f(t) that renders the build for t in 0..1.
- Build: t = progress(frame, start, buildFrames); exit: t = 1 - progress(frame, exitStart, exitFrames).
- Part i: opacity/blur/translateY from its window inside t.
- Content row: translateX from 120 px with blur, tight 3-frame stagger.

**Needs:** card parts as separate layers · **Tools:** remotion  
**Use for:** social proof, profiles, quoted posts, creator intros  
**Avoid for:** content that should land all at once (headline impact)  
**Variations:** fast blur-in only (1 s total); portrait cards flip up in a row after the profile; rows arrive horizontally  
**Combines with:** U-UI-LINE-GROWS-INTO-PANEL; U-UI-METRIC-COUNT-ON-CARD; U-UI-SPIN-IN-LANDING-ACCENT  
**Sources:** 0thxrfel [0.0, 7.9], 8gc15v45 [0.0, 7.2], fgfas79e [0.0, 1.0], inx27nmp [0.5, 2.9], qqavv16e [0.1, 2.5]

## U-UI-ANCHOR-UNROLL-PILL: A pill unrolls from behind its avatar or badge
*common · 5 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Who this is, then what to do: identity first, action second.  
**Why it works:** The badge lands first and becomes the anchor; the bar sliding out from behind it reveals content only once there is room, so the read order is enforced by the geometry.

**Sequence**
1. badge pops in with a small overshoot
2. badge may slide aside
3. pill unrolls from behind it (mask from the badge edge)
4. contents appear one by one as the mask passes them
5. optional overshoot of the bar width, then contract to wrap contents

**Timing:** duration_s: 0.3 pop + 0.6–0.8 unroll; contents over 1–2; pacing: A lower-third or CTA chip; hold 2 s or more.  
**Easing:** Badge: springTo response 0.35, damping 0.7. Unroll: C.land on the mask width. Overshoot variant: withBounce(C.land, 0.8).  
**Motion character:** Pop then glide; contents ride the reveal with no independent entrance.

**Build** (`AnchorUnrollPill`; props: side: 'right' | 'left' | 'both'; items: content nodes; overshootPx: number)
- Mount the badge with springTo scale 0→1.
- Place the pill behind the badge; animate clip-path inset (or width with overflow hidden) from badge radius to full with C.land.
- Each item's opacity is gated by the mask edge passing its x position (frame-pure: compute edge x per frame).
- For the overshoot variant drive width with withBounce.

**Needs:** badge, pill, content items · **Tools:** remotion  
**Use for:** profile and follow chips, channel lower thirds, compact CTAs, integration trays  
**Avoid for:** long text that would make the pill wider than the frame  
**Variations:** two-sided unfurl: identity left, action right; button slides aside and a tray of logos unrolls; bar overshoots wide then tightens  
**Combines with:** U-UI-CURSOR-CLICK-STATE-FLIP; U-UI-GLASS-CHIP-THEN-FOCUS; U-UI-SLOTS-FILL-ON-BEAT  
**Sources:** h7idm9um [0.3, 3.0], vj3aceof [0.8, 3.9], vu3zovcs [0.3, 2.6], a9dv0bo2 [0.3, 2.6], mtuwybes [1.6, 5.9]

## U-UI-SCALE-HANDOFF-FULLFRAME: UI card and full frame hand off by scale
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The output is the real thing (card grows to full frame), or this footage lives inside the product (full frame shrinks into its slot).  
**Why it works:** Scale continuity bridges interface and content without a cut, so the viewer feels the UI produced the footage, or the footage belongs to the UI.

**Sequence**
1. result card pops where the control was (or footage plays full frame)
2. short hold
3. card scales to fill the frame (or footage shrinks into the UI slot while the UI slides in around it)
4. content continues at the new size

**Timing:** duration_s: 0.5–0.8 scale; pacing: Bridge between two scenes; usually after a click.  
**Easing:** Expand on C.heavy (slow push-off, decisive arrival); shrink-to-slot on C.land; oversize slam-down on LIB out.expo.  
**Motion character:** Confident; no overshoot at full frame; slam-down can have a 2–3% settle.

**Build** (`ScaleHandoff`; props: direction: 'toFull' | 'toSlot' | 'slam'; slot: {x, y, w, h}; start: frame)
- Compute the scale and offset that map the slot to the frame.
- Tween between those transforms with C.heavy (toFull) or C.land (toSlot).
- Animate borderRadius to 0 as scale reaches full frame.
- toSlot: slide surrounding UI in with react(i) offsets as the footage settles.

**Needs:** card component, footage · **Tools:** remotion  
**Use for:** AI generators, video tools, players, portfolio reels  
**Avoid for:** pieces where the UI must stay readable  
**Variations:** dimension labels before the scale-up; oversize slam-down from beyond the frame  
**Combines with:** U-UI-CLICK-SPAWNS-OUTPUT; U-UI-SINGLE-CONTAINER-STATE-MORPH; U-UI-PAGE-SWINGS-UPRIGHT  
**Sources:** s3n28nru [4.8, 7.4], 5lr0giwh [0.0, 1.4], apj5xzs2 [3.9, 6.7], xnm17gx0 [0.3, 1.0]

## U-UI-QUERY-THEN-RESULTS: A typed query answered by results arriving over the UI
*common · 4 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** You asked; here is the answer.  
**Why it works:** A question typed on screen is the viewer's own question; results arriving right after it close the loop, and a spinner in between builds a tiny expectation.

**Sequence**
1. bar arrives (may resolve from a motion smear)
2. query types or blurs in word by word
3. optional loading ring
4. results swing in one at a time at opposite angles over the UI
5. hold

**Timing:** duration_s: typing 0.6–1.0; each result ~0.8; pacing: Hook or core demo beat.  
**Easing:** Results on springTo response 0.45, damping 0.7 (overshoot); smear arrival on C.land with blur 30→0 px.  
**Motion character:** Bouncy results, steady typing.

**Build** (`QueryResults`; props: query: string; results: nodes; spinner: boolean; angles: array of degrees)
- Type the query with TextFx TypeOn (or per-word blur 8→0 px).
- Optional spinner: rotate an arc for 15–30 frames.
- Result i enters from below with rotation angles[i], springTo to rest, start = end of typing + react(i).

**Needs:** search UI, query, 2–4 results · **Tools:** remotion  
**Use for:** search, AI tools, 'everyone asks this' hooks  
**Avoid for:** long queries  
**Variations:** letters bounce in to form a wordmark first; spinner only, results implied; bar arrives as a slanted blurred streak  
**Combines with:** U-UI-SEED-STRETCHES-TO-PROMPT; U-UI-CAMERA-RIDES-THE-CARET; U-UI-CLICK-SPAWNS-OUTPUT; U-UI-TILTED-PAGE-CAMERA-SKIM  
**Sources:** 4jlboxyg [1.8, 5.9], q6jai9w9 [0.9, 2.4], gbum0316 [0.6, 4.2], ji5ir68i [0.1, 1.6]

## U-UI-CURSOR-WRITES-TEXT: The cursor's action produces the text
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** A familiar gesture delivers the message.  
**Why it works:** Text appears as a consequence of a real-feeling interaction (rename, unfold, click, a pointer passing), so the reveal borrows the viewer's own muscle memory.

**Sequence**
1. object appears with default/blank label
2. cursor arrives, selects or presses
3. label is retyped, unfolded or written letter by letter as the cursor passes
4. cursor confirms with a click and drifts away

**Timing:** duration_s: 1.1–4.8 total; ~0.08 s per character; pacing: A hook or brand reveal.  
**Easing:** Cursor on C.land with arc(); object pop springTo damping 0.7; characters stepped.  
**Motion character:** Natural, human-paced; small squash on presses.

**Build** (`CursorWrites`; props: mode: 'rename' | 'trail' | 'unfold' | 'iconLabel'; text: string; path: cursor waypoints)
- rename: show default label, highlight it (selection rect), then TypeOn the new text.
- trail: letter i becomes visible when the cursor's path progress passes its x position.
- unfold: scaleX the strip from a folded width with C.land, then type inside.

**Needs:** cursor asset, object with label · **Tools:** remotion; svg  
**Use for:** brand reveals, playful hooks, desktop or creator tools  
**Avoid for:** serious or regulated topics  
**Variations:** 3D cursor writes a wordmark; cursor drags a folded strip open; icon face flips to show its label  
**Combines with:** U-UI-CURSOR-CLICK-STATE-FLIP; U-UI-CAMERA-RIDES-THE-CARET  
**Sources:** 1yja2yhz [0.2, 1.3], ws2d66tc [0.0, 4.8], fpcrb96d [3.2, 6.0], etx0dqcl [0.0, 2.4]

## U-UI-NOTIFICATION-STACK-PUSH: Messages land on a stack and push older ones along
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** It keeps coming: volume, demand, social pressure.  
**Why it works:** Each new arrival displaces the last, so the stack itself becomes a counter; tilt and blur on entry make the items feel like they dropped in from the real world.

**Sequence**
1. first pill drops in tilted and blurred, straightens
2. next pill arrives; the stack shifts by one slot
3. older pills blur, dim and drift off the far edge
4. optional: a system alert interrupts with the consequence

**Timing:** duration_s: 0.3–0.5 per drop; 0.15–0.5 apart; pacing: Accelerate the cadence to imply a flood.  
**Easing:** Drop on springTo response 0.35, damping 0.75 (slight overshoot); stack shift C.land; rotation correction C.land.  
**Motion character:** Physical, slightly bouncy; stack shift lags the new arrival by 2 frames (drag()).

**Build** (`PushStack`; props: items: message nodes; gapFrames: number or array (accelerating); direction: 'down' | 'up')
- Each item i has arrival frame a_i; slot position = count of items arrived after it.
- Item y = tween toward its slot y with C.land every time the count changes (sum of per-arrival tweens).
- New item: rotate 8°→0 and blur 10→0 px with springTo on translate only.
- Fade items past maxVisible.

**Needs:** pill component, 4–10 message texts · **Tools:** remotion  
**Use for:** messaging apps, alerts, engagement proof, overwhelm hooks  
**Avoid for:** serious finance or B2B  
**Variations:** replies flood after a post, pushing the input up; ends in a system alert; pills fan into a 3D stack  
**Combines with:** U-UI-DEVICE-FEED-SCROLL; U-UI-SOCIAL-PROOF-RISE  
**Sources:** cffng2gp [4.5, 7.2], zg06xdmb [1.4, 2.6], 3ktu1182 [0.3, 3.1], npwnnydm [0.8, 1.9]

## U-UI-STEP-ASIDE-REVEAL: The main card steps aside and a hidden element slides out from behind it
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** There's more to this: details, actions, categories.  
**Why it works:** Elements emerging from behind an object they were occluded by feel like they belonged to it; moving the main card makes room without a cut.

**Sequence**
1. primary card pops in (may flex in 3D like a sheet)
2. it moves aside or scales down
3. a secondary element slides out the opposite way from behind it
4. or dividers rise out of a box one after another, each tab label becoming a category

**Timing:** duration_s: 1.2–1.5 total; secondary lags ~0.2; pacing: Second beat after an entrance.  
**Easing:** Primary C.heavy; secondary uses drag() lag; flex wobble springTo damping 0.6.  
**Motion character:** Overlapping action; follow-through on the secondary.

**Build** (`StepAside`; props: primaryTo: {x, scale}; secondary: node; lagFrames: number)
- Animate the primary with tween(..., C.heavy).
- Place the secondary under it (lower z), translate opposite with the same curve delayed by lagFrames.
- Dividers: each rises with C.land at react(i), tabs offset horizontally.

**Needs:** primary and secondary layers · **Tools:** remotion  
**Use for:** product cards, CTAs, categories, action menus  
**Avoid for:** single-message frames  
**Variations:** action row docks under a shrinking card; index-tab dividers rise from a box; card flexes then slides left for description + CTA  
**Combines with:** U-UI-ANCHOR-UNROLL-PILL; U-UI-COLLAPSE-INTO-CTA  
**Sources:** gm9tb0r0 [2.0, 4.3], 6b8io26k [2.0, 3.5], tfoj23o8 [1.4, 2.8], zp36grt8 [2.9, 5.2]

## U-UI-DEAL-THEN-PICK: A set is dealt out, then one is chosen
*common · 4 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** Lots of options, and here is the one.  
**Why it works:** Showing the size of the set first makes the pick meaningful; subtraction or a cursor pick turns choice into motion.

**Sequence**
1. items dealt in tilted from one side into an overlapping row (or cascade in as a cloud)
2. optional pull-back to show the whole set
3. cursor scrubs: items lift under it (or picks a few that fill with accent)
4. chosen item moves to centre while the rest part and slide off, or fade one by one

**Timing:** duration_s: deal ~2 at 0.1–0.55 stagger (measured cadence 0.55 for the glass deck); pick ~1; pacing: Setup then payoff.  
**Easing:** Deal on C.land with react(i); hover lift springTo damping 0.8; pick-to-centre C.heavy; rest exit C.leave.  
**Motion character:** Card-table feel: tilt, overlap, lift.

**Build** (`DealPick`; props: items: nodes; pickIndex: number; mode: 'row' | 'cloud' | 'subtract')
- Deal: item i from offscreen with rotation, to slot i, C.land, start + react(i).
- Hover: lift items within N px of the cursor x (frame-pure distance).
- Pick: chosen item tweens to centre scale 1.4 (C.heavy); others translate out (C.leave).
- Subtract: fade others one by one in random order (rand(seed)).

**Needs:** 8–20 items, cursor · **Tools:** remotion  
**Use for:** presets, choices, matching, recommendations  
**Avoid for:** single-item stories  
**Variations:** frosted glass cards multiply sideways; tag cloud with several picks; spotlight by subtraction  
**Combines with:** U-UI-SET-PASSES-FIXED-FOCUS; U-UI-CURSOR-CLICK-STATE-FLIP  
**Sources:** 2yprakk4 [2.2, 4.5], iugw9b97 [0.3, 5.1], tr3m6a2x [6.3, 9.97], huvrxrpy [0.0, 2.4]

## U-UI-SLOTS-FILL-ON-BEAT: An empty dock or grid fills one item per beat
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Everything you need, gathered in one place.  
**Why it works:** An empty container sets an expectation; filling it on a steady beat gives a countable rhythm that works like a list without words.

**Sequence**
1. empty dock appears or a thin capsule stretches to dock width
2. icons pop into slots left to right
3. grid variant wraps to the next row
4. hold full

**Timing:** duration_s: 0.1–1.0 between items; pacing: Even beat is the point here; sync to music hits. Total 1.4–4 s.  
**Easing:** Icons pop with springTo response 0.3, damping 0.7 (light overshoot); dock width on C.land.  
**Motion character:** Bouncy, playful; each pop is a small event.

**Build** (`BeatDock`; props: items: icon nodes; beatFrames: frames between items; wrapAt: items per row)
- Stretch the dock with tween(width, C.land).
- Item i starts at start + i*beatFrames; scale via springTo 0→1, opacity via progress over 4 frames.
- Compute grid positions from index and wrapAt.

**Needs:** icon set, dock shape · **Tools:** remotion  
**Use for:** integrations, feature lists, toolkits, app collections  
**Avoid for:** long or uneven lists  
**Variations:** accent item first, neutrals fill around it; glass capsule stretches before filling  
**Combines with:** U-UI-ANCHOR-UNROLL-PILL; U-UI-LINE-GROWS-INTO-PANEL  
**Sources:** vjefvjn5 [0.1, 1.5], i7cpexjc [3.13, 8.0], 9w31lvzz [2.6, 3.6]

## U-UI-CLICK-SHOCKWAVE-RING: A textured shockwave ring blasts out from a pressed button
*common · 3 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Energy sent: a small click has a big effect.  
**Why it works:** A dotted or halftone ring reads as a pressure wave; most of the growth happens in the first fifth of a second, so it feels explosive while still clearing the UI quickly.

**Sequence**
1. cursor presses the button
2. dot ring appears at the button edge
3. ring races outward, most growth in ~0.2 s
4. ring thins and fades as it leaves the frame

**Timing:** duration_s: 0.95–1.0 (measured); pacing: A single punctuating beat on submit/send.  
**Easing:** Radius on LIB out.expo (measured as expo ease-out); opacity and dot size fall linearly.  
**Motion character:** Explosive start, long feathered tail; no overshoot.

**Build** (`ShockwaveRing`; props: origin: {x, y}; maxRadius: px (beyond the frame diagonal); dotSize: px; color: string)
- Draw an SVG circle with a radial dot pattern stroke (or a mask of dots).
- r = tween(frame, press, 28, r0, maxRadius, LIB['out.expo']).
- Stroke width and opacity fall with progress (linear).
- Optional second ring 4 frames later at 70% opacity.

**Needs:** clickable element, dot pattern · **Tools:** remotion; svg  
**Use for:** send/submit/generate moments, CTA clicks  
**Avoid for:** busy light scenes where the dots disappear  
**Variations:** two staggered rings; ring refracts the background; dots in brand colour  
**Combines with:** U-UI-CURSOR-CLICK-STATE-FLIP; U-UI-SEED-STRETCHES-TO-PROMPT; U-UI-ENERGY-RUNS-THROUGH-COMPONENT  
**Sources:** poxsv5dc [1.9, 2.95], 2p8ksx2k [2.0, 3.0], nv5prv28 [2.0, 3.0]

## U-UI-ENERGY-RUNS-THROUGH-COMPONENT: Light or energy runs along a component to show it is alive
*common · 3 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** Something is working right now; this component is powered.  
**Why it works:** A moving light source on a static UI element gives it life without changing its layout; the eye follows the travelling energy along the component's shape.

**Sequence**
1. component holds
2. a comet enters and laps the border (or pixel blocks spawn at the clicked button and run across the field, or a blurred glow slides and shifts hue behind)
3. trail fades
4. optionally repeats after a camera pull-back

**Timing:** duration_s: 0.6–0.9 per pass (pixel sweep measured ~0.9 s, near-linear); pacing: Accent during a hold, or right after a click.  
**Easing:** Comet on LIB inOut.sine per lap; pixel sweep linear; glow hue drift via wiggle at low frequency.  
**Motion character:** Continuous and light; never moves the component itself.

**Build** (`EnergyPass`; props: mode: 'comet' | 'pixels' | 'glow'; path: SVG path of the outline; passFrames: number)
- comet: stroke the outline path with a short dash (strokeDasharray) and move strokeDashoffset over the pass; add a blurred copy for glow.
- pixels: generate square cells with rand(seed) flicker and translate the clump linearly across the field.
- glow: a blurred gradient blob behind the pill, x and hue driven by wiggle().

**Needs:** component outline path; glow or pixel sprite · **Tools:** remotion; svg  
**Use for:** AI features, processing states, search bars, sent moments  
**Avoid for:** calm editorial pieces; dense screens  
**Variations:** two comets in opposite directions; glow intensifies on a click; sweep leaves the field tinted  
**Combines with:** U-UI-SEED-STRETCHES-TO-PROMPT; U-UI-CLICK-SHOCKWAVE-RING; U-UI-FEED-FOCUS-REACTS  
**Sources:** vjm1r2th [1.6, 5.0], ugz6dep9 [2.2, 3.6], ygdhcobi [2.0, 2.95]

## U-UI-SPIN-IN-LANDING-ACCENT: A card spins in from depth and lands with a sheen or ripple
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This one's finished and polished: look here.  
**Why it works:** The accent fires exactly when the element faces forward, so the landing frame is marked twice (motion stops, light arrives) and feels like a product shot.

**Sequence**
1. element spins or tilts in from depth
2. decelerates to face camera (may wobble once)
3. on the face-forward frame a sheen crosses (or ripple rings expand)
4. hold

**Timing:** duration_s: 0.6 per tile; sheen ~0.3; pacing: One per element; stagger tiles 0.3–0.6 s.  
**Easing:** Rotation on C.land; wobble via withBounce(C.land, 0.6); sheen linear or LIB out.quad.  
**Motion character:** Weighty spin, crisp accent.

**Build** (`SpinLand`; props: spinDeg: number; accent: 'sheen' | 'ripple'; landFrame: frame)
- rotateY from spinDeg to 0 with C.land under a perspective wrapper.
- At landFrame, translate a skewed linear-gradient band across the card (overflow hidden) over ~9 frames.
- ripple: 2–3 rounded outlines scaling 1→1.6 with fading opacity, 4 frames apart.

**Needs:** card, sheen gradient · **Tools:** remotion  
**Use for:** CTA tiles, premium cards, end cards  
**Avoid for:** dense lists; anything where every element lands at once  
**Variations:** wobble upright like a flexible sheet; spinning pill levels out with ripples  
**Combines with:** U-UI-TILT-SETTLES-AS-CONTENT-FILLS; U-UI-READING-ORDER-ASSEMBLY  
**Sources:** v0o0h1d4 [0.3, 2.8], wma0s2e6 [0.1, 1.6], onsoqoze [1.87, 2.6]

## U-UI-CAMERA-RIDES-THE-CARET: The camera pushes in and follows the caret as text types
*common · 3 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Watch closely: this line matters.  
**Why it works:** Pushing in while typing turns a tiny UI event into the hero of the shot; following the caret keeps the newest letter in the sweet spot and makes typing feel like action.

**Sequence**
1. wide UI with empty field
2. push in while the query types; camera tracks the caret
3. hold on the blinking caret
4. blurred pan to the submit button
5. cursor clicks

**Timing:** duration_s: type 0.9–2; push 0.7–0.9; pan ~1.2; pacing: A slow, tense beat; let the hold breathe.  
**Easing:** Push on C.heavy; caret follow on C.drift; pan with motion blur on LIB inOut.cubic.  
**Motion character:** Deliberate, documentary; the camera leads, never jerks.

**Build** (`CaretCam`; props: text: string; charsPerSec: number; zoomFrom: number; zoomTo: number)
- Type with TextFx TypeOn; compute caret x from measured glyph advance (frame-pure, fixed-width estimate is fine).
- Camera scale tween zoomFrom→zoomTo with C.heavy; camera x follows caret x with C.drift lag (drag()).
- Pan to the button with directional blur 6–10 px during the move.
- Optional overlay: subpixel RGB mesh at low opacity for a filmed-screen look.

**Needs:** recreated UI, short keyword, optional screen texture · **Tools:** remotion  
**Use for:** topic reveals, search hooks, system messages  
**Avoid for:** long queries; fast montages  
**Variations:** filmed-off-a-monitor texture; OS dialog on a vintage screen  
**Combines with:** U-UI-QUERY-THEN-RESULTS; U-UI-CURSOR-CLICK-STATE-FLIP; U-UI-TILTED-PAGE-CAMERA-SKIM  
**Sources:** kf0c9mha [0.3, 6.97], h2abj30o [3.6, 8.4], 5jflut6i [0.1, 2.4]

## U-UI-GLASS-CHIP-THEN-FOCUS: A glass chip lands, then its content comes into focus
*common · 3 clips · max craft 2 · complexity 1 · basis measured*

**Communicates:** A small, polished label: a handle, URL or follow prompt.  
**Why it works:** Separating container motion from content focus by a few frames feels like an object settling into a lens; the offset adds polish at almost no cost.

**Sequence**
1. empty frosted pill below target
2. pill rises ~10% H in ~6 frames (or wobbles in like liquid glass, or flickers in ghosted)
3. content blur 12→0 px over the next ~6 frames
4. hold
5. exit reverses: drop and blur out

**Timing:** duration_s: 0.2 rise + 0.2 focus (measured); liquid variant ~0.6; pacing: A quick label beat; hold 1–3 s.  
**Easing:** Rise on C.land (steep ease-out, measured); focus on LIB out.cubic; liquid variant springTo damping 0.6 for one secondary wobble.  
**Motion character:** Quick and settled; the liquid variant has one refractive wobble.

**Build** (`GlassChip`; props: text: string; risePx: number; focusDelay: frames (≈6 at 30 fps))
- Pill: backdropFilter blur 18–24 px, 1 px light border, translateY risePx→0 with C.land over 6 frames.
- Content: filter blur 12→0 px starting at focusDelay.
- Exit: mirror both with C.leave.
- Ghost variant: two offset colour-shifted copies flicker for 3 frames before the solid card.

**Needs:** background with colour/detail; pill with backdrop blur · **Tools:** remotion  
**Use for:** handles, URLs, short titles, lower thirds over footage  
**Avoid for:** flat or plain backgrounds (glass reads as a grey box)  
**Variations:** avatar + follow button inside; liquid-glass wobble entry; ghosted glitch snap to a solid card  
**Combines with:** U-UI-ANCHOR-UNROLL-PILL; U-UI-SEED-STRETCHES-TO-PROMPT  
**Sources:** 4ceahynt [0.0, 0.4], p1z39c0p [0.0, 0.8], 0o5gpn6f [1.2, 1.6]

## U-UI-SCREEN-FLOATS-AT-ANGLE: A screen comes to rest at a deliberate angle and keeps drifting
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This is a product shot, not a screenshot.  
**Why it works:** A keystoned rest pose leaves dynamic diagonal edges in the final frame, and a slow drift keeps a static capture alive during long holds.

**Sequence**
1. capture starts flat full frame (or small)
2. tips back into perspective, may swing through a blurred rotation
3. lands at an angle, not flat
4. slow continuous sway/drift

**Timing:** duration_s: 0.7–1 tilt; drift continuous; pacing: Background plane for a hold or for text beside it.  
**Easing:** Tilt on LIB inOut.cubic; drift via wiggle (freq 0.2–0.35) on rotation and y.  
**Motion character:** Floaty, calm after a confident entry.

**Build** (`AngledFloat`; props: rest: {rx, ry, rz}; drift: amplitudes; entry: 'tipBack' | 'spin' | 'scaleIn')
- Animate to rest rotation with LIB inOut.cubic.
- Add wiggle(frame, {rx: 1.5, ry: 2, y: 6}) after landing (fadeInFrames 12).
- Spin entry: extra 90° on Y with 6–8 px directional blur mid-spin.

**Needs:** UI capture · **Tools:** remotion  
**Use for:** website/app showcases, B-roll behind headlines  
**Avoid for:** screens that must be read in detail  
**Variations:** two cards in one tilted panel (media + caption); footage card lands keystoned  
**Combines with:** U-UI-PAGE-SWINGS-UPRIGHT; U-UI-TILTED-PAGE-CAMERA-SKIM; U-UI-TILT-SETTLES-AS-CONTENT-FILLS  
**Sources:** ewjcvtj6 [1.1, 6.0], 5j19c4gy [6.3, 7.1], 7evc4npi [0.0, 2.0]

## U-UI-TILTED-PAGE-CAMERA-SKIM: The camera skims across a page laid back in perspective
*common · 3 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** There is a lot here: browse it with me.  
**Why it works:** Laying a long page back in perspective shows more of it at once, and a camera travelling over it gives a tour feel without needing real scrolling.

**Sequence**
1. page rises tilted back like a slab and settles
2. camera pushes in
3. camera skims diagonally or glides down the column (rows may populate as it passes)
4. camera returns or the page whips out

**Timing:** duration_s: rise ~1.2; each pass ~1; long glides up to ~10 near-linear; pacing: Long tour beats; keep glides steady.  
**Easing:** Rise on C.land; skim passes on LIB inOut.sine; long glides near-linear (C.linear with eased ends via ramp()).  
**Motion character:** Smooth dolly; rows pop with light overshoot.

**Build** (`PageSkim`; props: tilt: degrees; path: camera keyframes; rows: optional row nodes)
- Place the page in a perspective wrapper (or an r3f plane with the capture as texture).
- Drive camera translate with Camera keyframes; ease each leg LIB inOut.sine; use ramp() for long glides.
- Rows: pop each when the camera's y passes it.
- Exit with a whip (C.whip) and blur.

**Needs:** long page capture or list data · **Tools:** remotion; r3f  
**Use for:** website tours, search results, feature lists  
**Avoid for:** content that must be read word for word  
**Variations:** light lattice of diagonal lines in front; typed query first, then glide down results  
**Combines with:** U-UI-PAGE-SWINGS-UPRIGHT; U-UI-QUERY-THEN-RESULTS; U-UI-ITEMS-COMPLETE-IN-ORDER  
**Sources:** x9xhcqtf [0.8, 4.9], sodolmjl [0.9, 13.3], 1dkd0vsp [0.3, 3.3]

## U-UI-METRIC-COUNT-ON-CARD: A number on a UI card counts to its target and lands with a pop
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Growth: the number went up.  
**Why it works:** A count-up inside a believable UI (dashboard, balance card, app badge) makes the claim feel like real data; a small arrival pop marks the target.

**Sequence**
1. card or screen shows starting values
2. all metrics roll up together (or digits are added)
3. values hit a round target
4. brief scale pop on arrival
5. optional: icon with badge grows into its app view

**Timing:** duration_s: 1.3–1.8 count; 0.3 pop; pacing: One accent beat.  
**Easing:** Count on LIB out.quart (fast then slow); pop springTo response 0.3, damping 0.6.  
**Motion character:** Rolling then decisive.

**Build** (`CardCounter`; props: from: number; to: number; countFrames: number; format: fn)
- v = mix(from, to, progress(frame, start, countFrames, LIB['out.quart'])).
- Render with tabular-nums and a formatter.
- On land, scale 1→1.12→1 via springTo.
- Badge variant: step the badge integer, then scale the icon into the screen card (C.land).

**Needs:** UI card, start/end values · **Tools:** remotion  
**Use for:** analytics, finance, creator growth, notifications  
**Avoid for:** exact figures that must be read mid-count  
**Variations:** digits added rather than rolled; badge count then icon opens; depth swap of two cards first  
**Combines with:** U-UI-TILT-SETTLES-AS-CONTENT-FILLS; U-UI-READING-ORDER-ASSEMBLY  
**Sources:** qpsp1fwo [1.8, 5.3], pkt1duq3 [0.7, 2.0], fpiy6yj5 [0.0, 1.75]

## U-UI-DEVICE-FEED-SCROLL: A device or post column scrolls to reveal what follows
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This is what it looks like in a real feed, and here are the results.  
**Why it works:** Scrolling is native to phones, so a moving feed instantly reads as real usage; content flying into the screen or results rising under a post links outside material to the feed.

**Sequence**
1. post or phone sits alone
2. thumbnails rise from the bottom edge and shrink into the screen (optional)
3. the column scrolls up
4. result cards rise in beneath with a stagger
5. side labels type in to frame a contrast

**Timing:** duration_s: 0.5 per scroll step; 1.6–1.8 sequence; 0.3 stagger; pacing: Mid-video proof beat.  
**Easing:** Scroll on LIB inOut.cubic; rising cards C.land with react(i).  
**Motion character:** Natural thumb-scroll feel.

**Build** (`FeedScroll`; props: items: feed nodes; steps: scroll positions; device: 'flat' | 'phone3d' | 'none')
- Mask a column to the screen; translateY by eased steps.
- For 3D, draw the column into Phone3D via ScreenDraw.
- Results rise with C.land, react(i).

**Needs:** feed content, device frame · **Tools:** remotion; r3f  
**Use for:** social media services, creator tools, results/case studies  
**Avoid for:** desktop products  
**Variations:** hand-held phone; contrast labels left and right  
**Combines with:** U-UI-NOTIFICATION-STACK-PUSH; U-UI-FEED-FOCUS-REACTS; U-UI-REAL-HAND-TAP-TRIGGER  
**Sources:** cf1fhml4 [0.63, 2.47], afno6max [3.4, 5.0], hblacet0 [2.6, 5.4]

## U-UI-SOCIAL-PROOF-RISE: Testimonial cards rise or swing in from depth into a loose layout
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** People like this: many voices, from all around.  
**Why it works:** Cards arriving from below or from depth at staggered times feel like voices joining; settling into a zig-zag or arc keeps them distinct and readable.

**Sequence**
1. cards rise from below the frame (or start tilted and blurred far away, or travel up an arc)
2. each swings to face the camera and settles in its slot
3. slow drift continues
4. heading types above or beside

**Timing:** duration_s: 1.5–2.7 total; ~0.4 apart; pacing: A proof section; let cards drift during the hold.  
**Easing:** Rise on C.land (long ease-out); swing from depth C.land with blur 12→0 px; drift via wiggle.  
**Motion character:** Soft, floaty; deceleration into place.

**Build** (`ProofRise`; props: cards: nodes; layout: 'zigzag' | 'arc'; fromDepth: boolean)
- Card i: start = react(i)*2; translateY from 120% H (or along an arc() path) with C.land.
- fromDepth: rotateY 50°→0, blur 12→0, scale 0.7→1.
- Then wiggle(frame, {y: 4, r: 0.6}, {seed: i}).

**Needs:** 4–8 quote cards · **Tools:** remotion  
**Use for:** testimonials, reviews, community, contacts  
**Avoid for:** single quotes  
**Variations:** arc column of contact pills; bubbles swing from steep tilt  
**Combines with:** U-UI-NOTIFICATION-STACK-PUSH; U-UI-HERO-WITH-SATELLITES  
**Sources:** 848y4pjm [4.0, 7.33], h71wbdtw [0.3, 2.0], mgoddp4r [2.8, 5.5]

## U-UI-PRESENTER-PITCHES-UI: A presenter cut-out pitches the interface beside them
*common · 3 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** A person is showing you this: trust and direction.  
**Why it works:** A gesturing person points the eye into the UI; a pose swap mid-move (neutral to pointing) re-aims attention at the key element.

**Sequence**
1. UI page tilts into perspective and pushes toward camera
2. person cut-out scales up in front, gesturing
3. UI parts build beside them
4. optional: pose swaps to pointing at the key element on one frame

**Timing:** duration_s: 1.2–1.8; pacing: Intro or explainer beat.  
**Easing:** Push on LIB inOut.cubic; cut-out scale C.land; pose swap is a hard cut on one frame.  
**Motion character:** Parallax between person and UI.

**Build** (`PresenterUI`; props: poses: image list; swapFrame: frame; ui: node)
- Layer the UI behind with rotateY tilt and push (scale) on LIB inOut.cubic.
- Person scales 0.9→1 with C.land; swap pose image at swapFrame.

**Needs:** transparent person cut-outs (2 poses), UI capture · **Tools:** remotion  
**Use for:** creator channels, course promos, explainers  
**Avoid for:** brand pieces without a person  
**Variations:** pose swap to pointing; profile layout assembles beside the host  
**Combines with:** U-UI-READING-ORDER-ASSEMBLY; U-UI-REAL-HAND-TAP-TRIGGER  
**Sources:** 408up7in [0.73, 1.8], 6fnff3cm [0.0, 1.3], 9ww4r2a6 [0.0, 1.3]

## U-UI-COLLAPSE-INTO-CTA: Finished component collapses into the call-to-action button
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The action is the natural result of what you just watched.  
**Why it works:** Morphing the same object (card, toggle) into the button keeps attention where it already is, so the CTA lands without a new entrance competing for focus.

**Sequence**
1. source component reaches its done state
2. side parts (tag, knob) slide toward the centre
3. outline shrinks/stretches to button size and radius
4. label cross-blurs into the CTA word
5. button settles

**Timing:** duration_s: 0.7–0.9; pacing: The final beat of a sequence; hold the CTA 1.5 s or more.  
**Easing:** C.heavy for the size change with a soft settle (springTo damping 0.85); label swap on C.whip.  
**Motion character:** Compact, purposeful; one small settle, no bounce.

**Build** (`CollapseToCta`; props: from: {w, h, radius}; to: {w, h, radius}; label: CTA text; start: frame)
- Animate a single rect from the source box to the button box with tween(..., C.heavy).
- Slide satellites (tag, knob) to the centre with drag() so they arrive 2–3 frames after the rect starts.
- Swap text by cross-fading blur 8→0 px over 6 frames at the midpoint.
- Add the arrow with progress(frame, end-6, 8, C.land) translating 12 px.

**Needs:** source component and button sharing one rounded-rect style · **Tools:** remotion  
**Use for:** onboarding, tutorials, end cards, signup prompts  
**Avoid for:** pieces with no action at the end  
**Variations:** progress line shrinks into the button outline; a check mark draws before the morph  
**Combines with:** U-UI-PROGRESS-FILL-AS-CUE; U-UI-SINGLE-CONTAINER-STATE-MORPH; U-UI-CURSOR-CLICK-STATE-FLIP  
**Sources:** e4guwlb9 [4.0, 4.9], hqrhndop [3.4, 4.1]

## U-UI-PAGE-SWINGS-UPRIGHT: A full page rises from lying back and swings upright
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Here is the whole product page or screen, presented.  
**Why it works:** Starting flat like a slab on a floor gives a dramatic reveal of a full-width capture; rotating upright while scaling sells depth without a 3D scene.

**Sequence**
1. page enters from below, lying back 50–70 degrees
2. rotates upright while scaling (down to a framed card, or up to full frame)
3. settles
4. content may then play inside

**Timing:** duration_s: 1.0–1.8; pacing: Scene opener for a product page.  
**Easing:** Rotation and scale on C.heavy (slow push-off, decisive arrival).  
**Motion character:** Heavy, slab-like; no overshoot.

**Build** (`PageSwingUp`; props: fromRotX: degrees; endScale: number; start: frame)
- Wrapper perspective 1200 px; transform-origin bottom centre.
- rotateX fromRotX→0 and translateY 40%→0 with C.heavy.
- Scale to endScale on the same curve.
- Add ContactShadow (Environment) under the page that tightens as it rises.

**Needs:** full-page capture · **Tools:** remotion  
**Use for:** website and app showcases, launch pieces  
**Avoid for:** small components (overkill)  
**Variations:** ends full frame; ends as a framed card that then plays footage  
**Combines with:** U-UI-TILTED-PAGE-CAMERA-SKIM; U-UI-SCALE-HANDOFF-FULLFRAME; U-UI-SCREEN-FLOATS-AT-ANGLE  
**Sources:** uwjuleu5 [0.4, 2.2], tsmlkrok [5.9, 6.9]

## U-UI-HERO-WITH-SATELLITES: A hero window or wordmark gathers satellite UI around it
*occasional · 2 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** A whole ecosystem around one product.  
**Why it works:** Satellites overlapping the hero's corners create depth and hierarchy in a flat layout; fragments converging from different depths frame the centre and pull the eye inward.

**Sequence**
1. hero bursts up from a small chip (or wordmark appears)
2. satellites slide in from opposite sides and overlap its corners
3. or: fragments fly in from all edges, blurred near and far, and settle as a frame
4. optional camera push through

**Timing:** duration_s: ~0.7 burst; satellites ~0.6 each, ~1 apart; fly-in ~1; pacing: Opener or overview beat.  
**Easing:** Burst C.land; satellites C.land with react(i); fly-in fragments C.land with depth-based blur; push C.heavy.  
**Motion character:** Layered, parallax-rich; near pieces faster than far.

**Build** (`HeroSatellites`; props: hero: node; satellites: array of {node, from, to, depth}; pushThrough: boolean)
- Hero scales from chip size with C.land.
- Satellite i travels from its edge to its corner slot with C.land at start + react(i).
- Depth: scale and blur = f(depth); near layers travel further in the same time.
- Push: scale the whole group up 3x with C.heavy.

**Needs:** hero capture, 2–8 UI fragments · **Tools:** remotion  
**Use for:** platform overviews, launches, feature hubs  
**Avoid for:** single-feature stories  
**Variations:** two satellites on opposite corners; full collage frame around a wordmark  
**Combines with:** U-UI-SOCIAL-PROOF-RISE; U-UI-SCALE-HANDOFF-FULLFRAME  
**Sources:** mgoddp4r [0.1, 2.7], dmxupatq [0.5, 2.9]

## U-UI-FEED-FOCUS-REACTS: As a feed rolls past, the item at centre changes state
*occasional · 2 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Things are happening across all of these, one after another.  
**Why it works:** Tying a state change (status pill flip, colour wash) to the moment an item reaches centre turns a passive scroll into a wave of activity.

**Sequence**
1. cards stream in
2. as each reaches centre its pill switches colour and label with a tiny pop (or a saturated wash passes over it and fades back)
3. the wave continues down the feed

**Timing:** duration_s: wave period ~1.2 (measured); swap ~0.2; pacing: Continuous; pairs with captions.  
**Easing:** Scroll on C.drift or linear; swap springTo response 0.25, damping 0.7.  
**Motion character:** Rolling, alive.

**Build** (`FocusFeed`; props: items: cards with {before, after}; speed: px per frame; focusY: px)
- Scroll y = linear in frame.
- Item state = after once its centre passes focusY; pop scale at that frame.
- Wash: gradient overlay opacity peaks when the card is at focusY.

**Needs:** card list with two states · **Tools:** remotion  
**Use for:** workflows, approvals, automation, CRM feeds  
**Avoid for:** single-object stories  
**Variations:** colour wash instead of a pill swap; connector curve links cards  
**Combines with:** U-UI-DEVICE-FEED-SCROLL; U-UI-SET-PASSES-FIXED-FOCUS; U-UI-ENERGY-RUNS-THROUGH-COMPONENT  
**Sources:** 6btq5tks [1.2, 5.4], h2abj30o [0.9, 3.6]

## U-UI-REAL-HAND-TAP-TRIGGER: A real hand taps the frame and triggers the change
*occasional · 2 clips · max craft 2 · complexity 2 · basis measured*

**Communicates:** You can touch this: a physical action changes the content.  
**Why it works:** A photographic hand breaking into a graphic world adds surprise and tactility; the press frame is a natural cut point.

**Sequence**
1. hand reaches in
2. presses the card or the screen plane
3. on the press frame: flash or blurred pop
4. content, colour or grade changes; hand may be in a second pose

**Timing:** duration_s: approach 0.5–1; press-to-swap ~0.35; pacing: Scene switch device.  
**Easing:** Approach C.land; press dip 3 frames; flash 0.3 s linear fade.  
**Motion character:** Tactile; small squash on press.

**Build** (`HandTap`; props: hand: images; pressFrame: frame; after: node)
- Translate the hand in with C.land; scale 0.97 on press.
- White flash opacity 1→0 over 9 frames from pressFrame; swap content under the flash.

**Needs:** hand cut-outs · **Tools:** remotion  
**Use for:** creator content, playful ads, before/after  
**Avoid for:** premium minimal pieces  
**Variations:** hand in a second pose after; blurred pop instead of a flash  
**Combines with:** U-UI-PRESENTER-PITCHES-UI; U-UI-CURSOR-CLICK-STATE-FLIP  
**Sources:** 3xkw4o35 [0.6, 2.6], 6ay4iakn [1.9, 4.2]

## U-UI-ZERO-SUM-REBALANCE: Ticking one option drains its bar while the others rebalance
*occasional · 1 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Choices trade off: picking one costs the others.  
**Why it works:** Linking a checkbox to a shared total makes the trade-off visible; the bars move as one system, which explains allocation better than numbers.

**Sequence**
1. all bars at baseline
2. tick one option
3. its bar drains while the others fill
4. hold ~1 s
5. tick moves to the next option; bars rebalance

**Timing:** duration_s: ~0.7 per rebalance (measured); ~1 hold; pacing: Stepped states.  
**Easing:** Rebalance on LIB inOut.cubic; tick snap C.whip.  
**Motion character:** Coupled, fluid; total stays constant.

**Build** (`ZeroSumBars`; props: options: labels; states: array of share arrays (sum 1); stateFrames: number)
- For state k, interpolate shares from states[k-1] to states[k] with LIB inOut.cubic.
- Render bar widths from shares.
- Move the tick to the selected option at the state start.

**Needs:** option list, shares per state · **Tools:** remotion; svg  
**Use for:** budget/time allocation, trade-offs, priorities  
**Avoid for:** independent metrics  
**Variations:** pie instead of bars; values count alongside  
**Combines with:** U-UI-PROGRESS-FILL-AS-CUE; U-UI-CURSOR-CLICK-STATE-FLIP  
**Sources:** 0mdh1um0 [0.1, 4.5]

## U-UI-FLIP-CARD-CYCLE: One card flips on its axis to cycle cases, the last one takes the frame
*occasional · 1 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Many examples, one frame: and here's the best one.  
**Why it works:** Changing content at the edge-on moment hides the swap, so one card can show many cases; the final zoom marks the climax.

**Sequence**
1. card shows case 1
2. flips on Y; content swaps at 90°
3. repeat for each case
4. final case scales up to full frame

**Timing:** duration_s: ~0.5 per flip; pacing: Even rhythm; can sync to beats.  
**Easing:** Flip on LIB inOut.cubic with a small settle (withBounce share 0.3); final zoom C.heavy.  
**Motion character:** Snappy rotations, a slight settle.

**Build** (`FlipCycle`; props: cases: media; flipFrames: number; holdFrames: number)
- Per case, rotateY 0→180 over flipFrames; render case i when angle < 90, i+1 after (mirror the back).
- Final case: scale to fill (C.heavy).

**Needs:** case media · **Tools:** remotion  
**Use for:** portfolios, case reels, before/after series  
**Avoid for:** content needing reading time  
**Variations:** flip on X; flip then slide  
**Combines with:** U-UI-SCALE-HANDOFF-FULLFRAME; U-UI-SPIN-IN-LANDING-ACCENT  
**Sources:** gy3b9nbv [1.8, 14.0]

## U-UI-PIXEL-NOISE-RESOLVE: Grid cards resolve out of pixel noise, one after another
*occasional · 1 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Content generated or loaded on demand.  
**Why it works:** Coarse pixel blocks settling into images suggest computation or loading, and staggering the resolve reads as a process.

**Sequence**
1. each card starts as coloured blocks and noise
2. blocks shrink and settle into the final thumbnail
3. next card follows

**Timing:** duration_s: ~0.3 per card; ~0.08 stagger; pacing: Quick reveal of many items.  
**Easing:** Pixel size steps down on C.reveal (quantised).  
**Motion character:** Digital, stepped.

**Build** (`PixelResolve`; props: items: images; stagger: frames; maxBlock: px)
- Render each image downscaled by a block factor then upscaled with image-rendering: pixelated.
- Block factor from maxBlock to 1 with C.reveal, quantised to steps.
- Overlay noise via rand(seed) per cell, fading out.

**Needs:** thumbnail set · **Tools:** remotion  
**Use for:** AI generation, galleries, loading reveals  
**Avoid for:** warm human content  
**Variations:** row-by-row resolve; noise in brand colours  
**Combines with:** U-UI-ENERGY-RUNS-THROUGH-COMPONENT; U-UI-CLICK-SPAWNS-OUTPUT  
**Sources:** 9rbxo4gw [1.6, 2.4]

## U-UI-CHAT-BUBBLE-FROM-TAIL: Speech bubbles grow out of their tail corner in a diagonal call and response
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** A conversation between two sides.  
**Why it works:** Growing from the tail ties each bubble to its speaker, and diagonal placement makes the back-and-forth read without labels.

**Sequence**
1. speaker A bubble grows from its tail
2. speaker B enters bottom-right
3. B's bubble grows from its tail
4. continue alternating

**Timing:** duration_s: ~0.3 per pop; pacing: Conversation rhythm.  
**Easing:** springTo response 0.3, damping 0.7 with transform-origin at the tail.  
**Motion character:** Pop with slight overshoot.

**Build** (`TailBubble`; props: lines: array of {speaker, text}; gap: frames)
- Set transform-origin to the tail corner; scale 0→1 via springTo.
- Alternate positions by speaker.

**Needs:** two speakers, bubbles · **Tools:** remotion  
**Use for:** dialogues, Q&A, objection handling  
**Avoid for:** single-voice pieces  
**Variations:** typing indicator before each bubble  
**Combines with:** U-UI-NOTIFICATION-STACK-PUSH  
**Sources:** v91ftwob [0.8, 3.2]

## U-UI-PINNED-TO-REAL-PHOTO: UI pills pinned onto a real photo move with the camera
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** This tool lives in your real workspace.  
**Why it works:** Treating interface pills as stickers on a photographed scene merges product and lifestyle; moving them with the camera sells that they belong there.

**Sequence**
1. photo fills the frame
2. pills pop on as if stuck to surfaces
3. camera drifts over the photo; the UI moves with it

**Timing:** duration_s: ~1.8 per camera swell (measured); pop ~0.2; pacing: Ambient beat.  
**Easing:** Camera C.drift; pops springTo damping 0.7.  
**Motion character:** Calm, grounded.

**Build** (`PinnedUI`; props: photo: image; pins: array of {x, y, node})
- Group photo and pins in one container; drive the camera transform on the container.
- Pop pins with springTo at react(i).

**Needs:** flat-lay photo, UI pills · **Tools:** remotion  
**Use for:** productivity, lifestyle tech, desk setups  
**Avoid for:** abstract concepts  
**Variations:** slight perspective tilt to match the photo  
**Combines with:** U-UI-SCREEN-FLOATS-AT-ANGLE  
**Sources:** fhocetlr [0.1, 3.7]
