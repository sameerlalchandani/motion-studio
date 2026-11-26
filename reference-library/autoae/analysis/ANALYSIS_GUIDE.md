# AutoAE clip analysis guide (Training 02, Layer B)

One record per clip, for all 1,085 clips. The goal is a **genre-neutral pattern library** that can be rebuilt in code (Remotion + React + R3F). We want principles, not copies.

## What these clips are

They are preview renders of commercial After Effects templates: 3–17 s, 720p, mostly silent. Placeholder copy ("Product one", "Your text here", "what a template can do") is **template filler**. Describe what the slot *is for* ("two-line product label"), not the words. Real brands and people that appear as sample content (logos, faces, "Meta timeline") are sample content only. They never go into patterns.

**Never copy a template.** A pattern record captures the underlying principle, timing and structure so we can build an original version. Don't describe a sequence so exactly that following it reproduces that template's look shot-for-shot. No template names, product names or AutoAE branding in pattern names.

## Inputs (paths relative to `reference-library/autoae/`)

| What | Where | Nature |
|---|---|---|
| Video | `videos/<folder>/<title> [code].mp4` | original, never modify |
| Metrics | `data/<code>.json` | MEASURED: spec, shots (PySceneDetect), motion summary, holds, net pan/zoom, luma theme, border background, k-means palette |
| Per-frame | `data/<code>_motion.csv` | MEASURED: luma, frame diff, Farneback flow, mean dx/dy, zoom (divergence, >0 = expanding) |
| Sheet | `frames/<code>/sheet.jpg` | up to 18 adaptive keyframes, timestamped, plus a motion strip (orange = frame diff, green = flow, red = shot cuts, white ticks = sheet frames) |
| Close-up | `python -P ../../scripts/frame_strip.py "<video>" <start> <end> <fps> <out.jpg> --crop full` | every frame in a window, labelled |

The batch file gives you one line per clip: code, family, variant status, spec and key metrics.

## Method per clip

1. Read the metrics line. Know the duration, shot count, theme, holds, and when the motion peaks.
2. **Look at the sheet** (Read the image). Every clip gets its sheet viewed. No exceptions.
3. **Close-ups:** use `frame_strip.py` only when a clip shows a technique that is new or a signature for the batch, and its timing or easing matters. Budget: **at most 1 close-up per 5 clips** across your batch. Write strips to your scratch folder, never into the library.
4. Write the record (schema below) to `analysis/records/<code>.json`.
5. **Variants** (`variant_of` set in the batch file): still view the sheet. If it's the same animation with a different colour, copy or recolour, write a **short record** (`"variant_of": "<code>", "variant_note": "<what differs>"`, plus `content`, `visual.theme` and `palette_note`; skip the rest). If it actually differs in motion or structure, write a full record and set `variant_note` to "structurally different".

## Honesty rules

- `basis` on every timing or easing claim: **measured** (counted from the strip or the CSV) or **estimated** (judged from the sheet).
- `production.likely_ae_technique` is always **inferred**. Say so.
- You can't hear audio. If the spec shows an audio track, set `audio.present: true` and `audio.notes: "not listened"`, plus anything the visuals imply (beat-like cut rhythm).
- `sampling` says exactly what you looked at: "sheet 16 frames" or "sheet 18 frames + 1 strip 1.2–2.0 s @30fps (25 frames)". Never claim every frame was inspected.
- Timestamps must lie within the clip's duration.

## Record schema (`analysis/records/<code>.json`)

