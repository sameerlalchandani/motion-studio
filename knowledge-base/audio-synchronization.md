# Audio synchronization

How picture locks to sound in the 44 reference reels: voiceover pace, caption timing, stage hits, pauses, cuts, music-only reels, and the reel's narrative skeleton. F6 skits (004, 005, 013) are excluded except where an overlay timing is reusable; this is noted inline.

Sources: the 44 digests, shot logs, `stats.json`, and three scripts run over the raw data for this guide (pause/boundary alignment, caption-event offsets, structure timings). Script results are tagged **(measured, script)**. Whisper word times carry about ±0.1 s of error (ANALYSIS_GUIDE), so any offset under 0.1 s is within noise.

Frame maths at 30 fps: 1 f = 33 ms, 0.1 s = 3 f, 0.3 s = 9 f. 60 fps sources (003, 004, 005, 006, 007, 009, 010) are converted to seconds below.

---

## 1. Defaults at a glance

| Token | Default | Range in refs | Basis | Reels |
|---|---|---|---|---|
| VO pace | 202 wpm (≈3.4 words/s, ≈9 f per word) | 184–226 wpm | measured | all VO reels; min 044 (184), max 031 (225.6) |
| Pauses ≥250 ms | 20 per min | 12.0 (037) – 31.3 (001) | measured, script | 36 VO reels |
| Pause length | 0.36 s median | per-reel medians 0.31–0.44 s; longest 0.4–1.06 s | measured, script | 36 VO reels |
| Caption word onset vs spoken word | word frame −1 f (show 1 frame early) | −0.27 s (lead) to +0.30 s (lag) | measured | see §3 |
| Keyword box | starts 1–3 f after its word, builds 3–5 f | 2–6 f after | measured | 001, 009, 012, 015, 033, 035, 037 |
| Stage hit vs keyword | lead 0–0.3 s (0–9 f) | −0.5 s (lead) to +0.7 s (lag) | measured | §4 |
| Scene change | inside the pause before the next phrase | 63% of 669 boundaries | measured, script | 36 VO reels |
| Chapter flip | ends 3–13 f before the chapter word | 0.1–0.45 s lead | measured | 019, 024, 025, 026, 042, 043, 044 |
| Music-only tempo | 100–124 BPM | 011 = 124 (measured); 020/022/023/027 ≈ 100–102 (est.) | mixed | F5 |
| SFX | **unverified** | 77% of 2,886 transients sit within 0.1 s of a word start | measured, script | §8 |

**Implementation**
- `const f = (t: number) => Math.round(t * 30);` Work in frames everywhere; store word times as frames once.
- Default offsets: `CAPTION_LEAD_F = 1`, `BOX_DELAY_F = 2`, `BOX_BUILD_F = 4`, `STAGE_LEAD_F = 3`, `FLIP_LEAD_F = 6`, `FLIP_DUR_F = 4`.

---

## 2. Voiceover pace

| Format | Reels | wpm median | wpm range | Notes |
|---|---|---|---|---|
| F1 dark-stage explainer | 13 | 206.6 | 188.5 (021) – 225.6 (031) | 031 is a fast product-news read |
| F2 chapter-flip system | 7 | 210.2 | 184.0 (044) – 214.2 (042) | 043/044 slow down for long chapters |
| F3 photoreal journey | 6 | 199.5 | 192.7 (032) – 206.2 (006) | 032 includes a counted-down wait |
| F4 UI promo | 10 | 203.0 | 197.2 (007) – 214.7 (030) | 007–010 share one script |
| F5 music-only | 5 | n/a | — | transcripts are lyrics or hallucinations (011, 020, 022, 023, 027) |

All measured (`stats.json`). The read is dense: no reel below 184 wpm, and pauses are short (median 0.34–0.38 s per format, p90 0.50–0.56 s, measured, script). Longest pauses in a reel are 0.44–1.06 s; the ~1 s ones are deliberate silent beats (007, 008, 009, 010).

Script style seen in transcripts: numbers are spoken as digits but **spelled out in captions** in 007, 008, 009, 010, 033, 039; names are hand-corrected in captions where Whisper failed (002 "Kocienda", 032 "Kohnstamm", 019 "babeld"). Captions are not raw ASR output.

