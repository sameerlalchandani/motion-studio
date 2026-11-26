# 3D animation guide

How the reference reels use 3D: clean renders on dark grounds, photoreal full-bleed sets, cross-sections and x-rays, isometric sets, camera journeys, materials and light, particles, and what a Remotion pipeline can realistically reproduce. Flat diagrams and UI are in `2d-animation-guide.md`; word timing is in `audio-synchronization.md`.

Values at 1080×1920, 30 fps. "f" = frames at 30 fps unless marked (60 fps sources: 003, 004, 005, 006, 007, 009, 010). The reels' 3D was rendered in an unknown external tool; nothing in the analysis shows how it was made. Remotion recipes below are reconstructions.

---

## 0. Two looks

| | Clean renders on dark | Photoreal set |
|---|---|---|
| What | isolated product or part renders, redrawn UIs and diagrams on a near-black ground | full-bleed lit environment (room, desk, studio floor, landscape) the camera travels through |
| Format | F1, F2, F4 | F3 (and long stretches of 022, 025, 041, 042) |
| Mean luma | 25.5–49.8 (001 25.5, 012 25.6, 016 35.6, 021 34.8, 036 32.1, 003 49.8) | 28.5–87 (037 28.5, 033 39.0, 035 41.6, 006 55.4, 032 65.0, 034 72.8) |
| Ground | #000 (001), #101010 (002, 021, 042, 043), #111111 (036, 040, 041), warm #14100A–#1D1910 (035), #030100 with warm floor glow (014) | lamp-lit hallway (032), dark speckled studio floor (033), server-room floor (034), warm wood desk with lamp bloom, #121314–#181818 ground (037), walnut desk (041) |
| Entrances | objects fly in already at speed, strong ease-out, directional blur, no overshoot (001, 012, 016, 019) | almost none; objects rise out of the set or the camera reveals them (006, 032, 034, 037) |
| Transitions | promote, extract, dock, zoom-dive, blur dissolve | camera moves; 032, 037, 014 have no confirmed cut at all |
| Caption treatment | sits on the dark band | dark scrim band or black top gradient when the set is bright (003 #101010 band, 006 scrim luma 16–60 vs 120–187 around it, 034, 035) |

Both looks carry honesty notes on every illustrative frame ("Magnified illustration", "Cutaway illustration", "Movement exaggerated", "Not to scale") (003, 033, 035, 037, 040, 041).

**Implementation**
- Pick one look per reel. F1: transparent-background renders composited on #101010–#111111. F3: full-frame image sequences with a caption scrim: `linear-gradient(#000c 0%, #0008 22%, transparent 32%)` (est. from 006/035 luma).
- Measure mean luma of the set; above ~50, always add the scrim (006, 034, 035).

---

## 1. Clean renders on dark (F1)

Hero objects: laptops ~460 px wide each (001), RAM sticks (016), chips and packages (012, 021, 043), Echo (036), phones (014, 040), keyboard macro on gold slabs (002), trackpad (037), coin piles and chrome logo (025), server racks and blades (019, 026, 044).

Motion vocabulary on renders:

| Move | Values | Basis | Reels |
|---|---|---|---|
| Fly-in | already at speed on f0 (~150 px/f), peak 4,304 px/s on f6, settled by f10, no overshoot | measured | 001, 012, 016 |
| Hero promote | labels fade (4 f), hero lifts and scales (8 f), siblings shrink to a to-scale strip (8 f); ~0.37 s | measured | 001, 016 |
| Flip to underside | lid closes 8 f, 180° flip in 7 f ease-in-out; hinge-up of a package to show solder balls | measured | 012, 024, 042 |
| Discard tumble | ±15–20°, falling with blur, 6 f, ease-in | measured | 001, 037 |
| Slot insert | part rotates and shrinks ease-in into an x-ray slot in 10 f | measured | 016 |
| Component lift-out | part lifts, de-rotates ~35° and scales ~10× into a magnified die in 8 f | measured | 036 |
| Blade pull | server blade slides out and scales toward camera in 6 f, ease-out | measured | 026, 044 |
| Edge-on turn-in | device rises edge-on and yaws ~90° to show its back over 15 f | measured | 041 |
| Rotate to landscape | 7 f, ~10° overshoot (the one springy move) | measured | 024 |
| Sheen | specular band sweeps the object in 5–6 f, linear | measured | 001, 012, 015, 016 |
| Shatter-isolate | fracture hairlines 4 f, shards rotate and fall with blur 14 f ease-in, leaving the hero | measured | 012 |
| Stack build | layers drop in 2 f steps with a synced count | measured | 021, 035, 043 |

**Implementation**
```ts
const p = spring({frame: frame - s, fps: 30, config: {damping: 27, stiffness: 260, mass: 0.7}}); // ~9 f, near-critical (001 spec)
const y = interpolate(p, [0, 1], [700, 0]), rot = interpolate(p, [0, 1], [-8, 0]);
// wrap in <CameraMotionBlur shutterAngle={180} samples={8}> (@remotion/motion-blur) for the directional blur
```
- Renders: PNG with alpha, 2.5–3× the on-screen size if the camera will dive into them (001 CAM-ZOOM-DIVE spec).

---

## 2. Photoreal sets and continuous takes (F3)

| Reel | Set | Camera behaviour | Cuts |
|---|---|---|---|
| 006 | lit 3D slab of 1,000 tiles on pillars, airport, fridge, copper chip | continuous dives, cranes, tilts 0.5–1.2 s ease-in-out | 2 true 1-f cuts (ortho insert) |
| 032 | lamp-lit hallway, doorway, room | orbit, push-in, whip-orbit, crane down the spine, truck to the wall, slow dollies; **no motion blur on camera moves** | none (one take) |
| 033 | dark speckled studio floor, tire, curing press, mold | dives 0.5–0.57 s with defocus blur, pull-outs 0.37–0.7 s, truck 0.8 s, tilt 1.2 s, section cut 11 f | one whip insert |
| 034 | server-room floor, lab bench, sand arena | long accelerating push-ins, 3–4 f whip-orbits, whip pan, crane to overhead | 1-f dissolves at seams; one 0.67 s cross-dissolve |
| 035 | atoll, hangar, sun, archival photos | powers-of-ten dives, push-through, porthole dive | 3 true cuts |
| 037 | photoreal exterior (laptop on lamp-lit desk) + cutaway world | vertical whip-tilts 4–7 f join the two worlds | none |
| 040 | phone, city, map | 0–5.93 s one-take hook: phone → slider → x-ray → pull back → pin → crane over city → orbit timer | one cut at 78.57 |
| 041 | walnut desk, pad, phone | drop 4 f, crane to overhead, tilt to side view that becomes a labelled section | one cut into the chip macro |

Rules seen across F3:
- **One persistent world per reel**; every fact is a place the camera travels to (033). Two worlds at most, joined by a signature move (037's vertical whip).
- **Bookend loop**: the last frame returns to the opening framing (032, 033).
- The camera, not objects, carries motion; almost no directional-blur fly-ins (032, 034, 037).
- One accent colour encodes the invisible (§5).
- A single metaphor insert per reel, for one sentence (033's toothpaste: whip out 2 f smear, 2 f empty set, 4 f fly-in, return with a 1-f cut).

**Implementation**
- Treat the set as a pre-rendered image sequence per shot with the camera move baked in (see §7). Join shots with camera-continuous transitions rendered in the DCC, not in Remotion.
- If building in `@remotion/three`, drive `camera.position` / `lookAt` from keyframes with `Easing.inOut(Easing.cubic)`, 15–36 f per move (006, 033).

---

## 3. Cross-sections and x-ray cutaways

| Device | How it reads | Timing | Basis | Reels |
|---|---|---|---|---|
| Persistent cross-section set | side-elevation cut-away that every subject is dropped onto; full width at 0.55–0.75 H (003) | set never re-renders; subjects swap | measured | 003, 022, 023, 041, 042, 043 |
| X-ray toggle | occluder becomes outline + ~15% fill | 1-f step each way (002); skull goes glass and brain builds in ~5 f (032); sphere goes translucent and explodes in ~4 f, collapses in 4 f (036); puck to translucent disc in 6 f (041) | measured | 002, 003, 021, 024, 032, 034, 035, 036, 037, 040, 041 |
| Local x-ray | only the part under discussion goes translucent (deltoid only) before the full reveal | — | measured | 032 |
| Scan-ring cutaway | a ring sweeps nose to tail and opens the casing | 14 f (035); flat light band up a pad 5 f, leaving it translucent (037); x-ray scan bar 10 f linear (042) | measured | 035, 037, 041, 042 |
| Reveal band | hidden structure visible only inside a moving light band | 0.77 s, ease-in-out | measured | 003, 023, 043 |
| Section cut reveal | vertical cut opens the 3D object into a cutaway | 11 f | measured | 033 |
| Dive-roll to section | push into an object's edge until layers are diagonal stripes, roll ~45° to vertical, becoming the flat labelled section | 8–10 f, ease-in | measured (angle est.) | 022, 041, 042 |
| Tilt to section | camera tilts to pure side view and the render turns into a labelled section | f43–52 (~9 f) | measured | 041 |
| Lid lift | cover rises, grows toward camera and fades | 12 f | measured | 041 |
| Teardown | flip through edge-on (18 f, ease-in-out), screws spin out and fall, panel slides off ~5 f, battery lifts with rack-focus blur | measured | 021, 022, 024, 042 |
| Exploded view | screen layer lifts off the phone body while the camera tilts, 0.6 s ease-in-out (014); diagonal hardware explodes (040) | measured | 014, 036, 040 |
| Stacked section compare | old vs new mechanism as same-scale stacked sections | — | measured | 037 |
| Powers-of-ten | casing → metal → lattice → atom; wafer → die → bank → cells in 37 f, level swaps every 4–6 f | measured | 021, 035, 043 |

Section palette examples: base #0F1015, gold arcs #F8E8B8 / #887848, RGB subpixel strip (003); copper coils #986838 (037).

**Implementation**
```tsx
// Two registered renders: exterior on top, internal below. Scan band rides the clip edge.
const prog = interpolate(frame, [s, s + 14], [0, 1], clamp);                 // 035: 14 f; 037: 5 f
<Img src={internal}/>
<Img src={exterior} style={{clipPath: `inset(0 0 ${prog * 100}% 0)`}}/>
<div style={{position:'absolute', top: `${(1 - prog) * 100}%`, height: 50, filter:'blur(20px)', background:'#fff', mixBlendMode:'screen'}}/>
// x-ray toggle: crossfade exterior opacity 1 → 0.15 over 4–6 f and fade in an outline layer (002 uses a 1-f swap)
// dive-roll: crossfade 3D edge render into a 2D section layer while rotate(-45deg → 0) and scale(3 → 1), Easing.in(Easing.cubic), 8 f
```
- Registration matters: exterior and internal renders must share camera, resolution and framing exactly.

---

## 4. Isometric sets

| Set | Build | Timing | Basis | Reels |
|---|---|---|---|---|
| Board → city | motherboard tilts (0.43 s) and extrudes into buildings for CPU, GPU, RAM; windows fill in legend colour over 4–8 f; couriers on a highway | measured | 012 |
| Iso stack as table of contents | 3D brand icon tilts flat onto a platform (f0–8), ripple ring, block explodes upward into 6 labelled layers (f12–24), labels 2 f apart | measured | 026, 044 (also 019's exploded logo stack, f15–19, labels 2 f apart) |
| Iso factory line hub | five numbered stations on one line, revisited each chapter; zoom toward a station then 4–6 f blur dissolve; light (#FAFAFA floor) and dark (#101010) variants; per-station accents | measured | 043 |
| Capacity desk | 4×4 grid on a tilted plane | measured | 016 |
| Amplitude field | 1,000 tiles on pillars; pillar height = amplitude; tile pops out at ~6× in 0.27 s; flip 180° in 0.3 s | measured | 006 |

**Implementation**
- CSS iso: `transform: perspective(1600px) rotateX(60deg) rotateZ(-45deg)` on a container; layers separated by `translateZ(i * gap)` with staggered springs (026/044 spec).
- Camera into a station: wrapper `transform-origin` at the station centre, `scale 1 → 2.5` with `Easing.in(Easing.cubic)` over ~15 f, blur on the last 3 f, then cross to the station scene (043).
- Extrude: `@remotion/three` boxes with `scale.y` from 0 → h, `Easing.out(Easing.cubic)` over 8–12 f; emissive colour per building from the legend (012).

---

## 5. Camera journeys

| Move | Duration | Easing | Basis | Reels |
|---|---|---|---|---|
| Zoom dive / pull-out (CAM-ZOOM-DIVE) | 0.5–0.8 s typical; 0.3–0.8 s in 001; ~0.6 s grid-to-tile (006) | dive ease-in dominant (peak at 0.73 of the move); pull-out ease-out; edges darken | measured | 33 reels, e.g. 001, 006, 012, 014, 033, 035, 036, 037, 041 |
| Truck / pan | 0.35–0.8 s; 3 f whip variant | ease-out | measured | 003, 012, 014, 021, 025, 032, 033, 035, 036, 037, 038, 040, 042, 043 |
| Orbit reveal | 0.2–0.22 s fast (002, 003); 0.77 s pull-back + orbit (014); 26 f side → 3/4 → top (021) | ease-out (fast) / ease-in-out | measured | 002, 003, 012, 014, 018, 021, 029, 032, 041 |
| Crane / tilt | 0.5–1.2 s | ease-in-out | measured | 006, 014, 022, 032, 033, 034, 036, 037, 040, 041, 042, 043 |
| Whip tilt / pan | 4–7 f, heavy vertical blur; "world switch" in 037 | ease-in-out | measured | 028, 034, 037, 039 |
| Follow the wire | camera travels a cable to the next component, then dives | ~0.43 s, ease-in-out travel, ease-in dive | measured / est. | 036, 037, 041, 043 |
| Powers-of-ten | 4+ levels, swap every 4–6 f | accelerating | measured | 021, 035, 043 |
| Snap-zoom steps | 1-f scale jumps of 1.4–1.6× every ~4 f | stepped | measured | 012, 040 |
| Pull-back multiply | one instance → wall of ~100 copies; 1.5 s | ease-in-out; screen-locked HUD does not scale | measured | 011, 015, 021, 026, 035, 039, 043, 044 |
| Push-through | casing walls exit frame | 0.7 s ease-in | measured | 035 |
| Porthole dive | window then dive through | 4 f | measured | 035 |
| Droste recursion | phone fills frame showing the reel inside itself, slow push into nested phones | ~2.6 s | est. | 017, 018, 034 |
| Comet ride | camera rides a comet down a 100-layer tower, then exploded pull-out | f2380–2415 | measured | 043 |
| Slow drift | continuous slow orbit under every 3D scene | linear | measured | 029, 037 |

Notes:
- Optical-flow peaks during dives (13,670–85,382 px/s) are blur artefacts, not speeds (001, 012, 033).
- Dives on dark sets use directional/defocus blur (001, 033); 032's virtual camera uses none.
- 002 moves continuously between the 3D macro and the flat UI of the same keyboard (tilt-flatten 0.17–0.5 s), so 3D and UI read as one object.

**Implementation**
```ts
// 2D-wrapper dive (001 spec)
const sc = interpolate(frame, [s, s + 23], [1, 2.5], {easing: Easing.bezier(0.5, 0, 0.2, 1), ...clamp});
// style: transformOrigin at target centre; vignette opacity 0 → 0.85 over the same range
// pull-back multiply: interpolate log(scale) so speed feels even
const scale = Math.exp(interpolate(frame, [s, s + 45], [Math.log(14), 0], {easing: Easing.inOut(Easing.cubic), ...clamp}));
// @remotion/three camera keyframe
const t = interpolate(frame, [s, s + 27], [0, 1], {easing: Easing.inOut(Easing.cubic), ...clamp});
camera.position.lerpVectors(fromPos, toPos, t); camera.lookAt(target);
```

---

## 6. Materials, light and colour-coded energy

### 6.1 Accent colours for the invisible

| Meaning | Colour | Reels |
|---|---|---|
| Hidden zone / charge / signal / value | gold: #E9A026–#F6B43D (002), arcs #F8E8B8 (003), keys #C3A47A / #E7D6BE, trail #F8E8D8 (014), folder/views #F8E4A4 (015), coin #F6C337 (035), system #C8A868 / #D8B868 (039), contact bloom ~#F8C868 (022) | measured |
| Fake / invisible stimulus | lime #D8F898 stroke, fill ~#80985A | 034 |
| Air | translucent blue | 033 |
| Current | amber dot along wire | 037 |
| Electricity in copper / field | copper arrow / gold arc; green reply; orange heat | 041 |
| Light (litho, EUV) | lilac | 043 |
| Quantum amplitude | magenta (est. #D040C0–#FF60E0) | 006 |
| Heat / damage | molten orange cracks, thermal palette | 018, 022, 042 |
| Frozen | frost, grey, desaturation | 038 |

Every one of these is declared on screen ("Heat shown in colour" 033; "Current shown in amber, invisible to the eye" 037; "Pulse shown in green, invisible to the eye" 034).

### 6.2 Materials and lighting seen

- **Gold** dominates: glowing slabs under keys (002), latched gold keys (014), gold folder (015), gold liquid battery (038), gold radio among desaturated parts ("sole-survivor glow", 040), gold package (043). It lifts mean luma above the house range (002 46.4, 014 43.1).
- **Glass**: glass "word-shape" template cards and slabs (014), glass battery tank with a sheen sweep (038), translucent x-ray states (032, 036, 041).
- **Copper**: coils (037, ~#986838), copper chip macro (006), copper PCB traces carrying hex (040).
- **Chrome / white studio**: chrome logo (025), chrome wafer frames, white iso machines (043), white-studio teardowns (022, 042) that push luma to 63 (022).
- **Warm practical light**: lamp-lit hallway (032), lamp bloom + vignette on a dark warm-grey ground (037), walnut desk (041), sunset (005, excluded).
- **Blooms and flares**: contact bloom 1-f attack, ~5 f decay (022, 042); flares (starburst + bloom) 1–3 f attack, 0.4–1 s decay on "energy", "release", "fuses", "gone" (035); everything flashes white and decays over 0.27 s (006); whiteout cut as a flat cream hold of 7 f (035).
- **Heat**: emissive Voronoi crack network spreads in ~4–6 f, shell shatters over a molten core, shards drift ~1 s (018, 022, 042); heat seams glow orange (033, 041, 043).
- **Relight**: set relights night ↔ day in 1–2 f on a beat word (040); day-night grade steps white → peach → purple in ~4 f (040).
- **Vignettes / spotlight grounds**: #121212 → #222123 centre spotlight (029); navy radial #050407 → #0C141B (015).

**Implementation**
```ts
// contact bloom (022): additive radial sprite
const o = frame < hit ? 0 : Math.exp(-(frame - hit) / 2);
<div style={{background:'radial-gradient(circle, #F8C868 0%, transparent 60%)', mixBlendMode:'screen', opacity:o}}/>
// sole-survivor: everything except hero → filter: saturate(0) brightness(0.35) over 30 f linear; hero keeps emissive gold (040)
```
- In `@remotion/three`: emissive materials for the accent (`emissiveIntensity` 1–3), `meshPhysicalMaterial` with `transmission` for glass. Bloom needs a post-processing pass; verify it renders deterministically frame by frame before relying on it **[studio recommendation]**.

---

## 7. Particles and swarms

| Effect | Behaviour | Timing | Basis | Reels |
|---|---|---|---|---|
| Thumbnail swarm | ~10,000 real photo tiles converge into a 3D cloud, oversized near-camera tiles, expo-like settle, no overshoot; settled tiles 6–10 px, cloud ~560 px wide at 0.48 H | 0.4 s (open), 0.9 s (18 s) | measured | 029 |
| Particle reform | object flakes into a coloured cloud that converges into a new object; screens first, chrome last | 20 f (024 Switch → iPhone); 2.53 s (028 phones → folder) | measured | 024, 028, 043 |
| Disintegrate → re-form | cracks on the word, side dust jets, crumble to gold dust, settle into a coin pile that colours in | f27–58 | measured | 025, 031 |
| Ember-edge dissolve | hot edge sweeps across a static object into particles; cool and gold clusters re-form as two objects | 0.93 s near-linear, re-form by f78 | measured / est. | 031 |
| Prompt disintegrate | sent text scatters into gold flecks that fall into the scene | 12–15 f | measured | 017, 018 |
| Pixel dust | object dissolves into square pixel dust | f60–88 | measured | 024, 036, 038 |
| Particle stream | dotted glowing particles flow along a path between objects (gold #F6B43D) | constant speed | measured | 002, 021, 022, 038, 039, 041, 042, 043 |
| Particle tank | battery as a two-colour particle tank; drain linear, refill fast ease-out | — | est. | 042 |
| Viewer particles | white viewers drift; gold "stayers" stream to an END pile; counter accelerates 11 → 1,044 over 5 s | measured | 039 |
| Icon burst | ~60 round icons burst toward camera with blur | f256–271, ease-out | measured | 017 |
| Swarm rings | leader ring + follower rings popping at ~1 f stagger | measured | 034 |
| Clone stream | copies 000, 001, 002… peel off every ~6 native f and fill a grid during a pull-back | measured | 006 |
| Streak load | wafers streak into slots over 0.9 s | measured | 021 |
| Bubbles / snow | bubbles bud from tips and rise (033); ambient snow sets context (023) | linear | est. | 023, 033 |
| Hologram | lime light fan 6 f → outline traces 3 f → translucent fill 2 f; floor ripple rings | measured | 034 |

**Implementation**
```ts
// reform: sample N points from source and target alpha masks (same N), then per particle i:
const d = (i % 7);                                        // 0–6 f per-particle delay (029)
const t1 = interpolate(frame, [s + d, s + 30 + d], [0, 1], {easing: Easing.in(Easing.cubic), ...clamp});   // into the cloud
const t2 = interpolate(frame, [s + 30 + d, s + 40 + d], [0, 1], {easing: Easing.out(Easing.cubic), ...clamp}); // into the new shape
// pos = mix(src_i, cloud_i, t1) then mix(cloud_i, dst_i, t2); colour from source texture early, target late (028 spec)
// seed all randomness with random(`p-${i}`) from 'remotion' so renders are deterministic
```
- Up to a few thousand points: SVG/canvas is fine. 10k (029): `@remotion/three` `InstancedMesh` or `<points>`.

---

## 8. What a Remotion pipeline can realistically do

Everything in this section is **[studio recommendation]**: the reels do not reveal their toolchain. It follows the analysts' reproduction notes and the limits of the libraries.

### 8.1 Tier A: in-engine, no external 3D assets

- **2.5D with CSS 3D**: iso stacks and planes, cube turns (030), Y-flips (012, 017), card carousels, desk grids (016), tilt-flatten between macro and UI (002), the keyboard as DOM/SVG under `perspective: 1200px` (002 spec).
- **Wrapper cameras**: dives, pull-outs, trucks, pull-back multiply, snap zooms are transforms on a wrapper around flat or pre-rendered layers (001, 011, 012 specs).
- **Two-layer cutaways**: x-ray, scan-ring, reveal band, section cut, all as clipPath/opacity between two registered images (003, 035, 037 specs).
- **Particles** on canvas/SVG with seeded randomness.
- **Simple `@remotion/three` geometry**: tile/pillar fields (006 via `InstancedMesh` of 1,000), extruded iso blocks (012), point clouds (029), stacks, wires and glowing curves. Drive every value from `useCurrentFrame()`; never use `useFrame` or clock time.

### 8.2 Tier B: in-engine with sourced models

`@remotion/three` + `useGLTF` for product models (phones, laptops, chips, racks). Feasible for clean renders on dark (F1) with simple lighting. Needs licensed or self-made GLTF assets, PBR textures and an HDRI. Expect heavier renders and check frame-determinism of any post-processing.

### 8.3 Tier C: needs external 3D renders

These looks were not plausibly made in a browser and need a DCC (Blender, Cinema 4D) or licensed footage:

| Look | Reels |
|---|---|
| Photoreal environments: hallway, studio floor, server room, sand arena, wood desks, atoll, sun | 032, 033, 034, 035, 037, 041 |
| Organic subjects: fingertips, hands, cockroach, anatomy x-ray, tire rubber, croissant | 002, 003, 014, 032, 033, 034 |
| Photoreal product macros: keyboard on gold slabs, RAM sticks, M5 package, coin piles, chrome logos, wafers | 002, 012, 016, 021, 025, 043 |
| Physics-heavy FX: molten crack shatter, liquid gold slosh, drop splat, shockwave dome | 003, 018, 022, 035, 038, 042 |
| Archival photos | 035 (licensing required) |

Delivery for Tier C:
- Render each shot as a PNG sequence or ProRes 4444 (alpha when it is an overlay), camera moves baked, at 1080×1920 30 fps. Play with `<OffthreadVideo>` or an image-sequence component.
- Export per-frame 2D screen positions of label anchors from the DCC (JSON: frame → x, y) so leader callouts ride the 3D point (006).
- Render registered pairs (exterior / internal / x-ray) from the same camera for cutaways.
- Render a clean plate without the accent pass and a separate emissive accent pass, so gold/lime/amber can be timed to words in Remotion.

### 8.4 Fakes that pass

- Powers-of-ten: a stack of self-similar stills aligned to one zoom centre, exponential scale, 2–3 f crossfade at each hand-off (021 spec).
- Dive-roll to section: crossfade the 3D edge still into an SVG section while rotating −45° → 0 and scaling 3 → 1 (022 spec).
- Photoreal-looking hero on dark: a single high-res render with a sheen sweep and a slow 1–2% scale drift.

**Implementation**
```tsx
import {ThreeCanvas} from '@remotion/three';
<ThreeCanvas width={1080} height={1920} camera={{fov: 30, position: [0, 4, 9]}}>
  <Field frame={frame}/>  {/* InstancedMesh, heights from amplitude arrays interpolated per frame */}
</ThreeCanvas>
```
- Budget: Tier A for F1/F2/F4, Tier C plates for F3. Mixing a Tier C plate with Remotion overlays (labels, counters, captions, accent passes) is the closest match to the refs.

---

## 9. Using the free bottom zone in 3D scenes

Without the narrator, the refs let 3D run full-bleed: the cross-section set reaches the bottom edge (003); the wood desk fills 0.55–0.75 H so the frame never goes empty (037); photoreal plates run from 0.24 H to the bottom (041 hook); macros fill 0.17–0.85 H (002); stage art bleeds to ~0.75 H with vignettes into the ground (040); a dark floor glow or speckled floor carries the lower band (014, 033). Disclosure notes sit there at 0.80–0.86 H (033, 041).

**Implementation**
- Frame 3D subjects in 0.25–0.70 H and let the set (floor, desk, vignette) fill 0.70–1.0 H rather than leaving black.
- **[studio recommendation]** Keep subjects and labels above ~0.80 H; Instagram UI covers the bottom ~20% and the right edge.