```json
{
  "code": "qjl8k3gr",
  "title": "<original title without [code]>",
  "folder": "autoae-templates-01",
  "variant_of": null,
  "variant_note": null,
  "sampling": "sheet 17 frames",
  "content": {
    "subject": "two products compared after a question hook",
    "purpose": "what the piece is for, in one line",
    "audience": "who it's for",
    "genre": ["product-ad"],
    "use_case": ["hook-opener", "comparison"],
    "tone": ["premium-luxury", "minimal-editorial"]
  },
  "visual": {
    "theme": "light",
    "composition": "centred stack; product images enter from frame edges; text top-third",
    "palette_note": "warm off-white ground, mauve band as the comparison bar, dark brown display type",
    "lighting": "soft top-light gradient, drop shadows under products",
    "depth": "layered-2.5d",
    "texture": "none | grain | paper | glass | noise ...",
    "hierarchy": "question > product pair > answer"
  },
  "typography": {
    "present": true,
    "faces": "geometric sans display (Poppins-like) + serif italic subline (est.)",
    "weights_scale": "two-weight headline (light 'Do you' / bold 'even know'), ~9% W; italic subline ~4% W",
    "placement": "centred, upper-middle",
    "line_breaks": "2 lines, short word groups",
    "kinetic": ["word-by-word", "blur-in"],
    "readability": "high; each line holds 1.5 s+"
  },
  "motion": {
    "summary": "two-sentence description of what moves and how it feels",
    "techniques": ["ease-out-entrance", "stagger-cascade"],
    "easing": "strong ease-out on product entries, no overshoot (est.)",
    "timing": "hook text in 0.6 s; products enter 2.5–3.8 s; rotation into band 4.3–5.1 s (measured from sheet ticks)",
    "principles": "anticipation | overshoot | follow-through | overlap: which ones are present and where",
    "relationships": "how elements move relative to each other (lead/follow, shared vectors, counter-motion)"
  },
  "editing": {
    "shot_count": 3,
    "transitions": [{"t": 4.4, "type": "element-carry-over", "duration": 0.7, "basis": "estimated", "note": "products rotate into a band that becomes the next layout"}],
    "rhythm": "slow hook, fast middle swap, held ending"
  },
  "camera_3d": {
    "moves": ["static"],
    "perspective": "orthographic 2D",
    "parallax": "none",
    "lighting_materials": "n/a"
  },
  "graphics": ["photo-frames", "geometric-shapes"],
  "audio": {"present": false, "notes": ""},
  "story": {
    "structure": ["hook", "comparison", "payoff"],
    "beats": [{"t": 0.6, "role": "hook", "what": "question appears"}, {"t": 7.9, "role": "payoff", "what": "answer line replaces labels"}]
  },
  "production": {
    "likely_ae_technique": "(inferred) shape layers + track mattes, position/rotation keyframes with ease",
    "remotion_approach": "AbsoluteFill layers; spring() entries; mask via clip-path; Img for product cut-outs",
    "assets_needed": "transparent product PNGs",
    "complexity": 2
  },
  "patterns": [
    {
      "family": "TRN",
      "name": "Objects rotate into a band that becomes the next layout",
      "technique_tags": ["element-carry-over", "shape-morph"],
      "t_start": 4.3, "t_end": 5.1,
      "what": "what the viewer sees, in two sentences",
      "why_it_works": "continuity: the eye follows the objects, so the layout change never reads as a cut",
      "sequence": ["4.3: both products rotate ~45° toward centre", "4.8: a colour band grows between them", "5.1: settled into a side-by-side band"],
      "timing_easing": "0.8 s, ease-in-out (est.)",
      "requirements": "two cut-out objects, one shape layer",
      "suitable_for": "comparisons, before/after, A vs B",
      "unsuitable_for": "single-subject stories, dense text",
      "variations": "vertical band; three items; band becomes a chart axis",
      "basis": "estimated"
    }
  ],
  "craft_score": 3,
  "craft_note": "why this score: what is premium, what is cheap",
  "notable": false
}
```

### Field rules

- Tag fields use `vocab.json` values. Use `"other:<term>"` only when nothing fits.
- `patterns`: 1–4 per full record. A pattern is a **reusable technique** with a sequence and timing, not a summary of the clip. Skip generic moves (a plain fade-in) unless something about them is distinctive. Name patterns by the technique, never the template.
- `craft_score` 1–5: 1 = cheap or dated (bevel, lens-flare spam, clip-art), 3 = competent stock, 5 = premium, intentional and reference-worthy. Be strict; most stock templates are 2–3.
- `notable: true` only for clips worth a human look as a reference (craft 4–5 or a genuinely novel technique).
- Keep a full record around 500–900 words of JSON. Compact strings, no essays.
