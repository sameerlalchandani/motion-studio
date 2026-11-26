# Report: 03 Loop smart bottle (premium product film)

## Label
**Storyboard (all 5 scenes) + partial render (stills and a muted clip) of scenes S3 + S4.**
- **Covers:** 9.6 s of the 20 s film (film time 5.0–14.6 s).
- **Variants:** all 4 are registered, and stills were checked in all 4.
- **Not a full production:** S1, S2 and S5 exist only as storyboard, and there's no voiceover, sound design or mix.

**Gates:** the script and storyboard approval gates were **waived for this validation test only**, per `VALIDATION_BRIEF.md`. In a real job the studio would stop at both.

## Files
- **Planning** (this folder): `brief.md`, `script.md`, `semantic.md`, `storyboard.md`.
- **Code** in `engine/src/validation/v3/`:
  - `Bottle3D.tsx`: new procedural 3D bottle plus floor shadow
  - `beats.ts`, `camera.ts`, `LoopTest.tsx`
- **Registration:** `engine/src/validation/V3.tsx` registers `val3-glowring-{portrait,landscape}-{dark,light}` (288 f, 30 fps). No other file was touched.
- **Stills** (`stills/`, scale 0.5, `--gl=angle`):
  - portrait-dark: f060, f174, f223, f224, f287
  - landscape-light: f060, f174, f223, f224, f287
  - portrait-light f060 and landscape-dark f223
  - f223/f224 is the match-cut pair: the last 3D frame and the first app frame.
- **Clip:** `test.mp4` (portrait-dark, muted, 540×960, 288 frames, yuv420p).

## Visual strategy
**One ring of light carries the whole idea.** The reminder is a light on the cap, and the day's intake is the same ring in the app. So the film is lit rather than decorated.

**One hero object.** A single true-3D bottle in the Studio, with a dark cap in both themes so the light always sits on a dark face.

**One meaning colour.** `cold` stands for both light and water.

**Premium pacing.** Slow moves: push, yaw drift, breathing glow.

**One continuity move, spent where product ads should spend it.** The cap ring turns into data through an anchor-locked match cut, and the fill keeps sweeping across the cut.

**Why this differs from the other genres (no shared template):**
- No caption band, keyword boxes or black stage (Layer A).
- No diagram or chart grammar (explainer and data pieces).
- The type is a hierarchy stack with one italic-serif accent, not word-by-word captions.
- The camera follows product-viz grammar (hero angle, crane to overhead), not explainer pull-outs.
- The "data" is one UI ring that exists because the hardware ring exists. It isn't a chart.

## Self-critique (`workflows/quality-control.md`; self-scored from the stills, the clip strips and the frame maths)
The QC workflow asks for a separate critic subagent with fresh eyes. That wasn't run in this validation. Scale is 1–5, where 5 is studio-grade.

| Question | S3 cap glows | S4 sip → ring | Why |
|---|---|---|---|
| 1 Opening grabs | 4 | n/a | The camera push and bottle yaw are already moving on f0, and the ring ignites on "glows" (f24). The real hook is in S1/S2, which aren't built. |
| 2 Easy to follow; each scene born from the last | 4 | 4 | S3 to S4 is one continuous shot, and the sip puts the glow out. The cap ring becomes the app ring at the same centre and radius, computed from the 2D layout and confirmed in f223/f224 and the clip strip. The sip is the weakest read: the bottle tipping toward the lens with no person can look like a camera move. |
| 3 Type readable, clear hierarchy, no collisions | 4 | 3 | S3's hierarchy stack reads well in both aspects. In S4, the phone bezel passes behind the super for about 10 frames after the cut (f226–236), the landscape callout label is about 28 px (below the 40–44 px guide), and the app text is phone-scale. |
| 4 Light and shadows intentional and consistent | 4 | 3 | The cold point light and halo spill onto the cap, a cold tint pool follows the glow, and the two-layer floor shadow matches the key light. But overhead frames show the cast shadow as a grey smudge near the frame edge. The Studio floor pool also lightens the dark ground just before the cut, so the ground brightness jumps at the cut. |
| 5 Objects convincing | 4 | 4 | The bottle has real proportions, a rounded base and shoulder, a soft-touch cap, a light-pipe ring, an etched wordmark and anodised reflections. On dark the body reads more navy than graphite. The app shows a real state: header, ring, counter and sip log. |
| 6 Transitions smooth and motivated | n/a | 4 | The cut is motivated by "fills one ring", and the arc sweep continues across it on one shared curve (confirmed in the clip strip). At the cut, the 3D ring's milky diffuser becomes the 2D hairline track, which is a visible change. |
| 7 Pacing: no dead holds, nothing rushed | 4 | 3 | Every hold breathes. S4 packs sip, callout, two supers, crane, cut, pull-back and counter into 6 s, and the callout is readable for only about 0.7 s. |
| 8 Portrait designed; light theme as considered as dark | 4 | 4 | Each aspect is recomposed: a stack in portrait, a two-column page in landscape. In landscape the cut scale is 2.3 instead of 2.6, so the phone clears the super. The light theme has its own materials: stone body, ink cap, warm shadows. |
| 9 Anything generic or AI-looking | 4 | 4 | The only glow is the product's own light, there are no floating cards, and staggers are uneven. The supers are restrained. The "energetic ending" (S5) is designed but not built. |

