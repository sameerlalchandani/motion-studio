# Loop film: QC and critic record (portrait-dark only)

## Pass 1 (render 1)
- **`qc_render.py`**:
  - Spec, black, silence, loudness (−14.0 LUFS, −1.6 dBTP), frozen and holds all PASS.
  - Safe: WARN at 12.53–12.67 s. The phone at cut scale fills the frame for about 5 frames right after the match cut. It's a deliberate transient, so it's accepted.
- **Mix:** the first SFX levels sat 15–20 dB under the bed and were inaudible. Fixed with `--sfx-trim 12` and per-cue gains. A click peak drove 4.8 dB of limiting, so the click gains were lowered; limiting is now at most 1.2 dB.
- **Critic subagent** (fresh eyes, contact sheet + transition strips + stills). Scores:
  - S1: hook 2.
  - S2: type 2.
  - S3: story 2, pacing 1, generic 2.
  - S4: objects 2, generic 2.
  - S5: transitions 2, generic 2.
- **Critic's top issues:**
  1. The cap was already lit before "the cap glows", so the ignition showed no change.
  2. The shockwave ending looked broken (phone and bottle layered wrong), the green ring wipe was flat, and the spin was invisible on a round bottle.
  3. There was no type system: five different emphasis devices, letter-spacing on the wordmark, a dot-grown CTA. The "+250 ml" HUD callout read as an AI tell.

## Fixes (render 2)
- **S2:** the ring stays dark. The point of light from S1 becomes the 3D light that reveals the cap and then travels down the body. **S3's ignition is now the first time the ring lights.**
- **S5:** **reverse match cut.**
  - The full app ring cuts back to the real cap ring at the same centre and radius, using `topPose(a, 1)`.
  - The ring lights, and the camera descends to the hero angle as the bottle turns its mark to the lens.
  - This replaced the shockwave and the spin.
- **Type:**
  - Instrument Sans for every super, with the Instrument Serif italic as the only emphasis (*drink*, *Loop*, *glows*, *counted*, *one ring*, *reached*). No colour or weight emphasis.
  - The wordmark is set tight with a mask rise.
  - The CTA is a solid pill.
  - The app uses one family, and its greys were raised.
- **Removed** the "+250 ml" callout.
- **App:** the sip log is present from the cut (no pop-in).
- **3D arc:** draws in the exact data colour, so it matches the app arc across the cut.
- **Light:** the cold stage tint now follows the ring's light only, so there's no unexplained haze.
- **End card:** the bottle is framed lower, clear of the wordmark stack.

## Final (render 3, delivered)
- **What changed:** the end-card bottle is framed lower. Rendered at full size on one worker at low priority.
- **`qc_render.py`:**
  - Spec (1080x1920, 30 fps, 20.00 s, 8.7 MB), black, silence, frozen and holds all PASS.
  - Loudness: -14.1 LUFS, -1.7 dBTP, LRA 2.4 LU, limiter gain reduction at most 1.4 dB.
  - Safe: WARN at 12.47-12.8 s, the same deliberate phone-fills-frame transient after the match cut.
- **Contact sheet:** 24 frames checked by the lead session.
  - The cap is dark until "glows".
  - The match cut to the app ring and the reverse cut back to the real cap ring at 461/463 both line up.
  - The end card holds clear of the wordmark.

## Not verified
- No second critic pass on render 2. The fixes were checked by the lead session on a half-size draft (contact sheets).
- Audio was checked by meters only (loudness, true peak, SFX vs bed levels). Nobody has listened to it.
- The other three variants weren't rendered, by request.
