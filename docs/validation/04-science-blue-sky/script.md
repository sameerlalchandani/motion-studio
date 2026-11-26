# Script: Why is the sky blue?

Status: **approved for test** (the gate was waived by the user for this validation only).

## Script (spoken)
Why is the sky blue?
Sunlight looks white, but it carries every colour.
Each colour is a wave: blue is short, red is long.
Air molecules scatter short waves far more than long ones.
Blue scatters about five times more than red.
So blue fills the sky, reaching you from every direction.
At sunset, the light crosses much more air.
The blue is scattered out along the way. Reds and oranges make it through.

## Numbers
- **72 words.**
- Rate: **2.9 words/s**. The workflow gives ~2.6 for calm explainers and ~3.2 for punchy social. This piece is for teens on social, but it carries a mechanism, so it sits between the two.
- Breathing room: 0.3–0.5 s after each passage (more after reveals), plus a 1.6 s final hold.
- **Estimated duration: 29.5 s (885 frames at 30 fps). Estimated, no VO.** Re-time from `words.json` once a voice take exists.

## Beat list (estimated, no VO)
| # | Passage | Words | Start–end s | Frames | Segment |
|---|---|---|---|---|---|
| 1 | Why is the sky blue? | 5 | 0.00–2.00 | 0–60 | hook |
| 2 | Sunlight looks white, but it carries every colour. | 8 | 2.00–5.15 | 60–155 | turn |
| 3 | Each colour is a wave: blue is short, red is long. | 10 | 5.15–9.00 | 155–270 | mechanism |
| 4 | Air molecules scatter short waves far more than long ones. | 9 | 9.00–12.50 | 270–375 | mechanism |
| 5 | Blue scatters about five times more than red. | 8 | 12.50–15.75 | 375–473 | mechanism (number) |
| 6 | So blue fills the sky, reaching you from every direction. | 10 | 15.75–19.60 | 473–588 | payoff 1 |
| 7 | At sunset, the light crosses much more air. | 8 | 19.60–22.75 | 588–683 | turn 2 |
| 8 | The blue is scattered out along the way. Reds and oranges make it through. | 14 | 22.75–29.50 | 683–885 | payoff 2 + hold |

## Visual opportunities and keywords
- **The one metaphor:** none needed. The physics is already visual. Light is drawn as waves whose spacing is the wavelength, air as dots, and the journey as a sun-to-eye path. Being literal is the honest choice here.
- **The one signature move:** *the bundle unbraids*. White sunlight is a tight braid of five coloured waves. In scene 2 it fans apart into the spectrum. In scene 8 the same bundle loses its short strands one by one along the sunset path. The move is used twice and it carries both answers.
- Keywords per sentence: *blue* (1) · *white / every colour* (2) · *wave, short, long* (3) · *molecules, scatter* (4) · *five times* (5) · *every direction* (6) · *sunset, more air* (7) · *scattered out, reds and oranges* (8).

## Fact check (sources go in credits.md at delivery, never on frame)
- Rayleigh scattering by particles much smaller than the wavelength scales as 1/λ⁴ (Strutt, Lord Rayleigh, 1871; Bohren & Huffman, *Absorption and Scattering of Light by Small Particles*, 1983).
- "About five times": with blue at 450 nm and red at 680 nm, (680/450)⁴ ≈ 5.2. Using 700 nm red gives ≈ 5.9, and 400 nm violet against 700 nm red gives ≈ 9.4. "About five times" is the conservative, checkable claim. The wavelengths are stated in `storyboard.md` and on screen in scene 3.
- At the horizon, sunlight crosses roughly 38 times more air mass than at the zenith (Kasten & Young, 1989). **This is not stated on frame:** the diagram's atmosphere is exaggerated in thickness, which shrinks the drawn ratio to about 3–4×, so a number would contradict the picture. The VO says only "much more air".
- Why not violet? Sunlight carries less violet than blue, some is absorbed high up, and our eyes are less sensitive to it. This is left out for length; the script never claims the sky is the colour that scatters *most*.
