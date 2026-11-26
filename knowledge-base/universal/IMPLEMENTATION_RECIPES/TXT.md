# TXT recipes (45)

## U-TXT-HAND-DRAWN-ANNOTATION: Hand-drawn loops, lassos and leader lines annotate the type
*signature · 9 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Look here, and here is why; a human is pointing it out.  
**Why it works:** A hand-drawn gesture adds personality and directs attention like a presenter's pen; leader lines create explicit cause and evidence links.

**Sequence**
1. key text lands
2. stroke draws around it in one gesture, overshooting its start with a tail
3. optionally continues as a leader to a target or note
4. arrowhead or note pops at the end; optional line boil while holding

**Timing:** duration_s: circle 0.3-1.2; tail 0.6-0.9; total up to 2.8; pacing: Lands just after the phrase is read.  
**Easing:** inOut.sine or C.land along the path; fast circles use out.quart.  
**Motion character:** Loose, human, slightly imperfect; boil every 2-4 frames on hold.

**Build** (`Annotate`; props: path: SVG d; at: frame; dur: frames; boil: boolean; target: {x,y}|null)
- length = path.getTotalLength(); dashoffset = length*(1 - progress(frame, at, dur, C.land))
- generate the loop with an ellipse plus noise1 radius wobble and an overshoot of ~20 deg past the start
- boil: every 3 frames re-seed the wobble (seed = floor(frame/3))
- leaders: draw dashed curves after the loop; pop arrowhead/note with springTo at the end

**Needs:** Hand-drawn SVG paths (author or generate with noise). · **Tools:** remotion; svg  
**Use for:** Explainers, documentaries, evidence and comparison, tutorials.  
**Avoid for:** Luxury minimal pieces; text-heavy frames with no clear target.  
**Variations:** lasso with a tail to a small note; connectors from drifting dots to the first and last letters; chalk line from a character to a typed label; double loop  
**Combines with:** U-TXT-MARKER-SWIPE; U-TXT-STRIKE-AND-CORRECT; U-TXT-ACCENT-UNDERLINE-DRAW  
**Sources:** rhd46uao [0.9, 3.7], 0v35faxz [0.6, 6.0], 67t1u700 [0.97, 1.3]

## U-TXT-DIM-TO-INK-WORD-BUILD: Words arrive dim and darken to full ink in reading order
*signature · 6 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** This is being said right now; the line is spoken, not printed.  
**Why it works:** Layout is fixed from the start so the eye never hunts; only value (brightness) changes, which the eye tracks faster than position. The lag between appear and confirm reads like speech timing.

**Sequence**
1. set the full line in place at ~25-35% contrast (or invisible, then ghost)
2. on each word's voice timestamp, lift it to full contrast (optionally with 2-4 px rise and slight scale 0.96 to 1)
3. the previous word stays at full ink; the next word may pre-ghost one beat early
4. key word gets an accent colour or a short underline after it confirms

**Timing:** duration_s: 0.15-0.3 per word; confirm step 2-4 frames; pacing: Paced by voiceover; whole line 1-2.5 s, then hold.  
**Easing:** C.reveal or out.quart over 4-8 frames for the brightness step; no overshoot. Scale-in variant: spring damping 0.9.  
**Motion character:** Low energy, no travel; all emphasis is tonal. Tiny upward settle at most.

**Build** (`InkWordBuild`; props: words: string[]; onsets: frame[] per word (from timeline.at); dim: 0-1 opacity/contrast of inactive words; keyIndex: number|null)
- split the line into word spans in one flex row so layout is fixed
- per word: p = progress(frame, onsets[i], 6, C.reveal); colour = mix(dimColour, inkColour, p)
- optional: translateY = mix(4, 0, p), scale = mix(0.96, 1, p)
- key word: after p reaches 1, draw an underline with scaleX = progress(frame, onsets[k]+3, 8, C.land)

**Needs:** Word timestamps (words.json) or a fixed per-word stagger. · **Tools:** remotion  
**Use for:** Voiceover explainers, captions that double as headlines, quotes, calm hooks.  
**Avoid for:** High-energy promos, very short single-word beats, text over busy footage where the dim tone vanishes.  
**Variations:** ghost the next word one beat early; blur 4px to 0 instead of grey; letter-level warming; accent colour only on the last word  
**Combines with:** U-TXT-HIERARCHY-STACK; U-TXT-ACCENT-UNDERLINE-DRAW; U-TXT-HIGHLIGHT-INVERTS-TEXT; U-TXT-SETTLE-INTO-ALIGNMENT  
**Sources:** hgi539aq [1.37, 1.5], aky9f9zm [0.4, 4.4], zksvp17e [0.1, 1.2]

## U-TXT-ESCALATING-BUILD: Each new line or word lands bigger, ending on a dominant finale
*signature · 6 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Building to the point; the last thing is the most important.  
**Why it works:** Increasing size or weight creates a visual crescendo, so the payoff word lands with the most emphasis without needing extra effects.

**Sequence**
1. first item appears small or light
2. each following item appears larger/heavier, stacked or scattered
3. final item lands level, largest, in accent colour
4. hold

**Timing:** duration_s: 0.2-0.7 between items; total 0.8-3.0; pacing: Beat-synced; finale on the downbeat.  
**Easing:** spring damping 0.6-0.7 (visible overshoot) for pops; C.land for slides.  
**Motion character:** Escalating energy; last pop is the heaviest.

**Build** (`EscalatingBuild`; props: items: string[]; at: frame[]; layout: 'stack'|'pile'; sizes: px[] ascending)
- item i scale = springTo(frame, at[i], 0, 1, {damping: 0.65}); fontSize = sizes[i]
- pile: rotation_i = (rand(i)-0.5)*20 deg except the last (0)
- finale gets the accent colour and the largest size
- optional barrel-distortion frame: wrap in an SVG feDisplacementMap screen

**Needs:** None. · **Tools:** remotion  
**Use for:** Hooks, lists of benefits, slogans, social promos.  
**Avoid for:** Equal-weight items that should not be ranked.  
**Variations:** weight ladder instead of size; labels streak in from alternating sides around a subject; phrases fly to scattered spots, finale centre; lines spring in tilted and level out  
**Combines with:** U-TXT-OVERSCALE-SLAM; U-TXT-HIERARCHY-STACK; U-TXT-LETTER-DISPERSE-EXIT  
**Sources:** glbmr217 [0.1, 2.2], wqrmbp5d [0.1, 3.0], 5xyxc3u5 [0.1, 0.8]

## U-TXT-HIERARCHY-STACK: Typographic lockup: small connectives, huge key words, built in speech rhythm
*signature · 6 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Read the important words; the line has a voice and emphasis.  
**Why it works:** Scale contrast mirrors spoken stress; the viewer can skim the big words and still get the meaning.

**Sequence**
1. split the sentence into stressed and unstressed chunks
2. lay out the lockup with fixed positions
3. switch on each chunk on its spoken onset (hard-on or 4-frame blur-in)
4. hold the complete lockup

**Timing:** duration_s: 0.15-0.7 between chunks; total 1-2.5; pacing: Speech-led.  
**Easing:** Hard on (no easing) for rhythm, or C.reveal blur-in over 4-6 frames.  
**Motion character:** Staccato, typographic, almost no travel.

**Build** (`Lockup`; props: chunks: {text, size, weight, italic, colour, x, y, onset}[])
- position each chunk absolutely from a per-aspect layout table
- visible when frame >= onset; optional blur(mix(6,0,progress(frame, onset, 5, C.reveal)))
- optional brightness step: dim to full as in the ink build
- giant faint glyph (?, number, mark) at 8% opacity behind the block

**Needs:** Word timings; a hand-designed lockup per phrase. · **Tools:** remotion  
**Use for:** Quotes, voiceover hooks, manifesto lines, motivational content.  
**Avoid for:** Neutral information where no word deserves stress.  
**Variations:** diagonal tilted baseline with two alternating tones; texture-filled condensed hero word with stacked kickers; key word letter-staggers in  
**Combines with:** U-TXT-DIM-TO-INK-WORD-BUILD; U-TXT-OUTLINE-SOLID-CONTRAST; U-TXT-SETUP-PAYOFF-SCALE  
**Sources:** oom9qrzi [0.1, 2.34], 2i5f06a6 [2.4, 2.9], jivcmhgz [0.1, 0.9]

## U-TXT-ACTIVE-ITEM-LIST: A list steps through one active item while the rest recede
*signature · 6 clips · max craft 4 · complexity 2 · basis estimated*

**Communicates:** One thing at a time, out of many; the range and the current focus.  
**Why it works:** Showing neighbours keeps context (there are many) while a strong focus state says which one now; the stepping cadence reads like a selector.

**Sequence**
1. list or drum enters
2. active index steps on cues; drum scrolls so the active item lands in the reading slot
3. active item swells (scale 1.05-1.15, full contrast); neighbours fall back
4. end on the final item, optionally in accent colour

**Timing:** duration_s: 0.4-0.7 per step; pacing: Steady ticks or accelerating to a final word.  
**Easing:** C.whip or inOut.cubic for each tick; swell on C.land; delayed swell start ~0.1 s after landing.  
**Motion character:** Mechanical, detented, like a dial.

**Build** (`ActiveList`; props: items: string[]; steps: frame[]; prefix: string|null; mode: 'drum'|'stack')
- f = fractional active index: k + progress(frame, steps[k], 10, C.whip)
- drum: y_i = (i - f) * rowH; scale_i = mix(1, 0.7, min(1, |i-f|)); opacity and blur by distance
- stack: items fixed; active colour/scale by |i-f| < 0.5; previous items take the dim tone
- accelerating variant: shrink step spacing with ramp('ramp.speedUp')

**Needs:** Item list; step cues. · **Tools:** remotion  
**Use for:** Feature lists, use cases ('for X, Y, Z'), menus, rankings.  
**Avoid for:** Two-item comparisons; long item text.  
**Variations:** horizontal wheel; dim items get a strike-through; captions cycle through one slot and tuck behind an image; karaoke underline instead of scale  
**Combines with:** U-TXT-STEM-SLOT-SWAP; U-TXT-PLACEHOLDER-RESOLVE; U-TXT-SETTLE-INTO-ALIGNMENT  
**Sources:** olj6ytsc [7.5, 11.6], y8a6z4k5 [0.5, 3.0], x3q4wt9q [0.7, 2.77]

