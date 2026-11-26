# Audio and sync guide (Layer B)

How to lock picture to sound across genres: what drives the edit, how cuts and moves land on words and beats, which engine cue kind goes on which visual event, and how the mix is finished.

> **Read this first.** The collection is mostly silent template previews, and nobody listened to any of it. Of 1,085 clips, 109 carry an audio track and 74 of those measure silent (−91 dB). That leaves **35 audible tracks, none of them reviewed** (measured, `spec.audio`). So **almost everything here about sound is craft guidance (not from the collection)**. What the collection does show is **visual rhythm**: cut lengths, holds and motion onsets. §1 keeps those observations apart from the advice in the rest of the guide.

Labels: **observed (n clips)**, **measured** (computed from `data/<code>.json` shots and holds), **craft guidance**.

---

## 1. Observed: what the visuals say about rhythm

### 1.1 Cuts
- **70% of clips are one shot** (758 of 1,085). Most of the collection's rhythm comes from moves and holds inside one shot, not from cuts (measured).
- Interior shot lengths, from 718 shots in multi-shot clips (measured): p10 0.23 s, p25 0.37 s, **median 0.87 s**, p75 1.77 s, p90 3.07 s.
- The most common exact shot lengths at 30 fps (measured) are **7 f (0.233 s, 67 shots)**, 13 f (0.433 s, 36), 10 f (0.333 s, 34), 9 f (22), 8 f (20), 15 f (17) and 30 f (1.0 s, 16). Short cuts sit on whole frame counts. They are set in frames, not seconds.
- **Metronomic runs exist, but they are rare.** Of 68 clips with four or more interior shots, only 4 have a coefficient of variation under 0.15 (measured):

| Clip | Cadence | Genre |
|---|---|---|
| `fh10digd` | 27 cuts at exactly 7 f (0.233 s) | kinetic type, social, slideshow |
| `gwq2n1wo` / `tucuicmc` | 12 cuts at ~13 f (0.433 s) | kinetic type, documentary |
| `l4cp72um` | ~0.27 s swaps | kinetic type |
| `vsuyfc19` (CV 0.41) | 7-frame cuts, 4.3/s | product ad |
| `32xfi4fs` | every cut is a whole multiple of 10 f (0.333 / 0.667 / 1.333 s) | documentary, cinematic, kinetic type |

Most multi-cut clips are uneven: fast bursts, then a long settle (`esj7gohe` snap-zooms for 2.6 s, then holds; `cf1fhml4` cuts every 0.3–0.8 s, then settles for 1.6 s). **A strict grid is a style choice. It is not the default.** A looser grid also shows up: cut lengths vary, but each one is a whole multiple of one base unit, as in `32xfi4fs`. That is the visual equivalent of cutting on beats and half-bars.

### 1.2 Holds and onsets (all 1,085 clips, measured)
- Median hold (flow still for ≥0.5 s): **1.06 s** (p25 0.70, p75 1.93).
- Median gap between motion onsets: **1.96 s** (p25 1.34, p75 2.87; 422 intervals).
- **603 clips end on a hold**, median 1.83 s.

The default visual pulse is about **one event every 2 s with a ~1 s read**, and the end is held.

### 1.3 Converting to tempo (arithmetic, not heard)

| Frames at 30 fps | Seconds | Quarter note at | Eighth note at |
|---|---|---|---|
| 7 | 0.233 | 257 BPM | **128.6 BPM** |
| 10 | 0.333 | **180 BPM** | 90 BPM |
| 13 | 0.433 | **138.5 BPM** | 69 BPM |
| 15 | 0.500 | **120 BPM** | 60 BPM |
| 30 | 1.000 | 60 BPM (half note at 120) | |
| ~59 | 1.96 | one 4/4 bar at ~122 BPM | |

These cadences fit common pop and electronic tempos. Analysts' notes say the cuts suggest beat sync in 28 clips (`gwq2n1wo` note: "~138 BPM feel"), but that is inference, not a fact.

### 1.4 Cut rate by genre (measured, records with genre tags)

