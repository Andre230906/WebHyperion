"use client";

/**
 * IntegracionRegistros — sección 02 de ATLAS (bespoke, fondo claro).
 *
 * Diagrama de flujo del Estado: los registros oficiales —catastro,
 * registraduría, aduanas, registro civil, tributario, salud— fluyen hacia un
 * nodo de INGESTA y de ahí a un SISTEMA UNIFICADO. El flujo es un SVG
 * responsivo con conectores que se DIBUJAN (stroke-dashoffset) y pulsos que
 * viajan por las trayectorias (animateMotion). Respeta prefers-reduced-motion:
 * con reducción, todo queda dibujado y estático.
 *
 * Sección clara (.section-light): tinta oscura sobre hueso, acentos dorados.
 * Mobile-first: el diagrama escala con el ancho; debajo, una franja de pasos.
 */

import { useId } from "react";
import { useReducedMotion } from "framer-motion";
import { SectionBand } from "@/components/editorial/SectionBand";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";

// ---- Geometría del diagrama (coordenadas de viewBox) ------------------------
const VB_W = 960;
const VB_H = 470;

const SRC_X = 22;
const SRC_W = 226;
const SRC_H = 50;
const SRC_TOP = 26;
const SRC_GAP = 22;

const HUB_X = 430;
const HUB_W = 96;
const HUB_TOP = 150;
const HUB_BOTTOM = 320;

const SYS_X = 690;
const SYS_W = 248;
const SYS_TOP = 168;
const SYS_H = 134;

const SOURCES = [
  { code: "CAT", name: "Catastro", note: "Predios y linderos" },
  { code: "RNEC", name: "Registraduría", note: "Identidad y censo" },
  { code: "DIAN", name: "Aduanas", note: "Comercio exterior" },
  { code: "RC", name: "Registro Civil", note: "Nacimientos y defunciones" },
  { code: "TRIB", name: "Tributario", note: "Renta y patrimonio" },
  { code: "SAL", name: "Salud", note: "Afiliación y red" },
] as const;

const HUB_CY = (HUB_TOP + HUB_BOTTOM) / 2;
const SYS_CY = SYS_TOP + SYS_H / 2;

function srcY(index: number): number {
  return SRC_TOP + index * (SRC_H + SRC_GAP);
}

const INK = "var(--color-ink)";
const GOLD = "var(--color-auctoritas)";

