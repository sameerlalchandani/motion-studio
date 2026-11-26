/**
 * Counter: a number that rolls to its value. Mono, tabular numerals, unit smaller and muted
 * (studio typography rule for numbers that matter).
 * - mode "count": the value interpolates and is re-formatted every frame.
 * - mode "drum": each digit is an odometer wheel (lower digits spin, higher digits turn over on carry).
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { useStage } from "../../../style/theme";
import { C, mix, progress, type Ease } from "../../../lib/motion";
import { formatNumber, toneColor, type NumberFormat, type SeriesTone } from "./util";

export type CounterProps = NumberFormat & {
  /** start frame */
  at: number;
  /** final value */
  to: number;
  /** starting value (default 0) */
  from?: number;
  /** frames to land (default 36) */
  dur?: number;
  ease?: Ease;
  /** "count" re-formats the value; "drum" rolls odometer digit wheels */
  mode?: "count" | "drum";
  /** font size of the digits in px (default 120 × aspect.unit) */
  size?: number;
  /** digit colour: a meaning or "neutral"; default theme.text */
  tone?: SeriesTone;
  /** prefix/suffix size relative to the digits (default 0.5) */
  unitScale?: number;
  weight?: number;
  style?: React.CSSProperties;
};

/** The value a Counter shows at `frame` (shared by charts so labels match their marks). */
export const counterValue = (frame: number, at: number, from: number, to: number, dur = 36, ease: Ease = C.land) =>
  mix(from, to, progress(frame, at, dur, ease));

const DrumDigits: React.FC<{ value: number; template: string; decimals: number; size: number }> = ({ value, template, decimals, size }) => {
  // integer stream of the value at display precision: 12.3 with 1 decimal → 123
  const scaled = Math.abs(value) * Math.pow(10, decimals);
  let k = 0; // place index from the right, counting digit slots only
  const chars = [...template].reverse().map((ch, i) => {
    // a separator hides while the digit to its left is still a hidden leading zero
    if (!/[0-9]/.test(ch)) return <span key={i} style={{ opacity: k > decimals && scaled < Math.pow(10, k) ? 0 : 1 }}>{ch}</span>;
    const place = k++;
    const unit = Math.pow(10, place);
    const whole = Math.floor(scaled / unit);
    let pos: number;
    if (place === 0) pos = (scaled % 10 + 10) % 10;
    else {
      const lower = (scaled % unit) / unit; // 0..1 progress of the lower wheels
      pos = (whole % 10) + Math.max(0, lower * 10 - 9); // turn over during the last tenth of the lower cycle
    }
    // leading zeros of the integer part stay hidden (the value hasn't reached that place yet)
    const leading = place > decimals && scaled < unit;
    return (
      <span key={i} style={{ display: "inline-block", height: size, overflow: "hidden", verticalAlign: "top", opacity: leading ? 0 : 1 }}>
        <span style={{ display: "flex", flexDirection: "column", transform: `translateY(${-pos * size}px)` }}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, j) => (
            <span key={j} style={{ height: size, lineHeight: `${size}px` }}>{d}</span>
          ))}
        </span>
      </span>
    );
  });
  return <>{chars.reverse()}</>;
};

/** A rolling number readout. Drive `at` from a beat so it lands on the spoken figure. */
export const Counter: React.FC<CounterProps> = ({
  at, to, from = 0, dur = 36, ease = C.land, mode = "count", size, tone, unitScale = 0.5, weight = 600,
  decimals = 0, prefix = "", suffix = "", group = true, style,
}) => {
  const frame = useCurrentFrame();
  const { theme, type, aspect } = useStage();
  const px = size ?? Math.round(120 * aspect.unit);
  const v = counterValue(frame, at, from, to, dur, ease);
  const color = tone ? toneColor(theme, tone) : theme.text;
  const unitStyle: React.CSSProperties = { fontSize: px * unitScale, color: theme.textMuted, fontWeight: 500, alignSelf: "baseline" };
  return (
    <div
      style={{
        display: "inline-flex", alignItems: "baseline", gap: px * 0.06, fontFamily: type.mono, fontWeight: weight, fontSize: px,
        lineHeight: 1, color, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", ...style,
      }}
    >
      {prefix ? <span style={unitStyle}>{prefix}</span> : null}
      {mode === "drum" ? (
        <span style={{ display: "inline-flex", height: px }}>
          <DrumDigits value={v} template={formatNumber(Math.max(Math.abs(to), Math.abs(from)), { decimals, group })} decimals={decimals} size={px} />
        </span>
      ) : (
        <span>{formatNumber(v, { decimals, group })}</span>
      )}
      {suffix ? <span style={unitStyle}>{suffix}</span> : null}
    </div>
  );
};
