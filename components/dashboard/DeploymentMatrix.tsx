"use client";

/**
 * DeploymentMatrix — dashboard estrella INTERACTIVO (ref Palantir "{1} Install").
 *
 * Tres zonas conectadas: a la izquierda las FUENTES institucionales LatAm
 * (catastro, registraduría, banca, telco…), al centro un GRID ISOMÉTRICO 3D
 * (CSS rotateX/rotateZ) de módulos que se elevan e iluminan, y a la derecha las
 * SALIDAS/workflows. Conectores SVG se DIBUJAN al entrar a viewport
 * (pathLength) y, cuando están activos, llevan un "flujo" de guiones hacia el
 * núcleo. Único componente realmente interactivo del sitio:
 *   - tabs de vertical reconfiguran qué módulos se iluminan y qué líneas viven;
 *   - hover sobre un módulo encendido resalta su CADENA (fuentes → módulo → salidas).
 *
 * Mobile: el isométrico colapsa a un flujo vertical apilado (fuentes → módulos →
 * salidas) sin perder la narrativa ni el estado activo. Respeta reduced-motion.
 */

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { DataPanel } from "./DataPanel";
import { useInViewOnce, useMeasure } from "./internal";
import { MONO } from "./tokens";
import { drawLine } from "@/lib/motion";

// ---------------------------------------------------------------- modelo de datos

interface Source {
  id: string;
  label: string;
  code: string;
}

interface ModuleNode {
  id: string;
  label: string;
  code: string;
  /** Fuentes de las que se nutre (para resaltar su cadena al hover). */
  sources: string[];
  /** Salidas que alimenta. */
  outputs: string[];
}

interface OutputNode {
  id: string;
  label: string;
}

interface Vertical {
  id: string;
  label: string;
  sources: string[];
  modules: string[];
  outputs: string[];
}

const SOURCES: Source[] = [
  { id: "catastro", label: "Catastro", code: "SRC-01" },
  { id: "registraduria", label: "Registraduría", code: "SRC-02" },
  { id: "banca", label: "Banca Central", code: "SRC-03" },
  { id: "telco", label: "Telco", code: "SRC-04" },
  { id: "aduanas", label: "Aduanas", code: "SRC-05" },
  { id: "salud", label: "Salud Pública", code: "SRC-06" },
  { id: "energia", label: "Energía", code: "SRC-07" },
];

/** Núcleo de ontología: siempre encendido, ahí convergen las líneas. */
const CORE = { id: "ontologia", label: "Ontología", code: "CORE" } as const;

const MODULES: ModuleNode[] = [
  { id: "nodos", label: "Nodos", code: "M01", sources: ["telco", "energia"], outputs: ["cobertura"] },
  { id: "registros", label: "Registros", code: "M02", sources: ["registraduria", "catastro"], outputs: ["padron", "fraude"] },
  { id: "proyeccion", label: "Proyección", code: "M03", sources: ["registraduria", "salud"], outputs: ["electoral", "demanda"] },
  { id: "cobertura", label: "Cobertura", code: "M04", sources: ["catastro", "telco"], outputs: ["cobertura"] },
  { id: "modelos", label: "Modelos", code: "M05", sources: ["salud", "banca", "telco"], outputs: ["electoral", "demanda", "fraude"] },
  { id: "auditoria", label: "Auditoría", code: "M06", sources: ["banca", "aduanas"], outputs: ["kpmg", "fraude"] },
  { id: "despliegue", label: "Despliegue", code: "M07", sources: ["energia", "aduanas"], outputs: ["cobertura", "kpmg"] },
  { id: "ingesta", label: "Ingesta", code: "M08", sources: ["catastro", "aduanas", "salud"], outputs: ["padron"] },
];

const OUTPUTS: OutputNode[] = [
  { id: "padron", label: "Padrón depurado" },
  { id: "electoral", label: "Proyección electoral" },
  { id: "cobertura", label: "Cobertura territorial" },
  { id: "fraude", label: "Detección de fraude" },
  { id: "demanda", label: "Proyección de demanda" },
  { id: "kpmg", label: "Auditoría KPMG" },
];

