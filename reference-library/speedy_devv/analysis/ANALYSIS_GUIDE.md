# Reference reel analysis guide

How every one of the 44 speedy_devv reels gets analysed. One analyst follows this for each video. The goal is a reusable motion-design system, so we care about what can be **rebuilt in code** (Remotion/React): layout, timing, easing, components and transitions.

## Hard rule: ignore the narrator

Every reel has an animated cartoon man in a red t-shirt in the bottom ~28% of the frame (the "narrator zone"). He is **excluded from the design system**. Don't describe his poses or acting, and don't propose any character, avatar or presenter. Mention him only when it explains the composition. For example, "stage content sits above the narrator zone", or "a prop he holds is the visual metaphor". If you report a prop, describe the prop as a standalone visual, not as a character element.

## Inputs (all paths relative to `reference-library/speedy_devv/`)

| What | Where | Nature |
|---|---|---|
| Video | `videos/video_NNN.mp4` | 1080x1920 |
| Contact sheets | `extracted_frames/video_NNN/sheet_XX.jpg` | 1 frame per second, 20 per sheet, timestamped |
| Per-frame metrics | `analysis/data/video_NNN_motion.csv` | MEASURED: HSV diff per zone, stage optical flow (px/s at 1080 width), luma |
| Events | `analysis/data/video_NNN_events.json` | DERIVED: stage hard changes (cuts/instant swaps), caption change times, stage motion bursts with duration, peak position and an easing hint |
| Transcript | `analysis/data/video_NNN_transcript.json` | ESTIMATED: faster-whisper word timestamps (±~0.1 s) |
| Audio | `analysis/data/video_NNN_audio.json` | ESTIMATED: pauses ≥250 ms, audio transients (possible SFX) |
| Close-up tool | `python -P ../../scripts/frame_strip.py videos/video_NNN.mp4 <start> <end> <fps> <out.jpg> --crop caption\|stage\|full` | Grid of every frame in a window, labelled with time and frame number |

Zones (fraction of height): caption 0–0.26, stage 0.26–0.72, narrator 0.72–1.0.

## Method (adaptive sampling)

1. Read the transcript and `events.json` summary. Know the story and the cut rhythm before looking.
2. Look at **every** contact sheet for the video (1 fps overview).
3. Use `frame_strip.py` close-ups (30 fps, every frame) on **at least 4 windows and at least one per 20 s of video**. Cover the opening 1–1.5 s, the transitions you report, the signature stage animations, and one caption beat. Spend the close-ups on what's **new relative to the house style and patterns_seen.txt**, not on re-measuring known patterns. Grids cap at 40 frames, so split longer windows. Write strips to the scratch folder you're given, not into the reference library.
   For sizes and colours, use `python -P ../../scripts/measure_frame.py videos/video_NNN.mp4 <frame> <y0> <y1> [x0 x1]`, which gives the bbox, line heights and hex colours.
4. Cross-check timings against `motion_bursts` and `caption_changes`. Where you state a duration or easing, say whether it's **measured** (counted from frames or metrics) or **estimated** (judged by eye).
5. Never claim you inspected every frame. State what you sampled (for example, "44 sheets at 1 fps + 6 close-ups at 30 fps, 180 frames").

## Already-known house style (measured on video_001; confirm or contradict, don't just repeat)

Read `analysis/video_001_analysis.md` as the worked example of the expected depth and tone.

