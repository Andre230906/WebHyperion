"use client";

/**
 * SalaOperaciones — la sala de campaña en tiempo real (lenguaje institucional,
 * no bélico). Reúne en un solo panel la coordinación de las células de la
 * operación: territorio, voz, estrategia, datos y logística.
 *
 * Composición:
 *   - StatBar con los indicadores vivos del día.
 *   - StreamTable con la bitácora de coordinación (cursor "vivo" recorriendo
 *     los últimos eventos), con estado por fila vía StatusPill.
 *   - AgentList lateral con la carga de cada célula de la sala.
 *
 * Todo el contenido va sobre paneles oscuros (DataPanel) para mantener el
 * contraste de los datos sobre la banda graphite.
 */

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Lede } from "@/components/editorial/Lede";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { DataPanel } from "@/components/dashboard/DataPanel";
import { StatBar, type Stat } from "@/components/dashboard/StatBar";
import { StreamTable, type StreamColumn, type StreamRow } from "@/components/dashboard/StreamTable";
import { AgentList, type AgentItem } from "@/components/dashboard/AgentList";
import { StatusPill } from "@/components/dashboard/StatusPill";

const KPIS: Stat[] = [
  { value: 38000, label: "Contactos hoy", suffix: "", delta: 12, deltaSuffix: "%" },
  { value: 42000, label: "Mensajes hoy", delta: 9, deltaSuffix: "%" },
  { value: 71, label: "Cobertura territorial", suffix: " %", delta: 4, deltaSuffix: " pts" },
  { value: 60000, label: "Simulaciones / hora" },
  { value: 248, label: "Equipos en campo", delta: 6, deltaSuffix: "%" },
  { value: 99.95, label: "Disponibilidad", suffix: " %", format: { maximumFractionDigits: 2 } },
];

const CELULAS: AgentItem[] = [
  { id: "terr", name: "Coordinación de territorio", progress: 84, value: "248 equipos", status: "active" },
  { id: "voz", name: "Voces de IA", progress: 76, value: "38k contactos", status: "active" },
  { id: "estr", name: "Estrategia y análisis", progress: 62, value: "12 informes", status: "active" },
  { id: "datos", name: "Datos en el país", progress: 91, value: "en territorio", status: "active" },
  { id: "log", name: "Logística de la jornada", progress: 48, value: "preparando", status: "warning" },
  { id: "esc", name: "Escucha ciudadana", progress: 70, value: "temas vivos", status: "active" },
];

const LOG_COLUMNS: StreamColumn[] = [
  { key: "hora", header: "Hora", width: "64px" },
  { key: "region", header: "Región", width: "1.1fr" },
  { key: "evento", header: "Evento de coordinación", width: "2fr" },
  { key: "estado", header: "Estado", width: "108px", align: "right" },
];

const LOG_ROWS: StreamRow[] = [
  {
    id: 1,
    cells: {
      hora: "03:41",
      region: "Andina",
      evento: "Refuerzo de cobertura en zonas con menor contacto",
      estado: <StatusPill variant="active" label="ACTIVO" size="xs" />,
    },
  },
  {
    id: 2,
    cells: {
      hora: "03:39",
      region: "Caribe",
      evento: "Escucha: nuevo tema prioritario detectado",
      estado: <StatusPill variant="active" label="ACTIVO" size="xs" />,
    },
  },
  {
    id: 3,
    cells: {
      hora: "03:36",
      region: "Pacífico",
      evento: "Sincronización de equipos de campo con la sala",
      estado: <StatusPill variant="active" label="ACTIVO" size="xs" />,
    },
  },
  {
    id: 4,
    cells: {
      hora: "03:31",
      region: "Capital",
      evento: "Capacidad de mensajería al 92 % — vigilando saturación",
      estado: <StatusPill variant="warning" label="VIGILAR" size="xs" />,
    },
  },
  {
    id: 5,
    cells: {
      hora: "03:24",
      region: "Oriental",
      evento: "Cierre de simulación horaria · escenarios actualizados",
      estado: <StatusPill variant="idle" label="HECHO" size="xs" />,
    },
  },
  {
    id: 6,
    cells: {
      hora: "03:18",
      region: "Sur",
      evento: "Informe de territorio entregado a dirección de estrategia",
      estado: <StatusPill variant="idle" label="HECHO" size="xs" />,
    },
  },
];

export function SalaOperaciones() {
  return (
    <section
      id="sala-operaciones"
      style={{
        background: "var(--color-graphite)",
        paddingTop: "var(--spacing-section)",
        paddingBottom: "var(--spacing-section)",
        borderTop: "1px solid var(--panel-border)",
      }}
    >
      <SectionSeam index="02" label="Sala de operaciones" align="right" inset={7} />

      <Container style={{ marginTop: 56 }}>
        <BlurFade style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: "52ch" }}>
          <Caption tone="auctoritas">§ TIEMPO REAL</Caption>
          <Heading level="section" tone="paper" style={{ fontSize: "clamp(32px, 4.6vw, 60px)" }}>
            Una sola sala. Todos los equipos coordinados.
          </Heading>
          <Lede tone="mist" maxCh={56}>
            La operación de campaña no vive en hojas de cálculo sueltas. Territorio,
            voz, estrategia y datos comparten el mismo tablero y la misma
            información, actualizada al instante.
          </Lede>
        </BlurFade>

        {/* KPIs vivos */}
        <DataPanel
          title="VICTORIA · SALA EN VIVO"
          meta="03:47 · ACTUALIZA C/5s"
          tone="obsidian"
          padding={28}
          style={{ marginTop: 44 }}
        >
          <StatBar stats={KPIS} size="sm" />
        </DataPanel>

        {/* Bitácora + células */}
        <div
          className="vic-sala-grid"
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "minmax(0, 7fr) minmax(0, 4fr)",
            gap: 28,
            alignItems: "stretch",
          }}
        >
          <DataPanel
            title="REGISTRO DE COORDINACIÓN"
            meta="ÚLTIMOS EVENTOS"
            tone="obsidian"
            padding={24}
          >
            <StreamTable columns={LOG_COLUMNS} rows={LOG_ROWS} loop loopInterval={2400} />
          </DataPanel>

          <DataPanel title="EQUIPOS DE LA SALA" meta="CARGA" tone="obsidian" padding={24}>
            <AgentList items={CELULAS} />
          </DataPanel>
        </div>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .vic-sala-grid { grid-template-columns: 1fr !important; }
          }
          `,
        }}
      />
    </section>
  );
}
