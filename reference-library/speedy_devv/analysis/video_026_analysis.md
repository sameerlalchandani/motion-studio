# video_026 — Let's design Stripe (one $20 payment through every system)
Source: https://www.instagram.com/reel/DfR1QFwMZhD/ · 148.7s · 30 fps
Sampling: 8 contact sheets at 1 fps + 14 frame_strip close-ups at 30 fps (551 frames, about 18 s frame by frame) + measure_frame on f100, f440, f1650. Shots 10–11, 13–14, 16, 18–19 and 21–22 come from the sheets only (est.).

## Summary
A system-design explainer. An isometric stack of Stripe's subsystems opens as a table of contents, a five-prop "threat deck" sets the stakes (leak, double charge, thief, lost cent, downtime), then one $20 coffee payment is followed chapter by chapter through the card vault, idempotency keys, Radar, Ledger, webhooks/Kafka, Black Friday scale and DocDB, before a recap and an AI-agents coda. What holds it together is a persistent chapter rail with a live stat, a recurring hero (the Fernhollow checkout phone and the $20 chip), and a light/dark theme that flips at every chapter.

## A. Typography
- **Caption:** house style. Centred at y ≈ 0.188 H (measured f440), cap/line box 64 px. On dark: active #F8F8F8, prior grey. On light: active ≈ #191D25, prior ≈ #888, box fill #D8E8F8, stroke ≈ #4868C8 (measured f100), so it uses CAP-LIGHT-BG-INVERT.
- **Chapter rail:** at 0.279–0.313 H, x 50–998 (measured). Purple #6848F8 dots (est. Stripe blurple), tiny mono uppercase labels about 11 px high, mono stat at the right edge.
- **Stage type:** bold geometric sans for hero figures ("$1.9 trillion", "152,000 / min", "92%", "99.9999%"); mono for every technical string (keys, JSON, terminal, logs); small mono grey source footnotes ("stripe.com/newsroom").

## B. Text animation
- Caption words blur in over 1–2 frames, phrase clears with 2 blank frames (measured f3864–3868). Matches house.
- **Unit escalation roll:** "$1.9" stays fixed while the unit rolls million → billion → trillion, 3–4 f per step (measured f124–133).
- **Cipher sweep:** "4242 4242…" becomes hex left to right at about 2 chars/frame with a scrambling boundary glyph (f748–761), reflows to two lines and "AES-256" lands in the header (f765) (measured).
- Big figures blur in over 2 frames (f2511–2512, measured). "152,000" shrinks and docks into the rail stat slot in 6 f (f2971–2976, measured).

## C. Motion design
- **Opening:** the 3D brand icon tilts flat onto an isometric platform (f0–8), a ripple ring spreads, and the block explodes upward into 6 labelled layers (f12–24) (measured).
- **Threat deck:** each prop slides in from the right with motion blur while the previous one shrinks off to the top-left, about 7 f per swap (f218–225, f246–253, measured).
- **Blade pull:** a server blade slides out of its rack and scales toward camera in 6 f, ease-out (f731–737, measured).
- **Idempotency:** two key pills merge (4 f), a copy drops into the saved-responses table with vertical blur (4 f), the response row slides in from the right (8 f) (measured f1218–1236).
- **Ledger arc:** the arc draws in 6 f, then the $20 chip rides it over 22 f, ease-in-out (f1938–1972, measured).
- **Nested time scale:** year → day → hour → minute bars, each projected from a tick on the bar above, about 8 f per level; the minute bar fills red to 32 s (f2480–2500, measured).
- Black Friday table scroll accelerates into blur (burst 92.1–100.1, ease-in). DocDB shards pop left to right at about 2 f stagger (measured f2981–2994).

## D. Composition
- The narrator is absent for 0–2.8 s; the stack and wordmark then use 0.30–0.75 H. After that the stage lives in 0.31–0.60 H under the rail.
- One focal diagram per beat, often a two-up (thumbnail left, detail right) on dark.
- Backgrounds: dark #111111 and light #F9F9F9, both with a faint grid (measured). Mean luma 91 (est. half the reel is light), far above the house 20–40.

