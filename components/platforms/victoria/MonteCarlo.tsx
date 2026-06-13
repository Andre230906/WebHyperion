"use client";

/**
 * MonteCarlo — simulación de escenarios. Un "fan chart" SVG liviano muestra la
 * banda de probabilidad (rango P10–P90) y la mediana proyectada del respaldo a
 * lo largo de la recta final. Un control de escenario recalcula la banda entre
 * tres supuestos: base, favorable y conservador.
 *
 * Discurso honesto: una simulación no es un pronóstico. Es un rango de
 * escenarios posibles, recalculado con cada dato nuevo.
 *
 * SVG 2D puro (cero canvas, cero 3D). Responsivo vía viewBox + meet (sin CLS).
 * El trazado se anima al cambiar de escenario y respeta reduced-motion.
 */

import { useEffect, useId, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { BlurFade } from "@/components/cinematic/BlurFade";

const VOLT_TEXT = "#6ba4ff";

type ScenarioKey = "base" | "favorable" | "conservador";

interface Scenario {
  key: ScenarioKey;
  label: string;
  /** Probabilidad estimada de superar el umbral (titular). */
  prob: number;
  /** Rango inferior, mediana y superior por punto temporal (% de respaldo). */
  low: number[];
  mid: number[];
  high: number[];
  nota: string;
}

const LABELS = ["T-30", "T-21", "T-14", "T-7", "T-1", "T0"];

const SCENARIOS: Record<ScenarioKey, Scenario> = {
  conservador: {
    key: "conservador",
    label: "Conservador",
    prob: 38,
    low: [34, 35, 36, 36, 37, 38],
    mid: [41, 42, 43, 44, 45, 47],
    high: [48, 49, 51, 52, 54, 56],
    nota: "Supone baja participación y contacto por debajo del plan en las zonas nuevas.",
  },
  base: {
    key: "base",
    label: "Base",
    prob: 54,
    low: [38, 39, 41, 42, 44, 45],
    mid: [44, 46, 48, 49, 51, 53],
    high: [50, 53, 56, 58, 61, 63],
    nota: "Supone que la cobertura territorial sigue el plan y la escucha se mantiene estable.",
  },
  favorable: {
    key: "favorable",
    label: "Favorable",
    prob: 67,
    low: [42, 44, 46, 48, 50, 52],
    mid: [48, 51, 54, 56, 59, 61],
    high: [55, 58, 62, 65, 68, 71],
    nota: "Supone cobertura completa, participación alta y buena acogida sostenida en los temas que más importan.",
  },
};

const ORDER: ScenarioKey[] = ["conservador", "base", "favorable"];

// Geometría del viewBox.
const VB_W = 1000;
const VB_H = 380;
const PAD = { top: 18, right: 14, bottom: 30, left: 14 };
const INNER_W = VB_W - PAD.left - PAD.right;
const INNER_H = VB_H - PAD.top - PAD.bottom;
const DOMAIN: [number, number] = [28, 76];

function xAt(i: number, n: number): number {
  return PAD.left + (n <= 1 ? 0 : (i / (n - 1)) * INNER_W);
}
function yAt(v: number): number {
  const [min, max] = DOMAIN;
  const t = (v - min) / (max - min);
  return PAD.top + (1 - Math.min(1, Math.max(0, t))) * INNER_H;
}

function linePath(values: number[]): string {
  return values
    .map((v, i) => `${i === 0 ? "M" : "L"}${xAt(i, values.length).toFixed(1)} ${yAt(v).toFixed(1)}`)
    .join(" ");
}

function bandPath(low: number[], high: number[]): string {
  const n = high.length;
  const top = high.map((v, i) => `${i === 0 ? "M" : "L"}${xAt(i, n).toFixed(1)} ${yAt(v).toFixed(1)}`);
  const bottom = [...low]
    .map((v, i) => ({ v, i }))
    .reverse()
    .map(({ v, i }) => `L${xAt(i, n).toFixed(1)} ${yAt(v).toFixed(1)}`);
  return [...top, ...bottom, "Z"].join(" ");
}

const GRID_VALUES = [35, 45, 55, 65];

export function MonteCarlo() {
  const [scenario, setScenario] = useState<ScenarioKey>("base");
  const [reduce, setReduce] = useState(false);
  const uid = useId().replace(/[:]/g, "");
  const s = SCENARIOS[scenario];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduce(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section
      id="monte-carlo"
      style={{
        background: "var(--color-obsidian)",
        paddingTop: "var(--spacing-section)",
        paddingBottom: "var(--spacing-section)",
        borderTop: "1px solid var(--panel-border)",
      }}
    >
      <SectionSeam index="04" label="Simulación de escenarios" align="right" inset={7} />

      <Container style={{ marginTop: 56 }}>
        <BlurFade
          className="vic-mc-head"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 6fr) minmax(0, 5fr)",
            gap: "clamp(28px, 4vw, 72px)",
            alignItems: "end",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <Caption tone="auctoritas">§ SIMULACIÓN DE ESCENARIOS</Caption>
            <Heading level="section" tone="paper" style={{ fontSize: "clamp(32px, 4.6vw, 60px)" }}>
              Cien mil futuros, un solo rango.
            </Heading>
          </div>
          <Body size="lg" tone="mist" maxCh={50} style={{ paddingBottom: 4 }}>
            Cada hora probamos cien mil veces cómo podría terminar la elección, con
            los datos de la campaña (eso es una proyección de Monte Carlo). No dan
            una certeza: dan una banda de resultados posibles que se va cerrando a
            medida que entra información nueva.
          </Body>
        </BlurFade>

        {/* Control de escenario */}
        <div
          role="group"
          aria-label="Escenario de simulación"
          style={{
            marginTop: 40,
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          {ORDER.map((key) => {
            const active = key === scenario;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setScenario(key)}
                style={{
                  fontFamily: "var(--font-jetbrains-mono)",
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: active ? "var(--color-obsidian)" : "var(--color-paper)",
                  background: active ? VOLT_TEXT : "transparent",
                  border: `1px solid ${active ? VOLT_TEXT : "var(--panel-border)"}`,
                  borderRadius: "var(--r-pill)",
                  padding: "9px 18px",
                  cursor: "pointer",
                  transition: "background 220ms var(--ease-cine), color 220ms var(--ease-cine), border-color 220ms var(--ease-cine)",
                }}
              >
                {SCENARIOS[key].label}
              </button>
            );
          })}
        </div>

        {/* Panel: titular + fan chart */}
        <div
          className="vic-mc-grid"
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "minmax(0, 3fr) minmax(0, 9fr)",
            gap: 0,
            border: "1px solid var(--panel-border)",
            borderRadius: "var(--r-panel)",
            overflow: "hidden",
            background: "color-mix(in srgb, var(--color-graphite) 50%, var(--color-obsidian))",
          }}
        >
          {/* Titular del escenario */}
          <div
            className="vic-mc-readout"
            style={{
              padding: "32px 28px",
              borderRight: "1px solid var(--panel-border)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              justifyContent: "center",
            }}
          >
            <Caption tone="default" size="xs">
              PROBABILIDAD ESTIMADA
            </Caption>
            <span
              style={{
                fontFamily: "var(--font-instrument-sans)",
                fontSize: "clamp(48px, 6vw, 80px)",
                fontWeight: 500,
                letterSpacing: "-0.04em",
                lineHeight: 0.95,
                color: "var(--color-paper)",
                fontVariantNumeric: "tabular-nums",
                transition: `color 220ms var(--ease-cine)`,
              }}
            >
              {s.prob}
              <span style={{ fontSize: "0.5em", color: VOLT_TEXT, marginLeft: 4 }}>%</span>
            </span>
            <Caption tone="default" size="xs" style={{ lineHeight: 1.5 }}>
              ESCENARIO {s.label.toUpperCase()}
            </Caption>
            <Body size="sm" tone="mist" maxCh={36} style={{ marginTop: 4 }}>
              {s.nota}
            </Body>
          </div>

          {/* Fan chart */}
          <div style={{ padding: "24px 20px 16px", minWidth: 0 }}>
            <svg
              viewBox={`0 0 ${VB_W} ${VB_H}`}
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={`Banda de probabilidad de respaldo, escenario ${s.label}. Rango P10 a P90 y mediana proyectada de ${LABELS[0]} a ${LABELS[LABELS.length - 1]}.`}
              style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}
            >
              <defs>
                <linearGradient id={`${uid}-band`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-volt)" stopOpacity={0.26} />
                  <stop offset="100%" stopColor="var(--color-volt)" stopOpacity={0.04} />
                </linearGradient>
              </defs>

              {/* Grid horizontal */}
              {GRID_VALUES.map((v) => (
                <g key={v}>
                  <line
                    x1={PAD.left}
                    x2={VB_W - PAD.right}
                    y1={yAt(v)}
                    y2={yAt(v)}
                    stroke="var(--hairline)"
                    strokeWidth={1}
                  />
                  <text
                    x={PAD.left}
                    y={yAt(v) - 6}
                    fill="var(--color-mist)"
                    fontFamily="var(--font-jetbrains-mono)"
                    fontSize={13}
                    letterSpacing="0.08em"
                  >
                    {v}%
                  </text>
                </g>
              ))}

              {/* Banda + mediana — key fuerza replay al cambiar de escenario */}
              <g key={scenario}>
                <path
                  d={bandPath(s.low, s.high)}
                  fill={`url(#${uid}-band)`}
                  stroke="none"
                  style={
                    reduce
                      ? undefined
                      : { animation: `${uid}-fade 700ms cubic-bezier(0.2,0.85,0.25,1) both` }
                  }
                />
                {/* Bordes de la banda */}
                <path d={linePath(s.high)} fill="none" stroke="var(--color-volt)" strokeOpacity={0.45} strokeWidth={1.5} strokeDasharray="2 5" strokeLinecap="round" />
                <path d={linePath(s.low)} fill="none" stroke="var(--color-volt)" strokeOpacity={0.45} strokeWidth={1.5} strokeDasharray="2 5" strokeLinecap="round" />
                {/* Mediana */}
                <path
                  d={linePath(s.mid)}
                  fill="none"
                  stroke={VOLT_TEXT}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={reduce ? 0 : 1}
                  style={
                    reduce
                      ? undefined
                      : { animation: `${uid}-draw 1100ms cubic-bezier(0.2,0.85,0.25,1) both` }
                  }
                />
                {/* Punto final de la mediana */}
                <circle
                  cx={xAt(s.mid.length - 1, s.mid.length)}
                  cy={yAt(s.mid[s.mid.length - 1]!)}
                  r={5}
                  fill={VOLT_TEXT}
                />
              </g>

              {/* Etiquetas del eje X */}
              {LABELS.map((lbl, i) => (
                <text
                  key={lbl}
                  x={xAt(i, LABELS.length)}
                  y={VB_H - 8}
                  fill="var(--color-mist)"
                  fontFamily="var(--font-jetbrains-mono)"
                  fontSize={13}
                  letterSpacing="0.08em"
                  textAnchor={i === 0 ? "start" : i === LABELS.length - 1 ? "end" : "middle"}
                >
                  {lbl}
                </text>
              ))}
            </svg>

            {/* Leyenda */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 6, paddingLeft: 4 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                <span aria-hidden="true" style={{ width: 14, height: 3, background: VOLT_TEXT, borderRadius: 2 }} />
                <Caption tone="default" size="xs">RESULTADO MÁS PROBABLE</Caption>
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                <span aria-hidden="true" style={{ width: 14, height: 10, background: "color-mix(in srgb, var(--color-volt) 22%, transparent)", borderRadius: 2 }} />
                <Caption tone="default" size="xs">RANGO POSIBLE</Caption>
              </span>
            </div>
          </div>
        </div>

        <Caption tone="default" size="xs" style={{ display: "block", marginTop: 22, lineHeight: 1.6 }}>
          Base de cálculo: 100.000 simulaciones por hora · escalable a 57 millones.
          Una simulación no es un pronóstico.
        </Caption>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes ${uid}-draw {
            0% { stroke-dashoffset: 1; }
            100% { stroke-dashoffset: 0; }
          }
          @keyframes ${uid}-fade {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          @media (max-width: 860px) {
            .vic-mc-head { grid-template-columns: 1fr !important; align-items: start !important; }
            .vic-mc-grid { grid-template-columns: 1fr !important; }
            .vic-mc-readout { border-right: none !important; border-bottom: 1px solid var(--panel-border); }
          }
          `,
        }}
      />
    </section>
  );
}