**Overall: S3 ≈ 4, S4 ≈ 3.5.** In a real job, S4 would be fixed and re-rendered before delivery.

**Top 3 fixes:**
1. Make the sip read clearly: a shorter tip, the floor shadow visibly separating, or a lower camera.
2. Keep the super clear in the first frames of the pull-back, and enlarge the callout label in landscape.
3. Hide the floor pool from the overhead view so the ground stays constant across the cut, and trim the cast-shadow plane.

**Fixed during the run:**
- The callout text was falling off-frame.
- The app header collided with the super at the cut.
- The status bar collided with the super during the pull-back.
- The light-theme body blew out to white.
- The light-theme bottle had no shadow.
- The progress arc started off 12 o'clock after the bottle turned.
- The arc colour jumped at the cut.
- The etched mark read upside down from overhead.

**Impeccable lenses:**
- **Hierarchy:** one hero per beat.
- **Type:** two families plus a mono, with one serif accent per scene.
- **Colour:** one meaning colour plus ink.
- **Contrast:** supers are body text on ground (well above 4.5:1), and "one ring." uses the theme's own `cold`.

## Not verified
- **Audio:** there's no VO, music or SFX. Cue frames in the storyboard are plans, and sync is untested.
- **Timing:** all timing is estimated from reading speed, with no `words.json`. The full 20 s pacing is untested, because only 9.6 s is built.
- **Motion:** checked through stills, one half-resolution portrait-dark clip and two frame strips. `qc_render.py`, the critic subagent and loudness weren't run, and the other three variants weren't rendered as clips.
- **S1, S2, S5** are storyboard only, so the energetic ending is designed but not proven.
- **Safe zones** were checked by eye on the stills, not by `qc_render.py`.

## Library gaps and bugs
- **No 3D product object other than `Phone3D`.** `Bottle3D` was written locally (lathed body and cap, light ring with glow and arc states, etched mark, floor shadow). A generic lathe-product component would be a useful library addition.
- **Studio contact shadows don't ground tall objects.** They only see a cylinder's base disc. Worked around with a local `FloorShadow`.
- **The Studio has no animated light.** S2's light reveal (`U-FX-LIGHT-MASK-REVEAL`) needs one, and the softboxes are fixed per theme.
- **The Studio floor pool shows from overhead,** which changes the ground colour before a 3D-to-2D cut.
- **`Callout` with the label on the left:** the text box spans from x = 0 to the label point, with no safe-area clamp. The label is fixed at 34 × unit, about 28 px in landscape.
- **`ProgressRing`'s centre only takes a static string,** so a live counter needs an overlay. A `centerNode` prop would fix it.
- **`KineticHeadline` has no dim-to-ink mode** for `U-TXT-DIM-TO-INK-WORD-BUILD`, which S1 needs.
- **No CTA or end-card component,** no shockwave ring, and no ring-to-pill morph. S5 needs all three.
- **Tooling:** one `remotion still` call failed with an intermittent "Failed to fetch font" error, probably from other renders running at the same time. A retry succeeded.
- *(Lead-session note: the agent flagged `UNIVERSAL_MOTION_DESIGN_DNA.md` as missing and `docs/validation/` as empty. Both were still being written when this validation started, and both exist now.)*

*(Report text written by the validation agent. Saved to disk by the lead session because subagent writes of `report.md` were blocked.)*
