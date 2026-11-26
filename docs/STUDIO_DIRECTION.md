# Studio direction (v2)

This sits **above** the reference Style DNA (`knowledge-base/PRIMARY_MOTION_STYLE_DNA.md`). The DNA tells us how the reference reels work. This doc says what *we* make. Where they conflict, this doc wins.

## The bar
Art-directed product-film quality: every frame has one clear idea, a reason for its colour, a believable object, and motion with intent. Craft over effects. If a device doesn't help the story, cut it.

## Overrides to the reference DNA
| Reference DNA said | Studio v2 does |
|---|---|
| Source footnotes and disclosure notes on screen | **No on-frame citations or decorative labels.** Sources go in the post caption and `projects/<slug>/credits.md`. Keep only attributions a licence requires, and put those in the end card or the description. |
| Figtree + JetBrains Mono house faces | **Choose per piece** from `FONT_FAMILIES` (theme.ts): one text face, an optional display face, one mono. Write the reason in the storyboard. |
| #111 dark ground only | **Dark and light themes, art-directed separately.** Light is a warm paper world with tinted soft shadows, not an inversion. |
| Portrait 1080×1920 only | **Portrait and landscape (1920×1080) composed separately.** Layouts are recomposed per aspect, never cropped. |
| Gold accent + legend colours | **Colour per meaning** (`theme.meaning`: energy, danger, ok, cold, brand), stated once per piece. Scene tints have a reason (cold scene → cold pool). No default orange glow. |
| Blur-in labels | **Retired for stage elements.** Supporting text hard-cuts on its word. Crafted entrances (mask rise, track-in, type-on, sweep) only where they mean something. The 1-frame caption word blur stays; it's the house caption. |
| Flat drawn objects | **Believable objects:** 3D (`src/three/`) for devices and hero products, 2.5D with real lighting, shadows and materials for diagrams. |
| No sound design | **Sound is part of the picture:** cues from the same word-timed frames, Earshot-generated SFX, a ducked music bed, mastered to −14 LUFS / −1 dBTP. |

## Motion rules (from motion-kit, adapted)
1. **Pick a register first** (technical, explainer, premium, expressive, calm) and choose curves from `lib/motion.ts` for it.
2. **Duration comes from distance and weight** (`dur(px, weight)`), not habit. Exits run ~0.65× the entrance and accelerate out.
3. **Leads and reactions:** followers answer at uneven offsets (`react(i)`). Never use even staggers.
4. **Springs on transforms only.** Damping 1 for premium settles, 0.8–0.85 for felt-not-seen. Never on opacity or colour.
5. **No dead holds:** a slow `wiggle` drift on the hero or camera keeps stillness alive. Stillness is a choice, not an accident.
6. **About one signature transition per piece.** Everything else is continuity: the next element is born from the last.
7. **Anticipation and follow-through** only on moves that carry weight.

## Light, depth, colour
- `Environment` gives every scene a key light, depth gradient, seeded tint pools, grain and vignette. Grain is also the anti-banding dither.
- Shadows always come in two layers (`shadow()` and `ContactShadow`), consistent with a light from above. On light theme they're tinted warm, never pure black.
- One meaning colour per idea, at most two per scene.

## Typography
- Caption: the text face at 700 for the active word and 400 for prior words; muted colour from the theme.
- Stage text: sentence case, 26–34 px for labels, no tracked micro-caps under 24 px.
- Numbers that matter: mono, tabular, large, with the unit smaller and muted.

## Quality gate
A render ships only when the mechanical QC passes (spec, loudness, black frames, dead holds, contrast, safe zones per aspect) **and** a critic agent's §14 review finds no scene below "good". Weak scenes get fixed and re-rendered.
