"use client";

/**
 * OntologiaPage — página de producto BESPOKE de la Ontología.
 *
 * Composición (modo bespoke de PlatformShell):
 *   - Portada imponente (la pone PlatformShell)
 *   - Centerpiece: el grafo three.js (OntologyGraph, lazy ssr:false, bajo el
 *     fold, con altura reservada) precedido de su intro institucional.
 *   - 6 secciones bespoke, alternando claro/oscuro:
 *       01 QueEsOntologia (claro)  02 AntesDespues (oscuro)
 *       03 ModeloSemantico (claro) 04 Linaje (tinte graphite)
 *       05 Escala (oscuro)         06 Gobierno (claro)
 *   - Cierre + CTA (lo pone PlatformShell).
 */

import dynamic from "next/dynamic";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { Hairline } from "@/components/editorial/Hairline";
import { Reveal } from "@/components/cinematic/RevealStack";
import { PlatformShell } from "./PlatformShell";
import { type Platform } from "@/lib/content/platforms";

import { QueEsOntologia } from "./ontologia/QueEsOntologia";
import { AntesDespues } from "./ontologia/AntesDespues";
import { ModeloSemantico } from "./ontologia/ModeloSemantico";
import { Linaje } from "./ontologia/Linaje";
import { Escala } from "./ontologia/Escala";
import { Gobierno } from "./ontologia/Gobierno";

const OntologyGraph = dynamic(
  () =>
    import("@/components/scene/OntologyGraph").then((m) => ({
      default: m.OntologyGraph,
    })),
  { ssr: false },
);

interface Props {
  platform: Platform;
}

export function OntologiaPage({ platform }: Props) {
  return (
    <PlatformShell platform={platform} index={0} bespoke>
      {/* ── Centerpiece: grafo three.js ────────────────────────────────── */}
      <section
        id="grafo"
        style={{
          background: "var(--color-obsidian)",
          borderTop: "1px solid var(--panel-border)",
          paddingTop: "var(--spacing-section-sm)",
          paddingBottom: "var(--spacing-section-sm)",
        }}
      >
        <Container>
          <div
            className="ont-graph-intro"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 5fr) minmax(0, 7fr)",
              gap: "clamp(24px, 4vw, 64px)",
              alignItems: "end",
              marginBottom: 36,
            }}
          >
            <Reveal style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <Caption tone="auctoritas">§ Interfaz · Ontología</Caption>
              <Heading level="sub" tone="paper" style={{ fontSize: "clamp(26px, 3vw, 44px)" }}>
                Un solo mapa donde todo está conectado.
              </Heading>
            </Reveal>
            <Reveal delay={0.1}>
              <Body tone="mist" maxCh={64}>
                Cada punto es una cosa real: una persona, un lugar, un registro.
                Cada línea es una conexión entre dos cosas. Lo que ve abajo no es
                un dibujo: es cómo se ve una institución cuando todos sus datos
                por fin se conectan. Arrástrelo para explorarlo.
              </Body>
            </Reveal>
          </div>
          <Hairline tone="default" opacity={0.18} />
        </Container>

        {/* Grafo full-bleed con altura reservada (sin CLS) */}
        <div
          style={{
            position: "relative",
            height: "78vh",
            minHeight: 540,
            background: "var(--color-obsidian)",
            marginTop: 28,
            overflow: "hidden",
          }}
        >
          <OntologyGraph />
          <div style={{ position: "absolute", left: "var(--container-pad)", top: 24 }}>
            <Caption tone="default">5.000.000 PUNTOS</Caption>
          </div>
          <div style={{ position: "absolute", right: "var(--container-pad)", top: 24 }}>
            <Caption tone="default">30.000.000 CONEXIONES</Caption>
          </div>
          <div style={{ position: "absolute", left: "var(--container-pad)", bottom: 24 }}>
            <Caption tone="default">DISTRIBUCIÓN · FIBONACCI</Caption>
          </div>
          <div style={{ position: "absolute", right: "var(--container-pad)", bottom: 24 }}>
            <Caption tone="default">SHADER · FRESNEL · BLOOM</Caption>
          </div>
        </div>
      </section>

      {/* ── 6 secciones bespoke ────────────────────────────────────────── */}
      <QueEsOntologia />
      <AntesDespues />
      <ModeloSemantico />
      <Linaje />
      <Escala />
      <Gobierno />

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .ont-graph-intro { grid-template-columns: 1fr !important; align-items: start !important; }
          }
        `,
        }}
      />
    </PlatformShell>
  );
}
