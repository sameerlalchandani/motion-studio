import React from "react";
import { Composition } from "remotion";
import { ASPECTS, type VariantProps } from "../style/theme";
import { TallyItemiseAssign } from "./v5/Scene";
import { DURATION, FPS } from "./v5/beats";

/**
 * Validation brief 5 (Tally, UI demo): representative test = storyboard scenes 3 + 4 as one shot.
 * Ids: val5-itemise-<portrait|landscape>-<dark|light>. See docs/validation/05-ui-demo-tally/.
 */
const VARIANTS: VariantProps[] = [
  { aspect: "portrait", theme: "dark" },
  { aspect: "portrait", theme: "light" },
  { aspect: "landscape", theme: "dark" },
  { aspect: "landscape", theme: "light" },
];

export const V5Compositions: React.FC = () => (
  <>
    {VARIANTS.map((v) => (
      <Composition key={`${v.aspect}-${v.theme}`} id={`val5-itemise-${v.aspect}-${v.theme}`} component={TallyItemiseAssign}
        durationInFrames={DURATION} fps={FPS} width={ASPECTS[v.aspect].W} height={ASPECTS[v.aspect].H} defaultProps={v} />
    ))}
  </>
);
