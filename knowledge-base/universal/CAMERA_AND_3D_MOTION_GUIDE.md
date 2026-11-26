# Camera and 3D motion guide (Layer B)

When to move the camera, how far into depth to go, and how to build it with the engine. Evidence: 1,085 clips, of which 959 records carry `camera_3d` and `visual.depth` fields (the other 126 are variant stubs). Clips are 720p template previews, 30 fps (1,051 clips), median length 6.0 s.

Sourcing labels: **observed (n clips)** = counted from records or pattern sources; **measured** = computed from `reference-library/autoae/data/<code>.json` optical flow (`net_pan` is summed mean flow in px on a 192 px-wide proxy, so 192 = one frame width; `net_zoom` is summed divergence, positive = expanding); **craft guidance** = not from the collection.

Layer A (`knowledge-base/3d-animation-guide.md`) covers one vertical VO-explainer house style: dive durations, photoreal Tier C plates. This guide is genre-spread and asks a different question: when does camera movement or depth earn its cost?

---

## 1. How much the camera moves

| Move tag | Clips (of 959) | Mean craft | Measured check |
|---|---|---|---|
| no move at all | 475 (50%) | 2.22 | net zoom median −0.45, net pan median 6 px (~3% of width) |
| push-in | 188 | 2.56 | net zoom positive in 63%, median +2.1 |
| pull-out | 171 | 2.51 | net zoom negative in 73%, median −6.5 |
| pan | 154 | 2.57 | net pan median 28 px (~15% of width), p90 122 px (~63%) |
| tilt | 63 | 2.52 | net pan median 33 px |
| follow | 45 | 2.67 | net pan median 23 px |
| zoom-snap | 43 | 2.42 | |
| dolly-3d | 38 | 2.89 | |
| rack-focus | 37 | 2.59 | |
| dutch-roll | 34 | 2.79 | |
| orbit | 29 | 2.55 | |
| shake | 25 | 2.24 | |
| z-space-flythrough | 8 | | |

What this says (observed + measured):
- **Half the collection never moves the camera.** Static is a legitimate default for type, logos and single-idea cards.
- **Pull-outs are the bigger move.** Their measured zoom is about 3× a push-in's. Push-ins are mostly slow drifts; pull-outs are reveals.
- **Camera movement tracks craft, but it doesn't cause it.** Craft ≥3 rate: 25% with no move, 44% with one, 50% with two, 70% with three or more (959 clips). The 15 craft-4 clips include three fully static ones (`84c8v7gg`, `n6ps31au`, `phf7yt5z`). The better clips move the camera for a reason.
- Moves come in pairs: pan + push-in (54), pan + pull-out (54), push-in + pull-out (36), follow + pull-out (26). The typical grammar is to travel, then change scale.

**Decision rule (craft guidance, consistent with the above).** Move the camera only when the move carries information:
1. **Reveal:** the frame withholds context, then gives it (pull-back family).
2. **Relate:** the path between two things is the point (tours along connectors).
3. **Follow:** something is being made and the camera stays with the newest part.
4. **Emphasise:** a push or punch says "this one".

If none applies, hold still and let the content move. A camera that only "breathes" (`CameraRig breath`, 1–3 px) is texture, not a move.

---

## 2. Depth modes: flat, 2.5D, 3D

| Mode | Clips | Craft ≥3 | What it costs | Earns it when |
|---|---|---|---|---|
| flat-2d | 370 | 25% | nothing | type, charts, diagrams, data: anything read flat (data-viz 61% flat, educational 55%) |
| layered-2.5d | 480 | 44% | layer planning, overscan | most genres; the default for social, SaaS, documentary, product ads |
| true-3d | 100 | 58% | R3F scene, lighting, render time | the object itself is the subject (3D product viz 81% true-3d), or a space has to be travelled through |
| mixed | 9 | 67% | both | a 3D hero with flat UI or type on top |

(observed, 959 clips)

**The 3D camera matters more than 3D lighting.** Of the 100 true-3D clips, 39 are flat or unlit planes moved by a perspective camera ("flat cards", "unlit footage planes"), and 50 have lit materials. Craft ≥3 rate: 64% for the planes, 60% for the lit ones (measured from records). Cards in perspective space under a moving camera score as well as shaded objects.

