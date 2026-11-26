# Semantic script pass

Understand what each passage **means** before choosing any visual. Output: `projects/<slug>/semantic.md` (a table plus notes). The storyboard is built from this, not from the raw script.

## 1. Split into passages
A passage is one idea: usually one sentence, sometimes a clause, sometimes two short sentences that land one point. Keep the spoken words verbatim.

## 2. For each passage, record
| Field | Question |
|---|---|
| **Core idea** | What is true or claimed here, in plain words? |
| **Narrative role** | hook · setup · problem · explanation · comparison · emphasis · reveal · proof · payoff · CTA · ending (vocab `story_role`) |
| **Emotional effect** | What should the viewer feel? (curiosity, tension, relief, trust, awe, urgency, calm) |
| **Subject** | The main object, process or relationship |
| **Content type** | concept · explanation · comparison · statistic · timeline · interface · transformation · event · place · abstract idea · quote |
| **Clearest visual form** | The one representation that makes it obvious (see the mapping below) |
| **Medium** | typography · 2D graphics · 3D · UI · diagram · data viz · map · footage/photo · combination |
| **Motion purpose** | clarify · emphasise · reveal · connect · create emotion. Motion with no purpose is cut. |
| **Candidate patterns** | 1–3 `U-*` (or Layer A) IDs from the indexes, with a one-line reason each |

## 3. Content type → first-choice visual form (starting points, not templates)
- **Statistic** → one big number (`StatBlock` / `Counter`), or a chart only if the *shape* of the data is the point. One number per beat.
- **Comparison** → split screen or a shared axis with timed highlights (`ComparisonSplit`, mirrored entries onto a band).
- **Process / how it works** → a flow or step diagram built in speaking order (`FlowDiagram`, `StepList`). The camera follows the active step.
- **Network / data moving** → a node graph with pulses travelling the edges (`NetworkGraph`).
- **Timeline / history** → an axis with a travelling marker. Archival-inspired texture only if the tone wants it (`Timeline`).
- **Place / journey** → a simple map with a route drawing between pins (`RouteMap`).
- **Interface / product** → a real-looking UI state, cursor-driven (`AppWindow`, `SearchBar`, `Cursor`), or the 3D phone.
- **Transformation** → a morph or carry-over: the before becomes the after, never a cut.
- **Abstract or emotional idea** → a metaphor, or restrained typography in space. Not a literal diagram.
- **Quote / claim** → typographic card with weight emphasis on the key words.

## 4. Variety and continuity check (before the storyboard)
- No text animation, camera move, transition or layout repeats on consecutive passages unless the repetition is a deliberate motif. Say so where it is.
- Each passage's visual is born from the last where possible (carry-over, dive-in, pull-out).
- One **signature move** for the piece, used once or twice.

## Timing without a voiceover
Use ~2.6 words/s for calm explainers and ~3.2 for punchy social, plus 0.3–0.6 s breathing room after a reveal. Label every timing **estimated (no VO)** and re-time from `words.json` once a voiceover exists.
