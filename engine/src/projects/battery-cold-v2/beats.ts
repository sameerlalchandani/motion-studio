/**
 * Beat frames for battery-cold-v2. Single source for picture (Video.tsx) and sound (cues.ts):
 * every value is derived from the voiceover's word timings, so a new voice take re-times both.
 */
import wordsFile from "./words.json";
import { makeTimeline, type PhraseSpec, type WordsFile } from "../../lib/timeline";

export const wf = wordsFile as unknown as WordsFile;
export const t = makeTimeline(wf);
export const TAIL = 14; // short settle; the end state matches the payoff (no dead tail)
export const DURATION = wf.durationFrames + TAIL;

export const F = {
  open: 0,
  lose: t.at("lose"),
  cold: t.at("cold"),
  hiding: t.at("hiding"),
  dive: t.at("inside") - 8,
  cellIn: t.at("battery") - 2,
  ions: t.at("ions"),
  liquid: t.at("liquid"),
  coldWord: t.at("cold", 1),
  sluggish: t.at("sluggish"),
  voltage: t.at("voltage") - 4,
  sags: t.at("sags"),
  backToPhone: t.at("your", 1) - 6,
  lowVolt: t.at("voltage", 1),
  panics: t.at("panics"),
  twenty: t.at("twenty"),
  five: t.at("five"),
  warm: t.at("warm"),
  ionsUp: t.at("ions", 1),
  charge: t.at("charge", 1),
  back: t.at("back", 1),
  end: wf.durationFrames,
};

/** Caption phrases with meaning-coloured keyword boxes (legend = theme.meaning keys). */
export const PHRASES: PhraseSpec[] = [
  { from: 0, to: 3, box: [3], legend: { 3: "danger" } },
  { from: 4, to: 7, box: [7], legend: { 7: "cold" } },
  { from: 8, to: 10, box: [9], legend: { 9: "energy" } },
  { from: 11, to: 13 },
  { from: 14, to: 16, box: [15], legend: { 15: "energy" } },
  { from: 17, to: 19 },
  { from: 20, to: 24, box: [24], legend: { 24: "cold" } },
  { from: 25, to: 28, box: [28], legend: { 28: "danger" } },
  { from: 29, to: 31 },
  { from: 32, to: 36, box: [36], legend: { 36: "danger" } },
  { from: 37, to: 40, box: [40], legend: { 40: "danger" } },
  { from: 41, to: 44, box: [41], legend: { 41: "energy" } },
  { from: 45, to: 48, box: [46], legend: { 46: "energy" } },
  { from: 49, to: 53, box: [53], legend: { 53: "ok" } },
];
