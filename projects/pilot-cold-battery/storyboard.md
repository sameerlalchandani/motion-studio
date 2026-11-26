# Storyboard — pilot-cold-battery (v1)

Format **F1 dark-stage explainer** · 1080×1920 · 30 fps · 21.25 s (20.43 s VO + 0.8 s tail).
Timings are frames from `words.json` (placeholder SAPI voice). Every event is keyed to a spoken word in `engine/src/projects/pilot-cold-battery/Video.tsx`, so a new ElevenLabs take re-times the whole reel automatically.

| # | Words (start) | Visual | Patterns | Transition out |
|---|---|---|---|---|
| 1 | "Your phone didn't **lose** charge in the **cold**." 0.0 s | Phone flies in from below already moving (directional blur, settles ~8 f). Frost creeps over it on "lose"; the reading falls linearly 20 → 5 % (red) on "cold". | OBJ-FLYIN-BLUR, TXT-LIVE-COUNTER (linear = live process), CAP-KEYWORD-SELECT-BOX (red) | — |
| 2 | "It's **hiding** it." 2.68 s | Gold leader label "REAL CHARGE: STILL 20%" — gold = hidden energy (legend law). | TXT-LEADER-CALLOUT, CAP legend gold | Zoom-dive into the battery glyph (scale 6, dive ease, ~19 f) |
| 3 | "Inside the battery, lithium **ions** swim through a liquid." 4.16 s | Blur-dissolve from the glyph into the cell cross-section: anode / electrolyte / cathode; gold ions drift. Labels draw on their words. "Illustrative · not to scale" disclosure. | CAM-ZOOM-DIVE, TRN-BLUR-DISSOLVE, DIA-CROSS-SECTION-STACK, TXT-DISCLOSURE-NOTE | — |
| 4 | "Cold makes that liquid **sluggish**, so the voltage **sags**." 7.86 s | Cold tint floods the cell; ions slow to ~15 % speed; mono readout 3.90 V → 3.40 V (red). | FX tint, DIA flow, mono readout | Blur-dissolve + pull-out back to the phone |
| 5 | "Your phone reads the low voltage and **panics**: twenty percent becomes **five**." 11.56 s | Phone (frosted) at 20 %; red 3.40 V under it; counter expo-out 20 → 5 landing on "five". | TXT-LIVE-COUNTER (expo-out = fact landing), CAP legend red | — |
| 6 | "Warm it back up, the **ions** speed up, and the charge comes **back**." 16.0 s | Warm amber glow, frost melts; counter expo-out 5 → 20 green landing on "back"; sheen sweep; source footnote. | FX-SHEEN-SWEEP, TXT-SOURCE-FOOTNOTE, CAP legend green | Loop: settles to white 20 %, the opening state |

Source on screen: Battery University BU-502 (discharging at low temperatures).

## Post copy
- **Title:** Your phone isn't dying in the cold. It's hiding.
- **Caption:** Cold doesn't drain your battery — it makes the electrolyte sluggish, voltage sags, and your phone under-reads the charge. Warm it up and the % comes back. 🔋❄️
- **Hashtags:** #techexplained #battery #iphone #android #science #howitworks #lithiumion

## v1 QC (scripts/qc_render.py)
PASS spec (1080×1920, 30 fps, H.264 yuv420p, AAC) · PASS duration · PASS black frames · PASS silence · PASS frozen ·
WARN safe-zone: 6 frames (4.27–4.43 s) during the zoom-dive put bright phone edge in the IG button column — transient, accepted.

## Known pilot limitations
- Placeholder Windows SAPI voice (159 wpm vs reference ~202 wpm). Replace `voiceover.wav` with the ElevenLabs take and rerun `scripts/align_voiceover.py`.
- No SFX/music bed (reference SFX were never verified; see knowledge-base §10).
- Visuals are drawn in code (no external 3D renders).