**Implementation**
- Budget a script at 3.4 words/s: a 60 s reel ≈ 200 words, a 120 s reel ≈ 400.
- Expect ~20 pauses/min; each one is a candidate scene boundary (§5).
- Run forced alignment or Whisper, then **hand-correct** spellings before captions are generated. Keep spoken digits as words in the caption track if matching the refs (007–010, 033, 039).

---

## 3. Caption timing vs the spoken word

### 3.1 Per-reel offsets (from the digests)

Negative = caption before speech.

| Reel | Offset | Basis | Notes |
|---|---|---|---|
| 001 | within 1–2 f | measured | house reference |
| 002 | ±0.15 s | measured | prior word pre-dims 1 f before the next |
| 003 | −0.13 to +0.08 s | measured | 60 fps; prior word dims 1 f early |
| 006 | 0 to +0.07 s | measured | 0–4 native frames after the word |
| 007 | ±0.1 s; +0.2–0.3 s while typing | measured / est. | lag only during the typed opening |
| 009 | −0.03 to +0.05 s | measured | box trails word by 0.07–0.2 s |
| 010 | +0.28 s while typing, then ±0.1 s | measured | |
| 012 | 0 to +0.3 s | measured | "company." +0.3 s |
| 014 | 0 to +0.1 s | measured | |
| 015 | 0 to −0.14 s; −0.44 s once | measured | "Inside," shown early to fill a pause |
| 019 | +0.1 to +0.2 s | measured | |
| 025 | ±0.15 s (±3 f) | measured | |
| 028 | 0 to +0.1 s (0–3 f) | measured | |
| 032 | +0.03 to +0.07 s (1–2 f) | measured | |
| 034 | 0 to +0.1 s; first word +4 f | measured | "Follow" −1 f |
| 035 | within 1–2 f | measured | |
| 036 | 0–2 f early, sometimes ≤5 f late | measured | |
| 037 | ±1 f | measured | only lag is after a phrase clear |
| 038 | +0.1 to +0.13 s (≈4 f) | measured | see conflict below |
| 039 | 0 to −0.27 s; "Follow" +0.45 s | measured | Follow delayed by a whip |
| 040 | −0.1 to −0.2 s; drifts to +0.8 s near 76 s | measured / est. | Whisper drift likely |
| 041 | 0 to +0.2 s | measured | |
| 044 | +0.07 to +0.1 s | measured | |

### 3.2 Aggregate (measured, script)

Caption-zone change events (`events.json`) against the nearest Whisper word start, 1,206 events in 36 VO reels: **median −0.033 s, p10 −0.18 s, p25 −0.11 s, p75 +0.03 s, p90 +0.10 s.** These events include phrase-clear frames, which fire just before the next phrase, so this metric skews early. Reels 038–044 show medians of −0.14 to −0.27 s on this metric, which is the clear frame, not the word.

**Conflict:** 038's digest measured captions lagging by ~4 f, while the event metric reads −0.14 s. The digest's frame-level check is the better evidence for word onsets; the event metric is dominated by clears. Treat the per-word value as authoritative.

### 3.3 Micro-timing that repeats (house caption)

| Event | Timing | Basis | Reels |
|---|---|---|---|
| Word blur-in | 1 f (2 f in 006, 040) | measured | 001, 002, 003, 009, 012, 014, 015, 019, 021, 028, 033, 034, 035, 037, 038 |
| Previous word dims | 1 f before the next word lands | measured | 002, 003, 014, 021, 028 |
| All-grey line between words | 1 f | measured | 043 only |
| Keyword box start | 1–3 f after the word (009: 2–6 f; 035: 3–6 f) | measured | 001, 009, 012, 035, 037 |
| Keyword box build | 3–5 f (handles → stroke → fill) | measured | 001 (4), 015 (3), 033 (5), 037 (3–5) |
| Phrase clear | 1 grey f + 1–2 blank f, or 2 blank f with no grey | measured | 001, 016, 028, 029, 033, 038 |
| Caption blank in long pause | caption empty for 0.9–1.0 s pauses | measured | 007, 010 (010 holds "this." in one) |
| End-card keyword | on its spoken word, or up to 0.16 s late | measured | 008, 009, 010, 017, 018 |

### 3.4 Exceptions

