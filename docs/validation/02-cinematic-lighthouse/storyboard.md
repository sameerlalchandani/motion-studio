# 02 · Cinematic lighthouse: storyboard (approved for test only)

30.0 s · 900 frames at 30 fps · 1920×1080 (lead) and 1080×1920 · dark (lead) and light. All times **estimated (no VO)**. Gates waived for validation. Frame numbers are the global timeline in `engine/src/validation/v2/timeline.ts` (built scenes match it exactly).

## Direction block
- **Mode:** Custom direction (user's art direction: slow, atmospheric, long holds, serif, dark-led, abstract 2D/2.5D light world). Raised, not overridden: no flash-white or light-leak (corpus-typical for cinematic, but unsuitable for calm), and a separately designed light-theme night (light-mask reveal is unsuitable on white grounds).
- **Layer:** B only. No caption band, keyword boxes or black stage.
- **Register:** cinematic + calm. Curves: `C.drift` for camera and atmosphere, `C.reveal` for the ink steps, `inOut.sine` for the lamp going out, `C.leave` for the stamp's exit, and an ease-out-quad wind-down for the rotation (its start slope equals the running ω, so the slowdown has no seam). The rotation itself is linear: a machine. No springs, no overshoot, no flicker. Cuts: one in 30 s (S3→S4), anchored on the lantern.
- **Type:** `Instrument Serif` 400 for the story lines: editorial and documentary, a human voice against a machine (the typography guide reserves serif for archive, premium and editorial; this is an elegy, so it fits). **Italic** only for the last line: after the machine stops, the voice turns inward. `Geist Mono` 500 for the time stamps: machine-true and tabular; it is the automation's own clock. No display sans. Sizes: lines 108 × unit (≈ 89 px) landscape, 76 px portrait; stamp 32 × unit, min 26 px (studio 26–34 px label rule).
- **Meaning colours:** `energy` = the lamp's light and effort (mixed 55 % toward `text` in dark so it reads as warm-white lamp light, never a default orange glow). `cold` = the sea and rest. Two meanings for the whole piece, never more than two per scene. `keyLight` (moonlight) only as a faint rim on the tower at night. No danger, ok or brand.
- **Theme:** both delivered, art-directed separately (`palette.ts`).
  - *Dark (lead):* near-black cold night; stars; warm-white beam on top; at dawn a blue hour and a dark-blue sea (`groundDeep` → `cold`).
  - *Light:* an ink-wash night on warm paper. Sky and sea are washes of cold-tinted ink; the beam is the **paper showing through** the wash, so text revealed in it is ink on paper. Dawn lifts the wash from the horizon and leaves paper; the sea ends as a deep cold-blue ink band. No stars (they'd read as specks on paper). The stamp is full ink (`text`) here, because `textMuted` measured under 3:1 on the night wash.
- **Depth:** layered 2.5D via `ParallaxLayers`: sky + far sea (depth 3), lighthouse + beam + in-world text (depth 1), wave crests and glitter paths (depth 0.85). Flat SVG silhouettes lit by the lamp and the sky; no 3D (it would not explain anything here, and a silhouette is the honest form for a night seen from the sea).
- **Hero object:** the lamp, through its beam. The tower is a silhouette that carries it.
- **Signature move (once):** *the handoff.* The lamp stops pointing out to sea toward a point on the horizon; as it cools, the horizon brightens at exactly that point and a glitter path opens on the water beneath it. Light passes from the machine to the sky. (Frame 0 foreshadows it: the receding beam already points there.)
- **Sound approach:** music-led craft (cinematic), no VO: a long sea-drone bed, a mechanism tick each half revolution, a soft swell each time a beam faces the lens, a falling motor tone for the wind-down, 0.6 s of mechanism silence before the switch-off, a relay tick, then sea only. Cue kinds from `engine/src/lib/cues.ts`. It must work muted: every beat is carried by light first.
- **Captions:** none. The film's text *is* the story; a caption band is Layer A grammar and would compete with the light.

---

### Scene 1: Night watch
- Passage: P1            Narration: none (on screen: `04:12` · "The light still turns.")
- Time: 0.0–6.0 s (frames 0–180) · basis: estimated (no VO)
- Visual idea: the beam unfurls across the night sky and the words exist only where it falls.          Meaning served: hook · event + abstract idea
- Composition: landscape: horizon at 62 % H; lighthouse on its rock at 24 % W, lantern at ~31 % H; the line on one row right of the lantern at lantern height, inside the beam's path (x 42 % → ~79 % W); stamp top-left of the safe area. portrait: horizon at 62 % H; the tower stands farther off (22 % H tall) at 24 % W so its beam can later descend to a horizon point inside the narrow frame at a believable angle; the line breaks in two ("The light / still turns.") right of the lantern so the block sits inside the beam's cone; the upper sky stays open (stars) as negative space; stamp top-left below the IG top inset.
- Elements: sky gradient + stars (`Particles`, crisp, nearly still), far sea + horizon haze, wave crests (SVG, dashed, perspective-spaced), lighthouse silhouette (SVG: rock fading into the water, tower with moon rim, two window slits, gallery, rail, lantern glass with mullions, roof, finial), two opposed beams (conic wedge × radial falloff, core + wide flank), lantern halo, lens flare + anamorphic streak, the lamp's glitter path on the water, the line (3 stacked copies: dim base, per-word afterglow, beam-masked lit copy), mono stamp, grain + vignette.
- Animation: f0 the right beam is receding, tilted down to the future dawn point, while the left beam swings toward the lens (frame 0 moves); rotation is `linear` (120 f per half revolution) · f8 stamp `04:12` hard-cuts in · f30 the beam faces the lens (flare peaks, glitter path brightens) · f34 the line's dim base cuts in (barely there) · f36–60 the beam's front passes each word in reading order; each word is fully lit inside the beam and keeps ~72 % after it passes (afterglow = the brightest it has been lit) · f90 peak sideways · f90–150 the beam turns away and its projection tilts down toward the horizon point as it shortens · f150 the second beam faces the lens · f150–180 it unfurls again and re-lights the line.
- Camera: slow push 0 → 6 % with a 30 × unit px drift right over f0–180 (`C.drift`) via `ParallaxLayers`; the sky moves a third as much as the tower, the wave crests slightly more. Reason: cinematic is never fully still; the push leans us toward the light.
- Transition in / out: in: none (frame 0 is mid-turn). out: continuity: the camera follows the receding beam out over the water into S2 (no cut).
- Audio: `drone` f0–900 (sea bed, −18 dB) · `warm` f30, f150 (swell as a beam faces the lens, −14 dB, 40 f) · `tick` f90 (mechanism, −20 dB).
- Patterns: `U-FX-LIGHT-MASK-REVEAL` (signature): the copy exists only where the light falls, so the line is made by the light it describes. Changes from the recipe: the source never "arrives" (it was always turning), no flicker (calm), and the reveal travels *along* the line because the projected beam lengthens outward, which gives reading order for free; an afterglow keeps it readable between passes. `U-OBJ-IDLE-HERO-LOOP`: the lamp's constant rotation is the idle loop (linear, as the recipe says). `U-COMP-SINGLE-HUE-WORLD`: one cold ramp for sky and sea so the beam is the only other colour.
- Implementation: **built** in `engine/src/validation/v2/`: `ParallaxLayers`, `Particles` (library); new local `World.tsx` (sky, sea, lighthouse, beam, glow, glitter, grain), `Lines.tsx` (`LitLine`, `Stamp`), pure state in `timeline.ts` and `beam.ts`, token-derived colours in `palette.ts`, per-aspect geometry in `layout.ts`. Fonts: bundled Instrument Serif and Geist Mono (OFL). No external assets.

### Scene 2: Empty water
- Passage: P2            Narration: none (on screen: "No ship has come in eleven years.")
- Time: 6.0–12.5 s (frames 180–375) · basis: estimated (no VO)
- Visual idea: the camera travels the empty sea with the beam searching ahead of it; nothing is found.          Meaning served: setup · place + abstract idea
- Composition: landscape: the tower exits frame left during the truck; horizon stays at 62 %; the line sits in the sky band above the far water, centred on the truck's destination (no subject there: that is the point). portrait: the line in two rows just above the horizon at frame centre; most of the frame is sky and sea, deliberately empty.
- Elements: same world; wave crests; beam glints on the water where it passes (crests brighten inside the beam); the line as plain static serif.
- Animation: f180–330 lateral truck right ~0.6 W (`C.drift`, long tail) · f270 a beam faces the lens; the line hard-cuts in on that flare (the light "prints" it, then it stays: static type, which is a third of cinematic type) · f270–370 the beam sweeps the water ahead, glints rise and die, no lock-on · f372 the line cuts out as the camera turns back.
- Camera: lateral truck with parallax (far sky at 1/3 speed, crests at 1.2×). Reason: travelling along the emptiness makes the absence physical.
- Transition in / out: in: continuity from S1 (we follow the beam). out: the beam swings back to the lens and the camera pans back with it into S3's dive (born from the light).
- Audio: `drone` continues · `warm` f270 (flare) · `tick` f210, f330 · no hits: nothing happens, on purpose.
- Patterns: `U-CAM-LATERAL-TRUCK-PARALLAX`: "next subject, same world", subverted: the next subject never arrives; the truck runs 5 s, far slower than the recipe's 0.5–2 s, for the calm register. `U-MAP-HEADING-CONE-SEARCH`: a cone sweeps, searching; we keep the sweep and drop the lock-on and CTA.
- Implementation: not built in this test. Same world components plus a truck `RigKey`; glints = the existing crests masked by the beam (`InBeam`), no new component.

### Scene 3: Anyway
- Passage: P3            Narration: none (on screen: "It turns anyway.")
- Time: 12.5–18.0 s (frames 375–540) · basis: estimated (no VO)
- Visual idea: we dive to the lantern; its flare crosses the lens and warms only the letters it passes.          Meaning served: emphasis · abstract idea
- Composition: landscape: lantern held left of centre at 1.7× zoom; the line right of it on one row, in the flare's horizontal streak. portrait: lantern in the upper-left third; the line below it on one row (three short words fit), on the streak.
- Elements: lantern glass with mullions and the lit lamp, gallery rail, the flare's horizontal streak, the line (plain muted base + per-letter probe brightness), out-of-focus sea and sky.
- Animation: f375–420 pan back to the lantern and push to 1.7× (`C.drift`) while the far layer softens (rack focus: blur on the depth-3 layer 0 → 6 px) · f420 the line cuts in plain and muted (~45 %, readable) · f498–522 the flare streak crosses the line; each letter inside its radius goes to full ink and warms toward the beam colour (smoothstep falloff on distance) · f522 the whole line resolves to full · f522–540 hold while the lamp keeps turning.
- Camera: dive + rack focus, then a held close with breath. Reason: "it turns anyway" is intimate; we go to the machine itself.
- Transition in / out: in: continuity (the beam leads the pan). out: **the one hard cut** at f540, an anchor-locked match cut: the lantern stays exactly where it is while the world around it jumps two hours (fewer stars, a bluer sky, stamp `04:12` → `06:03`); the line leaves with the cut.
- Audio: `drone` · `warm` f390, f510 (flares, −12 dB, closer) · `tick` f450 (louder: we are near the mechanism, −14 dB).
- Patterns: `U-TXT-PROBE-PASS` (signature): a moving light changes only the letters it passes; the probe is the lamp's own flare, so the lamp touches its own sentence; per-letter falloff is smoothstep on distance, as the recipe says. `U-CAM-RACK-FOCUS-ARRIVAL`: focus pulls onto the lantern as we arrive ("now it's clear"). `U-TRN-ANCHOR-LOCKED-MATCH-CUT` (out): one element stays locked while the world cuts around it; it combines with S4's `U-TRN-THEME-INVERT-AROUND-SUBJECT`.
- Implementation: not built in this test. The probe is the existing flare state (`flareAt`); per-letter brightness from the `beam.ts` geometry; blur on the far parallax layer. The S4 anchored framing already exists (`anchorRig`).

### Scene 4: Last turn
- Passage: P4            Narration: none (on screen: `06:03` → `06:03  lamp off`)
- Time: 18.0–25.0 s (frames 540–750) · basis: estimated (no VO)
- Visual idea: the lamp winds down, stops pointing out to the horizon, holds, and goes out; the dawn rises exactly where it last pointed.          Meaning served: reveal · event + transformation
- Composition: landscape: opens on S3's close framing (anchor) and pulls out to the full wide by f730: tower in the left third, the stopped beam descending to the horizon point at 80 % W, which becomes the dawn's brightest point. portrait: the same story vertically: tower left, the stopped beam descends right toward the horizon point at 86 % W, 62 % H; the dawn spreads up the tall sky.
- Elements: world; lamp state (level, glass colour); horizon dawn glow + its glitter path on the water; stamp.
- Animation: f540 cut-in (anchor-locked), stamp `06:03` · f545–730 long pull-out from 1.7× to 1× (`C.drift`) · f555–645 the lamp winds down: ω falls to 0 on an ease-out-quad whose start slope equals the running ω; it passes the right-hand peak one last time, slowly, and stops pointing away-right, its projection tilted down to the horizon point · f645–663 lit hold (0.6 s: the pause before the payoff) · f663–705 the lamp goes out (one smooth fall, `inOut.sine`, glass cooling to the silhouette; no flicker) · f650–740 the horizon brightens at the beam's vanishing point and a wide glitter path opens under it (the handoff) · f630–780 the whole sky lifts (dark: blue hour; light: the ink wash lifts from the horizon) · f675–795 the sea starts to settle · f705 the stamp hard-cuts to `06:03  lamp off` · f740–756 the stamp leaves (`C.leave`): the machine's voice goes with the machine.
- Camera: anchored close → long pull-out. Reason: the switch-off needs the whole world in frame; we pull away as the machine stops.
- Transition in / out: in: anchor-locked match cut from S3. out: none; S5 is the same shot continuing.
- Audio: `drone` (sea) continues · `drone` f555–645 motor wind-down layer (pitch falling, −16 dB, ends at f645) · mechanism silence f645–663 (silence is the cue) · `tick` f663 (relay, −10 dB) · `warm` f650–740 (dawn swell, −16 dB, very slow attack).
- Patterns: `U-STORY-WINDUP-PAYOFF`: a long inevitable build (3 s slowdown), a pause (0.6 s lit hold), then a payoff that *deflates* (the recipe's deflate branch): no recoil, no burst, the lamp just goes out. `U-TRN-THEME-INVERT-AROUND-SUBJECT`: night to day while the subject holds still, here as a slow continuous lift (5 s) instead of a 0.3–0.8 s fade, for the calm register. `U-LOGO-LIGHT-REVEALS-STILL-MARK`: the mark never moves and light uncovers it; the dawn uncovers the still tower and sea from the horizon outward.
- Implementation: **built** (test clip covers f630 onward): `thetaAt`, `lampAt`, `dawnAt`, `glowAt` in `timeline.ts`; the same `World.tsx`; `Stamp` in `Lines.tsx`; camera keys in `Lighthouse.tsx`.

### Scene 5: Only the sea
- Passage: P5            Narration: none (on screen: "Now the sea is only the sea.")
- Time: 25.0–30.0 s (frames 750–900) · basis: estimated (no VO)
- Visual idea: the waves flatten into one calm blue; the last line darkens into place in even daylight, then a long hold.          Meaning served: ending · transformation + quote
- Composition: landscape: the line in italic on one row exactly where the first line was (x 38 % → ~81 % W, lantern height): the words take the light's place and bookend the film. portrait: two rows ("Now the sea / is only the sea.") right of the tower in the same place; the sea fills the lower 38 % as a calm blue field.
- Elements: world at dawn; the line (ghost layer + per-word ink).
- Animation: f675–795 crest amplitude falls to 8 %, glints fade, the lamp's glitter path is gone, the sea settles to deep blue (`C.drift`) · f760 the whole line ghosts in at 22 % (cut) · f766–809 words darken to full ink in reading order at uneven intervals (0, 6, 12, 17, 24, 29, 35 f), 8 f each, `C.reveal`, 3 × unit px rise, no blur · f809–900 3.0 s final hold; living detail = residual crest drift and a 3 % push.
- Camera: very slow push 0 → 3 % (f750–900, `C.drift`). Reason: no dead hold; the push is almost subliminal.
- Transition in / out: in: continuous from S4. out: end on the hold (cinematic ends on the reveal + a long hold, no CTA).
- Audio: `drone` sea only, fading −6 dB over the last 2 s · no other cues: the quiet is the ending.
- Patterns: `U-TXT-DIM-TO-INK-WORD-BUILD` (signature): words arrive dim and darken to full ink in reading order, paced by reading speed instead of VO timestamps, no accent colour (calm). `U-COMP-SINGLE-HUE-WORLD`: the world collapses to one cold hue as the warm light leaves.
- Implementation: **built**: `InkLine` in `Lines.tsx`, `calmAt` in `timeline.ts`.

## Test scope (representative partial render)
- `val2-night-*`: global f0–120 (4.0 s): S1's opening, the first flare, the reveal along the line, and the afterglow hold.
- `val2-dawn-*`: global f630–870 (8.0 s): the last half-second of the wind-down, the stop, the lit hold, the switch-off, the handoff, `lamp off`, the calm, and the last line with 2 s of its hold.

Both are windows onto the one global timeline, rendered with a negative `Sequence` offset: night test frame = global frame; dawn global frame = test frame + 630.