## U-TXT-CONTAINER-FORMS-AROUND-WORD: A ring, frame or badge forms around the word
*signature · 6 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This word is a node, a badge, a status; it is now a thing.  
**Why it works:** Enclosure groups the word into one unit; drawing it on gives a beat of motion that confirms the word's importance.

**Sequence**
1. word arrives (whip, pop or type)
2. container draws or pops around it (or tightens from oversized)
3. optional word swap inside
4. exit: badge scales to a point or flips away

**Timing:** duration_s: draw 0.4-0.7; badge swaps ~0.3-0.4; collapse ~0.5-0.8; pacing: Short title beats or node builds.  
**Easing:** Draw: C.land. Pops: spring damping 0.6. Collapse: C.leave.  
**Motion character:** Neat, graphic, slight overshoot on pops.

**Build** (`Enclose`; props: text: string; shape: 'ring'|'rect'|'disc'; at: frame; pad: px)
- ring/rect: SVG stroke with dashoffset draw over 12-20 frames on C.land
- tighten: rect size = mix(1.4, 1, p) * textBox + pad
- disc ring: outer disc springTo scale; inner disc in bg colour scales 0>0.8 from centre 4 frames later
- swap: inner word crossfade; exit scale to 0 on C.leave

**Needs:** None. · **Tools:** remotion; svg  
**Use for:** Labels, status badges, node graphs, 'new' tags, numbers.  
**Avoid for:** Long phrases.  
**Variations:** disc replaced by the next disc growing from its centre; outline box draws while the background blurs; speech-bubble shape; nodes connected by a cable  
**Combines with:** U-TXT-FRAME-PARTS-REVEAL; U-TXT-HAND-DRAWN-ANNOTATION; U-TXT-STEM-SLOT-SWAP  
**Sources:** lryqfc49 [0.0, 1.4], 8aa18rx7 [0.1, 2.0], djxn43qg [0.0, 2.8]

## U-TXT-MARKER-SWIPE: Highlighter swipe behind a word or line
*signature · 6 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Highlighted: the part you would underline in a book.  
**Why it works:** It borrows a familiar study gesture, so emphasis reads instantly and keeps the original text intact.

**Sequence**
1. text is visible (or fading in)
2. band wipes left to right behind it
3. optional jitter or grain while holding

**Timing:** duration_s: 0.5-1.0; pacing: Right after the phrase is read.  
**Easing:** C.reveal or out.cubic for the wipe.  
**Motion character:** Quick, tactile.

**Build** (`MarkerSwipe`; props: targetBox: {x,y,w,h}; at: frame; height: 'full'|'half'; angleDeg: number)
- band div behind the text with scaleX(progress(frame, at, 14, C.reveal)), transform-origin left
- rough edges: SVG mask with turbulence or a brush PNG
- half height: band covers the lower 45-55% of the cap height
- stepped jitter: page translate rand(floor(frame/4)) * 2px

**Needs:** Optional rough-edge brush texture. · **Tools:** remotion; svg  
**Use for:** Editorial, documentary, education, social explainers.  
**Avoid for:** Dark luxury aesthetics.  
**Variations:** bar grows from the centre; bar skewed; label-maker or torn paper strip; highlight then zoom onto the phrase  
**Combines with:** U-TXT-HIGHLIGHT-INVERTS-TEXT; U-TXT-HAND-DRAWN-ANNOTATION; U-TXT-MARK-GROWS-WITH-TYPING  
**Sources:** 43bvd32w [0.1, 1.0], aezdroie [0.6, 5.0], gj27sj1h [5.7, 7.3]

## U-TXT-PROBE-PASS: A moving probe (lens, light, window) changes only the letters it passes
*signature · 6 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** Inspect, discover, read closely; the product is the thing that reveals.  
**Why it works:** The viewer follows the probe and reads at its pace; the localised change makes the probe feel like a real optical or light source.

**Sequence**
1. text in a base state (pixelated, plain, dim)
2. probe enters and travels
3. letters within the probe's radius change (sharp, larger, bright, coloured)
4. probe exits; optionally the whole line resolves

**Timing:** duration_s: 0.6-1.2 per pass or ~0.6 per word; orbit ~3; pacing: Reads at narration pace.  
**Easing:** Probe travel inOut.sine; per-letter falloff smoothstep on distance.  
**Motion character:** Smooth, investigative.

**Build** (`ProbePass`; props: text: string; path: (frame)=>{x,y}; radius: px; effect: 'magnify'|'sharpen'|'brighten'|'tint')
- base layer: text in base state
- affected layer: same text with the effect, clipped by circle(radius at probe position)
- magnify: affected layer scaled 2x about the probe centre before clipping
- brighten/tint: per letter k = smoothstep(radius, 0, dist(letter, probe)); colour = mix(base, lit, k)

**Needs:** Two text renders (base and affected) or per-letter spans. · **Tools:** remotion; svg  
**Use for:** Search, inspection, AI analysis, privacy, 'hidden detail' reveals.  
**Avoid for:** Long text; fast cuts.  
**Variations:** lens stops on one keyword and holds; two circular windows slide together to show the full phrase; colour band sweeps through letters; multiple coloured lights  
**Combines with:** U-TXT-PLACEHOLDER-RESOLVE; U-TXT-OBJECT-WRITES-TEXT; U-TXT-LIGHT-IGNITION  
**Sources:** 8g6dkobl [0.2, 4.9], w7y3q6hh [0.6, 4.27], no0h6ssm [0.4, 6.6]

## U-TXT-PHYSICAL-PROP-AGENCY: A physical prop delivers, tears or unfurls to present the text
*signature · 6 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** The message is part of the world, not an overlay.  
**Why it works:** Giving the text a physical cause (pulled, carried, uncovered) makes its arrival believable and memorable.

**Sequence**
1. prop enters or is established
2. prop acts: tugs, carries, flings, tears or unrolls
3. text is left in position (or flung and caught)
4. prop exits; text may later shatter or settle

**Timing:** duration_s: 0.5-2.0; pacing: Tugs ~0.5 each; tear fall ~0.5 ease-in; unfurl ~1.1.  
**Easing:** Tugs: anticipate() wind then C.land; falls: in.cubic; flings: arc() ballistic.  
**Motion character:** Weighty, physical, with follow-through.

**Build** (`PropDelivers`; props: text: string; prop: 'tether'|'carrier'|'fling'|'tear'|'unfurl'; start: frame)
- tether: word x = sum of tug steps, each anticipate(frame, t_k, x_k, x_k+1, {amount: 0.1})
- tear: two clipped copies of the photo split along a jagged path; lower half y += g*t^2, rotate slightly
- fling: arc() from container to apex and back with rotation
- unfurl: banner scaleX from 0 with a roll cylinder at its edge; text pops on with spring 0.6

**Needs:** Prop artwork; tear edge texture. · **Tools:** remotion; svg  
**Use for:** Playful explainers, collage and scrapbook styles, social promos.  
**Avoid for:** Minimal UI pieces.  
**Variations:** carrier rolls away and the lines shatter; container flings words up and catches them; banner unrolls over an icon; burn instead of tear  
**Combines with:** U-TXT-OBJECT-WRITES-TEXT; U-TXT-ORBIT-LABELS; U-TXT-LETTER-DISPERSE-EXIT  
**Sources:** d5fwq84h [2.8, 3.5], xvve7qqh [0.3, 2.4], 4vcz2z5a [0.4, 5.4]

## U-TXT-FRAME-PARTS-REVEAL: Text emerges as a frame, brackets or a covering element parts
*signature · 5 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Opening up, unveiling; something hidden is being shown.  
**Why it works:** The parting edges act as a moving mask that motivates the reveal, and the symmetric opening anchors the eye at the centre.

**Sequence**
1. the edges start together at the centre (or the cover sits over the text)
2. they slide outward symmetrically; the text is masked to the space between them
3. edges stop at the word's width plus padding; optional snap shut on exit
4. for swaps, edges re-fit to each new word's width

**Timing:** duration_s: 0.5-1.0; bracket re-fit ~0.3; pacing: One reveal per title or one per swapped word.  
**Easing:** out.expo or C.reveal for the opening; C.whip for re-fit between words.  
**Motion character:** Clean, symmetric, slight overshoot allowed on bracket stops.

**Build** (`PartingReveal`; props: text: string; edge: 'brackets'|'box'|'halves'|'cover'; pad: px; start: frame)
- measure text width w once (measureText or a ref)
- half = mix(0, w/2 + pad, progress(frame, start, 15, C.reveal))
- place left edge at -half and right edge at +half; clip the text to [-half, +half]
- halves variant: split text at the centre and translate each half by +/- (1-p)*w/4 while fading outer letters

**Needs:** Measured word width (use a hidden measuring span or fixed-width font). · **Tools:** remotion; svg  
**Use for:** Status words, developer and tech products, taglines that sit under a logo.  
**Avoid for:** Long multi-line copy.  
**Variations:** box opens vertically; brackets snap shut on exit; logo group slides aside to uncover a tagline; punctuation debris floats out from the brackets  
**Combines with:** U-TXT-CONTAINER-FORMS-AROUND-WORD; U-TXT-STEM-SLOT-SWAP; U-TXT-LIGHT-IGNITION  
**Sources:** 6g0hfzu3 [5.7, 6.4], 7e5d18h5 [0.0, 1.0], jsgdqgma [0.1, 3.2]

## U-TXT-HUMAN-TYPEWRITER: Typewriter with a cursor and human rhythm
*signature · 5 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** Someone is writing this now; personal, live, or a terminal at work.  
**Why it works:** Uneven inter-key timing and a blinking cursor are strong signals of a human or a live system; perfectly even typing reads as a robot.

**Sequence**
1. cursor blinks alone for 2-3 cycles
2. characters appear hard-on, one at a time, with jittered gaps
3. optional typo, backspace and retype
4. cursor keeps blinking through the hold, then disappears

**Timing:** duration_s: ~9-15 chars/s; pre-roll 0.6-1.0; blink period ~0.5-1.0 (on/off); pacing: Whole line usually 1-2.5 s.  
**Easing:** None per character (hard on). Use rand(seed+i) to jitter each keystroke interval by +/-40%.  
**Motion character:** Staccato, mechanical but irregular.

**Build** (`HumanType`; props: text: string; start: frame; cps: number; jitter: 0-1; cursor: 'bar'|'block')
- precompute keystroke frames: t_i = t_{i-1} + (fps/cps) * (1 + jitter*(rand(seed+i)*2-1))
- visible = count of t_i <= frame; render text.slice(0, visible)
- cursor opacity = Math.floor(frame / blinkFrames) % 2 while idle, solid while typing
- optional 1px vertical jolt per keystroke for typewriter feel

