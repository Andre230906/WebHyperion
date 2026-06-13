"use client";

/**
 * ConstelacionCorporativa — sección 1 bespoke de Polaris.
 *
 * El centerpiece de Polaris: la constelación corporativa 3D (StarConstellation,
 * cargada en lazy y montada sólo al entrar al viewport para no penalizar el
 * First Load JS ni provocar CLS) acompañada de una leyenda sectorial y un
 * dosier de lectura que explica, en lenguaje claro, cómo se lee la red de
 * relaciones corporativas que Polaris opera — sin revelar un solo nombre.
 */

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Caption } from "@/components/editorial/Caption";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { Number } from "@/components/editorial/Number";
import { Hairline } from "@/components/editorial/Hairline";
import { GlassPanel } from "@/components/editorial/GlassPanel";
import { SectionBand } from "@/components/editorial/SectionBand";
import { BlurFade } from "@/components/cinematic/BlurFade";
import {
  CORPORATE_NODES,
  type CorporateNode,
} from "@/components/scene/StarConstellation";

/** Constelación 3D: chunk aparte (Three.js) y sin SSR. */
const StarConstellation = dynamic(
  () =>
    import("@/components/scene/StarConstellation").then((m) => ({
      default: m.StarConstellation,
    })),
  { ssr: false },
);

/**
 * Anillos de relación. El núcleo es el primer nodo; los seis siguientes son
 * relaciones directas (primer anillo) y el resto, relaciones extendidas.
 */
type Tier = "core" | "directa" | "extendida";

function tierOf(id: string): Tier {
  const idx = CORPORATE_NODES.findIndex((n) => n.id === id);
  if (idx <= 0) return "core";
  if (idx <= 6) return "directa";
  return "extendida";
}

const TIER_LABEL: Record<Tier, string> = {
  core: "Núcleo operativo",
  directa: "Primer anillo · relación directa",
  extendida: "Segundo anillo · relación extendida",
};

const TIER_COLOR: Record<Tier, string> = {
  core: "var(--color-auctoritas)",
  directa: "var(--color-north)",
  extendida: "var(--color-paper)",
};

/**
 * Lectura institucional por nodo. Describe el TIPO de relación, nunca la
 * identidad: qué papel juega ese nodo dentro de la red operada por Polaris.
 */
const NODE_READING: Record<string, string> = {
  "POL-CORE":
    "El centro reúne el mapa único de datos de la empresa: la base sobre la que se dibujan todas las relaciones. No es una empresa: es el punto desde el que se lee toda la red.",
  N01: "Relación directa con muchísimo movimiento de dinero. Polaris cruza sus flujos con el resto de la red casi al instante.",
  N02: "Opera en varios países, con instalaciones repartidas. Sus datos de producción y consumo alimentan los cálculos de la red.",
  N03: "Empresa industrial con una cadena de producción larga. El rastro de sus plantas se suma como una capa más del mapa.",
  N04: "Infraestructura clave de comunicaciones. Aporta datos de su servicio, minuto a minuto, en todo el continente.",
  N05: "Gran cadena comercial. El total de su demanda ajusta las predicciones de toda la red.",
  N06: "Se dedica a manejar riesgo. Su exposición se mide contra toda la red, no por separado.",
  N07: "Red de transporte regional. Une orígenes y destinos de la red en una sola vista.",
  N08: "Banca privada del segundo anillo. Se ve sólo en parte, con permisos distintos para cada dato.",
  N09: "Empresa petroquímica con muchas dependencias. Sus insumos y productos cierran ciclos con relaciones del primer anillo.",
  N10: "Institución de salud de alcance nacional. Aporta capacidad sin exponer ningún dato sensible.",
  N11: "Consumo masivo en varios países. Da estabilidad a los históricos que usan las proyecciones.",
  N12: "Servicios financieros que tocan a todos. Funciona como puente entre varios anillos de la red.",
  N13: "Infraestructura clave del Estado. Relación de máxima sensibilidad, con aislamiento reforzado.",
  N14: "Relación confidencial. Está en la red y se puede revisar en la red, pero su identidad queda sellada.",
};

function readingFor(id: string): string {
  return (
    NODE_READING[id] ??
    "Relación anónima dentro de la red que opera Polaris."
  );
}

/** Monta el contenido pesado sólo cuando el bloque entra al viewport. */
function useInView<T extends HTMLElement>(rootMargin = "200px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            obs.disconnect();
            break;
          }
        }
      },
      { rootMargin },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [inView, rootMargin]);
  return { ref, inView };
}

const LEGEND: { tier: Tier; count: string }[] = [
  { tier: "core", count: "01" },
  { tier: "directa", count: "06" },
  { tier: "extendida", count: "07" },
];

