# Typography motion guide (universal)

How to set, size, place, move and hold type across genres. Built from the per-clip records, the `U-TXT-*` family and the engine as it stands.

**Sourcing tags.** **Measured** = computed for this guide from record fields across the collection (the record values themselves mix frame-measured and estimated). **Observed (n clips)** = seen in that many clips or pattern sources. **Craft guidance** = not from the collection. The collection is 720p, mostly silent template previews, so sizes are relative (% of frame width, W) and anything about voice timing is craft guidance.

**Base.** 959 fully analysed records; 821 have type. Aspect is stated for 325 portrait, 221 landscape and 15 square clips.

**How this differs from Layer A** (`typography-system.md`). Layer A is one look: a geometric sans caption band, karaoke words, mono readouts and a citation serif, tuned to a narrated portrait reel. This guide doesn't repeat that caption system. It covers type as the subject (titles, labels, kinetic lines) across 20 genres. Its faces come from `FONT_FAMILIES`, chosen per piece.

---

## 1. Headline numbers

| Question | Answer | Basis |
|---|---|---|
| Most common entrance | blur-in (259 clips), typewriter (208), scale-pop (184), slide-in (157), static (120), word-by-word (112), swap-replace (110) | measured |
| Entrance most often in craft ≥3 clips | word-by-word: 58% of its clips (baseline 40%) | measured |
| Entrance least often in craft ≥3 clips | scale-pop 25%, 3d-extrude-flip 19% | measured |
| Size ratio, largest to smallest text in a clip | median 2.2×, p25 1.7×, p75 3.3×, p90 5× (n=343) | measured |
| Weight contrast (light/regular next to bold) | 8% of craft-2 clips, 47% of craft-4 clips (7 of 15) | measured |
| Two distinct faces | 8% of craft-2 clips, 27% of craft-4 clips | measured |
| Median text hold | 1.23 s (p25 0.76, p75 2.10; 899 holds) | measured |
| What predicts "low readability" | size, not hold time (see §6) | measured |

---

## 2. Type treatment and faces

### What the collection sets

| Face class | Share of type clips | Where it concentrates (share within genre) |
|---|---|---|
| Any sans | 78% | everywhere; 94% of business-finance |
| Neutral grotesk | 35% | ui-ux 62%, product-ad 62%, saas 57%, documentary 51% |
| Heavy or display | 29% | slideshow 45%, kinetic-typography 43%, social 42% |
| All caps | 29% | 2d-motion 38%, explainer 38%, social 34% |
| Geometric | 27% | 3d-product 42%, saas 41%, tech-ai 39%, finance 37% |
| Condensed | 23% | kinetic-typography 34%, social 30%, cinematic 30% |
| Italic | 11% | personal-intro 32%, cinematic 22% |
| Serif | 4% | documentary 17%, product-ad 14% |
| Script or hand | 2% | playful one-offs |

All measured over 821 clips. Serif is a genre signal, not a default. It means archive, editorial or premium.

### Pairing with the engine's `FONT_FAMILIES`

Pick a `TypeSet` (`display`, `text`, `mono`) per piece and write the reason in the storyboard. The mapping below is **craft guidance**, matched to the face classes each genre uses (measured, above).

| Genre | display | text | mono | Why |
|---|---|---|---|---|
| SaaS, UI walkthrough, dev | Geist 700 | Geist 400/500 | Geist Mono | neutral grotesk dominates; mono for prompts and code |
| Tech-AI explainer | Instrument Sans 600 | Instrument Sans 400 | Geist Mono | calm precision; typewriter is 57% of this genre |
| Business, finance, data | Schibsted Grotesk 700 | Instrument Sans 400 | Geist Mono (figures) | tabular numerals carry the counters (`StatBlock`) |
| Explainer, documentary | Schibsted Grotesk 800 | Schibsted Grotesk 400 | Geist Mono (dates, refs) | newsy authority; Instrument Serif (+ italic) for archival/editorial accents |
| Social, kinetic typography | Funnel Display 800 | Manrope 500 | — | heavy display does the hook; text face stays friendly |
| Playful 2D, personal intro | Bricolage Grotesque 700 | Manrope 400 | — | character in the display face, not in the motion |
| Logo, brand ident | Instrument Sans 400 + 700 | same family | — | weight contrast in one family (§3) |
| Cinematic | Funnel Display 400–800, tracked caps | Instrument Sans 400 | — | Barlow Condensed 600–800 for poster-scale words |