**Needs:** Optional paper or terminal background. · **Tools:** remotion  
**Use for:** Prompts, terminals, letters, notes, AI/product demos, documentary dates.  
**Avoid for:** Long paragraphs (too slow); fast energetic edits.  
**Variations:** typo and backspace; labels typed along a tilted path; ink-bleed on each character; green phosphor terminal with prompt glyph  
**Combines with:** U-TXT-ANCHOR-MARK-THEN-TYPE; U-TXT-TYPING-EDGE-TRAIL; U-TXT-SLOT-REWRITE  
**Sources:** jmsnna61 [3.0, 4.4], y65oince [0.1, 4.3], 1yegxukr [0.1, 1.8]

## U-TXT-SCRAMBLE-DECODE: Characters scramble then lock into the real text
*signature · 5 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Decryption, computation, secrets revealed; techy and live.  
**Why it works:** Constant character change holds attention, and the progressive lock gives a sense of progress the viewer can watch finish.

**Sequence**
1. characters start as random glyphs
2. each position cycles every 1-2 frames
3. positions lock left to right (or randomly), each at its own time
4. optional seal: icon or glare on completion

**Timing:** duration_s: decode 0.8-1.3 per line; lock ~0.6; pacing: Can run long (1-4 s) for label clouds; compress for social.  
**Easing:** Lock time per character on C.land across the line; glyph changes stepped. Engine TextFx.Scramble covers the basic case.  
**Motion character:** Busy, digital, settles to stillness.

**Build** (`Decode`; props: text: string; start: frame; dur: frames; charset: string; seed: number)
- use TextFx.Scramble where it fits
- lock_i = start + dur * C.land(i / n) (or a seeded random order)
- char_i = frame >= lock_i ? text[i] : charset[floor(rand(seed + i*97 + floor(frame/2)) * charset.length)]
- ambient variant: never lock; regenerate every 2-4 frames at low opacity

**Needs:** Glyph set for the scramble. · **Tools:** remotion  
**Use for:** Security, AI, data, hacking themes, reveals of names or codes.  
**Avoid for:** Warm or human brands; long sentences.  
**Variations:** text on a rotating arc that decodes as the ring turns; a lock icon closes to seal the line; decode only the hovered label  
**Combines with:** U-TXT-LIGHT-IGNITION; U-TXT-PLACEHOLDER-RESOLVE; U-TXT-RANDOM-ORDER-LETTERS  
**Sources:** dht67uur [0.0, 4.0], gsp5nc0r [0.1, 6.0], abkgzgnl [1.5, 4.0]

## U-TXT-MARK-GROWS-WITH-TYPING: A highlight or underline grows in step with the typing
*signature · 5 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** This is being written and marked as important at the same time.  
**Why it works:** Linking the mark's length to the text means the emphasis never runs ahead of the reading, and the pairing makes typing feel more physical.

**Sequence**
1. typing starts
2. the mark's right edge follows the last character (or leads it by a few characters)
3. line finishes, mark finishes
4. next line starts its own mark

**Timing:** duration_s: ~0.6-1.8 per line; 20-35 chars/s; pacing: Linear with the typing.  
**Easing:** Mark width follows typed width; smooth it with a 2-frame lag (drag()).  
**Motion character:** Continuous, coupled, mechanical.

**Build** (`TypedMark`; props: text: string; start: frame; cps: number; lead: chars; markStyle: 'box'|'brush'|'wavy'|'select')
- n = visible chars; typedW = width(text.slice(0, n + lead))
- markW = drag-smoothed typedW; render mark behind the text with width markW
- brush: rough-edged SVG with clip width markW; wavy: sin path clipped to markW
- select: rect stroke with 4 handle squares at its corners

**Needs:** Character advance widths (monospace or measured). · **Tools:** remotion  
**Use for:** Titles typed on, key-term emphasis, editor/tool demos, captions.  
**Avoid for:** Centred lines (the edge drifts as the line re-centres).  
**Variations:** bar wipes after the text; film jitter and dust over a red brush; cursor drags a handle to resize  
**Combines with:** U-TXT-HUMAN-TYPEWRITER; U-TXT-MARKER-SWIPE; U-TXT-TYPING-EDGE-TRAIL  
**Sources:** c159utsp [5.0, 5.6], s73o4gxc [0.1, 1.9], jbdsqmfe [0.2, 2.1]

## U-TXT-ELASTIC-LETTERS: Rubbery letters bounce, wobble and squash into place
*signature · 5 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Fun, friendly, bouncy energy.  
**Why it works:** Squash, stretch and overshoot give type the physics of a soft object, which reads as playful and alive.

**Sequence**
1. letter/word enters (drop, hop or warp) with overshoot
2. squash on landing, stretch on rebound
3. settles, or keeps a small idle wobble
4. next unit follows on a short stagger

**Timing:** duration_s: 0.3-0.5 per unit; 0.03 per letter stagger; pacing: Beat or word-timed.  
**Easing:** withBounce(C.land, 0.5) or spring damping 0.45-0.6; idle wobble via wiggle at 1-2 Hz.  
**Motion character:** Bouncy, overlapping, squash and stretch.

**Build** (`ElasticLetters`; props: text: string; start: frame; stagger: frames; idle: boolean)
- per letter: y = springTo(frame, start + i*stagger, 40, 0, {response: 0.35, damping: 0.5})
- squash: scaleY = 1 - 0.25*velocitySign, scaleX = 1/scaleY around landing
- idle: rotate/scale from wiggle(frame, {r: 3, s: 0.03}, {seed: i})
- warp-pop variant: start scale 1.4 with skew, spring back to identity

**Needs:** Per-letter spans. · **Tools:** remotion  
**Use for:** Kids, creator content, playful brands, social hooks.  
**Avoid for:** Serious, premium or corporate tone.  
**Variations:** letters drop from above; wobble amplitude driven by audio level; final word larger as payoff; wobbly headline bookends whip-panned sublines  
**Combines with:** U-TXT-ESCALATING-BUILD; U-TXT-OVERSCALE-SLAM; U-TXT-LETTER-DISPERSE-EXIT  
**Sources:** a87ytzdz [1.9, 3.3], 73f4t586 [0.0, 3.8], y0zb3py1 [0.1, 2.4]

## U-TXT-OBJECT-WRITES-TEXT: A travelling object reveals the text in its wake
*signature · 5 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** The product or brand authors the message.  
**Why it works:** The mask edge is locked to the object, so reveal speed equals object speed and reads as cause and effect.

**Sequence**
1. object enters at one end of the line
2. travels along it; text mask edge follows its trailing edge
3. object stops or exits; full line visible
4. optional second line on a second pass

**Timing:** duration_s: 1.0-1.7 per line; pacing: Constant speed for vehicles; ease-out to stop for rolling marks.  
**Easing:** Linear (measured constant speed) for passes; C.land to stop for rolling; exit on C.leave.  
**Motion character:** Physical and causal; rolling objects rotate by distance / radius.

**Build** (`WakeReveal`; props: text: string; object: asset; from: {x,y}; to: {x,y}; start: frame; dur: frames)
- objX = mix(from.x, to.x, progress(frame, start, dur, C.linear))
- text clip-path inset to objX minus the object's trailing offset
- rolling: rotation = (objX - from.x) / radius in radians
- circular: character i visible when the leader angle passes its angle on the ring

**Needs:** Cut-out object with alpha; text aligned to its path. · **Tools:** remotion; svg  
**Use for:** Automotive, delivery, travel, sport, signatures, idents with a tagline.  
**Avoid for:** Long headlines; objects that do not travel naturally.  
**Variations:** object leaves a coloured trail that becomes a highlight bar; orb becomes the dot of an i; ball rolls back to erase; chalk hand on a board  
**Combines with:** U-TXT-PROBE-PASS; U-TXT-PHYSICAL-PROP-AGENCY; U-TXT-ORBIT-LABELS  
**Sources:** 03dpkfn5 [0.5, 2.2], etrm2tgt [0.8, 4.0], 05gpiytn [0.3, 4.6]

## U-TXT-MOVING-TYPE-TRACK: Type rides a moving track: ticker, strip or giant slide-past
*signature · 5 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Continuous flow and speed; the story keeps moving.  
**Why it works:** A single track gives a consistent direction of reading; scale and speed create energy while holds keep it readable.

**Sequence**
1. words are appended to (or exist on) one long strip
2. the strip moves so the current word sits near centre
3. between words the strip whips or slides with blur
4. final word holds; optionally zoom out to show the whole line

**Timing:** duration_s: whip ~0.6; hold 0.7-2; giant pass ~0.8-0.9; pacing: Per word or as a one-off hook.  
**Easing:** Whips: C.whip; ticker shift: C.land; giant pass: linear or inOut.sine.  
**Motion character:** Fast lateral flow; blur proportional to velocity.

**Build** (`TypeTrack`; props: words: string[]; at: frame[]; size: px; mode: 'ticker'|'strip'|'pass')
- lay all words on one flex row; compute centre x_i of each
- trackX = -mix(x_{k-1}, x_k, progress(frame, at[k], 18, C.whip)) + W/2
- motion blur = stacked offset copies proportional to d(trackX)/dframe
- pass: single word translateX from +W to -W linear over 24 frames at 3x frame height

**Needs:** Measured word positions on the strip. · **Tools:** remotion  
**Use for:** Hooks, trailers, launch lines, transitions between sections.  
**Avoid for:** Dense information.  
**Variations:** vertical track; words highlight as they pass; final frame zooms out to show the whole line; word whips in and stops huge  
**Combines with:** U-TXT-DIRECTIONAL-RELAY-SWAP; U-TXT-OVERSCALE-SLAM; U-TXT-HEADLINE-MAKES-ROOM  
**Sources:** tsmlkrok [0.5, 4.7], z8jibnjb [0.1, 4.5], 10enjdux [0.5, 1.3]

## U-TXT-OVERSCALE-SLAM: Word arrives oversized or from depth and slams to its resting size
*signature · 5 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Impact: this word hits.  
**Why it works:** Large scale change in very few frames creates a strong motion transient that the eye reads as impact; landing size gives legibility.

**Sequence**
1. word starts at 3-5x scale (or tiny far away)
2. slams to rest size in 3-8 frames with blur
3. small settle (tilt swing, overshoot)
4. next word repeats or a different-colour stamp word lands on top

