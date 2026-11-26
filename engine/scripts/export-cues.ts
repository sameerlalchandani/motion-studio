/**
 * Export a project's sound-design cues for the audio pipeline.
 *
 *   npx tsx scripts/export-cues.ts <slug>
 *
 * Imports src/projects/<slug>/cues.ts (must export getCues(): CueSheet), validates the
 * sheet and writes motion-studio/projects/<slug>/cues.json, which scripts/audio/mix.py reads.
 */
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { Cue, CueKind, CueSheet } from "../src/lib/cues";

const ENGINE = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STUDIO = resolve(ENGINE, "..");

// Runtime mirror of the CueKind union. `satisfies` makes tsc fail if a kind is added
// to or removed from lib/cues.ts without updating this list.
const KINDS = {
  whoosh: true,
  "swish-soft": true,
  impact: true,
  tick: true,
  "ui-tap": true,
  pop: true,
  riser: true,
  freeze: true,
  warm: true,
  shimmer: true,
  drone: true,
} satisfies Record<CueKind, true>;

const isInt = (n: unknown): n is number => typeof n === "number" && Number.isInteger(n);

const validate = (sheet: CueSheet, slug: string): string[] => {
  const errs: string[] = [];
  if (!sheet || typeof sheet !== "object") return ["getCues() did not return an object"];
  if (sheet.project !== slug) errs.push(`project is "${sheet.project}", expected "${slug}"`);
  if (!(typeof sheet.fps === "number" && sheet.fps > 0)) errs.push(`fps must be > 0 (got ${sheet.fps})`);
  if (!isInt(sheet.durationFrames) || sheet.durationFrames <= 0) errs.push(`durationFrames must be a positive integer`);
  if (!Array.isArray(sheet.cues)) return [...errs, "cues must be an array"];
  sheet.cues.forEach((c: Cue, i) => {
    const at = `cue ${i} (${c.kind} @ ${c.frame})`;
    if (!(c.kind in KINDS)) errs.push(`${at}: unknown kind`);
    if (!isInt(c.frame) || c.frame < 0 || c.frame >= sheet.durationFrames) errs.push(`${at}: frame outside 0..${sheet.durationFrames - 1}`);
    if (c.durationFrames !== undefined && (!isInt(c.durationFrames) || c.durationFrames <= 0)) errs.push(`${at}: durationFrames must be a positive integer`);
    if (c.gainDb !== undefined && !(Number.isFinite(c.gainDb) && c.gainDb <= 12 && c.gainDb >= -40)) errs.push(`${at}: gainDb must be in -40..12`);
    if (c.pan !== undefined && !(Number.isFinite(c.pan) && Math.abs(c.pan) <= 1)) errs.push(`${at}: pan must be in -1..1`);
  });
  return errs;
};

const main = async () => {
  const slug = process.argv[2];
  if (!slug) {
    console.error("usage: npx tsx scripts/export-cues.ts <slug>");
    process.exit(2);
  }
  const src = join(ENGINE, "src", "projects", slug, "cues.ts");
  if (!existsSync(src)) {
    console.error(`no cue file: ${src}`);
    process.exit(1);
  }
  const mod = (await import(pathToFileURL(src).href)) as { getCues?: () => CueSheet };
  if (typeof mod.getCues !== "function") {
    console.error(`${src} must export getCues(): CueSheet`);
    process.exit(1);
  }
  const sheet = mod.getCues();
  const errs = validate(sheet, slug);
  if (errs.length) {
    console.error(`invalid cue sheet for ${slug}:\n  ${errs.join("\n  ")}`);
    process.exit(1);
  }
  const sorted: CueSheet = { ...sheet, cues: [...sheet.cues].sort((a, b) => a.frame - b.frame) };
  const out = join(STUDIO, "projects", slug, "cues.json");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(sorted, null, 2) + "\n", "utf8");
  const counts = sorted.cues.reduce<Record<string, number>>((m, c) => ({ ...m, [c.kind]: (m[c.kind] ?? 0) + 1 }), {});
  console.log(`wrote ${out}: ${sorted.cues.length} cues, ${(sheet.durationFrames / sheet.fps).toFixed(2)} s @ ${sheet.fps} fps`);
  console.log(Object.entries(counts).map(([k, n]) => `${k}×${n}`).join("  "));
};

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
