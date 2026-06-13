/**
 * Kit de dashboards Hyperion v5 — barrel de reexportación.
 *
 * Componentes de alta fidelidad con borde/seam consistente (tokens de
 * globals.css) y animación de entrada al viewport. Consúmelos desde
 * `@/components/dashboard`.
 */

export { DataPanel } from "./DataPanel";
export { StatBar, type Stat } from "./StatBar";
export { LineChart } from "./LineChart";
export { AreaChart } from "./AreaChart";
export { StreamTable, type StreamColumn, type StreamRow } from "./StreamTable";
export { StatusPill } from "./StatusPill";
export { Sparkline } from "./Sparkline";
export { AgentList, type AgentItem } from "./AgentList";
export { TargetBoard, type TargetOp } from "./TargetBoard";

export type { ChartSeries } from "./chart-shared";
export {
  STATUS_COLOR,
  STATUS_LABEL,
  SERIES_PALETTE,
  type StatusVariant,
} from "./tokens";

export {
  MOCK_STATS,
  MOCK_TIME_LABELS,
  MOCK_LINE_SERIES,
  MOCK_AREA_SERIES,
  MOCK_STREAM_COLUMNS,
  MOCK_STREAM_ROWS,
  MOCK_AGENTS,
  MOCK_TARGETS,
  MOCK_SPARKLINE,
} from "./mock";
