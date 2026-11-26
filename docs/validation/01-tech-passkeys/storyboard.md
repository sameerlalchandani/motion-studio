# 01 · Storyboard: How a passkey replaces your password

**Status:** storyboard gate **waived for validation** (user pre-approval in `VALIDATION_BRIEF.md`). In production this is a hard STOP.
**Timing basis for every scene: estimated (no VO)** from `script.md` (frames @30 fps). Word frames: `engine/src/validation/v1/words.ts`.

## Direction block
- **Mode:** Intelligent Auto. Visual language inferred from meaning: one persistent metaphor set (phone · wire · website), one payload followed at a time.
- **Layers:** both. **A** gives the grammar: house caption band (`CAP-WORD-BLUR-IN`, `CAP-PHRASE-CLEAR`), meaning-coloured keyword boxes (`CAP-KEYWORD-SELECT-BOX`), cuts locked to phrases (`AUD-CUT-ON-PHRASE`), payload thread (`DIA-PAYLOAD-THREAD`). **B** gives the techniques: snap-lock, absorb-into-target, alarm beat, scramble, state morph, motif. A's black stage, gold accent and blur-in labels are *not* used (studio direction).
- **Register:** explainer with a playful-precise edge. Social cut rhythm: 0.4–1.5 s actions inside 2.5–4.5 s passages. Curves: `C.land` for arrivals, `C.heavy` for camera and carries, `C.whip` for state flips and the stencil's ticks, `C.leave` for exits, `C.drift` + `wiggle` on holds. Springs only on transforms (the punch-in, the stamp settle).
- **Type:**
  - **Manrope** (text, captions, stage labels): friendly geometric, made for consumer apps. Non-technical viewers should feel they're looking at an app they own, not a spec sheet.
  - **Bricolage Grotesque** (display, P9 lockup only): the "little delightful" note, spent once.
  - **Geist Mono** (the challenge code): a machine-true value that should look random and exact.
- **Meaning colours** (at most two per scene):
  - **danger** = the password and the attacks (P1–P2).
  - **brand** = *your* private key: the solid seal, its imprint, the biometric ring.
  - **cold** = the public key: the outline stencil, cool and shareable.
  - **energy** = the live challenge code.
  - **ok** = the match and signed in.
- **Theme:** dark is a deep graphite studio with a cool key light. Light is a warm paper desk with warm-tinted shadows (theme tokens). Nothing differs beyond tokens, except that the seal's top-light highlight is stronger on dark, where the brand fill needs lift.
- **Depth:** layered 2.5D. Lit surfaces with two-layer shadows (`shadow()` + `ContactShadow`) under a `CameraRig` with a breath. No true 3D: the hero is the *seal*, not the phone, and a 3D phone would compete with it and cost render time for no explanatory gain. The phone is a supporting set piece (`PhoneFrame2D`, real proportions).
- **Hero object:** the **seal** (private key). Its toothed edge is generated from a seeded profile, so the imprint and stencil match it exactly in code, not by eye.
- **Signature move (used once): the stencil hunt and snap** (P8, `U-OBJ-CONVERGE-HOLD-SNAP-LOCK`). The stencil hovers rotated and short, ticks twice toward alignment, then locks in one frame on "match". A ring, a green flip and a tiny camera punch follow.
- **Captions:** yes, the house caption band (top in portrait, bottom in landscape). Social viewers watch muted, and the band keeps the four nouns readable. Keyword boxes use the meaning legend.
- **Sound approach:** a soft pluck bed (ducked −18 dB under VO) plus cue-synced SFX from the same beat frames: `swish-soft` on each wire trip, `pop` for arrivals, `tick` for the stencil's ticks, `impact` for the stamp and the snap, `ui-tap` for the button. The piece must also work muted, so every sound-carried beat also has a visual.

---

