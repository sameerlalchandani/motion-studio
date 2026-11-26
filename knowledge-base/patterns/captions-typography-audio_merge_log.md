# Merge log: CAP, TXT, AUD

Inputs: 10 CAP IDs, 33 TXT IDs, 3 AUD IDs (46 total). Output: 38 canonicals.
Every input ID is either a canonical or an alias of exactly one canonical (checked by script against `family_*.json` and `usage.json`). Frequency counts unique (video, shot) pairs across a canonical and its aliases.

No patterns were moved between CAP and TXT; every ID stayed in its own family.

## CAP → `captions.json` (8 canonicals)

- CAP-WORD-BLUR-IN (core)
- CAP-PHRASE-CLEAR (core)
- CAP-KEYWORD-SELECT-BOX (core) ← CAP-KEYWORD-LEGEND-COLOUR
- CAP-INLINE-EMOJI-ICON (core)
- CAP-LIGHT-BG-INVERT (core)
- CAP-SCRIM-BAND (common)
- CAP-LOWER-RELOCATE (common)
- CAP-PHRASE-SCALE-POP (common) ← CAP-KEYWORD-PILL

## TXT → `typography.json` (27 canonicals)

- TXT-LIVE-COUNTER (core) ← TXT-LOG-COUNTDOWN
- TXT-EVENT-RATE-RAMP (signature)
- TXT-SCRAMBLE-SETTLE (common) ← TXT-CIPHER-SWEEP
- TXT-UNIT-ESCALATION-ROLL (rare)
- TXT-TIMELAPSE-CLOCK (signature)
- TXT-LEADER-CALLOUT (core) ← TXT-SPEC-LABEL-FADE
- TXT-LABEL-SWAP-INPLACE (common) ← TXT-LABEL-RENAME-CROSSFADE
- TXT-LETTER-GLOW (rare)
- TXT-STATUS-STAMP-TAG (signature) ← TXT-NEGATION-TAG
- TXT-PILL-STRIKE-RELABEL (signature)
- TXT-TYPEWRITER-CURSOR (common)
- TXT-CREDIT-LABEL (common) ← TXT-CREDIT-LOWER-THIRD
- TXT-SOURCE-FOOTNOTE (core)
- TXT-DISCLOSURE-NOTE (core)
- TXT-SERIF-CITATION-CARD (signature)
- TXT-EXTRACT-SCALE (common)
- TXT-FONT-MORPH (signature)
- TXT-MONO-TOKEN-BUILD (signature)
- TXT-DOCK-HEADER (common)
- TXT-ACRONYM-EXPAND-HEADER (signature)
- TXT-HOOK-HEADLINE-HOLD (signature)
- TXT-LETTER-DROP-TITLE (rare)
- TXT-CHAPTER-PILL (signature)
- TXT-STEP-PROGRESS-DASHES (signature)
- TXT-CTA-KEYWORD-ENDCARD (core)
- TXT-PROMPT-DISINTEGRATE (signature)
- TXT-SPLIT-FLAP-BOARD (signature)

## AUD → `audio-sync.json` (3 canonicals)

- AUD-CUT-ON-PHRASE (signature)
- AUD-BEAT-GRID-SYNC (common)
- AUD-SILENT-BEAT-REVEAL (signature)

## Merge calls worth knowing

- **Legend colour → select box**: identical 4-frame handle/stroke/fill build; only the colour comes from a legend key. Became a `legend` parameter.
- **Keyword pill → phrase scale-pop**: the pill has no motion of its own; it is the keyword style of the pop system.
- **Log countdown → live counter**: same counter, interpolated on log10(value) with sig-fig formatting (`mode: 'log'`). The event-rate ramp stays separate because its first phase is tied to visible events.
- **Cipher sweep → scramble-settle**: both decode glyphs into a target; the sweep is a `mode: 'sweep'` variant. Split-flap, font morph and pill strike-relabel stay separate because each has its own extra mechanics (flip cells and fly-in, typeface change, strike and chip insert).
- **Spec label → leader callout**: same 1–2 frame blur-in label; the leader is optional (`leader: 'none'`).
- **Negation tag → status stamp**: same tilted −8° slide-in with motion blur. The 031 spec calls the stamp its "positive sibling", so it became a `polarity` parameter.
- **Kept apart**: source footnote and disclosure note have different slots and jobs and can appear in the same scene. Phrase-clear stays separate from word blur-in because the engine schedules it on its own, between phrases and before cuts.
- **F6-only patterns** (CAP-PHRASE-SCALE-POP, TXT-CHAPTER-PILL, TXT-STEP-PROGRESS-DASHES; the TXT-STATUS-STAMP-TAG negative variant): only the text mechanics are kept, nothing character-specific. Where every source reel is F6, `formats` is empty. In CAP-LOWER-RELOCATE (006), the presenter trigger was generalised to "the top band is occupied".

## Most valuable patterns

1. **CAP-WORD-BLUR-IN**: the house caption in 34 reels. If it's wrong, every narrated reel looks off-brand.
2. **CAP-KEYWORD-SELECT-BOX**: the most-used pattern in the family (36 reels). Its legend-colour variant makes the caption work as a legend for the diagram.
3. **TXT-LIVE-COUNTER**: in 35 reels. One parameterised component covers race, reveal, meter and log modes.
4. **TXT-LEADER-CALLOUT**: the standard way to label anything on stage (29 reels), in 2D or anchored in 3D.
5. **TXT-SOURCE-FOOTNOTE + TXT-DISCLOSURE-NOTE**: they cost almost nothing on screen and make the reels feel trustworthy (26 and 13 reels).
6. **TXT-CTA-KEYWORD-ENDCARD**: the conversion end card in 12 reels, with lines timed to the spoken words.
7. **AUD-CUT-ON-PHRASE**: places cuts on phrase onsets and has the caption lead the picture by 1–2 frames. It is the timing glue for narrated montages.
8. **AUD-BEAT-GRID-SYNC**: the timing source for every music-only reel.
9. **TXT-EXTRACT-SCALE → TXT-FONT-MORPH → TXT-MONO-TOKEN-BUILD → TXT-DOCK-HEADER**: a reusable chain for decoding any structured string while keeping continuity.
10. **CAP-LIGHT-BG-INVERT**: required for F2 chapter-flip reels, where the ground switches between light and dark.
