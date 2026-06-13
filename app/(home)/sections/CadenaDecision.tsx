"use client";

/**
 * CadenaDecision — sección "Cadena de decisión"
 * (ref Palantir "Powering the Kill chain", renombrada SIN lenguaje bélico).
 *
 * Izquierda: título grande + párrafo + STEPPER horizontal con indicador
 * `[0.1] — 0.2 — 0.3` (3 pasos) y un toggle VIDEO / DETALLE. Derecha: mockup de
 * dashboard que cambia con el paso y el modo seleccionados (estado React):
 *   - DETALLE → DataPanel data-denso (StreamTable / LineChart / tabla de auditoría);
 *   - VIDEO   → esquemático cinematográfico animado del flujo de los tres pasos.
 *
 * Mobile-first: las dos columnas colapsan a una sola (stepper arriba, mockup
 * debajo) y el stepper pasa a stack vertical. Respeta reduced-motion.
 */

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { dur, easings } from "@/lib/motion";
import {
  DataPanel,
  StreamTable,
  LineChart,
  StatusPill,
  type StreamColumn,
  type StreamRow,
} from "@/components/dashboard";

const MONO = "var(--font-jetbrains-mono)";
const VOLT = "var(--color-volt)";

type Mode = "video" | "detalle";

interface Step {
  code: string;
  title: string;
  desc: string;
}

const STEPS: Step[] = [
  {
    code: "0.1",
    title: "Reunir los datos",
    desc: "Conectamos todas las fuentes de datos en un mismo mapa. Cada dato queda ordenado y se sabe de dónde viene.",
  },
  {
    code: "0.2",
    title: "Analizar dentro del país",
    desc: "La inteligencia artificial estudia ese mapa en servidores dentro del país. Ningún dato sale al extranjero.",
  },
  {
    code: "0.3",
    title: "Decidir y dejar registro",
    desc: "Cada recomendación queda firmada y guardada. Se puede revisar quién decidió qué y cuándo, con los mismos controles que usa la banca.",
  },
];

// Tabla de auditoría para el paso 0.3 (decisión firmada).
const AUDIT_COLUMNS: StreamColumn[] = [
  { key: "ts", header: "T", width: "84px" },
  { key: "dec", header: "Decisión", width: "1.6fr" },
  { key: "sig", header: "Firma", width: "1fr" },
  { key: "status", header: "Estado", width: "110px", align: "right" },
];

const AUDIT_ROWS: StreamRow[] = [
  { id: 1, cells: { ts: "11:02:14", dec: "Reasignar cuadrilla · Bogotá", sig: "a91f·v7", status: <StatusPill variant="active" size="xs" label="FIRMADA" /> } },
  { id: 2, cells: { ts: "11:01:58", dec: "Priorizar padrón · CDMX", sig: "c47b·v7", status: <StatusPill variant="active" size="xs" label="FIRMADA" /> } },
  { id: 3, cells: { ts: "11:01:30", dec: "Marcar anomalía · Lima", sig: "—", status: <StatusPill variant="warning" size="xs" label="REVISIÓN" /> } },
  { id: 4, cells: { ts: "11:00:51", dec: "Confirmar cobertura · Santiago", sig: "e02d·v6", status: <StatusPill variant="active" size="xs" label="FIRMADA" /> } },
  { id: 5, cells: { ts: "11:00:12", dec: "Reproceso lote · Buenos Aires", sig: "queued", status: <StatusPill variant="idle" size="xs" /> } },
];

