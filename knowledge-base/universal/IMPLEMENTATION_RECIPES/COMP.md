# COMP recipes (45)

## U-COMP-LINKED-BY-LINE: A drawn line links items and guides the tour
*signature · 7 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** These things are connected: a case being built, a journey, cause and effect.  
**Why it works:** A line is a visible path for the eye; following it (with the camera or by drawing it) turns a set of items into a sequence with an implied story. String and pins borrow the investigation-board trope; glowing tubes read as a journey.

**Sequence**
1. Open tight on one item (or a title)
2. Line draws or camera follows the line to the next item, and the next
3. Annotations land: marker circle around a key word, hand-drawn arrow, stamp
4. Pull back to reveal the whole linked cluster; final label filled in last

**Timing:** duration_s: 0.3–1.5 per hop (pans ~1–1.3 s, strokes ~0.3–0.8 s); pacing: Tour across a section, one hop per beat.  
**Easing:** Camera hops on C.heavy; line draw on C.reveal; marker strokes linear with slight ease-out; final pull-back C.heavy.  
**Motion character:** Investigative, deliberate; slight parallax between pinned items and the wall.

**Build** (`LinkedBoard`; props: items: {src, x, y, rot}[]; path: SVG path through item pins; hops: item indices in order; annotations: marker shapes)
- World container larger than the frame; Camera keyframes from item to item (C.heavy).
- Line: SVG path with stroke-dashoffset tied to camera progress so it draws ahead of the camera.
- Parallax: items translate 1.1x the wall rate.
- Marker circle: rough ellipse path with dash draw; stamp: scale 1.4→1 with C.whip.
- End: pull-back to fit all items.

**Needs:** paper textures, pinned media, line path · **Tools:** remotion; svg  
**Use for:** investigations, case studies, timelines, 'connect the dots' explainers  
**Avoid for:** upbeat product launches  
**Variations:** evidence-board string tour that pulls back to a collage; press collage with a red marker ellipse; glowing tube looping behind a card feed; neon loops spiralling out with logo tiles  
**Combines with:** U-COMP-TACTILE-PAPER-ASSEMBLY; U-COMP-DEALT-CARD-PILE; U-COMP-MONO-CUTOUT-ONE-ACCENT  
**Sources:** 29xak5io [0.3, 1.6], 4lj8q18b [0.0, 2.4], beyoejk5 [0.0, 6.5], gdma0jek [0.1, 2.5], fq68b77d [0.3, 2.4]

## U-COMP-FIXED-ANCHOR-SWAP: Fixed anchor, swapping everything else
*signature · 6 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** Continuity through change: one constant (person, label, frame) while the world around it changes.  
**Why it works:** A locked element gives the eye a stable reference, so rapid background or slot swaps read as rhythm, not chaos. The constant becomes the subject; the swaps become its context.

**Sequence**
1. Anchor is placed and never moves
2. Backgrounds, surfaces or slot cards swap on a beat (push, hard cut or knock-out)
3. Optional: a single slow camera move runs across all swaps
4. Piece starts and ends on the anchor alone

**Timing:** duration_s: 0.2 per swap (measured stop-motion) to ~2 per image; pacing: Beat-driven; swaps land on beats, anchor holds across the whole section.  
**Easing:** Instant cuts or very short pushes (C.whip, 4–6 f); continuous push on C.drift or linear.  
**Motion character:** Anchor perfectly still; everything else jumps. The contrast is the effect.

**Build** (`AnchoredSwap`; props: anchor: ReactNode; items: src[]; framesPerItem: number; mode: cut|push|knock; cameraPush: boolean)
- index = floor((frame - s) / framesPerItem); render items[index] full-bleed or in the slot.
- Push mode: translateX tween over 5 f on C.whip from 100% to 0.
- Camera: wrap the item layer (not the anchor) in a scale 1→1.08 linear push for the whole section.
- Anchor layer rendered last and untouched.

**Needs:** a set of images or surfaces; anchor asset · **Tools:** remotion  
**Use for:** montages, before/after, product variants, creator 'my week' cuts, list of examples  
**Avoid for:** content that needs the viewer to study each swapped image  
**Variations:** stop-motion surface swap under a constant torn-paper label; fixed pointer marks with colour-coded cards knocked out sideways; plain disc that every card flies over; rapid hard-cut montage under one continuous push; before/after card flip behind a fixed narrator  
**Combines with:** U-COMP-PRESENTER-CONTENT-PINGPONG; U-COMP-STEPPED-TIME-COLLAGE  
**Sources:** tuvphfce [0.0, 2.8], 4jzc01jj [0.0, 6.03], ejh5zc8f [0.7, 4.3], xrwo22rz [0.2, 3.2], buvyf25w [0.0, 3.33]

## U-COMP-HAND-PRESENTS-OBJECT: A hand presents the content as a physical object
*signature · 5 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Here, take this: the content is offered, tangible, handed to you.  
**Why it works:** A hand is the strongest attention pointer after a face. Holding flat media like a photo or card makes digital content feel physical and gives it human scale.

**Sequence**
1. Spotlight disc or ground settles
2. Hand swings or rises in from a corner holding the media
3. Object lands at the centre; may bob gently
4. Variation: a hand cursor picks a card off a wall and drags it

**Timing:** duration_s: 0.4–1.5 (rise ~0.6, settle up to ~1.5 measured on one source); pacing: A presentation beat; the held object then becomes the focus for 2+ s.  
**Easing:** Arc path via arc() on C.land; held object can lag the hand slightly with drag(); bobbing via wiggle().  
**Motion character:** Natural, slightly weighted; the object follows the hand with a small delay.

**Build** (`HandPresents`; props: hand: src; media: ReactNode; from: corner; stage: disc|paper|none)
- Hand + media share a group; group follows arc(frame, s, from, centre).
- Media gets drag() lag of 2–3 frames for weight.
- Disc: scale 0→1 with C.land before the hand enters.
- Idle: wiggle({y: 4, rotate: 1}).

**Needs:** hand cut-out (open, holding or pointing), media to hold · **Tools:** remotion; svg  
**Use for:** showing a clip, product, card or offer; tutorials; creator collages  
**Avoid for:** cases where hands look stock-cheesy against a premium brand  
**Variations:** object floating above an open palm under a spotlight; cut-out presenter springs up holding a card; hand cursor drags a card across a 3D wall  
**Combines with:** U-COMP-SURREAL-JUXTAPOSITION; U-COMP-TACTILE-PAPER-ASSEMBLY; U-COMP-PRESENTER-CONTENT-PINGPONG  
**Sources:** zva70xy1 [0.4, 1.6], ah71jy6j [0.2, 2.4], cp8l3wqm [0.2, 2.5], o82tk5av [8.4, 10.3], aazzh7e3 [0.4, 2.5]

## U-COMP-SHIFT-ASIDE-FOR-PARTNER: Hero shifts aside to make room for its partner
*signature · 5 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** First this, and now it relates to that: pairing, comparison, or a tagline joining its brand.  
**Why it works:** Building the first item in the centre uses full attention; sliding it to its final half preserves that attention and opens an obvious empty slot, so the second item is expected before it arrives.

**Sequence**
1. Item A builds at the centre
2. A slides (and often scales slightly) to its final side
3. Partner B enters into the freed space, from the far edge or by fading in word by word
4. Both settle on a shared baseline

**Timing:** duration_s: 0.4–0.8 per move; pacing: Two-step beat: A alone, then A + B.  
**Easing:** Shift on LIB inOut.cubic (both ends eased because A starts at rest); B enters on C.land; B starts 3–6 f before A finishes (overlap).  
**Motion character:** Smooth and polite; follow-through overlap between A settling and B arriving.

**Build** (`ShiftAside`; props: a: ReactNode; b: ReactNode; axis: x|y; split: 0.5|0.33)
- A: x = tween(frame, s1, dur(dist), 0, -W*split/2, LIB['inOut.cubic']).
- B: starts at s1 + dur - 4 f, x from +W to target with C.land.
- Align both to a shared baseline from theme stage.
- Portrait: same logic on y.

**Needs:** two items · **Tools:** remotion  
**Use for:** brand + tagline, versus comparisons, presenter introducing a panel, before/after pairs  
**Avoid for:** single-message frames; more than two items (use a row build)  
**Variations:** presenter slides to a corner so the panel is fully visible; badge rolls in (rotate + translate) as the hero shifts; headline pushes a card to the opposite side  
**Combines with:** U-COMP-TILT-BACK-TO-FLOOR; U-COMP-HEADER-DOCKS; U-COMP-PRESENTER-CONTENT-PINGPONG  
**Sources:** ranxk7fw [1.1, 2.0], 38cm6qud [1.5, 2.6], hant70s5 [0.4, 2.9], i0gmj409 [0.1, 2.1], ckrw8d76 [0.2, 2.0]

## U-COMP-MONO-CUTOUT-ONE-ACCENT: Greyscale cut-outs with a single accent colour
*signature · 4 clips · max craft 4 · complexity 1 · basis estimated*

**Communicates:** Editorial seriousness; the one coloured thing is the one thing that matters.  
**Why it works:** Desaturating every photographic element removes competing colour, so a single saturated hue (headline, chevron, number) carries the whole hierarchy. Engraved or B&W imagery also signals print-quality editorial.

**Sequence**
1. Ground and subject in greyscale settle (often a short pull-back)
2. Accent shape or headline types or slides in
3. Small accents and body copy last
4. Optional: a torn strip peeks at part of the face above a big rolling number

**Timing:** duration_s: 0.7–1.0 per element; pacing: Poster beats that hold 2–3 s each.  
**Easing:** C.land for subject; headline TypeOn or TrackIn; pull-back C.heavy.  
**Motion character:** Restrained, slow; no bounce. The stillness is part of the look.

**Build** (`MonoAccentPoster`; props: subject: src; headline: string; accent: theme token; props: src[] (desaturated))
- Apply CSS filter grayscale(1) contrast(1.1) to every photo layer.
- Only the headline and one shape get the accent colour from theme.
- Headline with TextFx TypeOn; subject with tween scale 1.08→1 on C.heavy.
- Torn-strip variant: SVG mask with a jagged path revealing a band of the portrait.

