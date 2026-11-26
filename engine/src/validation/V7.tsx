import React from "react";
import { Composition } from "remotion";
import { ASPECTS, type VariantProps } from "../style/theme";
import { Val7FixCompound } from "./v7/Video";
import { TEST, FPS } from "./v7/beats";

const VARIANTS: VariantProps[] = [
  { aspect: "portrait", theme: "dark" },
  { aspect: "portrait", theme: "light" },
  { aspect: "landscape", theme: "dark" },
  { aspect: "landscape", theme: "light" },
];

/** Validation brief 7 (business-churn): scenes 6–7 as one test shot. val7-fixcompound-<aspect>-<theme> */
export const V7Compositions: React.FC = () => (
  <>
    {VARIANTS.map((v) => (
      <Composition key={`${v.aspect}-${v.theme}`} id={`val7-fixcompound-${v.aspect}-${v.theme}`} component={Val7FixCompound}
        durationInFrames={TEST.dur} fps={FPS} width={ASPECTS[v.aspect].W} height={ASPECTS[v.aspect].H} defaultProps={v} />
    ))}
  </>
);