export function IntegracionRegistros() {
  const reduce = useReducedMotion();
  const uid = useId().replace(/[:]/g, "");

  // Trayectorias fuente → hub (curva suave hacia el centro del hub).
  const feeders = SOURCES.map((s, i) => {
    const y = srcY(i) + SRC_H / 2;
    const x1 = SRC_X + SRC_W;
    const x2 = HUB_X;
    const mx = (x1 + x2) / 2;
    return {
      id: `${uid}-feed-${i}`,
      d: `M${x1} ${y} C${mx} ${y} ${mx} ${HUB_CY} ${x2} ${HUB_CY}`,
      delay: i * 0.5,
    };
  });

  // Trayectorias hub → sistema unificado (tres líneas paralelas).
  const trunks = [HUB_CY - 26, HUB_CY, HUB_CY + 26].map((y, i) => {
    const x1 = HUB_X + HUB_W;
    const x2 = SYS_X;
    const mx = (x1 + x2) / 2;
    return {
      id: `${uid}-trunk-${i}`,
      d: `M${x1} ${y} C${mx} ${y} ${mx} ${SYS_CY} ${x2} ${SYS_CY}`,
      delay: 1.4 + i * 0.4,
    };
  });

  return (
    <SectionBand
      id="integracion-registros"
      mode="light"
      seamTop={{ index: "02", label: "Integración de registros", align: "right", inset: 10 }}
    >
      {/* Encabezado */}
      <div style={{ maxWidth: "64ch", display: "flex", flexDirection: "column", gap: 20 }}>
        <Caption tone="auctoritas">§ 02 · TODO EN UN SOLO LUGAR</Caption>
        <Heading level="section" tone="obsidian">
          Cada registro del Estado, en un solo flujo.
        </Heading>
        <Lede tone="obsidian" maxCh={48}>
          Las fuentes oficiales dejan de hablar idiomas distintos.
        </Lede>
        <Body size="lg" tone="obsidian" maxCh={64}>
          El Estado ya tiene los datos: el problema es que están en sistemas que
          no se hablan entre sí. Atlas conecta el catastro, la registraduría, las
          aduanas, el registro civil, los impuestos y la salud. Al entrar, cada
          dato se ordena con un formato común, se revisa y se cruza para no
          repetir personas, antes de guardar nada.
        </Body>
        <Body size="base" tone="mist" maxCh={64}>
          Lo que sale del otro lado no es otra base de datos más: es un solo
          sistema donde cada persona, cada terreno y cada operación existen una
          sola vez, con su historia completa y el rastro de dónde vino cada dato.
        </Body>
      </div>

      {/* Diagrama de flujo */}
      <div style={{ marginTop: 48, width: "100%" }}>
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          width="100%"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Flujo: seis registros oficiales del Estado convergen en un nodo de ingesta y luego en un sistema unificado"
          style={{ display: "block", overflow: "visible" }}
        >
          {/* Conectores fuente → hub */}
          {feeders.map((f) => (
            <g key={f.id}>
              <path d={f.d} fill="none" stroke={INK} strokeOpacity={0.16} strokeWidth={1.4} />
              <path
                id={f.id}
                d={f.d}
                fill="none"
                stroke={GOLD}
                strokeWidth={1.6}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={reduce ? 0 : 1}
                style={
                  reduce
                    ? undefined
                    : { animation: `${uid}-draw 3.4s var(--ease-cine) ${f.delay}s infinite` }
                }
              />
              {!reduce && (
                <circle r={2.6} fill={GOLD}>
                  <animateMotion
                    dur="3.4s"
                    begin={`${f.delay}s`}
                    repeatCount="indefinite"
                    keyPoints="0;0;1;1"
                    keyTimes="0;0.12;0.66;1"
                    calcMode="spline"
                    keySplines="0.2 0.85 0.25 1;0.2 0.85 0.25 1;0.2 0.85 0.25 1"
                  >
                    <mpath href={`#${f.id}`} />
                  </animateMotion>
                </circle>
              )}
            </g>
          ))}

          {/* Conectores hub → sistema */}
          {trunks.map((t) => (
            <g key={t.id}>
              <path d={t.d} fill="none" stroke={INK} strokeOpacity={0.18} strokeWidth={1.6} />
              <path
                id={t.id}
                d={t.d}
                fill="none"
                stroke={INK}
                strokeOpacity={0.55}
                strokeWidth={2}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={reduce ? 0 : 1}
                style={
                  reduce
                    ? undefined
                    : { animation: `${uid}-draw 3.4s var(--ease-cine) ${t.delay}s infinite` }
                }
              />
              {!reduce && (
                <circle r={3} fill={INK}>
                  <animateMotion
                    dur="3.4s"
                    begin={`${t.delay}s`}
                    repeatCount="indefinite"
                    keyPoints="0;0;1;1"
                    keyTimes="0;0.12;0.66;1"
                    calcMode="spline"
                    keySplines="0.2 0.85 0.25 1;0.2 0.85 0.25 1;0.2 0.85 0.25 1"
                  >
                    <mpath href={`#${t.id}`} />
                  </animateMotion>
                </circle>
              )}
            </g>
          ))}

          {/* Cajas de fuentes */}
          {SOURCES.map((s, i) => {
            const y = srcY(i);
            return (
              <g key={s.code}>
                <rect
                  x={SRC_X}
                  y={y}
                  width={SRC_W}
                  height={SRC_H}
                  rx={4}
                  fill="rgba(20, 20, 15, 0.03)"
                  stroke={INK}
                  strokeOpacity={0.2}
                  strokeWidth={1}
                />
                <text
                  x={SRC_X + 16}
                  y={y + 21}
                  fill={INK}
                  fontFamily="var(--font-instrument-sans)"
                  fontSize={15}
                  fontWeight={500}
                  letterSpacing="-0.01em"
                >
                  {s.name}
                </text>
                <text
                  x={SRC_X + 16}
                  y={y + 38}
                  fill="var(--color-mist)"
                  fontFamily="var(--font-jetbrains-mono)"
                  fontSize={9.5}
                  letterSpacing="0.08em"
                >
                  {s.note}
                </text>
                <text
                  x={SRC_X + SRC_W - 14}
                  y={y + 30}
                  textAnchor="end"
                  fill="var(--color-mist)"
                  fontFamily="var(--font-jetbrains-mono)"
                  fontSize={10}
                  letterSpacing="0.1em"
                >
                  {s.code}
                </text>
              </g>
            );
          })}

          {/* Nodo de INGESTA (oscuro sobre claro) */}
          <g>
            <rect
              x={HUB_X}
              y={HUB_TOP}
              width={HUB_W}
              height={HUB_BOTTOM - HUB_TOP}
              rx={6}
              fill="var(--color-obsidian)"
              stroke={GOLD}
              strokeOpacity={0.5}
              strokeWidth={1.2}
            />
            <text
              x={HUB_X + HUB_W / 2}
              y={HUB_CY - 6}
              textAnchor="middle"
              fill="var(--color-paper)"
              fontFamily="var(--font-jetbrains-mono)"
              fontSize={12}
              fontWeight={600}
              letterSpacing="0.16em"
            >
              ENTRADA
            </text>
            <text
              x={HUB_X + HUB_W / 2}
              y={HUB_CY + 12}
              textAnchor="middle"
              fill="var(--color-mist)"
              fontFamily="var(--font-jetbrains-mono)"
              fontSize={9}
              letterSpacing="0.12em"
            >
              ORDENA
            </text>
            <text
              x={HUB_X + HUB_W / 2}
              y={HUB_CY + 26}
              textAnchor="middle"
              fill="var(--color-mist)"
              fontFamily="var(--font-jetbrains-mono)"
              fontSize={9}
              letterSpacing="0.12em"
            >
              UNE COPIAS
            </text>
          </g>

          {/* Nodo SISTEMA UNIFICADO */}
          <g>
            <rect
              x={SYS_X}
              y={SYS_TOP}
              width={SYS_W}
              height={SYS_H}
              rx={6}
              fill="rgba(184, 146, 74, 0.1)"
              stroke={GOLD}
              strokeOpacity={0.7}
              strokeWidth={1.4}
            />
            <text
              x={SYS_X + SYS_W / 2}
              y={SYS_CY - 18}
              textAnchor="middle"
              fill={GOLD}
              fontFamily="var(--font-jetbrains-mono)"
              fontSize={10}
              letterSpacing="0.18em"
            >
              ATLAS
            </text>
            <text
              x={SYS_X + SYS_W / 2}
              y={SYS_CY + 6}
              textAnchor="middle"
              fill={INK}
              fontFamily="var(--font-instrument-sans)"
              fontSize={20}
              fontWeight={500}
              letterSpacing="-0.02em"
            >
              Un solo sistema
            </text>
            <text
              x={SYS_X + SYS_W / 2}
              y={SYS_CY + 30}
              textAnchor="middle"
              fill="var(--color-mist)"
              fontFamily="var(--font-jetbrains-mono)"
              fontSize={9.5}
              letterSpacing="0.1em"
            >
              CADA COSA, UNA VEZ
            </text>
          </g>

          {!reduce && (
            <style
              dangerouslySetInnerHTML={{
                __html: `@keyframes ${uid}-draw {
                  0% { stroke-dashoffset: 1; }
                  45% { stroke-dashoffset: 0; }
                  80% { stroke-dashoffset: 0; }
                  100% { stroke-dashoffset: -1; }
                }`,
              }}
            />
          )}
        </svg>
      </div>

      {/* Franja de pasos del proceso */}
      <div
        className="atlas-flujo-pasos"
        style={{
          marginTop: 44,
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 0,
          borderTop: "1px solid var(--hairline-strong)",
        }}
      >
        {[
          {
            n: "I",
            t: "Conexión",
            d: "Atlas se conecta a cada fuente como lo permite la ley: lee lo justo, sin copiar bases enteras ni frenar su funcionamiento.",
          },
          {
            n: "II",
            t: "Entrada",
            d: "Cada dato se pasa a un formato común, se revisa con reglas claras y se cruza con el resto para no repetir personas ni cosas.",
          },
          {
            n: "III",
            t: "Unificación",
            d: "El dato entra al sistema con su rastro: de qué fuente vino, cuándo y con qué permiso legal.",
          },
        ].map((step) => (
          <div
            key={step.n}
            className="atlas-flujo-paso"
            style={{
              padding: "24px 28px 24px 0",
              borderRight: "1px solid var(--hairline)",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <Caption tone="auctoritas">PASO {step.n}</Caption>
            <Heading level="sub" tone="obsidian" style={{ fontSize: "clamp(20px, 2vw, 26px)" }}>
              {step.t}
            </Heading>
            <Body size="base" tone="mist" maxCh={40}>
              {step.d}
            </Body>
          </div>
        ))}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 820px) {
            .atlas-flujo-pasos { grid-template-columns: 1fr !important; }
            .atlas-flujo-paso {
              border-right: none !important;
              border-bottom: 1px solid var(--hairline);
              padding: 22px 0 !important;
            }
          }
          `,
        }}
      />
    </SectionBand>
  );
}
