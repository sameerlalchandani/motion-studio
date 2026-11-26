/**
 * Pilot: "Why your phone dies in the cold" — F1 dark-stage explainer, ~21 s.
 * Every event is scheduled against voiceover word frames (t.at("word")), never hand-typed seconds.
 *
 * Beats
 *  1 hook   phone flies in at 20 %, frost creeps on "lose", reading drops to 5 % on "cold"
 *  2 turn   "hiding": gold label shows the real charge still there
 *  3 dive   "Inside the battery": camera dives into the battery glyph, blur-dissolve into the cell
 *  4 mech   ions drift; "Cold … sluggish": frost tint + ions slow; "sags": voltage 3.90 → 3.40 red
 *  5 phone  pull-out to the phone; "twenty percent becomes five": counter 20 → 5 red on "five"
 *  6 payoff "Warm it back up": frost melts; "charge comes back": counter → 20 green, sheen
 *  7 loop   settles to the opening state (white 20 %), caption off
 */
import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import wordsFile from "./words.json";
import { makeTimeline, type PhraseSpec, type WordsFile } from "../../lib/timeline";
import { lerp, prog } from "../../lib/anim";
import { COLOR, LEGEND } from "../../style/tokens";
import { Ground } from "../../components/Ground";
import { Caption } from "../../components/Caption";
import { FlyIn } from "../../components/Motion";
import { Counter, counterValue, Disclosure, Footnote, Label } from "../../components/Text";
import { Camera, Scene } from "../../components/Camera";
import { Phone, PHONE } from "./Phone";
import { Cell, CELL } from "./Cell";

const wf = wordsFile as unknown as WordsFile;
const t = makeTimeline(wf);
export const TAIL_FRAMES = 24;
export const DURATION = wf.durationFrames + TAIL_FRAMES;

const PHRASES: PhraseSpec[] = [
  { from: 0, to: 3, box: [3], legend: { 3: "red" } }, // Your phone didn't lose
  { from: 4, to: 7, box: [7] }, // charge in the cold.
  { from: 8, to: 10, box: [9], legend: { 9: "gold" } }, // It's hiding it.
  { from: 11, to: 13 }, // Inside the battery,
  { from: 14, to: 16, box: [15], legend: { 15: "gold" } }, // lithium ions swim
  { from: 17, to: 19 }, // through a liquid.
  { from: 20, to: 24, box: [24] }, // Cold makes that liquid sluggish,
  { from: 25, to: 28, box: [28], legend: { 28: "red" } }, // so the voltage sags.
  { from: 29, to: 31 }, // Your phone reads
  { from: 32, to: 36, box: [36], legend: { 36: "red" } }, // the low voltage and panics:
  { from: 37, to: 40, box: [40], legend: { 40: "red" } }, // twenty percent becomes five.
  { from: 41, to: 44 }, // Warm it back up,
  { from: 45, to: 48, box: [46], legend: { 46: "gold" } }, // the ions speed up,
  { from: 49, to: 53, box: [53], legend: { 53: "green" } }, // and the charge comes back.
];

// Beat frames (all derived from the voiceover)
const F = {
  frostIn: t.at("lose"),
  dropTo5: t.at("cold"),
  hiding: t.at("hiding"),
  dive: t.at("inside") - 6,
  cellIn: t.at("battery"),
  ions: t.at("ions"),
  liquid: t.at("liquid"),
  coldIn: t.at("cold", 1),
  sluggish: t.at("sluggish"),
  sags: t.at("sags"),
  backToPhone: t.at("your", 1) - 2,
  lowVolt: t.at("voltage", 1),
  twenty: t.at("twenty"),
  five: t.at("five"),
  warm: t.at("warm"),
  ionsUp: t.at("ions", 1),
  charge: t.at("charge", 1),
  back: t.at("back", 1),
};

const red = COLOR.negative;
const green = LEGEND.green.stroke;

/** Phone reading across the whole reel (one counter, several segments). */
const percentAt = (f: number) =>
  counterValue(f, 20, [
    { at: F.dropTo5, to: 5, dur: 12, ease: "linear" }, // a live reading falling
    { at: F.backToPhone - 8, to: 20, dur: 1, ease: "linear" }, // reset off-screen (before the dissolve-in) to its real 20 %
    { at: F.twenty + 4, to: 5, dur: F.five - F.twenty - 4, ease: "expoOut" }, // lands on "five"
    { at: F.charge, to: 20, dur: F.back - F.charge + 4, ease: "expoOut" }, // lands on "back"
  ]);