**Timing:** duration_s: slam 0.2-0.4; settle 0.3-0.6; pacing: Word- or beat-synced; creep variant ~0.9 creep then 0.25 rush.  
**Easing:** out.expo for overscale-down; in.expo for the Z-rush, then spring damping 0.6 for the settle.  
**Motion character:** Violent arrival, quick recovery.

**Build** (`Slam`; props: word: string; at: frame; fromScale: number; tiltDeg: number; mode: 'down'|'rush')
- down: scale = mix(fromScale, 1, progress(frame, at, 6, LIB['out.expo'])) then springTo for the settle
- rush: scale = mix(0.1, 1, progress(frame, at, 6, LIB['in.expo'])) after a slow creep
- blur proportional to scale velocity; rotate from tiltDeg to tiltDeg*0.3
- stamp: final stressed word in a contrasting colour at a new angle over the previous line

**Needs:** Beat or word timings. · **Tools:** remotion  
**Use for:** Hooks, sport, gaming, captions with stressed words.  
**Avoid for:** Calm or luxury tone; long sentences.  
**Variations:** text bursts out of a small opening toward camera; RGB split on the first beat only; camera shake on landing; previous line dims under the stamp  
**Combines with:** U-TXT-BEAT-PUNCH-ZOOM; U-TXT-ESCALATING-BUILD; U-TXT-DEPTH-SANDWICH  
**Sources:** 1hnhy5i3 [0.0, 0.5], 6nw8a9wh [0.47, 3.0], x823c444 [0.0, 1.7]

## U-TXT-ORBIT-LABELS: Labels travel on orbital or radial paths around a hub
*signature · 3 clips · max craft 4 · complexity 3 · basis measured*

**Communicates:** These ideas all belong to one centre; the product is the hub of features.  
**Why it works:** A shared circular path gives labels a consistent, predictable motion and ties them visually to the central object.

**Sequence**
1. hub established
2. label enters along the arc, rotating with its tangent
3. reaches the reading position (upright) and rests
4. continues along the arc to exit as the next arrives

**Timing:** duration_s: in ~0.2-0.8; rest 0.6-1.2; pacing: One label per narration beat.  
**Easing:** Turns: inOut.cubic; entries C.land; exits C.leave (measured short ease-in out).  
**Motion character:** Smooth, rotational, mechanical precision.

**Build** (`OrbitLabels`; props: labels: string[]; at: frame[]; radius: px; centre: {x,y}; restAngle: deg)
- angle_i(frame) = restAngle + mix(-90, 0, progress(frame, at[i], 8, C.land)) + mix(0, 90, progress(frame, at[i+1], 6, C.leave))
- position = centre + radius*(cos, sin); rotate label by angle - restAngle so it is upright at rest
- dial: rotate a parent group by quarter steps; labels are children on spokes
- burst variant: tags fly from the hub to fixed polar positions with spring damping 0.65

**Needs:** Hub object; label list. · **Tools:** remotion; svg  
**Use for:** Feature tours, workflows (pick / edit / preview / render), product hubs.  
**Avoid for:** Long labels; content without a central object.  
**Variations:** tilted 3D ring; compass, gear or wheel as the hub; tags orbit slowly after landing; tags collapse back on exit  
**Combines with:** U-TXT-PHYSICAL-PROP-AGENCY; U-TXT-OBJECT-WRITES-TEXT; U-TXT-CONTAINER-FORMS-AROUND-WORD  
**Sources:** phf7yt5z [3.5, 4.37], 6ovpww92 [1.6, 6.4], vcjy494o [4.1, 5.1]

## U-TXT-OPTICAL-SETTLE: Text arrives through an optical defect that resolves
*signature · 3 clips · max craft 4 · complexity 3 · basis measured*

**Communicates:** Clarity arriving; focus found.  
**Why it works:** The viewer's eye tries to resolve the image along with the effect, so the final sharp frame feels like their own moment of focus.

**Sequence**
1. text appears distorted (warped, blurred, noisy)
2. distortion relaxes (or hunts in pulses)
3. locks sharp
4. hold

**Timing:** duration_s: 0.6-0.65 for a single settle; hunt up to ~3; pacing: Title moment.  
**Easing:** out.expo or C.reveal for the relax; hunts on beats.  
**Motion character:** Optical, liquid, calm resolve.

**Build** (`OpticalSettle`; props: text: string; at: frame; mode: 'lens'|'hunt'|'noise')
- lens: feDisplacementMap with a radial map, scale = mix(60, 0, progress(frame, at, 20, LIB['out.expo'])); chromatic: 3 offset colour copies converging
- hunt: blur = |sin(beat phase)| * mix(12, 0, progress over 3 s); lock to 0 at the end
- noise: feTurbulence threshold mask; threshold moves from 1 to 0 over 18 frames
- keep the text layer static; only the filter animates

**Needs:** SVG filters (displacement, turbulence) or a shader. · **Tools:** remotion; svg; r3f?  
**Use for:** Premium idents, system names, title cards, tech.  
**Avoid for:** Quick social hooks.  
**Variations:** distortion follows a passing glass disc; each pulse sharper than the last; dissolve out the same way  
**Combines with:** U-TXT-CONTAINER-FORMS-AROUND-WORD; U-TXT-TRACKING-COLLAPSE; U-TXT-LIGHT-IGNITION  
**Sources:** ofwwug96 [2.53, 3.2], k6ji94ld [0.5, 3.5], 5x45c4u0 [1.0, 1.6]

## U-TXT-TEXT-CARD-INTERCUT: Short phrases on full-bleed colour cards cut between image beats
*signature · 1 clips · max craft 4 · complexity 1 · basis measured*

**Communicates:** Rhythm and clarity: one idea per beat, image then word.  
**Why it works:** Alternating text and image keeps both readable and gives the edit a strong pulse; colour cards reset the eye between busy collage frames.

**Sequence**
1. image beat
2. hard cut to colour card with a phrase
3. hard cut to next image beat
4. alternate card colour each time

**Timing:** duration_s: 0.8-1.2 per card; pacing: Cut on beats; total sequence 5-10 s.  
**Easing:** Hard cuts; optional slight scale-up of the words during the card (1.0 to 1.04 linear).  
**Motion character:** Editorial, rhythmic, clean.

**Build** (`CardIntercut`; props: beats: frame[]; items: ({type:'card', text, colour}|{type:'image', src})[])
- Sequence per item from consecutive beats; no transitions
- cards alternate between two theme colours
- card text scale = mix(1, 1.04, progress(frame, beatStart, beatLen))

**Needs:** Image beats; beat map. · **Tools:** remotion  
**Use for:** Brand sizzles, social promos, manifesto edits.  
**Avoid for:** Narration-heavy explainers.  
**Variations:** card words scale up between cuts; colour alternates per beat; phrase continues across cards  
**Combines with:** U-TXT-BEAT-WORD-FLASH; U-TXT-TYPEFACE-STROBE; U-TXT-OVERSCALE-SLAM  
**Sources:** wwbgen31 [5.0, 12.0]

## U-TXT-PLACEHOLDER-RESOLVE: Layout appears as unreadable placeholders, then resolves item by item
*common · 5 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** There is more coming; each point is unlocked in turn.  
**Why it works:** Showing the shape of the whole list first sets expectation and pacing; each resolve is a small reward.

**Sequence**
1. all items appear as placeholders (mosaic, blur or bars)
2. pause
3. item 1 resolves (stepped de-pixelation or a sweeping streak)
4. next items resolve on cue, often voice-timed

**Timing:** duration_s: 0.3-0.6 per resolve; gaps 0.8-2.0; pacing: Paced to narration; good for countdowns and lists.  
**Easing:** Stepped: pixel size halves every 2-3 frames (16 > 8 > 4 > 1). Streak: linear across the line.  
**Motion character:** Digital, staged, discrete steps.

**Build** (`PlaceholderList`; props: items: string[]; resolveAt: frame[]; mode: 'pixel'|'blur'|'bar')
- render each item; before resolveAt[i] apply the placeholder state
- pixel: render text to an offscreen canvas and draw scaled-down then up with imageSmoothing off; block = [16,8,4,1][step]
- blur: filter blur(mix(12, 0, progress(frame, resolveAt[i], 8, C.reveal)))
- streak variant: a bright bar travels x across the row; resolve each letter when the bar passes it

**Needs:** Pixelation via SVG filter or canvas; or simple blur. · **Tools:** remotion; svg  
**Use for:** Top-N lists, feature lists, reveals, privacy or AI themes.  
**Avoid for:** Single words; slow calm pieces.  
**Variations:** blur instead of mosaic; redacted bars; reveal in non-reading order for a twist; feed-scroll caption swap that sharpens as it arrives  
**Combines with:** U-TXT-PROBE-PASS; U-TXT-ACTIVE-ITEM-LIST; U-TXT-SCRAMBLE-DECODE  
**Sources:** yk54ayjg [0.1, 4.1], 4i2xdju1 [0.0, 4.3], y5tk93he [0.1, 1.6]

## U-TXT-SETTLE-INTO-ALIGNMENT: Displaced words or lines settle onto a shared edge
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Order emerging from mess; the idea is coming together.  
**Why it works:** The final alignment is a satisfying closure the eye anticipates; each element's individual offset gives a cheap but organic stagger.

**Sequence**
1. place each element at its final slot plus a seeded random offset (height, x or rotation)
2. fade each in with its offset, staggered by react(i) uneven delays
3. ease every offset to zero; the last one locks the edge
4. optional colour flicker or darkening on lock

**Timing:** duration_s: 1.0-1.5 total; 0.2 s stagger; pacing: Opens a beat or sets up a statement; follow with a hold.  
**Easing:** C.land for the settle; the stepped variant holds offsets on fours, then C.land to zero.  
**Motion character:** Soft, no overshoot; small offsets (10-40 px). The stepped variant feels hand-made.

**Build** (`SettleLine`; props: items: string[]; axis: 'y'|'x'|'rot'; spread: px or deg of max offset; seed: number)
- layout items in their final flex positions
- offset_i = (rand(seed+i)*2-1)*spread; start_i = react(i)
- value = offset_i * (1 - progress(frame, start_i, 12, C.land)); opacity = progress(frame, start_i, 6)
- stepped variant: quantise frame to multiples of 4 before the settle starts