Rules (craft guidance built on that):
- Start with 2.5D. Go to true 3D only if the subject needs volume (a device that turns, a product, a sculpted mark) or the camera has to pass *between* things (`U-CAM-PLUNGE-THROUGH-CROWD-TO-ONE`, `U-CAM-DEPTH-WAYPOINT-TOUR`).
- Text that must be read stays near frame-parallel. Perspective tilts over ~35° make dense text unreadable. Several patterns list "reading" under `unsuitable_for` (`U-CAM-CYLINDER-CAROUSEL`, `U-CAM-TILTED-SCREEN-DRIFT`, `U-CAM-FLAT-TO-PERSPECTIVE-SWING`).
- One depth mode per scene. Mixed works when the 3D layer and the flat layer have separate jobs: the hero object in 3D, the labels flat.

| Mode | Engine path |
|---|---|
| flat | a `transform` on a world wrapper, keyed with `tween()` / `progress()` from `engine/src/lib/motion.ts` |
| 2.5D, cheap | `space/ParallaxLayers`: 2D transforms only, layer speed ∝ 1/depth, same `RigKey` keys |
| 2.5D, real perspective | `space/CameraRig`: preserve-3d world with x, y, z, tilt, orbit, roll. `perspective` defaults to 1.6 × frame width; smaller values give stronger depth |
| 3D | `engine/src/three/Studio.tsx` (lit transparent `ThreeCanvas`) plus your geometry, or `Phone3D` for a device hero |

---

## 3. Move families with numbers

Durations come from pattern sources (observed). Eases are `motion.ts` names (`C.*` character curves, `LIB` names via `curve()`).

### Reveals: pull-back family
| Pattern | Clips | Duration | Ease |
|---|---|---|---|
| `U-CAM-CLOSE-TO-CONTEXT-PULLBACK` | 8, max craft 4 | 0.3–2.0 s, often the first second | `out.expo` or `C.land`: most of the scale change happens early |
| `U-CAM-ONE-OF-MANY-PULLBACK` | 4 | 0.8–1.7 s, after the hero has been read | `C.heavy`; tilt in the last third with `C.drift` |
| `U-CAM-PULLBACK-INTO-SCREEN` | 2 | 1.4–2.3 s, then drift | `C.heavy` → `C.drift` |
| `U-CAM-PULLOUT-KEEPS-PACE` | 2 | 1.8–3 s, fastest at the end | scale fitted to the growing tip, `ramp.speedUp` |

### Tours: follow-cams and hops
| Pattern | Clips | Duration | Ease |
|---|---|---|---|
| `U-CAM-CONNECTOR-HOP-NODE-TOUR` | 12, max craft 4 | legs 0.5–1.5 s, holds 0.6–1.5 s, pull-back 0.5–1.6 s | `C.heavy` per leg |
| `U-CAM-RIDE-DRAW-TIP-REVEAL` | 10 | 0.5–1.5 s per step; pull-out 0.4–1.0 s; overview held ≥1 s | tip `C.drift` or linear; pull-out `C.heavy` |
| `U-CAM-BUILD-FOLLOW-THEN-PULLOUT` | 6 | 0.3–1.5 s per item; pull-back 0.5–1.2 s | steps `inOut.cubic`; camera arrives ~4 f before the item |
| `U-CAM-EASED-TOUR-THEN-OVERVIEW` | 5 | legs 0.8–2.5 s, holds 0.5–1.5 s | `C.heavy`, slower final |
| `U-CAM-WHIP-HOP-TOUR` | 5 | whips 0.15–0.5 s, holds 0.5–1 s | `C.whip`, blur = velocity |
| `U-CAM-SNAP-CUT-TOUR` | 5 | 0.45–1.0 s per crop | 0–2 f snaps |
| `U-CAM-FOLLOW-UI-ACTION` | 2 | 0.3 s push, 1.5 s glides | `C.heavy` plus `drag()` lag |

