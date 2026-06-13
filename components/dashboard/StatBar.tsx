"use client";

/**
 * StatBar — grid de KPIs con número grande animado al entrar a viewport.
 *
 * Usa @number-flow/react: el valor arranca en 0 y "cuenta" hasta el target
 * cuando el bloque entra en pantalla (config de timing desde countUp). Cada KPI
 * lleva label mono y delta opcional coloreado (verde sube / rojo baja).
 */

import clsx from "clsx";
import NumberFlow, { type Format } from "@number-flow/react";
import type { CSSProperties } from "react";
import { countUp } from "@/lib/motion";
import { useInViewOnce } from "./internal";
import { MONO } from "./tokens";
import { MOCK_STATS } from "./mock";

export interface Stat {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  /** Opciones de formateo NumberFlow (decimales, notación, etc). */
  format?: Format;
  /** Variación; colorea verde (>0), rojo (<0), mist (=0). */
  delta?: number;
  /** Sufijo del delta (ej. "%"). */
  deltaSuffix?: string;
}

interface StatBarProps {
  /** KPIs a mostrar. Default: MOCK_STATS (métricas de despliegue LatAm). */
  stats?: Stat[];
  /** Columnas fijas; por defecto auto-fit responsivo. */
  columns?: number;
  /** Tamaño del número grande. */
  size?: "sm" | "md" | "lg";
  className?: string;
  style?: CSSProperties;
}

const NUM_SIZE: Record<NonNullable<StatBarProps["size"]>, string> = {
  sm: "clamp(28px, 3vw, 38px)",
  md: "clamp(34px, 4vw, 52px)",
  lg: "clamp(44px, 5.5vw, 72px)",
};

export function StatBar({ stats = MOCK_STATS, columns, size = "md", className, style }: StatBarProps) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>({ threshold: 0.3 });

  const gridCols = columns
    ? `repeat(${columns}, minmax(0, 1fr))`
    : "repeat(auto-fit, minmax(140px, 1fr))";

  return (
    <div
      ref={ref}
      className={clsx(className)}
      style={{
        display: "grid",
        gridTemplateColumns: gridCols,
        ...style,
      }}
    >
      {stats.map((stat, idx) => {
        const deltaColor =
          stat.delta === undefined || stat.delta === 0
            ? "var(--color-mist)"
            : stat.delta > 0
              ? "var(--data-green)"
              : "var(--data-red)";
        const arrow = stat.delta === undefined ? "" : stat.delta > 0 ? "▲" : stat.delta < 0 ? "▼" : "—";

        return (
          <div
            key={idx}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              paddingInline: 20,
              paddingBlock: 4,
              // Seam vertical entre KPIs usando el token de hairline.
              borderLeft: idx === 0 ? "none" : "1px solid var(--hairline)",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "baseline",
                fontFamily: "var(--font-instrument-sans)",
                fontSize: NUM_SIZE[size],
                fontWeight: 500,
                letterSpacing: "-0.04em",
                lineHeight: 1,
                color: "var(--color-paper)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              <NumberFlow
                value={inView ? stat.value : 0}
                prefix={stat.prefix}
                suffix={stat.suffix}
                format={stat.format}
                transformTiming={countUp.timing}
                spinTiming={countUp.timing}
                willChange
              />
            </span>

            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 10,
                  fontWeight: 500,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--color-mist)",
                  lineHeight: 1.4,
                }}
              >
                {stat.label}
              </span>
              {stat.delta !== undefined && (
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: deltaColor,
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                    whiteSpace: "nowrap",
                  }}
                >
                  {arrow} {Math.abs(stat.delta)}
                  {stat.deltaSuffix}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
