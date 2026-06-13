"use client";

/**
 * AtlasPage v6 · Bespoke — el sistema operativo para el Estado.
 *
 * Página de producto compuesta a mano (no usa el cuerpo genérico de
 * PlatformShell): se conservan la portada imponente y el cierre/CTA, y entre
 * medias se monta el CENTERPIECE (mapa MapLibre real a gran escala con su
 * tablero de despliegue + StatBar) seguido de SEIS secciones bespoke únicas:
 *
 *   01 · Territorio por capas    — lienzo SVG con toggles de capas
 *   02 · Integración de registros — diagrama de flujo animado (claro)
 *   03 · Cumplimiento y auditoría — bitácora inmutable en vivo
 *   04 · Cobertura nacional       — desglose por país + StatBar (claro)
 *   05 · Soberanía de datos       — globo de alcance + sellos
 *   06 · Operación 24/7           — sala de situación con KPIs (tint)
 *
 * El mapa es WebGL → next/dynamic ssr:false con placeholder (sin CLS). El resto
 * del 3D/canvas vive dentro de cada sección, en diferido y bajo el fold.
 */

import dynamic from "next/dynamic";
import { Container } from "@/components/ui/Container";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { Hairline } from "@/components/editorial/Hairline";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { TargetBoard, StatBar, type Stat } from "@/components/dashboard";
import { PlatformShell } from "./PlatformShell";
import { type Platform } from "@/lib/content/platforms";
import { TerritorioCapas } from "./atlas/TerritorioCapas";
import { IntegracionRegistros } from "./atlas/IntegracionRegistros";
import { CumplimientoAuditoria } from "./atlas/CumplimientoAuditoria";
import { CoberturaNacional } from "./atlas/CoberturaNacional";
import { SoberaniaDatos } from "./atlas/SoberaniaDatos";
import { Operacion247 } from "./atlas/Operacion247";

// Mapa WebGL: sólo cliente. Mientras carga, un placeholder con el tono del panel.
const AtlasMap = dynamic(
  () => import("@/components/scene/AtlasMap").then((m) => m.AtlasMap),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(107,138,164,0.06) 0%, var(--color-obsidian) 70%)",
        }}
      />
    ),
  },
);

interface Props {
  platform: Platform;
}

// KPIs de la red de despliegue (centerpiece-específicos de ATLAS).
const ATLAS_STATS: Stat[] = [
  { value: 62, label: "Servidores activos", delta: 4 },
  { value: 6, label: "Países" },
  { value: 94.2, label: "Cobertura", suffix: "%", format: { maximumFractionDigits: 1 }, delta: 3 },
  { value: 54, label: "Tiempo de respuesta", suffix: " ms", delta: -8, deltaSuffix: "%" },
];

export function AtlasPage({ platform }: Props) {
  return (
    <PlatformShell platform={platform} index={1} bespoke>
      {/* ───────────────── CENTERPIECE · mapa operacional LatAm ───────────────── */}
      <section
        id="atlas-centerpiece"
        style={{ background: "var(--color-obsidian)", padding: "var(--spacing-section-sm) 0" }}
      >
        <Container>
          <BlurFade
            subtle
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: 24,
            }}
          >
            <Caption tone="auctoritas">§ EL MAPA · TERRITORIOS</Caption>
            <Caption tone="default">ATLAS-Σ · RED EN AMÉRICA LATINA</Caption>
          </BlurFade>
          <Hairline tone="default" opacity={0.18} />
        </Container>

        {/* Layout: mapa predominante + tablero de despliegue lateral. */}
        <Container style={{ marginTop: 40 }}>
          <div
            className="atlas-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 8fr) minmax(0, 4fr)",
              gap: 0,
              border: "1px solid var(--panel-border)",
              borderRadius: "var(--r-panel)",
              overflow: "hidden",
              minHeight: "64vh",
            }}
          >
            {/* MAPA (a sangrado dentro del panel) */}
            <BlurFade
              delay={0.15}
              className="atlas-map-cell"
              style={{ position: "relative", minHeight: 480 }}
            >
              <AtlasMap />
            </BlurFade>

            {/* TABLERO DE DESPLIEGUE */}
            <BlurFade
              delay={0.3}
              className="atlas-board-cell"
              style={{
                borderLeft: "1px solid var(--panel-border)",
                background: "var(--color-obsidian)",
                padding: "28px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <Caption tone="auctoritas">DÓNDE ESTÁ FUNCIONANDO</Caption>
                <Caption tone="default" size="xs">
                  04 OPS
                </Caption>
              </div>
              <Body size="sm" tone="mist" maxCh={38}>
                Funciona país por país, en servidores propios dentro de cada
                territorio. Los datos no salen del país.
              </Body>
              <TargetBoard />
            </BlurFade>
          </div>
        </Container>

        {/* StatBar inferior: KPIs de la red. */}
        <Container style={{ marginTop: 24 }}>
          <BlurFade delay={0.2}>
            <div
              style={{
                border: "1px solid var(--panel-border)",
                borderRadius: "var(--r-panel)",
                background: "var(--color-obsidian)",
                padding: "28px 8px",
              }}
            >
              <StatBar stats={ATLAS_STATS} className="atlas-stats" />
            </div>
          </BlurFade>
        </Container>

        {/* Nota editorial institucional. */}
        <Container style={{ marginTop: 32 }}>
          <BlurFade delay={0.25}>
            <Caption
              tone="default"
              as="p"
              style={{
                textTransform: "none",
                letterSpacing: "0.04em",
                fontSize: 12,
                lineHeight: 1.7,
                maxWidth: "62ch",
              }}
            >
              Todo corre en servidores propios dentro de cada país. Cada
              decisión queda registrada y se puede revisar, y los datos se quedan
              siempre dentro del país donde se usan.
            </Caption>
          </BlurFade>
        </Container>
      </section>

      {/* ───────────────── SEIS SECCIONES BESPOKE ───────────────── */}
      <TerritorioCapas />
      <IntegracionRegistros />
      <CumplimientoAuditoria />
      <CoberturaNacional />
      <SoberaniaDatos />
      <Operacion247 />

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .atlas-grid {
              grid-template-columns: 1fr !important;
              min-height: 0 !important;
            }
            .atlas-map-cell { min-height: 44vh !important; }
            .atlas-board-cell {
              border-left: none !important;
              border-top: 1px solid var(--panel-border) !important;
            }
            .atlas-stats {
              grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
              row-gap: 24px;
            }
          }
          `,
        }}
      />
    </PlatformShell>
  );
}
