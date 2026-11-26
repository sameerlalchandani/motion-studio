# Library A: type, ui, transitions

All components read `useStage()` for colour, type and layout, are frame-pure, and take timing as props (`at`, `outAt`, durations) so a project's `beats.ts` can drive them. Import from the folder barrels: `components/library/type`, `.../ui`, `.../transitions`. Gallery ids follow `gallery-a-<demo>-<portrait|landscape>-<dark|light>`.

## type/

| Component | For | Key props | Patterns served (real IDs) | Gallery demo |
|---|---|---|---|---|
| `KineticHeadline` | Hook or section headline. Words or lines rise out of their baseline, and chosen words land heavier, bigger and optionally coloured or underlined (TextFx `Wipe`). | `at`, `text` (`\n` = line), `mode` word/line, `emphasis` (indices or words), `emphasisMeaning`, `mark`, `outAt` | U-TXT-HIERARCHY-STACK, U-TXT-ACCENT-UNDERLINE-DRAW, U-TXT-OVERSCALE-SLAM, TXT-HOOK-HEADLINE-HOLD | `kinetic-headline` |
| `LowerThird` | Name and role identification. The stripe stands up, the plate opens, the text slides in, and the exit runs in reverse. Avoids the caption band per aspect. | `at`, `outAt`, `name`, `role`, `meaning`, `side`, `bottom` | U-UI-LINE-GROWS-INTO-PANEL, U-UI-READING-ORDER-ASSEMBLY, TXT-CREDIT-LABEL | `lower-third` |
| `Callout` | Labels a point on an object. The dot lands, an elbow leader draws, and the label rises (MaskRise). On exit the leader retracts. | `at`, `outAt`, `point`, `label` (px), `text`, `sub`, `meaning`, `drawFrames` | U-DIA-SUBJECT-CALLOUT-TETHERS, TXT-LEADER-CALLOUT | `callout` |
| `StatBlock` | A number that matters: mono tabular figure, muted unit, caption. Either an odometer roll (columns carry on rollover) or a live count. Also exports `countAt` and `formatNumber`. | `at`, `value`, `from`, `decimals`, `unit`, `prefix`, `caption`, `mode` roll/count, `meaning`, `leading` | U-STORY-NUMBER-THEN-CONTEXT, TXT-LIVE-COUNTER, OBJ-DIGIT-DRUM-ROLL | `stat-block` |
| `QuoteCard` | Testimonial or quote, purely typographic. Hanging mark, word rise, rule wipe, then the attribution cuts in. No avatars. | `at`, `outAt`, `quote`, `name`, `role`, `meaning`, `width`, `surface` | U-TXT-ANCHOR-MARK-THEN-TYPE, U-UI-READING-ORDER-ASSEMBLY, U-UI-SOCIAL-PROOF-RISE | `quote-card` |
| `TitleCard` | Chapter or section title. The index decodes (Scramble), a rule draws across the safe area, the title and sub rise. On exit it pulls up while the rule retracts. | `at`, `outAt`, `title`, `index`, `sub`, `meaning`, `align` | U-TXT-SCRAMBLE-DECODE, U-TXT-ANCHOR-MARK-THEN-TYPE | `title-card` |

## ui/

| Component | For | Key props | Patterns served (real IDs) | Gallery demo |
|---|---|---|---|---|
| `AppWindow` | Browser or desktop window around redrawn UI. Window controls stay neutral, because colour is kept for meaning. | `at`, `outAt`, `variant`, `url`, `title`, `width`, `height`, `children`, `bodyStyle` | U-UI-SCREEN-FLOATS-AT-ANGLE, U-UI-HERO-WITH-SATELLITES, UI-REDRAWN-INTERFACE | `app-window` |
| `PhoneFrame2D` (+ `phoneHeight`) | Flat phone frame for 2D UI, with bezel, island and status bar. Children render as the screen. Use `src/three/Phone3D` for hero devices. | `at`, `outAt`, `width`, `statusBar`, `time`, `children` | U-UI-DEVICE-FEED-SCROLL, U-UI-SCREEN-FLOATS-AT-ANGLE, UI-DIEGETIC-SCREEN-INSERT | `phone-frame` |
| `UICard` | Feature or info card: icon tile tinted by meaning, title, body, and a metric that counts up. | `at`, `outAt`, `icon`, `title`, `body`, `metric {value, unit, decimals, from}`, `meaning`, `width` | U-UI-METRIC-COUNT-ON-CARD, U-UI-READING-ORDER-ASSEMBLY, U-DATA-CARDS-THEN-METRICS | `ui-card` |
| `SearchBar` (+ `searchSubmitFrame`) | A query typed into a field with a caret (TypeOn), focus border, then a submit press with a ring. | `at`, `query`, `placeholder`, `typeAt`, `framesPerChar`, `submitAt`, `meaning`, `width` | U-TXT-HUMAN-TYPEWRITER, U-UI-QUERY-THEN-RESULTS, U-STORY-SEARCH-QUERY-CTA, UI-PROMPT-TYPING | `search-bar` |
| `Cursor` (+ `cursorPosition`) | Pointer walkthrough. Waypoints are arrival frames, and each move runs on an arc (x and y on different curves) with a click dip and ripple. | `path [{x,y,frame}]`, `clicks [frame]`, `meaning`, `size`, `weight`, `at`, `outAt` | U-UI-CURSOR-CLICK-STATE-FLIP, U-UI-CLICK-SPAWNS-OUTPUT, U-CAM-FOLLOW-UI-ACTION, UI-CURSOR-WALKTHROUGH | `cursor` |
| `ToastStack` | Notifications spring in from the top or bottom edge. Newer toasts push older ones a slot, and exits close the gap. Older toasts recede past `maxVisible`. | `items [{at, outAt, title, body, meta, icon, meaning}]`, `edge`, `width`, `x`, `y`, `maxVisible` | U-UI-NOTIFICATION-STACK-PUSH, UI-LOCKSCREEN-NOTIF-STACK | `toast` |
| `ChatBubbles` | Messenger thread. Typing dots morph into incoming bubbles, outgoing bubbles pop from the tail, and each new bubble pushes the thread up. Sizes come from canvas metrics, so fonts must be loaded. | `messages [{at, text, from}]`, `width`, `height`, `typingFrames`, `fontSize`, `meaning` | U-UI-CHAT-BUBBLE-FROM-TAIL, U-UI-NOTIFICATION-STACK-PUSH, UI-CHAT-THREAD-STACK | `chat-bubbles` |