**Gaps to flag (engine).**
- **Serif: filled (26 Nov).** `Instrument Serif` 400 + italic (OFL) is now in `FONT_FAMILIES`. Documentary (17%) and premium product work (14%) use a serif. Use it as an accent or title face, not body text.
- **Condensed: filled (26 Nov).** `Barlow Condensed` 400–800 (OFL) is now in `FONT_FAMILIES`. Condensed type is 30–34% of social, kinetic and cinematic work and is the usual face for poster-scale words (`U-TXT-DEPTH-SANDWICH`, `U-TXT-OVERSCALE-SLAM`).
- Instrument Sans stops at 700. Use Geist or Manrope when an 800 is needed.

### Rules
- One family carries text and display unless the genre row says otherwise. Use at most two families plus mono. Two faces in craft-4 work is 27%, so a second face is earned, not default (measured).
- Mono means machine-true: prompts, code, readouts, odometer figures. Never use it for decoration (craft guidance; Layer A agrees).
- Caps for labels and short display lines only. Track them +4–8% at label size (craft guidance).

---

## 3. Scale ratios and weight contrast

**Measured scale.** The median clip's biggest text is 2.2× its smallest. That's two steps of a 1.5 ratio (1.5² = 2.25). The p90 is 5×. A ratio bucket on its own doesn't change craft scores (each bucket sits at about 50% craft ≥3), so the size of the ratio is a genre choice and quality comes from elsewhere.

**A working scale (craft guidance on the measured base).** Use ratio 1.5 with three sizes per frame: label 1, body 1.5, head 2.25. Add a hero step only for a payoff or hook:

| Role | Step | Portrait px (W 1080) | Landscape px (W 1920) |
|---|---|---|---|
| Label, caption tag | 1 | 30–36 | 40–44 |
| Body, statement | 1.5 | 48–54 | 60–66 |
| Head | 2.25 | 72–80 | 90–100 |
| Hero, payoff | 3.4–5× label | 110–170 | 140–200 |

The floors come from §6. The heads match the measured high-readability hero medians (79 px portrait, 96 px landscape).

**Weight contrast.** This is the clearest quality signal for type in the collection: 47% of craft-4 type clips pair a light or regular weight with a bold one, against 8% at craft 2 (measured, n=15 vs 472; small top tier). Worked examples:
- `azim48qo`: medium opener at ~9% W, then the sentence in light at ~2% W.
- `vfbz0cr1`: light line, then bold italic.
- `wwbgen31`: two-size bold/regular stacks (`U-TXT-TEXT-CARD-INTERCUT`, max craft 4).

Rules:
- Contrast at least two weight steps (400 vs 700) or it reads as an error (craft guidance).
- Put emphasis in **one** channel first: weight, or scale, or colour. `U-TXT-HIERARCHY-STACK` (`oom9qrzi`, 6 clips) uses small connectives and huge key words. `KineticHeadline` takes `weight`, `emphasisWeight`, `emphasisScale` and `emphasisMeaning`, so use one or two of them, not all four.
- Setup and payoff: a small setup line, then the payoff at 2–3× (`U-TXT-SETUP-PAYOFF-SCALE`, `reip4xai`, payoff 0.3–1.0 s after the setup). `U-TXT-ESCALATING-BUILD` ranks items by growing size, so don't use it on equal-weight items.

---

