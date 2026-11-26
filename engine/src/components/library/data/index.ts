/** Library B · data: charts, counters and metric layouts. */
export { BarChart, barTiming, type BarChartProps, type BarDatum } from "./BarChart";
export { LineChart, lineChartLayout, lineTipAt, lineTipU, lineFollowTransform, type LineChartProps, type LineFollow, type LineLayout } from "./LineChart";
export { DonutChart, type DonutChartProps, type DonutSegment } from "./DonutChart";
export { Counter, counterValue, type CounterProps } from "./Counter";
export { ProgressRing, type ProgressRingProps } from "./ProgressRing";
export { ComparisonSplit, type ComparisonSplitProps, type ComparisonSide, type ComparisonHighlight } from "./ComparisonSplit";
export { KPIRow, type KPIRowProps, type KPI } from "./KPIRow";
export { toneColor, labelPx, safeSize, formatNumber, alpha, alongPolyline, sampleQuad, polyD, type SeriesTone, type NumberFormat } from "./util";
