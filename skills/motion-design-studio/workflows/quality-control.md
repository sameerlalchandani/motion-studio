# Quality control

Compiling is not quality. Judge the rendered files.

## 1. Mechanical (every variant)
`python -P scripts/qc_render.py <final.mp4> --words projects/<slug>/words.json`
- spec: 1080×1920 or 1920×1080, 30 fps, H.264 yuv420p, AAC
- loudness: −14 ±1 LUFS, true peak ≤ −1 dBTP
- black frames, silences, frozen stretches, dead holds ≥ 1 s
- portrait: detail inside Instagram's button column or caption bar
- writes contact sheets (1 fps) for the critic

Any FAIL blocks delivery. A WARN needs a written reason (for example "deliberate hold").

## 2. Critic pass (separate subagent, fresh eyes)
Give a subagent the contact sheets, frame strips around each transition (`python -P scripts/frame_strip.py <mp4> <start> <end> 30 <out.jpg>`) and a few full-resolution stills per variant. Don't send your own opinion. It scores each scene 1–5 (5 = studio-grade) on these questions:
1. Does the opening grab attention (moving on frame 0, clear question)?
2. Is the story easy to follow; does each scene grow out of the last?
3. Is the typography readable and well placed, with hierarchy, and no collisions with objects or safe zones?
4. Do light, gradients and shadows look intentional and physically consistent?
5. Do objects look convincing (materials, scale, perspective)?
6. Are transitions smooth and motivated?
7. Is the pacing right: no dead holds, nothing rushed?
8. Does the portrait feel designed rather than cropped, and does light feel as considered as dark?
9. Is anything generic or AI-looking (default glows, random floating cards, even staggers, fade-on-everything)?
It also runs the Impeccable lenses: hierarchy, typeset, colour, contrast (4.5:1 for body text, 3:1 for large).

Output: a scene-by-scene score table plus the 3 most important fixes. Any scene below 4 gets fixed and re-rendered.

## 3. Record
Write the scores, fixes and what you learned to `projects/<slug>/qc.md`. Add durable lessons to `docs/FEEDBACK.md`.