**Needs:** subjects/props (grayscale filter is fine), one theme accent · **Tools:** remotion  
**Use for:** editorial social posts, finance and history topics, personal-brand posters  
**Avoid for:** playful kids content; brands whose identity is multi-colour  
**Variations:** engraved cut-out over a two-tone chevron; torn strip revealing just the eyes above a counter; desaturated themed props (money, tools)  
**Combines with:** U-COMP-FRAME-BREAKOUT; U-COMP-EDITORIAL-NEWS-CARD; U-COMP-SURREAL-JUXTAPOSITION  
**Sources:** iwyudhw2 [0.4, 2.1], 3jm3rzfi [5.2, 6.2], 4ielmada [0.0, 3.0], 3gm27aub [1.0, 2.0]

## U-COMP-ACCENT-AMONG-IDENTICALS: One accented item among identical siblings
*signature · 3 clips · max craft 4 · complexity 1 · basis estimated*

**Communicates:** Out of all of these, this one: choice, uniqueness, the selected option.  
**Why it works:** Identical neutral siblings create a pattern; the one item that breaks it in colour or state pops out pre-attentively. Showing the accent first (or activating it last) makes the selection the story.

**Sequence**
1. Accent item shown alone first (or the full neutral row builds)
2. Neutral copies pop in beside it in quick succession, row re-centring each time
3. Or: one item in the row activates (lights up, opens) while the others fade away

**Timing:** duration_s: 0.2–0.3 per pop; activation ~0.8–1; pacing: Quick triple-beat build, then a held choice.  
**Easing:** Pops on C.land with react(i) offsets; activation on C.heavy; fades on C.leave.  
**Motion character:** Neutral items are quick and light; the accent move is slower and heavier.

**Build** (`OneOfMany`; props: count: number; accentIndex: number; mode: accent-first|activate-last)
- Render count copies; the accent gets the theme accent colour, others neutral.
- accent-first: accent at f0, others pop at f0 + k*8 f, row recentres (see CenteredRow).
- activate-last: all build, then accent scales/brightens on C.heavy while others fade to 0 on C.leave.
- Optional light spill: a skewed gradient polygon below the accent.

**Needs:** one shape, two colour states (neutral/accent) from theme · **Tools:** remotion; svg  
**Use for:** 'the one tool you need', choosing a plan, standing out from competitors  
**Avoid for:** comparisons where all options must look fair  
**Variations:** one tinted icon among grey copies; row of identical doors, one opens to light  
**Combines with:** U-COMP-RECENTERING-ROW-BUILD; U-COMP-CLEAR-A-LANE  
**Sources:** snm48ntg [0.3, 3.2], aj7nrruf [2.6, 3.3], tctpcd2b [0.1, 2.8]

## U-COMP-DEALT-CARD-PILE: Cards dealt into an overlapping pile
*common · 5 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** A stack of evidence, examples or memories: abundance with a casual, human feel.  
**Why it works:** Residual rotation and overlap make the layout feel physically placed rather than generated. Each landing is a beat, so a list becomes a rhythm.

**Sequence**
1. Optional hero card lands first
2. Cards fly in from different edges (or from below) one at a time
3. Each lands with a small residual skew, overlapping the last
4. Hold or idle drift; optional: pile flies off to reveal the hero again

**Timing:** duration_s: 0.25–0.7 per card, 0.3–0.5 s apart; pacing: Beat-synced; one card per beat.  
**Easing:** C.land with slight overshoot (spring damping ~0.7) or a hard slam (0.25 s, no overshoot); exit on C.leave.  
**Motion character:** Weighted and tactile; slams have impact, drops have a small settle.

**Build** (`DealtPile`; props: cards: ReactNode[]; beat: frames; entry: edges|below; hero: optional ReactNode)
- Card i: from = rand(i)-chosen edge offscreen; rot0 = ±25°, rotEnd = (rand(i)-0.5)*14°.
- Tween position with C.land over dur(distance, 0.8); rotation with springTo damping 0.7.
- zIndex = i; add Environment shadow() for contact.
- Clear-off: all cards exit on C.leave with react(i) offsets.

**Needs:** 3–8 cards · **Tools:** remotion  
**Use for:** testimonials, case studies, news/evidence montages, photo dumps  
**Avoid for:** precise data comparisons  
**Variations:** tumbling cards land in a skewed row over the title; evidence slammed onto a three-card fan; pile lands on a hero frame and clears back to it  
**Combines with:** U-COMP-NEAREST-EDGE-CONVERGE; U-COMP-DEPTH-FLY-TO-CLUSTER; U-COMP-TACTILE-PAPER-ASSEMBLY  
**Sources:** a1puftzi [3.2, 5.3], ir3yg21p [2.37, 4.6], hogydpwl [0.6, 5.5], nrkohg70 [0.5, 7.0], sfmmhc7z [0.8, 2.6]

## U-COMP-FRAME-BREAKOUT: Subject breaks out of its own frame
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The person is bigger than the box they were put in: presence, confidence, a step toward the viewer.  
**Why it works:** A mask that clips three sides but not the top makes the head read as in front of the frame plane, so a flat layout suddenly has depth. The broken edge is the most surprising pixel on screen, so the eye lands on the face.

**Sequence**
1. Frame (card, box or tilted outline) builds or unfolds first
2. Cut-out rises or scales up inside it, masked by the card's bottom and side edges only
3. Head and shoulders cross the top border and overlap the headline type
4. Optional: card grows slightly while the head keeps going, exaggerating the break

**Timing:** duration_s: 0.3–1.1; pacing: Lands in the first second of a title or intro beat, then holds while copy reads.  
**Easing:** C.land for the rise; spring damping ~0.7 (one small overshoot) on the scale-up so the break feels like a pop, not a slide.  
**Motion character:** Light and quick; the subject leads, the frame follows a few frames later. One overshoot on the head, none on the frame.

**Build** (`FrameBreakout`; props: subject: cut-out image src; frame: rect|outline|tilted-outline; breakEdge: top|side; headline: string placed behind the head)
- Render card, then headline, then the cut-out in one AbsoluteFill stack.
- Clip the cut-out with a clipPath polygon = card rect extended upward to the frame top (only the top is open).
- Animate cut-out translateY with tween(frame, s, dur(400), 120, 0, C.land) and scale with springTo(..., {damping: 0.7}).
- Delay the card's own scale by react(1) frames so the subject arrives first.

**Needs:** background-removed portrait (PNG with alpha), card colour from theme · **Tools:** remotion; svg  
**Use for:** creator intros, speaker cards, testimonials, profile and team intros  
**Avoid for:** content without a clean cut-out; product shots with no natural 'top' to break  
**Variations:** side breakout: an arm or prop crosses the card's side edge; triple clone: one large centre copy plus two smaller behind, all breaking the same edge; perspective outline frame instead of a filled card  
**Combines with:** U-COMP-TYPE-BEHIND-SUBJECT; U-COMP-HALO-BEHIND-SUBJECT; U-COMP-MONO-CUTOUT-ONE-ACCENT  
**Sources:** cbjzi0r2 [1.3, 1.7], yvu0ekaw [2.2, 3.4], bkaiefqx [0.1, 1.2], 34s2prw9 [1.05, 2.0]

## U-COMP-HALO-BEHIND-SUBJECT: Graphic halo pops in behind the subject
*common · 4 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Here is the person and here is what surrounds them: their topic, brand or attributes.  
**Why it works:** Elements placed behind the head borrow the subject's attention and read as belonging to them. Radial placement around the head forms a natural frame that points back at the face.

**Sequence**
1. Subject rises or the camera pulls out from a close-up
2. Halo items pop one by one into positions around the head
3. Optional: one item keeps orbiting slowly, or the whole scene regrades to a single colour

**Timing:** duration_s: 0.9–1.6; pacing: Fast build at the start of an intro beat, then idle drift.  
**Easing:** Pops on spring damping 0.55–0.65 (visible bounce); pull-out on C.heavy.  
**Motion character:** Bouncy, playful; items overshoot and settle while the subject stays solid.

**Build** (`SubjectHalo`; props: subject: cut-out src; items: ReactNode[] or strings; radius: px; orderStart: angle in degrees)
- Place items at angles spread over ~240° above the shoulders.
- Item i starts at f0 + react(i) frames; scale with springTo(damping 0.6).
- Add wiggle() to each item for idle life.
- Pull-out variant: scale the whole group from 4x to 1x with C.heavy before items pop.

**Needs:** cut-out subject, 3–7 icons, shapes or keywords · **Tools:** remotion; svg  
**Use for:** creator intros, about-me, team members, keyword summaries of a person  
**Avoid for:** serious corporate or sombre topics; when the subject is not a person or object with a clear head  
**Variations:** keyword labels instead of icons; a single giant logo mark as the halo; flat geometric shapes for a poster look; sticker-outlined subject  
**Combines with:** U-COMP-FRAME-BREAKOUT; U-COMP-TYPE-BEHIND-SUBJECT; U-COMP-HUB-AND-SATELLITES  
**Sources:** 06nckq6p [9.0, 12.3], anyt39x4 [0.0, 1.6], f7d0t2zj [0.1, 1.0], g6xp3mgj [0.3, 3.2]

## U-COMP-BACKDROP-RECEDE: Backdrop recedes so a foreground card can speak
*common · 4 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Keep the context, but listen to this now.  
**Why it works:** Blur and dimming push the plate back optically (depth-of-field cue) without cutting away, so the viewer keeps orientation while the foreground wins contrast.

**Sequence**
1. Plate blurs (and darkens) over ~0.4–0.9 s
2. Foreground card or headline springs toward the viewer
3. Optional underline or scribble marks the key line
4. Exit: foreground leaves and the plate sharpens back

**Timing:** duration_s: 0.4–1.4; pacing: An aside inside a talking or footage section; hand back to the plate afterwards.  
**Easing:** Blur ramp on LIB inOut.quad; card on spring damping ~0.75 (one overshoot); a white flash (2–4 f) can hide the switch.  
**Motion character:** Plate moves slowly and continuously; card is quick and springy, creating a clear speed contrast.

**Build** (`BackdropRecede`; props: plate: src; foreground: ReactNode; blurPx: number; dim: 0..1)
- Plate: CSS filter blur(tween(frame, s, 20, 0, blurPx, LIB['inOut.quad'])) brightness(1-dim*p).
- Foreground: springTo scale 0.85→1 and translateZ-like scale, start ~8 f after blur begins.
- Optional 3-frame white flash at the switch point.
- Reverse on exit with exitDur().