Helpers: `panelMotion` (shared rise and exit for surfaces) and `wrapText` (canvas word wrap).

## transitions/

Shared contract (`slot.ts`): `at`, `durFrames`, `ease`, plus `from`/`to` as nodes or render props `(p) => node`, or as two children. Before `at` only `from` renders, and after the end only `to`.

| Component | For | Key props | Patterns served (real IDs) | Gallery demo |
|---|---|---|---|---|
| `MaskWipe` | Straight-front wipe, linear or angled, with optional feather and a meaning-coloured edge line. | `angle` (0 = left to right), `softness`, `edge`, `edgeWidth` | U-FX-ENERGY-EDGE-WIPE, U-TRN-CARRIER-OBJECT-WIPE, TRN-SECTION-CUT-REVEAL | `mask-wipe` |
| `IrisTransition` | A circle opens from a point, such as a pressed button. `mode="close"` shrinks the outgoing scene into the point instead. | `origin`, `mode`, `startRadius`, `ring` | U-TRN-DIVE-INTO-WINDOW, TRN-IRIS-FROM-BUTTON, TRN-CRT-COLLAPSE-TO-AVATAR | `iris` |
| `PushTransition` | B pushes A off frame. `outgoingTravel < 1` gives a parallax push with the old scene dimmed. | `direction`, `outgoingTravel` | U-TRN-BLURRED-PUSH-CHAIN, U-CAM-DEPTH-DEMOTE-PREVIOUS, TRN-DECK-SLIDE-RECEDE | `push` |
| `ShapeExpandTransition` | A shape pops in, grows to fill the frame and stays as the next background. The incoming scene either draws on top after the fill (`after`) or shows through the growing shape (`inside`). | `origin`, `size`, `shape` circle/rounded/pill, `color`, `popFrames`, `revealTo` | U-TRN-ACCENT-SHAPE-FLOODS-FRAME, U-UI-SCALE-HANDOFF-FULLFRAME, TRN-CARD-TO-FULLSCREEN | `shape-expand` |
| `WhipBlur` | Camera whip. Motion blur is scaled by the real velocity and runs only along the move axis (SVG anisotropic blur). | `direction`, `blurPerVelocity`, `maxBlur`, `gap` | U-TRN-WHIP-SMEAR-HANDOFF, U-CAM-WHIP-HOP-TOUR, TRN-WHIP-INSERT-RETURN | `whip-blur` |
| `ElementCarry` (+ `carryRect`) | Match-cut carry-over. An element's rect moves from layout A to layout B, optionally on an arc, either resizing in place (`layout`) or laid out at B and scaled (`scale`). | `from`/`to` rects, `mode`, `arc`, `radius`, `ease`, children or `(rect) => node` | U-TRN-ELEMENTS-BECOME-LAYOUT, U-OBJ-CURVED-PATH-TRAVEL, U-UI-ITEM-ABSORBED-BY-TARGET, TRN-SHARED-OBJECT-MATCH | `element-carry` |

## Notes
- Transitions render full-frame layers, so give each scene its own `Environment` (or a transparent background for `ShapeExpandTransition revealTo="after"`).
- `ChatBubbles` measures text with canvas, so its composition must gate on `useFontsGate()`, as the gallery does.
- `StatBlock` roll mode is for non-negative values. Use `mode="count"` for negatives.
