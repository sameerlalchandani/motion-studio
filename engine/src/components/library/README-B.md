# Library B: data, diagram, geo, space

Import from the folder barrels: `components/library/data`, `/diagram`, `/geo`, `/space`. Every component reads `useStage()`; colours come from `theme.meaning` (pass a `tone`: `energy | danger | ok | cold | brand | "neutral"`). Timing props are frames so `beats.ts` can drive them. Gallery ids follow `gallery-b-<demo>-<aspect>-<theme>` (aspect `portrait|landscape`, theme `dark|light`).

## data/
| Component | For | Key props | Patterns served (real IDs) | Gallery demo |
|---|---|---|---|---|
| BarChart | ranked or periodic values; one bar called out | `data[{label,value,tone}]`, `at`, `orientation`, `highlight`, `highlightTone`, `highlightAt`, `format`, `stagger`, `barDur` (default from length via `dur()`); `barTiming()` for cue sync | U-DATA-BAR-CASCADE-GROW, U-DATA-COUNTER-LOCKED-FILL, U-COMP-ACCENT-AMONG-IDENTICALS, DIA-BAR-COUNT | `bar-chart` (vertical landscape, horizontal portrait) |
| LineChart | trends; a value that climbs or crashes | `values`, `at`, `drawDur`, `tone`, `area`, `xLabels`, `tipLabel`, `follow{zoom,anchor,until,smooth}`; `lineChartLayout` / `lineTipAt` / `lineFollowTransform` let a parent apply the same camera to a bigger group | U-CAM-RIDE-DRAW-TIP-REVEAL, U-DATA-TIP-RIDER-LABEL, U-DATA-FOLLOW-CAM-HEAD, DIA-PATH-DRAW-COMET | `line-chart` (follows tip, pulls back at 128) |
| DonutChart | share of a whole | `segments[{label,value,tone}]`, `at`, `sweepDur`, `centerValue`, `centerLabel`, `legend: right/below/none` | U-DATA-SEGMENT-BRINGS-LABEL, U-DATA-COUNTER-LOCKED-FILL | `donut-chart` |
| Counter | a figure that matters | `at`, `to`, `from`, `dur`, `mode: count/drum`, `decimals`, `prefix`, `suffix`, `size`, `tone`; `counterValue()` | U-DATA-COUNTER-WITH-SPATIAL-MOVE, TXT-LIVE-COUNTER, OBJ-DIGIT-DRUM-ROLL | `counter` |
| ProgressRing | one level/percentage | `value` 0..1, `from`, `at`, `dur`, `tone`, `label`, `center` | U-DATA-COUNTER-LOCKED-FILL, U-UI-PROGRESS-FILL-AS-CUE, U-DATA-RING-ROW-SEQUENCE | `progress-ring` |
| ComparisonSplit | A vs B with a verdict | `a`/`b {title,tone,value,rows}`, `at`, `bDelay`, `highlights[{at,side,row?}]` | U-DATA-VERDICT-TINT, U-DATA-TUG-OF-WAR, DIA-VS-SPLIT | `comparison-split` |
| KPIRow | 3–4 headline metrics | `items[{label,value,format…,tone,delta}]`, `at`, `stagger`, `columns` (auto: row on landscape, 2-col on portrait) | U-UI-METRIC-COUNT-ON-CARD, U-DATA-CARDS-THEN-METRICS, OBJ-STAGGER-POP | `kpi-row` |

Helpers (`data/util.ts`): `toneColor`, `labelPx` (26–34 px rule), `formatNumber`, `alongPolyline`, `sampleQuad`, `polyD`.

