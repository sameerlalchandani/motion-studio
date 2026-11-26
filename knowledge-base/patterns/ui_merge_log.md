# UI family merge log

Input: 74 UI IDs (88 specs). Output: **45 canonical patterns** in `ui.json`. Every input ID is either a canonical ID or an alias of exactly one canonical (checked: 0 missing, 0 duplicates).

Tier counts: core 9, common 17, signature 15, rare 4. UI-CHAPTER-RAIL-STAT is core with 3 reels because it is the F2 house navigation device (23 shots).

## Canonicals and aliases

- **UI-REDRAWN-INTERFACE** (core, 34 reels / 128 shots) ← UI-CAMERA-VIEWFINDER
- **UI-PROMPT-TYPING** (core, 22 reels / 39 shots) ← UI-COMPOSER-VO-MIRROR, UI-NOTEBOOK-CELL-TYPE, UI-SEARCH-TYPE-RESULT
- **UI-FOLLOW-ENDCARD** (core, 17 reels / 17 shots) ← UI-REEL-CHROME-WRAP, UI-BOOKMARK-SAVE-TOGGLE, UI-PROFILE-HEADER-ENDCARD
- **UI-SHARE-SHEET-SEND** (core, 16 reels / 16 shots) ← UI-SHARE-RECIPIENT-PAYOFF
- **UI-PAPER-HIGHLIGHT** (core, 11 reels / 20 shots) ← —
- **UI-TAP-DEMO** (core, 10 reels / 22 shots) ← —
- **UI-STAT-PILL-COUNTUP** (core, 9 reels / 20 shots) ← UI-STOPWATCH-COUNT, UI-BALANCE-DRAIN-TICKER
- **UI-EMBEDDED-REEL-CARD** (core, 9 reels / 18 shots) ← —
- **UI-CHAPTER-RAIL-STAT** (core, 3 reels / 23 shots) ← —
- **UI-KEY-PREVIEW-POPUP** (common, 7 reels / 13 shots) ← —
- **UI-COMMENT-CTA-SHEET** (common, 7 reels / 7 shots) ← —
- **UI-CHAT-THREAD-STACK** (common, 6 reels / 20 shots) ← —
- **UI-CHAT-SEND-FLIGHT** (common, 6 reels / 10 shots) ← UI-FOLDER-DROP-ATTACH
- **UI-AGENT-TODO-ADVANCE** (common, 6 reels / 10 shots) ← UI-PIPELINE-STEPPER
- **UI-CARD-CAROUSEL-FAN** (common, 6 reels / 9 shots) ← UI-REEL-CAROUSEL-MARQUEE
- **UI-CHECKLIST-CHIP** (common, 5 reels / 7 shots) ← UI-SOURCE-CHECKLIST
- **UI-COMMAND-CHIP** (common, 5 reels / 5 shots) ← —
- **UI-DM-LINK-DELIVERY** (common, 5 reels / 5 shots) ← —
- **UI-RENDER-PROGRESS** (common, 4 reels / 7 shots) ← UI-QA-FRAME-GRID, UI-GRID-SCAN-WINNERS, UI-WORD-ALIGN-SCRUB
- **UI-ERROR-DIALOG-CASCADE** (common, 4 reels / 4 shots) ← UI-FROZEN-WASHOUT, UI-DEAD-LINK-404
- **UI-REEL-ASSEMBLY-LAYERS** (common, 4 reels / 4 shots) ← UI-TOGGLE-LAYER-ON-WORD, UI-TIMELINE-TRACK-BUILD
- **UI-LCD-INSTRUMENT-READOUT** (common, 3 reels / 11 shots) ← UI-THERMAL-CAM-READOUT, UI-SCOPE-FREQ-READOUT
- **UI-CODE-RENDER-SPLIT** (common, 3 reels / 11 shots) ← —
- **UI-TOUCH-RING** (common, 3 reels / 9 shots) ← —
- **UI-RULE-FILE-CARD** (common, 3 reels / 6 shots) ← UI-AB-VARIANT-CARD, UI-DOC-SHEET-RISE
- **UI-SCROLL-BLUR** (common, 3 reels / 6 shots) ← UI-TIMELINE-REWIND-SCRUB, UI-SELF-TIMELINE-NOW
- **UI-DIEGETIC-SCREEN-INSERT** (signature, 2 reels / 8 shots) ← —
- **UI-PROMPT-RESULT-LOOP** (signature, 2 reels / 6 shots) ← —
- **UI-LIVE-COUNTDOWN-TIMER** (signature, 2 reels / 6 shots) ← UI-MENUBAR-CLOCK-SKIP
- **UI-OPTION-PICKER** (signature, 2 reels / 3 shots) ← —
- **UI-TEXT-DRAG-SELECT** (signature, 2 reels / 3 shots) ← UI-TIMELINE-RANGE-BRACKET
- **UI-LOCKSCREEN-NOTIF-STACK** (signature, 2 reels / 2 shots) ← —
- **UI-AGENT-FANOUT-LOG** (signature, 2 reels / 2 shots) ← —
- **UI-QA-CIRCLE-FIX** (signature, 2 reels / 2 shots) ← —
- **UI-STEP-WINDOW-COUNTER** (signature, 1 reels / 9 shots) ← —
- **UI-CURSOR-WALKTHROUGH** (signature, 1 reels / 4 shots) ← —
- **UI-NLE-TIMELINE-STAGE** (signature, 1 reels / 4 shots) ← —
- **UI-QUOTE-CARD-COLLAPSE-PILL** (signature, 1 reels / 3 shots) ← —
- **UI-FILE-QUICKLOOK-CYCLE** (signature, 1 reels / 1 shots) ← —
- **UI-INLINE-KARAOKE-MIRROR** (signature, 1 reels / 1 shots) ← —
- **UI-STRIKE-CROSS-OUT** (signature, 1 reels / 1 shots) ← —
- **UI-PHONE-CONTROLLER-DOCK** (rare, 1 reels / 4 shots) ← —
- **UI-ASM-TRACE-PANEL** (rare, 1 reels / 2 shots) ← —
- **UI-CUE-TOKEN-PIN** (rare, 1 reels / 1 shots) ← —
- **UI-FILE-WRITE-REFUTE** (rare, 1 reels / 1 shots) ← —