**Needs:** None beyond the text. · **Tools:** remotion  
**Use for:** Thesis statements, 'it all comes together' moments, list intros.  
**Avoid for:** Long paragraphs; brand lines that must be legible from frame one.  
**Variations:** rotation offsets instead of height; alternate sides that cross before locking; centre alignment instead of left edge  
**Combines with:** U-TXT-DIM-TO-INK-WORD-BUILD; U-TXT-TRACKING-COLLAPSE; U-TXT-ACTIVE-ITEM-LIST  
**Sources:** axoiic4g [0.1, 1.2], lag92vui [0.1, 1.6], g6ks4xng [1.8, 3.0]

## U-TXT-TRACKING-COLLAPSE: Letter or word spacing collapses as the text lands
*common · 4 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Things clicking into focus; precision, premium calm.  
**Why it works:** Spacing change reads as motion without the text travelling, so it stays legible the whole time while still feeling alive.

**Sequence**
1. word appears with letter-spacing ~0.5-1 em (or word gaps ~3x normal) at low opacity
2. spacing eases to the set value while opacity and brightness rise
3. next word starts as the previous one is ~60% settled
4. optional: final CTA word collapses last and hardest

**Timing:** duration_s: 0.3-0.4 per word; whole title 1.2-1.5; pacing: Slow enough to feel deliberate; good as an opener or end card.  
**Easing:** C.reveal or out.expo (most of the tightening early, long tail). Engine TextFx.TrackIn covers the single-line case.  
**Motion character:** Weightless, smooth, no overshoot.

**Build** (`TrackCollapse`; props: text: string; fromEm: number; toEm: number; per: 'word'|'line'; start: frame)
- use TextFx.TrackIn for one line; for per-word builds wrap each word in its own span
- letterSpacing = mix(fromEm, toEm, progress(frame, start_i, 12, C.reveal)) + 'em'
- opacity and colour rise over the first 6 frames of the same window
- word-gap variant: animate column-gap of the flex row instead of letter-spacing

**Needs:** Text only. · **Tools:** remotion  
**Use for:** Premium titles, CTAs, end cards, tech product names.  
**Avoid for:** Long sentences; playful or chaotic tones.  
**Variations:** tighten from both sides symmetrically; tracking opens out on exit; collapse only on the final word of a CTA  
**Combines with:** U-TXT-DIM-TO-INK-WORD-BUILD; U-TXT-LIGHT-IGNITION; U-TXT-SLICE-SPLIT  
**Sources:** 1f84ss4y [0.5, 2.6], 1hnhy5i3 [2.1, 3.3], 10enjdux [1.3, 2.8]

## U-TXT-LIGHT-IGNITION: Light switches the type on: flicker, spark and glint
*common · 4 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Energy turning on; nightlife, premium shine, or a finishing flourish.  
**Why it works:** Brightness changes are pre-attentive; irregular flicker reads as a real tube or lamp, and a final glint marks the end of a phrase.

**Sequence**
1. text starts unlit (dim outline or invisible)
2. lighting event: irregular blinks, or a spark moving left to right lighting letters in turn
3. settle fully lit with bloom
4. idle: rare single-letter dropouts of 1-3 frames, or a sparkle glint at the end

**Timing:** duration_s: ignite 1.0-1.3; blinks of 1-3 frames; sparkle ~0.5; pacing: Opener or end-card finish.  
**Easing:** Flicker is stepped (no easing), driven by a seeded noise1 threshold. Spark: linear travel.  
**Motion character:** Electric, crackly, no positional motion.

**Build** (`Ignite`; props: text: string; mode: 'flicker'|'spark'|'glint'; start: frame; seed: number)
- flicker: on = noise1(frame*0.9, seed) > threshold(frame) where threshold ramps from 0.8 to -1 over the ignite window
- spark: x_s = mix(x0, x1, progress(frame, start, dur)); letter i lit when x_s > letterX_i; glow = layered text-shadow
- idle dropouts: for each letter, off when noise1(frame, seed+i) > 0.97
- glint: four-point star SVG scales 0>1>0.6>1 at the last letter with a short rotation

**Needs:** Dark background. · **Tools:** remotion  
**Use for:** Nightlife, gaming, retro, premium launches, end cards.  
**Avoid for:** Corporate clean pieces; light backgrounds (glow disappears).  
**Variations:** horizontal light-ray burst on the landing frame; spark traces an underline; flicker synced to hi-hats  
**Combines with:** U-TXT-SCRAMBLE-DECODE; U-TXT-RANDOM-ORDER-LETTERS; U-TXT-TRACKING-COLLAPSE  
**Sources:** uszb10as [0.0, 7.5], 8vyjrr07 [7.43, 8.7], g2z6c6wv [3.4, 5.0]

## U-TXT-LETTER-DISPERSE-EXIT: Text exits by breaking into letters that scatter, spiral or drop away
*common · 4 clips · max craft 3 · complexity 3 · basis estimated*

**Communicates:** The statement is done and makes way; release, energy dissipating.  
**Why it works:** An exit with its own motion gives closure and clears the frame without a cut; per-letter physics feels expensive.

**Sequence**
1. hold the statement
2. trigger per line or all at once; each letter gets a seeded velocity and spin
3. letters travel with exponential slow-down while fading
4. frame clears or the next line takes the centre

**Timing:** duration_s: 0.6-1.5; pacing: Staggered per line ~0.1-0.15 s; impulse in 2 frames, decay over ~1.3 s.  
**Easing:** Impulse then exponential decay: out.expo on distance; opacity on C.leave.  
**Motion character:** Explosive start, floaty tail; rotation continues after travel slows.

**Build** (`LetterDisperse`; props: lines: string[]; start: frame; mode: 'burst'|'spiral'|'sequential'; seed: number)
- split each line into letters at their laid-out positions
- t_i = start + lineIndex*4 (sequential: + letterIndex*2)
- p = progress(frame, t_i, 40, LIB['out.expo']); pos = home + vel_i*p; rot = spin_i*p
- spiral: angle grows with p around the frame centre, radius grows; opacity = 1 - progress(frame, t_i+10, 30, C.leave)

**Needs:** Per-letter spans with measured positions. · **Tools:** remotion  
**Use for:** Scene closers, transitions between statements, energetic social pieces.  
**Avoid for:** Serious or sombre content; the last words of a brand line.  
**Variations:** letters exit one by one in reading order; letters drop with gravity; letters regroup into the next line; spiral into a drain at centre  
**Combines with:** U-TXT-CHAOS-TO-ORDER-ASSEMBLE; U-TXT-ESCALATING-BUILD; U-TXT-ELASTIC-LETTERS  
**Sources:** glbmr217 [2.67, 4.2], 142qxxa9 [1.67, 3.33], 4ielmada [1.4, 2.3]

## U-TXT-CHAOS-TO-ORDER-ASSEMBLE: Scattered fragments fly together to form the word
*common · 4 clips · max craft 3 · complexity 3 · basis measured*

**Communicates:** Pieces coming together into one answer; the key that sets the story.  
**Why it works:** Chaos-to-order is satisfying closure; a slow drift then a sudden snap creates anticipation and a strong hit.

**Sequence**
1. fragments appear scattered, oversized or rotated
2. optional slow drift (builds tension)
3. fast convergence: each fragment flies, unrotates and scales to its slot
4. lock into the word; small secondary line appears

**Timing:** duration_s: 1.2-1.5 total; snap 0.2-0.25; pacing: Opener or reveal beat; hold after the lock.  
**Easing:** Drift: C.drift. Snap: C.whip or in.cubic into a hard stop, no overshoot (measured in the strongest source).  
**Motion character:** Tension then impact; decisive lock.

**Build** (`Assemble`; props: text: string; start: frame; driftFrames: number; snapFrames: number; seed: number)
- for each glyph i: home_i from layout; start pose = home + random offset (300-900 px), rotation +/-60 deg, scale 1.5-3
- drift: pose += small velocity * progress(frame, start, driftFrames, C.drift)
- snap: q = progress(frame, start+driftFrames+react(i), snapFrames, C.whip); pose = mix(driftPose, home, q)
- container variant: glyph chunks pop with 2-frame blur when the matching token lands

**Needs:** Short word or number. · **Tools:** remotion; svg; r3f?  
**Use for:** Dates, stats, names, product reveals, 'all comes together' moments.  
**Avoid for:** Long words or sentences.  
**Variations:** fragments come from a shattered card; digits scatter out the same way as the exit; reverse-shatter in, shatter out  
**Combines with:** U-TXT-LETTER-DISPERSE-EXIT; U-TXT-SETUP-PAYOFF-SCALE; U-TXT-TRACKING-COLLAPSE  
**Sources:** dey8zfxc [3.7, 5.1], 7kcyutuc [2.0, 4.45], 06nckq6p [0.0, 1.3]

## U-TXT-DEPTH-SANDWICH: Giant type sandwiched in depth with the subject or an image
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Poster-grade boldness; the subject and the message are one.  
**Why it works:** Occlusion gives instant depth and integrates type into the image; the word stays readable because the eye completes covered letters.

**Sequence**
1. background and subject established
2. giant word scales or rises in behind the subject
3. optional second copy in front of the subject
4. hold; slight brightening or slow drift

**Timing:** duration_s: 0.5-0.9 entrance; pacing: Hero moment, then long hold.  
**Easing:** C.land for the scale or rise; stepped brightening allowed.  
**Motion character:** Monumental, little motion, maximum scale.

**Build** (`DepthSandwich`; props: word: string; bg: asset; subject: asset with alpha; front: boolean)
- stack AbsoluteFill layers: bg, word, subject, optional front word
- word scale = mix(1.15, 1, progress(frame, start, 15, C.land)); or translateY rise with a linear-gradient mask fading its base
- add slow parallax: word x drifts 10 px, subject 20 px over the hold
- image-band variant: a footage strip slides behind only the centre row of an echoed word

**Needs:** Subject cut-out with alpha (or a matte). · **Tools:** remotion  
**Use for:** Posters, music, sport, fashion, character intros, hero titles.  
**Avoid for:** Subjects without a clean cut-out; long words in portrait.  
**Variations:** word slides in from the side; outline-only back copy; echo rows with a video band behind the centre row; phrase scrolls slowly sideways  
**Combines with:** U-TXT-OUTLINE-SOLID-CONTRAST; U-TXT-OVERSCALE-SLAM; U-TXT-HIERARCHY-STACK  
**Sources:** 2drye1v5 [6.1, 6.9], i9wf9y6z [0.1, 1.0], oz0vu6bh [3.0, 3.7]

## U-TXT-BEAT-PUNCH-ZOOM: Held text is punched in scale on the beat
*common · 4 clips · max craft 2 · complexity 1 · basis measured*