## diagram/
| Component | For | Key props | Patterns served (real IDs) | Gallery demo |
|---|---|---|---|---|
| FlowDiagram | process / pipeline | `nodes[{id,label,sub,x,y,tone,at?,w?}]` (x/y fractions), `edges[{from,to,label,route: straight/elbow,tone}]`, `at`, `flow` (travelling dashes); `flowSchedule()` exposes pop/draw frames | U-DIA-SOURCE-TO-DESTINATION-LINK, U-DIA-PATH-REVEALS-MILESTONES-ON-CONTACT, U-DIA-PACKETS-FLOW-ALONG-EDGES, DIA-NETWORK-PACKET-WIRES | `flow-diagram` |
| NetworkGraph | hub/spoke, systems, signal spread | `nodes[{id,x,y,label,tone,size}]`, `edges[[a,b]]`, `pulses[{edge:[a,b],at,tone,dur}]`, `at`, `stagger` | U-DIA-HUB-RADIAL-BRANCH-GROW, U-DIA-SIGNAL-FAN-OUT, U-COMP-HUB-AND-SATELLITES, DIA-HUB-SPOKE | `network-graph` |
| StepList | how-to, ordered steps | `steps[{title,detail}]`, `at`, `revealAt[]`, `activeAt[]`, `tone`, `doneTone` | U-TXT-ACTIVE-ITEM-LIST, U-UI-ITEMS-COMPLETE-IN-ORDER, UI-AGENT-TODO-ADVANCE | `step-list` |
| CycleDiagram | loops, feedback cycles | `stages[]`, `at`, `activeAt[]` (walks the loop), `tone`, `center` | U-DIA-CYCLE-CLOSES-ON-LAST-EDGE, U-DIA-CYCLE-STEP-TRAVELLER | `cycle-diagram` |

## geo/
| Component | For | Key props | Patterns served (real IDs) | Gallery demo |
|---|---|---|---|---|
| Timeline | history, roadmaps, sequences in time | `events[{t,label,date,at,tone}]`, `at`, `orientation`, `range`, `visibleSpan` (pans when smaller than range; edges feather), `tickEvery`, `moveDur`; `timelineMarkerAt()` | U-DATA-MILESTONE-TRACK, U-DIA-SPINE-WITH-SIDE-LABELS, U-STORY-FIXED-READ-POINT-TIMELINE, DIA-TIMELINE-AXIS | `timeline` (horizontal landscape, vertical portrait) |
| RouteMap | journeys, logistics, "from here to there" | `land` (rings of [lon,lat] or [x,y]), `outlines` (SVG d in the same coords), `coords: geo/plain`, `bounds`, `pins[{id,x,y,label,side}]`, `route[ids]`, `at`, `routeAt`, `legDur`, `bulge`, `graticule`; `fitProjection()` | U-MAP-LEADER-DOT-LINKS-REGIONS, U-DIA-PATH-REVEALS-MILESTONES-ON-CONTACT, DIA-ARC-TRANSFER | `route-map` (fictional islands) |

## space/
| Component | For | Key props | Patterns served (real IDs) | Gallery demo |
|---|---|---|---|---|
| CameraRig | 2.5D push/pull/pan/orbit/tilt over flat content | `keys[{at,dur,ease,x,y,z,tilt,orbit,roll}]`, `start`, `perspective`, `breath`; `rigAt()` / `rigTransform()` | U-CAM-DIVE-TO-DETAIL-RETURN, U-CAM-EASED-TOUR-THEN-OVERVIEW, U-CAM-CLOSE-TO-CONTEXT-PULLBACK, U-CAM-FLAT-TO-PERSPECTIVE-SWING | `camera-rig` |
| ParallaxLayers | depth from flat layers (cheap) | `layers[{depth,children,opacity}]`, `keys` (same RigKey; z = zoom %); `parallaxFor()` | U-CAM-LATERAL-TRUCK-PARALLAX, U-COMP-NESTED-FRAME-PARALLAX, CAM-TRUCK-PAN | `parallax-layers` |
| Particles | ambient dust, snow, motes | `count`, `seed`, `size`, `speed`, `direction`, `wobble`, `tone`, `opacity`, `at`, `fadeIn`, `soft`, `width/height` | FX-PARTICLE-FIELD | `particles` |
| BeatPulse | accents on music beats | `beats[]`, `mode: scale/brighten/glow`, `amount`, `attack`, `decay`, `accents[]`, `tone`; `beatEnvelope()` | U-TXT-BEAT-PUNCH-ZOOM, AUD-BEAT-GRID-SYNC | `beat-pulse` |

## Notes and limits
- Reuses `MaskRise` (TextFx) for crafted text entrances and `shadow()` (Environment) for raised cards.
- Counter drum mode rolls digit wheels without motion blur; at very fast rolls the lowest wheel reads as a blur of two digits (by design, like an odometer).
- FlowDiagram routes straight or single-elbow connectors; it does not avoid crossing nodes. Lay nodes out so connectors are clear (two elbows leaving the same side share a trunk).
- Timeline labels are single-line; long labels on dense horizontal timelines can collide (labels alternate above/below to help).
- RouteMap uses an equirectangular fit (fine for regional maps, not for world-scale accuracy). Bring your own simplified outlines; nothing is fetched.
- CameraRig needs `preserve-3d` down the tree for children with their own `translateZ`.