### Scene 1: The secret leaves
- Passage: P1 · Narration: "Log in with a password, and you hand your secret to the website."
- Time: 0.00–3.91 s (frames 0–117) · basis: estimated (no VO)
- Visual idea: your password is a physical thing that *leaves your phone*. · Meaning served: hook · explanation (process)
- Composition: **portrait:** phone low (stage centre ~y 1180), the site window enters at the top of the stage, and a vertical wire joins them. Camera starts on the phone and trucks up with the pill. **landscape:** phone left third, site right two-thirds, horizontal wire. The width shows both parties at once, so the trip reads left → right with a locked camera.
- Elements: `PhoneFrame2D` (screen: a password field), `AppWindow` (browser, url `example.com`), wire (new: `Wire`), password pill (masked dots, danger outline).
- Animation: f0 the phone is already rising (`panelMotion`, moving on frame 0). f9 "Log": dots type into the field (TypeOn, 0.8 f/char). f62 "hand": the pill lifts out of the field and rides the wire (`C.heavy`, dur from distance). f98 "website": the site absorbs it (receiver bounce, `springTo` damping 0.65).
- Camera: portrait trucks up with the pill (`C.heavy`), arriving 4 f before the absorb. Landscape is locked with breath 3 px.
- Transition in / out: in, a cold open with motion on frame 0 (hook rule). Out: continuous, since the pill stays the payload into Scene 2.
- Audio: `pop` f9 (first dot), `swish-soft` f62 (pill travel), `pop` f100 (absorb).
- Patterns: `U-UI-ITEM-ABSORBED-BY-TARGET`: the meaning *is* "hand it over", so a receiver taking the item is literal. Change: the travel is constrained to the wire, not a free arc. `U-DIA-SOURCE-TO-DESTINATION-LINK`: the wire draws first and the site lands as the tip arrives. Change: the site is pre-placed in landscape (width allows it). Layer A `OBJ-CABLE-TRANSFER` (ease-in travel, ease-out promote).
- Implementation: library `PhoneFrame2D`, `AppWindow`, `TypeOn`, `CameraRig`. New, local: `Wire`, `PasswordPill`. No assets.

### Scene 2: Phished, or leaked
- Passage: P2 · Narration: "So it can be phished, or leaked."
- Time: 3.91–6.27 s (frames 117–188) · basis: estimated (no VO)
- Visual idea: two thefts, one per verb. A fishhook snags the next pill off the wire, then the site's store cracks and copies drip out. · Meaning served: problem · event
- Composition: **portrait:** tight on the mid-wire (the hook drops from the top edge, under the caption band). Then a short truck to the site's store tray. **landscape:** the hook drops over the mid-wire while the store tray sits in the site's lower-left. Both are visible, so the camera only re-weights with a small push.
- Elements: fishhook glyph (new, drawn SVG, a simple line hook), the store tray in the site with pill copies, crack line.
- Animation: f140 "phished": the hook drops (`U-OBJ-DROP-IMPACT-SETTLE` fall on `in.cubic`), snags the pill and yanks up (`C.leave`). The wire tint flips to danger over 6 f (`out.sine`). f161 "leaked": a crack draws across the tray (`C.land`, 8 f), and three pill copies slide out with `react(i)` offsets, then the tray turns danger.
- Camera: portrait truck mid-wire → tray (`C.heavy`, 14 f). Landscape push 1.03 toward the tray.
- Transition in / out: in, continuous from Scene 1. Out, the last red pill is centred for Scene 3's morph.
- Audio: `whoosh` f140 (hook yank), `impact` f161 −6 dB (crack), `tick` ×3 at the drips.
- Patterns: `U-STORY-ALARM-COLOUR-BEAT`: the element turns alarm colour as the problem is named, with the tint on `out.sine` and no springs on colour. Change: two verbs, two tint beats, both on the subject (the wire, then the tray). `U-FX-VERDICT-BAR` was considered and rejected (`unsuitable_for`: multiple strikes in a row).
- Implementation: new, local: `FishHook`, `StoreTray`. Library `CameraRig`.

