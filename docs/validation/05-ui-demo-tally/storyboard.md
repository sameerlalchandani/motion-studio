# 05 · Tally: storyboard (approved for test only; gate waived for validation)

## Direction block
- **Mode:** Intelligent Auto. **Layer:** B only (product UI demo; Layer A's caption band and black stage would compete with the app).
- **Register:** friendly product demo, calm-to-light-playful. Holds ~1 s between interactions, one interaction per 2–3 s beat (`STORYTELLING_AND_PACING_GUIDE.md`, SaaS row). Curves: `C.heavy` for carries and camera, `C.land` for arrivals and the touch path, `C.whip` for state flips, springs (damping 0.6–0.85) only on transforms (chip pops, thumbnail receive, tap press).
- **Type:** *Bricolage Grotesque* for the headline slot: warm and a little characterful, it sounds like friends on a trip rather than a fintech. *Manrope* for the app UI: a friendly geometric consumer-app face that stays neutral inside a phone. *Geist Mono* for the receipt print and **every amount**: the receipt is thermal mono, and the price stays mono from paper to app, so the number never changes face.
- **Meaning colours:** **brand** (violet) = Tally and *your* selection (scan line, detection boxes, selected row, filled chips, headline emphasis). **ok** (green) = assigned / settled. Nothing else is coloured. Danger, cold and energy are unused.
- **Theme:** dark = a dim café at night, brand pool behind the phone. Light = warm paper world, tinted shadows. The receipt **photo** keeps physical colours in both themes (dark table, white paper) because it is a photograph, not UI; both still come from theme tokens.
- **Depth:** layered 2.5D. Flat UI (PhoneFrame2D, shadows from `shadow()`), elements lift off the plane with real shadows when carried, `CameraRig` for the portrait dive. No 3D: the app UI is the subject, and a 3D phone would make the UI harder to read for no gain.
- **Hero object:** the phone running Tally, constant from S2 to S6. Landscape: fixed anchor on the left; the right half shows what each action produces.
- **Signature move (once):** a printed receipt line lifts off the photo and lands as a tappable app row. Mid-flight the paper turns into app surface and the Portuguese mono print becomes the English sans name; the price stays mono.
- **Captions:** no caption band. One headline slot per aspect that rewrites itself per passage (stated motif, `U-TXT-SLOT-REWRITE`); it doubles as the muted-viewing caption.
- **Sound approach:** UI foley, not music hits. Soft shutter, a paper `tick` as each row lands (uneven, follows the lift offsets), `ui-tap` on every tap, a short `shimmer` only on the Everyone cascade, `swish-soft` on the send, `pop` per paid tick. Light acoustic bed ducked under VO. Must still read fully muted.

Timing basis for every scene: **estimated (no VO)**, 30 fps, 750 frames total.

---

### Scene 1: Who had the prawns
- Passage: P1  Narration: "Dinner for six, one receipt, and nobody remembers who had the prawns."
- Time: 0.0–4.0 s (frames 0–120) · basis: estimated (no VO)
- Visual idea: a long café receipt drops onto the stage and settles; six blank name chips sit in a row with "€?" under each.  Meaning served: hook / problem · event
- Composition: portrait: receipt centre-stage y 560–1300, chips row under it y 1380, headline slot top (y 200). landscape: receipt left-of-centre (x 300–760), chips arc on the right half, headline top-right (x 960, y 110).
- Elements: receipt prop (same `ReceiptPhoto` paper, without the table), six chips (TallyScreen chip style, blank), `KineticHeadline` "Who had the **prawns**?"
- Animation: f-6→14 receipt already falling on frame 0, lands with a small paper flex (`U-OBJ-DROP-IMPACT-SETTLE`, soft variant: 6 % squash, springTo damping 0.7); f18–40 chips rise with `react(i)` offsets; f22 headline word rise; f70–100 the "€?" under each chip flickers between guesses (2-frame steps, mono) to show nobody knows; prawns line on the receipt gets a brand underline wipe on "prawns" (f92).
- Camera: slow push-in 3 % across the scene (`CameraRig` z), breath 2 px. Reason: keeps a mostly static problem frame alive.
- Transition in / out: in = cold open on a moving object. Out = continuity: the phone rises from below the frame in S2 *over* the receipt; no cut.
- Audio: `impact` (soft, −8 dB) at f4 paper lands; `tick` ×6 on chip arrivals.
- Patterns: `U-OBJ-DROP-IMPACT-SETTLE` (signature): real object landing makes frame 0 move and makes the paper physical; softened because unsuitable for "calm… pacing where a slam feels crude". `U-COMP-ACCENT-AMONG-IDENTICALS` (signature): six identical blank chips, the problem is that none is distinguished yet.
- Implementation: reuse `ReceiptPhoto` paper layer (split out a `ReceiptPaper` component), chip markup from `TallyScreen`. No assets.

### Scene 2: Snap it
- Passage: P2  Narration: "Snap it with Tally."
- Time: 4.0–6.6 s (frames 120–198) · basis: estimated (no VO)
- Visual idea: the phone rises over the receipt; its screen is the viewfinder already framing the receipt; one tap on the shutter freezes it into a photo.  Meaning served: setup · interface
- Composition: portrait: phone rises to its S3 rest (x 240, y 430, w 600); the receipt behind it is now *inside* the viewfinder. landscape: phone slides in from the left to its anchor (x 300, y 64, w 460); the physical receipt stays right, the viewfinder on screen shows it.
- Elements: `PhoneFrame2D`, camera UI (shutter ring, corner guides in brand), `TapDot`, `KineticHeadline` "Snap it."
- Animation: f120–146 phone rises (`panelMotion` rise, C.land); f146–160 corner guides snap to the paper edges (C.whip); `TapDot` arrives f166, press f168: shutter dips, white flash 2 frames, viewfinder freezes. landscape: f170–196 the frozen photo is released from the shutter and flies to its floating card spot on the right (`arc()`), replacing the physical receipt, which is out of focus behind it (`U-UI-CLICK-SPAWNS-OUTPUT`).
- Camera: locked (with breath). Reason: the phone is moving; a moving camera would double the motion.
- Transition in / out: in = the phone is born over S1's receipt (dive-into-window logic, the screen already shows the next scene). Out = continuity into S3: the frozen photo is the object the lines lift from.
- Audio: `swish-soft` f122 phone rise; `ui-tap` f168; shutter click (from `ui-tap` family, −4 dB).
- Patterns: `U-TRN-DIVE-INTO-WINDOW` (signature): the screen is an opening that already shows the receipt. `U-UI-CLICK-SPAWNS-OUTPUT` (signature): the press releases its output from the button itself (landscape photo flight). `U-UI-CURSOR-CLICK-STATE-FLIP`: shutter dip + state flip.
- Implementation: library `PhoneFrame2D`, local `TapDot`; new viewfinder layer (corner guides) local to the project.

### Scene 3: Every line becomes an item  (BUILT in the test, test f0–90)
- Passage: P3  Narration: "Every line becomes an item."
- Time: 6.6–9.6 s (frames 198–288) · basis: estimated (no VO)
- Visual idea: the app scans the photo; each printed line lifts off and lands as an app row; the photo is absorbed into the bill's header thumbnail; the total counts up.  Meaning served: explanation · transformation
- Composition: portrait: photo fills the phone's content area (logical 12,166 → 366×488), rows land in the same area, header thumbnail top-left of the screen. landscape: photo is a floating capture card on the right (x 1120, y 236, 480×640, tilted 2.2°, drifting); lines cross the gap from right to left into the phone; the right half empties for S4.
- Elements: `ReceiptPhoto`, `ItemRow` ×6, `TallyScreen` header + status pill, `KineticHeadline`.
- Animation (test frames): f-4–28 scan line sweeps the paper (`inOut.sine`), detection boxes appear as it passes each line; header title cuts from "New bill" to "Tasca do Bairro" at f8 (merchant line read). f30–54 lines lift at `react(i, 1.6)` offsets (0, 3, 7, 12, 18, 24 f), each carried by `carryRect` on an arc, duration from distance (`dur(d, 1.15)`: ~14–16 f portrait, ~21–24 f landscape), lift shadow peaks mid-flight, paper→surface and mono→sans cross over between p 0.2 and 0.82; the ink left on the photo ghosts to 16 %. f58 photo travels into the header thumbnail (C.heavy; arc in landscape only, straight in portrait so it never leaves the screen), thumbnail receives with a spring (1.14→1, damping 0.6). Header total counts each row's price as it lands (`out.quart`, 12 f). Status pill morphs: Reading receipt… → Adding items… (f30) → 6 items found (f90).
- Camera: locked + 2.5–3 px breath. Reason: the carried lines are the motion; the frame must stay a stable reference to read the transformation.
- Transition in / out: in = S2's frozen photo is the same object. Out = continuity: the rows that landed are the rows tapped in S4; headline slot rewrites.
- Audio: `tick` at each row landing (6, uneven); `pop` (−6 dB) on the thumbnail receive.
- Patterns: **signature move** built from first principles on `ElementCarry.carryRect` (library recipe `TRN-SHARED-OBJECT-MATCH`); noted as a candidate new pattern ("print line → UI row carry with face change"). `U-UI-ITEM-ABSORBED-BY-TARGET` (signature): the photo travels into the thumbnail that receives it with a bounce; recipe changed: no cursor grab, the app does it. `U-UI-SINGLE-CONTAINER-STATE-MORPH` (signature, craft 4): one pill carries every status; content swaps only after the width settles. `U-UI-METRIC-COUNT-ON-CARD`: the total climbs as items land, not on its own clock.
- Implementation: `engine/src/validation/v5/` `ReceiptPhoto.tsx`, `ItemRow.tsx`, `TallyScreen.tsx`, `Scene.tsx`; library `PhoneFrame2D`, `carryRect`, `KineticHeadline`, `CameraRig`, `Environment`, `shadow`. No external assets.

### Scene 4: Tap who had what  (BUILT in the test, test f90–270)
- Passage: P4  Narration: "Tap who had what. Shared plates split themselves."
- Time: 9.6–15.6 s (frames 288–468) · basis: estimated (no VO)
- Visual idea: a fingertip taps the prawns row, then Rhea and Jai; the row and their balances update. Then it taps the pastéis row and Everyone: all six chips fill in a cascade and each balance gains €1.50.  Meaning served: explanation / proof · interface
- Composition: portrait: camera dives toward rows + chips (y +70, z +150 → ×1.095), headline stays screen-fixed at the top; every text element stays inside y 200–1540. landscape: phone stays the fixed anchor; the Balances panel (x 960, y 236, w 640) rises where the photo was, so each tap on the left changes a big number on the right.
- Elements: `TallyScreen` chips, Everyone pill, progress, disabled Send; `ItemRow` selection + sub-line; `TapDot`; `Ledger` (landscape); `KineticHeadline` "Tap **who** had what."
- Animation (test frames): f94 headline A rises out of its masks; f104 headline B rises into the same slot. f100–118 chips rise (`react(i)`), Balances panel rises (`panelMotion`). Portrait camera push f100–136 (C.heavy). `TapDot` lands f112 (scale 1.25→1), arrives on each target 1 f before its tap: prawns f134 (row dips 2.5 %, brand ring fades in, C.whip 5 f), Rhea f154, Jai f170 (chip pop spring 0.84→1, damping 0.6; sub-line hard-cuts to "Rhea · €32.00" then "Rhea, Jai · €16.00 each"; balances count 18 f `out.quart`; ledger rows tint while changing), pastéis f198 (prawns row deselects, keeps its green sub-line), Everyone f218 (pill flashes brand; chips fill at `react(i, 1.2)` offsets; six balances +1.50; "2 of 6 assigned" bar steps). f252 the fingertip drifts to the next row and rests: the scene hands into S5 mid-gesture.
- Camera: portrait dive-and-hold toward the detail (return happens in S5 as it pulls back for the send); landscape locked + breath. Reason: portrait cannot show cause and effect side by side, so it goes closer; landscape can, so it stays wide.
- Transition in / out: in = same rows, same shot. Out = continuity: the progress bar under the chips becomes S5's trigger.
- Audio: `ui-tap` at f134, f154, f170, f198, f218; `tick` on each balance settle; `shimmer` (−10 dB) across the cascade f220–236 only.
- Patterns: `U-UI-CURSOR-CLICK-STATE-FLIP` (signature): each tap flips one control (row selection, chip fill); touch-pad variant instead of a pointer. `U-CAM-DIVE-TO-DETAIL-RETURN` (signature): portrait push to the detail being acted on; held through S4, returned in S5. `U-COMP-FIXED-ANCHOR-SWAP` (signature): landscape phone fixed, right half swaps photo → Balances. `U-TXT-SLOT-REWRITE`: the headline rewrites in place. `U-UI-METRIC-COUNT-ON-CARD`: balances count to target and land (no pop on the number itself; the row tint carries the accent).
- Implementation: local `TapDot.tsx` (reuses library `cursorPosition`), `Ledger.tsx`; library `CameraRig`, `panelMotion`, `labelPx`.

### Scene 5: Everyone gets a link
- Passage: P5  Narration: "Then everyone gets a link to settle up."
- Time: 15.6–20.6 s (frames 468–618) · basis: estimated (no VO)
- Visual idea: the remaining four rows complete in quick order, the progress bar fills and switches Send on; one tap releases six link cards that travel to each person.  Meaning served: payoff · interface
- Composition: portrait: camera returns to the full phone; the six link cards fan out above the phone and stack as message previews (`ToastStack`, top edge) "Maya · you owe €24.10 · Pay". landscape: the cards fly from the Send button across to the Balances panel and dock into each row, which grows a "Link sent" state.
- Elements: `TallyScreen`, `ItemRow`, library `ToastStack` (portrait), `Ledger` (landscape), `TapDot`, `KineticHeadline` "Everyone gets a **link**."
- Animation: f468–520 rows 0, 1, 3, 5 tick to assigned in order (0.4 s each, C.whip), bar fills; f522 bar completes → Send fills brand (`U-UI-PROGRESS-FILL-AS-CUE`); f540 tap Send; f542–580 six cards scale up from the button and travel on `arc()` with `react(i)` offsets (`U-UI-CLICK-SPAWNS-OUTPUT`); landscape: each card shrinks into its ledger row (`U-UI-ITEM-ABSORBED-BY-TARGET`); portrait: cards land on a top stack, older ones push down (`U-UI-NOTIFICATION-STACK-PUSH`).
- Camera: portrait pulls back to the full phone (the "return" of the dive, C.heavy 30 f); landscape locked.
- Transition in / out: in = same shot. Out = continuity: the Balances panel (landscape) / the stack (portrait) becomes S6's container.
- Audio: `tick` ×4 on auto-completes, `ui-tap` f540, `swish-soft` ×6 staggered with the cards.
- Patterns: `U-UI-PROGRESS-FILL-AS-CUE` (signature): the fill is the trigger. `U-UI-CLICK-SPAWNS-OUTPUT` (signature). `U-UI-NOTIFICATION-STACK-PUSH` (common; portrait only; casual money between friends, so its "serious finance" exclusion doesn't apply).
- Implementation: library `ToastStack`, `carryRect`; extend `Ledger` with a sent state.

### Scene 6: Fair shares, every trip
- Passage: P6  Narration: "Tally. Fair shares, every trip."
- Time: 20.6–25.0 s (frames 618–750) · basis: estimated (no VO)
- Visual idea: balances flip to "Paid" one by one in green; the container then collapses into the Tally wordmark and the line sits under it.  Meaning served: ending / CTA · concept
- Composition: portrait: wordmark centred at y ~900, line under, phone gone. landscape: wordmark centred, the phone slides aside then out.
- Elements: `Ledger` / stack, Tally wordmark (type-only, Bricolage Grotesque 800, brand), `KineticHeadline` line.
- Animation: f618–660 six "Paid" ticks in order (`U-UI-ITEMS-COMPLETE-IN-ORDER`, uneven `react()` cadence, `C.whip`); f668–694 the container collapses (C.heavy) into a pill that holds the wordmark (`U-LOGO-CONTAINER-MORPH-HOLDS-TEXT`); f700 line rises; hold to f750 (≥ 1.5 s CTA hold).
- Camera: slow 2 % push on the hold (no dead hold).
- Transition in / out: in = the same panel. Out = end card.
- Audio: `pop` per Paid tick; `warm` swell under the wordmark; bed resolves.
- Patterns: `U-UI-ITEMS-COMPLETE-IN-ORDER` (signature): settled, one by one. `U-LOGO-CONTAINER-MORPH-HOLDS-TEXT` (signature, craft 4): the UI container becomes the brand vessel. `U-UI-COLLAPSE-INTO-CTA` (occasional): the CTA is the result of what was shown.
- Implementation: `carryRect` for the collapse; wordmark is type only, no asset.