**Needs:** plate footage, card media or text · **Tools:** remotion  
**Use for:** callouts over talking heads, quotes over b-roll, highlighting one detail  
**Avoid for:** when the plate itself carries the information  
**Variations:** flash-to-defocus to switch from host to text; defocused topic flanked by two option chips; screenshot behind a title blurs while text types  
**Combines with:** U-COMP-MIRRORED-FLANKS; U-COMP-OCCLUDER-ON-KEYWORD; U-COMP-FULLFRAME-SHRINKS-INTO-LAYOUT  
**Sources:** 1k5w3mn4 [0.4, 4.8], 62c53kl7 [0.33, 1.8], db7q2t98 [0.1, 1.5], mg49zzr4 [0.1, 1.0]

## U-COMP-PRESENTER-CONTENT-PINGPONG: Presenter and content trade sides
*common · 4 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Look at this, now this: the presenter guides attention from point to point.  
**Why it works:** A pointing figure is a vector; moving it to the other side and popping new content where it points re-aims attention without any camera move. Mirroring keeps the frame balanced.

**Sequence**
1. Host and content share the frame
2. Content leaves (or flies to a corner slot)
3. Host slides or cuts to the other side
4. New content pops where the finger now points
5. Variation: host and a value pill whip in together as one unit

**Timing:** duration_s: 0.3–0.6 per move; holds ~1.3 s; pacing: Rhythmic beats of a list or argument.  
**Easing:** Slides on LIB inOut.cubic; pops on spring damping 0.7; choppy variant holds every pose on 3s.  
**Motion character:** Snappy and conversational; the host moves first, content answers.

**Build** (`PresenterPingPong`; props: host: src; items: ReactNode[]; beat: frames per item; stepped: boolean (animate on 3s))
- Host x alternates between left and right third each beat; scaleX(-1) to mirror the point.
- Item pops at the side opposite the host after the host settles.
- Stepped mode: quantise frame to floor(frame/3)*3 before computing tweens.
- Media tile variant: flip (rotateY) while flying between a corner slot and the main slot.

**Needs:** pointing cut-out (mirror for other side), words or media · **Tools:** remotion  
**Use for:** lists, tips, educational creator content  
**Avoid for:** slow emotional content  
**Variations:** mirrored pointer-and-caption flip on a hard cut; media tile flying between parking slots; host + value pill whip in under a colour flash  
**Combines with:** U-COMP-SHIFT-ASIDE-FOR-PARTNER; U-COMP-FIXED-ANCHOR-SWAP  
**Sources:** f44gj8tb [0.4, 3.4], zto1sxcc [0.0, 1.3], iingnjod [2.14, 4.95], amzkuyxm [0.1, 0.9]

## U-COMP-FAN-STACK-SHUFFLE: Fanned stack that shuffles a new card to the front
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Options, one at a time: several choices with a clear current focus.  
**Why it works:** A fan shows the set size at a glance while only one card is fully readable, so the viewer gets both overview and focus. The shuffle gesture is familiar from real cards.

**Sequence**
1. Cards land as an offset fan
2. On each beat the front card moves out to the side (or toward camera) and back behind
3. Next card takes the front slot
4. Optional: front card's colour floods the frame glow

**Timing:** duration_s: ~0.6 per shuffle with ~1.4 s holds (measured on one source); whip variants 0.2–0.4; pacing: Beat per option.  
**Easing:** LIB inOut.cubic for the out-and-back; arc() path; whip variant C.whip with motion blur.  
**Motion character:** Tactile, card-like; front card lifts slightly (scale 1.05) while moving.

**Build** (`ShuffleStack`; props: cards: ReactNode[]; beat: frames; style: side|z-push|whip; glow: optional colour per card)
- Slot transforms: slot0 front (0,0,0°), slot1 (+24px, -16px, 4°), slot2 (+48, -32, 8°).
- On shuffle k: front card follows arc to the side and back to the last slot; others advance one slot.
- Swap zIndex at the midpoint of the arc.
- Glow: Environment tint pool colour = front card's colour.

**Needs:** 2–5 cards · **Tools:** remotion  
**Use for:** plan tiers, multiple testimonials, colour variants, portfolio pieces  
**Avoid for:** more than ~5 items  
**Variations:** colour-keyed deck with rotating focus; pair that takes turns pushing toward camera; whip in, settle as fan, whip out as one  
**Combines with:** U-COMP-EMERGE-FROM-BEHIND; U-COMP-ROTATING-CARD-WHEEL  
**Sources:** mlgquur4 [4.4, 6.4], 4363ot4u [1.4, 4.0], g52n0mg9 [2.0, 4.4], xbt2rau3 [0.8, 5.6]

## U-COMP-HUB-AND-SATELLITES: Hub with a radial ring of satellites
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** One core and its parts: a brand with its credentials, a topic with its sub-points.  
**Why it works:** Radial symmetry makes the hub's importance unambiguous and gives each satellite equal status. A ring reads as a complete set.

**Sequence**
1. Hub appears
2. Satellites pop out one after another around it (or wedges unfold like a fan)
3. Optional: camera pushes to each satellite and pulls back
4. Optional: whole group scales up so satellites move outward and the hub dominates

**Timing:** duration_s: 0.25–2.5 (fast pop rings ~0.5 s; camera tours ~2.5 s); pacing: Summary or overview beat.  
**Easing:** Pops: spring damping ~0.6 with ~0.08 s stagger; wedges on C.land; group bloom on LIB inOut.cubic (measured ~1 s on one source).  
**Motion character:** Tight and clockwork; satellites overshoot slightly.

**Build** (`HubRing`; props: hub: ReactNode; satellites: ReactNode[]; radius: px; shape: ring|wedges|diamond; tour: boolean)
- Angle_i = start + i * 360/n; position = hub + R(cos, sin).
- Satellite i: scale springTo from 0 at s + i*2.5 f.
- Wedges: SVG arc paths, each rotating open from the previous wedge's angle.
- Tour: Camera keyframes to each satellite and back to wide.

**Needs:** hub + 4–8 satellites · **Tools:** remotion; svg  
**Use for:** credential cards, feature overviews, ecosystem diagrams  
**Avoid for:** linear processes  
**Variations:** hexagonal ring of tiles around a hero card; numbered wedges fanning around a hub disc; credential chips around a logo with a camera tour; diamond of clips blooms outward around a title  
**Combines with:** U-COMP-ROTATING-CARD-WHEEL; U-COMP-SCATTER-AROUND-ANCHOR; U-COMP-OCCLUDER-ON-KEYWORD  
**Sources:** hqrhndop [4.3, 6.9], qos83if0 [2.2, 2.7], 5xvmq4ti [1.6, 2.9], q5u94okz [4.0, 5.4]

## U-COMP-ROTATING-CARD-WHEEL: Cards bloom into a rotating wheel
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** A full, living collection; endless options in motion.  
**Why it works:** Continuous rotation keeps a static set alive without new information. Blooming from one card into a ring shows the set's origin and size; a still hero card in front of the turning ring stands out by stillness.

**Sequence**
1. One card (or a straight row)
2. It fans into a stack, then spreads into a ring (or the row curls into an arc, threaded on a line)
3. Ring rotates continuously; radius may grow or the camera retreats
4. Optional: a brighter hero card rises in front and holds while the ring keeps turning

**Timing:** duration_s: 0.7–2.6 to form (measured ~0.7 curl + ~2.6 settle on one source); rotation continuous; pacing: Background system for a whole section.  
**Easing:** Bloom on LIB inOut.cubic; rotation linear; camera retreat on C.heavy; cards rising from behind a horizon pop with slight overshoot.  
**Motion character:** Smooth, hypnotic; the hero is still, the ring never stops.

**Build** (`CardWheel`; props: cards: ReactNode[]; radius: px; degPerSec: number; hero: optional ReactNode; bloomFrames: number)
- Angle_i(f) = i*360/n + f/fps*degPerSec; card rotated to face outward (tangent).
- Bloom: radius = tween(0→R) and spread angles from 0 to full over bloomFrames.
- Horizon variant: clip cards below a large circle edge so they rise from behind it.
- Hero: separate layer, C.land rise, no rotation.

**Needs:** 8–24 cards · **Tools:** remotion; r3f?  
**Use for:** content libraries, portfolio overviews, option spaces  
**Avoid for:** content that must be read card by card  
**Variations:** pinwheel with a hero card rising in front; cards rise from behind a curved horizon and fan into a wheel; wreath that folds and re-blooms at a smaller radius; row curls into a ring threaded on a line  
**Combines with:** U-COMP-POSITIONAL-MAGNIFY; U-COMP-HUB-AND-SATELLITES; U-COMP-FORMATION-REFLOW  
**Sources:** e6yhd5gj [0.5, 5.0], tsgh7er1 [1.3, 10.8], 6azry26o [2.0, 5.4], 2llii8a5 [0.2, 3.9]

## U-COMP-FULLFRAME-SHRINKS-INTO-LAYOUT: Full-frame shot shrinks into a slot of a layout
*common · 4 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** What you were watching is one piece of something bigger.  
**Why it works:** The pull-back reveal recontextualises the current image: the viewer keeps tracking it as it shrinks, then discovers its neighbours. Continuity of the tracked object makes the scene change effortless.

**Sequence**
1. Footage fills the frame
2. It shrinks toward a slot and gains a border/radius (optionally spinning)
3. Neighbours slide in from sides or corners, or satellites converge
4. Row keeps pulling back over a new backdrop; optional headline pushes the card aside

**Timing:** duration_s: 0.4–3.0 (heavy pull-backs ~3 s with most travel in the first second; snaps ~0.4 s); pacing: Bridges an opening clip into a structured layout.  
**Easing:** C.heavy or LIB out.expo for the shrink (measured strong ease-out on one source); neighbours on C.land.  
**Motion character:** Big decisive move with a long settle; neighbours overlap the end of the shrink.

**Build** (`PullBackToSlot`; props: hero: src; slot: {x,y,w,h}; neighbours: ReactNode[]; spin: deg)
- Hero rect tweens from full frame to slot with C.heavy; border radius and border width ramp in.
- Neighbours start offscreen on the row line and arrive with C.land at s + 0.4×dur.
- Continue a slow scale-down of the whole row (world container) for the 'keeps pulling back' feel.
- Spin variant: rotate 0→-8° during the shrink.

