"use client";

/**
 * PanelEjecutivo — sección 4 bespoke de Polaris.
 *
 * Lo que ve un comité de dirección cuando todo está unificado: una sola
 * pantalla con riesgo, operación y finanzas, alimentada por la misma ontología.
 * Compone el kit de dashboards (StatBar + LineChart + AreaChart + Sparkline +
 * StatusPill) con datos institucionales inventados. Charts con altura fija
 * (sin CLS) y animación de entrada bajo el fold.
 *
 * Superficie "tint" (graphite) para variar respecto a las secciones oscuras
 * vecinas; los paneles conservan su contraste sobre fondo oscuro.
 */

import { Caption } from "@/components/editorial/Caption";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { SectionBand } from "@/components/editorial/SectionBand";
import { BlurFade } from "@/components/cinematic/BlurFade";
import {
  DataPanel,
  StatBar,
  LineChart,
  AreaChart,
  StatusPill,
  Sparkline,
  type Stat,
  type ChartSeries,
} from "@/components/dashboard";
import { STATUS_COLOR, type StatusVariant } from "@/components/dashboard";

const EXEC_STATS: Stat[] = [
  {
    value: 99.95,
    label: "Disponibilidad garantizada",
    suffix: "%",
    format: { minimumFractionDigits: 2, maximumFractionDigits: 2 },
  },
  { value: 18.4, label: "Margen EBITDA", suffix: "%", delta: 1.2, deltaSuffix: "pp" },
  { value: 7420, label: "Decisiones / día", delta: 9, deltaSuffix: "%" },
  { value: 42, label: "Procesos automatizados", delta: 5 },
  { value: 3, label: "Riesgos críticos", delta: -2 },
];

const MES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];

const OPERACION: ChartSeries[] = [
  { name: "Producción", data: [62, 64, 67, 70, 72, 75, 78, 80, 83, 86, 89, 92] },
  { name: "Logística", data: [48, 50, 49, 54, 57, 60, 62, 61, 66, 69, 72, 76] },
  { name: "Servicio", data: [70, 71, 73, 75, 74, 78, 80, 82, 85, 87, 90, 93] },
];

const FINANZAS: ChartSeries[] = [
  { name: "Ingresos", data: [120, 126, 131, 138, 142, 150, 158, 165, 171, 180, 188, 197] },
  { name: "Costos", data: [98, 101, 104, 108, 110, 115, 119, 123, 126, 131, 135, 140] },
];

interface RiskRow {
  id: string;
  name: string;
  status: StatusVariant;
  detail: string;
  spark: number[];
}

const RISKS: RiskRow[] = [
  { id: "liq", name: "Liquidez", status: "active", detail: "Cobertura 2.4×", spark: [20, 22, 21, 24, 26, 25, 28, 30] },
  { id: "cred", name: "Crédito de contraparte", status: "warning", detail: "1 cliente en alerta", spark: [30, 28, 31, 27, 33, 29, 26, 24] },
  { id: "op", name: "Continuidad operativa", status: "active", detail: "Sin incidentes", spark: [40, 41, 42, 43, 44, 45, 46, 48] },
  { id: "comp", name: "Cumplimiento", status: "active", detail: "Al día", spark: [50, 51, 50, 52, 53, 54, 55, 56] },
  { id: "fx", name: "Exposición cambiaria", status: "warning", detail: "Cobertura parcial", spark: [18, 22, 19, 25, 21, 27, 23, 29] },
];

