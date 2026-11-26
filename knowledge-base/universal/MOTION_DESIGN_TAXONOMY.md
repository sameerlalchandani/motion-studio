# Motion design taxonomy (Layer B)

The controlled vocabulary used to tag the 1,085 clip records (`reference-library/autoae/analysis/vocab.json`), with how often each value was used and what it means. Use these terms when searching `PATTERN_INDEX.json`, tagging new clips or briefing a build.

**How to read the counts (measured).** `Records` = number of clip records carrying the value (all 1,085 records, including 153 variant records, so a near-identical template can count twice; source `_taxonomy_counts.json`). Fields are multi-valued, so columns do not sum to 1,085. `Pattern tags` = how often the value appears in the technique tags of the 1,179 raw pattern instances. Definitions are written for this collection: where a definition states a number, it is measured from the records unless marked otherwise.

## Contents

- [genre](#genre)
- [use_case](#use_case)
- [tone](#tone)
- [depth](#depth)
- [type_kinetic](#type_kinetic)
- [motion_technique](#motion_technique)
- [transition](#transition)
- [camera](#camera)
- [graphics](#graphics)
- [story_role](#story_role)
- [pattern_family](#pattern_family)
- [Emergent tags: proposed new terms](#emergent-tags-proposed-new-terms)
- [Vocabulary hygiene](#vocabulary-hygiene)

## genre

What kind of piece the clip is. Multi-tag; coverage is uneven (science 2 clips, developer 1, real-estate-travel 0).

| Value | Records | Definition |
|---|---:|---|
| `social-creator` | 445 | Short vertical creator content: hooks, captions, presenter cut-outs, stickers. |
| `kinetic-typography` | 304 | Type is the main moving element. |
| `2d-motion-graphics` | 282 | Flat or layered shape animation without a 3D camera. |
| `educational-explainer` | 179 | Teaches a concept step by step; diagrams, paths and labelled builds under narration. |
| `logo-brand-ident` | 156 | Logo reveals, bumpers and brand stings. |
| `saas-software-demo` | 135 | Shows a software product working; redrawn UI, cursor, state changes. |
| `ui-ux-walkthrough` | 127 | Tours an interface or flow screen by screen; cards, taps, feeds. |
| `data-viz-infographic` | 127 | The data is the subject; charts, proportions, labelled numbers. |
| `slideshow-photo-montage` | 88 | Sequenced photos or footage with a frame or carousel system. |
| `business-finance` | 78 | Money, markets, company metrics; charts, counters, coins. |
| `history-documentary` | 76 | Past events and archive material; photos, documents, maps, era cues. |
| `tech-ai-explainer` | 49 | Explains AI, software or technical concepts; UI fragments, prompts, signal metaphors. |
| `3d-motion-product-viz` | 47 | True 3D objects, cameras and lighting; product turntables, depth tours. |
| `cinematic-narrative` | 38 | Film language (camera, light, grade) used to tell a story or set a mood. |
| `personal-intro-portfolio` | 36 | Introduces a person or showcases their work. |
| `product-ad` | 23 | Sells a physical or digital product directly; hero object and claim. |
| `maps-timelines-geo` | 23 | Places, routes and chronology. |
| `abstract-experimental` | 13 | Non-literal form, light or texture studies. |
| `event-promo` | 7 | Announces an event: date, venue, line-up. |
| `ecommerce-retail` | 4 | Retail offers, product grids, prices. |
| `science-engineering` | 2 | Physical mechanisms, experiments, engineering parts (thin coverage). |
| `developer-content` | 1 | Code, terminals and developer tooling (1 clip). |
| `real-estate-travel` | 0 | Property or destination showcase (no clips tagged; candidate for removal). |

## use_case

The job the clip does in a larger video.

| Value | Records | Definition |
|---|---:|---|
| `hook-opener` | 296 | First 1-3 s built to stop the scroll. |
| `title-card` | 282 | Holds a title or headline as the main content. |
| `feature-showcase` | 264 | Presents product features. |
| `list-reveal` | 214 | Reveals items of a list. |
| `intro` | 189 | Opens a longer piece or a section. |
| `logo-reveal` | 163 | Brings the brand mark on. |
| `process-steps` | 131 | Ordered steps of a method. |
| `stat-highlight` | 128 | Makes one number land. |
| `comparison` | 122 | Sets two or more options against each other. |
| `app-demo` | 94 | Shows an app being used. |
| `section-transition` | 92 | Moves between sections or scenes. |
| `outro-cta` | 81 | Closes with an action or end card. |
| `social-post` | 80 | A self-contained social post format. |
| `chart-story` | 74 | A chart that tells a change over time or a split. |
| `announcement` | 67 | News, launch or event announcement. |
| `timeline` | 52 | Events in chronological order. |
| `product-hero` | 32 | Glamour shot of one product. |
| `testimonial-quote` | 28 | A quote or review with its source. |
| `team-intro` | 25 | Introduces people. |
| `lower-third` | 19 | Name or label strip over footage. |
| `map-route` | 14 | A route or locations on a map. |
| `countdown` | 4 | Counts down to a moment (4 uses). |

## tone

The feel. Tone is the strongest predictor of craft in the collection: `premium-luxury` is 40% of craft-4 records vs 1% of craft-1/2; `energetic` falls from 48% (craft 1-2) to 13% (craft 4).

| Value | Records | Definition |
|---|---:|---|
| `energetic` | 397 | Fast cadence, many beats, motion blur, punchy arrivals. |
| `playful` | 320 | Bounce, character, rounded shapes, jokes. |
| `techy-futuristic` | 313 | Dark grounds, glow, hairlines, HUD and code cues. |
| `minimal-editorial` | 297 | Few elements, typographic hierarchy, print-like restraint. |
| `dramatic-cinematic` | 188 | Contrast lighting, camera moves, grade. |
| `bold-loud` | 169 | Oversized type, saturated colour, hard hits. |
| `calm` | 141 | Slow eases, long holds, little secondary motion. |
| `corporate-clean` | 120 | Neutral palette, grid layouts, safe eases. |
| `retro-nostalgic` | 110 | Film grain, period type, stepped motion, paper. |
| `warm-friendly` | 81 | Warm palette, soft shapes, human cues. |
| `premium-luxury` | 59 | Restrained palette, slow light, generous space; strongly over-represented at craft 4. |
| `urgent` | 32 | Alarm colour, countdowns, fast cuts. |

## depth

Spatial treatment of the whole clip (single value).

| Value | Records | Definition |
|---|---:|---|
| `layered-2.5d` | 480 | Flat layers separated in z with parallax, shadows or blur. |
| `flat-2d` | 370 | Shapes on one plane; no perspective or parallax. |
| `true-3d` | 100 | Real 3D geometry, camera and lighting. |
| `mixed` | 9 | Switches between depth modes within the clip. |

## type_kinetic

How type moves. `other:` values listed here were used 1-12 times; the ones used 3+ times are folded into proposals below.

| Value | Records | Pattern tags | Definition |
|---|---:|---:|---|
| `blur-in` | 259 | 23 | Text resolves from blur (and usually opacity); the most common entrance. |
| `static` | 249 | 1 | Type is present but not animated. |
| `typewriter` | 208 | 43 | Characters appear left to right, often with a caret. |
| `scale-pop` | 184 | 32 | Text pops in from small or large scale. |
| `slide-in` | 157 | 17 | Text translates in from an edge or offset. |
| `word-by-word` | 112 | 29 | Words appear one at a time in reading order. |
| `swap-replace` | 110 | 43 | A word in place is replaced by another. |
| `letter-stagger` | 80 | 19 | Letters enter with a per-letter offset. |
| `highlight-box` | 48 | 25 | A box or marker forms behind a word. |
| `counter-roll` | 39 | 25 | Digits roll or count to a value. |
| `kinetic-stack` | 35 | 23 | Lines stack with changing size and weight. |
| `underline-draw` | 25 | 10 | A stroke draws under a word. |
| `scramble-decode` | 20 | 11 | Characters cycle randomly then lock. |
| `split-reveal` | 20 | 7 | Text revealed by a split or cut line. |
| `3d-extrude-flip` | 16 | 2 | Extruded 3D type flips or rotates in. |
| `text-on-path` | 12 | 9 | Type travels along a curve or ring. |
| `stretch-squash` | 10 | 4 | Glyphs deform elastically on arrival. |
| `outline-to-fill` | 9 | 3 | Glyph outline draws, then fills. |
| `line-mask-rise` | 4 | 1 | Each line rises from behind a mask edge (Layer A staple; only 4 clips here). |

`other:` on this axis: 34 distinct values, 53 uses. Most used: `baseline-settle` 12, `pixelate-to-sharp` 3, `neon-flicker` 3, `tracking-in` 2, `letter-colour-flicker` 2, `handwrite-on` 2, `lens-magnify` 2, `wake-mask-reveal` 1.

## motion_technique

Movement mechanics, independent of subject.

| Value | Records | Pattern tags | Definition |
|---|---:|---:|---|
| `ease-out-entrance` | 495 | 128 | Fast start, long settle into rest; the default entrance. |
| `stagger-cascade` | 360 | 221 | Siblings start with a fixed offset. |
| `path-draw-stroke` | 234 | 202 | A stroke draws along its path (trim path). |
| `trail-motion-blur` | 227 | 86 | Directional blur or trail behind fast motion. |
| `scale-burst` | 226 | 104 | Rapid scale up from a point, often with rings or rays. |
| `glow-pulse` | 159 | 61 | Brightness or glow pulses. |
| `continuous-loop` | 109 | 48 | Seamless cycle with no end state. |
| `parallax-layers` | 89 | 53 | Layers move at depth-scaled rates. |
| `orbit-rotation` | 77 | 55 | Rotation around a centre or on an orbit. |
| `mask-reveal` | 71 | 54 | Content uncovered by a moving matte. |
| `physics-drop` | 64 | 49 | Falls under gravity and lands. |
| `collage-pop` | 64 | 49 | Cut-outs pop on like stickers. |
| `cursor-click-sim` | 62 | 44 | Simulated cursor or tap drives the action. |
| `spring-overshoot` | 60 | 32 | Passes its rest value and springs back. |
| `card-flip` | 56 | 44 | A card rotates on an axis to show another face. |
| `light-sweep` | 52 | 36 | A highlight passes across a surface. |
| `shape-morph` | 46 | 44 | One shape interpolates into another. |
| `elastic-bounce` | 41 | 25 | Repeated decaying bounces on landing. |
| `follow-through-overlap` | 39 | 26 | Parts finish at different times; trailing parts lag. |
| `particle-burst` | 38 | 31 | Many small particles emitted at once. |
| `carousel-wheel` | 36 | 31 | Items on a rotating wheel or cylinder. |
| `reveal-by-shape-wipe` | 31 | 17 | A geometric shape wipes content on. |
| `device-mockup-scroll` | 25 | 11 | Content scrolls inside a device or window. |
| `grid-tile-cascade` | 21 | 18 | A grid of tiles appears or flips in sequence. |
| `hand-gesture-prop` | 16 | 16 | A hand or prop performs the action. |
| `squash-stretch` | 13 | 4 | Volume-preserving deformation with speed or impact. |
| `anticipation` | 12 | 17 | A small counter-move before the main move. |
| `liquid-blob` | 12 | 8 | Metaball or fluid shapes. |
| `ribbon-flow` | 11 | 8 | A ribbon or band sweeps through the frame. |

`other:` on this axis: 113 distinct values, 182 uses. Most used: `stop-motion-stepping` 18, `paint-boil-jitter` 9, `frame-stepping` 9, `stop-motion-jitter` 6, `animated-on-twos` 6, `stepped-frame-rate` 5, `crack-split` 4, `frame-jitter` 3.

## transition

How one scene hands to the next. On this axis the Records column counts logged transitions, not clips (a clip can log several). Durations below are medians of every logged transition of that type (mostly estimated; measured n in brackets where it exists).

| Value | Records | Pattern tags | Median duration | Definition |
|---|---:|---:|---|---|
| `hard-cut` | 184 | 10 | 0 (166 measured) | Instant change; measured median 0 s. |
| `zoom-through` | 138 | 33 | 0.40 s (28 measured, 0.30) | Camera zooms into an element into the next scene. |
| `push-slide` | 113 | 21 | 0.50 s | New scene pushes the old one out along an axis. |
| `whip-pan` | 74 | 18 | 0.40 s (14 measured, 0.30) | Fast blurred pan to the next scene. |
| `element-carry-over` | 50 | 52 | 0.50 s | An element persists and carries into the next scene. |
| `blur-transition` | 45 | 9 | 0.40 s | Blur peaks at the change. |
| `dissolve-crossfade` | 35 | 3 | 0.30 s | Opacity blend between scenes. |
| `flash-white` | 34 | 6 | 0.30 s (5 measured, 0.10) | Brief white or bright frame at the change. |
| `morph` | 27 | 3 | 0.70 s (8 measured, 0.60) | Elements of one scene become elements of the next. |
| `glitch` | 20 | 8 | 0.30 s | Digital distortion at the change. |
| `rotate-3d-cube` | 13 | 1 | 0.50 s | Scenes on faces of a rotating cube. |
| `shape-wipe` | 12 | 3 | 0.60 s | A shape grows or travels to replace the frame. |
| `split-panels` | 11 | 8 | 0.70 s | Frame splits into panels that slide. |
| `match-cut` | 10 | 6 | 0 (8 measured) | Cut that aligns shape, position or motion across scenes. |
| `iris-circle` | 10 | 6 | 0.47 s | Circular iris opens or closes. |
| `mask-wipe` | 9 | 1 | 0.40 s | Matte edge wipes the new scene on. |
| `pixel-tile` | 7 | 3 | n<10 | Change through a pixel or tile grid. |
| `page-flip` | 6 | 2 | n<10 | Page turns or peels. |
| `none` | 6 | 0 | n<10 | Single continuous shot; no transition. |
| `ink-liquid` | 1 | 0 | n<10 | Organic ink or liquid matte. |

`other:` on this axis: 29 distinct values, 45 uses. Most used: `pull-back-reveal` 7, `snap-reframe` 7, `card-shuffle` 2, `letter-burst` 2, `camera-reframe` 2, `shatter` 2, `glass-shatter` 1, `colour-regrade` 1.

## camera

Virtual camera moves across the clip.

| Value | Records | Pattern tags | Definition |
|---|---:|---:|---|
| `static` | 514 | 1 | Locked frame. |
| `push-in` | 188 | 24 | Camera moves or scales toward the subject. |
| `pull-out` | 171 | 38 | Camera moves or scales away. |
| `pan` | 154 | 15 | Horizontal reframing across the world. |
| `tilt` | 63 | 5 | Vertical reframing. |
| `follow` | 45 | 11 | Camera tracks a moving subject. |
| `zoom-snap` | 43 | 16 | Abrupt scale jump, sometimes stepped. |
| `dolly-3d` | 38 | 16 | Camera translates through 3D space. |
| `rack-focus` | 37 | 17 | Focus shifts between depth planes. |
| `dutch-roll` | 34 | 7 | Camera rolls off-horizontal. |
| `orbit` | 29 | 4 | Camera circles the subject. |
| `shake` | 25 | 4 | Noise or impact shake. |
| `z-space-flythrough` | 8 | 5 | Fly forward through layers in depth. |

## graphics

Element types on screen.

| Value | Records | Definition |
|---|---:|---|
| `logo` | 256 | Brand mark or wordmark. |
| `video-footage-frames` | 203 | Live footage inside frames or full-bleed. |
| `geometric-shapes` | 197 | Primitive shapes as design elements. |
| `photo-frames` | 194 | Photos in frames or cards. |
| `illustration-character` | 143 | Drawn characters or scenes. |
| `icons` | 137 | Pictograms. |
| `ui-cards` | 137 | Generic interface cards. |
| `grid-background` | 88 | Visible grid ground. |
| `arrows-callouts` | 78 | Arrows, leader lines, callout boxes. |
| `social-ui` | 76 | Social platform elements (likes, profiles, posts). |
| `3d-object` | 73 | Rendered 3D object. |
| `flow-diagram` | 68 | Boxes and connectors showing a process. |
| `hand-drawn-doodle` | 67 | Scribbles and hand-drawn marks. |
| `counter-number` | 59 | Animated number as a graphic. |
| `line-chart` | 46 | A line encodes a series. |
| `search-bar` | 43 | Search or prompt field. |
| `timeline` | 35 | Time axis with events. |
| `app-screen` | 35 | Full app screen. |
| `bar-chart` | 33 | Bars encode values. |
| `gradient-blob` | 33 | Soft gradient shapes. |
| `coin-badge` | 31 | Coins, badges, medals. |
| `network-graph` | 29 | Nodes and edges. |
| `browser-window` | 28 | Browser chrome around content. |
| `kpi-card` | 22 | Card holding a metric and label. |
| `progress-ring` | 21 | Circular progress meter. |
| `phone-mockup` | 21 | Phone device frame. |
| `pie-donut` | 14 | Circular share chart. |
| `chat-bubbles` | 14 | Message bubbles. |
| `map` | 13 | Geographic map. |
| `laptop-mockup` | 11 | Laptop device frame. |
| `notification` | 8 | Toast or push notification. |
| `table` | 3 | Rows and columns (3 clips). |

`other:` on this axis: 36 distinct values, 66 uses. Most used: `cursor` 11, `person-cutout` 4, `hand-cutout` 4, `tv-mockup` 3, `photo-cutout-person` 3, `newspaper-prop` 2, `pushpin-string` 2, `system-dialog` 2.

## story_role

The narrative function of a beat (from `story.structure`).

| Value | Records | Definition |
|---|---:|---|
| `setup` | 571 | Establishes the subject or premise. |
| `reveal` | 375 | Shows something withheld. |
| `hook` | 285 | Grabs attention before context. |
| `explanation` | 257 | Shows how something works. |
| `payoff` | 203 | Resolves the setup. |
| `emphasis` | 178 | Stresses a point already made. |
| `ending` | 142 | Closes the piece. |
| `proof` | 87 | Evidence: numbers, results, testimonials. |
| `comparison` | 70 | Contrasts options. |
| `cta` | 65 | Asks for an action. |
| `loop` | 40 | Ends where it began for seamless replay. |
| `problem` | 31 | Names a pain or conflict. |

## pattern_family

Families group the 395 canonical patterns (`PATTERN_INDEX.json`). Instances = raw pattern instances merged into the family; signature = patterns with max craft 4, or 5+ clips at craft 3+.

| Family | Patterns | Signature | Instances | Definition |
|---|---:|---:|---:|---|
| `TXT` | 45 | 20 | 192 | Kinetic and stage typography. |
| `OBJ` | 34 | 2 | 77 | Object motion, props, 3D objects. |
| `UI` | 41 | 11 | 141 | Interfaces, app screens, cards, cursors. |
| `DIA` | 32 | 4 | 86 | Diagrams, flows, visual metaphors. |
| `DATA` | 38 | 3 | 96 | Charts, counters, data stories. |
| `TRN` | 28 | 9 | 102 | Transitions. |
| `CAM` | 34 | 9 | 134 | Camera moves and 2.5D/3D camera. |
| `FX` | 29 | 2 | 59 | Light, particles, texture, stepped looks. |
| `COMP` | 45 | 6 | 140 | Composition and layout systems. |
| `LOGO` | 37 | 6 | 93 | Logo reveals and brand idents. |
| `STORY` | 23 | 3 | 37 | Narrative and pacing devices. |
| `MAP` | 9 | 0 | 10 | Maps, routes, geographic storytelling. |

## Emergent tags: proposed new terms

Analysts used `other:<term>` when no vocab value fitted. Below, every emergent tag used **3 or more times** (counted across all record axes and pattern tags combined, so one clip can contribute twice) is grouped with its synonyms into one proposed term. Synonyms used fewer than 3 times are listed so they can be remapped too. Proposals, not yet in `vocab.json`.

| Proposed term | Axis | Uses (3+ tags) | Merges (3+ uses) | Also remap (<3) | Definition | Example patterns |
|---|---|---:|---|---|---|---|
| `stepped-frame-rate` | motion_technique | 59 | stop-motion-stepping (20), frame-stepping (11), stop-motion-jitter (10), animated-on-twos (8), stepped-frame-rate (7), frame-jitter (3) | stepped-on-twos (2), stepped-posterized-motion (2), on-twos-stepping (1), stepped-timing (1) | Motion held for 2+ frames per pose (on twos or threes), sometimes with per-step positional jitter; reads as handmade or stop-motion. | U-FX-ON-TWOS-BOIL, U-COMP-STEPPED-TIME-COLLAGE |
| `texture-boil` | motion_technique | 21 | paint-boil-jitter (10), texture-boil (4), line-boil (4), frame-boil (3) | stop-motion-boil (2), boiling-outline (2) | Outlines or textures redrawn each step so even held elements shimmer. Separate from stepping: boil can run at full frame rate on a still element. | U-FX-SETTLING-BOIL, U-FX-ON-TWOS-BOIL |
| `pixel-resolve` | motion_technique | 16 | pixelate-to-sharp (6), pixel-flicker-build (4), pixelate-reveal (3), noise-dissolve-in (3) | mosaic-resolve (2), dot-matrix-resolve (2), pixelate-resolve (1), pixel-block-sweep (2), pixel-block-dissolve (1) | Content resolves from pixel blocks, dot matrix or noise to sharp, usually in steps. | U-LOGO-PIXEL-MOSAIC-RESOLVE, U-FX-DOT-MATRIX-RESOLVE, U-TRN-DOT-BLOOM-REVEAL |
| `baseline-settle` | type_kinetic | 13 | baseline-settle (13) | skew-to-level (2), baseline-wobble (1), wave-distort-settle (1) | Letters or words land off the baseline (offset, skewed, wavy) and settle level. | U-TXT-SETTLE-INTO-ALIGNMENT |
| `pull-back-reveal` | transition | 12 | pull-back-reveal (12) | close-to-wide-reveal (2), withheld-wide (1) | Close framing withheld, then a pull-back reveals the context as the scene change. Overlaps camera pull-out; keep as a transition and story device. | U-CAM-CLOSE-TO-CONTEXT-PULLBACK, U-STORY-PULL-BACK-TO-WHOLE |
| `cursor` | graphics | 11 | cursor (11) | - | Pointer or caret drawn as a graphic element. | U-UI-CURSOR-CLICK-STATE-FLIP |
| `photo-cutout` | graphics | 11 | person-cutout (4), hand-cutout (4), photo-cutout-person (3) | statue-cutout (1), cutout-collage (1), halftone-cutout (1) | Photographic cut-outs of people, hands or objects (often halftone or with a white sticker edge). | U-COMP-MONO-CUTOUT-ONE-ACCENT, U-STORY-LITERAL-METAPHOR-FIGURES |
| `perspective-tilt-settle` | motion_technique | 11 | 3d-tilt-settle (5), plane-tilt-up (3), perspective-tilt (3) | perspective-settle (1), 3d-screen-tilt (1), perspective-tilt-cards (1), tilt-back-to-floor (1), perspective-float (1) | A flat card or page tilts into perspective, or settles from perspective to flat. | U-UI-TILT-SETTLES-AS-CONTENT-FILLS, U-TRN-PLANE-TILT-HANDOFF |
| `reframe-cut` | transition | 10 | snap-reframe (7), camera-reframe (3) | camera-swing (1) | Same scene, camera snaps to a new framing; a cut without new content. | U-CAM-REFRAME-MAKE-ROOM, U-DATA-CUT-REFRAME-DETAIL |
| `crack-shatter` | motion_technique | 8 | crack-split (8) | shatter (2), reverse-shatter (2), slice-split (2), shard-split (1), glass-shatter (1), split-break (1) | An element cracks, slices or shatters into pieces (or reassembles in reverse). | U-LOGO-CRACK-OPEN-REVEAL, U-FX-TELEGRAPHED-SHATTER |
| `state-tint` | motion_technique | 7 | colour-tint-flag (4), active-tint (3) | verdict-tint (1), value-color-shift (1), progress-colour-shift (1), colour-sweep (2) | Colour change that marks a state or verdict (active, flagged, good/bad, progress). | U-DATA-VERDICT-TINT, U-FX-COLOUR-RECAST, U-COMP-ACCENT-AMONG-IDENTICALS |
| `tracking-animate` | type_kinetic | 6 | tracking-in (3), tracking-collapse (3) | gap-close (2) | Letter or word spacing animates (opens in, collapses, gap closes) as the text lands. | U-TXT-TRACKING-COLLAPSE |
| `lens-magnify` | motion_technique | 6 | lens-magnify (6) | positional-magnify (2), lens-bulge (1), lens-refraction-settle (2) | A lens or proximity field magnifies or refracts what passes under it. | U-TXT-PROBE-PASS, U-COMP-POSITIONAL-MAGNIFY |
| `replacement-swap` | motion_technique | 6 | stop-motion-swap (3), pose-swap (3) | expression-swap (1), rapid-variant-swap (2), rapid-swap-montage (1) | Pose, expression or variant swapped by replacement (stop-motion style) rather than interpolated. | U-OBJ-RAPID-VARIANT-CYCLE, U-STORY-SUBJECT-SWAP-STUTTER |
| `neon-flicker` | type_kinetic | 5 | neon-flicker (5) | letter-colour-flicker (2) | Type or strokes flicker on like a neon tube. | U-TXT-LIGHT-IGNITION, U-FX-TEXT-POWER-ON |
| `build-unbuild` | motion_technique | 5 | symmetric-build-unbuild (5) | - | An element assembles, holds and leaves by reversing its own build. | U-UI-READING-ORDER-ASSEMBLY |
| `paper-physics` | motion_technique | 4 | sticker-peel (4) | paper-tear (2), paper-unfold (2), paper-bend (2) | Paper behaviour: peel, tear, fold, bend, curl. | U-TRN-PEEL-AWAY, U-OBJ-PAPER-FALL-SETTLE |
| `frame-breakout` | motion_technique | 4 | out-of-bounds-pop (4) | - | Subject pops out of its own frame or card boundary. | U-COMP-FRAME-BREAKOUT |
| `layout-reflow` | motion_technique | 4 | layout-reflow (4) | - | The same items rearrange into a new formation. | U-COMP-FORMATION-REFLOW, U-COMP-CLEAR-A-LANE |
| `font-cycle` | type_kinetic | 4 | font-cycling (4) | - | One word or slot cycles through typefaces. | U-TXT-TYPEFACE-STROBE |
| `path-follow` | camera | 4 | camera-follow-path (4) | follow-cam-on-stroke (2), follow-the-string (2), follow-path (2), follow-the-typing (2), camera-follow-tip (1), camera-follow-type (1), camera-follow-data (1), camera-follow-highlight (1), follow-cam (1), caret-follow-pan (1) | Camera locked to a moving tip (stroke, string, caret, data head). Proposed as a sub-term of follow. | U-CAM-RIDE-DRAW-TIP-REVEAL, U-UI-CAMERA-RIDES-THE-CARET |
| `colour-isolation` | motion_technique | 3 | colour-drain (3) | selective-colour (1), colour-isolation (1) | Everything drains to grey except the subject (or the subject drains to signal it is past). | U-STORY-ODD-ONE-OUT-IN-CROWD, U-FX-COLOUR-RECAST |
| `waypoint-tour` | camera | 3 | camera-tour (3) | rostrum-camera (2), flat-lay-camera-tour (1), tabletop-camera (1) | Camera visits fixed stops in a large layout or set (rostrum, flat lay, tabletop). | U-CAM-EASED-TOUR-THEN-OVERVIEW, U-CAM-ROSTRUM-DOCUMENT |
| `dial-labels` | type_kinetic | 3 | radial-dial-labels (3) | orbit-labels (1), arc-list-scroll (2) | Labels arranged on a dial or arc that rotates to bring the current one into position. | U-TXT-ORBIT-LABELS |
| `progress-fill` | motion_technique | 3 | progress-fill-label (3) | progress-fill (2), area-fill-flood (2), radial-sweep-fill (1), split-bar-fill (1) | A bar, area or ring fills to show progress, often carrying its label. | U-UI-PROGRESS-FILL-AS-CUE, U-DATA-COUNTER-LOCKED-FILL |
| `distortion-warp` | transition | 3 | twirl-distort (3) | radial-zoom-blur (2), datamosh-glitch (1) | Whole-frame twirl, radial zoom blur or similar warp that peaks at the cut. | U-TRN-DISTORTION-PEAK-CUT |
| `organic-matte (extend ink-liquid)` | transition | 3 | burn-away (3) | film-burn-leak (1) | Rename ink-liquid to cover burn-away and similar organic edges. | U-TRN-ORGANIC-MATTE-SPREAD |
| `screen-mockup` | graphics | 3 | tv-mockup (3) | retro-computer-mockup (2), monitor-mockup (1) | Generalise device mockups beyond phone/laptop: TV, monitor, retro computer. | U-CAM-PULLBACK-INTO-SCREEN |
| `pin-and-string` | graphics | 3 | pushpin-string (3) | evidence-board (2), string-network (1) | Pushpins and string linking items on a board. | U-DIA-EVIDENCE-BOARD, U-MAP-SLOPED-STRING-THEN-LATER |
| `card-shuffle` | motion_technique | 3 | card-shuffle (3) | z-push-card-shuffle (2), fan-spread-stack (1), card-fan-spread (1) | A stack reorders: a card moves to the front by z-push or fan. | U-COMP-FAN-STACK-SHUFFLE |
| `background-recede` | motion_technique | 3 | backdrop-blur-recede (3) | depth-of-field-blur (2), focus-blur-isolate (1), dim-to-background (1) | The backdrop scales back, blurs or dims so the foreground can speak. | U-COMP-BACKDROP-RECEDE, U-LOGO-BACKDROP-DEMOTES-ON-ARRIVAL |

The 31 proposals absorb all 50 emergent tags used 3+ times (257 uses).

**Priority.** Add `stepped-frame-rate` (59 uses across 6 synonyms, the largest gap in the vocab), `texture-boil` (21), `pixel-resolve` (16), `baseline-settle` (13), `pull-back-reveal` (12) and `cursor` (11) first. Keep stepping and boil separate: a held logo can boil without stepping, and a stepped move can be clean.

## Vocabulary hygiene

Problems found while counting (measured from `_taxonomy_counts.json` and `vocab.json`):

- **Same idea, two spellings across axes:** `type_kinetic: stretch-squash` (10) vs `motion_technique: squash-stretch` (13). Pick one name.
- **Overlapping pairs that analysts used interchangeably:** `scale-pop` (type) vs `scale-burst` (motion); `spring-overshoot` (60) vs `elastic-bounce` (41); `zoom-snap` (camera) vs `zoom-through` (transition). Define the boundary: overshoot = one pass beyond rest; elastic = several decaying bounces; zoom-snap = scale jump inside a shot; zoom-through = the change of scene.
- **`element-carry-over` is used as a technique** (52 pattern tags) although it lives on the transition axis. Either add it to `motion_technique` or tag patterns with `transition` explicitly.
- **Values with almost no use:** `real-estate-travel` (0), `developer-content` (1), `science-engineering` (2), `countdown` (4), `line-mask-rise` (4), `table` (3). Keep the genres (they are gaps in the collection, not in the world) but say so in briefs; `line-mask-rise` is Layer A's signature entrance and is rare in Layer B, which is a real style difference.
- **`static` on `type_kinetic`** (249) mixes "type present but unanimated" with "type moves only with its container". Consider `static` vs `carried`.
- **Theme is free text** (`visual.theme` has 7 spellings of "mid"). Constrain it to `dark | light | mid | mixed`; the records show the split matters (dark is 80% of craft 1-2 vs 47% of craft 4).
- **Pattern tags mix axes** (camera moves, graphics and transitions appear as technique tags, e.g. `pull-out` 38, `hand-drawn-doodle` 4). Fine for search, but filter by axis before counting.