**Needs:** opening media + neighbour media · **Tools:** remotion  
**Use for:** opening hooks into galleries, reels into portfolios, one example into a set  
**Avoid for:** when the first shot needs time to be watched  
**Variations:** hero becomes the middle of a panel row; footage recedes as corner tiles converge into a frame; frame-filling card snaps to centre as satellites fly in; full-frame image spins down into a tilted card  
**Combines with:** U-COMP-NEAREST-EDGE-CONVERGE; U-COMP-BACKDROP-RECEDE; U-COMP-SHIFT-ASIDE-FOR-PARTNER  
**Sources:** y0ii454j [0.2, 3.3], v3wyzwzk [0.13, 1.0], 9uwbsd14 [1.1, 1.5], 102qkomy [0.1, 1.9]

## U-COMP-CORNER-FRAMING-PROPS: Props from the corners frame a centred word
*common · 4 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** The topic, illustrated, around one clear title.  
**Why it works:** Props on diagonals or corners leave the centre empty for the word and visually point toward it; they supply the topic without extra copy.

**Sequence**
1. Centred word blurs or builds in
2. Prop clusters slide or swing in from opposite corners (second slightly delayed)
3. Construction lines draw behind or a giant faint glyph fades up
4. Long slow drift, each piece at its own rate

**Timing:** duration_s: 0.6–2.8; pacing: Title-card beat with a long drift hold.  
**Easing:** Entries on C.land; swing-ins via arc() with rotation; drift linear or C.drift.  
**Motion character:** Calm and balanced; parallax drift gives life.

**Build** (`CornerFrame`; props: title: string; props: {src, corner, depth}[]; lines: boolean)
- Each prop: from just outside its corner to an inset position with C.land; second cluster +6 f.
- Drift: x += depth * frame * 0.05 (linear) per layer.
- Construction lines: SVG lines with dash draw.
- Metaphor-object variant: one large spinning object over the headline centre, small copies at the corners.

**Needs:** 2–6 props · **Tools:** remotion; svg  
**Use for:** topic title cards, editorial social posts, section openers  
**Avoid for:** dense information slides  
**Variations:** opposite-corner cut-out clusters; themed props swinging in on arcs; scrapbook title card with sticker and ghost glyph; metaphor object parked over the headline centre  
**Combines with:** U-COMP-TACTILE-PAPER-ASSEMBLY; U-COMP-OVERSIZED-EDGE-CROP; U-COMP-MIRRORED-FLANKS  
**Sources:** 05ttdx1b [0.1, 2.8], jmsnna61 [0.1, 2.9], txetu8he [0.77, 9.2], wkhjyfrj [1.4, 2.4]

## U-COMP-MIRRORED-FLANKS: Mirrored elements flank a central subject
*common · 4 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Balance and choice: two sides of one thing, or a frame for the centre.  
**Why it works:** Bilateral symmetry centres attention and makes the middle feel important; mirrored motion (opposite directions, same timing) reads as one designed gesture.

**Sequence**
1. Centre item set (vertical clip, topic label, gallery)
2. Flanking elements enter on mirrored paths (from opposite edges or diagonals)
3. Optional: centre blurs back while two coloured options pin its ends
4. Optional: side stacks tick down one slot per beat around an empty centre lane

**Timing:** duration_s: 0.5–0.8 entries; ~0.55 s steps (measured on one source); pacing: Framing beat or a continuous loop.  
**Easing:** C.land, identical timing on both sides (or ≤2 f offset); slight overshoot for option chips.  
**Motion character:** Balanced and calm; both sides move as one.

**Build** (`MirroredFlanks`; props: centre: ReactNode; left: ReactNode; right: ReactNode; path: edge|diagonal; loopStacks: boolean)
- Left: x from -W to target; right: mirrored formula from +W.
- Share the same progress() so they land on the same frame.
- Stacks variant: two columns with y offset stepping every beat (C.land per step) and wrap-around.
- Bookend variant: two marks roll in to far edges, then a gallery fans between.

**Needs:** centre item, two flank items · **Tools:** remotion  
**Use for:** vertical clips in landscape, A/B options, bookended galleries  
**Avoid for:** asymmetric storytelling  
**Variations:** mirrored side captions around a vertical clip; colour-coded options pin both ends of a blurred topic; twin stepping stacks around an empty lane; bookend logos with a fanned gallery  
**Combines with:** U-COMP-SLOT-THEN-FILL; U-COMP-BACKDROP-RECEDE; U-COMP-CORNER-FRAMING-PROPS  
**Sources:** rwr5hdnl [0.0, 8.0], gx6nlvby [0.6, 1.5], etx0dqcl [3.5, 4.5], bto5xn58 [0.3, 2.9]

## U-COMP-TYPE-BEHIND-SUBJECT: Headline sandwiched behind the subject
*common · 3 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** The subject and the word are one image: this person IS the idea.  
**Why it works:** Depth-sorting type between background and subject creates a magazine-cover lock-up. The partial occlusion forces the viewer to complete the word, which makes them read it harder, and it proves the subject is a real layer in space.

**Sequence**
1. Subject enters or is already placed
2. Type rises or appears in the layer behind the subject (often on a cut)
3. Hold long enough to read the word through the occlusion
4. Variation: labels travel on arcs that pass in front of and behind the body

**Timing:** duration_s: 0.3–1.4 build, then long hold (measured ~6.6 s on the strongest source); pacing: A finale or hook frame; works best as the last held image of a section.  
**Easing:** Type rise on C.reveal (most travel early); arc labels on C.drift so the pass-behind is readable.  
**Motion character:** Still and monumental for the single-word version; orbiting labels are light and continuous.

**Build** (`TypeBehindSubject`; props: word: string; subject: cut-out src; mode: static|orbit; labels: string[] for orbit mode)
- Stack: background, word layer, subject layer.
- Word: MaskRise from TextFx or tween translateY with C.reveal.
- Orbit mode: for each label angle a = a0 + frame*speed, x = cx + R cos a, depth = sin a; render in the back layer when depth < 0, else in front.
- Keep the head's bounding box over letters that the word survives without (check legibility at portrait).

**Needs:** cut-out subject with alpha; short word (≤8 letters ideal) · **Tools:** remotion; svg  
**Use for:** hooks, name reveals, quote cards, motivational and sport content  
**Avoid for:** small screens where the word would be cut to illegibility; busy footage backgrounds  
**Variations:** labels on arcs wrapping the body; word scales slowly while subject is still (depth breath); word appears on a glitch cut  
**Combines with:** U-COMP-FRAME-BREAKOUT; U-COMP-HALO-BEHIND-SUBJECT; U-COMP-LOWER-FRAME-RISE  
**Sources:** s5bb1ypy [6.37, 13.0], phd394z5 [0.1, 3.5], wq30t21p [0.2, 1.6]

## U-COMP-LOWER-FRAME-RISE: Anchor rises into the lower frame under the message
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Who or what this is about, grounded under the words that describe it.  
**Why it works:** Rising from the bottom edge reads as 'arriving on stage'. Putting the anchor low and the text high gives a clean two-zone layout where neither competes.

**Sequence**
1. Text block builds first (or backdrop panel scales in)
2. Anchor rises from below the frame
3. Backdrop is desaturated and faded at the bottom so the anchor pops
4. Hold

**Timing:** duration_s: 0.6–2.0; pacing: Opens a section or names a person/place; the rise is the main move of the beat.  
**Easing:** C.land for the rise; backdrop scale on C.heavy; offset foreground and backdrop by ~0.25 s (measured-style stagger estimate).  
**Motion character:** Slow, dignified rise; no overshoot for people, gentle settle for objects.

**Build** (`LowerFrameRise`; props: anchor: src; title: string|string[]; backdrop: optional src; riseFrom: px below frame)
- Backdrop: grayscale filter + linear-gradient mask fading to the bottom.
- Anchor translateY = tween(frame, s, dur(600, 1.4), riseFrom, 0, C.land).
- Text: TextFx TrackIn or word-by-word with react(i) offsets.
- Keep the anchor clear of the caption safe area from theme ASPECTS.

**Needs:** cut-out or object render, optional context photo · **Tools:** remotion  
**Use for:** name titles, location or reach claims, speaker intros  
**Avoid for:** busy footage where the bottom of frame is already used by captions  
**Variations:** host rises first and the backdrop panel scales up behind a few frames later; glowing globe crest as a 'worldwide' stage  
**Combines with:** U-COMP-TYPE-BEHIND-SUBJECT; U-COMP-MONO-CUTOUT-ONE-ACCENT; U-COMP-BACKDROP-RECEDE  
**Sources:** 7dc04jos [0.13, 2.1], o4uuexvz [0.1, 0.7], 5zrc9p38 [2.3, 4.5]

## U-COMP-AUDIENCE-FOREGROUND: Silhouette audience in the foreground turns content into a stage
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** People are watching this: social proof and event energy without any real crowd footage.  
**Why it works:** A row of dark heads at the bottom edge is the universal cinema/stage cue; it puts the viewer in the audience and frames the content as a show.

**Sequence**
1. Content or screen is placed
2. Silhouette row pops up along the bottom edge (or lights up from centre outward)
3. Optional: crowd freezes and a single card rises in front of it and rocks slowly
4. One head can catch a coloured rim light for life

**Timing:** duration_s: 0.15–0.8; pacing: A quick framing beat added once content is laid out.  
**Easing:** Pop on C.land with a 2–3 f stagger from centre outward; card sway on a sine via wiggle().  
**Motion character:** Crowd is static once placed; any motion lives on the content.

**Build** (`AudienceRow`; props: rows: number; count: number per row; rimIndex: optional index; stagger: frames)
- Generate silhouettes from one SVG path with rand(seed) scale ±8% and x jitter.
- Each head i: translateY tween from +H to 0 starting at f0 + |i-mid|*2.
- Place above caption safe area or hide captions during this beat.
- Optional rim light: a coloured radial gradient behind one head's edge.

**Needs:** silhouette vector (one shape reused with small scale/offset variations) · **Tools:** remotion; svg  
**Use for:** event promos, launches, webinars, 'everyone is talking about' beats  
**Avoid for:** intimate one-to-one messages; minimal brand pieces  
**Variations:** outline figures that light up from centre then freeze; screen-in-scene with the clip playing above the crowd  
**Combines with:** U-COMP-ONE-MULTIPLIES; U-COMP-LOWER-FRAME-RISE  
**Sources:** 32e02s6s [2.9, 3.1], 7yejyib3 [0.1, 3.4], i8vk3gl2 [0.3, 6.0]