const percentColor = (f: number) => {
  if (f >= F.charge) return f > F.back + 18 ? COLOR.bigNumber : green;
  if (f >= F.twenty + 4) return percentAt(f) < 10 ? red : COLOR.bigNumber;
  if (f >= F.backToPhone) return COLOR.bigNumber;
  return percentAt(f) < 10 ? red : COLOR.bigNumber;
};

const frostAt = (f: number) =>
  f < F.warm ? lerp(prog(f, F.frostIn, 24, "pullOut"), 0, 0.85) : lerp(prog(f, F.warm, 36, "inOut"), 0.85, 0);

const ionSpeed = (f: number) => {
  const slow = prog(f, F.sluggish - 6, 18, "inOut");
  return lerp(slow, 9, 1.3);
};

export const PilotVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const percent = percentAt(frame);
  const pColor = percentColor(frame);
  const frost = frostAt(frame);
  const warmGlow = frame >= F.warm ? lerp(prog(frame, F.warm, 10, "pullOut"), 0, 0.5) * (1 - prog(frame, F.warm + 40, 30, "inOut")) : 0;
  const sheen = frame >= F.back ? prog(frame, F.back, 8, "inOut") : -1;
  const volts = counterValue(frame, 3.9, [{ at: F.sags - 4, to: 3.4, dur: 18, ease: "linear" }]);
  const cellFrost = lerp(prog(frame, F.coldIn, 20, "pullOut"), 0, 0.8);

  return (
    <AbsoluteFill>
      <Ground tint="#E89A3A" tintOpacity={warmGlow} />

      {/* Beats 1–3: phone, then dive into its battery */}
      <Scene from={0} to={F.cellIn} dissolveOut>
        <Camera keys={[{ at: F.dive, dur: F.cellIn - F.dive, scale: 6, x: 0, y: -103, ease: "dive" }]}>
          <FlyIn start={0} from="bottom" distance={760} style={{ left: 0, top: 0, width: 1080, height: 1920 }}>
            <Phone percent={percent} color={pColor} frost={frost} />
          </FlyIn>
          <Label start={F.hiding + 2} x={1030} y={500} toX={650} toY={850} text="Real charge: still 20%" color={COLOR.gold[1]} align="right" />
        </Camera>
      </Scene>

      {/* Beat 4: inside the cell */}
      <Scene from={F.cellIn} to={F.backToPhone} dissolveIn dissolveOut>
        <Camera keys={[{ at: 0, dur: 0, scale: 1.35 }, { at: F.cellIn - 4, dur: 16, scale: 1, ease: "pullOut" }]}>
          <Cell frame={frame} speed={ionSpeed} frost={cellFrost} volts={volts} voltColor={frame >= F.sags ? red : COLOR.bigNumber} />
          <Label start={F.cellIn + 4} x={150} y={650} toX={CELL.x + 60} toY={CELL.y + 30} text="Anode" />
          <Label start={F.cellIn + 6} x={930} y={650} toX={CELL.x + CELL.w - 60} toY={CELL.y + 30} text="Cathode" align="right" />
          <Label start={F.liquid} x={390} y={590} toX={470} toY={CELL.y + 30} text="Liquid electrolyte" />
          <Label start={F.ions} x={150} y={1300} toX={380} toY={CELL.y + CELL.h - 60} text="Lithium ions" color={COLOR.gold[1]} />
        </Camera>
        <Disclosure start={F.cellIn + 4} text="Illustrative · not to scale" />
      </Scene>

      {/* Beats 5–7: back on the phone */}
      <Scene from={F.backToPhone} to={DURATION} dissolveIn>
        <Camera keys={[{ at: 0, dur: 0, scale: 2.2, y: -120 }, { at: F.backToPhone, dur: 12, scale: 1, y: 0, ease: "pullOut" }]}>
          <Phone percent={percent} color={pColor} frost={frost} sheen={sheen} />
        </Camera>
        {frame >= F.lowVolt && frame < F.warm + 20 ? (
          <Counter initial={3.4} segs={[]} format={(n) => `${n.toFixed(2)} V`} color={red} size={44} weight={700}
            style={{ left: 0, width: 1080, top: PHONE.cy + PHONE.h / 2 + 28, textAlign: "center", opacity: 1 - prog(frame, F.warm, 20, "linear") }} />
        ) : null}
        <Footnote start={F.warm} text="Source: Battery University, BU-502 · Discharging at low temperatures" />
      </Scene>

      <Caption words={t.words} phrases={PHRASES} />
      <Audio src={staticFile(wf.audio)} />
    </AbsoluteFill>
  );
};
