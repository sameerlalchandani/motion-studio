# 01 · Report: How a passkey replaces your password

## Label: **partial render (clip)**
- **Done:** concept, script (89 words, est. 29.1 s), semantic pass, and the full 9-scene storyboard.
- **Built:** scenes 7 + 8 as real Remotion code in all 4 variants. That's 8.9 s of the piece, from "Your phone signs it…" to "You're in."
- **Rendered:** 10 stills, all checked, and one muted MP4 (portrait-dark, scale 0.5, `test.mp4`).
- **Not watched:** the MP4 was judged from stills only.
- **Gates:** the approval gates were **waived for this validation run only** (user pre-approval in `VALIDATION_BRIEF.md`).
- **Not done:** VO, sound, QC script, critic agent.

## Files
- Docs: `brief.md`, `script.md`, `semantic.md`, `storyboard.md` (direction block + 9 scenes, real pattern IDs), `test.mp4`, `stills/`.
- Code in `engine/src/validation/v1/`:
  - `words.ts`: estimated word timeline, same shape as `words.json`.
  - `beats.ts`: test frame 0 = piece frame 494.
  - `objects.tsx`: seal, imprint, stencil, challenge card, sign-in button, well, tray.
  - `SignMatch.tsx`: the two scenes.
- `engine/src/validation/V1.tsx` registers `val1-signmatch-<portrait|landscape>-<dark|light>` (266 f).
- Stills (scale 0.5):
  - portrait-dark: f70 (biometric ring), f182 (stencil hunt), f196 (snap), f240 (signed in)
  - landscape-light: f70, f125 (card on the wire), f182, f240
  - portrait-light: f196
  - landscape-dark: f100 (stamp impact)
- `npx tsc --noEmit` passes.

## Visual strategy
**One persistent set:** phone, wire and website, with one payload followed at a time.

**The metaphor:**
- The private key is a solid wax-style **seal** with a seeded lobed edge.
- The public key is the **outline stencil** of that same edge.
- Signing is the seal's **imprint** on the challenge card.
- Verifying is the stencil **fitting** the imprint.
- All three shapes come from one geometry function, so the fit is exact by construction.

**Layers:**
- Layer A supplies only the caption grammar: house caption, meaning-coloured keyword boxes, and a portrait scrim, for muted social viewers.
- Layer B supplies the object behaviour.
- The signature move is the stencil's hunt and snap on "match" (`U-OBJ-CONVERGE-HOLD-SNAP-LOCK`).

**Why this isn't a shared template:** the meaning is a relationship between two parties and an object passing between them. So the frame is a physical set with a camera following the payload.
- Portrait is a vertical world the camera trucks through.
- Landscape stages both parties side by side.
- There's no chart, axis, title-card rhythm, 3D hero or dive, which separates it from the data, documentary and battery-cold genres.

## Self-critique (quality-control.md lenses, scored on stills; not an independent critic pass)
| Lens | Score | Why |
|---|---|---|
| Readability | 4 | Captions are house size and stage labels are at least 26 px. The mono challenge code is bold. The landscape phone header nearly fills the phone screen width: tight but legible. |
| Timing | 4 (estimated) | Each action sits on its word via `beats.ts`: lift on "signs", ring across "quick face or fingerprint", stamp on "check", card leaves on "The site", stencil on "public", snap on "match", morph on "You're". The hunt holds about 1 s. All timing is estimated; there's no VO. |
| Hierarchy | 4 | One hero per beat: the seal, then the card, then the stencil. The site window's right third is empty in both aspects, which costs some balance. |
| Variety | 4 | All the moves differ: anticipation + arc lift, closing ring, stamp fall, carry along the wire, rotated hunt with stepped ticks, one-frame snap + ring, container morph. |
| Safe areas | 4 | Portrait captions sit on a scrim, so the wire never crosses the words. The phone's text is kept below the frame in the site view (fixed after a still caught it in the IG bar zone). In landscape, the site panel's right edge passes the 1800 px safe line during the phone push (a panel only, no text). |
| Both themes | 4 | Light reads as warm paper with tinted shadows, and the meaning colours hold up on it. On dark, the empty well looks like a heavy black hole while the seal is lifted. |

**Fixed from stills:**
- Spiky seal teeth read as a gear or a virus, so the edge became a lobed wax seal.
- Three inner marks read as a face. Removed.
- The biometric ring overlapped the code. The ring got smaller and the imprint moved lower.
- In portrait the site window sat cropped behind the caption. The world got longer, and the scrim was added.
- In landscape the header collided with the card and the site was cropped. The card and camera were resized.
- The scrim showed as a visible band in landscape light, so it's portrait only.

**Still weak:**
- The empty right third of the site window.
- The snap's colour flip is a straight colour blend, so blue → green passes through teal and navy. A cross-dissolve would be cleaner.
- No motion blur on the fast portrait card travel (about 1,180 px in 32 f).
- The dark well.

## Not verified
- **Audio sync:** no VO exists. The SFX cues are storyboarded but not exported or mixed.
- **Full piece:** full-length timing, and scenes 1–6 and 9, which exist only in the storyboard.
- **Motion feel:** the MP4 is rendered but unwatched.
- **QC:** `qc_render.py`, loudness, and the separate critic pass weren't run.
- **Landscape safe area:** the overrun comes from layout maths, not a measured overlay.

## Library gaps and bugs
No fallback was needed. Library B was present and used (`ProgressRing`, `CameraRig`), along with library A (`AppWindow`, `PhoneFrame2D`, `carryRect`) and v2 (`Environment`, `ContactShadow`, `shadow`, `StageCaption`).

No library bugs were found. These gaps were each worked around locally:
1. **No caption-scrim component** (Layer A CAP-SCRIM-BAND). A local `CaptionScrim` was written.
2. **No estimated word-timeline helper** for work without a VO. A local `words.ts` was written; it's a candidate for `lib/timeline.estimateWords()`.
3. **No helper to blend two theme colours** for state flips. A local `mixColor` was written.
4. **`CameraRig` has no additive spring punch.** A scale wrapper was used instead.
5. **`ProgressRing` has no `outAt` or opacity exit.** It was wrapped.
6. **`PhoneFrame2D` and `AppWindow` have no "already present" mode.** `enter="cut"` with a negative `at` works, but it isn't obvious.

One `remotion still` call crashed in the bundler (a Rust panic) and succeeded on re-run. It didn't recur.

*(Report text written by the validation agent. Saved to disk by the lead session because subagent writes of `report.md` were blocked.)*
