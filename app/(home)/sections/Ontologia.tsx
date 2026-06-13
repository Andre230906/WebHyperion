"use client";

/**
 * Ontología · Sección 04 — personalidad "INSTRUMENTO CIENTÍFICO".
 *
 * La sección se lee como la lente de un aparato de precisión: costuras
 * medidas (SectionSeam asimétrico), un campo de puntos 3D simétrico de fondo
 * (DotFieldWing) que evoca un instrumento óptico, y el grafo three.js como
 * la "muestra" observada a la derecha.
 *
 * Copy reescrito a lenguaje claro: la Ontología es el cerebro que conecta
 * todos los datos de la institución. Lo demás (grafo, métricas, observer de
 * inView, fallback estático) se conserva.
 */

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Lede } from "@/components/editorial/Lede";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { Hairline } from "@/components/editorial/Hairline";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { MagneticLink } from "@/components/cinematic/MagneticLink";
import { Reveal } from "@/components/cinematic/RevealStack";

const OntologyGraph = dynamic(
  () =>
    import("@/components/scene/OntologyGraph").then((m) => ({
      default: m.OntologyGraph,
    })),
  {
    ssr: false,
    loading: () => <OntologyGraphFallback />,
  },
);

// Campo de puntos 3D de fondo (acento "instrumento óptico"). Sin SSR.
const DotFieldWing = dynamic(
  () =>
    import("@/components/scene/DotFieldWing").then((m) => ({
      default: m.DotFieldWing,
    })),
  { ssr: false },
);

export function Ontologia() {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    setPrefersReduced(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="ontologia"
      style={{
        background: "var(--color-graphite)",
        // Aire asimétrico: cabecera pesada arriba, cierre más corto abajo.
        paddingTop: "var(--pad-asym-1)",
        paddingBottom: "var(--pad-asym-2)",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid var(--panel-border)",
        borderBottom: "1px solid var(--panel-border)",
      }}
    >
      {/* Campo de puntos simétrico de fondo: el "instrumento" detrás del dato */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          opacity: 0.5,
          // Atenúa hacia los bordes para que no compita con el contenido.
          maskImage:
            "radial-gradient(120% 90% at 70% 45%, #000 35%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(120% 90% at 70% 45%, #000 35%, transparent 78%)",
        }}
      >
        <DotFieldWing />
      </div>

      {/* Costura superior asimétrica: abre la sección como una escala graduada */}
      <SectionSeam
        index="04"
        label="FUNDACIÓN · INSTRUMENTO"
        align="left"
        inset={6}
        tone="auctoritas"
        style={{ position: "relative", zIndex: 1, marginBottom: 64 }}
      />

      <Container style={{ position: "relative", zIndex: 1 }}>
        <div
          className="ontologia-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 5fr) minmax(0, 7fr)",
            gap: "5vw",
            alignItems: "center",
            minHeight: "70vh",
          }}
        >
          {/* IZQUIERDA — copy claro */}
          <Reveal
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 32,
              maxWidth: 540,
            }}
          >
            <Heading level="section" tone="paper">
              El cerebro que conecta{" "}
              <span
                className="editorial-serif"
                style={{ color: "var(--color-auctoritas)" }}
              >
                todos los datos
              </span>
              .
            </Heading>

            <Lede tone="paper" maxCh={44}>
              La Ontología es una sola capa que entiende cómo se relaciona todo:
              personas, territorios, registros y operaciones.
            </Lede>

            <Body size="base" tone="mist" maxCh={56}>
              Deja de haber datos sueltos en mil sistemas distintos. Hay un único
              mapa de la institución. Atlas, Polaris y Victoria se apoyan en esta
              base, así que un dato que entra por una plataforma lo entienden
              todas al instante. Es el lenguaje común de la casa.
            </Body>

            <div style={{ marginTop: 16 }}>
              <MagneticLink
                href="/plataformas/ontologia"
                tone="paper"
                size="md"
                aria-label="Profundizar en la Ontología Hyperion"
              >
                Ver cómo funciona la Ontología
              </MagneticLink>
            </div>
          </Reveal>

          {/* DERECHA — grafo three.js (la "muestra" observada) */}
          <Reveal
            delay={0.2}
            style={{
              position: "relative",
              aspectRatio: "1",
              width: "100%",
              maxWidth: 680,
              marginLeft: "auto",
              background: "rgba(10,9,8,0.45)",
              border: "1px solid var(--panel-border)",
            }}
          >
            {inView && !prefersReduced ? (
              <OntologyGraph />
            ) : (
              <OntologyGraphFallback />
            )}
          </Reveal>
        </div>

        {/* Métricas: la lectura precisa del instrumento */}
        <Reveal delay={0.4} style={{ marginTop: 96 }}>
          <Hairline tone="default" opacity={0.18} />
          <div
            className="onto-metrics"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 32,
              paddingTop: 32,
            }}
          >
            <MetricCell label="NODOS" value="5,000,000" />
            <MetricCell label="RELACIONES" value="30,000,000" />
            <MetricCell label="K-VECINOS" value="3" />
            <MetricCell label="DISTRIBUCIÓN" value="FIBONACCI · φ" />
          </div>
        </Reveal>
      </Container>

      {/* Sin costura inferior: la abre el seam superior de la sección
          siguiente (evita costuras duplicadas en la transición). */}

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .ontologia-grid { grid-template-columns: 1fr !important; gap: 64px !important; }
            .onto-metrics { grid-template-columns: repeat(2, 1fr) !important; gap: 24px !important; }
          }
          @media (max-width: 540px) {
            .onto-metrics { grid-template-columns: 1fr !important; }
          }
          `,
        }}
      />
    </section>
  );
}

function MetricCell({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <Caption tone="default" size="xs">
        {label}
      </Caption>
      <span
        style={{
          fontFamily: "var(--font-instrument-sans)",
          fontSize: 22,
          fontWeight: 500,
          color: "var(--color-paper)",
          letterSpacing: "-0.015em",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
      </span>
    </div>
  );
}

/** Fallback estático para SSR / reduced-motion. */
function OntologyGraphFallback() {
  const NODES = 32;
  const points = Array.from({ length: NODES }, (_, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / NODES);
    const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
    return {
      x: Math.cos(theta) * Math.sin(phi),
      y: Math.cos(phi),
    };
  });
  const edges: Array<[number, number]> = [];
  for (let i = 0; i < NODES; i++) {
    const distances = points
      .map((p, j) => ({
        j,
        d: (p.x - points[i]!.x) ** 2 + (p.y - points[i]!.y) ** 2,
      }))
      .filter((e) => e.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    for (const e of distances) {
      if (i < e.j) edges.push([i, e.j]);
    }
  }
  return (
    <svg
      viewBox="-1.2 -1.2 2.4 2.4"
      preserveAspectRatio="xMidYMid meet"
      style={{ width: "100%", height: "100%" }}
      aria-hidden="true"
    >
      <g stroke="rgba(107,138,164,0.4)" strokeWidth="0.004">
        {edges.map(([a, b], idx) => (
          <line
            key={idx}
            x1={points[a]!.x}
            y1={points[a]!.y}
            x2={points[b]!.x}
            y2={points[b]!.y}
          />
        ))}
      </g>
      <g>
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="0.03"
            fill="rgba(232,229,222,0.8)"
          />
        ))}
      </g>
    </svg>
  );
}
