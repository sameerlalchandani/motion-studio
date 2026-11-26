# battery-cold-v2 QC (critic pass)

Reviewed 23 Nov 2026 from the four renders, 1 fps contact sheets, 30 fps frame strips around every transition and full-res stills (0.0, 3.2, 6.5, 10.6, 13.0, 17.0, 21.2 s per variant). Working files: `scratchpad/critic/`.
Voice is a placeholder, so only timing was judged. Mechanical QC passes, except the portrait safe-zone WARN, which is real (see fix 5).

Variants: **PD** portrait-dark, **PL** portrait-light, **LD** landscape-dark, **LL** landscape-light.

## 1. Scene scores (1–5, 5 = studio grade)

| Scene | PD | PL | LD | LL | Reason |
|---|---|---|---|---|---|
| Open 0–1.4 s | 3 | 3 | 3 | 3 | It moves on frame 0 (phone rises), but the picture is a calm "20 %, health normal" screen with no tension. The phone's bottom is cropped by the frame edge for frames 0–6. In landscape the right half stays empty for 2 s. |
| Reveal 1.4–3.4 s | 2 | 2 | 3 | 3 | The 20→5 drop reads well and lands on "cold." In portrait the key idea ("Still inside: 20%") is a 22 px chip inside the phone, and on light it is 3.0:1. Landscape's big "Phone shows 5% / Actually inside 20%" pair works. On LL the frost washes "Battery" down to 2.6:1. |
| Dive 3.9–4.8 s | 2 | 2 | 2 | 2 | A push-in that ends in a blur-dissolve through grey fog: frames 133–137 show no subject at all. There's no match between phone and cell. In portrait the caption "Inside" sits on the phone's header at f127–129. In landscape the phone exits left while the 5%/20% readouts stay pinned, then fade out on their own. |
| Cell 4.8–7.8 s | 3 | 3 | 4 | 3 | A clean, readable diagram with good ion trails. But it's a flat tilted card, and in portrait the bottom 35 % of the frame (y 1260–1920) is empty. On light the electrolyte is already pale sky blue, so it reads as "cold" before the cold arrives. |
| Cold 7.8–11.3 s | 2 | 2 | 3 | 2 | "Cold" (7.86 s) lands with no visual event. All that changes is a faint grey haze on the anode edge from about 8.4 s, and the trails shortening on "sluggish." There's no colour shift and no frost on the electrolyte. The voltage plot is a 215 px red stub over an 800 px grey baseline and looks unfinished. |
| Pull-out 11.3–12.0 s | 2 | 2 | 2 | 2 | The cross-zoom itself is quick and fine, but continuity breaks: we left the phone at 5 % and it comes back at 20 %. A "Still inside" ghost flashes at f339–340, and "so the voltage sags." overlaps the phone top at f340–342. |
| Drop 12.0–15.2 s | 2 | 2 | 3 | 3 | This re-runs the opening drop. Portrait holds a near-static phone from 12.0 to 13.9 s. The reading ticks **up** 20→21→20 at f421–428, which reads as a bug. The landing (f441) is 5 frames before "five" (14.90), which is fine. Landscape gets big 3.40 V / −8 °C readouts at 13 s, which helps. |
| Warm 15.9–18.5 s | 2 | 2 | 3 | 3 | The warm pool is a faint amber smear off to the side and never lights the phone. Frost melts as a plain opacity fade. The hero "5 %" stays frozen red for 2.6 s while the real change happens in 20 px table rows. "The ions speed up" plays over a phone, with no ions on screen. On light the warm pool is nearly invisible. |
| Recovery + end 18.5–21.43 s | 3 | 3 | 3 | 3 | The 5→20 count lands on "back." at 19.33 s, which is good sync. Then at f604 green "Charge restored" snaps to white "Battery health normal", undoing the payoff. The caption clears at 20.47 and roughly 1 s of near-identical frames follows. No final beat. |
| **Average** | **2.3** | **2.3** | **2.9** | **2.7** | |

All nine scenes are below 4 in at least one variant, so every scene needs a fix.

## 2. The nine questions