**Communicates:** Rising emphasis without new words; urgency.  
**Why it works:** Keeping the same text while changing scale isolates intensity as the message, matching music hits.

**Sequence**
1. line holds at size A
2. on a beat: 3-5 frame zoom with motion blur to size B
3. hold
4. repeat or end with a stamp, shake or burst

**Timing:** duration_s: step 0.3; holds 0.8-0.9; pacing: Strictly on beats; 2-3 steps max.  
**Easing:** out.expo for the step; anticipate() with a small wind for the burst variant.  
**Motion character:** Punchy, percussive; tremor variant builds slowly then pops.

**Build** (`BeatPunch`; props: text: string; beats: frame[]; scales: number[])
- k = last beat index <= frame; s = mix(scales[k-1], scales[k], progress(frame, beats[k], 4, LIB['out.expo']))
- zoom blur: during the step add a radial blur approximation (3 stacked copies at 1.02x, 1.04x, low opacity)
- tremor: offset = wiggle(frame, {x: amp(t), r: amp(t)/4}) with amp ramping up
- sticker: springTo scale 1.4>1 with rotation -8 deg on the return frame

**Needs:** Beat map. · **Tools:** remotion  
**Use for:** Hooks, sale or CTA lines, music-driven social clips.  
**Avoid for:** Calm or premium tones.  
**Variations:** colour change on each step; add a word each step; shake decays to stillness; RGB split on impact  
**Combines with:** U-TXT-OVERSCALE-SLAM; U-TXT-BEAT-WORD-FLASH; U-TXT-ESCALATING-BUILD  
**Sources:** ywa5mhyg [0.6, 4.5], m4n7003g [1.57, 2.0], 3fwqpvls [3.4, 6.8]

## U-TXT-SLOT-REWRITE: The same line rewrites itself to turn the message
*common · 4 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** Here is the twist; actually, it is this.  
**Why it works:** Reusing the exact slot makes the viewer compare old and new directly, so the change in meaning is the message.

**Sequence**
1. statement A holds long enough to be read
2. swap: quick crossfade, blur swap or backspace-and-retype
3. statement B holds
4. optional third beat completes the thought

**Timing:** duration_s: swap 0.1-0.3; holds 0.5-1.5; pacing: Two or three beats per line.  
**Easing:** Crossfade with 4px blur over 4-8 frames (C.whip); or hard cut.  
**Motion character:** Minimal; the content does the work.

**Build** (`SlotRewrite`; props: states: string[]; at: frame[]; mode: 'blur'|'cut'|'retype')
- k = current state index from at[]; p = progress(frame, at[k], 6, C.whip)
- blur: old opacity 1-p with blur 4p px, new opacity p with blur 4(1-p) px
- retype: backspace old at 20 chars/s, then TextFx.TypeOn the new
- only-the-changing-word variant: split the line and swap just that span

**Needs:** Paired copy. · **Tools:** remotion  
**Use for:** Myth vs fact, before/after claims, taglines that flip, AI prompt edits.  
**Avoid for:** Statements too long to read in the hold.  
**Variations:** only the last word swaps; line 1 struck through instead of erased; headline strikes through when the subline completes  
**Combines with:** U-TXT-STRIKE-AND-CORRECT; U-TXT-STEM-SLOT-SWAP; U-TXT-HUMAN-TYPEWRITER  
**Sources:** j2kr3s63 [1.5, 2.2], ff0qcelj [0.9, 3.0], 3w87p1zr [0.5, 2.4]

## U-TXT-TYPEFACE-STROBE: Same word or slot strobes through typefaces at a fixed cadence
*common · 4 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** Range, variety, creative energy; or 'everyone is saying this'.  
**Why it works:** Keeping the word and position fixed while style changes makes the eye read style itself; the metronomic cadence feels musical.

**Sequence**
1. word appears in face 1
2. hard-cut to face 2, 3... every N frames, position fixed
3. optional: backgrounds or pages change with each cut
4. end on the brand face and hold

**Timing:** duration_s: 4-13 frames per state; run 0.8-5 s; pacing: Metronomic; tie N to BPM.  
**Easing:** None: hard cuts are the technique.  
**Motion character:** Strobing, rhythmic, zero travel.

**Build** (`FaceStrobe`; props: text: string; faces: FontFamily[]; every: frames; start: frame; final: FontFamily)
- k = floor((frame - start) / every); face = k < faces.length ? faces[k] : final
- optionally match cap height per face with a per-font scale table
- news variant: each state is a full page layout component with the headline in a new face, crop and angle
- anchored-word variant: background cuts on the same cadence; keyword stays at fixed x,y

**Needs:** 5-12 bundled fonts (licensing). · **Tools:** remotion  
**Use for:** Creative tools, font or design brands, editorial and press montages, music clips.  
**Avoid for:** Photosensitive audiences at very fast rates; corporate clean tone.  
**Variations:** cycle colour instead of face; accelerate the interval toward a reveal; flicker faces for a frame or two at irregular intervals on a held phrase; anchor a logo instead of a word  
**Combines with:** U-TXT-STEM-SLOT-SWAP; U-TXT-BEAT-WORD-FLASH; U-TXT-TEXT-CARD-INTERCUT  
**Sources:** 97fa1k78 [0.0, 0.8], 32xfi4fs [0.33, 4.33], gwq2n1wo [0.0, 5.33]

## U-TXT-STEM-SLOT-SWAP: Fixed stem phrase with one cycling word slot
*common · 4 clips · max craft 3 · complexity 1 · basis measured*

**Communicates:** One idea, many applications: 'Make it bold / visible / creative'.  
**Why it works:** The constant stem is read once, so each swap costs the viewer only one word; rapid substitution shows breadth.

**Sequence**
1. stem appears
2. slot shows word 1
3. word swaps every 0.3-0.7 s (cut, roll or rise)
4. final word holds, often in accent colour

**Timing:** duration_s: 0.25-0.7 per swap; pacing: 4-8 swaps; can sync to beats.  
**Easing:** Hard cuts, or vertical roll on C.whip; box width eased on C.land.  
**Motion character:** Snappy, rhythmic.

**Build** (`StemSwap`; props: stem: string; words: string[]; at: frame[]; anchor: 'stem'|'centre'; box: boolean)
- k = index of current word from at[]
- box width = mix(w(words[k-1]), w(words[k]), progress(frame, at[k], 6, C.land))
- roll variant: incoming word translateY from +100% to 0, outgoing 0 to -100%, both clipped to the slot
- polarity variant: invert bg/fg on each swap

**Needs:** List of slot words. · **Tools:** remotion  
**Use for:** Taglines, feature breadth, 'for everyone' messages.  
**Avoid for:** Swaps longer than one or two words.  
**Variations:** slot-machine vertical roll; two-slot highlight bar refilled one slot at a time; stem also cycles fonts  
**Combines with:** U-TXT-TYPEFACE-STROBE; U-TXT-ACTIVE-ITEM-LIST; U-TXT-FRAME-PARTS-REVEAL; U-TXT-SLOT-REWRITE  
**Sources:** dyvpwp72 [5.2, 7.93], 6i49guc5 [3.0, 5.2], huawr20t [1.0, 4.4]

## U-TXT-STRIKE-AND-CORRECT: Strike out the wrong line and supply the right one
*common · 4 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Not that; this. Correction, myth-busting, an editor's mind changing.  
**Why it works:** The struck text stays readable, so the viewer sees both the wrong and right answer and the contrast lands.

**Sequence**
1. show the original line
2. strike draws across it (or a selection highlight)
3. brief hold
4. replacement appears bigger, bolder, or typed in the margin

**Timing:** duration_s: strike 0.3-0.4; replacement 0.5; pacing: Two beats; can repeat for several items.  
**Easing:** Strike: C.land path draw. Replacement: spring damping 0.75 scale-in or TypeOn.  
**Motion character:** Decisive, editorial.

**Build** (`StrikeCorrect`; props: wrong: string; right: string; at: frame; style: 'line'|'x'|'select')
- strike: SVG path across the measured text bbox; strokeDashoffset = len*(1 - progress(frame, at, 9, C.land))
- X: two strokes, second starts 4 frames after the first
- select: highlight rect width grows, then swap text instantly
- replacement: springTo scale 0.6>1 at at+15, or TypeOn

**Needs:** None. · **Tools:** remotion; svg  
**Use for:** Myth vs fact, price drops, rewrites, comparison ads.  
**Avoid for:** Positive-only messaging.  
**Variations:** strike line through a keyword in an equation layout; stamp 'FALSE'; replacement slides in over the struck line  
**Combines with:** U-TXT-SLOT-REWRITE; U-TXT-HAND-DRAWN-ANNOTATION; U-TXT-ACCENT-UNDERLINE-DRAW  
**Sources:** 7ttpxiq2 [6.6, 9.5], 9jmw6kjl [2.0, 4.8], b45hb1oe [1.9, 4.2]

## U-TXT-DIRECTIONAL-RELAY-SWAP: Words hand off in one slot with directional blur moves
*common · 4 clips · max craft 2 · complexity 2 · basis estimated*

**Communicates:** Momentum: one idea passes the baton to the next.  
**Why it works:** Directional blur and a shared slot keep the eye still while motion carries the energy; the speed ramp (fast-slow-fast) gives readable holds.

**Sequence**
1. word enters fast from one side with blur
2. coasts or stops in the slot (readable)
3. exits fast as the next word enters
4. alternate directions optional

**Timing:** duration_s: ~0.2-0.25 per move; 0.4-0.7 hold; pacing: One word per beat or per spoken word.  
**Easing:** ramp('ramp.slowMid') for the fast-slow-fast pass; C.whip for stop-dead whips; small spring 0.7 settle.  
**Motion character:** Fast, kinetic, with readable rests.

**Build** (`RelaySwap`; props: words: string[]; at: frame[]; dir: 'left'|'right'|'alt'; path: 'line'|'arc')
- each word lives from at[i] to at[i+1]+moveFrames
- x = ramp(frame, at[i], moveFrames, span) mapped from +W to -W across its life
- motion blur: 3-5 copies offset along velocity with falling opacity, proportional to |dx|
- arc: y offset = -k*sin(PI*phase)