## U-COMP-OVERSIZED-EDGE-CROP: Oversized subject cropped by the frame edge
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** This thing is too big to fit: scale, drama, and a confident brand presence.  
**Why it works:** Cropping an object past the frame edge implies it continues beyond the screen, so it feels huge. The leftover open space becomes a calm, obvious slot for the message.

**Sequence**
1. Object enters already oversized (or scales up past the edge)
2. Continuous motion on the object: slow spin, needle ticking, figure acting
3. Message builds in the open space
4. Hold with the object still moving

**Timing:** duration_s: 2–4 (continuous); pacing: Background hero of a whole beat; the type changes, the object keeps going.  
**Easing:** Linear rotation (~10–15°/s) for marks; stepped ticks with C.whip for gauge needles; C.land for type.  
**Motion character:** Heavy and slow; the size makes even slow motion feel powerful.

**Build** (`EdgeCropHero`; props: object: ReactNode; crop: left|right|top|bottom|corner; spinDegPerSec: number; message: string)
- Position the object at 150–250% of frame height with its centre outside the frame.
- rotate = frame / fps * spinDegPerSec (frame-pure linear).
- Gauge: needle angle steps every N frames, each step eased with C.whip.
- Message: TextFx Cut or TrackIn in the free area.

**Needs:** large vector mark or object · **Tools:** remotion; svg  
**Use for:** brand statements, metrics with a gauge metaphor, punchy creator posts  
**Avoid for:** when the object must be recognised in full (first logo reveal)  
**Variations:** giant cropped gauge with a ticking needle; oversized meme-style figure acting out the line; spinning logo bleeding off one edge  
**Combines with:** U-COMP-MONO-CUTOUT-ONE-ACCENT; U-COMP-CORNER-FRAMING-PROPS  
**Sources:** i6fmyzk1 [2.0, 4.3], d31sndi5 [0.0, 4.0], e0oqreau [0.5, 7.3]

## U-COMP-SURREAL-JUXTAPOSITION: Surreal object juxtaposition as a metaphor
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** An idea, not a literal scene: old meets new, hidden meaning inside the familiar.  
**Why it works:** Placing a recognisable object in an unexpected pairing (statue with a laptop, vintage computer outdoors, an object hinging open to reveal a symbol) creates a small puzzle that holds attention and makes the metaphor memorable.

**Sequence**
1. Main object settles into frame
2. Unexpected partner object or setting appears (or a part hinges open)
3. Caption names the idea
4. Slow push-in hold

**Timing:** duration_s: 0.6–1.5 per move; pacing: One idea per shot; 2–3 s holds.  
**Easing:** C.land for entries; lid/hinge with a small bounce (withBounce on C.land).  
**Motion character:** Calm, deliberate, slightly theatrical.

**Build** (`MetaphorPair`; props: object: src; partner: src; caption: string; mode: pair|hinge|screen)
- Compose two cut-outs with shared contact shadow (ContactShadow from Environment).
- Hinge mode: split the object image into base and lid layers; rotate the lid around its hinge edge with C.land + withBounce.
- Screen mode: a flat collage clipped into the device's screen rect.
- Caption with TextFx TrackIn.

**Needs:** high-quality cut-outs of the paired objects · **Tools:** remotion  
**Use for:** thought-leadership posts, tech explainers with a cultural twist, campaign hooks  
**Avoid for:** literal product demos; data content  
**Variations:** statue posed with modern tools; device placed in an outdoor scene with a collage on screen; object lid opens to reveal a symbol  
**Combines with:** U-COMP-MONO-CUTOUT-ONE-ACCENT; U-COMP-HAND-PRESENTS-OBJECT  
**Sources:** j0o76v0u [0.4, 4.8], ynna92r0 [0.3, 3.0], 50r3b78s [0.0, 4.1]

## U-COMP-HEADER-DOCKS: Header docks to the edge while content rises beneath
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** This brand or title frames everything that follows.  
**Why it works:** Moving the header up and shrinking it turns a title into persistent navigation. The rising content then reads as 'inside' that section, like a scrolling page.

**Sequence**
1. Header arrives large at centre
2. Header shrinks and moves to the top
3. Content rises from below into the vacated space (staggered)
4. Optional: lower area runs a horizontal carousel while the header stays docked

**Timing:** duration_s: 0.7–1.2; pacing: Opens a section and then persists for its whole length.  
**Easing:** Header on LIB inOut.cubic; content rows on C.land with react(i) stagger ~0.15 s and a small overshoot.  
**Motion character:** Orderly, page-like; slight overshoot on the rising cards.

**Build** (`DockedHeader`; props: header: ReactNode; items: ReactNode[]; carousel: boolean)
- Header: scale 1→0.5 and y centre→top with LIB['inOut.cubic'].
- Items: y from +H to row position, start at s + react(i).
- Carousel: item x = (i - frame/framesPerItem) * pitch, eased per step with C.land.
- Scroll-off variant: intro stack translates up out of frame while content rises.

**Needs:** header, 3+ content items · **Tools:** remotion  
**Use for:** app/product promos, creator channel intros, playlists of clips  
**Avoid for:** single-image messages  
**Variations:** logo docks then portrait clips carousel beneath; brand line scrolls off while a fan of devices rises under a fixed headline  
**Combines with:** U-COMP-SHIFT-ASIDE-FOR-PARTNER; U-COMP-RECENTERING-ROW-BUILD; U-COMP-POSITIONAL-MAGNIFY  
**Sources:** 07sujx2r [2.0, 3.8], cn5fcq6h [0.4, 8.3], kqvdrjd3 [2.1, 3.2]

## U-COMP-RECENTERING-ROW-BUILD: Row grows item by item and stays centred
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** One, then another, then another: accumulation, a count building up.  
**Why it works:** Re-centring after each addition keeps the composition balanced at every frame, so the row always looks finished and each new item gets its own beat.

**Sequence**
1. First item rises in at centre
2. On each beat a new item rises in at the end while existing items shift to keep the row centred
3. Variation: centre item first, outer pair together just after
4. Hold the full row

**Timing:** duration_s: 0.6–1.0 per addition; pacing: One addition per beat.  
**Easing:** Shift on LIB inOut.cubic; rise on C.land with a small wobble (withBounce) or on twos for a handmade feel.  
**Motion character:** Rhythmic and stable; small wobble on landing.

**Build** (`CenteredRow`; props: items: ReactNode[]; beat: frames; gap: px; order: sequential|centre-first)
- n(f) = items visible at frame f; target x_i = (i - (n-1)/2) * pitch.
- Each existing item tweens to its new x when n changes (LIB['inOut.cubic']).
- New item: y from +H to 0 with withBounce(C.land, 0.6s).
- Centre-first: order indices [mid, mid-1 & mid+1 together].

**Needs:** N equal-size items · **Tools:** remotion  
**Use for:** feature lists, step counts, team members, trio of options  
**Avoid for:** long lists (use a carousel or grid)  
**Variations:** three icon tiles rising in a staggered row; centre-first triptych pop after a wipe; stepped on twos  
**Combines with:** U-COMP-ACCENT-AMONG-IDENTICALS; U-COMP-EMERGE-FROM-BEHIND; U-COMP-CLEAR-A-LANE  
**Sources:** ib0o9r8g [3.5, 9.0], bkaiefqx [3.3, 5.1], hpehl8h0 [0.8, 1.7]

## U-COMP-EMERGE-FROM-BEHIND: Next item slides out from behind the current one
*common · 3 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** There is more where that came from: continuation and series.  
**Why it works:** Hiding the next item directly behind the current one means it is 'born' from it, so the relationship (same kind, next step) is implied without explanation.

**Sequence**
1. Card A centred
2. Card B slides out sideways from directly behind A (fading up)
3. Row recentres; repeat
4. When the row is full it shrinks and lifts; a second row rises in front, overlapping

**Timing:** duration_s: 0.4–0.8 per card; pacing: Steady beat per item.  
**Easing:** C.land for the emerge; LIB inOut.cubic for recentring and the row lift.  
**Motion character:** Clean and modular; slight overlap between emerge and recentre.

**Build** (`EmergeRow`; props: items: ReactNode[]; beat: frames; maxPerRow: number)
- Card i starts at the x of card i-1 with zIndex lower, then tweens to its slot on C.land with opacity 0→1.
- Row x offset recentres as count grows.
- On overflow: scale previous row to 0.8 and move up; new row starts in front (higher zIndex).

**Needs:** uniform cards · **Tools:** remotion  
**Use for:** series, episodes, step-by-step cards, product variants  
**Avoid for:** unrelated items (the reveal implies they are the same kind)  
**Variations:** two cards fan out left and right from one; single next card with an arrow cue; two overlapping rows  
**Combines with:** U-COMP-RECENTERING-ROW-BUILD; U-COMP-FAN-STACK-SHUFFLE  
**Sources:** xbc10add [3.1, 4.3], dxi0n5xr [1.6, 2.4], apw5mj2w [1.1, 5.6]

## U-COMP-ONE-MULTIPLIES: One item multiplies into a grid or crowd
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Scale: from one to many. One post becomes a library; one person becomes an audience.  
**Why it works:** Starting from a single readable instance lets the viewer understand the unit; spreading copies from it makes quantity feel like growth of that same unit rather than a new image.

**Sequence**
1. Single item appears large
2. It shrinks into its grid position
3. Copies spread out from it to fill the grid (or rows rise behind)
4. Hold on the full grid

**Timing:** duration_s: 0.5–2.3; pacing: One idea beat; the spread is the payoff.  
**Easing:** Shrink on C.heavy; spread on C.land with stagger by distance from the source (≈0.03–0.05 s per step).  
**Motion character:** Quick ripple outward; copies feel like they are 'dealt' from the source.

**Build** (`MultiplyGrid`; props: item: ReactNode; cols: number; rows: number; source: index)
- Source: scale from 2.5 to 1 into its cell over 15 f (C.heavy).
- Copy j: start at source position, delay = distance(j, source) * 1.5 f, tween to cell with C.land.
- Optionally vary copies with rand(seed) tint.
- Crowd variant: copies are avatars rising from below in rows.

**Needs:** one item (copies can be identical or slightly varied) · **Tools:** remotion  
**Use for:** content volume, reach, many users, asset libraries  
**Avoid for:** when each copy must be distinct and readable  
**Variations:** one portrait card fans into ten copies; single avatar then rows of identical avatars  
**Combines with:** U-COMP-AUDIENCE-FOREGROUND; U-COMP-NEAREST-EDGE-CONVERGE  
**Sources:** oin631za [0.1, 2.4], ff0qcelj [0.4, 1.8], mg7tdjxf [1.9, 3.5]

