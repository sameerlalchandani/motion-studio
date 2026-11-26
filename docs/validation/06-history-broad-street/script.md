# 06 · Broad Street, 1854: script (approved for test)

Status: **approved for this validation only** (the user pre-approved it; the script gate was waived for the test).
No voiceover exists. All timings are **estimated (no VO)** at ~2.6 words/s (calm documentary), plus 0.3–0.6 s breathing room after reveals and a 2.5 s final hold. Re-time from `words.json` once an ElevenLabs take exists.

## VO

> London, 1854.
>
> In ten days, more than five hundred people in Soho died of cholera.
>
> Most doctors blamed bad air.
>
> John Snow, a physician, suspected the water.
>
> He traced each death, house by house.
>
> The deaths crowded around one spot: the pump on Broad Street.
>
> On the eighth of September, its handle was removed.
>
> The outbreak was already fading.
>
> But Snow's map made the case that cholera travels in water,
>
> and it is still taught as a founding moment of epidemiology.

**Word count: 81.** At 2.6 w/s that's 31.2 s of speech; with pauses and the final hold the segment comes to **≈ 39.5 s (estimated)**.

| # | Passage | Words | Est. start–end (s) |
|---|---|---|---|
| P1 | London, 1854. | 2 | 0.0–2.6 (year settles, held) |
| P2 | In ten days, more than five hundred people in Soho died of cholera. | 13 | 2.6–8.1 |
| P3 | Most doctors blamed bad air. | 5 | 8.1–10.3 |
| P4 | John Snow, a physician, suspected the water. | 7 | 10.3–13.5 |
| P5 | He traced each death, house by house. | 7 | 13.5–16.3 |
| P6 | The deaths crowded around one spot: the pump on Broad Street. | 11 | 16.3–21.5 (+0.5 hold) |
| P7 | On the eighth of September, its handle was removed. | 9 | 21.5–25.5 |
| P8 | The outbreak was already fading. | 5 | 25.5–27.9 |
| P9 | But Snow's map made the case that cholera travels in water, | 11 | 27.9–32.2 |
| P10 | and it is still taught as a founding moment of epidemiology. | 11 | 32.2–39.5 (incl. 2.5 s hold) |

(The representative test in the engine uses test-local frames for P5–P7: 0–12.0 s ↔ global 13.5–25.5 s.)

## Fact check (sources go here and in `credits.md`, never on frame)
- **"More than five hundred … in ten days."** Snow, *On the Mode of Communication of Cholera*, 2nd ed. (1855): "upwards of five hundred fatal attacks of cholera in ten days" within 250 yards of where Cambridge Street joins Broad Street. Reproduced by the MSU John Snow Archive and UCLA's Snow site. The often-quoted totals (~600–700) cover a longer period or radius, so the script keeps Snow's own ten-day figure.
- **"Most doctors blamed bad air."** Miasma theory was the prevailing medical view in 1854. Standard historical account.
- **"He traced each death, house by house."** Snow collected death addresses from the General Register Office and walked the district. The famous dot/bar map was drawn afterwards (presented late 1854, published 1855). The script keeps the order honest: tracing → the pattern → the handle → "Snow's map made the case".
- **"Pump on Broad Street."** At the junction of Broad Street and Cambridge Street (today Broadwick St / Lexington St).
- **"On the eighth of September, its handle was removed."** Snow met the St James's parish Board of Guardians on the evening of 7 September, and the handle came off the next day (Snow, 1855; Whitehead). CDC MMWR 2004 gives 8 September as well.
- **"The outbreak was already fading."** Fatal attacks fell from 143 on 1 September to 12 on 8 September (Snow's Table 1, as corrected on UCLA's Snow site). Whitehead: "steadily on the decline for several days before the pump-handle was removed."
- **"Founding moment of epidemiology."** That's how the event is conventionally taught (CDC, LSHTM, UCLA). The script says "still taught as", not "the first ever".
- Detail kept for the picture: the brewery on Broad Street recorded no deaths among its workers (they drank the brewery's beer and water, not the pump's). The map leaves that frontage empty.

Sources consulted: UCLA Fielding SPH John Snow site (epi-snow.ph.ucla.edu, Stream 2), MSU John Snow Archive, CDC MMWR 53(34) 2004, Wikipedia "1854 Broad Street cholera outbreak" (cross-check only).
