"use client";

/**
 * Operamos — la "situation room" de la home.
 *
 * Sección oscura que muestra DÓNDE opera Hyperion en tiempo real: un mapa
 * institucional protagonista (MapLibre, vía next/dynamic ssr:false porque es
 * WebGL), un TargetBoard lateral como "tablero de despliegue" y un StatBar
 * inferior con los KPIs de la red.
 *
 * Lenguaje simple (VALUE/PROOF de voice): operamos en varios países, cada nodo
 * vive en su territorio y los datos no salen del país.
 *
 * Mobile-first: el mapa baja a ~44vh, el tablero pasa debajo y el StatBar
 * colapsa a 2 columnas. Respeta prefers-reduced-motion (BlurFade y AtlasMap ya
 * lo hacen internamente).
 */

import dynamic from "next/dynamic";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Lede } from "@/components/editorial/Lede";
import { Caption } from "@/components/editorial/Caption";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { TargetBoard, StatBar, type Stat } from "@/components/dashboard";
import { VALUE, PROOF } from "@/lib/content/voice";

// El mapa es WebGL → sólo cliente. Placeholder con el tono del panel mientras carga.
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

// KPIs de la red operacional. Mocks por defecto, sobreescribibles desde datos reales.
const OPERAMOS_STATS: Stat[] = [
  { value: 62, label: "Nodos activos", delta: 4 },
  { value: 6, label: "Países" },
  {
    value: 94.2,
    label: "Cobertura",
    suffix: "%",
    format: { maximumFractionDigits: 1 },
    delta: 3,
  },
  { value: 54, label: "Tiempo de respuesta", suffix: " ms", delta: -8, deltaSuffix: "%" },
];

export function Operamos() {
  return (
    <section
      id="operamos"
      style={{
        position: "relative",
        background: "var(--color-obsidian)",
        paddingTop: "var(--spacing-section)",
        paddingBottom: "var(--spacing-section)",
        overflow: "hidden",
      }}
    >
      {/* Costura asimétrica: índice/etiqueta a la derecha, sangrado corto a la derecha. */}
      <SectionSeam
        label="Donde operamos"
        index="06"
        align="right"
        tone="auctoritas"
        style={{ marginBottom: 56 }}
      />

      <Container>
        {/* Encabezado editorial — título claro + lede simple (lenguaje VALUE/PROOF). */}
        <BlurFade
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 22,
            marginBottom: 48,
            maxWidth: "60ch",
          }}
        >
          <Caption tone="default">§ RED OPERACIONAL · TIEMPO REAL</Caption>
          <Heading level="section" tone="paper" style={{ maxWidth: "16ch" }}>
            Donde operamos
          </Heading>
          <Lede tone="paper" maxCh={46}>
            Operamos en varios países a la vez. Cada nodo vive en su propio
            territorio: los datos no salen del país.
          </Lede>
          <Caption tone="auctoritas">
            {PROOF[0].titulo} · {PROOF[3].titulo}
          </Caption>
        </BlurFade>

        {/* Layout protagonista: mapa grande + tablero de despliegue lateral. */}
        <BlurFade delay={0.1}>
          <div
            className="op-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 8fr) minmax(0, 4fr)",
              gap: 0,
              border: "1px solid var(--panel-border)",
              borderRadius: "var(--r-panel)",
              overflow: "hidden",
              minHeight: "62vh",
            }}
          >
            {/* MAPA (a sangrado dentro del panel) */}
            <div
              className="op-map-cell"
              style={{ position: "relative", minHeight: 420 }}
            >
              <AtlasMap />
            </div>

            {/* TABLERO DE DESPLIEGUE */}
            <div
              className="op-board-cell"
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
                <Caption tone="auctoritas">TABLERO DE DESPLIEGUE</Caption>
                <Caption tone="default" size="xs">
                  EN VIVO
                </Caption>
              </div>
              <Caption
                tone="default"
                as="p"
                style={{
                  textTransform: "none",
                  letterSpacing: "0.03em",
                  fontSize: 12,
                  lineHeight: 1.7,
                  maxWidth: "38ch",
                }}
              >
                {VALUE.pilares[2].linea}
              </Caption>
              <TargetBoard />
            </div>
          </div>
        </BlurFade>

        {/* StatBar inferior: KPIs de la red. */}
        <BlurFade delay={0.15} style={{ marginTop: 24 }}>
          <div
            style={{
              border: "1px solid var(--panel-border)",
              borderRadius: "var(--r-panel)",
              background: "var(--color-obsidian)",
              padding: "28px 8px",
            }}
          >
            <StatBar stats={OPERAMOS_STATS} className="op-stats" />
          </div>
        </BlurFade>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .op-grid {
              grid-template-columns: 1fr !important;
              min-height: 0 !important;
            }
            .op-map-cell { min-height: 44vh !important; }
            .op-board-cell {
              border-left: none !important;
              border-top: 1px solid var(--panel-border) !important;
            }
            .op-stats {
              grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
              row-gap: 24px;
            }
          }
          `,
        }}
      />
    </section>
  );
}