### Dives
| Pattern | Clips | Duration | Ease |
|---|---|---|---|
| `U-CAM-DIVE-TO-DETAIL-RETURN` | 6 | dive 0.1–0.9 s, hold 1–2 s, return 0.3–2 s | dive `C.whip` / `in.expo`, return `C.heavy` |
| `U-CAM-ZOOM-THROUGH-PORTAL` | 2 | 0.5–1.5 s | `in.expo`, scale past 20× in 2D |
| `U-CAM-PLUNGE-THROUGH-CROWD-TO-ONE` | 3 | 1–3 s, plunge ~1 s, hard stop | `in.expo` → `out.expo` over 4–6 f |

### Depth and rotation
| Pattern | Clips | Duration | Ease |
|---|---|---|---|
| `U-CAM-LATERAL-TRUCK-PARALLAX` | 4 | 0.5–2 s per truck | `C.heavy` |
| `U-CAM-DEPTH-WAYPOINT-TOUR` | 4 | 0.8–1.5 s moves, 1.2–2 s holds | `C.heavy` |
| `U-CAM-CYLINDER-CAROUSEL` | 5 | ~4 s per revolution | linear |
| `U-CAM-SPIN-DOWN-TO-PICK` | 2 | 3–9 s, long deceleration tail | `out.expo` solved to land the target |
| `U-CAM-TILTED-SCREEN-DRIFT` | 4 | 3–6 s continuous | arrival `out.expo` ~0.4 s, then `C.drift` |
| `U-CAM-FLAT-TO-PERSPECTIVE-SWING` | 3 | tip 0.15–1.2 s, then drift | `C.land` → linear |
| `U-CAM-ROSTRUM-DOCUMENT` | 4 | 1.2–2 s per move, roll 2–8° | `inOut.sine` / `C.drift` |
| `U-CAM-FLAT-LAY-TOUR` | 4 | 0.8–2 s glides, ~2–3 s stops | `C.heavy` |

### Texture moves (use sparingly)
| Pattern | Clips | Numbers |
|---|---|---|
| `U-CAM-RACK-FOCUS-ARRIVAL` | 2 | 0.2 s snap to 1.5 s ease |
| `U-CAM-HANDHELD-NOISE` | 2 | 2–4 Hz, a few px, decay ~0.35 s |
| `U-CAM-IMPACT-JOLT` | 1 | ~1.1 s exponential decay, on the hit |
| `U-CAM-STEPPED-PUNCH-ZOOM` | 2 | ~0.25 s between hard jumps |

**Timing anchors (measured, all 1,085 clips).** Median hold (flow below threshold for ≥0.5 s) is 1.06 s (p25 0.70, p75 1.93). The median gap between motion onsets is 1.96 s. 603 clips end on a held frame, median 1.83 s. So a move, a ~1 s read, then the next move, about every 2 s. End on a hold of 1–2 s.

---

## 4. Follow-cams and pull-back reveals

Rules (patterns cited are observed; numbers marked craft are not):
- **The camera arrives first.** Key the camera to each item 4 f before it enters (`U-CAM-BUILD-FOLLOW-THEN-PULLOUT`), or a few frames before the action (`U-CAM-FOLLOW-UI-ACTION`). If content lands before the camera, it reads as a chase.
- **The tip sits slightly behind centre** in the direction of travel (`U-CAM-RIDE-DRAW-TIP-REVEAL` layout), so the frame shows where the line is going.
- **Lag sells an operator.** Lock exactly for mechanical rides. For caret or cursor follows, add `drag(frame, start, parentDur, lagPx)`.
- **Withhold, then pay off.** Start 2.5–4× tight (tip ride) or 6–12× for a macro opening (`U-CAM-CLOSE-TO-CONTEXT-PULLBACK` recipe `fromScale`). The pull-out runs shorter than any step and lands decisively. Hold the overview ≥1 s.
- **Large zooms interpolate log(scale)** so speed feels even across a 10× change (craft guidance; Layer A uses the same trick).
- **Late legs get shorter** to build momentum (`U-CAM-CONNECTOR-HOP-NODE-TOUR` pacing).
- Portrait: routes run vertically. Landscape: horizontal or zig-zag (tip-ride layout note). `U-CAM-VERTICAL-TILT-HANDOFF` is the portrait-native hop.

