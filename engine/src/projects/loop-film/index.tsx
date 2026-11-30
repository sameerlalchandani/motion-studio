import React from "react";
import { Composition } from "remotion";
import { ASPECTS, type VariantProps } from "../../style/theme";
import { LoopFilm } from "./Film";
import { DURATION, FPS } from "./beats";

const VARIANTS: VariantProps[] = [
  { aspect: "portrait", theme: "dark" },
  { aspect: "portrait", theme: "light" },
  { aspect: "landscape", theme: "dark" },
  { aspect: "landscape", theme: "light" },
];

/** loop-film-<aspect>-<theme>. 3D: render with --gl=angle. */
export const LoopFilmCompositions: React.FC = () => (
  <>
    {VARIANTS.map((v) => (
      <Composition key={`${v.aspect}-${v.theme}`} id={`loop-film-${v.aspect}-${v.theme}`} component={LoopFilm}
        durationInFrames={DURATION} fps={FPS} width={ASPECTS[v.aspect].W} height={ASPECTS[v.aspect].H} defaultProps={v} />
    ))}
  </>
);