1. **Does the opening grab attention?** Partly. It moves on frame 0, but the first 1.3 s is a normal-looking phone. The tension (the drop) only starts at 1.5 s. The hook is spoken and nothing on screen asks it.
2. **Is the story easy to follow?** The middle works: phone, then inside the cell, then voltage. The structure breaks it: the phone shows 5 %, the cell scene comes, then the phone returns at 20 % and drops again. Viewers see the same event twice and a state that rewinds. The cell is born from a grey blur, not from the phone.
3. **Typography?** The caption is clean, with good hierarchy and the bold/regular split. Problems:
   - The key reveal in portrait is 22 px.
   - Light-theme gold fails contrast: "Still inside" 3.0:1, "Lithium ions carry the charge" 2.85:1.
   - Caption and phone collide at 4.23–4.30 s and 11.33–11.40 s.
   - Big readouts set the unit at full size ("3.40 V", "5%"), against the direction's "unit smaller and muted".
   - The keyword box with corner handles copies a Figma selection box; it's a house choice, but it is the most "template" thing on screen.
4. **Light, gradients, shadows?** Not consistent:
   - Landscape's floor light pool is centred at x≈960 while the phone stands at x≈350–660, so the object isn't standing in its own light.
   - In LL the phone floats about 60 px above its blurred shadow.
   - Portrait has no contact shadow you can read.
   - The warm light never touches the object.
   - The screen has no glass specular, so it reads as a matte print.
5. **Do objects convince?** The phone body is decent. The frost is the weakest material: on dark it's grey fibrous noise with charred black edges that reads as mould or burnt paper; on light it's a milky blur that looks like compression. The cell is a flat tilted card with no thickness, casing or terminals. The bottom 35–40 % of the phone screen is empty black UI in every phone shot.
6. **Transitions?** The signature dive is the weakest moment in the piece: a blur-out to empty fog. The pull-out is technically OK but breaks continuity. Everything else hard-cuts or fades.
7. **Pacing?** It isn't rushed, but it sags in three places:
   - 2.0–4.0 s holds on "5 %" with only a tiny chip arriving.
   - 12.0–13.9 s is a static phone.
   - 20.47–21.43 s is an empty tail.

   The cold scene runs 3.5 s with almost nothing visibly changing.
8. **Portrait vs landscape, light vs dark?** Landscape is the designed one, with readout columns. Portrait is the landscape phone shot enlarged, not recomposed: it drops the readouts, puts the phone bottom at y≈1845 under the IG caption bar, and leaves the lower 35 % empty in the cell scenes. Light isn't an inversion but it's under-designed: frost is invisible, warm light is invisible, gold fails contrast, and objects float.
9. **Anything generic or AI-looking?**
   - The blur-dissolve dive.
   - Fade-on-everything: frost fades, warm pool fades, readouts fade.
   - The vague amber glow standing in for "warm".
   - The half-drawn sparkline.
   - The Figma-handle keyword box.
   - The ion streaks are uniform: every ion moves left to right at a similar speed and trail length.

Impeccable lenses: hierarchy is good in landscape and weak in portrait, where the reveal is buried in the UI. Typeset is good. Colour per meaning is respected (cold blue, danger red, ok green, energy gold). Contrast fails on light gold and frosted UI.

## 3. Top 8 fixes, ranked by impact

1. **Fix the phone-state continuity so the drop happens once.**
   - Keep the cold open (20→5 at 1.5–2.0 s).
   - From the pull-out (f338) on, the phone must come back **frosted at 5 %** with the dashed "20 % inside" ghost bar, not at 20 %.
   - Replace the second 20→5 count (f414–441) with the cause made visible: on "reads the low voltage" (12.36–12.84 s) draw a line from the 3.40 V row to the gauge. On "panics" (13.08) flash the warning subtitle. On "twenty percent becomes five" (13.88–14.90) animate the ghost bar collapsing into the red 5 % sliver, landing on "five" at f447.
   - Delete the 20→21→20 tick-up at f421–428.