### Scene 3: A matched pair
- Passage: P3 · Narration: "A passkey is a matched pair of keys."
- Time: 6.27–8.72 s (frames 188–262) · basis: estimated (no VO)
- Visual idea: the red pill *becomes* the seal, and the seal splits into solid + outline: two keys that belong together. · Meaning served: reveal · transformation
- Composition: **portrait:** centre stage (y ~1000). Seal at 300 px, and the split goes left/right with labels under each. **landscape:** centre. The split goes wider (±330 px) with labels under each, and the phone and site stay dimmed at the edges so the pair's destinations are already implied.
- Elements: seal (new `Seal`, solid brand with top-light), stencil (new `SealStencil`, cold outline of the same profile), `MaskRise` labels "Private key" / "Public key".
- Animation: f193 "passkey": the pill's capsule morphs into the toothed disc (radius + points on `C.heavy`, 16 f), and its colour cross-blurs danger → brand on `C.whip`. f223 "pair": anticipation swell 6 %, then the stencil peels out of the seal and both travel apart on mirrored arcs (`springTo` damping 0.75). f231 the labels MaskRise with `react(i)` offsets.
- Camera: a slow push-in (`C.drift`, z +40 over the scene) as a living hold.
- Transition in / out: in, a **morph** (the transformation rule: before *becomes* after, never a cut). Out, each half is carried toward its home in Scene 4.
- Audio: `shimmer` f193 −8 dB (morph), `swish-soft` f223 (split).
- Patterns: `U-UI-SINGLE-CONTAINER-STATE-MORPH`: one container through every state, here pill → seal. Change: the content is an object, not UI. `U-LOGO-SPLIT-INTO-SIBLINGS`: one mark splits on mirrored paths. Change: it's an object, and the two siblings are *different* (solid vs outline), which is the point. Layer A `DIA-MORPH-INTO-METAPHOR`.
- Implementation: new, local: `Seal`, `SealStencil`, `sealPath()` (seeded profile). Library `MaskRise`, `CameraRig`.

### Scene 4: Stays on your phone
- Passage: P4 · Narration: "The private key stays on your phone. The website never sees it."
- Time: 8.72–12.36 s (frames 262–371) · basis: estimated (no VO)
- Visual idea: the seal docks into a well on the phone screen, and the site's side of the wire shows an empty, outlined absence. · Meaning served: explanation · concept
- Composition: **portrait:** camera on the phone (screen y ~850–1450). The seal drops into a recessed well at the screen's lower middle with the label "Private key" under it. On "website never sees it", a quick truck up the wire shows the site window with no seal anywhere. **landscape:** both visible. The seal carries left into the phone, and the site stays empty.
- Elements: `PhoneFrame2D` screen with a recessed well (inset shadow), `Seal`, label, `AppWindow`.
- Animation: f268 "private": the seal arcs into the phone (`arc()`, weight 1.2) and shrinks into the well on `C.leave`. The well reacts (`springTo` damping 0.65, 2 % dip). f285 "stays": a lock-down glint runs over the seal's top-light (one `Sweep`-style highlight, 10 f). f330 "website": portrait trucks up. f341 "never": the wire's pulse stops at the phone's edge (a short travelling dot reverses).
- Camera: portrait truck down then up (`C.heavy`). Landscape locked, breath 3 px.
- Transition in / out: in, continuous carry from Scene 3. Out, the stencil is still mid-frame for Scene 5.
- Audio: `pop` f279 (dock), `tick` f341.
- Patterns: `U-UI-ITEM-ABSORBED-BY-TARGET`: the seal is received by the phone, and the receiver reacts with a tray-like dip. The repetition of Scene 1's move is a stated motif: the same action, opposite meaning (kept vs handed over). Layer A `OBJ-ABSORB-INTO`.
- Implementation: library `PhoneFrame2D`, `AppWindow`, `Cut` (label), `CameraRig`. New, local: `SealWell`.