## 4. Placement and line breaks per aspect

| | Portrait (n=325) | Landscape (n=221) |
|---|---|---|
| Centred | 62% | 64% |
| On an object (label, node, inside a card) | 41% | 39% |
| Top band | **25%** | 11% |
| Left-aligned | 24% | 19% |
| Bottom | 8% | 2% |
| One line | 38% | **58%** |
| One word per line | 14% | 10% |
| Two lines | 12% | 6% |

Measured. Shares overlap because many clips have more than one placement.

Rules:
- **Portrait stacks, landscape runs.** Portrait breaks to 1–3 words per line and uses the top band twice as often. Landscape keeps a statement on one line. Hero type in pixels is about the same in both: the median biggest text is ~65 px either way (6% W portrait, 3.4% W landscape). So don't scale a portrait layout by width. Re-set it (measured).
- Keep text inside `aspect.safe`. In portrait, the bottom band is for the caption and platform UI, which matches the measured 8% bottom placement.
- Break on sense, not width: keep article+noun and number+unit together, and put the stressed word at the end of a line or alone (craft guidance).
- Labels belong to their object: `Callout` (leader plus label), or labels that orbit with it (`U-TXT-ORBIT-LABELS`, `phf7yt5z`, max craft 4).
- Left-align body copy over two lines. Centre only display lines (craft guidance).

---

## 5. Kinetic behaviours: pick by meaning

Decide what the move **means** before choosing how it eases. "Engine" says what already builds it.

| Meaning | Kinetic style | Pattern (clips) | Timing | Engine | Genre fit |
|---|---|---|---|---|---|
| Spoken now, voice-paced | word-by-word, dim-to-ink | `U-TXT-DIM-TO-INK-WORD-BUILD` (6), `hgi539aq` | 0.15–0.3 s per word, confirm 2–4 f | `KineticHeadline mode="word"`; `Sweep` with `from={{opacity:0.3}}` | explainer, saas, product-ad (57% use word-by-word) |
| This line has a voice | hierarchy stack | `U-TXT-HIERARCHY-STACK` (6) | 0.15–0.7 s between chunks | `KineticHeadline` + `emphasis` | social, kinetic, ad |
| Someone is writing now, or a terminal | typewriter | `U-TXT-HUMAN-TYPEWRITER` (5) | 9–15 chars/s human; 20–35 chars/s streaming (`U-TXT-MARK-GROWS-WITH-TYPING`) | `TextFx.TypeOn`, jitter `framesPerChar` with `rand(seed+i)` | tech-ai, ui, dev |
| Live AI output | edge trail | `U-TXT-TYPING-EDGE-TRAIL` (2) | ~0.08 s per letter | `TypeOn` + per-char settle (not built) | saas, tech-ai |
| Precision, premium calm | tracking collapse | `U-TXT-TRACKING-COLLAPSE` (4) | 0.3–0.4 s per word; title 1.2–1.5 s | `TextFx.TrackIn` | brand, saas |
| Clarity arriving | optical settle | `U-TXT-OPTICAL-SETTLE` (3), `ofwwug96` | 0.6–0.65 s | not built (blur relax plus lens) | brand, premium |
| Decoding, computation | scramble | `U-TXT-SCRAMBLE-DECODE` (5) | 0.8–1.3 s per line | `TextFx.Scramble`, `TitleCard` index | tech-ai; never warm brands |
| Impact | slam from oversize | `U-TXT-OVERSCALE-SLAM` (5) | slam 0.2–0.4 s, settle 0.3–0.6 s | `springTo` scale, damping 0.6 | social, promo; never calm or luxury |
| Twist or correction | slot rewrite, strike | `U-TXT-SLOT-REWRITE` (4), `U-TXT-STRIKE-AND-CORRECT` (4) | swap 0.1–0.3 s; strike 0.3–0.4 s | `TextFx.Cut` sequence; no slot component | explainer, myth-busting |
| One idea, many uses | stem + cycling slot | `U-TXT-STEM-SLOT-SWAP` (4) | 0.25–0.7 s per swap | not built | brand, intro |
| One of many, in focus | active list | `U-TXT-ACTIVE-ITEM-LIST` (6, max craft 4, `olj6ytsc`) | 0.4–0.7 s per step | `StepList` | any list |
| The takeaway | underline, marker, invert box | `U-TXT-ACCENT-UNDERLINE-DRAW`, `U-TXT-MARKER-SWIPE` (6), `U-TXT-HIGHLIGHT-INVERTS-TEXT` | 0.15–1.0 s | `TextFx.Wipe`, `KineticHeadline mark` | explainer, data; marker never in dark luxury |
| A number that matters | counter roll | 39 clips | count 0.8–1.5 s (craft guidance) | `StatBlock` odometer, `countAt` | finance (23%), data (17%) |
| Rhythm, drum hits | beat word flash | `U-TXT-BEAT-WORD-FLASH` (3) | 0.28–0.5 s per word | `Cut` + `BeatPulse` | social only |
| Fun, friendly | elastic letters | `U-TXT-ELASTIC-LETTERS` (5) | 0.3–0.5 s per unit, 0.03 s per letter | `withBounce(C.land)` per glyph | kids, playful 2D; never corporate |