export function ConstelacionCorporativa() {
  const [selected, setSelected] = useState<CorporateNode>(CORPORATE_NODES[0]!);
  const { ref: stageRef, inView } = useInView<HTMLDivElement>();
  const tier = tierOf(selected.id);

  return (
    <SectionBand
      id="constelacion-corporativa"
      mode="dark"
      seamTop={{ index: "01", label: "Constelación corporativa", align: "left" }}
    >
      {/* Intro */}
      <BlurFade subtle>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 28,
          }}
        >
          <Caption tone="auctoritas">§ INTERFAZ · RED DE RELACIONES</Caption>
          <Caption tone="default">
            POLARIS-Π · {CORPORATE_NODES.length} NODOS · {selected.id}
          </Caption>
        </div>
      </BlurFade>

      <div
        className="pol-cons-head"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
          gap: "4vw",
          alignItems: "end",
          marginBottom: 48,
        }}
      >
        <BlurFade>
          <Heading level="section" tone="paper" style={{ maxWidth: "16ch" }}>
            Una empresa no es una lista. Es una red.
          </Heading>
        </BlurFade>
        <BlurFade delay={0.1}>
          <Lede tone="mist" maxCh={44}>
            Polaris no dibuja un organigrama. Dibuja las relaciones reales entre
            áreas, clientes y operaciones, y las mantiene al día. Cada punto es
            una parte de la empresa; cada línea, una relación que se puede ver y
            revisar.
          </Lede>
        </BlurFade>
      </div>

      {/* Centerpiece: constelación 3D + dosier */}
      <div
        className="pol-cons-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
          gap: "3vw",
          alignItems: "stretch",
        }}
      >
        <BlurFade delay={0.12} style={{ display: "flex", minWidth: 0 }}>
          <div
            ref={stageRef}
            style={{
              position: "relative",
              width: "100%",
              minWidth: 0,
              minHeight: 540,
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(107,138,164,0.07) 0%, rgba(10,9,8,0.96) 70%)",
              border: "1px solid var(--panel-border)",
              overflow: "hidden",
            }}
          >
            {inView ? (
              <StarConstellation onSelect={setSelected} />
            ) : (
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Caption tone="default">CARGANDO CONSTELACIÓN…</Caption>
              </span>
            )}

            {/* Esquinas técnicas sobre la escena */}
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 14,
                left: 16,
                pointerEvents: "none",
              }}
            >
              <Caption tone="default" size="xs">
                PROYECCIÓN 3D · TIEMPO REAL
              </Caption>
            </span>
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: 14,
                right: 16,
                pointerEvents: "none",
              }}
            >
              <Caption tone="default" size="xs">
                PASA EL CURSOR PARA LEER UN PUNTO
              </Caption>
            </span>
          </div>
        </BlurFade>

        <BlurFade delay={0.24} style={{ display: "flex", minWidth: 0 }}>
          <GlassPanel
            tone="obsidian"
            padding={36}
            style={{
              width: "100%",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              gap: 24,
              minHeight: 540,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
              }}
            >
              <Caption tone="auctoritas">FICHA · PUNTO</Caption>
              <Caption tone="default">{selected.id}</Caption>
            </div>

            <Number
              value={selected.id.replace("-", "")}
              size="md"
              tone="paper"
              outline
              style={{ maxWidth: "100%", overflow: "hidden" }}
            />

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Heading level="sub" tone="paper">
                {selected.sector}
              </Heading>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: TIER_COLOR[tier],
                    boxShadow: `0 0 10px color-mix(in srgb, ${TIER_COLOR[tier]} 60%, transparent)`,
                  }}
                />
                <Caption tone="default">{TIER_LABEL[tier]}</Caption>
              </span>
            </div>

            <Hairline tone="default" opacity={0.18} spacing="4px" />

            <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
              <div>
                <Caption tone="default" size="xs">
                  ESCALA
                </Caption>
                <Body size="sm" tone="paper" style={{ marginTop: 6 }}>
                  {selected.scale}
                </Body>
              </div>
              <div>
                <Caption tone="default" size="xs">
                  VISIBILIDAD
                </Caption>
                <Body size="sm" tone="paper" style={{ marginTop: 6 }}>
                  Permiso por dato
                </Body>
              </div>
            </div>

            <Body size="base" tone="mist" maxCh={40}>
              {readingFor(selected.id)}
            </Body>

            <Caption
              tone="default"
              uppercase={false}
              style={{
                letterSpacing: "0.04em",
                fontSize: 12,
                lineHeight: 1.7,
                maxWidth: "36ch",
                marginTop: "auto",
              }}
            >
              La identidad de cada relación es confidencial. El mapa muestra la
              estructura —no los nombres— para que la red se pueda leer sin
              comprometer a nadie.
            </Caption>
          </GlassPanel>
        </BlurFade>
      </div>

      {/* Leyenda sectorial */}
      <BlurFade delay={0.1}>
        <div
          className="pol-cons-legend"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 0,
            marginTop: 56,
            borderTop: "1px solid var(--hairline)",
          }}
        >
          {LEGEND.map(({ tier: t, count }) => (
            <div
              key={t}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                padding: "28px 28px 28px 0",
                borderRight: "1px solid var(--hairline)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: TIER_COLOR[t],
                    boxShadow: `0 0 12px color-mix(in srgb, ${TIER_COLOR[t]} 55%, transparent)`,
                    flexShrink: 0,
                  }}
                />
                <Number value={count} size="md" tone="mist" outline />
              </div>
              <Caption tone="paper">{TIER_LABEL[t]}</Caption>
              <Body size="sm" tone="mist" maxCh={34}>
                {t === "core"
                  ? "El punto desde el que se lee todo: el mapa único de datos de la empresa."
                  : t === "directa"
                    ? "Clientes y áreas cuyos datos se cruzan de forma directa y constante."
                    : "Relaciones de segundo grado, que se ven sólo en parte según los permisos."}
              </Body>
            </div>
          ))}
        </div>
      </BlurFade>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            /* minmax(0, 1fr) evita que la pista crezca al min-content de la
               escena/dosier y desborde en pantallas estrechas. */
            .pol-cons-head { grid-template-columns: minmax(0, 1fr) !important; gap: 24px !important; }
            .pol-cons-grid { grid-template-columns: minmax(0, 1fr) !important; gap: 28px !important; }
            .pol-cons-legend { grid-template-columns: minmax(0, 1fr) !important; }
            .pol-cons-legend > div { border-right: none !important; border-bottom: 1px solid var(--hairline); padding-right: 0 !important; }
          }
          `,
        }}
      />
    </SectionBand>
  );
}
