# Analyst brief (one batch)

You are analysing one batch of short motion-design clips for the Training 02 pattern library. Work from `C:\Users\Sameer\Downloads\motion-studio`.

Read these before you start:
1. `reference-library/autoae/analysis/ANALYSIS_GUIDE.md`: method, honesty rules, record schema. **Follow it exactly.**
2. `reference-library/autoae/analysis/vocab.json`: the only allowed tag values (or `other:<term>`).
3. `reference-library/autoae/analysis/records/qjl8k3gr.json`: a worked example of the expected depth and tone.

Then, for **every** line of your batch file, in order:
- Skip the clip if `reference-library/autoae/analysis/records/<code>.json` already exists (that makes the batch resumable).
- Read the sheet image (`reference-library/autoae/<sheet>`). You must look at it. No record without viewing the sheet.
- If needed, run a close-up: `python -P scripts/frame_strip.py "reference-library/autoae/<video>" <start> <end> <fps> "<your scratch dir>/<code>_<start>.jpg" --crop full`, then Read the jpg. Budget: at most 1 per 5 clips.
- For metrics beyond the batch line, read `reference-library/autoae/data/<code>.json`.
- Write the record with the Write tool to `reference-library/autoae/analysis/records/<code>.json`.
- For a variant (`variant_of` is not "-"), use the short form unless its motion or structure really differs.

When the batch is done, run `python -P scripts/check_autoae_records.py <your codes...>` and fix every problem it reports. Then reply in **under 150 words**:
- records written (full / variant)
- the validator result
- up to 5 notable codes, with a few words each
- any `other:` tags you invented
- any clip you couldn't analyse, and why

Rules: never edit or move anything in `videos/`, `data/`, `frames/`, or other agents' records. Never copy a template's exact sequence into a pattern. Name patterns by technique, not by template or brand. Don't invent measurements: estimated is fine if you label it.