- Pure black background (#000). Mean luma is ~20–40/255.
- **Caption**: centred at **y ≈ 358 px (18.6% H)**, max 2 lines, Figtree-like sans at ~64–68 px. The **active word is Bold #FFF**, and earlier words drop to **Regular ~#6C6C6C** (weight and colour both change). Each new word **blurs in over 1 frame**, within 1–2 frames of the spoken word. Re-centring is instant. A phrase clears with 1 grey frame, then 1–2 blank frames.
- **Keyword selection box**: fill #081528, stroke #4375CD ~2 px, **2 handles** (top-left and bottom-right). It builds over 4 frames (handles, stroke, fill). The boxed word never dims.
- **Stage objects** enter with directional motion blur. They are already at speed on frame 1, then strong ease-out with no overshoot (~0.2–0.35 s). Counters and bars use **expo-out**. Labels are uppercase, tracked ~0.12em, ~28–30 px grey, and blur in over 2 frames. Data scenes carry a small grey source footnote.
- **Narrator is not always present**: video_001 has none for 0–15.5 s. When he's absent, stage content uses ~31–69% H.
- Real UIs are redrawn (Google, Windows Settings, spec pages). Visual metaphors explain tech (cores as cooks). Colour carries meaning and is reused as a legend. Continuity is preferred over cuts: elements are promoted, extracted, zoomed into or docked.

## Known measurement pitfalls

- `stage_hard_changes` are **candidates, not cuts**. Most are zooms, dissolves, fades or promotes. Confirm each one you report with a close-up, and classify it: a true cut is 1 frame with no intermediate blend.
- Optical-flow peaks explode during dissolves and blur (for example 85,000 px/s). Don't treat them as real speeds. Use the frames.
- **SFX can't be verified without listening.** Almost every audio transient coincides with a word start. Write `sfx_guess` as "unverifiable" unless a strong transient sits ≥0.1 s away from any word start, and then mark it "candidate".
- Some reels have **no voiceover**. Whisper then hallucinates ("Thanks for watching guys!" on 022/023), or transcribes **song lyrics** (020, 027). Treat those as music-driven reels and analyse visual sync to the beat or the on-screen text instead of narration.
- Visual changes usually lead speech by 0–0.3 s. Shot `start` = the visual change; `narration` = the sentence(s) spoken in the shot.

## Outputs per video

### 1. `analysis/shotlog/video_NNN_shots.json`

```json
{
  "video": "video_NNN",
  "topic": "one line",
  "sampling": "what you inspected",
  "shots": [
    {
      "id": 1, "start": 0.0, "end": 7.77,
      "narration": "exact words from the transcript for this span",
      "visual_concept": "what the stage shows and the metaphor",
      "layout": "where things sit (caption band / stage / safe zones)",
      "elements": ["laptop-3d-render", "live-counter", "chip-badge", "spec-label"],
      "caption_style": "standard | keyword-box | other: ...",
      "animations": [
        {"what": "laptop enters", "type": "fly-in + motion blur", "from": "bottom-left", "start": 0.0, "end": 0.23,
         "easing": "ease-out (expo-like)", "basis": "measured: frames 0-7", "notes": "..."}
      ],
      "transition_out": {"type": "hard cut | push | zoom-through | morph | match-cut | ...", "duration": 0.0, "basis": "measured|estimated"},
      "sfx_guess": "whoosh at 0.05 (transient 0.06) | none detected",
      "pattern_ids": ["CAP-WORD-BLUR-IN", "OBJ-FLYIN-BLUR"]
    }
  ],
  "patterns": [
    {
      "id": "OBJ-FLYIN-BLUR", "name": "Object fly-in with motion blur", "time_range": "0.00–0.23",
      "description": "...", "sequence": ["frame 0: ...", "frame 7: settled"],
      "duration_s": 0.23, "easing": "ease-out, cubic-bezier(0.16,1,0.3,1) est.",
      "visual_requirements": "transparent PNG/3D render of object, black bg",
      "reproduction": "Remotion: spring({damping: 200}) on translate + scale, CSS blur(…)px proportional to velocity",
      "measurements": {"size_px": "…", "colors": ["#…"], "position": "x/y as fraction of W/H"},
      "basis": "measured | estimated"
    }
  ]
}
```

Pattern IDs use a prefix: `CAP-` (captions/typography), `TXT-` (stage typography), `OBJ-` (object motion), `UI-` (interface recreations), `DIA-` (diagrams/charts/metaphors), `TRN-` (transitions), `CAM-` (camera), `FX-` (effects), `AUD-` (sound/sync). **Reuse an existing ID** when a pattern matches one already in `analysis/patterns_seen.txt`. Only create new IDs for genuinely new patterns. Several analysts run in parallel, so re-read the file right before adding, and append with a single shell append (`echo "ID | name | first seen video_NNN" >> analysis/patterns_seen.txt`). Never rewrite the file.

### 2. `analysis/video_NNN_analysis.md`

Keep it under ~1,000 words. It's a readable digest; the detail lives in the JSON.

```
# video_NNN — <topic>
Source: <instagram url from manifest.csv> · <duration>s · <fps> fps
Sampling: <what was inspected>

## Summary            (3–4 sentences: story, structure, what makes it work)
## A. Typography       caption + stage type: faces (closest equivalent), weights, sizes as % of width, colours, highlights
## B. Text animation   reveals, timings, easing, stagger, exits (tag measured/estimated)
## C. Motion design    object motion, blur, springs/overshoot, counters, 3D/parallax
## D. Composition      zones, focal point, hierarchy, negative space
## E. Transitions & editing   cut types, rhythm (mean/median shot length from events.json), pacing changes
## F. Audio sync       words/min, caption lead/lag vs speech, pauses → visual beats, likely SFX
## G. Visual language  recurring motifs, metaphors, what feels premium
## Strongest techniques   (3–5 bullets)
## Reusable patterns      (IDs + one line each; mark NEW ones)
## Differences from house style   (anything that breaks the norms above)
```

Facts you saw = plain statements. Estimates = mark "(est.)". Measurements = mark "(measured)".