Worked example: `l2fyiema` (craft 4, true-3D, dolly + pan + rack focus + dutch roll) tours an evidence board pin to pin, then reveals the network. Each leg rotates to the connector's angle, with focus pulled at every stop.

---

## 5. Parallax

Observed: 254 of 959 records note some parallax, mostly two planes (subject vs. blurred backdrop, presenter vs. page).

Rules (craft guidance; the recipe numbers are from `U-CAM-LATERAL-TRUCK-PARALLAX`):
- **Three layers are enough.** Speed factors 0.3 (backdrop), 1 (subject), 1.8 (foreground). In `ParallaxLayers`, depth is the divisor: backdrop `depth ≈ 3.3`, subject `1`, foreground `≈ 0.55`.
- **Blur and dim by distance.** Far layers get `opacity 0.6–0.8` and a few px of blur. Foreground layers get more blur than the subject, never less.
- **Overscan.** A layer at depth 0.55 travels 1.8× the camera, so oversize it by that travel or the edges show.
- Pushes scale layers too (`1 + (zoom − 1)/depth`). A slow push on three layers is the cheapest "cinematic" move in the engine.
- Skip parallax for UI-only or flat data content (`unsuitable_for` on the truck pattern). There, a single-plane camera is cleaner.

---

## 6. Lighting and materials for 3D

Observed material vocabulary (`camera_3d.lighting_materials`, 959 records): glow 61, glass 52, rim 42, matte 29, emissive 28, frosted 22, plastic 20, gradient 18, bloom 13, soft shadow 11, chrome 10, metal 10, reflection 8. The collection's 3D look is mostly dark grounds with rim-lit glass or matte forms and one emissive accent. Examples: `phf7yt5z` (craft 4, metallic disc, bright bevel rim, emissive face), `ofwwug96` (craft 4, emissive glass discs), `w0medora` (glass sphere with rim light, brushed coins), `bie18hko` (matte marble in fog).

What the engine already does:
- **`Studio`**: Poly Haven studio HDRI baked with art-directed softbox strips, a key light at `[-4, 6, 5]`, and a cool rim behind-right (dark theme intensity 2.6). Two-layer contact shadows: tight (blur 1.1) plus ambient (blur 3.2), tinted with the theme shadow colour. `NeutralToneMapping`. The canvas is transparent, so 2D grounds show through. Camera = `{position, target, fov}`.
- **`Phone3D`**: frost film, clearcoat cover glass with an emissive display, anisotropic metal frame, matte back glass, and a per-frame `screen` draw callback.

Rules (craft guidance):
- **Glass and metal need something to reflect.** Studio's softboxes exist for that. Turning the object through a softbox reflection is the sheen sweep, with no extra pass needed.
- **Rim before fill on dark grounds.** The rim separates silhouette from ground, and it is what most of the 42 "rim" clips rely on.
- **One emissive accent per scene**, carrying meaning (state, energy, selection). Bloom stays a support act: "stock magenta bloom" is called out as a weakness in `01ehrhsg`'s craft note.
- **Light changes are moves.** `U-FX-LIGHT-MASK-REVEAL` and `U-LOGO-LIGHT-REVEALS-STILL-MARK` (both max craft 4) keep the object still and move the light.
- **Keep it frame-pure.** Every value comes from `useCurrentFrame()`, never R3F `useFrame` or clock time.

To animate the Studio camera, compute `{position, target, fov}` per frame (`mix(a, b, progress(frame, s, d, C.heavy))` per axis, or slerp for orbits) and pass it in. The internal rig re-applies it on change.

---

## 7. Per-genre camera grammar

Percentages are observed over the analysed records for each genre. Rules are craft guidance drawn from them.

