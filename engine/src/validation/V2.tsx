import React from "react";
import { Composition, Sequence } from "remotion";
import type { VariantProps } from "../style/theme";
import { LighthouseFilm, SIZE } from "./v2/Lighthouse";

/**
 * Validation brief 2: "The last night of an automated lighthouse" (docs/validation/02-cinematic-lighthouse).
 * Representative test = two windows onto the film's one global timeline (v2/timeline.ts):
 *   night: global f0–120 (S1: the beam reveals "The light still turns.")
 *   dawn:  global f630–870 (S4–S5: end of the wind-down, switch-off, the handoff, calm, last line + hold)
 * Ids: val2-<scene>-<aspect>-<theme>.
 */
type WindowProps = VariantProps & { start: number };

const Window: React.FC<WindowProps> = ({ start, ...v }) => (
  <Sequence from={-start}>
    <LighthouseFilm {...v} />
  </Sequence>
);

const SCENES = [
  { id: "night", start: 0, frames: 120 },
  { id: "dawn", start: 630, frames: 240 },
];

const VARIANTS: VariantProps[] = [
  { aspect: "portrait", theme: "dark" },
  { aspect: "portrait", theme: "light" },
  { aspect: "landscape", theme: "dark" },
  { aspect: "landscape", theme: "light" },
];

export const V2Compositions: React.FC = () => (
  <>
    {SCENES.flatMap((s) =>
      VARIANTS.map((v) => (
        <Composition key={`${s.id}-${v.aspect}-${v.theme}`} id={`val2-${s.id}-${v.aspect}-${v.theme}`} component={Window}
          durationInFrames={s.frames} fps={30} {...SIZE(v.aspect)} defaultProps={{ ...v, start: s.start }} />
      )),
    )}
  </>
);