const VERTICALS: Vertical[] = [
  {
    id: "electoral",
    label: "Inteligencia electoral",
    sources: ["registraduria", "catastro", "telco", "salud"],
    modules: ["registros", "proyeccion", "cobertura", "modelos", "ingesta"],
    outputs: ["padron", "electoral", "cobertura"],
  },
  {
    id: "estatal",
    label: "Operación estatal",
    sources: ["catastro", "aduanas", "salud", "energia"],
    modules: ["nodos", "cobertura", "auditoria", "despliegue", "ingesta"],
    outputs: ["cobertura", "kpmg"],
  },
  {
    id: "banca",
    label: "Banca soberana",
    sources: ["banca", "aduanas", "telco"],
    modules: ["registros", "auditoria", "modelos", "despliegue"],
    outputs: ["fraude", "kpmg"],
  },
  {
    id: "energia",
    label: "Energía",
    sources: ["energia", "telco", "catastro"],
    modules: ["nodos", "proyeccion", "cobertura", "modelos"],
    outputs: ["demanda", "cobertura"],
  },
];

/** Disposición del grid isométrico 3×3 (los ids referencian MODULES + core). */
const GRID: string[] = [
  "nodos", "registros", "proyeccion",
  "cobertura", CORE.id, "modelos",
  "auditoria", "despliegue", "ingesta",
];

const MODULE_BY_ID = new Map(MODULES.map((m) => [m.id, m]));

const VOLT = "var(--color-volt)";
// Azul eléctrico legible para TEXTO pequeño sobre obsidiana (el #2e6bff puro da
// ~3.4:1 y falla AA). Es el extremo claro del propio gradient-volt → conserva
// la identidad eléctrica pasando ~7:1. Para fills/bordes/glow se sigue usando VOLT.
const VOLT_TEXT = "#6ba4ff";
const H_DESKTOP = 500;
const MOBILE_BREAK = 860;

