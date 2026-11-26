import React from "react";
import { Composition } from "remotion";
import { ASPECTS, type VariantProps } from "../style/theme";
import { Val8, DURATION } from "./v8/Video";

const VARIANTS: VariantProps[] = [
  { aspect: "portrait", theme: "dark" },
  { aspect: "portrait", theme: "light" },
  { aspect: "landscape", theme: "dark" },
  { aspect: "landscape", theme: "light" },
];

/** Validation brief 8 (abstract: attention is finite): scene 3 + 4 test, val8-yesno-<aspect>-<theme>. */
export const V8Compositions: React.FC = () => (
  <>
    {VARIANTS.map((v) => (
      <Composition key={`${v.aspect}-${v.theme}`} id={`val8-yesno-${v.aspect}-${v.theme}`} component={Val8}
        durationInFrames={DURATION} fps={30} width={ASPECTS[v.aspect].W} height={ASPECTS[v.aspect].H} defaultProps={v} />
    ))}
  </>
);
