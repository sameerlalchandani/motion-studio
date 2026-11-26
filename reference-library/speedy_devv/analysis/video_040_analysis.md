# video_040 — Why a switched-off iPhone can still be found
Source: https://www.instagram.com/reel/Dewk2BfM1mk/ · 88.72s · 30 fps
Sampling: 5 contact sheets at 1 fps + 16 frame_strip close-ups (11 at 30 fps, 3 at 15 fps, 2 at 10 fps; about 500 frames, ~25 s frame by frame) + measure_frame on 5 frames. Shots 13–18 between the sampled windows come from the sheets (est.).

## Summary
A hardware explainer told through one hero object. A thief switches the phone off, yet one Bluetooth radio stays awake, beacons rotating codes, and a passing stranger's iPhone adds its location, encrypts it and relays it to Apple. Then the battery reserve, the "Findable After Power Off" line in the real UI, and a recap on the opening's set. It works because the hook is one unbroken 3D camera move that previews the whole mechanism in 6 s, and because one visual rule (gold = invisible signal or charge) holds through x-rays, PCB macros, maps and batteries.

## A. Typography
- **Caption:** house style. Centre y 0.186–0.192 H, active #F8F8F8 bold, prior #686868 regular (all measured). Line height ~55 px for one line (measured f1210).
- **Keyword box** on almost every phrase (find, 24, off, 11, Bluetooth, GPS, 15, slider, rest). **Inline icons** before keywords: phone, satellite dish, red pin, red battery.
- **Stage labels:** bold uppercase tracked white (~22–26 px, est.) on hairline leaders, sometimes with a small grey second line ("switched off, no location", "no notification").
- **Mono hex** (JetBrains-Mono-like) in gold for codes, dark grey on the padlock.
- **Disclosure notes** on nearly every scene, tiny grey bottom-left: "Illustration, parts simplified", "Codes illustrative", "Signal shown in gold, invisible to the eye", "Illustrative location, range not to scale", plus source lines ("Apple, Find My security", "Apple, iPhone User Guide").

## B. Text animation
- Word blur-in takes 2 frames (blurred, then sharp; measured f3–4, f505–506), not 1. Phrase clear is 1 grey frame, then 1–2 blank frames (measured f81–82, f107–108).
- Leader labels blur in over 2 frames (f352–354, f1155–1156).
- Hex codes type on ~1 char per 2 frames (f1365–1377). The process list writes ~1 row per 3–4 frames (est.).
- **UI karaoke mirror (NEW):** the words in "iPhone Findable After Power Off" turn bold white one at a time on the caption's frames (f2313, 2328, 2346, 2355; measured).

## C. Motion design
- **One-take cold open (0–5.93):** phone → slider → black → x-ray → pull back to stranger + blue arc to Apple → phone collapses into a map pin → crane over the city → day-night orbit timer. No cuts. The events' hard changes at 0.97, 2.73, 3.93, 4.07 and 5.1 are UI swaps and lighting regrades.
- **Object ↔ map pin (NEW):** semantic zoom in ~4 frames (f65–69, f178–182 reverse, f1914–1924).
- **Day-night orbit (NEW):** sun then moon travel a circle track around the pin, a gold arc fills elapsed time, the grade steps white → peach → purple in ~4 frames (measured), and an hours counter climbs.
- **Sole-survivor glow (NEW):** everything else desaturates and goes dark while the radio stays gold (4 times). The AirPods exit by desaturating to grey, then fading (f903–916).
- **Code hand-off (NEW):** the camera tracks hex rows riding a copper trace into the radio chip, which turns gold.
- **Beacon rings (NEW):** gold rings about every 12 frames (measured), each carrying the current code on its arc. A clock tick swaps the code.
- **Padlock seal (NEW):** drops in 6 frames, ease-out, no overshoot, and its hex keeps scrambling. It then rides a blue tether to Apple (8-frame pull-out).
- **Granule battery (NEW):** grey granules with a gold reserve strip that drains top-down in ~0.5 s against a ruler label.
- Slide-ins (iPhone 11, devices) settle in 5–6 frames with no overshoot (measured).

