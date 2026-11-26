# 01 · How a passkey replaces your password: brief

## Brief as given
> Technology explainer, ~30 s, portrait-first (also landscape), for curious non-technical social viewers. Topic: "How a passkey replaces your password": your phone holds a private key that never leaves it; the website only holds a public key; logging in is your device signing a challenge, so there's nothing to phish or leak. Creative mode: Intelligent Auto. Tone: clear, confident, a little delightful.

Validation run (Training 02, phase 8). The script and storyboard gates were **waived for this test only**, by the user's pre-approval in `VALIDATION_BRIEF.md`. In a real project both are hard stops.

## Workflow
Topic → video. No voiceover exists, so all timing is **estimated (no VO)** at 3.2 words/s (punchy social), with pauses after reveals (`workflows/semantic-script.md` §timing).

## Mode
**Intelligent Auto.** The brief names no references, genre family or art direction, so the visual language comes from the meaning. The idea is a *mechanism with two parties and one object passing between them*: a challenge goes out, a signature comes back, and a match lets you in. That calls for a **persistent physical metaphor set** (phone on one side, website on the other, a wire between them) where every spoken step is one visible, countable change. "A little delightful" goes into the physical behaviour of the objects (the seal lifts and waits, the stencil hunts for the fit, then clicks), not into decoration.

## Layer choice: **both** (A grammar, B techniques)
- **Layer A** applies because this is a narrated, punchy tech explainer for social (`knowledge-base/INDEX.md`). From A we take only the grammar that helps a muted social viewer: the word-synced caption band (`CAP-WORD-BLUR-IN`, `CAP-PHRASE-CLEAR`), meaning-coloured keyword boxes (`CAP-KEYWORD-SELECT-BOX`), VO-locked cuts (`AUD-CUT-ON-PHRASE`), and its one-object-through-the-system idea (`DIA-PAYLOAD-THREAD`, `DIA-METAPHOR-SET`).
- **Layer B** supplies what A lacks for this topic: the snap-lock payoff (`U-OBJ-CONVERGE-HOLD-SNAP-LOCK`), item-into-receiver travel (`U-UI-ITEM-ABSORBED-BY-TARGET`, `U-DIA-SOURCE-TO-DESTINATION-LINK`), the alarm-colour problem beat (`U-STORY-ALARM-COLOUR-BEAT`), the scramble-decode for the challenge code (`U-TXT-SCRAMBLE-DECODE`), container state morphs (`U-UI-SINGLE-CONTAINER-STATE-MORPH`) and the recurring motif (`U-STORY-RECURRING-MOTIF`).
- **Not taken from A:** the black stage, the gold accent and blur-in stage labels. `docs/STUDIO_DIRECTION.md` overrides them (themed Environment, colour per meaning, hard-cut labels).

## Accuracy notes (go in credits, not on frame)
- "The website never sees it" is exact: the private key is never sent to the relying party. Synced passkeys (iCloud Keychain, Google Password Manager) *do* copy the private key between the user's own devices, end-to-end encrypted. The script avoids "it never leaves your phone" so it stays true for synced passkeys too.
- The face or fingerprint check is local user verification. It unlocks the key on the device, and the biometric itself is never sent anywhere.
- The challenge is a fresh random value per login. A phishing site gets a signature that is bound to its own domain and to a one-time challenge, so it can't be replayed. Credits source: W3C WebAuthn Level 2 and the FIDO Alliance passkey overview.