## E. Transitions & editing
- events.json: 35 hard changes (mean 4.13 s, median 2.32 s). None of the sampled ones is a true cut. 2.6, 14.27, 33.07, 118.1, 127.9 and 144.47 are **theme flips**: the background ramps dark ↔ light through grey in about 4 frames while the outgoing scene blurs and a carried hero stays sharp (measured). 7.33 is the deck slide; 40.43 is a dark panel rising from the bottom.
- Scene level: 23 shots, mean 6.46 s, median 6.03 s. The hook is fast (about 1 s per threat); chapters run 6–12 s.
- Luma segments: dark 0–2.6, light 2.6–14.3, dark 14.3–33.1, light 33.1–44.8, dark 44.8–58.7, light 58.7–70.1, dark 70.1–118.1, light 118.1–127.9, dark 127.9–144.5, light to end.

## F. Audio sync
- 210 words/min. Chapter words ("First, the card", "Next, the click", "Then, fraud") trigger the rail advance and usually a theme flip. Visuals lead speech by 0–0.3 s.
- Pauses of 0.3–0.6 s sit at chapter ends ("number." 32.82 → flip at 33.07; "stores." 58.3 → flip at 58.7).
- SFX are unverifiable: every transient sits on a word.

## G. Visual language
Photo-real server racks and devices, alongside crisp redrawn UIs (checkout, DevTools, Stripe dashboard, terminal). Stripe purple is the single accent for "the system", green marks success and red marks failure or load. Concrete numbers carry the story ($20, 4242, 32 s, 152,000). It feels premium because one protagonist payment threads through everything and every chapter leaves a trace on the rail.

## Strongest techniques
- A chapter rail plus a live stat as the reel's spine, which later becomes the recap list.
- Theme flip per chapter so the structure is felt, not announced.
- One payload followed end to end (DIA-PAYLOAD-THREAD).
- An iso stack as the opening table of contents.
- The cipher sweep and the nested time scale make abstract guarantees visible.

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, CAP-LIGHT-BG-INVERT, UI-CHAPTER-RAIL-STAT, DIA-RECAP-ACCORDION, DIA-PAYLOAD-THREAD, TRN-CROSS-DISSOLVE (theme flip variant), TRN-PUSH-UP-BLUR, TRN-HERO-PROMOTE, TXT-EXTRACT-SCALE, TXT-DOCK-HEADER, TXT-LIVE-COUNTER, TXT-SOURCE-FOOTNOTE, OBJ-FLYIN-BLUR, OBJ-STAGGER-POP, CAM-PULLBACK-MULTIPLY, CAM-ZOOM-DIVE, FX-FOCUS-DIM, FX-ALARM-TINT, UI-REDRAWN-INTERFACE, UI-SCROLL-BLUR, UI-PROMPT-TYPING, UI-AGENT-FANOUT-LOG, UI-FOLLOW-ENDCARD, UI-SHARE-SHEET-SEND, UI-TAP-DEMO.
NEW: DIA-ISO-STACK-TOC (icon explodes into labelled subsystem stack) · TXT-UNIT-ESCALATION-ROLL · DIA-GLOBE-TRANSACTION-ARCS · TRN-DECK-SLIDE-RECEDE · OBJ-RACK-BLADE-PULL · TXT-CIPHER-SWEEP · DIA-KEY-CACHE-REPLAY · DIA-LEDGER-ARC-TRANSFER · DIA-NESTED-TIMESCALE-ZOOM · DIA-RETRY-TIMELINE (est.) · DIA-SHARD-SPLIT (est.) · DIA-RESERVED-CAPACITY (est.).

## Differences from house style
- Not pure black: the reel alternates dark #111 and light #F9F9F9 chapters, with a faint grid; mean luma 91.
- A persistent rail sits under the caption at 0.28–0.31 H, so stage content starts lower (about 0.31 H).
- Most "hard changes" are 4-frame theme ramps, not cuts or blur dissolves.
- The narrator is absent only for the first 2.8 s.