2. **Make cold a visible event in the cell at f236 ("Cold", 7.86 s).**
   - A `theme.meaning.cold` tint pool sweeps across the electrolyte from the left over about 14 frames.
   - The electrolyte darkens and desaturates.
   - Frost crystals grow in from the casing edges.
   - On "sluggish" (8.70 s) ion speed eases to about 20 % and trails shrink over 20 frames. Ions should crawl, not freeze to dots (they look stopped from 9 s on).
   - On light, start the electrolyte warm-neutral (not sky blue #c5e3ee) so the cold shift reads.
   - Redraw the voltage plot as a full-width line that dips from 3.62 to 3.40 V in sync with "sags" (10.26 s). No stub over a long empty baseline.
3. **Rebuild the signature dive as a match cut, with no subjectless frames.**
   - Push the camera into the dashed "20 % inside" ghost bar (portrait about x 285–380, y 1050–1085). That rect scales up and *becomes* the cell card: same corner radius, same tilt, and the ion field fills where the dashed fill was.
   - Remove the blur-to-fog at f130–137.
   - Hide or shorten the caption during f125–131 so "Inside" doesn't sit on the phone header.
   - In landscape, parent the "Phone shows / Actually inside" readouts to the camera move so they leave with the phone, or exit them 6 frames earlier with an accelerate-out.
   - Run the pull-out (f338–345) as the exact reverse: the cell card shrinks back into the ghost bar.
4. **Recompose portrait for IG and give it the readouts.**
   - Scale the phone to about 0.72 so it spans y ≈ 470–1420, which ends above the caption bar instead of at y≈1845.
   - Use the freed band (y 1470–1640) for the landscape's paired readouts: "Phone shows 5 %" (red) and "Actually inside 20 %" (gold). Mono numbers at least 96 px, labels 28 px, units at about 0.5× and muted.
   - In the cell scenes, raise and enlarge the cell (card y ≈ 520–1150) and place the voltage readout and plot in y 1200–1560, so the bottom third isn't empty.
5. **Replace the frost material.**
   - Use crystalline edge frost: fine dendritic or feathered noise, tinted cold blue-white, alpha ramp 0.7 at the bezel to 0 by the hero number, plus a thin specular glint that moves with the phone's tilt.
   - On light, add a cool-blue tint and a slightly darker crystal edge so it reads on paper. Never fog the UI text: LL "Battery" is currently 2.6:1.
   - Melt by animating the mask threshold so the edge recedes toward the bezel over about 40 frames from "Warm" (16.0 s). Drop the plain opacity fade.
6. **Make warmth light the object, and show the ions on "the ions speed up".**
   - Put the warm key behind and above the phone with a warm rim on the frame edge and a warm cast on the floor, ramped over 30 frames from 16.0 s. On light, raise the pool's saturation until it's visible.
   - For 17.3–18.5 s ("the ions speed up"), cut briefly back to the cell, or show it as an inset below the phone: electrolyte warming, trails lengthening, speed back to 100 %.
   - Return to the phone for "and the charge comes back" (18.5 s).
7. **Land the ending.**
   - Remove the green→white snap at f604. Keep "Charge restored" green to the end.
   - Replace the dead 20.47–21.43 s tail with a final beat: a slow settle push of 2–3 % scale, contact shadow tightening, and one end line, e.g. "Cold hides charge. Warmth brings it back."
   - Or trim the video to about 20.3 s.
8. **Ground the objects and fix the type details.**
   - Centre the landscape floor light pool and `ContactShadow` under the phone (x≈500, not 960).
   - In LL, close the 60 px float gap between the phone bottom (y≈865) and its shadow.
   - Add a two-layer contact shadow under the portrait phone and under the cell card.
   - Set units at about 0.5× size and muted on every big readout ("3.40 V", "−8 °C", "5 %", "20 %").
   - Darken the light-theme gold/energy text to at least 4.5:1 for small labels. "Still inside" is 3.0:1 and "Lithium ions carry the charge" is 2.85:1.
   - Keep the caption clear of the phone during both camera moves.

## 4. Verdict

**Not studio grade yet.** Average scores are 2.3 for both portraits, 2.9 for landscape-dark and 2.7 for landscape-light. Typography, colour-per-meaning and word sync are close. The craft that should carry an explainer like this is missing.

**The single biggest gap is that the cause never shows on screen.** Cold arrives in the cell with no visible change. The dive into the cell is a blur, not a connection. The phone rewinds to 20 % and repeats the drop instead of showing how a low voltage becomes a false 5 %. Fixes 1–3 close that gap. Fixes 4–8 are polish.

## Lessons for docs/FEEDBACK.md
- Story-state continuity: any object that leaves frame must come back in the state it left in. Add a check that diffs the hero state before a dive and after the pull-out.
- A keyword in the voice ("Cold", "ions") needs a visible on-stage event within 3 frames, not only a caption box.
- Portrait needs its own information design. If landscape carries a readout column, portrait needs an equivalent band; it can't be dropped.
- The signature transition should be a match cut through a shared shape. A blur-dissolve is a fallback, not a signature.
