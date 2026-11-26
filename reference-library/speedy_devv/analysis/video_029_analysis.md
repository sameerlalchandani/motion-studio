# video_029 — How PCA squeezes 512 dimensions into two (and why it can hide your classes)
Source: https://www.instagram.com/reel/DfKOeSBM3aG/ · 81.01s · 30 fps
Sampling: 5 contact sheets at 1 fps + 14 frame_strip close-ups at 30 fps (560 frames, about 18.7 s frame by frame) + measure_frame on 9 frames. Shot internals outside the close-ups come from the sheets (est.).

## Summary
A data-viz explainer built on one persistent object: a 3D cloud of about 10,000 real photo thumbnails (an embedding space). It explains embeddings, PCA as "find the widest projection", projection onto a plane and the variance scree, then turns on the twist: cats and dogs that are fully separable in 512-D collapse into one blob in 2D. It closes in a Jupyter notebook with `explained_variance_ratio_`. There are **no true cuts**. All 20 scenes are morphs, camera moves or swarms of the same tiles, and that continuity is what makes an abstract topic easy to follow.

## A. Typography
- **Caption:** house style confirmed. Centred at **0.188–0.190 H** (measured f25, f105). Active word #F8F8F8, prior words **#686868** (measured), max 2 lines, keyword box on most phrases (stroke about #4878B8, 4-frame build f15–18, measured).
- **Stage header:** sans, about 32 px, centred at **0.300 H**, 655 px wide (measured f600). Acronym initials are **bold #E8E8E8** and the rest regular grey ("**P**rincipal **C**omponent **A**nalysis").
- **Data labels:** rounded outline pills in legend colours: PC 1 blue (about #3898C8–#4898D8), PC 2 orange **#E87818** (measured), PC 3 green. Mono for numbers, tables and code. Tiny grey footnote "1 square = 1 photo · all 10,000 shown" sits at about 0.70 H.

## B. Text animation
- Word blur-in takes 1 frame (measured f12–13). Phrase clear is 1 grey frame then 2 blank (measured f31–33).
- The header grows **word by word with the VO** (TXT-ACRONYM-EXPAND-HEADER). "PCA" lands at f382, 0.25 s before it is spoken, and "= Principal" arrives at f408 (measured).
- Code types at about 2–3 chars/frame in the dataframe header (f1870–1886, measured). In the notebook it types at about 1 char per 1–2 frames, with a **14-frame hesitation after `pca.`** (f2196–2210, measured), a human beat.
- Live label swaps: "5.7% → 13.3% → 13.4% of the variance", "15.3% → 20.3% of the spread", then "spread" becomes "variance" on the spoken word (est.).

## C. Motion design
- **Swarms:** the tiles converge into the cloud in 0.4 s at the open (f0–12) and in 0.9 s at 17.9 s (f538–566), with oversize near-camera tiles and an expo-like settle with no overshoot (measured).
- **Pluck:** one tile grows about 10x into a framed card in 9 frames, ease-out (f124–133, measured). Patch tiles then stream into a "CLIP ViT-B/32" panel and layer columns glow left to right (f140–156).
- **Projection histogram:** hairlines drop from every point to a direction arrow and a histogram forms. The cloud rotates (f630–669) until the spread peaks, then the arrow is **promoted into the cloud** as a PC vector.
- **Drop flat:** points slide down their hairlines onto the PC1/PC2 plane in 17 frames, **ease-in like gravity**, no bounce (f1119–1136, measured).
- **Scatter → scree:** axes fade, the plot tilts, bars rise with about a 1-frame stagger and the PC pills ride down onto their bars, about 0.94 s (f1306–1334, measured).
- **Cut line:** draws left to right in 13 frames on the word "cut" (f1562–1575, measured).
- **Class merge:** a pull-out while the orange and blue groups converge into one blob, 0.85 s (f1775–1800, measured).
- **Table ↔ scatter:** rows dissolve 1 per frame into dots, and the PC headers rotate into axis labels (f2038–2054, measured).
- A slow continuous orbit runs under almost every 3D scene.

## D. Composition
- **No narrator for 0–3.9 s**: the cloud uses about 0.27–0.70 H. After that, content sits in 0.28–0.70 H, with the header at 0.30 H and footnotes or bars at about 0.70 H.
- One hero data object per scene, with the legend pills docked top-left as a persistent key.
- The background is **not pure black**: about #121212 at the edges, rising to about #222123 in a soft centre spotlight (measured). Mean luma is 36.9.

## E. Transitions & editing
- events.json lists 8 hard changes. f1 is the start, **18.07–18.47** (6 entries) is the swarm fly-in and **59.43** is inside the class-merge pull-out. **No true cut was confirmed.**
- Scene-level: 20 shots, mean 4.05 s, median 4.0 s. The events "median 0.1 s" is a swarm artefact.
- Vocabulary: swarm assemble, swarm wipe (thumbnails rain over the scree, which fades in 3 frames, f1407–1421), orbit, zoom dive into the gap, panel rise, table-to-scatter morph, and a blur dissolve at 77.0 s (8 frames).

## F. Audio sync
- 199 words/min. Visuals lead speech by 0.1–0.3 s (header 0.25 s, swarm wipe 0.28 s, table rise 0.14 s). Some land on the word itself: the drop on "drops" (37.3 vs 37.38) and the cut line on "cut". The bookmark fills 0.19 s **after** "Save".
- Pauses of 0.3–0.6 s precede scene changes ("blob." 61.86 + 0.58 → table at 62.3).
- SFX candidates: 73.79 (keystroke during typing, 0.31 s from any word), 77.62 (strongest rms, 2 frames after the bookmark fills), 10.84 (starburst). Everything else is unverifiable.

## G. Visual language
Real data is drawn as real objects: every point is an actual photo, and percentages are true values (13.4%, 6.9%, 20.3%, "665 of 2,000 wrong"). One colour legend runs through the whole reel: blue PC1, orange PC2, green PC3, red for the dropped gap direction, and orange cats vs blue dogs. Premium comes from continuity: the same tiles become a cloud, a histogram, a plane, bars, a table and a notebook output, and nothing is cut.

## Strongest techniques
- A photo-thumbnail point cloud as the persistent protagonist.
- A projection histogram that sweeps until the spread is max, then promotes the arrow into a PC vector.
- Points physically dropping onto a plane to show dimensionality reduction.
- Scatter to scree with the legend pills riding onto their bars.
- The payoff told as numbers: "2,000 of 2,000 right" vs "665 of 2,000 wrong", then "20.3% kept".

## Reusable patterns
Existing: CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR, CAP-KEYWORD-LEGEND-COLOUR, CAM-ORBIT-REVEAL, CAM-ZOOM-DIVE, TXT-LIVE-COUNTER, TXT-LEADER-CALLOUT, TXT-SOURCE-FOOTNOTE, FX-FOCUS-DIM, OBJ-DISCARD-TUMBLE (label column), UI-REDRAWN-INTERFACE, TRN-BLUR-DISSOLVE, TRN-LOOP-BOOKEND (ends on the opening blob).
NEW: OBJ-THUMB-SWARM-ASSEMBLE · OBJ-POINT-PLUCK-CARD · DIA-NN-FORWARD-PASS · DIA-AXIS-STARBURST (est.) · TXT-ACRONYM-EXPAND-HEADER · DIA-PROJECTION-HISTOGRAM-SWEEP · DIA-PROJECT-ONTO-PLANE · DIA-SCATTER-TO-SCREE · DIA-INSET-ZOOM-WINDOW (est.) · TRN-SWARM-WIPE · DIA-CLASS-SPLIT-CUT · DIA-CLASS-MERGE-BLOB · DIA-TABLE-SCATTER-MORPH · UI-NOTEBOOK-CELL-TYPE · DIA-VARIANCE-STRIPE-BAR · UI-BOOKMARK-SAVE-TOGGLE.

## Differences from house style
- The background is a charcoal radial spotlight (#121212 to #222123), not pure #000.
- There are zero hard cuts. Every scene change is a morph, camera move or swarm.
- The stage header is built from the VO word by word, with bold acronym initials.
- Code typing includes a deliberate mid-word hold.
- The narrator is absent for the first 3.9 s, as in video_001.
