# video_005 — "Build me a hundred videos": a pier dialogue about Claude Code making client videos
Source: https://www.instagram.com/reel/Df-bC4lgmWG/ · 75.26s · 60 fps
Sampling: 4 contact sheets at 1 fps + 13 close-up grids (6 at 60 fps, 7 at 3–20 fps; about 390 frames) + a 9-frame diff check on all 23 hard-change candidates + pixel measurements on about 70 frames. Checklist ticks after the first come from a 3 fps grid (±0.17 s).

## Summary
A short film rather than a motion-graphics explainer. Two characters talk in one fully rendered 3D sunset scene on a pier. The pitch is that you send a website and one line, and the agent reads the site, finds the facts, writes the script, adds a voice, draws every frame in code and checks every frame. Film grammar carries it: alternating singles, POV inserts of the in-scene laptop (website → terminal → agent checklist), a croissant macro, and jokes paid off as literal cutaways (two fish in a bucket = two clients). It works because the UI is diegetic: the laptop is always in shot, and the insert just shows it closer. It ends on a comment-keyword CTA with confetti.

## A. Typography
- **Caption**: phrase chunks of 1–3 words on one line, all words **bold white**, with no dimming of earlier words. Geometric sans, Figtree/Inter Display Bold-like: ascender 56 px and x-height 40 px give about 76–80 px (measured heights). Centred at **y ≈ 1315 px = 0.68 H** (measured), with a soft dark shadow (luma dip of about 10 around the glyphs, measured).
- **Keyword pill**: at most one word per phrase sits in a solid white rounded rectangle with text **#0A0909**. It's 86 px tall, radius about 22 px, with about 14 px side padding (measured: "hundred" is 320×86). Numbers are spelled out and the number word gets the pill. The CTA keyword is uppercase ("FOLDER").
- **Stage type** is all diegetic UI: Claude Code mono (about 32 px), a serif website headline, and the comment composer's bold sans.

## B. Text animation
- **Phrase pop** (measured f2769–2776): scale 0.887 → 0.938 → 0.989 → 1.005 → **1.016** → 1.011 → 1.005 → 1.000. That's 7 frames (0.117 s), an underdamped spring with no opacity ramp. "Claude" (f11–18) and "a hundred videos" (f118–124) follow the same curve.
- **Exit**: instant, 1 frame. Phrases inside a sentence swap with no gap. In pauses of ≥0.4 s the band stays empty. The pill arrives whole with its phrase.
- The caption usually clears across a cut and returns about 0.1 s later. At 43.9 it holds across the cut.
- Captions sit within about ±0.1–0.2 s of the whisper word starts.
- UI typing: the prompt types at **~24 chars/s** and the CTA keyword at **~20 chars/s** (measured).

## C. Motion design
- Cameras are static or barely drifting, and motion comes from the world (water, gulls, lantern flicker, fish, ripples). The 0–5.4 s "burst" in events.json is ambient water, not a camera move.
- **Macro fly-through** (43.9): already at speed on frame 1, it sweeps past a foreground horn with blur and decelerates (frame diff 5.6 → 3.2 over 30 frames, measured), then drifts. Crumbs fall and steam rises.
- **Agent checklist**: instant flips from orange-bold to green tick with grey strikethrough. The token counter runs **+4 per frame**, linear (measured). The render bar fills orange #D96A43 on #0F111F.
- **Drag-select**: a blue highlight covers the headline plus 4 lines in about 0.75 s.
- **Comment sheet**: blur and fade in over 6 frames (measured). **Confetti**: a ballistic point burst starting f4372, the same frame the keyword typing starts.

## D. Composition
- **No narrator zone.** Both speakers are part of the set, and the stage is the full 1080×1920 frame. Subjects sit at 0.30–0.70 H, and the 0.68 H caption lands on planks, the trackpad or dark ground.
- Inserts put the screen at 0.12–0.45 H and the keyboard below, and the caption sits on the trackpad.
- The thesis line ("I cannot make the call") gets the most composed frame: the sun at 0.17 H, a reflection column, and planks in deep perspective. It's the longest shot (5.65 s).
- Mean luma is **87** (measured). The grade is a warm sunset; the underwater (blue) and macro (dark brown) cutaways break it for contrast.

## E. Transitions & editing
- **All 23 hard-change candidates are true 1-frame cuts** (measured: a single diff spike, zero on either side). There are no dissolves, zooms or pushes.
- 24 shots, mean **3.13 s**, median **2.86 s**.
- About 4 reused angles. Cuts often fall a line late, so a speaker is heard over the listener ("Good.", "Every frame."). The establishing wide is echoed by the CTA wide.
- **Insert run 26.95–42.38**: website → terminal → checklist. The in-world screen switches 0.25 s before the cut to the insert (26.70 → 26.95).

## F. Audio sync
- **145 words/min**. It's dialogue with 0.4–1.4 s pauses between turns, and cuts sit in them.
- UI events lock to the spoken verb: "find" 34.54 → tick 34.667; "write" 36.06 → about 36.1; "give" 37.34 → about 37.4; "folder" 72.78 → typing and confetti at 72.85. "Check every frame" appears at about 41.4, before it is said (45.30).
- SFX are unverifiable. Candidates: 28.27 and 29.21 (during typing) and 73.01 (confetti).

## G. Visual language
A cosy, cinematic 3D world: lantern light and golden hour. Product truth comes from redrawn real UI (Claude Code header, todo list, render log, comment bar). Fishing is the running metaphor (the catch = clients), and jokes resolve as objects. The keyword pill doubles as a callback ("mistakes" in shots 1 and 20, "two" in shots 5 and 23). It feels premium because there are no overlays on the 3D and no transitions; all the information lives inside the world.

## Strongest techniques
- A diegetic laptop screen that mirrors the POV insert, so the UI never feels pasted on.
- A checklist that ticks on each spoken verb, giving a process montage in one held shot.
- A phrase-pop caption with a white keyword pill that stays legible on any 3D background.
- Punchlines as literal cutaways (bucket with two fish).
- A comment composer that types the CTA keyword while confetti fires on the word.

## Reusable patterns
Existing: UI-REDRAWN-INTERFACE, TXT-LIVE-COUNTER (token and frame counters), UI-PROMPT-TYPING (CLI variant with a paste chip).
NEW: CAP-PHRASE-SCALE-POP (0.88 → 1.016 → 1 spring, 7 frames) · CAP-KEYWORD-PILL · CAM-DIALOGUE-COVERAGE (3D shot/reverse-shot, hard cuts only) · UI-DIEGETIC-SCREEN-INSERT · UI-TEXT-DRAG-SELECT · UI-AGENT-TODO-ADVANCE · CAM-MACRO-FLYTHROUGH · DIA-LITERAL-METAPHOR-INSERT · UI-COMMENT-CTA-SHEET (related to TXT-CTA-KEYWORD-ENDCARD, but a redrawn composer) · FX-CONFETTI-BURST.

## Differences from house style
- **Not on black.** Full-bleed 3D, mean luma 87.
- The caption sits at **0.68 H**, not 18.6%, and uses phrase chunks rather than word-by-word. There are no grey prior words and no blur-in; it uses a **scale pop** instead.
- The keyword is set in a **white filled pill**, not the blue selection box with handles.
- **No narrator zone.** The cartoon speaker is one of two characters in the scene. Both are excluded from the system; only shot framing is reused.
- **Hard cuts only**, with no promote, dissolve or zoom transitions. There are no source footnotes and no uppercase stage labels.