## U-COMP-SLOT-THEN-FILL: Empty slots first, content fills them after
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Here is the structure; now here is what goes in it.  
**Why it works:** Showing the empty layout first sets up anticipation and teaches the structure; the fill is then a reward. Simultaneous fills make a comparison feel fair.

**Sequence**
1. Empty frames tumble in, draw as outlines or pop as solid blocks
2. Short wait (labels may appear)
3. Fill: side wipe, mask reveal or card flip to the image
4. Variation: camera moves slot to slot, trace then fill each

**Timing:** duration_s: 0.5–1.1 per slot; pacing: Two-phase beat: structure, then reveal.  
**Easing:** Frames on C.land; outline draw linear or C.reveal; wipes on LIB out.quart; flips on LIB inOut.cubic.  
**Motion character:** Crisp, structured; fills are faster than the frame builds.

**Build** (`SlotFill`; props: slots: {x,y,w,h}[]; media: src[]; fill: wipe|mask|flip; simultaneous: boolean)
- Phase 1: frames enter with rotation settling to 0 (C.land) or SVG stroke-dashoffset draw.
- Phase 2: media clipped to slot with clip-path inset() wipe, or rotateY flip with backface swap at 90°.
- Simultaneous: same start frame for all fills; sequential: react(i).
- Camera tour: translate a world container between slot centres with C.heavy.

**Needs:** frame geometry and the media · **Tools:** remotion; svg  
**Use for:** comparisons, galleries, quizzes ('which one?'), portfolio layouts  
**Avoid for:** single-image messages  
**Variations:** twin frames fill at the same moment; black blocks flip into images around a question; glowing outline traces each slot before it fills  
**Combines with:** U-COMP-MIRRORED-FLANKS; U-COMP-SCATTER-AROUND-ANCHOR  
**Sources:** hyx447n0 [1.9, 4.2], 4p9yqqrm [0.4, 3.6], 2lb1hss5 [0.3, 3.6]

## U-COMP-NEAREST-EDGE-CONVERGE: Items enter from their nearest edge and pack into a cluster
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Everything comes together: a collection assembling around one centre.  
**Why it works:** Entering from the closest edge gives each item the shortest, most natural path, so the convergence feels inevitable rather than random, and the frame fills evenly.

**Sequence**
1. Compute each item's final slot
2. Each item starts beyond the frame edge closest to its slot
3. Items fly in staggered, tilted and blurred, straightening as they land
4. Optional: cluster condenses into a neat row of a featured few

**Timing:** duration_s: 0.4–0.5 per item, ~0.2 s stagger; pacing: A quick build beat; often the opening of a collage.  
**Easing:** C.land (fast ease-out); tilt and blur decay with the same progress.  
**Motion character:** Fast, centripetal, slightly chaotic but even.

**Build** (`EdgeConverge`; props: items: ReactNode[]; slots: {x,y,rot}[]; stagger: frames)
- For each slot, pick the nearest frame edge and start position just outside it on the same line.
- Position tween with C.land; rotation from ±20° to slot.rot; blur 8px→0.
- Stagger by react(i).
- Condense variant: a second FormationReflow step to a short row.

**Needs:** 4–20 items · **Tools:** remotion  
**Use for:** galleries, community, 'all your content in one place'  
**Avoid for:** orderly step-by-step lists  
**Variations:** 2x2 grid assembling from four edges; many circles pack then condense to a featured few  
**Combines with:** U-COMP-DEALT-CARD-PILE; U-COMP-FULLFRAME-SHRINKS-INTO-LAYOUT; U-COMP-FORMATION-REFLOW  
**Sources:** k7dj80x1 [0.5, 3.3], 660hi6sh [1.9, 3.4], sbofsulw [0.1, 2.9]

## U-COMP-DEPTH-FLY-TO-CLUSTER: Cards fly out of depth into a cluster
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Things arriving from a space beyond the screen: discovery, curation, picking from a cloud.  
**Why it works:** Motion along the z-axis uses scale and blur as depth cues, which feels more cinematic than edge entries. Blurred far or near cards then snapping into focus mimic a lens pulling focus.

**Sequence**
1. Cards start tiny and far back (or huge and blurred in front of the lens)
2. They rush toward their slots on a slightly rotated plane
3. Focus sharpens as each lands, overlapping neighbours
4. Cloud variant: in bursts, chosen cards fly forward from a blurred cloud into a cluster above a caption

**Timing:** duration_s: 0.6–1.0 per card or burst, ~0.3 s stagger; pacing: Opening build or recurring bursts.  
**Easing:** Scale/position on C.land; blur tied to the same progress; plane rotation fixed.  
**Motion character:** Fast and cinematic; strong deceleration on landing.

**Build** (`DepthCluster`; props: cards: ReactNode[]; from: far|near; plane: {rotX, rotZ}; focusZ: number)
- Model each card with z from start (far 2000 or near -400) to 0.
- Screen scale = f / (f + z); blur = clamp(|z| * 0.01, 0, 12) px.
- Wrap all in a container with rotateZ(-6deg) rotateX(10deg) perspective for the skewed plane.
- R3F option: planes in Studio with depth-of-field.

**Needs:** 5–15 media cards · **Tools:** remotion; r3f  
**Use for:** highlights reels, curated picks, reaction compilations  
**Avoid for:** flat graphic brands that avoid depth  
**Variations:** cards from deep space onto a skewed plane; reaction cards shrink in from in front of the lens around a hero; depth-of-field cloud gathering into a cluster  
**Combines with:** U-COMP-DEALT-CARD-PILE; U-COMP-NEAREST-EDGE-CONVERGE; U-COMP-SCATTER-AROUND-ANCHOR  
**Sources:** 2g1c1xmn [0.1, 7.5], bfb6z5y2 [0.3, 1.5], yqfya8lv [3.4, 5.6]

## U-COMP-SCATTER-AROUND-ANCHOR: Items scatter-pop around a central anchor
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Lots going on around one idea: a loose, energetic board of examples or data.  
**Why it works:** A strong centre (tagline, headline, figure) keeps the read stable while scattered items add volume and energy. Overlap and random angles look curated by hand.

**Sequence**
1. Anchor (typed tagline or figure) is established
2. Items pop in one at a time or in waves at scattered positions
3. Some overlap or overrun the anchor
4. Hold or slow drift

**Timing:** duration_s: 0.35–0.8, items ~0.1–0.4 s apart; pacing: Fast energy build after a calm anchor.  
**Easing:** Scale pops with spring damping ~0.6; waves on C.land.  
**Motion character:** Playful, a bit messy on purpose.

**Build** (`ScatterBoard`; props: anchor: ReactNode; items: ReactNode[]; seed: number; wave: number per wave)
- Positions: Poisson-like scatter via rand(seed), rejecting points inside an anchor safe ellipse until the final wave.
- Each item: scale 0→1 springTo damping 0.6, rotate rand ±12°.
- Some items placed partly off-frame for bleed.
- Idle: wiggle() small drift.

**Needs:** anchor + 6–15 items · **Tools:** remotion  
**Use for:** portfolio boards, data-rich claims, social collages  
**Avoid for:** minimal premium brands  
**Variations:** work thumbnails around a typed tagline; glass tiles flooding around a headline; data cards settling around a minimal figure  
**Combines with:** U-COMP-DEPTH-FLY-TO-CLUSTER; U-COMP-HUB-AND-SATELLITES; U-COMP-SLOT-THEN-FILL  
**Sources:** huawr20t [5.1, 7.6], y79fj9ok [2.2, 4.4], 55rfs4zw [0.3, 1.1]

## U-COMP-OCCLUDER-ON-KEYWORD: An occluder parks on the key word, then swaps it
*common · 3 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Wait for it: the reveal or replacement of the most important element.  
**Why it works:** Covering the key spot with another object creates a held tension (what is under it?) and lets the layout build around it. Removing or replacing the cover is a clean reveal with no extra transition.

**Sequence**
1. Opening clip collapses into a card (or a badge rises, or a presenter flings a card)
2. It parks exactly over the key word or face while supporting lines build
3. It drops away to reveal the word at full size, or stays and becomes the replacement (fills with text)

**Timing:** duration_s: 0.4–1.8; pacing: A reveal beat with a short hold before the payoff.  
**Easing:** Arrival on spring damping ~0.75 (small overshoot); exit on C.leave (accelerating drop); flung card on arc().  
**Motion character:** Deliberate placement; the exit is fast and gravity-like.

**Build** (`Occluder`; props: target: rect of the word; occluder: ReactNode; mode: reveal|replace; holdFrames: number)
- Measure the word's box; occluder tweens to cover it exactly (+8% padding).
- Hold holdFrames while siblings build.
- reveal: occluder y += H with C.leave; replace: occluder content cross-fades to the new word.
- Keep tethers (lines) attached to the occluder centre if present.

**Needs:** occluder media, key word · **Tools:** remotion  
**Use for:** hooks, reveals of a brand name or price, hub word replacements  
**Avoid for:** content where the hidden word must be read early  
**Variations:** shrinking clip covers the headline and drops away; badge rises to cover the hub word among tethered icons; presenter flings a card over their own face that fills with text  
**Combines with:** U-COMP-HUB-AND-SATELLITES; U-COMP-BACKDROP-RECEDE; U-COMP-FULLFRAME-SHRINKS-INTO-LAYOUT  
**Sources:** 50p8q6cm [0.0, 2.1], krzdkvev [2.3, 2.8], ttf7d2ug [0.1, 1.9]

## U-COMP-TACTILE-PAPER-ASSEMBLY: Physical paper pieces assemble on a surface
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Handmade, real, crafted: something put together by a person.  
**Why it works:** Paper textures, tape, clips and light stripes are cues of the physical world; assembling them in layers mimics a real desk and gives digital content warmth and authenticity.

**Sequence**
1. Surface with light stripes is set
2. Pieces slide in one by one (backing, label, tab, photo)
3. A clip or tape ties them
4. Whole stack rotates into a slight tilt as one object
5. Variation: tape strips slide across a subject at opposing angles

**Timing:** duration_s: 0.6–2.0; pacing: Calm build at the start of a scene, then hold.  
**Easing:** C.land with long settle; optional animated-on-twos for a stop-motion feel.  
**Motion character:** Gentle, weighted, slightly imperfect.

