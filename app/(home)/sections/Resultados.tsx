/**
 * Resultados · MODO LIGHT — ref ShipOS (números grandes de impacto).
 *
 * Banda clara (SectionBand mode="light": fondo bone, tinta ink) con costuras
 * ASIMÉTRICAS (SectionSeam arriba a la derecha, abajo a la izquierda).
 *
 * Estructura:
 *   1. Eyebrow "RESULTADOS" + titular claro de impacto.
 *   2. Fila de NÚMEROS GIGANTES (4 métricas): cifra enorme en ink con el
 *      símbolo/unidad en acento volt, y label mono debajo.
 *   3. Párrafo corto de impacto en lenguaje simple + dos pruebas de PROOF.
 *
 * Mobile-first: los números van a 2 columnas y luego a 1.
 */

import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { Hairline } from "@/components/editorial/Hairline";
import { SectionBand } from "@/components/editorial/SectionBand";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { PROOF } from "@/lib/content/voice";

// Tinta sobre claro.
const INK = "var(--color-ink)";
const INK_DIM = "rgba(20, 20, 15, 0.62)";

interface Metric {
  /** Cifra principal (ink). */
  value: string;
  /** Símbolo o unidad, en acento volt (opcional). */
  unit?: string;
  /** Etiqueta mono debajo. */
  label: string;
}

/**
 * Cuatro métricas de impacto. Coherentes con las pruebas (PROOF):
 * disponibilidad auditada, producción real, todo auditable y soberanía.
 */
const METRICS: Metric[] = [
  { value: "99,95", unit: "%", label: "Disponibilidad comprobada" },
  { value: "5", unit: "M+", label: "Datos conectados y en uso real" },
  { value: "100", unit: "%", label: "Decisiones firmadas y registradas" },
  { value: "0", label: "Datos que salen del país" },
];

// Dos pruebas que aterrizan el porqué (lenguaje simple).
const [PROOF_OPERACION, PROOF_AUDITABLE] = [PROOF[1], PROOF[2]];

export function Resultados() {
  return (
    <SectionBand
      mode="light"
      id="resultados"
      seamTop={{ index: "08", label: "Resultados", align: "right", inset: 10 }}
    >
      {/* Eyebrow + titular de impacto */}
      <BlurFade>
        <Caption style={{ color: "var(--color-volt)", display: "block", marginBottom: 24 }}>
          RESULTADOS
        </Caption>
      </BlurFade>

      <BlurFade delay={0.08}>
        <Heading level="section" tone="obsidian" style={{ maxWidth: "16ch", marginBottom: "clamp(56px, 7vw, 96px)" }}>
          No prometemos cifras. Las operamos todos los días.
        </Heading>
      </BlurFade>

      {/* Fila de números gigantes */}
      <div
        className="res-numbers"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: 0,
          marginBottom: "clamp(56px, 7vw, 96px)",
        }}
      >
        {METRICS.map((metric, idx) => (
          <BlurFade key={metric.label} delay={0.14 + idx * 0.08} subtle>
            <MetricCell metric={metric} first={idx === 0} />
          </BlurFade>
        ))}
      </div>

      {/* Párrafo de impacto + pruebas (PROOF) */}
      <div
        className="res-foot"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 6fr) minmax(0, 5fr)",
          gap: "clamp(40px, 5vw, 80px)",
          alignItems: "start",
        }}
      >
        <BlurFade delay={0.2}>
          <Lede tone="obsidian" maxCh={30} style={{ color: INK }}>
            Lo que ves no son metas: es lo que el sistema sostiene en producción,
            con cada decisión registrada.
          </Lede>
        </BlurFade>

        <BlurFade delay={0.26}>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[PROOF_OPERACION, PROOF_AUDITABLE].map((proof, idx) => (
              <div key={proof.titulo}>
                {idx > 0 && <Hairline tone="default" opacity={0.7} spacing={20} />}
                <Caption style={{ color: INK, display: "block", marginBottom: 8 }}>
                  {proof.titulo}
                </Caption>
                <Body size="sm" tone="obsidian" maxCh={48} style={{ color: INK_DIM }}>
                  {proof.detalle}
                </Body>
              </div>
            ))}
          </div>
        </BlurFade>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 768px) {
            .res-numbers { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; row-gap: 40px; }
            .res-foot { grid-template-columns: 1fr !important; gap: 36px !important; }
          }
          @media (max-width: 460px) {
            .res-numbers { grid-template-columns: 1fr !important; }
          }
          `,
        }}
      />
    </SectionBand>
  );
}

/* ---------- Celda de número gigante ---------- */

function MetricCell({ metric, first }: { metric: Metric; first: boolean }) {
  return (
    <div
      className="res-cell"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        paddingInline: "clamp(16px, 1.8vw, 28px)",
        // Costura vertical fina entre métricas (hairline en modo claro).
        borderLeft: first ? "none" : "1px solid var(--hairline-strong)",
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "baseline",
          fontFamily: "var(--font-instrument-sans)",
          fontSize: "clamp(48px, 7vw, 96px)",
          fontWeight: 500,
          letterSpacing: "-0.05em",
          lineHeight: 0.9,
          color: INK,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {metric.value}
        {metric.unit && (
          <span style={{ color: "var(--color-volt)", marginLeft: 2 }}>
            {metric.unit}
          </span>
        )}
      </span>
      <Caption
        style={{
          color: INK_DIM,
          textTransform: "none",
          letterSpacing: "0.04em",
          lineHeight: 1.45,
        }}
      >
        {metric.label}
      </Caption>
    </div>
  );
}
