"use client";

/**
 * GlobeTrajectory — globo wireframe con arcos de trayectoria (acento de sección).
 *
 * Inspiración visual: los esquemas tipo "Space-Based Interceptor" — un globo
 * punteado y, sobre él, arcos balísticos que se DIBUJAN entre nodos. Todo es
 * SVG 2D LIVIANO (cero Three.js, cero canvas): un círculo con meridianos y
 * paralelos dibujados a mano, más 2-3 trayectorias que se trazan con
 * stroke-dashoffset en loop sutil.
 *
 * Paleta: paper / north (estructura) y volt (trayectoria activa) sobre obsidian.
 *
 * Movimiento:
 *   - Los arcos se trazan y un pulso viaja por la trayectoria (animateMotion).
 *   - reduced-motion → todo estático y completamente dibujado, sin pulsos.
 *
 * Pensado como pieza de acento (p. ej. "alcance" en Soberanía). Decorativo:
 * el SVG lleva role/aria-label, pero no transmite datos accionables.
 */

import { useId } from "react";
import type { CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";

// ---- Geometría base del globo (en unidades de viewBox) ----------------------
const VB = 440;
const CX = 220;
const CY = 224;
const R = 150;

type Pt = readonly [number, number];

/** Fracciones para los meridianos (ancho de elipse respecto a R). */
const MERIDIANS = [1, 0.64, 0.3] as const;
/** Fracciones verticales para los paralelos (desplazamiento respecto a R). */
const PARALLELS = [-0.66, -0.34, 0, 0.34, 0.66] as const;

/**
 * Nodos sobre la cara del globo (ya proyectados a 2D). No son coordenadas
 * geográficas reales: son anclajes visuales de la malla soberana.
 */
const NODES = {
  bog: [150, 252] as Pt, // anclaje inferior-izquierda
  car: [304, 158] as Pt, // anclaje superior-derecha
  sur: [312, 286] as Pt, // anclaje inferior-derecha
  nor: [142, 162] as Pt, // anclaje superior-izquierda
} as const;

interface Arc {
  from: Pt;
  to: Pt;
  /** Cuánto se "eleva" el arco hacia afuera del centro del globo. */
  lift: number;
  /** Trayectoria activa (volt) o secundaria (north). */
  active?: boolean;
}

const ARCS: Arc[] = [
  { from: NODES.bog, to: NODES.car, lift: 78, active: true },
  { from: NODES.bog, to: NODES.sur, lift: 52 },
  { from: NODES.nor, to: NODES.car, lift: 44 },
];

/**
 * Construye un arco cuadrático cuyo punto de control se empuja hacia afuera
 * del centro del globo, para que la trayectoria "salga" de la superficie.
 */
function arcPath([x1, y1]: Pt, [x2, y2]: Pt, lift: number): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  // Vector desde el centro del globo hacia el punto medio (dirección "afuera").
  const dx = mx - CX;
  const dy = my - CY;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx + (dx / len) * lift;
  const cy = my + (dy / len) * lift;
  return `M${x1} ${y1} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
}

/** Semicuerda de un paralelo a la altura dy (clip al borde del globo). */
function halfChord(dy: number): number {
  return Math.sqrt(Math.max(0, R * R - dy * dy));
}

interface GlobeTrajectoryProps {
  className?: string;
  style?: CSSProperties;
  /** Etiqueta accesible. Default descriptivo de alcance soberano. */
  label?: string;
}

export function GlobeTrajectory({
  className,
  style,
  label = "Globo con trayectorias de alcance soberano en territorio latinoamericano",
}: GlobeTrajectoryProps) {
  const reduce = useReducedMotion();
  // id único para no colisionar si hay varios globos en la página.
  const uid = useId().replace(/[:]/g, "");

  return (
    <div
      className={className}
      style={{ position: "relative", width: "100%", ...style }}
    >
      <svg
        viewBox={`0 0 ${VB} ${VB}`}
        width="100%"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={label}
        style={{ display: "block", overflow: "visible" }}
      >
        <defs>
          {/* Halo ambiental detrás del globo. */}
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="var(--color-north)" stopOpacity="0.16" />
            <stop offset="60%" stopColor="var(--color-north)" stopOpacity="0.04" />
            <stop offset="100%" stopColor="var(--color-north)" stopOpacity="0" />
          </radialGradient>
          {/* Recorte para que la malla no se salga del disco. */}
          <clipPath id={`${uid}-disc`}>
            <circle cx={CX} cy={CY} r={R} />
          </clipPath>
        </defs>

        {/* Halo */}
        <circle cx={CX} cy={CY} r={R * 1.35} fill={`url(#${uid}-glow)`} />

        {/* Disco base muy tenue */}
        <circle
          cx={CX}
          cy={CY}
          r={R}
          fill="rgba(20, 21, 26, 0.45)"
          stroke="var(--color-paper)"
          strokeOpacity={0.28}
          strokeWidth={1}
        />

        {/* Malla wireframe (recortada al disco) */}
        <g clipPath={`url(#${uid}-disc)`}>
          {/* Meridianos: elipses concéntricas en ancho */}
          {MERIDIANS.map((f, i) => (
            <ellipse
              key={`m${i}`}
              cx={CX}
              cy={CY}
              rx={Math.max(0.5, f * R)}
              ry={R}
              fill="none"
              stroke="var(--color-paper)"
              strokeOpacity={0.16}
              strokeWidth={0.8}
              strokeDasharray="1 4"
              strokeLinecap="round"
            />
          ))}
          {/* Meridiano central (línea vertical) */}
          <line
            x1={CX}
            y1={CY - R}
            x2={CX}
            y2={CY + R}
            stroke="var(--color-paper)"
            strokeOpacity={0.16}
            strokeWidth={0.8}
            strokeDasharray="1 4"
            strokeLinecap="round"
          />
          {/* Paralelos: cuerdas horizontales punteadas */}
          {PARALLELS.map((f, i) => {
            const dy = f * R;
            const half = halfChord(dy);
            return (
              <line
                key={`p${i}`}
                x1={CX - half}
                y1={CY + dy}
                x2={CX + half}
                y2={CY + dy}
                stroke="var(--color-paper)"
                strokeOpacity={f === 0 ? 0.24 : 0.16}
                strokeWidth={0.8}
                strokeDasharray="1 4"
                strokeLinecap="round"
              />
            );
          })}
        </g>

        {/* Borde superior del disco un poco más nítido (sensación de luz) */}
        <circle
          cx={CX}
          cy={CY}
          r={R}
          fill="none"
          stroke="var(--color-north)"
          strokeOpacity={0.35}
          strokeWidth={1}
        />

        {/* Arcos de trayectoria */}
        {ARCS.map((arc, i) => {
          const d = arcPath(arc.from, arc.to, arc.lift);
          const pathId = `${uid}-arc${i}`;
          const color = arc.active ? "var(--color-volt)" : "var(--color-north)";
          const delay = i * 1.1;
          return (
            <g key={pathId}>
              {/* Trazo base tenue (siempre visible, da continuidad) */}
              <path
                d={d}
                fill="none"
                stroke={color}
                strokeOpacity={arc.active ? 0.22 : 0.16}
                strokeWidth={arc.active ? 1.5 : 1}
              />
              {/* Trazo animado que se dibuja (pathLength=1 → dasharray 1) */}
              <path
                id={pathId}
                d={d}
                fill="none"
                stroke={color}
                strokeWidth={arc.active ? 2 : 1.4}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={reduce ? 0 : 1}
                style={
                  reduce
                    ? undefined
                    : {
                        animation: `${uid}-draw 4.4s cubic-bezier(0.2,0.85,0.25,1) ${delay}s infinite`,
                        filter: arc.active
                          ? "drop-shadow(0 0 4px var(--color-volt))"
                          : undefined,
                      }
                }
              />
              {/* Pulso viajero por la trayectoria (sólo con movimiento permitido) */}
              {!reduce && (
                <circle r={arc.active ? 3.4 : 2.4} fill={color}>
                  <animateMotion
                    dur="4.4s"
                    begin={`${delay}s`}
                    repeatCount="indefinite"
                    keyPoints="0;0;1;1"
                    keyTimes="0;0.18;0.62;1"
                    calcMode="spline"
                    keySplines="0.2 0.85 0.25 1;0.2 0.85 0.25 1;0.2 0.85 0.25 1"
                  >
                    <mpath href={`#${pathId}`} />
                  </animateMotion>
                </circle>
              )}
            </g>
          );
        })}

        {/* Marcadores en los nodos */}
        {Object.values(NODES).map(([x, y], i) => {
          // El primer nodo (bog) es el origen activo → volt; resto north.
          const active = i === 0;
          const color = active ? "var(--color-volt)" : "var(--color-north)";
          return (
            <g key={`n${i}`}>
              <circle
                cx={x}
                cy={y}
                r={9}
                fill="none"
                stroke={color}
                strokeOpacity={0.4}
                strokeWidth={1}
              />
              <circle cx={x} cy={y} r={active ? 4 : 3} fill={color} />
              {active && !reduce && (
                <circle
                  cx={x}
                  cy={y}
                  r={9}
                  fill="none"
                  stroke="var(--color-volt)"
                  strokeWidth={1}
                  opacity={0.5}
                >
                  <animate
                    attributeName="r"
                    values="9;16;9"
                    dur="3.2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.5;0;0.5"
                    dur="3.2s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}
            </g>
          );
        })}
      </svg>

      {/* Keyframes del trazado (sólo se usan si NO hay reduced-motion) */}
      {!reduce && (
        <style
          dangerouslySetInnerHTML={{
            __html: `
            @keyframes ${uid}-draw {
              0%   { stroke-dashoffset: 1; }
              45%  { stroke-dashoffset: 0; }
              82%  { stroke-dashoffset: 0; }
              100% { stroke-dashoffset: -1; }
            }
          `,
          }}
        />
      )}
    </div>
  );
}