**Measured warnings.**
- **Scale-pop is the most overused move.** It is the top entrance in social (32%) and kinetic typography (34%), yet only 25% of scale-pop clips reach craft ≥3 (baseline 40%). Save it for one hit per scene.
- **Blur-in is everywhere and means nothing.** It is the single most common treatment (259 clips) with average craft. The studio direction retires it for stage text, so the default for supporting text is a hard `Cut` on its word.
- **"Static" type rates low on readability** (32% low vs 6–8% for most moves). That isn't because it doesn't move: static type in the collection is usually tiny labels. Static type at proper size is fine and fits documentary (30%) and cinematic (33%) work.
- Richer pieces give each **role** its own treatment: clips with 4+ treatments average craft 2.9 vs 2.3 for one (n=20 vs 234). Use one treatment per role (title, label, number), never one per line.

Easing comes from `engine/src/lib/motion.ts`:
- masked rises: `C.reveal`
- arrivals: `C.land`
- swaps and ticks: `C.whip`
- exits: `C.leave`, at about 0.65× the entrance (`exitDur`)
- stagger: `react(i)`, never even

Never put a spring on opacity.

---

## 6. Readability and hold times

**Size decides readability** (measured, sizes converted to final-frame px):

| Smallest text | Portrait clips rated "low" | Landscape clips rated "low" |
|---|---|---|
| under 30 px | 30% | 30% |
| 30 px and up | **2%** | **3%** |
| under 40 px | 20% | 24% |
| 40 px and up | 2% | **1%** |

Median smallest text in "high" clips is 54 px portrait and 48 px landscape. In "low" clips it is 22 and 25 px.

**Floors:** 30 px on a 1080-wide portrait frame (2.8% W) and 40 px on a 1920-wide landscape frame (2.1% W). The engine caption sizes (64 / 50 px) clear both.

**Hold time doesn't rescue small type.** Measured median holds are 1.17 s in "high" clips and 1.53 s in "low" ones.

**Observed holds.** Median 1.23 s overall. Where the records name a hold for "high" readability, the median is 1.7 s.

| Genre | Median hold (s) | | Genre | Median hold (s) |
|---|---|---|---|---|
| saas-software-demo | 1.03 | | educational-explainer | 1.37 |
| kinetic-typography | 1.10 | | 2d-motion-graphics | 1.46 |
| business-finance | 1.13 | | 3d-motion-product-viz | 1.59 |
| social-creator | 1.23 | | cinematic-narrative | 1.90 |
| data-viz-infographic | 1.24 | | maps-timelines-geo | 0.86 |

