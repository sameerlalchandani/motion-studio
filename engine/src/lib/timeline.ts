/**
 * Word-timed timeline helpers. words.json comes from scripts/align_voiceover.py and keeps
 * the approved script spelling with start/end times from the real voiceover.
 */

export type Word = { i: number; text: string; key: string; start: number; end: number; startFrame: number; endFrame: number; sentenceEnd: boolean };
export type WordsFile = { fps: number; audio: string; durationSec: number; durationFrames: number; words: Word[] };

export type Timeline = {
  words: Word[];
  /** frame the n-th occurrence (0-based) of a word starts. Throws if missing: fail fast. */
  at: (key: string, occurrence?: number) => number;
  /** frame the n-th occurrence of a word ends */
  end: (key: string, occurrence?: number) => number;
  /** word index of the n-th occurrence */
  idx: (key: string, occurrence?: number) => number;
};

const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9']/g, "");

export const makeTimeline = (wf: WordsFile): Timeline => {
  const find = (key: string, occ = 0) => {
    const k = norm(key);
    const hits = wf.words.filter((w) => w.key === k);
    if (!hits[occ]) throw new Error(`timeline: word "${key}" occurrence ${occ} not in voiceover`);
    return hits[occ];
  };
  return {
    words: wf.words,
    at: (key, occ = 0) => find(key, occ).startFrame,
    end: (key, occ = 0) => find(key, occ).endFrame,
    idx: (key, occ = 0) => find(key, occ).i,
  };
};

/** A caption phrase: a run of word indices, an optional boxed keyword and its legend colour. */
/** legend values: v1 LegendKey (red|gold|green|purple|neutral) or v2 Meaning (danger|energy|ok|cold|brand) */
export type PhraseSpec = { from: number; to: number; box?: number[]; legend?: Partial<Record<number, string>> };

/**
 * Split words into caption phrases (1–5 words, break on punctuation), unless explicit
 * phrases are given. Keywords are passed as word indices.
 */
export const autoPhrases = (words: Word[], maxWords = 4): PhraseSpec[] => {
  const out: PhraseSpec[] = [];
  let start = 0;
  words.forEach((w, i) => {
    const punct = /[.,:;!?]$/.test(w.text);
    if (punct || i - start + 1 >= maxWords || i === words.length - 1) {
      out.push({ from: start, to: i });
      start = i + 1;
    }
  });
  return out;
};
