/**
 * Datos mock institucionales LatAm para el kit de dashboards.
 *
 * Realistas y no vacíos: métricas de despliegue (nodos, registros/min,
 * latencia, cobertura) sobre ciudades y sectores latinoamericanos. Se usan como
 * defaults de los componentes para que rendericen contenido out-of-the-box; los
 * consumidores pueden sobreescribir con sus propios datos.
 */

import { StatusPill } from "./StatusPill";
import type { Stat } from "./StatBar";
import type { ChartSeries } from "./chart-shared";
import type { StreamColumn, StreamRow } from "./StreamTable";
import type { AgentItem } from "./AgentList";
import type { TargetOp } from "./TargetBoard";

export const MOCK_STATS: Stat[] = [
  { value: 62, label: "Nodos activos", delta: 4 },
  { value: 111716, label: "Registros / min", delta: 12, deltaSuffix: "%" },
  { value: 25, label: "Ciudades", delta: 2 },
  {
    value: 99.95,
    label: "SLA auditado",
    suffix: "%",
    format: { minimumFractionDigits: 2, maximumFractionDigits: 2 },
  },
  { value: 54, label: "Latencia p95", suffix: " ms", delta: -8, deltaSuffix: "%" },
  { value: 8204, label: "GPU-min / día", delta: 6, deltaSuffix: "%" },
];

export const MOCK_TIME_LABELS: string[] = [
  "ENE", "FEB", "MAR", "ABR", "MAY", "JUN",
  "JUL", "AGO", "SEP", "OCT", "NOV", "DIC",
];

export const MOCK_LINE_SERIES: ChartSeries[] = [
  { name: "Bogotá", data: [42, 48, 51, 57, 63, 66, 72, 78, 81, 85, 90, 96] },
  { name: "Lima", data: [30, 33, 38, 41, 45, 52, 55, 58, 61, 67, 70, 74] },
  { name: "CDMX", data: [55, 58, 60, 64, 62, 68, 74, 79, 83, 88, 92, 99] },
];

export const MOCK_AREA_SERIES: ChartSeries[] = [
  { name: "Cobertura", data: [18, 24, 31, 39, 44, 52, 58, 63, 71, 78, 84, 91] },
  { name: "Capacidad", data: [10, 14, 19, 26, 33, 38, 47, 53, 60, 66, 73, 80] },
];

export const MOCK_STREAM_COLUMNS: StreamColumn[] = [
  { key: "ts", header: "T", width: "92px" },
  { key: "node", header: "Nodo", width: "1.4fr" },
  { key: "event", header: "Evento", width: "1.6fr" },
  { key: "status", header: "Estado", width: "118px", align: "right" },
];

export const MOCK_STREAM_ROWS: StreamRow[] = [
  {
    id: 1,
    cells: {
      ts: "09:42:11",
      node: "BOG-01",
      event: "Ingesta catastro",
      status: <StatusPill variant="active" size="xs" />,
    },
  },
  {
    id: 2,
    cells: {
      ts: "09:42:08",
      node: "LIM-03",
      event: "Sync registro civil",
      status: <StatusPill variant="active" size="xs" />,
    },
  },
  {
    id: 3,
    cells: {
      ts: "09:41:57",
      node: "MEX-02",
      event: "Reintento cola SAT",
      status: <StatusPill variant="warning" size="xs" />,
    },
  },
  {
    id: 4,
    cells: {
      ts: "09:41:40",
      node: "SCL-01",
      event: "Validación tributaria",
      status: <StatusPill variant="active" size="xs" />,
    },
  },
  {
    id: 5,
    cells: {
      ts: "09:41:22",
      node: "EZE-04",
      event: "Timeout pasarela ANSES",
      status: <StatusPill variant="error" size="xs" />,
    },
  },
  {
    id: 6,
    cells: {
      ts: "09:41:05",
      node: "BOG-02",
      event: "Snapshot programado",
      status: <StatusPill variant="idle" size="xs" />,
    },
  },
];

export const MOCK_AGENTS: AgentItem[] = [
  { id: "ag-1", name: "Ingesta · Catastro Andino", progress: 86, value: "1.2k reg/s", status: "active" },
  { id: "ag-2", name: "Sync · Registro Civil", progress: 64, value: "740 reg/s", status: "active" },
  { id: "ag-3", name: "ETL · Tributario SAT", progress: 38, value: "cola 2.1k", status: "warning" },
  { id: "ag-4", name: "Indexado · Telco Sur", progress: 92, value: "3.0k reg/s", status: "active" },
  { id: "ag-5", name: "Conciliación · Banca", progress: 12, value: "en espera", status: "idle" },
];

export const MOCK_TARGETS: TargetOp[] = [
  {
    id: "op-1",
    code: "OP NODO ANDINO",
    stage: "DESPLIEGUE",
    status: "active",
    detail: "Bogotá · sector público",
    tags: ["CATASTRO", "K8S", "RG-CO"],
  },
  {
    id: "op-2",
    code: "OP REGISTRO AUSTRAL",
    stage: "INGESTA",
    status: "active",
    detail: "Santiago · registro civil",
    tags: ["IDENTIDAD", "BATCH"],
  },
  {
    id: "op-3",
    code: "OP PASARELA PLATA",
    stage: "AUDITORÍA",
    status: "warning",
    detail: "Buenos Aires · pagos",
    tags: ["FINANZAS", "RETRY"],
  },
  {
    id: "op-4",
    code: "OP MALLA NORTE",
    stage: "PROVISIÓN",
    status: "idle",
    detail: "CDMX · telco",
    tags: ["RED", "GPU"],
  },
];

export const MOCK_SPARKLINE: number[] = [12, 14, 13, 17, 16, 21, 19, 24, 22, 27, 31, 29];
