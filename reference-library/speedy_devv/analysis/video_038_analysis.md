# video_038 — Why swiping iPhone apps away costs battery
Source: https://www.instagram.com/reel/De4Ii0Ns0tq/ · 85.77s · 30 fps
Sampling: 5 contact sheets at 1 fps (86 frames) + 24 frame_strip close-ups at 30 fps (960 frames, about 32 s frame by frame) + measure_frame on 6 frames. The 44–50 s home-screen and 61–69 s Apple page/email spans come from the sheets only (est.).

## Summary
A myth-buster. It opens on the habit itself (a fingertip flicking an app away next to a liquid battery), then shows the real lifecycle of one app: running on the processor, frozen in memory as an exact bitmap, shown in the switcher as a mere picture, thawed on return. Then it runs the expensive path (wipe, reload from storage, rebuild layers, re-download) and prices both paths with twin batteries. Apple's own manual and an exec email serve as proof, and the CTA shows the friend you share it with swiping apps away. It works because one concrete payload (the pug post frozen at 0:07) is carried through every scene, and every state has a visual code: gold means work and energy, grey and frost mean frozen.

## A. Typography
- **Caption:** Figtree-like. A single line has a 54 px ink height (measured, "Follow" f2460) and is centred at **y 0.186 H** (measured). Two-line blocks run y 306–414 (0.188 H centre, measured). Active word Bold #F9F9F9, prior words Regular grey. House style confirmed.
- **Keyword box:** fill about #182838, stroke about #4878B8 (measured on compressed frames; close to the house #081528/#4375CD), with 2 handles. One or two words are boxed per phrase.
- **Inline emoji glyphs** sit before keywords: battery, camera ("picture"), speech bubble ("text").
- **Stage labels:** uppercase tracked white leader callouts at about 20–24 px (est.): PROCESSOR, INSTAGRAM, MEMORY, RUNNING, STORAGE, SNAPSHOT, THE APP, CORE, JETSAM, WAKE/RELOAD, FROZEN, CUSTOMER. Mono file chips (Instagram.app, Info.plist, Assets.car, Frameworks) and a mono "RESUMED" tag.
- **Footnotes** are everywhere, bottom-left, tiny grey: "Magnified illustration", "Memory sizes illustrative", "Illustrative, no measured values", "Redrawn from support.apple.com, iOS 27", sourced iFixit chip photos, and a dated email source.

## B. Text animation
- Word blur-in takes 1 frame ("You" f4→f5, "swipe" f13→f14; measured). The caption **lags** speech by about 0.1–0.13 s ("swipe" spoken 0.30, shown 0.43; "frozen." 10.00 vs 10.13; measured).
- The box builds over about 3 frames after its word lands (f15–17, f307–309; measured).
- Phrase clear: the line holds, then **2 blank frames**, then the next word blurs in (f77–78; measured).
- Stage text mirrors the quote: the email reply "No" extends to "No and No." with a 2-frame blur on the spoken words (f2116–2117; measured). Leader labels draw their line first, then the text blurs in (f610–612). Labels re-target in place (PROCESSOR → INSTAGRAM, 2 f).

## C. Motion design
- **Swipe flick:** the card tilts back in 3D and exits the top edge with ease-in over 12 f (f13–24), or 4 f later in the reel (f998–1001) (measured).
- **Liquid battery:** the surface sloshes on the gesture. A sheen sweeps the glass over 6 f on "battery," and a gold particle arc drains the tank from about 95% to about 55% over 1.9 s while the app launches (measured timings, level est.).
- **Freeze:** a 1-frame frost wash (f304). **Thaw:** a crack web spreads, the frost falls off, colour returns over 7 f, RESUMED appears and the timer ticks 0:07→0:08 (f918–954; measured).
- **Memory bitmap:** noise resolves into a halftone of the frozen frame in 7 f (f634–640). The wipe is a soft L→R erase over 10 f (f1043–1052). Reload is a gold cable drawn in 4 f, file chips riding it about 4 f apart, and the slot filling gold then cooling to grey (measured).
- **Print eject:** 7 f ease-out, then 7 f develop (f820–834; measured).
- **Eviction:** the oldest card tilts and exits left over 13 f while the row reflows (f1746–1758; measured).
- **Shatter:** the card turns to a gold slab in 1 frame, then about 100 tiles cool to white and fall into the RAM grid in about 0.5 s (f2346–2366; measured).
- **Payoff visuals lag the spoken word by 0.15–0.7 s:** sheen +0.15, bitmap +0.4, wipe +0.3, eviction +0.45, lights-out +0.7. Scene changes lead the next sentence instead.