| Genre | Multi-shot | Cuts per 10 s | Median shot |
|---|---|---|---|
| Slideshow / montage | 48% | 2.96 | 0.73 s |
| Product ad | 57% | 2.93 | 0.73 s |
| Personal intro | 58% | 2.39 | 1.27 s |
| Cinematic narrative | 47% | 2.37 | 0.80 s |
| Documentary | 39% | 2.23 | 0.90 s |
| Social | 39% | 2.00 | 0.80 s |
| Kinetic type | 32% | 1.83 | 0.53 s |
| 3D product viz | 26% | 1.09 | 0.93 s |
| Tech/AI explainer | 35% | 0.98 | 1.92 s |
| SaaS demo | 40% | 0.95 | 2.00 s |
| Educational | 25% | 0.92 | 1.39 s |
| Business/finance | 23% | 0.76 | 1.30 s |
| 2D motion graphics | 22% | 0.69 | 1.57 s |
| UI walkthrough | 24% | 0.65 | 1.80 s |
| Logo / ident | 21% | 0.56 | 1.80 s |
| Data viz | 18% | 0.55 | 1.23 s |
| Maps / geo | 9% | 0.29 | |

### 1.5 The few audible tracks (measured, not listened to)
12 of the 35 audible tracks peak at or above −1.0 dBFS, and the loudest have a mean volume around −13 dB. Template previews are mastered hot. Don't copy that; master per §6.

---

## 2. Pick the driver (craft guidance)

| Driver | Use when | Picture locks to | Genres |
|---|---|---|---|
| **VO-led** | there is an argument to follow | word onsets and pauses (`words.json`) | educational, SaaS, data, documentary, tech/AI |
| **Music-led** | mood, energy, a montage, no script | the beat grid and phrase boundaries | slideshow, product ad, social hooks, kinetic type, intros |
| **SFX-led** (no VO, light or no music) | short loops, UI demos, idents | visual events, with sound placed after picture | logo, UI loops, `01ehrhsg`-style idle loops |
| **Hybrid** | VO with a music bed | words for meaning, beats only for montage inserts | most long explainers and ads |

Rule: **one master clock per section.** Under VO, beats never override a word. In a montage, words don't exist. Switching drivers at a section boundary is fine. Switching mid-phrase is not.

---

## 3. VO-led sync (craft guidance; engine-backed)

Pipeline: `scripts/align_voiceover.py` writes `words.json` (script spelling, start/end frames). `makeTimeline(wf)` gives `t.at("word")` and `t.end("word")`, and throws if a word is missing (fail fast). Picture (`beats.ts`) and sound (`cues.ts`) both read the same frames, so a new take re-times both. `engine/src/projects/battery-cold-v2/beats.ts` is the working example.

Rules:
- **Landings hit the word; moves start before it.** A move whose arrival must land on a word starts `dur` frames early. `beats.ts` uses `dive: t.at("inside") - 8`, `voltage: t.at("voltage") - 4` and `backToPhone: t.at("your", 1) - 6`. Reaction-type payoffs (a lock splitting, a verdict tint) may trail the word by 4–10 f.
- **Cut on the phrase onset or inside the pause, never mid-word.** A cut sits on the first frame of the phrase-initial word, or anywhere in a pause of ≥0.25 s before it.
- **Captions lead the picture by about 1 f.** Text appears with or just before its word.
- **Counters land on the number word.** Ticks run during the count and an impact goes on the landing frame (`U-DATA-COUNT-THEN-LEAP`: count ~1.9–2 s, hold ~0.5 s, jump ~0.25 s, observed in 3 clips).
- **Speech-paced builds.** `U-TXT-HIERARCHY-STACK` (6 clips) steps chunks 0.15–0.7 s apart in speech rhythm. Drive each chunk from `t.at()`, not from a fixed stagger.
- **Pauses are free scene boundaries.** At ~3.4 words/s, a 60 s script gives ~200 words and roughly 20 pauses; Layer A measures both. Spend them on scene changes.

Layer A (`knowledge-base/audio-synchronization.md`) has the measured offsets for one VO house style: 202 wpm, caption −1 f, stage hit 0–0.3 s early, 63% of scene changes inside pauses. Use it as the default VO calibration rather than restating it here.

---

## 4. Music-led sync (craft guidance)

**Grid maths.** Compute every beat from beat 0. Never add rounded durations, because the rounding error accumulates:

```ts
const beatF = (k: number, bpm: number, offsetF = 0, fps = 30) => Math.round(offsetF + (k * 60 * fps) / bpm);
```

- At 30 fps, **90, 100, 120, 150 and 180 BPM land beats on whole frames** (20, 18, 15, 12 and 10 f). Pick these when you choose the music, or let `beatF` absorb the drift for 128 or 138 BPM.
- There is **no beat tracker in the engine** (gap). Set BPM and the first-downbeat frame by hand, or detect them outside the engine and paste them in.