## D. Composition
- Ground is **#111111** (measured), not #000. Stage art bleeds to ~0.20 H and ~0.75 H with soft vignettes into the ground, so scenes feel full-bleed behind the caption.
- Narrator absent for 0–6.3 s. After that the stage keeps to 0.26–0.72 H.
- One hero per frame. Exploded views run on a diagonal. Macros fill the stage edge to edge. Mean luma 43.8 (events), brighter than house style because of the day maps.

## E. Transitions & editing
- events.json: 20 hard changes, mean 4.22 s, median 4.0 s. Scene-level: 21 shots, mean ~4.2 s.
- Only **78.567** was confirmed as a true 1-frame cut. Of the others: 2.73 and 83.67 are relights, 5.93 a pin dive, 16.63 a push-up blur that carries the caption with it (5 frames), 20.63 a 1-frame snap zoom with the background darkening over 4 frames, 26.23 a tracking pan, 37.6 a 2-frame dissolve, 54.37 the next scene sliding up with 2 frames of blur, and 63.8 object-to-pin.
- Ends with a pull-out into a redrawn Instagram player, then Follow → Following and the share sheet.

## F. Audio sync
- 208 words/min. Visuals lead speech by ~0.1–0.2 s in sampled windows ("Imagine" caption f505 vs speech 17.02). Around 76 s the caption runs ~0.8 s behind whisper's timings. Whisper drift is likely (est.).
- Pauses of 0.4–0.5 s ("awake.", "minutes.", "hours.") sit on scene changes.
- SFX candidates (≥0.1 s from words, unverified): 2.60 (relight), 26.98 (chip fills), 35.57 (code swap), 76.32. The rest are unverifiable.

## G. Visual language
Gold always means invisible (signal, codes, leftover charge), blue means network/Apple, red means the thief's world or low battery. The same 3D phone, map and stranger's orange iPhone recur from hook to recap. Honest disclaimers on every scene make the stylisation feel trustworthy. Premium through continuity and a strict colour rule.

## Strongest techniques
- A one-take 3D hook that previews the full mechanism before the explanation.
- Object ↔ map-pin semantic zoom for moving between "device" and "location".
- Sole-survivor gold glow as the visual thesis, repeated four times.
- Abstract crypto made physical: hex on trace, rings, padlock.
- UI karaoke on the real settings line as proof.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, CAP-INLINE-EMOJI-ICON, TXT-LEADER-CALLOUT, TXT-DISCLOSURE-NOTE, TXT-SOURCE-FOOTNOTE, TXT-TYPEWRITER-CURSOR, UI-REDRAWN-INTERFACE, FX-SHEEN-SWEEP, FX-XRAY-CUTAWAY, DIA-HIDDEN-LAYER-OVERLAY, DIA-EXPLODED-LAYERS (hardware variant), DIA-DATA-TOKEN-FLOW, DIA-FIELD-ARCS, OBJ-CABLE-TRANSFER, OBJ-DROP-IN-BLUR, CAM-CRANE-TILT, CAM-ZOOM-DIVE, CAM-TRUCK-PAN, CAM-SNAP-ZOOM-STEPS, CAM-PULLOUT-INTO-UI, TRN-PUSH-UP-BLUR, TRN-CROSS-DISSOLVE, TRN-OPENER-REPLAY, UI-FOLLOW-ENDCARD, UI-SHARE-SHEET-SEND.
NEW: TRN-OBJECT-TO-MAP-PIN · DIA-DAYNIGHT-ORBIT-TIMER · FX-SOLE-SURVIVOR-GLOW · DIA-TRACE-CODE-HANDOFF · DIA-BEACON-CODE-RINGS · DIA-PADLOCK-CIPHER-SEAL · DIA-GRANULE-RESERVE-DRAIN · UI-INLINE-KARAOKE-MIRROR · FX-SCENE-RELIGHT-SNAP.

## Differences from house style
- Ground #111, not #000. Stage art bleeds behind the caption with vignettes.
- Word blur-in takes 2 frames, not 1.
- The cold open is a single continuous 3D shot, not cuts or promotes.
- The caption moves with the stage on the push-up transition at 16.63.
- Day-lit map scenes raise mean luma to 43.8.