export function CadenaDecision() {
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<Mode>("detalle");

  return (
    <section
      id="cadena"
      style={{
        position: "relative",
        background: "var(--color-obsidian)",
        paddingTop: "var(--spacing-section)",
        paddingBottom: "var(--spacing-section)",
        overflow: "hidden",
      }}
    >
      {/* Costura superior: proceso, sangrado a la derecha */}
      <SectionSeam
        index="02"
        label="Proceso · de dato a decisión"
        align="right"
        inset={6}
        tone="default"
        style={{ marginBottom: 64 }}
      />

      <Container>
        <div
          className="cadena-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 5fr) minmax(0, 7fr)",
            gap: "clamp(40px, 5vw, 80px)",
            alignItems: "start",
          }}
        >
          {/* Columna izquierda */}
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            <BlurFade style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <Caption tone="default">§ ARQUITECTURA DE DECISIÓN</Caption>
              <Heading level="section" tone="paper">
                Cadena de decisión
              </Heading>
              <p
                style={{
                  fontFamily: "var(--font-instrument-sans)",
                  fontSize: "clamp(15px, 1.4vw, 17px)",
                  lineHeight: 1.65,
                  letterSpacing: "-0.005em",
                  color: "var(--color-mist)",
                  maxWidth: "46ch",
                }}
              >
                Del dato en bruto a la decisión firmada, todo en un mismo flujo
                y dentro del país. Tres pasos claros: cada uno se puede ver,
                deshacer y revisar. Nada queda oculto y no dependemos de nadie
                afuera.
              </p>
            </BlurFade>

            <BlurFade delay={0.12} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {/* Indicador mono [0.1] — 0.2 — 0.3 */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                {STEPS.map((s, i) => {
                  const active = i === step;
                  return (
                    <span key={s.code} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                      {i > 0 && (
                        <span aria-hidden="true" style={{ color: "var(--color-mist)", opacity: 0.5 }}>
                          —
                        </span>
                      )}
                      <span
                        style={{
                          fontFamily: MONO,
                          fontSize: 13,
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          color: active ? VOLT : "var(--color-mist)",
                          fontVariantNumeric: "tabular-nums",
                          transition: "color 280ms var(--ease-cine)",
                        }}
                      >
                        {active ? `[${s.code}]` : s.code}
                      </span>
                    </span>
                  );
                })}
              </div>

              {/* Stepper — pasos clickeables */}
              <div className="cadena-steps" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {STEPS.map((s, i) => {
                  const active = i === step;
                  return (
                    <button
                      key={s.code}
                      type="button"
                      onClick={() => setStep(i)}
                      aria-pressed={active}
                      style={{
                        appearance: "none",
                        cursor: "pointer",
                        textAlign: "left",
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                        padding: "16px 0 16px 18px",
                        borderLeft: active
                          ? `2px solid ${VOLT}`
                          : "2px solid var(--hairline)",
                        background: "transparent",
                        transition: "border-color 280ms var(--ease-cine), opacity 280ms var(--ease-cine)",
                        opacity: active ? 1 : 0.55,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-instrument-sans)",
                          fontSize: 18,
                          fontWeight: 500,
                          letterSpacing: "-0.015em",
                          color: "var(--color-paper)",
                          lineHeight: 1.1,
                        }}
                      >
                        {s.title}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-instrument-sans)",
                          fontSize: 13.5,
                          lineHeight: 1.5,
                          color: "var(--color-mist)",
                          maxWidth: "42ch",
                          // Sólo el paso activo muestra la descripción completa.
                          maxHeight: active ? 80 : 0,
                          overflow: "hidden",
                          opacity: active ? 1 : 0,
                          transition: "max-height 360ms var(--ease-cine), opacity 280ms var(--ease-cine)",
                        }}
                      >
                        {s.desc}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Toggle VIDEO / DETALLE */}
              <div
                role="group"
                aria-label="Modo de visualización"
                style={{
                  display: "inline-flex",
                  alignSelf: "flex-start",
                  border: "1px solid var(--hairline-strong)",
                  borderRadius: "var(--r-pill)",
                  padding: 3,
                  gap: 2,
                }}
              >
                {(["video", "detalle"] as Mode[]).map((m) => {
                  const selected = m === mode;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      aria-pressed={selected}
                      style={{
                        appearance: "none",
                        cursor: "pointer",
                        fontFamily: MONO,
                        fontSize: 10.5,
                        fontWeight: 600,
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        paddingInline: 16,
                        paddingBlock: 8,
                        lineHeight: 1,
                        borderRadius: "var(--r-pill)",
                        border: "none",
                        background: selected ? VOLT : "transparent",
                        color: selected ? "var(--color-obsidian)" : "var(--color-mist)",
                        transition: "background 240ms var(--ease-cine), color 240ms var(--ease-cine)",
                      }}
                    >
                      {m === "video" ? "Video" : "Detalle"}
                    </button>
                  );
                })}
              </div>
            </BlurFade>
          </div>

          {/* Columna derecha · mockup */}
          <BlurFade delay={0.2}>
            <DataPanel
              title={`Cadena · ${STEPS[step]!.code} ${STEPS[step]!.title}`}
              meta={mode === "video" ? "ESQUEMÁTICO" : "DATOS"}
              tone="graphite"
              bodyStyle={{ minHeight: 360, display: "flex", flexDirection: "column" }}
            >
              {mode === "detalle" ? (
                <StepDetail step={step} />
              ) : (
                <StepSchematic step={step} />
              )}
            </DataPanel>
          </BlurFade>
        </div>
      </Container>

      {/* Sin costura inferior: la abre el seam superior de la sección
          siguiente (evita costuras duplicadas en la transición). */}

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 960px) {
            .cadena-grid { grid-template-columns: 1fr !important; }
          }
        `,
        }}
      />
    </section>
  );
}

// ---------------------------------------------------------------- modo DETALLE

function StepDetail({ step }: { step: number }) {
  if (step === 0) {
    return (
      <>
        <Caption tone="default" size="xs" style={{ marginBottom: 14 }}>
          ENTRADA DE DATOS EN VIVO · TODO A UN MISMO MAPA
        </Caption>
        <StreamTable loop />
      </>
    );
  }
  if (step === 1) {
    return (
      <>
        <Caption tone="default" size="xs" style={{ marginBottom: 16 }}>
          ANÁLISIS · DATOS POR MINUTO, POR CIUDAD
        </Caption>
        <LineChart height={240} formatY={(v) => `${v}k`} />
      </>
    );
  }
  return (
    <>
      <Caption tone="default" size="xs" style={{ marginBottom: 14 }}>
        REGISTRO DE DECISIONES · FIRMADO Y GUARDADO
      </Caption>
      <StreamTable columns={AUDIT_COLUMNS} rows={AUDIT_ROWS} loop />
    </>
  );
}

// ---------------------------------------------------------------- modo VIDEO (esquemático)

function StepSchematic({ step }: { step: number }) {
  const reduce = useReducedMotion();

  // Coordenadas fijas en viewBox; el SVG escala con el contenedor.
  const NODES = [70, 300, 530] as const;
  const Y = 96;
  // x del nodo activo (índice variable → garantiza number definido).
  const activeX = NODES[step] ?? NODES[2];

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 28,
        paddingBlock: 12,
      }}
    >
      <svg viewBox="0 0 600 192" width="100%" role="img" aria-label="Esquema de la cadena de decisión">
        {/* Riel base */}
        <line x1={NODES[0]} y1={Y} x2={NODES[2]} y2={Y} stroke="var(--hairline-strong)" strokeWidth={1.5} />
        {/* Riel recorrido hasta el paso activo */}
        <motion.line
          x1={NODES[0]}
          y1={Y}
          x2={activeX}
          y2={Y}
          stroke={VOLT}
          strokeWidth={2}
          strokeLinecap="round"
          animate={{ x2: activeX }}
          transition={{ duration: dur.slow, ease: easings.cine }}
        />

        {/* Pulso viajero (sólo si hay movimiento permitido) */}
        {!reduce && (
          <motion.circle
            r={4}
            cy={Y}
            fill={VOLT}
            initial={{ cx: NODES[0] }}
            animate={{ cx: [NODES[0], NODES[1], NODES[2]] }}
            transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity, repeatType: "loop" }}
            style={{ filter: "drop-shadow(0 0 6px var(--color-volt))" }}
          />
        )}

        {/* Nodos */}
        {NODES.map((x, i) => {
          const active = i === step;
          const done = i < step;
          const color = active || done ? VOLT : "var(--color-mist)";
          return (
            <g key={i}>
              {active && (
                <circle cx={x} cy={Y} r={18} fill="none" stroke={VOLT} strokeWidth={1} opacity={0.4}>
                  {!reduce && (
                    <animate attributeName="r" values="14;22;14" dur="2.4s" repeatCount="indefinite" />
                  )}
                </circle>
              )}
              <circle
                cx={x}
                cy={Y}
                r={active ? 11 : 8}
                fill={active ? VOLT : "var(--color-graphite)"}
                stroke={color}
                strokeWidth={1.5}
                style={{ transition: "all 320ms var(--ease-cine)" }}
              />
              <text
                x={x}
                y={Y + 44}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize={11}
                letterSpacing="1"
                fill={active ? "var(--color-paper)" : "var(--color-mist)"}
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {STEPS[i]!.code}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Pie del esquema: paso activo */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingInline: 4 }}>
        <span
          style={{
            fontFamily: "var(--font-instrument-sans)",
            fontSize: "clamp(20px, 2.4vw, 30px)",
            fontWeight: 500,
            letterSpacing: "-0.02em",
            color: "var(--color-paper)",
            lineHeight: 1.1,
          }}
        >
          {STEPS[step]!.title}
        </span>
        <span
          style={{
            fontFamily: "var(--font-instrument-sans)",
            fontSize: 14,
            lineHeight: 1.55,
            color: "var(--color-mist)",
            maxWidth: "52ch",
          }}
        >
          {STEPS[step]!.desc}
        </span>
      </div>
    </div>
  );
}