**Needs:** Word timings or beats. · **Tools:** remotion  
**Use for:** Hype edits, lists of single words, trailers.  
**Avoid for:** Calm explainers.  
**Variations:** vertical smear; words spring up, tilt in 3D and fall away; blur with colour split  
**Combines with:** U-TXT-BEAT-WORD-FLASH; U-TXT-MOVING-TYPE-TRACK; U-TXT-OVERSCALE-SLAM  
**Sources:** vldq641v [0.0, 4.4], oobdnlwa [0.0, 1.03], b584hhnz [0.28, 4.0]

## U-TXT-SETUP-PAYOFF-SCALE: Small setup line, then a much bigger payoff
*common · 4 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Context, then the point.  
**Why it works:** The setup primes a question; the payoff's jump in scale or colour gives the answer the emphasis of a punchline.

**Sequence**
1. setup line appears small (type-on or fade)
2. beat
3. payoff pops large (or old line blurs back and payoff lands on top)
4. hold

**Timing:** duration_s: 0.3-1.0 after setup; pacing: Two-beat structure.  
**Easing:** Payoff: spring damping 0.7 or out.back-like overshoot via withBounce; blur-back on C.land.  
**Motion character:** Quiet, then emphatic.

**Build** (`SetupPayoff`; props: setup: string; payoff: string; at: frame; ratio: number; mode: 'pop'|'rackfocus'|'colour-isolate')
- setup via TextFx.TypeOn
- payoff scale = springTo(frame, at, 0, 1, {damping: 0.7}); fontSize = setupSize*ratio
- rackfocus: setup blur 0>8 px and scale 1>1.05 over 9 frames on C.land while payoff lands
- colour-isolate: grade footage to greyscale on the cut; payoff in saturated accent

**Needs:** None. · **Tools:** remotion  
**Use for:** Stats, dates, punchlines, reveals.  
**Avoid for:** Equal-weight statements.  
**Variations:** the year counts up to its value; one letter of the payoff arrives late from a point; chain three layers deep  
**Combines with:** U-TXT-HIERARCHY-STACK; U-TXT-CHAOS-TO-ORDER-ASSEMBLE; U-TXT-ESCALATING-BUILD  
**Sources:** reip4xai [0.9, 2.0], bf3bvs19 [2.95, 3.3], e4xx7r4w [1.2, 2.27]

## U-TXT-SLICE-SPLIT: A line or cut splits a word into offset parts
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** Disruption or a turning point: this word is where things break or change.  
**Why it works:** Breaking the letterforms along one clean edge keeps the word readable while making it feel struck; a moving line that causes the split gives cause and effect.

**Sequence**
1. word holds in its clean state
2. a line travels into it (or a hard cut lands)
3. the word is clipped into two parts along the line; parts shift 5-20 px apart in opposite directions
4. parts settle with the offset held or close back

**Timing:** duration_s: 0.45-0.6; pacing: A punctuation beat at the end of a build.  
**Easing:** C.whip for the split; spring damping 0.7 for the springy segmented variant.  
**Motion character:** Sharp, decisive, small displacement.

**Build** (`SliceWord`; props: text: string; angleDeg: number; offsetPx: number; at: frame)
- render the word twice in a wrapper, each copy with clip-path polygon covering one side of the cut line
- p = progress(frame, at, 8, C.whip); translate each copy +/- offsetPx*p along the cut normal
- optional: draw the travelling line as an SVG stroke that reaches the word at `at`
- tone variant: give one copy a second colour and keep the offset at 0

**Needs:** None. · **Tools:** remotion; svg  
**Use for:** Turning points, 'final' labels, bold statements, glitch-lite styling.  
**Avoid for:** Thin or script faces; calm corporate pieces.  
**Variations:** halves fall away under gravity; the slice opens a gap that reveals a new word; three tones across two cuts  
**Combines with:** U-TXT-TRACKING-COLLAPSE; U-TXT-OVERSCALE-SLAM; U-TXT-HAND-DRAWN-ANNOTATION  
**Sources:** 36rbbrmu [3.9, 4.6], v1np0vs2 [0.1, 1.7], o1c8cesg [0.3, 0.83]

## U-TXT-ANCHOR-MARK-THEN-TYPE: A small mark claims the space, then text types into it
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** Pay attention here; a considered statement is coming.  
**Why it works:** The anchor tells the eye where to look before any words arrive, so the typing is read from its first letter.

**Sequence**
1. anchor pops (scale 0 to 1 with small overshoot)
2. short pause (~0.2-0.7 s)
3. text types on inside the defined space
4. optional attribution or second line fades last

**Timing:** duration_s: 1.5-3.0; pacing: Anchor 0.2 s, typing paced to ~10-15 chars/s.  
**Easing:** Anchor: spring damping 0.6-0.7 (visible pop). Typing: linear, hard-on characters.  
**Motion character:** One lively pop, then calm and mechanical.

**Build** (`AnchorType`; props: anchor: 'quotes'|'bar'|'icon'; text: string; start: frame; cps: chars per second)
- anchor scale = springTo(frame, start, 0, 1, {damping: 0.65})
- TextFx.TypeOn from start + 0.3 s at cps
- for quotes: second mark pops ~0.5 s after the first at the opposite corner
- list variant: chain TypeOn per line, each starting when the previous ends

**Needs:** Background with a clear negative-space zone for the text. · **Tools:** remotion  
**Use for:** Quotes, testimonials, bullet takeaways, editorial intros.  
**Avoid for:** Fast hooks under 1 s.  
**Variations:** marks slide in from frame edges; bar becomes the underline; icon swaps per bullet line  
**Combines with:** U-TXT-HUMAN-TYPEWRITER; U-TXT-MARK-GROWS-WITH-TYPING; U-TXT-DIM-TO-INK-WORD-BUILD  
**Sources:** p365die9 [4.2, 7.0], rxk11ubp [2.1, 3.7], aoxsht9k [2.0, 6.4]

## U-TXT-RANDOM-ORDER-LETTERS: Letters resolve in random order instead of left to right
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The word is materialising; a little glitchy, a little magical.  
**Why it works:** Random order denies reading until near the end, building a small suspense, while the final word is still delivered all at once.

**Sequence**
1. word is invisible
2. letters switch on in a seeded random order, each with a short entry (smear, blur, pop)
3. last letter completes the word
4. optional ignition or colour shift on the whole word

**Timing:** duration_s: ~1.0 total; ~0.1 s per letter; ignition ~0.3; pacing: Short title beat.  
**Easing:** Per letter: out.quart or hard ease-out from scaleY 3 to 1 (smear); opacity stepped.  
**Motion character:** Crisp, stuttered, unpredictable but quick.

**Build** (`RandomLetters`; props: text: string; start: frame; per: frames per letter; seed: number; entry: 'smear'|'blur'|'pop')
- order = shuffle(indices, seed); t_i = start + order.indexOf(i)*per
- p = progress(frame, t_i, 4, LIB['out.quart'])
- smear: scaleY = mix(3, 1, p), opacity = mix(0.2, 1, p); blur: filter blur(mix(8,0,p))
- ignite: after the last letter, colour mix to accent + text-shadow bloom over 9 frames

**Needs:** None. · **Tools:** remotion  
**Use for:** Titles, names, creator intros, tech.  
**Avoid for:** Long phrases where the order makes them unreadable.  
**Variations:** letters flicker through glyphs before settling; horizontal smears; ignite only one word of the phrase  
**Combines with:** U-TXT-SCRAMBLE-DECODE; U-TXT-LIGHT-IGNITION; U-TXT-PLACEHOLDER-RESOLVE  
**Sources:** ctw1f7us [0.3, 1.3], t70oxcpm [4.7, 7.0], zxagl3nd [0.1, 1.1]

## U-TXT-OUTLINE-SOLID-CONTRAST: Outline and solid versions of type set the hierarchy
*common · 3 clips · max craft 3 · complexity 1 · basis estimated*

**Communicates:** This one matters; the others are context or echo.  
**Why it works:** Fill vs stroke is a strong figure/ground cue that keeps everything legible while ranking it; swapping fill gives motion without movement.

**Sequence**
1. lay out the stack with key line solid, others outline
2. lines appear (cascade or cut)
3. optionally swap which line is solid on beats
4. hold

**Timing:** duration_s: 0.5 per swap; pacing: Static hold or beat-synced swaps.  
**Easing:** Swaps are hard cuts or 3-frame crossfades.  
**Motion character:** Graphic, mostly still.

**Build** (`OutlineStack`; props: lines: string[]; solidIndex: number | frame-indexed array; stroke: px)
- render each line with WebkitTextStroke and color transparent for outline, solid fill for the key line
- beat swaps: solidIndex = keyframes[floor over frame]
- ghost variant: render the next word 1.4x larger in outline behind the current solid word at 40% opacity

**Needs:** None. · **Tools:** remotion  
**Use for:** Name reveals, music, fashion, studio and agency titles.  
**Avoid for:** Thin faces (outline disappears); small sizes.  
**Variations:** outline lines fill on the beat; word split by a card in front; ghost fills when it becomes current  
**Combines with:** U-TXT-DEPTH-SANDWICH; U-TXT-HIERARCHY-STACK; U-TXT-STEM-SLOT-SWAP  
**Sources:** qg6vaahw [9.2, 10.9], z2dugjhz [2.6, 3.6], 4jzc01jj [0.4, 3.1]

## U-TXT-INLINE-OBJECT-WORD: An object takes a word's place inside the sentence
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The product is part of the sentence; it does what the words say.  
**Why it works:** Reading flow carries the eye straight into the object, and the reflow of the surrounding words shows it as an active part of the message.

**Sequence**
1. the sentence appears with a gap or without the object
2. the object scales up in place; neighbours slide outward to make room
3. the object performs (toggle flips, tile cycles icons)
4. line holds as one unit

**Timing:** duration_s: 0.5-1.0; pacing: One beat inside a headline.  
**Easing:** Object: spring damping 0.7. Neighbour reflow: C.land with the same duration so they move as one.  
**Motion character:** Tidy and physical; the reflow is the clever part.

**Build** (`InlineObject`; props: before: string; after: string; object: ReactNode; objWidth: px; at: frame)
- lay out before | slot | after in a flex row; slot width = objWidth * p where p = progress(frame, at, 12, C.land)
- object scale = springTo(frame, at, 0, 1, {damping: 0.7}) centred in the slot
- object state change (toggle) at at + 12 frames with C.whip
- pill-push variant: pill translates in while old words fade and shift away

