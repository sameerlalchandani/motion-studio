# Storyboarding

Input: an approved script, `semantic.md`, the direction block from `visual-strategy.md`, and `words.json` when a voiceover exists. Output: `projects/<slug>/storyboard.md`. **STOP for approval.**

## 1. Direction block (top)
Mode · layer(s) · register · fonts with reasons · meaning colours · depth · hero object · **the one signature move** · sound approach.

## 2. One block per scene (every field, every scene)
```
### Scene N: <short name>
- Passage: <script passage>            Narration: "<exact words>"
- Time: <start–end s> (frames a–b) · basis: words.json | estimated (no VO)
- Visual idea: <the one idea>          Meaning served: <role + content type from semantic.md>
- Composition: portrait: … · landscape: … (landscape uses its width for the story, never a crop)
- Elements: objects / type / graphics / footage needed (library component names)
- Animation: ordered steps with frames, curve and reason (e.g. "f12–30 bars grow, react() stagger, C.land")
- Camera: move + reason, or "locked"
- Transition in / out: type + duration + why (continuity first)
- Audio: cue kinds at frames (engine/src/lib/cues.ts); most beats need none
- Patterns: U-… / Layer A IDs, why each was chosen, what changes from the recipe
- Implementation: components + any new code; assets required + licence
```

## 3. Rules
- **Continuity over cuts:** the next scene is born from the last (dive into, pull out of, promote, morph, carry). One signature transition per piece.
- **One hero per beat.** Read order is explicit.
- **No dead holds.** Every hold has a living detail: drift, a slow push, light.
- **Variety:** no repeated text animation, camera move, transition or layout on consecutive scenes unless it's a stated motif.
- Captions are a *choice*: Layer A reels use the caption band; documentary and cinematic pieces often use lower thirds or no captions. State which, and why.
- Cite pattern IDs per scene. Never copy a reference's sequence.
