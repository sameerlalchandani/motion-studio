import React from "react";
import { Composition } from "remotion";
import { ASPECTS, type VariantProps } from "../../style/theme";
import { BatteryColdV2 } from "./Video";
import { DURATION } from "./beats";

const VARIANTS: VariantProps[] = [
  { aspect: "portrait", theme: "dark" },
  { aspect: "portrait", theme: "light" },
  { aspect: "landscape", theme: "dark" },
  { aspect: "landscape", theme: "light" },
];

/** battery-cold-v2-<aspect>-<theme> */
export const BatteryColdV2Compositions: React.FC = () => (
  <>
    {VARIANTS.map((v) => (
      <Composition key={`${v.aspect}-${v.theme}`} id={`battery-cold-v2-${v.aspect}-${v.theme}`} component={BatteryColdV2}
        durationInFrames={DURATION} fps={30} width={ASPECTS[v.aspect].W} height={ASPECTS[v.aspect].H} defaultProps={v} />
    ))}
  </>
);