**Needs:** An icon or UI control asset; measured word widths. · **Tools:** remotion  
**Use for:** App and SaaS promos, feature lines, launch headlines.  
**Avoid for:** Abstract statements without a product moment.  
**Variations:** slider or checkbox in place of a toggle; tile cycles several icons; pill expands from a word instead of sliding  
**Combines with:** U-TXT-STEM-SLOT-SWAP; U-TXT-HIGHLIGHT-INVERTS-TEXT; U-TXT-HEADLINE-MAKES-ROOM  
**Sources:** 1yja2yhz [4.0, 5.2], 0nhbfwiv [3.7, 5.0], vcjy494o [1.3, 3.2]

## U-TXT-ACCENT-UNDERLINE-DRAW: An underline draws under the key words after they land
*common · 3 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** This part is the takeaway.  
**Why it works:** A line drawn after the text is read redirects attention without obscuring it; the drawing motion itself draws the eye.

**Sequence**
1. text lands and settles
2. underline draws left to right
3. optional end flick or overshoot
4. hold

**Timing:** duration_s: 0.15-0.6 per underline; pacing: Right after the text settles.  
**Easing:** C.reveal or C.land for the draw; tapered brush via stroke width varying along the path.  
**Motion character:** Quick, confident gesture.

**Build** (`UnderlineDraw`; props: targetBox: {x,y,w}; at: frame; style: 'bar'|'brush'|'rule')
- bar: div with transform scaleX(progress(frame, at, 8, C.reveal)), origin left
- brush: SVG path with variable width (filled shape) revealed by a clip rect growing on x
- flick: last 15% of path curves up; draws in the final 3 frames
- stepped variant: quantise the frame to twos for a cut-paper feel

**Needs:** None. · **Tools:** remotion; svg  
**Use for:** Key phrases, top-N rankings, CTAs.  
**Avoid for:** Every line (loses meaning if overused).  
**Variations:** double underline; underline grows under the current spoken word; underline becomes a highlight box  
**Combines with:** U-TXT-DIM-TO-INK-WORD-BUILD; U-TXT-MARKER-SWIPE; U-TXT-STRIKE-AND-CORRECT  
**Sources:** kaloyfod [0.37, 1.0], 601h3qqp [1.8, 2.9], z33cu9u7 [2.9, 4.0]

## U-TXT-HIGHLIGHT-INVERTS-TEXT: A solid box wipes behind the text and inverts its colour at the edge
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** This is the payoff; selected, emphasised, final.  
**Why it works:** The inversion at the wipe edge makes the box feel like a physical selection and keeps contrast perfect throughout.

**Sequence**
1. text is visible in its normal colour
2. box wipes from the left behind it
3. text under the box switches to the inverse colour exactly at the edge
4. hold; optional wipe-off to swap

**Timing:** duration_s: 0.4-0.7; pacing: Lands after the line is read.  
**Easing:** C.reveal or inOut.cubic for the wipe.  
**Motion character:** Crisp, graphic, no overshoot.

**Build** (`InvertWipe`; props: text: string; at: frame; boxColour: colour; invColour: colour)
- render text normally; overlay box + inverse-coloured text, both clipped with clip-path inset(0 calc((1-p)*100%) 0 0)
- p = progress(frame, at, 14, C.reveal)
- wipe-off: animate the left inset instead to clear the box
- TextFx.Wipe can supply the clip timing

**Needs:** None. · **Tools:** remotion  
**Use for:** Payoff lines, key terms, CTAs, editorial explainers.  
**Avoid for:** Multi-line paragraphs.  
**Variations:** box from the right; box wipes off to reveal new text; box overshoots then settles  
**Combines with:** U-TXT-DIM-TO-INK-WORD-BUILD; U-TXT-MARKER-SWIPE; U-TXT-SETUP-PAYOFF-SCALE  
**Sources:** 1f84ss4y [2.5, 3.2], 5n8nkyzh [0.6, 2.1], mz2ahdlj [2.0, 5.5]

## U-TXT-BEAT-WORD-FLASH: One word per beat replaces the last in place
*common · 3 clips · max craft 2 · complexity 1 · basis estimated*

**Communicates:** Rapid-fire rhythm; the phrase hits like a drum pattern.  
**Why it works:** Fixed position plus fixed cadence lets the viewer read one word per beat effortlessly; a flash or size jump marks the end.

**Sequence**
1. word 1 cuts in slightly large and settles
2. next word replaces on the next beat
3. before the final word: short flash
4. final word lands larger and holds

**Timing:** duration_s: 0.28-0.5 per word; flash ~0.2; pacing: Strictly on beat.  
**Easing:** Scale 1.08 to 1 over 4 frames on out.quart; hard cuts between words.  
**Motion character:** Staccato, percussive.

**Build** (`BeatFlash`; props: words: string[]; beats: frame[]; fitWidth: px; flashBeforeLast: boolean)
- k = current word index from beats; fontSize = fitWidth / measuredWidth(words[k]) clamped
- scale = mix(1.08, 1, progress(frame, beats[k], 4, LIB['out.quart']))
- flash: tinted full-frame layer opacity 1>0 over 6 frames before the last word
- last word: 1.3x size

**Needs:** Beat map. · **Tools:** remotion  
**Use for:** Hooks, slogans, music-led promos.  
**Avoid for:** Complex sentences.  
**Variations:** accelerate the rate toward the end; alternate two faces per word; shake on the final word  
**Combines with:** U-TXT-TYPEFACE-STROBE; U-TXT-BEAT-PUNCH-ZOOM; U-TXT-TEXT-CARD-INTERCUT  
**Sources:** l4cp72um [0.0, 2.0], ttaparvx [0.0, 1.8], b8lmjij9 [0.1, 2.5]

## U-TXT-HEADLINE-MAKES-ROOM: The headline shifts aside to make room for incoming content
*common · 3 clips · max craft 3 · complexity 2 · basis estimated*

**Communicates:** The headline introduces; now here is the detail.  
**Why it works:** Moving rather than removing the headline keeps the topic visible while the layout reorganises, so the eye follows continuity.

**Sequence**
1. headline lands centred
2. headline shrinks and translates to its new anchor
3. content enters into the freed space in sync
4. hold the composed layout

**Timing:** duration_s: 0.7-1.6; pacing: One layout change per scene.  
**Easing:** C.heavy for the headline move; content enters on C.land with ~0.1 s stagger.  
**Motion character:** Coordinated layout motion, no overshoot on the headline.

**Build** (`MakeRoom`; props: headline: ReactNode; content: ReactNode[]; at: frame; anchor: 'top'|'left')
- p = progress(frame, at, 20, C.heavy); headline transform = mix(centreState, anchorState, p)
- content item i enters at at + 6 + i*3 with C.land from the opposite side
- define both states in an aspect table so portrait and landscape differ

**Needs:** Layout for both states per aspect. · **Tools:** remotion  
**Use for:** Explainers, product overviews, title-to-detail transitions.  
**Avoid for:** Single-statement beats.  
**Variations:** cards rise from below; rows slide in from alternate sides; tags count up  
**Combines with:** U-TXT-ANCHORED-PAGING; U-TXT-INLINE-OBJECT-WORD; U-TXT-MOVING-TYPE-TRACK  
**Sources:** 32e02s6s [1.7, 2.4], il615vvw [0.3, 1.9], keltgylt [0.7, 1.5]

## U-TXT-TYPING-EDGE-TRAIL: The newest typed characters carry a transient state, then settle
*occasional · 2 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Live generation: the text is streaming in right now.  
**Why it works:** A moving colour or arc at the typing edge makes the cursor position visible without a cursor and feels fluid instead of mechanical.

**Sequence**
1. characters arrive at a steady fast rate
2. each arrives lifted on an arc and/or tinted accent
3. over ~0.25 s it settles to the baseline and base colour
4. a gradient sweep may run across the finished line

**Timing:** duration_s: ~0.08 per letter or up to 35 chars/s; settle ~0.25 per char; pacing: Continuous while typing.  
**Easing:** Per-character settle on LIB['out.cubic'].  
**Motion character:** Fluid wave riding the edge.

**Build** (`EdgeTrail`; props: text: string; start: frame; cps: number; settleFrames: number; lift: px)
- t_i = start + i*fps/cps; age = frame - t_i; hidden if age < 0
- q = progress(frame, t_i, settleFrames, LIB['out.cubic'])
- y = -lift * sin(PI * (1 - q)) (arc) ; colour = mix(accent, base, q)
- finish: gradient mask sweep across the line over 1 s

**Needs:** Per-character spans. · **Tools:** remotion  
**Use for:** AI products, prompt inputs, chat, generative tools.  
**Avoid for:** Retro typewriter looks.  
**Variations:** trail as a wave below the baseline; trail with blur; multi-stop brand gradient; wave reverses on exit  
**Combines with:** U-TXT-HUMAN-TYPEWRITER; U-TXT-MARK-GROWS-WITH-TYPING; U-TXT-SLOT-REWRITE  
**Sources:** mchc85kr [3.0, 5.5], wp75q110 [0.67, 4.4]

## U-TXT-ANCHORED-PAGING: A fixed anchor stays put while text pages slide through
*occasional · 2 clips · max craft 3 · complexity 2 · basis measured*

**Communicates:** Same frame, next point; continuity across steps.  
**Why it works:** A stable anchor (light, number, frame) gives the eye a home, so sliding pages read as progression rather than scene changes.

**Sequence**
1. anchor established
2. page 1 text in place
3. page slides out sideways as page 2 slides in
4. repeat per point

**Timing:** duration_s: slide 0.4-0.6; 2-3 s per page; pacing: Narration-paced.  
**Easing:** inOut.cubic or C.whip (measured short ease-in-out slide); hard stop for blur whips.  
**Motion character:** Lateral, rhythmic, calm between moves.

**Build** (`AnchoredPages`; props: pages: ReactNode[]; at: frame[]; anchor: ReactNode)
- pages in a horizontal strip; stripX = -W * fractional index from at[] with C.whip over 12 frames
- anchor rendered above the strip, static
- beam variant: radial or trapezoid mask fixed in frame applied to the strip
- number variant: anchor rolls its digit with each page

**Needs:** None. · **Tools:** remotion  
**Use for:** Step-by-step lists, numbered tips, statements in sequence.  
**Avoid for:** One-off titles.  
**Variations:** vertical slide; beam narrows on the punchline; number rolls like a counter  
**Combines with:** U-TXT-HEADLINE-MAKES-ROOM; U-TXT-DIM-TO-INK-WORD-BUILD; U-TXT-ACTIVE-ITEM-LIST  
**Sources:** 46ami9hv [1.37, 1.97], d0vfwkzj [0.0, 6.0]
