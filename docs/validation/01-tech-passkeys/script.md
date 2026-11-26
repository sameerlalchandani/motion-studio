# 01 · Script (approved for test)

**Status:** approved for this validation run only (gate waived per `VALIDATION_BRIEF.md`). No voiceover exists, so nothing has been aligned.

| # | Passage (VO, verbatim) | Words | Est. start–end (s) | Frames @30 |
|---|---|---|---|---|
| P1 | Log in with a password, and you hand your secret to the website. | 13 | 0.30–3.91 | 9–117 |
| P2 | So it can be phished, or leaked. | 7 | 3.91–6.27 | 117–188 |
| P3 | A passkey is a matched pair of keys. | 8 | 6.27–8.72 | 188–262 |
| P4 | The private key stays on your phone. The website never sees it. | 12 | 8.72–12.36 | 262–371 |
| P5 | The site only keeps the public key. | 7 | 12.36–14.40 | 371–432 |
| P6 | To log in, it sends a fresh challenge. | 8 | 14.40–16.74 | 432–502 |
| P7 | Your phone signs it, after a quick face or fingerprint check. | 11 | 16.74–20.08 | 502–602 |
| P8 | The site checks the signature with the public key. A match. You're in. | 13 | 20.08–24.60 | 602–738 |
| P9 | Your secret never travelled. Nothing to phish. Nothing to leak. | 10 | 24.60–28.33 | 738–850 |

**Word count:** 89. **Estimated duration:** 29.1 s, 874 frames (0.3 s lead-in, 0.8 s tail). That is about 3.1 words/s overall.

**Timing basis: estimated (no VO).** Each word gets 0.12 s + 0.032 s per letter, which averages ~0.26 s a word (punchy social, ~3.8 w/s while speaking). Add +0.15 s after a comma and +0.30 s after a full stop, plus a 0.3 s breath after P2 (the problem lands), P3 (the idea lands) and P8 (the payoff). The same function generates the estimated `words` array in `engine/src/validation/v1/words.ts`, so the captions and every beat frame in the test come from this table. When a real take exists, `align_voiceover.py` → `words.json` replaces it and every beat re-times.

## Writing notes
- Hook (P1–P2): name the viewer's own action ("log in with a password") and the flaw in it in under 6 s. No question hook, because the flaw *is* the hook.
- Every technical noun appears once, gets introduced by what it does, and keeps the same name afterwards: **private key**, **public key**, **challenge**, **signature**. No synonyms, because non-technical viewers hold on to the words.
- P4 says "the website never sees it", not "it never leaves your phone". That stays true for synced passkeys (see the accuracy notes in `brief.md`).
- P9 calls back P2's two verbs ("phished", "leaked") so the ending answers the hook word for word.
- No CTA. This is an explainer, and the payoff is the understanding.