- **Phrase-pop captions (F6 overlay, reusable):** a whole phrase appears on its first word, ±0.1 s, so later words in the chunk show up to 0.6 s early (013). Phrases clear 2–6 f before a camera cut and re-land 2–4 f after it (004).
- **Typed openings:** where the VO is being typed live, caption lag grows to +0.2–0.3 s (007, 010). The typing itself mirrors the VO at ~0.7–1 char/f (017, 018).
- **Narrator-absent opening:** caption sits low at 0.74 H for the first 5 s while a silent hook headline owns the top (006, 032). Same timing rules.

**Implementation**
```ts
// words: {text, startF, endF, keyword?: boolean}[]
const showF = (w) => Math.max(0, w.startF - 1);        // 1 f early
const dimPrevF = (w) => showF(w) - 1;                    // previous word greys 1 f before
const boxStartF = (w) => w.startF + 2;                   // 2 f after the word
const BOX_BUILD = [/*handles*/0, /*stroke*/1, /*stroke*/2, /*fill*/3]; // 4 f
// phrase clear: last frame of phrase greys, then 2 blank frames before next phrase's showF
```
- Blur-in: `filter: blur(${interpolate(frame - showF, [0, 1], [8, 0], clamp)}px)` (8 px start is est.).
- If a pause ≥0.9 s follows a sentence and the stage is carrying the beat, blank the caption for the pause (007, 010).
- Tolerance check after build: flag any word whose caption onset is >+3 f or <−4 f from its aligned start (outside the refs' common band).

---

## 4. Visual beat lead: stage hits on keywords and numbers

### 4.1 Rule and measured ranges

The house rule (ANALYSIS_GUIDE): visuals lead speech by 0–0.3 s. The reels mostly hold it, with real exceptions.

| Behaviour | Offset | Reels (measured unless marked) |
|---|---|---|
| Lead, slight | 0.1–0.3 s before the word | 001 (promote 5 f before "i7"), 024 (0–0.4 s), 026 (0–0.3 s), 029 (0.1–0.3 s), 040 (0.1–0.2 s) |
| Lead, larger | 0.25–0.5 s | 016 (0.1–0.5 s; drawer opens on "moves", 0.5 s before "drawer"), 043 (208 counter 0.38 s before "208") |
| On the word (±2 f) | 0 | 002 (E grows on "bigger": 31.20 vs 31.18), 006, 014, 028 (0–3 f), 030, 034, 035, 037 (0–2 f), 042 |
| Lag | +0.15–0.7 s | 038 (payoffs +0.15 to +0.7 s, captions +4 f), 012 (shatter +0.27 s), 019 (quorum +0.4 s, lock +0.25 s), 044 (IP merge +0.2 s), 033 (bubbles ~+0.4 s), 035 (name label +0.6 s), 018 (Post ~+0.2 s) |

So: default lead 0–0.3 s, F1/F2 diagrams sometimes lead up to 0.5 s, and 038/019/044 show that lagging payoffs were shipped too. The lag cases are reactions (a quorum resolves after "agree", a lock splits after "lock"), not entrances.

### 4.2 What gets locked to a word

- **Verbs staged literally:** shatter on "broke" (012), crack on "steal" (025), crack on "excuses" (017, 018: 1 f before), strike line on "template" (028), cut line on "cut" (029), drop on "drops" (029: 37.3 vs 37.38), flap on "open" (015), lid opens on "opens" (006).
- **Nouns trigger their own visual:** label on "plastic" (041), magnet glow / field lines on "magnet" (037), wall on "wall" (034), arcs on "charge" (003), letter glow on "has" (014), UI toggles on "light / shadows / details" (030).
- **Numbers:** counters **start** on the spoken number and **land** on the unit word or before the next phrase. TNT counter starts on "15" (035, f960); stopwatch starts on "25" (004, overlay); TRIES hits 500 on "tries" (006); 9,000,000 lands on "million" (015); views land 0.06 s before "million" (039); counter lands on "million" (028); 50,000 lands on ",000" (043); usage counter finishes just before "allows" (008). Whiteout cut on "700" (035: word 1.54, cut 1.60).
- **Caption says rounded, stage shows exact:** "900,000" spoken vs 921,305 on screen (028); 13,883 vs "14,000" (015).
- **UI karaoke:** a real settings line lights word by word on the caption's frames (040, f2313–2355); tape words appear at the playhead as spoken (036).
- **Participatory timing:** a 30 s on-screen countdown ticks at 1 Hz and the VO counts "three, two, one" within ±0.2 s of the ticks (032).

**Implementation**
```ts
const hitF = (word) => word.startF - 3;                 // entrance: 0.1 s lead (default)
const counter = (frame, numWord, unitWord, from, to) => {
  const s = numWord.startF;                              // start on the spoken number
  const e = Math.max(s + 14, unitWord ? unitWord.startF : s + 30); // land on unit word
  return interpolate(frame, [s, e], [from, to], {easing: Easing.out(Easing.exp), extrapolateLeft:'clamp', extrapolateRight:'clamp'});
};
```
- Entrances: start 3 f before the keyword (range 0–9 f). Reactions (resolve, split, settle): start on the word or up to 9 f after.
- Never let a hit land more than ~0.3 s after its word unless it is a reaction; the refs' worst entrance lags (038) read as late.

---

## 5. Pauses become scene changes

### 5.1 Measured alignment (script)

669 analyst-confirmed shot boundaries in 36 VO reels:
- **63% fall inside a pause ≥0.25 s** (window: pause start −0.15 s to pause end +0.35 s). Per format: F1 65%, F2 67%, F3 61%, F4 54% (F4 cuts on phrase onsets mid-sentence, §6).
- Boundary to the nearest following word onset: **median +0.02 s, p25 −0.18 s, p75 +0.12 s, p10 −0.29 s, p90 +0.24 s.** Scene changes sit on phrase onsets, not mid-word.

### 5.2 Digest observations

| Pattern | Values | Reels |
|---|---|---|
| Sentence-end pause precedes the scene change | 0.3–0.6 s pause, change 0.15–0.4 s after the pause starts | 001 ("laptops." 15.28 → cut 15.5), 002, 006, 014, 021, 030 (step change 0.15–0.3 s after the pause), 033, 034, 036, 037, 039, 040, 041 |
| Chapter word follows a 0.3–0.7 s pause; flip lands inside it | flip completes 0.1–0.45 s before the chapter word | 019 ("rules." 30.46 → flip 30.9), 024 (0.1–0.25 s), 025 (0.17 s before "So"), 026, 042 (0.1–0.27 s), 043 (0.2–0.45 s), 044 (0.13–0.4 s) |
| Pause carries a build, not a cut | 0.44–0.78 s pauses each hold a build (folder rise, flap, push-through) | 015, 017, 018 (0.44–0.58 s) |
| Silent punchline | a 0.4–0.42 s pause after "video." holds the silent "Nah, I'm good." bubble | 007, 008, 009, 010 |
| Output plays alone | 0.88–1.0 s pauses with the caption blank | 007, 009, 010 |
| Long silent build (F6 overlay) | 2.12 s pause holds a wordless VS layout; speech resumes when it completes | 004 |
| Stat hold | 0.4–0.66 s pause after each view figure holds the stat | 028 |
| Cube turn starts before the sentence | turn begins 0.1–0.2 s before the next sentence's first word | 030 |

**Implementation**
```ts
// pauses: {startF, endF}[] (≥0.25 s), from word gaps
for (const p of pauses) {
  const next = firstWordAfter(p.endF);
  const changeF = next.startF - 5;          // scene change lands ~0.15 s before the new phrase
  // chapter flip: 4 f ramp ending 1–2 f before the chapter word
  const flipStart = next.startF - 6, flipEnd = next.startF - 2;
}
```
- Pause ≥0.25 s: candidate cut/transition point. Pause 0.4–0.8 s: schedule a build (rise, flap, promote). Pause ≥0.9 s: blank the caption and let the visual play. Write long pauses into the VO deliberately when a beat needs one (004, 007–010).

---

## 6. Cut-on-phrase (showreel montage)

F4 showreels 007–010 hard-cut about once a second under a persistent overlay. Measured on 010: cut vs phrase-initial word **6.25/6.26 "or", 7.683/7.70 "Claude", 9.80/9.80 "You", 16.55/16.60 "With", 17.267/17.28 "make", 17.95/17.96 "your"**. 009: cuts 0–0.1 s early on phrase starts. 008: "You" cut on the exact frame. The new caption word starts **1–2 f (60 fps) / 1 f (30 fps) before** the picture cut, so text leads image (008 f209 word, f210 cut; 010).

Grid subdivisions (DIA-VIDEO-WALL-SUBDIVIDE) step on "make", "many", "your" (007), 0.33–0.37 s apart (009, measured). One cut hides behind a light flare inside the outgoing clip (008, 11.8).

**Implementation**
- `<Sequence from={phraseFirstWord.startF}>` for each clip; caption word `showF = startF - 1`.
- Clip lengths fall out of the script: 0.6–1.4 s typical, one 3.3–3.5 s hold while a chat joke plays (007, 010).
- Overlay layer (caption, chat stack, chip) lives in a parent `<AbsoluteFill>` outside the clip Sequences so it never cuts.

---

## 7. Music-only reels (F5)

| Reel | Tempo | Grid | Sync behaviour | Basis |
|---|---|---|---|---|
| 011 | **124 BPM**, beat 0.484 s | beat grid | pull-backs, status wave, cuts, CTA lines start on or ≤0.1 s after a transient; montage clips exactly 2 beats; green wave lands 0.13 s after the 19.94 drop | measured |
| 022 | ~102 BPM | bar of 2.354 s, 3-3-2 pulse, eighth 0.294 s | bloom, break, dissolves, lid off, flashes, CTA cut all within ±0.1 s of transients | transients measured, BPM est. |
| 023 | ~102 BPM | strong hit every ~2.35 s, weak every ~0.59 s | big moves loosely on beats; visuals lead 0–0.2 s | est. |
| 020 | ~100 BPM (transients every ~0.60 s) | **fixed 130-frame slots**, not beat-locked (4.333 s ≈ 7.2 beats) | template timing; cut 0.42 s after a transient | measured slots, est. tempo |
| 027 | same track as 020 | slots 142/131/132 f | cuts at 9.1 and 13.5 sit on transients; 4.733 is 0.23 s early. Likely the grid happens to land on beats | measured |

Other F5 rules:
- No caption band. Text comes from diegetic UI (terminal 011, app 020/027) or code whose `cue("word")` strings spell the inner script (022, 023).
- Editor file switches double as a second edit rhythm (023: f190, f381, f486 against scene changes).
- CTA lines blur in on successive beats: 32.63, 33.03, 33.50 s (011), or a fixed ~3 f stagger per line (020, 027).
- Montage clip = 2 beats (011). Slot templates keep identical micro-timing across posts (020 vs 027: 5 f empty hold, "/" on f6, chip on f7).

**Implementation**
```ts
const beatF = (k: number, bpm = 124, offsetS = 0) => Math.round((offsetS + k * 60 / bpm) * 30);
// 124 BPM → 14.52 f per beat; 102 BPM → 17.65 f; 100 BPM → 18 f
const snap = (f: number, bpm: number, offsetS: number) => beatF(Math.round((f / 30 - offsetS) * bpm / 60), bpm, offsetS);
```
- Detect onsets with a beat tracker, or set BPM + first-downbeat offset by hand; snap scene starts, cuts and CTA lines to `snap()`; allow events to trail a beat by 0–3 f (011's ≤0.1 s).
- Slot templates: `SLOT_F = 130` (020); keep each slot's internal timeline identical so topics can be swapped without retiming (027).

---

## 8. SFX: unverified

Nobody listened to the audio. The analysts only had spectral-flux transients and word timestamps.

- **2,235 of 2,886 detected transients (77%) sit within 0.1 s of a word start** (measured, script, 36 VO reels). They are most likely speech.
- Candidates ≥0.1 s from any word, flagged by analysts (all unverified): 002 31.30 (zone grow), 003 13.40 / 58.83 / 68.80, 006 18.21 (clone stream) / 108.78–109.57 (round steps), 012 54.54 (bars start, strength 1.85), 015 1.55 (counter roll, strongest), 024 66.94 (strength 1.63), 028 29.44 (counter landing, strength 2.06), 032 39.29 (timer alert, strength 2.0), 033 19.66 / 42.04, 037 39.49 (strength 1.94), 043 106.66 (in a 0.82 s pause). Many coincide with counters landing, impacts and state changes, which is consistent with ticks and hits, but nothing is confirmed.
- **Whether VO reels carry a music bed is also unknown.** No digest reports one.
- F5 reels: key clicks or buzzes are "not separable from the music" (020, 023).

**Implementation**
- Don't specify SFX as reference-derived. **[studio recommendation]** If SFX are added, put them on the visual event frame (stamp land frame, counter final frame, contact-bloom attack frame, cut frame), keep them under the VO, and treat the candidates above as places to audition, not facts.

---

## 9. Reel structure and timings

### 9.1 Narrative skeleton (VO reels)

Measured from word timings (script) and shot logs, 36 VO reels:

| Segment | What is said | When | Basis | Reels |
|---|---|---|---|---|
| **Hook** | One claim or paradox sentence, often "Your X does Y, even though Z" or a question | ends at 1.3–7.9 s, median 4.2 s | measured | all; 002, 003, 014, 037, 038, 040, 041 (paradox), 012, 021, 025, 029, 033, 043 (question) |
| **Myth / turn** | "So what is actually…? It isn't really X, it's Y." | negation word at 3.4–10.4 s, median 7.9 s (15 reels) | measured | 002, 003, 006, 014, 028, 033, 034, 035, 036, 037, 038, 039, 040, 041, 042 |
| **Mechanism** | Step-by-step causal chain, one visual event per spoken mechanism | bulk of the reel | — | all |
| **Payoff / recap** | "So your X never really… it's Y." Restates the turn, usually on the opening set | starts 3.7–11.8 s before the CTA, median ~6 s | measured | 002, 003, 014, 029, 032, 033, 034, 035, 036, 037, 038, 040, 041 |
| **CTA** | "Follow me, and send this to the friend who…" / "Comment WORD…" | last 1.2–7.5 s, median 3.5 s | measured | all |

Myth-bust variant: the myth is staged as spectacle first, then undone on the negation word: "Stop keeping your laptop on the charger" → "Nope" at 3.63 s, undone in 4 f (042). 006 opens "Everyone says…" and refutes at 3.77 s.

Cold-open variants: open on the payoff under a silent headline (032), on a live race whose result the reel explains (001, 012), on a one-second preview of the whole process that is reversed at the end (043), on the previous reel's payoff (015, 039).

### 9.2 CTA lengths (measured)

| CTA type | Length | Reels |
|---|---|---|
| "Follow for the next one / for more." | 1.2–1.7 s | 001, 006, 012, 016 |
| "Follow me / for more, and send/share this to [someone who…]" | 3.3–5.2 s | 002, 003, 014, 019, 021, 026, 033, 034, 035, 037, 038, 040, 041, 044 |
| "Send this to…" only | 3.1–4.0 s | 032, 036, 042, 043 |
| "Follow me and comment FOLDER" | 3.5 s | 039 |
| "Comment FOLDER and I'll send you the link." (F4) | 1.9–2.7 s | 007, 008, 009, 010, 017, 018, 028 |
| Comment keyword + promise of a deliverable | 3.6–7.5 s | 024 (5.0), 025 (3.6), 031 (7.5) |
| "Save this…" | 3.7 s | 029 |

### 9.3 Per-format structure

| Format | Length | Shape | Timings (measured unless marked) |
|---|---|---|---|
| F1 | 34–120 s | Hook → turn → mechanism (one metaphor set held 18–28 s) → recap on opening set → Follow/share | shots median 3.9 s; 016 never leaves the desk set for 28 s |
| F2 | 117–151 s | "Let's design X" + 2–3 scale stats (0–8 s) → "Let's follow one push/payment/deploy" (8–13 s) → 4–7 chapters → recap table → coda → CTA | chapters 6–26 s (024, 026); flips per chapter; 042 flips 11 times, at every scene |
| F3 | 55–146 s | Hook in one continuous camera move → turn → camera journey → bookend on the opening frame | 040 previews the whole mechanism in a 0–5.93 s one-take; 032 has zero cuts |
| F4 showreel (007–010) | 21–22 s | typed prompt 0–4.4 s → first output hold → ~1 s cuts → joke 13–17 s → wall subdivide → CTA ≈2 s | identical script across four posts |
| F4 other (015, 017, 018, 028, 030, 039) | 21–62 s | proof or wish → container object → rule/step beats → CTA; loop to frame 0 | 030: one step per sentence, cube turn each time |
| F5 | 17–35 s | 3 × fixed slots or beat-locked phases → Comment FOLDER card | 020/027 slots 130–142 f; 011 phases 8.3 s + 10 s, then 2-beat clips |

Loop bookends (TRN-LOOP-BOOKEND) appear in 14 reels: the last frame returns to the opening set or crossfades to frame 0 (015, 017, 018, 025, 028, 029, 030, 032, 033, 036, 043 among them).

**Implementation**
- Template the timeline as `[hook ≤ 4–6 s][turn by ~8 s][mechanism][recap ~6 s][CTA 1.5–5 s]` and place the turn's negation word by 10 s at the latest.
- F2: reserve 8–13 s for the stats + payload intro before chapter 1; size chapters 6–26 s.
- End on the opening composition (same set, same framing) so the reel loops.

---

## 10. Practical sync recipe: word timestamps → frames

1. **Script and VO.** Write at ~200 wpm. Put a full stop (a ≥0.3 s pause) before every intended scene change. Write 0.4–1.0 s pauses where a silent build or punchline needs room.
2. **Align.** Run Whisper with word timestamps (or a forced aligner). Hand-fix names and spellings. Convert every word to `startF = round(start * fps)`, `endF`.
3. **Segment phrases.** Break at punctuation and pauses ≥0.25 s; max 2 lines per phrase.
4. **Caption track.** Per word: `showF = startF − 1`, blur-in 1 f; dim previous word at `showF − 1`; keyword box `startF + 2`, build 4 f; phrase clear = last frame grey + 2 blank frames before the next phrase's `showF`. Blank the band for pauses ≥0.9 s.
5. **Beat sheet.** Tag each word that drives a visual (verb, noun, number, chapter word). For each tag:
   - entrance hit `= startF − 3` (range −9..0);
   - reaction/resolve `= startF .. startF + 9`;
   - counter start `= numberWord.startF`, land on the unit word or before the next phrase (14–46 f, expo-out);
   - chapter flip: 4 f ramp ending at `chapterWord.startF − 2`.
6. **Scene boundaries.** For each pause ≥0.25 s, place the transition so it lands ~5 f before the next phrase. Cuts inside a phrase only for showreels (cut on the phrase's first word, caption 1 f ahead).
7. **Music (F5).** Beat map → snap all starts to beats (trail ≤3 f). Clip length = n beats (2 in 011) or a fixed slot (130 f in 020).
8. **Check.** Export a table of (event, word, offset_f). Flag captions outside −4..+3 f, entrances later than +3 f, and chapter flips that land after their word.

**Implementation**
```ts
type Word = {text: string; startF: number; endF: number; tag?: 'hit'|'react'|'number'|'unit'|'chapter'|'keyword'};
export const syncTokens = {
  captionLeadF: 1, prevDimLeadF: 1, boxDelayF: 2, boxBuildF: 4, clearBlankF: 2,
  stageLeadF: 3, reactLagMaxF: 9, flipDurF: 4, flipEndBeforeWordF: 2,
  sceneLeadF: 5, blankCaptionPauseS: 0.9,
};
```

---

## 11. The free bottom zone and sound-led layouts

The narrator occupied 0.72–1.0 H. In reels where he is absent, the refs used that band for: the low caption at 0.74 H under a silent hook headline (006, 032), the CTA caption relocated to 0.83–0.86 H under an end-card headline (007, 008, 009, 010), and proof carousels at 0.44–0.78 H with the bottom quarter left empty (022, 023). In F5 split reels the code editor takes 0.575–1.0 H (022) or 0.594–1.0 H (023).

**Implementation**
- Low caption slot: `top: 1415px` (0.737 H centre) while a hook headline holds the top; jump back to 0.188 H (`y = 361px`) on the frame the headline clears (032: f152–154).
- **[studio recommendation]** Instagram overlays the bottom of the frame with the caption, handle and action buttons. Keep timed text above ~0.80 H (y ≤ 1536) and out of the right 120 px below 0.55 H; the refs' 0.83–0.86 H CTA caption sits inside that zone and should be treated as at risk.