**Build** (`PaperStack`; props: pieces: {src, from, rot}[]; tie: clip|tape|none; stepped: boolean)
- Each piece slides from an edge with C.land; small rand rotation.
- Group rotation tween after the tie lands.
- Stepped: quantise frame to twos.
- Light stripes: fixed overlay gradient (see GOBO-LIGHT-PATTERN).

**Needs:** paper/tape/clip textures (original or CC0) · **Tools:** remotion  
**Use for:** personal brands, crafts, editorial stories, scrapbook intros  
**Avoid for:** high-tech or minimal UI brands  
**Variations:** paper stack clipped together; taped print sliding onto a lit tabletop; criss-cross tape strips over a subject  
**Combines with:** U-COMP-LINKED-BY-LINE; U-COMP-GOBO-LIGHT-PATTERN; U-COMP-CORNER-FRAMING-PROPS  
**Sources:** 8ku0v10m [1.0, 3.0], frk0rxmi [0.8, 3.0], oiyaw2m7 [3.8, 4.4]

## U-COMP-SINGLE-HUE-WORLD: One hue family for the whole world
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** A coherent mood and a series identity: every scene belongs to the same world.  
**Why it works:** Restricting every object to one hue ramp (plus black) unifies unrelated illustrations and makes light itself the subject. Value contrast does the hierarchy instead of colour.

**Sequence**
1. Pick one hue and build a 5-step ramp from near-black to near-white
2. Draw every element from the ramp only
3. Add inner glows and slow light pulses between scenes

**Timing:** duration_s: 1.5–4.5 per scene; pacing: Storyboard-like scene sequence; light pulses mark scene changes.  
**Easing:** C.drift for glow breathing; scene changes on C.whip.  
**Motion character:** Calm, atmospheric; motion is mostly light, not position.

**Build** (`HueWorld`; props: hue: 0–360; ramp: generated 5 steps; scenes: ReactNode[])
- Generate the ramp in OKLCH from the theme accent hue; expose as CSS vars.
- Silhouettes use only ramp vars; glows via filter drop-shadow in the top step.
- Light pulse: radial gradient opacity driven by wiggle() or a sine.
- Use Environment tint pools in the same hue.

**Needs:** silhouette or icon art that can be recoloured · **Tools:** remotion; svg  
**Use for:** narrative explainers, mood pieces, series openers  
**Avoid for:** data-heavy or comparison scenes that need categorical colour  
**Variations:** amber/orange world with inner glows; violet silhouette storyboard  
**Combines with:** U-COMP-AUDIENCE-FOREGROUND; U-COMP-LOWER-FRAME-RISE  
**Sources:** gjc39njy [0.0, 4.5], vbg4np35 [0.1, 6.8]

## U-COMP-TILT-BACK-TO-FLOOR: Finished content tips back into a floor
*occasional · 2 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** That was the foundation; now here is what stands on it.  
**Why it works:** Rotating a finished panel back on X turns it from a message into ground. It stays visible (no information lost) but stops competing, and it literally becomes the base for the next element.

**Sequence**
1. Panel or row finishes building flat
2. It rotates back on X (≈50–70°) into perspective and shifts down or up
3. A featured item or headline row appears in the freed space

**Timing:** duration_s: 0.9–1.0; pacing: Section hand-off inside one continuous shot.  
**Easing:** LIB inOut.quart for the tilt (heavy object, both ends at rest); new content on C.land.  
**Motion character:** Heavy and architectural; no bounce.

**Build** (`TiltToFloor`; props: panel: ReactNode; next: ReactNode; angle: deg; direction: down|up)
- Parent: perspective 1200px.
- Panel: rotateX = tween(frame, s, 28, 0, angle, LIB['inOut.quart']); translateY to the bottom third.
- Next content enters at s + 16 f with C.land.
- Add Environment shadow under the floor panel for grounding.

**Needs:** any panel content · **Tools:** remotion  
**Use for:** agenda → detail, features → hero feature, multi-step explainers  
**Avoid for:** content that must remain readable after the tilt  
**Variations:** row swings back and up to free the lower half; panel tips down to become a floor under a headline row  
**Combines with:** U-COMP-SHIFT-ASIDE-FOR-PARTNER; U-COMP-HEADER-DOCKS  
**Sources:** fvpv58cc [1.5, 2.4], qqavv16e [2.8, 4.0]

## U-COMP-CLEAR-A-LANE: Existing layout parts to open a slot for the key item
*occasional · 2 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Make way: this one is special.  
**Why it works:** Moving existing items apart before anything arrives creates an empty gap the eye fixates on. The pause builds expectation so the arriving item feels important.

**Sequence**
1. Row or wall is established
2. Items slide apart from the middle (or a column empties into a glow)
3. Short pause with the gap empty
4. Featured item drops or pops into the gap
5. Row closes around it; optional glint sweeps across

**Timing:** duration_s: 0.85–1.3 (measured: gap ~0.25 s, pause ~0.25 s, drop ~0.35 s); pacing: A single accent beat inside a list or wall.  
**Easing:** Gap open on LIB inOut.cubic; drop on C.land; pop with spring damping ~0.65; glint linear.  
**Motion character:** Mechanical, precise; the pause is the key timing choice.

**Build** (`ClearALane`; props: items: ReactNode[]; featured: ReactNode; gapIndex: number; pauseFrames: number)
- Items left of gapIndex shift -gap/2, right shift +gap/2 over 8 f.
- Hold pauseFrames (~8 at 30 fps).
- Featured: y from -H to 0 over 10 f on C.land (measured proportions).
- Optional glint: a skewed white gradient translating across in 7 f.

**Needs:** row or grid of items, featured item · **Tools:** remotion  
**Use for:** highlighting a featured product, the winning option, the new feature in a lineup  
**Avoid for:** lists where all items have equal weight  
**Variations:** content wall clears a column into a glow and a larger tile pops in; row closes back tight around the dropped item  
**Combines with:** U-COMP-FORMATION-REFLOW; U-COMP-ACCENT-AMONG-IDENTICALS; U-COMP-RECENTERING-ROW-BUILD  
**Sources:** 9p1ytxvm [1.07, 2.0], 6qe9dyuq [3.7, 5.4]

## U-COMP-FORMATION-REFLOW: Same items reflow through several formations
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** These are the same things seen in different ways: order, groupings, relationships.  
**Why it works:** Object permanence: because nothing leaves the screen, the viewer tracks identity across layouts and understands each new formation as a re-sorting of known items.

**Sequence**
1. Show items in formation A
2. One smooth group move into formation B (each item interpolates its own position)
3. Hold
4. Repeat; end in the most readable formation (grid or row)

**Timing:** duration_s: 0.5–0.9 per change; pacing: Several changes in sequence with short holds.  
**Easing:** LIB inOut.cubic per item with small react(i) offsets so the group moves as a flock, not a block.  
**Motion character:** Fluid, choreographed; items overlap paths briefly.

**Build** (`FormationReflow`; props: items: ReactNode[]; formations: {x,y,rot,scale}[][]; changeFrames: number; holdFrames: number)
- Each formation is an array of target transforms per item.
- For change k: p = progress(frame, s_k + react(i), changeFrames, LIB['inOut.cubic']); mix positions.
- Keep z-order stable or sort by y to avoid popping.
- End on a grid for readability.

**Needs:** item set and a list of formations (position arrays) · **Tools:** remotion  
**Use for:** ranking, sorting, categorising, showing a process re-ordering  
**Avoid for:** large item counts (>16) where paths become noise  
**Variations:** row → reorder → 2D formation; ring → stack → column → grid  
**Combines with:** U-COMP-CLEAR-A-LANE; U-COMP-ROTATING-CARD-WHEEL; U-COMP-NEAREST-EDGE-CONVERGE  
**Sources:** 9p1ytxvm [2.3, 4.6], cl7y4df4 [0.0, 4.7]

## U-COMP-POSITIONAL-MAGNIFY: Size follows distance to a focus point
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Focus flows from item to item: browse a set while always knowing which one is current.  
**Why it works:** Mapping scale to distance from a focus point (like a dock magnifier) gives a continuous, smooth hierarchy; the eye rides the largest item as the set moves.

**Sequence**
1. Items placed on a path
2. Path moves (row slides, wheel rotates)
3. Each item's scale = curve(distance to focus)
4. Large items overlap neighbours

**Timing:** duration_s: ~0.8 per step (row) or continuous rotation; pacing: Continuous or stepping per beat.  
**Easing:** Row steps on LIB inOut.cubic with motion blur; magnification curve is a smooth Gaussian of distance, not an ease.  
**Motion character:** Fluid; every frame has one clear focus.

**Build** (`MagnifyTrack`; props: items: ReactNode[]; path: row|circle; focus: x or angle; sigma: falloff; maxScale: number)
- Compute each item's position along the path at frame f.
- d = distance to focus; scale = minS + (maxS-minS)*exp(-(d/sigma)^2).
- zIndex by scale so large items overlap.
- Row: step offset every beat with LIB['inOut.cubic']; circle: linear rotation.

**Needs:** many uniform thumbnails · **Tools:** remotion  
**Use for:** galleries, product ranges, channel catalogues  
**Avoid for:** sets under 4 items  
**Variations:** dock-style magnification on one side of a wheel; sliding card row with distance-to-centre scaling  
**Combines with:** U-COMP-ROTATING-CARD-WHEEL; U-COMP-HEADER-DOCKS  
**Sources:** wzjby7mv [0.0, 10.0], 5nqif9o1 [2.4, 7.8]

## U-COMP-COLOUR-PANEL-DIVISION: Frame divided into coloured, labelled regions
*occasional · 2 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Categories or a verdict: these parts are different and each has a name.  
**Why it works:** Large flat colour regions are the clearest possible grouping; tearing or wiping them in, then resolving to order (straightening, separating), turns a division into a small story.

**Sequence**
1. Panels sweep in at an angle in quick succession (or a banner cracks along a jagged line)
2. Each region gets its colour and label
3. Whole composition slowly rotates level (or the halves drift apart with tethered labels)

**Timing:** duration_s: 0.5–1.7 per stage; pacing: Two-speed: fast wipes, slow resolve.  
**Easing:** Wipes on LIB out.quart; straighten on LIB inOut.sine over ~1.7 s; drift apart on LIB inOut.cubic.  
**Motion character:** Fast entry, slow resolve.

