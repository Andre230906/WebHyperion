/**
 * Operacion247 — sección 06 de ATLAS (bespoke, fondo graphite/tint).
 *
 * Sala de situación 24/7: StatBar de KPIs de disponibilidad, LineChart de carga
 * operacional por franja horaria y AgentList de los procesos vivos del Estado.
 * Todo en DataPanels oscuros sobre una banda graphite, con un StatusPill "EN
 * LÍNEA" como indicador de la sala.
 *
 * Sin estado propio → componente de servidor (los hijos del kit son client).
 * Mobile-first: la rejilla de tableros colapsa a una columna.
 */

import { SectionBand } from "@/components/editorial/SectionBand";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import {
  DataPanel,
  StatBar,
  LineChart,
  AgentList,
  StatusPill,
  type Stat,
  type AgentItem,
  type ChartSeries,
} from "@/components/dashboard";

const OPS_STATS: Stat[] = [
  {
    value: 99.95,
    label: "Disponibilidad",
    suffix: "%",
    format: { minimumFractionDigits: 2, maximumFractionDigits: 2 },
  },
  { value: 62, label: "Servidores en línea", delta: 2 },
  { value: 54, label: "Tiempo de respuesta", suffix: " ms", delta: -8, deltaSuffix: "%" },
  { value: 1840, label: "Alertas resueltas hoy", delta: 11, deltaSuffix: "%" },
];

const OPS_LABELS = ["00", "03", "06", "09", "12", "15", "18", "21"];

const OPS_SERIES: ChartSeries[] = [
  { name: "Consultas / min", data: [620, 540, 510, 880, 1180, 1240, 1090, 760] },
  { name: "Decisiones automáticas", data: [180, 150, 140, 320, 460, 510, 430, 270] },
];

const OPS_AGENTS: AgentItem[] = [
  { id: "op-1", name: "Vigilancia · Frontera norte", progress: 88, value: "1.4k ev/s", status: "active" },
  { id: "op-2", name: "Monitoreo · Red eléctrica", progress: 72, value: "640 ev/s", status: "active" },
  { id: "op-3", name: "Alertas · Salud pública", progress: 54, value: "cola 1.2k", status: "warning" },
  { id: "op-4", name: "Despacho · Emergencias", progress: 91, value: "3.1k ev/s", status: "active" },
  { id: "op-5", name: "Conciliación · Tributaria", progress: 20, value: "en espera", status: "idle" },
];

export function Operacion247() {
  return (
    <SectionBand
      id="operacion-247"
      mode="tint"
      seamTop={{ index: "06", label: "Operación 24/7", align: "right", inset: 11 }}
    >
      {/* Encabezado */}
      <div style={{ maxWidth: "64ch", display: "flex", flexDirection: "column", gap: 20 }}>
        <Caption tone="auctoritas">§ 06 · SALA DE SITUACIÓN</Caption>
        <Heading level="section" tone="paper">
          El país no cierra. El sistema tampoco.
        </Heading>
        <Lede tone="paper" maxCh={46}>
          Un centro de control que no duerme, porque las decisiones del Estado
          tampoco.
        </Lede>
        <Body size="lg" tone="mist" maxCh={64}>
          Atlas funciona sin parar: recibe datos, vigila, avisa y decide las
          veinticuatro horas. El trabajo sube de día y baja de madrugada, pero el
          cuidado de los datos, el registro de todo y el servicio nunca cambian
          de turno.
        </Body>
      </div>

      {/* KPIs de disponibilidad */}
      <DataPanel
        title="ATLAS · SALA DE SITUACIÓN"
        tone="obsidian"
        padding="28px 8px"
        action={<StatusPill variant="active" label="EN LÍNEA" size="xs" />}
        style={{ marginTop: 40 }}
      >
        <StatBar stats={OPS_STATS} className="atlas-ops-stats" />
      </DataPanel>

      {/* Tableros: carga horaria + procesos vivos */}
      <div
        className="atlas-ops-grid"
        style={{
          marginTop: 24,
          display: "grid",
          gridTemplateColumns: "minmax(0, 8fr) minmax(0, 4fr)",
          gap: 24,
          alignItems: "stretch",
        }}
      >
        <DataPanel title="CARGA DE TRABAJO · 24H" meta="HORA LOCAL" tone="obsidian" padding={24}>
          <LineChart
            series={OPS_SERIES}
            labels={OPS_LABELS}
            height={260}
            ariaLabel="Carga operacional a lo largo de 24 horas: consultas por minuto y decisiones automáticas"
          />
        </DataPanel>

        <DataPanel title="PROCESOS EN OPERACIÓN" meta="5 ACTIVOS" tone="obsidian" padding={24}>
          <AgentList items={OPS_AGENTS} />
          <Body size="sm" tone="mist" maxCh={38} style={{ marginTop: 16 }}>
            Cada proceso informa cómo va y cuánto está moviendo. Si uno falla, la
            sala lo ve antes que el ciudadano.
          </Body>
        </DataPanel>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .atlas-ops-grid { grid-template-columns: 1fr !important; }
            .atlas-ops-stats {
              grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
              row-gap: 24px;
            }
          }
          `,
        }}
      />
    </SectionBand>
  );
}
