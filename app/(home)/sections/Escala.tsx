"use client";

/**
 * Escala — sección "Despliega de inmediato. Alcanza hiper escala."
 * (ref Palantir "Deploy immediately. Reach hyper scale.")
 *
 * Título centrado grande con "hiper" en volt + subtítulo mono. Debajo, dos
 * DataPanel lado a lado:
 *   - IZQ "Grid Management OS": StatBar de KPIs + AgentList de procesos vivos +
 *     StreamTable de eventos en stream.
 *   - DER "Analítica de despliegue": LineChart (throughput por ciudad) sobre
 *     AreaChart (cobertura/capacidad), ambos multiserie data-viz.
 *
 * Mobile-first: el grid 2col colapsa a una sola columna. Fondo obsidian.
 */

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Hairline } from "@/components/editorial/Hairline";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { BlurFade } from "@/components/cinematic/BlurFade";
import {
  DataPanel,
  StatBar,
  AgentList,
  StreamTable,
  LineChart,
  AreaChart,
  type Stat,
} from "@/components/dashboard";

// KPIs del "OS" — compactos para caber en panel angosto (3 columnas).
const OS_STATS: Stat[] = [
  { value: 62, label: "Nodos activos", delta: 4 },
  { value: 25, label: "Ciudades", delta: 2 },
  { value: 99.95, label: "Disponibilidad", suffix: "%", format: { minimumFractionDigits: 2, maximumFractionDigits: 2 } },
];

export function Escala() {
  return (
    <section
      id="escala"
      style={{
        position: "relative",
        background: "var(--color-obsidian)",
        paddingTop: "var(--spacing-section)",
        paddingBottom: "var(--spacing-section)",
        overflow: "hidden",
      }}
    >
      {/* Costura superior: etiqueta de "sala de control", sangrado a la derecha */}
      <SectionSeam
        index="04"
        label="Sala de control"
        align="right"
        inset={6}
        tone="default"
        style={{ marginBottom: 72 }}
      />

      <Container>
        {/* Encabezado centrado */}
        <BlurFade
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            textAlign: "center",
            marginBottom: 72,
          }}
        >
          <Caption tone="default">§ ESCALA · DE UN NODO A TODO EL PAÍS</Caption>
          <Heading
            level="section"
            tone="paper"
            style={{ maxWidth: "16ch", marginInline: "auto" }}
          >
            Empieza con poco. Crece hasta{" "}
            <span style={{ color: "var(--color-volt)" }}>todo</span> el país.
          </Heading>
          <p
            style={{
              fontFamily: "var(--font-jetbrains-mono)",
              fontSize: 13,
              letterSpacing: "0.04em",
              lineHeight: 1.7,
              color: "var(--color-mist)",
              maxWidth: "58ch",
              marginInline: "auto",
            }}
          >
            Empezamos en un solo lugar y crecemos hasta cubrir todo el país, sin
            tener que rehacer el sistema. La misma base conecta los datos, la
            inteligencia artificial y el registro de todo lo que pasa, en cada
            región. Esto es lo que se ve desde la sala de control.
          </p>
        </BlurFade>

        {/* Dos paneles lado a lado */}
        <div
          className="escala-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: 24,
            alignItems: "start",
          }}
        >
          {/* IZQUIERDA · Grid Management OS */}
          <BlurFade delay={0.1}>
            <DataPanel
              title="Sistema de control de la red"
              meta="EN VIVO · LATAM"
              style={{ height: "100%" }}
              bodyStyle={{ display: "flex", flexDirection: "column", gap: 0 }}
            >
              <StatBar stats={OS_STATS} columns={3} size="sm" />

              <Hairline tone="default" opacity={0.16} spacing={20} />

              <Caption tone="default" size="xs" style={{ marginBottom: 4 }}>
                PROCESOS ACTIVOS
              </Caption>
              <AgentList />

              <Hairline tone="default" opacity={0.16} spacing={20} />

              <Caption tone="default" size="xs" style={{ marginBottom: 12 }}>
                FLUJO DE EVENTOS
              </Caption>
              <StreamTable loop />
            </DataPanel>
          </BlurFade>

          {/* DERECHA · Analítica */}
          <BlurFade delay={0.2}>
            <DataPanel
              title="Analítica de despliegue"
              meta="2026 · YTD"
              tone="graphite"
              style={{ height: "100%" }}
              bodyStyle={{ display: "flex", flexDirection: "column", gap: 0 }}
            >
              <Caption tone="default" size="xs" style={{ marginBottom: 16 }}>
                RITMO · REGISTROS POR MINUTO, POR CIUDAD
              </Caption>
              <LineChart height={210} formatY={(v) => `${v}k`} />

              <Hairline tone="default" opacity={0.16} spacing={24} />

              <Caption tone="default" size="xs" style={{ marginBottom: 16 }}>
                COBERTURA Y CAPACIDAD · % TERRITORIO
              </Caption>
              <AreaChart height={200} formatY={(v) => `${v}%`} />
            </DataPanel>
          </BlurFade>
        </div>
      </Container>

      {/* Sin costura inferior: la abre el seam superior de la sección
          siguiente (evita costuras duplicadas en la transición). */}

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .escala-grid { grid-template-columns: 1fr !important; }
          }
        `,
        }}
      />
    </section>
  );
}