## Merge decisions worth knowing

- Typing in any field (chat composer, CLI, notebook, search bar, persistent VO-mirror composer) is one pattern, UI-PROMPT-TYPING; persistence, hesitation hold and search-result reveal are variants. The iOS key balloon stays separate (its own spring micro-move).
- Shared-element flights into chat (send flight, folder drop-to-chip) merged; the quote card collapse stays separate because it is a crop, not a scale.
- Social end cards (Follow pill, reel chrome wrap, profile header, bookmark Save) merged into UI-FOLLOW-ENDCARD; share sheet + recipient whip merged; comment CTA and DM delivery kept as two steps.
- Counters on UI widgets (views pill, stopwatch, scrambling balance) are one pattern with chrome and easing as parameters; expo-out / easeOutQuart / easeInOutCubic / linear-scramble kept as variants, not averaged. In-scene science instruments (LCD, thermal, scope) are a separate canonical because each couples the number to a second visual.
- Render panel, QA grid, gold grid scan and word-align scrub share one shape (progress → per-item mark → final status) and merged into UI-RENDER-PROGRESS.
- Carousel: stepped 3D fan and linear drifting marquee are the same slot-vs-active-index model, merged.
- Failure UIs (dialog cascade, Not Responding washout, 404 rows) generalised into one 'UI breaks to show the pain' set.
- Build-on-word patterns (reel post assembly, render-layer toggles, timeline track build) merged into UI-REEL-ASSEMBLY-LAYERS.
- Whip scroll, timeline rewind scrub and 'this video, right now' scrub merged into UI-SCROLL-BLUR (axis parameter).
- Card expand to fullscreen is UI-FILE-QUICKLOOK-CYCLE (FLIP slot → centre → slot); the same expand recurs inside the prompt loop, option picker recap and Not Responding promote.
- Camera viewfinder folded into UI-REDRAWN-INTERFACE as an example. No character/narrator pattern produced; UI-TAP-DEMO and UI-PHONE-CONTROLLER-DOCK are props only.

## Most valuable patterns

1. **UI-REDRAWN-INTERFACE**: base layer for 34 reels / 128 shots; replaces screen recordings with editable, on-palette vector UI. Almost every other UI move runs on top of it.
2. **UI-PROMPT-TYPING**: the hook of every tool promo (22 reels); VO-locked typing is the clearest 'you just type this' proof.
3. **UI-FOLLOW-ENDCARD** + **UI-SHARE-SHEET-SEND** (+ UI-TAP-DEMO): the standard CTA chain closing 16-17 reels; one reusable end sequence.
4. **UI-STAT-PILL-COUNTUP**: the payoff number (views, time, money) in 9 reels; measured curves give exact timing.
5. **UI-CHAT-THREAD-STACK**: tells any dialogue without a character, and survives B-roll cuts as an overlay.
6. **UI-PAPER-HIGHLIGHT**: credibility beat in 11 reels; primary source on screen with a highlight.
7. **UI-CHAPTER-RAIL-STAT**: persistent orientation + running number for long chapter explainers.
8. **UI-EMBEDDED-REEL-CARD**: shows results/comparisons as playing, colour-coded reels.
9. **UI-RENDER-PROGRESS**: makes automated work (render, QA, alignment, scanning) watchable with one generic component.
10. **UI-CURSOR-WALKTHROUGH**: only one reel, but the cleanest how-to device for software steps on a redrawn settings page.