Rules:
- **Cut on the beat. Start moves early so the peak lands on the beat.** A whip's fastest frame and a portal's fill frame go on the beat. The cue system already peak-aligns whooshes (§5).
- **Subdivide only in bursts.** 7–10 f cuts (8th notes at 128 BPM, or quarters at 180) work for 1–3 s runs (`U-STORY-SUBJECT-SWAP-STUTTER`: swaps 0.25–0.3 s for 1.0–1.5 s, then a hold of 1 s or more). After a burst, hold for at least one bar.
- **Scene changes on phrase boundaries** (every 4 or 8 bars). Beat-level cuts inside a scene, bar-level moves for the camera.
- **Not every element on every beat.** Pick one layer to carry the grid: cuts, word flashes (`U-TXT-BEAT-WORD-FLASH`, 0.28–0.5 s per word) or punch steps (`U-TXT-BEAT-PUNCH-ZOOM`, 2–3 steps max). Everything else moves freely.
- **Accents without moves.** `space/BeatPulse` puts a 2 f attack and a 10 f decay on beat frames (scale +6% default, or brighten, or glow), and takes `accents` for downbeats. Use it on a held element so the hold stays alive on the grid.
- **Strobe cadence.** `U-TXT-TYPEFACE-STROBE` runs 4–13 f per state, observed in 4 clips. Tie the frame count to the BPM table in §1.3.
- **Single-frame punctuation once per 3–5 s, at most** (`U-FX-HIT-FRAME-FLIP` pacing). Put it on the strongest beat.

---

## 5. Sound-design cues in the engine

A project exports `getCues()` (`engine/src/lib/cues.ts`). `scripts/export-cues.ts` writes `cues.json`, and `scripts/audio/mix.py` places Earshot takes from `assets/sfx/earshot/manifest.json`: 2–3 takes per kind, round-robin, with ±0.75 dB seeded jitter.

| Kind | Sync point | Level vs VO | Visual event | Pattern examples |
|---|---|---|---|---|
| `whoosh` | **peak**, lead 0.12 s (with `durationFrames`: min(0.4 × dur, 0.3 s)) | −9 dB | fast camera move, fly-in, dive | `U-CAM-WHIP-HOP-TOUR`, `U-TRN-WHIP-SMEAR-HANDOFF`, `U-TRN-OBJECT-RUSHES-LENS` |
| `swish-soft` | peak, lead 0.08 s | −13 | slide, card move, gentle reframe | `U-CAM-REFRAME-MAKE-ROOM`, `U-CAM-EASED-TOUR-THEN-OVERVIEW` |
| `impact` | onset | −7 | stamp, number landing, slam, drop | `U-OBJ-DROP-IMPACT-SETTLE`, `U-CAM-IMPACT-JOLT`, `U-TXT-OVERSCALE-SLAM` |
| `tick` | onset (pan spread 0.12) | −17 | counter steps, list steps, slowing spins | `U-CAM-SPIN-DOWN-TO-PICK`, `U-DATA-UNIT-GRID-FILL`, `U-TXT-STEM-SLOT-SWAP` |
| `ui-tap` | onset | −15 | button press, tap ring | `U-UI-CURSOR-CLICK-STATE-FLIP` (press 0.15 s) |
| `pop` | onset (spread 0.15) | −13 | small element appears | `U-UI-SLOTS-FILL-ON-BEAT`, `U-CAM-BUILD-FOLLOW-THEN-PULLOUT` |
| `riser` | **end**: peak at frame + `durationFrames` | −12 | tension into a reveal | `U-CAM-PULLOUT-KEEPS-PACE`, `U-STORY-WINDUP-PAYOFF` |
| `freeze` / `warm` | onset; warm is a bed | −14 / −15 | state change (cold, thaw) | project-specific |
| `shimmer` | onset | −18 | sheen, sparkle (sparingly) | `U-FX-LIGHT-MASK-REVEAL` |
| `drone` | onset, looped bed (in 0.8 s, out 1.2 s) | −26 | ambient bed under a scene | `U-CAM-TILTED-SCREEN-DRIFT`, `U-CAM-CYLINDER-CAROUSEL` |

