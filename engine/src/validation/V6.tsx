import React from "react";
import { Composition } from "remotion";
import { ASPECTS, type VariantProps } from "../style/theme";
import { Val6 } from "./v6/Scene";
import { DURATION, FPS } from "./v6/beats";

const VARIANTS: VariantProps[] = [
  { aspect: "portrait", theme: "dark" },
  { aspect: "portrait", theme: "light" },
  { aspect: "landscape", theme: "dark" },
  { aspect: "landscape", theme: "light" },
];

/** Validation brief 6 (history: Broad Street, 1854): storyboard scenes 5 + 6 as one shot. val6-pump-<aspect>-<theme> */
export const V6Compositions: React.FC = () => (
  <>
    {VARIANTS.map((v) => (
      <Composition key={`${v.aspect}-${v.theme}`} id={`val6-pump-${v.aspect}-${v.theme}`} component={Val6}
        durationInFrames={DURATION} fps={FPS} width={ASPECTS[v.aspect].W} height={ASPECTS[v.aspect].H} defaultProps={v} />
    ))}
  </>
);