**Build** (`PanelDivision`; props: regions: {colour, label}[]; entry: skew-wipe|tear; resolve: level|separate)
- Skew-wipe: container rotate(-12deg); panels clip-path inset from left with react(i) offsets.
- Resolve: container rotate → 0 on LIB['inOut.sine'].
- Tear: two SVG polygons sharing a jagged edge; translate apart; recolour with Environment meaning tints.

**Needs:** theme colours (meaning colours for verdicts) · **Tools:** remotion; svg  
**Use for:** categories, pros/cons, good/bad verdicts  
**Avoid for:** content with more than 4 categories  
**Variations:** slanted thirds straighten; torn banner splits into red/green verdicts  
**Combines with:** U-COMP-MIRRORED-FLANKS; U-COMP-FIXED-ANCHOR-SWAP  
**Sources:** ebltao2r [2.2, 7.7], c8a4gyaj [0.3, 3.7]

## U-COMP-STEPPED-TIME-COLLAGE: Layout animated at a deliberately low frame rate
*occasional · 2 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Handmade, print-like character: designed, not generated.  
**Why it works:** Posterised time (updating every 2–4 frames) evokes stop-motion and print craft; snapping elements into a Swiss grid or jittering a static wall makes graphic layouts feel alive without smooth digital motion.

**Sequence**
1. Grid and rules slide and snap into place at ~8–12 fps
2. Blocks and accents follow
3. Headline settles in the open space
4. Wall variant: each card jitters 1–2 px on a stepped rhythm

**Timing:** duration_s: ~1.6 build; pacing: Opening build then a living hold.  
**Easing:** Any ease (C.land envelope) sampled on a stepped clock; jitter via noise1 sampled every 2–3 frames.  
**Motion character:** Choppy on purpose; crisp snaps.

**Build** (`SteppedLayout`; props: step: frames per update (2–4); children: layout elements)
- Use fq = floor(frame/step)*step for all tweens in the subtree.
- Elements: tween(fq, s_i, d_i, ...) with C.land.
- Jitter wall: offset = round(noise1(fq*0.3, seed)*2) px.

**Needs:** none beyond layout primitives · **Tools:** remotion; svg  
**Use for:** editorial, design-led brands, retro print looks  
**Avoid for:** luxury or calm product pieces  
**Variations:** Swiss layout build; jittering wall of comment cards  
**Combines with:** U-COMP-FIXED-ANCHOR-SWAP; U-COMP-TACTILE-PAPER-ASSEMBLY  
**Sources:** rcfjoiqd [0.0, 1.6], o9b9o7c1 [0.0, 2.8]

## U-COMP-EDITORIAL-NEWS-CARD: Editorial news card lock-up
*occasional · 1 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** This is news: credible, sourced, reported.  
**Why it works:** The news grammar (date tag, two-line bold headline, body, source rule, portrait) is instantly recognised and lends authority; marker highlights then direct attention to the key phrase.

**Sequence**
1. Date tag pops
2. Headline and body type in
3. Person rises bottom-right
4. Rule draws out to the source
5. Marker highlights land on key phrases

**Timing:** duration_s: ~8 total build; pacing: Slow, reading-paced build; holds for reading.  
**Easing:** Type on with TypeOn; rise on C.land; rule draw linear; highlights on C.reveal.  
**Motion character:** Measured and orderly.

**Build** (`NewsCard`; props: tag: string; headline: string; body: string; source: string; person: src; highlights: string[])
- Grid: 12 columns; text cols 1–7, person cols 8–12.
- TextFx TypeOn for headline; react(i) for lines.
- Highlight: rect behind phrase width tween on C.reveal.

**Needs:** headline copy, source name (original), portrait cut-out · **Tools:** remotion  
**Use for:** news recaps, commentary, finance and tech updates  
**Avoid for:** fast-paced hooks  
**Variations:** no portrait; quote instead; dark theme with accent tag  
**Combines with:** U-COMP-MONO-CUTOUT-ONE-ACCENT; U-COMP-LOWER-FRAME-RISE  
**Sources:** k4s8zviu [0.5, 8.6]

## U-COMP-GOBO-LIGHT-PATTERN: Fixed window-shadow pattern over a moving product
*occasional · 1 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Natural light, a real place, a calm moment.  
**Why it works:** A fixed light pattern (window frame shadows) that does not move with the product proves the product is in a physical space and adds depth and mood at almost no cost.

**Sequence**
1. Set shadow overlay fixed to the frame
2. Product moves underneath
3. Optional slow shadow drift for time passing

**Timing:** duration_s: static (whole scene); pacing: Lighting layer under an entire scene.  
**Easing:** If drifting, linear; otherwise none.  
**Motion character:** Still light, moving object.

**Build** (`GoboOverlay`; props: pattern: window|blinds|leaves; angle: deg; softness: px; opacity: 0..1)
- SVG of window mullions, blurred by softness, rotated by angle.
- mix-blend-mode multiply over the product layer.
- Keep it frame-fixed (not inside the moving group).

**Needs:** shadow mask (procedural) · **Tools:** remotion; svg  
**Use for:** product flat lays, lifestyle and beauty, cosy brands  
**Avoid for:** dark neon tech looks  
**Variations:** blinds stripes; slow drift for time-lapse feel  
**Combines with:** U-COMP-TACTILE-PAPER-ASSEMBLY; U-COMP-HAND-PRESENTS-OBJECT  
**Sources:** bxm98q37 [0.0, 9.0]

## U-COMP-SELECTION-BOX-FRAME: Design-tool selection box snaps around the subject
*occasional · 1 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** This is designed, edited, selected: a creator's or designer's view.  
**Why it works:** The dashed bounding box with handles is a recognised tool affordance; snapping it around the subject says 'this is the object of focus' in the language of design software.

**Sequence**
1. Subject scales up
2. Selection box snaps around it, resizing with it
3. Box disappears on the next pan

**Timing:** duration_s: ~0.8; pacing: Accent on one entrance.  
**Easing:** Subject on C.land; box follows with drag() lag of 1–2 frames.  
**Motion character:** Precise and snappy.

**Build** (`SelectionBox`; props: target: rect over time; handles: boolean; dash: px)
- Box rect = target rect + padding, lagging via drag().
- Handles: small squares at corners and midpoints.
- Fade out over 3 f on the next move.

**Needs:** subject bounds · **Tools:** remotion; svg  
**Use for:** designer and creator content, tool tutorials  
**Avoid for:** non-design audiences who won't read the reference  
**Variations:** multiple selected items; box with a size readout  
**Combines with:** U-COMP-FRAME-BREAKOUT  
**Sources:** 4inf7wr8 [0.6, 1.8]

## U-COMP-STEP-COLUMN-SCROLL: Stacked step column scrolled from start to end label
*occasional · 1 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** A journey from A to B, every step included.  
**Why it works:** Aligning steps into one column and scrolling it past the frame makes the viewer travel through the process; pinned start and end labels frame it as a complete arc.

**Sequence**
1. Panels slide in on a diagonal stair-step
2. They align into one column
3. Column scrolls up past the frame
4. Labels pinned to first and last panels

**Timing:** duration_s: ~1.7; pacing: One quick journey beat.  
**Easing:** Stair-step entries on C.land; scroll on LIB inOut.cubic with motion blur.  
**Motion character:** Fast and continuous.

**Build** (`StepColumn`; props: panels: ReactNode[]; startLabel: string; endLabel: string)
- Panels enter from x offset i*40 to 0 with react(i).
- Column y tween from 0 to -(totalHeight - H) with LIB['inOut.cubic'].
- Add vertical blur proportional to speed.

**Needs:** N clips · **Tools:** remotion  
**Use for:** transformations, progress, timelines  
**Avoid for:** landscape layouts  
**Variations:** horizontal version for landscape  
**Combines with:** U-COMP-RECENTERING-ROW-BUILD; U-COMP-HEADER-DOCKS  
**Sources:** u75273i4 [0.1, 1.8]

## U-COMP-NESTED-FRAME-PARALLAX: Nested outline frames drift at different rates
*occasional · 1 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Depth and focus around the content, like looking through layers.  
**Why it works:** Several thin outlines around the content moving at slightly different scales create parallax depth without any 3D assets and keep a still frame breathing.

**Sequence**
1. Content placed
2. Outlines nest around it
3. Each outline swells/drifts at its own rate in perspective

**Timing:** duration_s: ~0.7 swells, continuous; pacing: Background life under a held frame.  
**Easing:** C.drift sine-like swells with per-layer phase offsets.  
**Motion character:** Soft breathing.

**Build** (`NestedFrames`; props: count: number; gap: px; amp: scale amplitude)
- For layer k: scale = 1 + k*gap + amp*sin(frame*0.05 + k)
- 1px stroke in theme line colour.

**Needs:** none · **Tools:** remotion; svg  
**Use for:** title holds, quote cards  
**Avoid for:** already busy frames  
**Variations:** rounded frames; colour per layer  
**Combines with:** U-COMP-CORNER-FRAMING-PROPS; U-COMP-TYPE-BEHIND-SUBJECT  
**Sources:** x3q4wt9q [0.0, 2.77]

## U-COMP-FRONT-LOADED-OVERLAY: Build every overlay fast, then get out of the way
*occasional · 1 clips · max craft 2 · complexity 1 · basis measured*

**Communicates:** The speaker is the content; graphics support, then step back.  
**Why it works:** Building all overlay graphics in the first ~1.5 s and freezing them means no motion competes with the presenter's speech afterwards; attention returns to the face.

**Sequence**
1. All overlay elements build within ~1.5 s (measured hold start)
2. Everything freezes
3. Presenter talks over the static layout

**Timing:** duration_s: ~1.5 build (measured), then hold; pacing: Front-loaded per section.  
**Easing:** Fast C.land entries with tight react(i) stagger.  
**Motion character:** Burst then stillness.

**Build** (`OverlayBurst`; props: children: ReactNode[]; buildFrames: number (~45))
- Distribute child start frames across buildFrames with react(i).
- No idle animation after buildFrames.
- Keep face safe area from theme ASPECTS.

**Needs:** footage with a speaker · **Tools:** remotion  
**Use for:** talking-head creator content  
**Avoid for:** pure motion pieces with no speaker  
**Variations:** overlays update only on section changes  
**Combines with:** U-COMP-BACKDROP-RECEDE; U-COMP-FIXED-ANCHOR-SWAP  
**Sources:** h4vx45br [0.1, 1.6]