### Scene 5: The site keeps the outline
- Passage: P5 · Narration: "The site only keeps the public key."
- Time: 12.36–14.40 s (frames 371–432) · basis: estimated (no VO)
- Visual idea: the stencil rides the wire to the site and docks in a labelled tray. · Meaning served: explanation · concept
- Composition: **portrait:** the camera rides with the stencil up the wire. The site window is framed at y 600–1120, and the tray sits at the left of the body. **landscape:** the stencil travels right along the wire into the site's left tray.
- Elements: `SealStencil`, `Wire`, `AppWindow` body: `PublicKeyTray` (inset tray + hard-cut label "Public key").
- Animation: f377 "site": the stencil departs along the wire (`C.heavy`, dur from distance). f392 "keeps": it lands in the tray, settles (`springTo` damping 0.8), and the label hard-cuts. f407 "public": the cold keyword box in the caption.
- Camera: portrait truck up (`C.heavy`). Landscape locked.
- Transition in / out: continuous in. Out, the site holds, so the button is in view for Scene 6.
- Audio: `swish-soft` f377, `pop` f394.
- Patterns: `U-DIA-SOURCE-TO-DESTINATION-LINK`: "this goes to there". The destination is already placed (it's the site), so only the carry plays. Layer A `OBJ-CABLE-TRANSFER`.
- Implementation: library `AppWindow`, `Cut`, `CameraRig`. New, local: `PublicKeyTray`, `SealStencil`.

### Scene 6: A fresh challenge
- Passage: P6 · Narration: "To log in, it sends a fresh challenge."
- Time: 14.40–16.74 s (frames 432–502) · basis: estimated (no VO)
- Visual idea: the sign-in button is pressed, and a card with a decoding random code drops down the wire to the phone. · Meaning served: setup · interface
- Composition: **portrait:** the site's button at the window's lower middle, a tap ring, then the card emerges from the button and the camera rides down with it to the phone. **landscape:** the card emerges at the site and travels left to the phone. Both are visible.
- Elements: `AppWindow` button (new local `SignInButton`), tap ring, `ChallengeCard` (label "Challenge", code `Scramble` in Geist Mono, energy).
- Animation: f438 "log": a tap (scale 0.96 on `C.whip`, ring out on `out.expo`). f460 "sends": the card emerges from behind the button (`U-OBJ-POCKET-EMERGE-REVEAL`-style rise, `C.land`) and departs down the wire (`C.heavy`). f472 "fresh": the code scrambles and locks left → right over 20 f. f481 "challenge": the card lands on the phone screen above the well.
- Camera: portrait truck down with the card (`C.heavy`, arrives 4 f before landing). Landscape breath.
- Transition in / out: continuous. Out, the card is on the phone and is the payload into Scene 7.
- Audio: `ui-tap` f438, `swish-soft` f460, `tick` ×4 during the scramble, `pop` f490.
- Patterns: `U-TXT-SCRAMBLE-DECODE` (`suitable_for`: security, codes; the decode *is* "random, fresh"). `U-UI-CURSOR-CLICK-STATE-FLIP` for the press, with no cursor drawn (a tap ring stands in). Layer A `DIA-PAYLOAD-THREAD`: the card is now the thread.
- Implementation: library `Scramble`, `AppWindow`, `CameraRig`. New, local: `ChallengeCard`, `SignInButton`.

### Scene 7: Your phone signs it ★ test
- Passage: P7 · Narration: "Your phone signs it, after a quick face or fingerprint check."
- Time: 16.74–20.08 s (frames 502–602) · basis: estimated (no VO)
- Visual idea: the seal lifts out of its well and **waits** over the card while a biometric ring closes around it, then stamps the card. Check first, then sign. · Meaning served: explanation · interface (action)
- Composition: **portrait:** the camera is on the phone (screen ~y 760–1580), pushed in slightly. The card sits in the upper screen, the well in the lower screen with "Private key" under it, and the caption band stays at the top. **landscape:** a push toward the phone on the left (x −150, z +90). The site stays visible on the right, dimmed by distance. The empty space on the right is purposeful: the card's next destination.
- Elements: `PhoneFrame2D`, `ChallengeCard`, `Seal`, `SealWell`, `ProgressRing` (brand, `center="none"`), labels via `Cut`.
- Animation:
  1. f502 "Your": slow camera push begins (`C.drift`, 40 f). Living hold.
  2. f518 "signs": the seal anticipates (sinks 5 px, 4 f, `C.wind`), then lifts out of the well and arcs up to hover over the card's imprint spot (`arc()`, ~16 f). Scale 1 → 1.16 and the shadow elevation 8 → 44 sell the height.
  3. f545–585 "a quick face or fingerprint check": the `ProgressRing` closes around the hovering seal (`inOut.sine`, 38 f). The seal idles on a 2 px `wiggle`. It's waiting, not frozen.
  4. f586 "check.": the stamp falls in 5 f (`in.cubic`, fastest at contact). Impact f591: the imprint cuts on, the card kicks 3 px, the seal squashes to 0.95 and settles (`springTo` damping 0.6), and the ring clears in 4 f.
  5. f597: the seal lifts back into its well (`arc()`, `C.land`, ~14 f). The key *stays*.
- Camera: portrait `CameraRig` y 760 → push z 0 → 70 (`C.drift`). Landscape x −150, z 90. Both breathe 2 px.
- Transition in / out: in, continuous (the card arrived in Scene 6). Out, the stamped card is the payload into Scene 8.
- Audio: `swish-soft` f520 (lift), `tick` f585 (ring closes), `impact` f591 (stamp).
- Patterns: `U-OBJ-DROP-IMPACT-SETTLE`: weight on a short fall, then a damped settle. Change: the fall is from a hover, not from off-frame, so it reads as a deliberate act. Layer A `OBJ-STAMP-SLAM` ("stamps… laying a document down"; ease-in to impact). The ring is the library `ProgressRing` (FX-DEVICE-RING-STATE family). The anticipation follows motion rule 7 (anticipation only on moves that carry weight).
- Implementation: library `PhoneFrame2D`, `ProgressRing`, `Cut`, `CameraRig`, `shadow`, `ContactShadow`, `Environment`, `StageCaption`. New, local: `Seal`, `SealWell`, `ChallengeCard`, `sealPath()`.

### Scene 8: A match. You're in. ★ test · signature move
- Passage: P8 · Narration: "The site checks the signature with the public key. A match. You're in."
- Time: 20.08–24.60 s (frames 602–738) · basis: estimated (no VO)
- Visual idea: the stamped card rides back to the site. The stencil lifts, hunts over the imprint and **snaps** on "match". The site's button becomes "Signed in". · Meaning served: proof → payoff · transformation (verification)
- Composition: **portrait:** the camera trucks up with the card to the site window (y 600–1120). The card docks in the centre pad, the tray is on the left, and the button sits under the pad. The phone's top edge stays visible at the frame bottom (the key is still home). **landscape:** the card travels right along the wire into the site's pad. Then a push toward the site (x +130, z 50).
- Elements: `AppWindow` (body: `PublicKeyTray`, verify pad, `SignInButton`), `ChallengeCard` (stamped), `SealStencil`, snap ring (new: `SnapRing`).
- Animation:
  1. f602 "The": the card leaves the phone along the wire (straight, `C.heavy`, 32 f). It's faster than the outbound trip (confidence).
  2. f634: the card is absorbed into the verify pad, and the pad reacts (`springTo` damping 0.65, 2 %).
  3. f658 "public": the stencil lifts out of the tray and travels to hover over the imprint at 16° and 26 px high, scale 1.08 (`arc()`, `C.land`).
  4. f668 / f676 ticks: 16° → 8° → 3° (`C.whip`, 4 f each), and the height closes 26 → 12 px. It's just short, hunting.
  5. **f688 "match." SNAP:** one frame to 0°, 0 px, scale 1. The colour flips cold/brand → ok on stencil and imprint (`out.sine`, 6 f). A ring expands from the imprint (`out.expo`, 24 f, linear fade). Camera punch `springTo` z +24 (response 0.3, damping 0.8).
  6. f705 "You're": the button morphs "Sign in" → "Signed in ✓" (width + fill on `C.heavy`, 16 f, label cross-cut at the midpoint). The environment tint pool eases from cold to ok.
  7. f714–760 hold. Living details: camera breath, the ring's tail, the slow pool drift.
- Camera: portrait truck y 760 → 0 (`C.heavy`, 38 f, following the card: `U-CAM-FOLLOW-UI-ACTION` timing, arriving a few frames before the action). Landscape x −150 → 0 → +130 with z.
- Transition in / out: in, continuous. Out, the snapped pair is the anchor for Scene 9's pull-back.
- Audio: `swish-soft` f604, `pop` f636, `tick` f672 / f680, **`impact` f688** (snap), `shimmer` f690 −10 dB, `ui-tap` f705.
- Patterns: **`U-OBJ-CONVERGE-HOLD-SNAP-LOCK`** (the signature). Approach on `C.land`, hold just short, snap on the key word, ring on `out.expo`, punch-in spring. The variation "two pieces tick-rotate into alignment, then flash-lock" is used as written. Change: the hold is ~1 s, not 1.3, to fit social pacing, and there's no flash (the ring and colour flip carry it). `U-UI-SINGLE-CONTAINER-STATE-MORPH` for the button (changes only while the shape is nearly still). `U-UI-ITEM-ABSORBED-BY-TARGET` for the card into the pad.
- Implementation: library `AppWindow`, `CameraRig`, `Environment`, `StageCaption`, `shadow`. New, local: `SealStencil`, `PublicKeyTray`, `SignInButton`, `SnapRing`.

### Scene 9: Nothing to phish
- Passage: P9 · Narration: "Your secret never travelled. Nothing to phish. Nothing to leak."
- Time: 24.60–29.13 s (frames 738–874) · basis: estimated (no VO)
- Visual idea: pull back to the whole set. The Scene 2 hook drops onto the wire again and comes up empty, and the site's tray holds only an outline. A calm type lockup closes it. · Meaning served: ending (callback) · abstract idea
- Composition: **portrait:** the full vertical set scales down into the upper stage (y 520–1150), and the lockup sits at y 1200–1480. **landscape:** the set scales into the left 60 %, and the lockup goes right-aligned in the right 40 %.
- Elements: the full set, `FishHook` (returning motif), lockup with `U-TXT-HIERARCHY-STACK` (Manrope 400 "Nothing to" small + Bricolage 800 "phish." / "leak." large, a struck-through danger line drawn by `Wipe`).
- Animation: f738 "Your": pull back (`C.heavy`, 30 f). f763 "travelled": a travelling dot runs the empty wire and finds nothing. f800 "phish": the hook drops, catches air and lifts away (`C.leave`). The lockup line 1 hard-cuts on. f833 "leak": line 2 cuts on, and both verbs get a `Wipe` strike in danger → muted. f850–874 tail hold with drift.
- Camera: pull-back (`U-CAM-CLOSE-TO-CONTEXT-PULLBACK`, the only pull-back in the piece), then a slow drift.
- Transition in / out: in, a continuous pull-back from Scene 8. Out, end on the held lockup (no logo, no CTA).
- Audio: `whoosh` f738 (pull-back), `swish-soft` f800 (hook, empty), `impact` f833 −6 dB, bed resolves.
- Patterns: `U-STORY-RECURRING-MOTIF` (the hook returns, which closes the loop the hook opened). `U-CAM-CLOSE-TO-CONTEXT-PULLBACK` (variation "punch tight on the key point, then pull back to the whole"). `U-TXT-HIERARCHY-STACK` (small connectives, huge key words, built in speech rhythm).
- Implementation: library `CameraRig`, `Wipe`, `Cut`, `KineticHeadline` (for the stacked lockup if its emphasis mode fits, otherwise local), `Environment`, `StageCaption`. New, local: `FishHook`.

---

## Representative test (built)
**Scenes 7 + 8** (frames 494–760, 8.9 s) are built in `engine/src/validation/v1/`. They prove the strategy's riskiest claims together: the metaphor reads without words (seal → imprint → stencil fit), the payload thread survives a camera truck in portrait and a side-by-side layout in landscape, and the signature move lands on its word. The compositions are `val1-signmatch-<portrait|landscape>-<dark|light>`, and test frame 0 = piece frame 494.