export function DeploymentMatrix() {
  const [verticalId, setVerticalId] = useState<string>(VERTICALS[0]!.id);
  const [hovered, setHovered] = useState<string | null>(null);

  const { ref: viewRef, inView } = useInViewOnce<HTMLDivElement>({ threshold: 0.15 });
  const { ref: measureRef, width } = useMeasure<HTMLDivElement>();

  const vertical = useMemo(
    () => VERTICALS.find((v) => v.id === verticalId) ?? VERTICALS[0]!,
    [verticalId],
  );

  // Conjuntos activos según la vertical seleccionada.
  const activeSources = useMemo(() => new Set(vertical.sources), [vertical]);
  const litModules = useMemo(() => new Set(vertical.modules), [vertical]);
  const activeOutputs = useMemo(() => new Set(vertical.outputs), [vertical]);

  // Cadena resaltada cuando el cursor está sobre un módulo encendido.
  const chain = useMemo(() => {
    if (!hovered) return null;
    const mod = MODULE_BY_ID.get(hovered);
    if (!mod || !litModules.has(mod.id)) return null;
    return {
      sources: new Set(mod.sources.filter((s) => activeSources.has(s))),
      outputs: new Set(mod.outputs.filter((o) => activeOutputs.has(o))),
    };
  }, [hovered, litModules, activeSources, activeOutputs]);

  const activeOutputList = useMemo(
    () => OUTPUTS.filter((o) => activeOutputs.has(o.id)),
    [activeOutputs],
  );

  const isMobile = width > 0 && width < MOBILE_BREAK;

  function selectVertical(id: string) {
    setVerticalId(id);
    setHovered(null);
  }

  return (
    <DataPanel
      title="Deployment Matrix"
      meta="{1} INSTALL · ONTOLOGÍA"
      padding={0}
    >
      <div ref={viewRef}>
        {/* Tabs de vertical — reconfiguran módulos y líneas activas */}
        <div
          className="dm-tabs"
          role="tablist"
          aria-label="Verticales de despliegue"
          style={{
            display: "flex",
            gap: 4,
            paddingInline: 16,
            paddingBlock: 12,
            borderBottom: "1px solid var(--hairline)",
            overflowX: "auto",
            scrollbarWidth: "none",
          }}
        >
          {VERTICALS.map((v) => {
            const selected = v.id === vertical.id;
            return (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectVertical(v.id)}
                style={{
                  appearance: "none",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  fontFamily: MONO,
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  paddingInline: 14,
                  paddingBlock: 9,
                  lineHeight: 1,
                  borderRadius: "var(--r-pill)",
                  border: selected
                    ? `1px solid color-mix(in srgb, ${VOLT} 55%, transparent)`
                    : "1px solid var(--hairline)",
                  background: selected
                    ? `color-mix(in srgb, ${VOLT} 14%, transparent)`
                    : "transparent",
                  color: selected ? "var(--color-paper)" : "var(--color-mist)",
                  transition: "color 240ms var(--ease-cine), background 240ms var(--ease-cine), border-color 240ms var(--ease-cine)",
                }}
              >
                {v.label}
              </button>
            );
          })}
        </div>

        {/* Área del diagrama (mide su ancho para decidir layout) */}
        <div ref={measureRef} style={{ width: "100%" }}>
          {width > 0 &&
            (isMobile ? (
              <MobileFlow
                activeSources={activeSources}
                litModules={litModules}
                activeOutputList={activeOutputList}
                chain={chain}
                hovered={hovered}
                setHovered={setHovered}
              />
            ) : (
              <IsoDiagram
                width={width}
                inView={inView}
                activeSources={activeSources}
                litModules={litModules}
                activeOutputList={activeOutputList}
                chain={chain}
                hovered={hovered}
                setHovered={setHovered}
              />
            ))}
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          .dm-tabs::-webkit-scrollbar { height: 0; }
          @keyframes dm-flow { to { stroke-dashoffset: -36; } }
          .dm-flow { animation: dm-flow 1.05s linear infinite; }
          @media (prefers-reduced-motion: reduce) { .dm-flow { animation: none; } }
        `,
        }}
      />
    </DataPanel>
  );
}

// ---------------------------------------------------------------- diagrama isométrico (desktop)

interface DiagramShared {
  activeSources: Set<string>;
  litModules: Set<string>;
  activeOutputList: OutputNode[];
  chain: { sources: Set<string>; outputs: Set<string> } | null;
  hovered: string | null;
  setHovered: (id: string | null) => void;
}

interface IsoDiagramProps extends DiagramShared {
  width: number;
  inView: boolean;
}

function IsoDiagram({
  width,
  inView,
  activeSources,
  litModules,
  activeOutputList,
  chain,
  hovered,
  setHovered,
}: IsoDiagramProps) {
  const H = H_DESKTOP;
  const topPad = 52;
  const botPad = 52;
  const usable = H - topPad - botPad;
  const cx = width / 2;
  const cy = H / 2;
  const entryX = cx - 124;
  const exitX = cx + 124;
  const SRC_X = 206;
  const OUT_X = width - 206;

  const srcY = (i: number) => topPad + ((i + 0.5) * usable) / SOURCES.length;
  const outY = (j: number) =>
    topPad + ((j + 0.5) * usable) / Math.max(1, activeOutputList.length);

  function srcPath(i: number): string {
    const y = srcY(i);
    return `M ${SRC_X} ${y} C ${SRC_X + (entryX - SRC_X) * 0.45} ${y}, ${entryX - 72} ${cy}, ${entryX} ${cy}`;
  }
  function outPath(j: number): string {
    const y = outY(j);
    return `M ${exitX} ${cy} C ${exitX + 72} ${cy}, ${OUT_X - (OUT_X - exitX) * 0.45} ${y}, ${OUT_X} ${y}`;
  }

  return (
    <div style={{ position: "relative", height: H, width: "100%" }}>
      {/* Capa de conectores SVG */}
      <svg
        width={width}
        height={H}
        style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}
        aria-hidden="true"
      >
        {/* Líneas fuente → núcleo */}
        {SOURCES.map((s, i) => {
          const active = activeSources.has(s.id);
          const hi = chain ? chain.sources.has(s.id) : active;
          return (
            <Connector
              key={`src-${s.id}`}
              d={srcPath(i)}
              active={active}
              hi={hi}
              inView={inView}
            />
          );
        })}
        {/* Líneas núcleo → salida */}
        {activeOutputList.map((o, j) => {
          const hi = chain ? chain.outputs.has(o.id) : true;
          return (
            <Connector
              key={`out-${o.id}`}
              d={outPath(j)}
              active
              hi={hi}
              inView={inView}
            />
          );
        })}
        {/* Nodo de convergencia en el núcleo */}
        <circle cx={cx} cy={cy} r={4} fill={VOLT} opacity={0.9} />
        <circle cx={cx} cy={cy} r={9} fill="none" stroke={VOLT} strokeWidth={1} opacity={0.4} />
      </svg>

      {/* Columna de FUENTES */}
      {SOURCES.map((s, i) => {
        const active = activeSources.has(s.id);
        const hi = chain ? chain.sources.has(s.id) : active;
        return (
          <div
            key={s.id}
            style={{
              position: "absolute",
              left: 0,
              top: srcY(i),
              width: SRC_X - 14,
              transform: "translateY(-50%)",
              zIndex: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 3,
              textAlign: "right",
              opacity: hi ? 1 : active ? 0.5 : 0.32,
              transition: "opacity 300ms var(--ease-cine)",
            }}
          >
            <span
              style={{
                fontFamily: MONO,
                fontSize: 9.5,
                letterSpacing: "0.16em",
                color: active ? VOLT_TEXT : "var(--color-mist)",
                lineHeight: 1,
              }}
            >
              {s.code}
            </span>
            <span
              style={{
                fontFamily: "var(--font-instrument-sans)",
                fontSize: 14,
                fontWeight: 500,
                letterSpacing: "-0.01em",
                color: "var(--color-paper)",
                lineHeight: 1.1,
              }}
            >
              {s.label}
            </span>
          </div>
        );
      })}

      {/* GRID ISOMÉTRICO 3D */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          perspective: 1500,
          zIndex: 3,
        }}
      >
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(55deg) rotateZ(-45deg)",
            display: "grid",
            gridTemplateColumns: "repeat(3, 84px)",
            gridAutoRows: "84px",
            gap: 16,
          }}
        >
          {GRID.map((id) => {
            const isCore = id === CORE.id;
            const mod = MODULE_BY_ID.get(id);
            const label = isCore ? CORE.label : mod?.label ?? id;
            const code = isCore ? CORE.code : mod?.code ?? "";
            const lit = isCore || litModules.has(id);
            const isHovered = hovered === id;
            const dimByHover = hovered !== null && !isHovered && !isCore;
            const opacity = dimByHover ? 0.3 : lit ? 1 : 0.28;

            return (
              <button
                key={id}
                type="button"
                tabIndex={isCore ? -1 : 0}
                aria-label={`Módulo ${label}`}
                onMouseEnter={() => !isCore && lit && setHovered(id)}
                onMouseLeave={() => !isCore && setHovered(null)}
                onFocus={() => !isCore && lit && setHovered(id)}
                onBlur={() => !isCore && setHovered(null)}
                style={{
                  appearance: "none",
                  cursor: !isCore && lit ? "pointer" : "default",
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 5,
                  padding: 8,
                  borderRadius: "var(--r-panel)",
                  border: lit
                    ? `1px solid color-mix(in srgb, ${VOLT} ${isHovered ? 95 : 65}%, transparent)`
                    : "1px solid var(--panel-border)",
                  background: lit
                    ? `color-mix(in srgb, ${VOLT} ${isHovered ? 24 : isCore ? 20 : 13}%, var(--color-graphite))`
                    : "color-mix(in srgb, var(--color-graphite) 70%, var(--color-obsidian))",
                  color: "var(--color-paper)",
                  opacity,
                  transform: `translateZ(${lit ? (isHovered ? 30 : isCore ? 22 : 16) : 0}px)`,
                  boxShadow: lit
                    ? `0 0 18px color-mix(in srgb, ${VOLT} ${isHovered ? 55 : 32}%, transparent), 0 14px 22px rgba(0,0,0,0.45)`
                    : "0 8px 14px rgba(0,0,0,0.35)",
                  transition:
                    "transform 320ms var(--ease-cine), opacity 300ms var(--ease-cine), box-shadow 320ms var(--ease-cine), border-color 320ms var(--ease-cine), background 320ms var(--ease-cine)",
                }}
              >
                {/* Contenido contra-rotado en Z para legibilidad sobre el plano */}
                <span
                  style={{
                    transform: "rotateZ(45deg)",
                    transformOrigin: "center",
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 8.5,
                      letterSpacing: "0.14em",
                      color: lit ? VOLT_TEXT : "var(--color-mist)",
                      lineHeight: 1,
                    }}
                  >
                    {code}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-instrument-sans)",
                      fontSize: 13,
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                      lineHeight: 1,
                      whiteSpace: "nowrap",
                      color: lit ? "var(--color-paper)" : "var(--color-mist)",
                    }}
                  >
                    {label}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Columna de SALIDAS */}
      {activeOutputList.map((o, j) => {
        const hi = chain ? chain.outputs.has(o.id) : true;
        return (
          <div
            key={o.id}
            style={{
              position: "absolute",
              right: 0,
              top: outY(j),
              width: 206 - 14,
              transform: "translateY(-50%)",
              zIndex: 4,
              display: "flex",
              flexDirection: "column",
              gap: 3,
              opacity: hi ? 1 : 0.42,
              transition: "opacity 300ms var(--ease-cine), top 420ms var(--ease-cine)",
            }}
          >
            <span
              style={{
                fontFamily: MONO,
                fontSize: 9.5,
                letterSpacing: "0.16em",
                color: VOLT,
                lineHeight: 1,
              }}
            >
              {`OUT-0${j + 1}`}
            </span>
            <span
              style={{
                fontFamily: "var(--font-instrument-sans)",
                fontSize: 14,
                fontWeight: 500,
                letterSpacing: "-0.01em",
                color: "var(--color-paper)",
                lineHeight: 1.15,
              }}
            >
              {o.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

interface ConnectorProps {
  d: string;
  active: boolean;
  hi: boolean;
  inView: boolean;
}

function Connector({ d, active, hi, inView }: ConnectorProps) {
  return (
    <g>
      <motion.path
        d={d}
        fill="none"
        stroke={active ? VOLT : "var(--hairline-strong)"}
        strokeWidth={hi ? 1.6 : 1}
        strokeLinecap="round"
        style={{ opacity: hi ? 1 : active ? 0.42 : 0.22, transition: "opacity 300ms, stroke-width 300ms" }}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: inView ? 1 : 0 }}
        transition={{ duration: drawLine.durationS, ease: drawLine.ease }}
      />
      {hi && (
        <path
          className="dm-flow"
          d={d}
          fill="none"
          stroke={VOLT}
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray="2 12"
          style={{ opacity: 0.9 }}
        />
      )}
    </g>
  );
}

// ---------------------------------------------------------------- flujo vertical (mobile)

function MobileFlow({
  activeSources,
  litModules,
  activeOutputList,
  chain,
  hovered,
  setHovered,
}: DiagramShared) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, padding: 20 }}>
      {/* Fuentes */}
      <MobileGroup label="Fuentes institucionales">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {SOURCES.map((s) => {
            const active = activeSources.has(s.id);
            const hi = chain ? chain.sources.has(s.id) : active;
            return <Chip key={s.id} label={s.label} active={active} hi={hi} />;
          })}
        </div>
      </MobileGroup>

      <FlowArrow />

      {/* Módulos (grid plano) */}
      <MobileGroup label="Módulos · ontología">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
          {[{ id: CORE.id, label: CORE.label, code: CORE.code }, ...MODULES].map((m) => {
            const isCore = m.id === CORE.id;
            const lit = isCore || litModules.has(m.id);
            const isHovered = hovered === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => !isCore && lit && setHovered(isHovered ? null : m.id)}
                aria-label={`Módulo ${m.label}`}
                style={{
                  appearance: "none",
                  cursor: !isCore && lit ? "pointer" : "default",
                  textAlign: "left",
                  display: "flex",
                  flexDirection: "column",
                  gap: 5,
                  padding: "11px 12px",
                  borderRadius: "var(--r-panel)",
                  border: lit
                    ? `1px solid color-mix(in srgb, ${VOLT} ${isHovered ? 90 : 60}%, transparent)`
                    : "1px solid var(--panel-border)",
                  background: lit
                    ? `color-mix(in srgb, ${VOLT} ${isHovered ? 22 : 13}%, var(--color-graphite))`
                    : "color-mix(in srgb, var(--color-graphite) 70%, var(--color-obsidian))",
                  opacity: hovered && !isHovered && !isCore ? 0.45 : lit ? 1 : 0.4,
                  boxShadow: lit ? `0 0 14px color-mix(in srgb, ${VOLT} 26%, transparent)` : "none",
                  transition: "all 280ms var(--ease-cine)",
                }}
              >
                <span style={{ fontFamily: MONO, fontSize: 8.5, letterSpacing: "0.14em", color: lit ? VOLT_TEXT : "var(--color-mist)", lineHeight: 1 }}>
                  {m.code}
                </span>
                <span style={{ fontFamily: "var(--font-instrument-sans)", fontSize: 14, fontWeight: 600, color: lit ? "var(--color-paper)" : "var(--color-mist)", lineHeight: 1 }}>
                  {m.label}
                </span>
              </button>
            );
          })}
        </div>
      </MobileGroup>

      <FlowArrow />

      {/* Salidas */}
      <MobileGroup label="Salidas · workflows">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {activeOutputList.map((o) => {
            const hi = chain ? chain.outputs.has(o.id) : true;
            return <Chip key={o.id} label={o.label} active hi={hi} />;
          })}
        </div>
      </MobileGroup>
    </div>
  );
}

function MobileGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <span
        style={{
          fontFamily: MONO,
          fontSize: 9.5,
          fontWeight: 600,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "var(--color-mist)",
          lineHeight: 1,
        }}
      >
        {label}
      </span>
      {children}
    </div>
  );
}

function Chip({ label, active, hi }: { label: string; active: boolean; hi: boolean }) {
  return (
    <span
      style={{
        fontFamily: "var(--font-instrument-sans)",
        fontSize: 13,
        fontWeight: 500,
        lineHeight: 1,
        paddingInline: 12,
        paddingBlock: 8,
        borderRadius: "var(--r-pill)",
        border: active
          ? `1px solid color-mix(in srgb, ${VOLT} 50%, transparent)`
          : "1px solid var(--hairline)",
        background: active ? `color-mix(in srgb, ${VOLT} 12%, transparent)` : "transparent",
        color: active ? "var(--color-paper)" : "var(--color-mist)",
        opacity: hi ? 1 : active ? 0.55 : 0.4,
        transition: "all 280ms var(--ease-cine)",
      }}
    >
      {label}
    </span>
  );
}

function FlowArrow() {
  return (
    <div aria-hidden="true" style={{ display: "flex", justifyContent: "center" }}>
      <span style={{ fontFamily: MONO, fontSize: 14, color: VOLT, opacity: 0.7, lineHeight: 1 }}>↓</span>
    </div>
  );
}