(The table is engine fact. Pattern pairings come from each pattern's `audio` field, which is marked as a recommendation because the clips were not listened to.)

Rules (craft guidance):
- **Cue the visual event's frame, not the word.** In VO pieces the event is already word-locked, so the sound follows for free.
- **One signature sound per piece.** `battery-cold-v2/cues.ts` gives one whoosh at `gainDb −1` (the dive) and keeps every other cue at −3 to −9.
- **Ticks ≥4–5 f apart.** That example spaces them 5 f. Closer than that and they smear into a buzz.
- **Whoosh length matches the move.** Pass `durationFrames` = move length, so the peak lands at 40% of it, capped at 0.3 s.
- **Silence is a cue.** `U-STORY-WINDUP-PAYOFF` wants silence in its 0.2–0.4 s pause before the pop.
- **Density.** About one cue per visual event that changes state. Not every entrance needs one; a 20-item list gets ticks, not 20 pops.

---

## 6. Mix and master (engine fact)

`mix.py`:
- **VO** is the level reference: gain-matched to **−16 LUFS** integrated, with gentle RMS compression (ratio 2.5).
- **SFX** are levelled by 100 ms short-term loudness against the VO, using the per-kind table in §5. Raised-cosine fades, equal-power pan.
- **Music** is high-passed at 70 Hz, set **−9 dB under the VO**, and **ducked 9 dB** under speech. Duck spans come from `words.json`, with gaps under 0.5 s bridged; without word timings, a VO-keyed gate is used. The duck starts 0.15 s early, with 0.08 s attack and 0.45 s release.
- **Master** is a two-pass loudnorm to **−14 LUFS integrated, ≤ −1.0 dBTP**. The picture is stream-copied, and audio is AAC 192 kbps, 48 kHz. Stems and an ebur128 report are written for review.

Gap: `--vo` is required and all levels are relative to VO loudness, so **music-only and SFX-only pieces have no supported path yet**. The mixer needs a no-VO mode that references the music bed instead.

---

## 7. Per-genre sound approach (craft guidance, paced by §1.4)

| Genre | Driver | Sound approach |
|---|---|---|
| Educational / tech explainer | VO-led | Music bed or drone under the VO. Ticks and pops on diagram steps, one impact per key number. Few cuts (~1 per 10 s), so moves carry the sync |
| SaaS / UI walkthrough | VO or SFX-led | `ui-tap` on every click, `pop` on results, soft whoosh on dives. Shots run ~2 s, so cues land on UI events rather than cuts |
| Data viz | VO-led | Ticks while counting, silence or a hold before the verdict, impact or riser on the landing. The least cut genre (0.55 per 10 s): sound marks values, not edits |
| Documentary | VO-led | Room tone or drone, sparse foley (paper, pins), no hits on drifts. Cuts in pauses |
| Cinematic narrative | Music-led | Long tones, swells into reveals, impacts only on story beats. Cuts ~2.4 per 10 s, on phrases rather than every beat |
| Social / kinetic type | Music-led | Beat grid, with bursts of 7–13 f cuts or word flashes, then a held bar. Whoosh on whips, impact on slams |
| Slideshow / product ad | Music-led | The fastest cutting (~3 per 10 s, median 0.73 s). Cut on the beat, change scene every 4–8 bars, riser into the end card |
| Logo / ident | SFX-led | One build (riser or drone), one resolve (impact or shimmer) on the mark's lock frame. Mostly static camera, so the sound is the event |
| 3D product viz | Music or SFX | Airy pad, soft whoosh on orbit starts, a material-matched tick or click on landings |

---

## 8. How this differs from Layer A

| | Layer A (`audio-synchronization.md`) | Layer B (this guide) |
|---|---|---|
| Evidence | 44 VO reels; words transcribed and offsets measured | 1,085 silent template previews; only picture rhythm measured |
| Scope | one dense vertical VO-explainer style (202 wpm) | every genre; VO-led, music-led and SFX-led |
| Music | 5 music-only reels (100–124 BPM) | tempo inferred from cut frame counts (§1.3) |
| SFX | transient candidates, unverified | engine cue kinds and mixer levels; pairings are recommendations |
| Use it for | calibrating VO offsets | choosing a driver, a grid and cue placement per genre |

---

## 9. Do / don't

Do:
- Derive picture and sound frames from one source (`beats.ts` → `cues.ts`).
- Hold 1–2 s at the end (603 clips do, median 1.83 s). Let the last sound ring into it.
- Accumulate beat frames from beat 0. Choose frame-friendly BPMs when the music is still open.

Don't:
- Run a 7-frame grid for a whole piece. Only 4 of 68 multi-cut clips stay metronomic, and those are short.
- Put hits on slow drifts or rostrum moves.
- Master to a template preview's level. Hot peaks fail −1 dBTP.
- Call any sound choice "from the references". None were heard.
