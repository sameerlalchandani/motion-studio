# Topic guide brief

You're writing part of the knowledge base for a motion-design studio that will produce vertical explainer reels in the style of 44 analysed reference reels. The reader is a fresh Claude Code session building videos in Remotion (React) from these docs alone. Docs must be **precise, buildable and honest**.

## Inputs
- `reference-library/speedy_devv/analysis/video_NNN_analysis.md`: 44 per-reel digests. **Read all 44.** Grep the shot logs (`analysis/shotlog/video_NNN_shots.json`) for exact numbers where needed.
- `knowledge-base/_build/formats.json`: six reel formats. **F6 (character skits) is excluded.**
- `knowledge-base/_build/stats.json`: measured aggregate stats (shot lengths, wpm, luma, fps…).
- `reference-library/speedy_devv/analysis/ANALYSIS_GUIDE.md`: the measurement method and its known pitfalls.

## Rules
1. **Hard rule:** the red-shirt narrator character and any talking avatar, presenter or character are excluded. Never specify one. The bottom ~28% that the narrator used is **free space** in our videos, though a safe zone for Instagram UI still applies. Say how compositions should use it.
2. Every claim cites reels (e.g. "001, 012, 033"). Tag numbers **(measured)** or **(est.)**, following the source digests. Where reels disagree, give the range and which format each value belongs to. Don't average away real variation.
3. Organise by what a builder needs: defaults first, then per-format variations, then exceptions. Use tables for tokens.
4. Every section ends with **Implementation** notes: concrete Remotion values (px at 1080×1920, frames at 30 fps, `spring` configs or cubic-bezier, colours as hex).
5. Only reference-derived knowledge goes here. Phase 4 will cover independently researched techniques separately. If you add your own recommendation, mark it **[studio recommendation]**.
6. Be dense, not long. No filler or marketing tone.

## Token output
Alongside your markdown, write a JSON fragment `knowledge-base/_build/tokens_<yourname>.json` with the machine-readable values your docs define (colours, sizes, positions, easings, durations, offsets…), each value with a `basis` (measured/est.) and `source_videos`. These get merged into `knowledge-base/style.json`, which the animation engine imports.