**Hold formula (craft guidance, checked against the medians).**
- Hold = **0.5 s + 0.3 s per word**, counted from when the *last* word lands. A 3-word line gives 1.4 s, inside the observed 1.2–1.7 s.
- Numbers, names and units: add 50%.
- For voiced pieces, the hold is the spoken phrase plus 0.3 s.
- For paced builds use the per-unit rates in §5. Then hold the finished line for the formula time before any exit.

Never cut away from a line that is still building. Never let a supporting label hold past the beat it serves.

---

## 7. Per-genre rules

- **SaaS, UI walkthrough.** Neutral grotesk. Typewriter for inputs and word-by-word for statements. Shortest holds (~1.0 s), so keep lines to 3–5 words. Interface text is the real UI size, scaled up by the camera, not by the font.
- **Tech-AI explainer.** Typewriter or streaming edge, with scramble used once at most. Mono only for real prompts and code.
- **Business, finance, data.** Counters (finance 23%) in tabular mono. The unit is smaller and muted. Labels on the object (`Callout`), never in a legend the eye has to hunt.
- **Educational explainer.** Marker or underline on the takeaway (`highlight-box` 11%). Caps labels. Holds 1.4 s or more. Use the active-item list for steps.
- **History, documentary.** Static or slow type (30% static). A serif (Instrument Serif) signals archive. Longer holds. No pops, no elastic.
- **Social, kinetic typography.** Heavy or condensed display, portrait stacks of 1–3 words. One hit per scene (slam or pop). Then word-by-word or hierarchy-stack for the rest. Shortest beats (1.1 s holds).
- **Logo, brand ident.** Weight contrast inside one family, tracking collapse or optical settle. One move, long settle.
- **Cinematic.** Tracked caps or italic over picture. Static or a slow settle. Longest holds (1.9 s). Flash and light ignition belong to the transition, not the type.
- **Product ad.** Word-by-word is the dominant move here (57%). One serif or italic accent line is common (14%).
- **Playful 2D, kids.** Elastic letters and rounded faces are allowed here and nowhere else.
- **Science, engineering, abstract.** The collection is too thin to set rules (1 and 9 clips). Default to the explainer rules and keep specs in mono.

---

## 8. Engine map and gaps

| Need | Build with |
|---|---|
| Hard-cut text on its word | `TextFx.Cut` |
| Mask rise by word or line, emphasis words | `TextFx.MaskRise`, `KineticHeadline` |
| Tracking, type-on, per-glyph sweep, decode, highlight bar | `TextFx.TrackIn`, `TypeOn`, `Sweep`, `Scramble`, `Wipe` |
| Name and role, callout, quote, chapter, big number | `LowerThird`, `Callout`, `QuoteCard`, `TitleCard`, `StatBlock` |

**Missing:**
- slot-swap or stem-swap component (`U-TXT-STEM-SLOT-SWAP`, `U-TXT-SLOT-REWRITE`)
- multi-size hierarchy lockup (`KineticHeadline` does weight and scale per word but not a stacked lockup)
- text-on-path (12 clips)
- outline-to-fill (`U-TXT-OUTLINE-SOLID-CONTRAST`)
- 3D extrude or flip
- optical or lens settle
- per-glyph elastic helper
- serif and condensed faces (§2)

---

## 9. Do and don't

**Do**
- Pick a treatment per role and keep it for the whole piece.
- Contrast weight (400 vs 700) before you reach for colour.
- Re-set type per aspect: stacks in portrait, runs in landscape.
- Respect the floors (30 / 40 px), then the hold formula.
- Use uneven `react()` offsets and `C.reveal` for masked type.

**Don't**
- Blur-in or fade-in stage text by default.
- Scale-pop every line.
- Use elastic or slam in calm, premium or documentary work.
- Use scramble for warm brands.
- Treat a long hold as a fix for tiny text.
- Mix more than two families plus mono.
