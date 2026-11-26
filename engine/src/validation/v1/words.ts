/**
 * Validation 01 (passkeys): ESTIMATED word timeline. There is no voiceover yet, so word timings come from
 * a reading-speed model (docs/validation/01-tech-passkeys/script.md): 0.12 s + 0.032 s per letter,
 * +0.15 s after a comma, +0.30 s after a full stop, a 0.3 s breath after P2, P3 and P8, 0.3 s lead-in.
 * Output has the same shape as words.json from align_voiceover.py, so swapping in a real take is a
 * one-line change in beats.ts and every beat re-times.
 */
import type { Word, WordsFile } from "../../lib/timeline";

export const FPS = 30;

/** The approved-for-test script, one passage per entry (verbatim). */
export const PASSAGES = [
  "Log in with a password, and you hand your secret to the website.",
  "So it can be phished, or leaked.",
  "A passkey is a matched pair of keys.",
  "The private key stays on your phone. The website never sees it.",
  "The site only keeps the public key.",
  "To log in, it sends a fresh challenge.",
  "Your phone signs it, after a quick face or fingerprint check.",
  "The site checks the signature with the public key. A match. You're in.",
  "Your secret never travelled. Nothing to phish. Nothing to leak.",
] as const;

const LEAD_S = 0.3;
const TAIL_S = 0.8;
const BREATH_AFTER: Record<number, number> = { 1: 0.3, 2: 0.3, 7: 0.3 };

const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9']/g, "");
const letters = (t: string) => t.replace(/[^A-Za-z0-9']/g, "").length;

/** Build the whole piece's estimated words (0-based frames from the piece start). */
const estimate = (): { words: Word[]; passageStart: number[]; durationSec: number } => {
  let t = LEAD_S;
  const words: Word[] = [];
  const passageStart: number[] = [];
  PASSAGES.forEach((p, pi) => {
    passageStart.push(words.length);
    const parts = p.split(" ");
    parts.forEach((text, wi) => {
      const start = t;
      const end = start + 0.12 + 0.032 * letters(text);
      t = end + (text.endsWith(",") ? 0.15 : text.endsWith(".") ? 0.3 : 0);
      words.push({
        i: words.length, text, key: norm(text), start, end,
        startFrame: Math.round(start * FPS), endFrame: Math.round(end * FPS),
        sentenceEnd: /[.!?]$/.test(text) || wi === parts.length - 1,
      });
    });
    t += BREATH_AFTER[pi] ?? 0;
  });
  return { words, passageStart, durationSec: t + TAIL_S };
};

const full = estimate();

/** Whole-piece estimated timeline (89 words, ~29.1 s). */
export const FULL: WordsFile = {
  fps: FPS, audio: "", durationSec: full.durationSec, durationFrames: Math.round(full.durationSec * FPS), words: full.words,
};

/**
 * A window of the piece, re-based so the window's first frame is 0 (for a representative test).
 * Word indices are re-numbered from 0 so caption phrases can be written per window.
 */
export const windowWords = (fromPassage: number, toPassage: number, startFrame: number, endFrame: number): WordsFile => {
  const a = full.passageStart[fromPassage];
  const b = toPassage + 1 < full.passageStart.length ? full.passageStart[toPassage + 1] : full.words.length;
  const words = full.words.slice(a, b).map((w, k) => ({
    ...w, i: k, start: w.start - startFrame / FPS, end: w.end - startFrame / FPS,
    startFrame: w.startFrame - startFrame, endFrame: w.endFrame - startFrame,
  }));
  return { fps: FPS, audio: "", durationSec: (endFrame - startFrame) / FPS, durationFrames: endFrame - startFrame, words };
};