export function PanelEjecutivo() {
  return (
    <SectionBand
      id="panel-ejecutivo"
      mode="tint"
      seamTop={{ index: "04", label: "Panel ejecutivo", align: "right" }}
    >
      <div
        className="pol-exec-head"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 6fr) minmax(0, 6fr)",
          gap: "5vw",
          alignItems: "end",
          marginBottom: 48,
        }}
      >
        <BlurFade>
          <Caption tone="auctoritas">§ UNA SOLA PANTALLA PARA DIRIGIR</Caption>
          <Heading
            level="section"
            tone="paper"
            style={{ maxWidth: "15ch", marginTop: 20 }}
          >
            Riesgo, operación y finanzas, juntos.
          </Heading>
        </BlurFade>
        <BlurFade delay={0.1}>
          <Lede tone="mist" maxCh={48}>
            La dirección no necesita seis informes que no coinciden. Necesita una
            sola vista, viva, donde cada número sale del mismo mapa de datos y se
            puede abrir hasta el dato que lo originó.
          </Lede>
        </BlurFade>
      </div>

      {/* KPIs ejecutivos */}
      <BlurFade delay={0.05}>
        <div
          style={{
            border: "1px solid var(--panel-border)",
            background: "var(--color-obsidian)",
            borderRadius: "var(--r-panel)",
            padding: "28px 8px",
            marginBottom: 24,
          }}
        >
          <StatBar stats={EXEC_STATS} columns={5} size="md" className="pol-exec-stats" />
        </div>
      </BlurFade>

      {/* Charts + riesgo */}
      <div
        className="pol-exec-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
          gap: 24,
          alignItems: "stretch",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 24, minWidth: 0 }}>
          <BlurFade delay={0.1} style={{ display: "flex", minWidth: 0 }}>
            <DataPanel
              title="OPERACIÓN · ÍNDICE POR UNIDAD"
              meta="12 MESES · BASE 100"
              tone="obsidian"
              style={{ width: "100%" }}
            >
              <LineChart
                series={OPERACION}
                labels={MES}
                height={220}
                ariaLabel="Índice de operación por unidad de negocio, 12 meses"
              />
            </DataPanel>
          </BlurFade>

          <BlurFade delay={0.16} style={{ display: "flex" }}>
            <DataPanel
              title="FINANZAS · INGRESOS Y COSTOS"
              meta="MM USD · 12 MESES"
              tone="obsidian"
              style={{ width: "100%" }}
            >
              <AreaChart
                series={FINANZAS}
                labels={MES}
                height={200}
                formatY={(v) => `${v}`}
                ariaLabel="Ingresos y costos en millones de dólares, 12 meses"
              />
            </DataPanel>
          </BlurFade>
        </div>

        <BlurFade delay={0.22} style={{ display: "flex" }}>
          <DataPanel
            title="RIESGO · RESUMEN"
            meta="5 INDICADORES"
            tone="obsidian"
            style={{ width: "100%" }}
            bodyStyle={{ paddingBlock: 8 }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              {RISKS.map((r) => (
                <div
                  key={r.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    rowGap: 8,
                    columnGap: 12,
                    alignItems: "center",
                    paddingBlock: 14,
                    borderBottom: "1px solid var(--hairline)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-instrument-sans)",
                      fontSize: 14,
                      fontWeight: 500,
                      letterSpacing: "-0.01em",
                      color: "var(--color-paper)",
                      lineHeight: 1.2,
                    }}
                  >
                    {r.name}
                  </span>
                  <StatusPill variant={r.status} size="xs" />
                  <Caption tone="default" size="xs">
                    {r.detail}
                  </Caption>
                  <Sparkline
                    data={r.spark}
                    width={84}
                    height={22}
                    color={STATUS_COLOR[r.status]}
                    fill
                    style={{ justifySelf: "end" }}
                  />
                </div>
              ))}
            </div>
          </DataPanel>
        </BlurFade>
      </div>

      <BlurFade delay={0.1}>
        <Body
          size="sm"
          tone="mist"
          maxCh={70}
          style={{ marginTop: 28 }}
        >
          Todo lo de arriba es el mismo mapa de datos visto de tres maneras. Un
          clic en cualquier número lleva al hecho que lo produjo: la decisión, la
          regla y su registro. Sin exportar, sin pegar a mano, sin discutir cuál
          cifra es la buena.
        </Body>
      </BlurFade>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 1080px) {
            .pol-exec-stats { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; row-gap: 24px; }
          }
          @media (max-width: 900px) {
            /* minmax(0, 1fr) impide que la pista crezca hasta el ancho medido
               del SVG del chart y desborde en móvil. */
            .pol-exec-head { grid-template-columns: minmax(0, 1fr) !important; gap: 24px !important; }
            .pol-exec-grid { grid-template-columns: minmax(0, 1fr) !important; }
          }
          @media (max-width: 560px) {
            .pol-exec-stats { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          }
          `,
        }}
      />
    </SectionBand>
  );
}