## D. Composition
- **No narrator for 0–9.3 s (est.).** The opener sits at 0.3–0.55 H, slightly left. After that the stage usually runs edge to edge, and phones often overlap the narrator band (to 0.78 H).
- The background is **not pure black**: about #121212–#191919 with a soft vignette (measured). Mean luma is 68, against 20–40 in the house style, because so many white iOS screens are redrawn.
- One hero per scene: the phone, a die, a memory slot, a battery pair or a shelf. Symmetric pairs are used for comparison (WAKE/RELOAD).

## E. Transitions & editing
- events.json gives 16 hard changes (mean 5.04 s, median 3.17 s). **None of the 15 I checked is a true cut.** They are 3–8 f cross-dissolves (10.73, 14.63, 33.7, 59.93, 71.0, 81.3), a zoom-through into the screen (29.5), an in-screen scroll (11.33), app-open zooms (50.3), card flicks (33.17) and a whip (83.1). 51.63 was not verified.
- Scene level: 20 shots, mean 4.29 s, median 4.52 s.
- Continuity devices: the same pug post and the frozen 0:07 timestamp travel through the feed, frost, bitmap, print, thaw, wipe and recap. A truck-pan plus promote is used at 5.17 s. A horizontal whip opens the CTA.

## F. Audio sync
- 206 words/min. 24 pauses of 0.25 s or more. The longest (0.7 s after "itself.") precedes the Apple-manual dissolve.
- Captions lag speech by about 4 f; stage payoffs lag by 0.15–0.7 s (above). This reverses the house "visual leads" rule for in-scene beats.
- SFX unverifiable. Candidates sit at 33.56 (card flick, 0.28 s from the nearest word) and 73.81 (core release, 0.35 s), with weaker ones at 11.89 and 60.01.

## G. Visual language
Gold is energy and work: the battery liquid, active die cells, the RUNNING column, cables, circuit overlays, the core glow and the shattered "work". Grey, desaturation and frost mean frozen. Every abstraction is pinned to a real artefact: sourced iFixit chip photos, a redrawn Apple support page, a dated email and the real Settings > Battery screen. Disclosure notes keep it honest.

## Strongest techniques
- One payload (the pug post at 0:07) carried through every state change.
- A state colour code (gold = working, frost/grey = frozen) used on every object.
- Memory shown as a bitmap of the exact frame, which makes "frozen in RAM" literal.
- Twin batteries with component trees to price the two paths.
- A CTA that whips to the recipient doing the bad habit.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-INLINE-EMOJI-ICON, CAP-PHRASE-CLEAR, UI-REDRAWN-INTERFACE, FX-SHEEN-SWEEP, FX-PARTICLE-STREAM, TRN-HERO-PROMOTE, CAM-TRUCK-PAN, CAM-ZOOM-DIVE, DIA-REGION-TINT-LEGEND, TXT-LEADER-CALLOUT, TXT-LABEL-SWAP-INPLACE, TXT-DISCLOSURE-NOTE, TXT-SOURCE-FOOTNOTE, TRN-CROSS-DISSOLVE, TRN-CARD-TO-FULLSCREEN, UI-TAP-DEMO, OBJ-CABLE-TRANSFER, DIA-EXPLODED-LAYERS, DIA-HIDDEN-LAYER-OVERLAY, UI-PAPER-HIGHLIGHT, OBJ-DISCARD-TUMBLE, OBJ-PIXEL-DISINTEGRATE, OBJ-FLYIN-BLUR, UI-FOLLOW-ENDCARD, UI-SHARE-SHEET-SEND.
NEW:
- DIA-LIQUID-BATTERY-TANK (sloshing gold-liquid battery drained by a particle arc)
- FX-FROST-CRACK-THAW (1-frame frost freeze, crack-thaw resume)
- DIA-MEMORY-BITMAP-STATE (RAM bits resolve to the frozen frame, erase sweep, gold reload)
- OBJ-PRINT-EJECT-DEVELOP (instant print slides out of the phone and develops)
- DIA-BATTERY-COST-COMPARE (WAKE vs RELOAD with component trees)
- DIA-SHELF-QUEUE-EVICT (oldest app tumbles off the memory shelf)
- DIA-PROCESS-TETHER-RELEASE (core tether snaps on swipe)
- UI-SHARE-RECIPIENT-PAYOFF (CTA whips to the friend's phone)

## Differences from house style
- Background is dark grey (#121212–#191919) with a vignette, not #000. Mean luma 68.
- The narrator is absent for the first ~9.3 s. Stage content later overlaps the narrator band.
- No true hard cuts were found; every scene change is a dissolve, zoom, push or whip.
- Stage payoffs lag speech by 0.15–0.7 s instead of leading it. Captions lag by about 4 f.
- Phrase clear uses 2 blank frames.