| Genre (n) | No move | Depth flat/2.5D/3D | Top moves | Grammar |
|---|---|---|---|---|
| Documentary (52) | 15% | 13/77/10 | push-in 37%, pull-out 33%, pan 31%, roll 23% | Always drifting. Rostrum moves 1.2–2 s with 2–8° roll; tours that end on the connected wide (`U-CAM-ROSTRUM-DOCUMENT`, `U-CAM-CONNECTOR-HOP-NODE-TOUR`, `U-STORY-CLUE-CLOSEUPS-THEN-WIDE`) |
| Cinematic narrative (31) | 13% | 3/74/23 | pan 42%, push-in 39% | Slow continuous moves, rack focus, dutch roll. Never fully still |
| Maps / timelines (17) | 6% | 59/29/12 | pan 41%, follow 24% | Follow the route, pull out to the region (`U-CAM-RIDE-DRAW-TIP-REVEAL`, `U-CAM-LOCKED-SUBJECT-SCROLLING-WORLD`) |
| Product ad (22) | 18% | 14/73/0 | pull-out 45% | Hero close, then a pull-back to context or to "one of many" |
| SaaS demo (120) | 33% | 20/65/12 | push-in 30%, pan 26% | Dive to the detail and return; tilted screen drift; follow the cursor (`U-CAM-DIVE-TO-DETAIL-RETURN`, `U-CAM-TILTED-SCREEN-DRIFT`, `U-UI-CAMERA-RIDES-THE-CARET`) |
| UI walkthrough (113) | 46% | 40/48/12 | push-in 27% | Same as SaaS, calmer. Keep UI frame-parallel while it is read |
| 3D product viz (43) | 35% | 0/12/81 | pull-out 30%, dolly 14% | Orbit or swing to a hero angle, then a slow drift. Lighting does the selling |
| Educational (146) | 42% | 55/40/5 | pull-out 27%, follow 16% | Build-follow-then-pullout; the camera serves reading order |
| Data viz (109) | 51% | 61/33/4 | pull-out 21%, follow 12% | Mostly still. When it moves, ride the newest point (`U-DATA-FOLLOW-CAM-HEAD`) or zoom out to reframe meaning (`U-STORY-ZOOM-OUT-REVERSES-MEANING`) |
| Social (419) | 53% | 34/56/9 | push-in 21%, zoom-snap 6% | Hook with a close-to-context pull-back in the first second; punch zooms and jolts on hits |
| Kinetic type (277) | 56% | 49/45/5 | push-in 18%, shake 6% | Type moves, camera stays. Use stepped punches and depth slams for emphasis only |
| Logo / ident (140) | 59% | 43/43/12 | pull-out 14% | Mostly locked. One reveal move (`U-LOGO-OPEN-INSIDE-MARK-PULL-BACK`) or light moving over a still mark |

Science/engineering (2 clips) and abstract (13) are too thin for genre rules. Use the educational row for science and the 3D product row for abstract.

---

## 8. Do / don't

Do:
- Pick a move family from §1's four reasons before picking a pattern.
- Let the camera lead content by ~4 f. Hold every arrival ≥0.5 s, and the final frame 1–2 s.
- Use `C.heavy` for camera travel, `out.expo` / `C.land` for reveals, `C.whip` only for transitions and whips.
- Scale motion blur with real velocity (`WhipBlur` does this for transitions).

Don't:
- Stack wiggle on a moving element; `motion.ts` says to put it on a wrapper.
- Drift a tilted plane under text that must be read.
- Use shake or handheld noise in premium or calm tones (`unsuitable_for` on both).
- Build true 3D when a tilted plane under `CameraRig` reads the same. The 39 flat-plane 3D clips score as well as the lit ones.

---

## 9. Engine gaps

| Need | Status | Workaround |
|---|---|---|
| Depth of field / rack focus in 3D | no post-processing in the engine | CSS `blur()` per layer in 2.5D; blur tied to `abs(z − focusZ)` |
| Camera velocity blur outside transitions | only `WhipBlur` | blur σ from `rigAt(f) − rigAt(f−1)`, as in `WhipBlur` |
| Studio camera keyframer | Studio takes a static camera prop | compute per-frame `{position, target, fov}` yourself |
| Tour/follow components (`TipFollowCamera`, `NodeTourCamera`, `BuildFollowCamera`, `DetailDive`…) | specs only in `IMPLEMENTATION_RECIPES/CAM.md` | compose from `rigAt` keys plus `getPointAtLength` samples |
| Shake / handheld | `wiggle()` and `rand()` exist, no wrapper | multiply `wiggle` by `exp(−t/decay)` on a wrapper |
