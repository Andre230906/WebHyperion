"use client";

/**
 * Plomería compartida de los charts (LineChart / AreaChart).
 *
 * Tipos de serie, asignación de color desde la paleta data-viz, leyenda mono y
 * props de eje reutilizables. Mantener esto fuera de los componentes evita
 * duplicar estilo de ejes y leyenda entre línea y área.
 */

import { MONO, SERIES_PALETTE } from "./tokens";

export interface ChartSeries {
  name: string;
  data: number[];
  /** Color explícito; si se omite se asigna de SERIES_PALETTE por orden. */
  color?: string;
}

export interface ResolvedSeries extends ChartSeries {
  color: string;
}

/** Asigna un color de la paleta a cada serie sin color explícito. */
export function resolveSeriesColors(series: ChartSeries[]): ResolvedSeries[] {
  return series.map((s, i) => ({
    ...s,
    color: s.color ?? SERIES_PALETTE[i % SERIES_PALETTE.length] ?? "var(--color-volt)",
  }));
}

/** Margen interno estándar de los charts (deja sitio a ejes mono pequeños). */
export const CHART_MARGIN = { top: 12, right: 14, bottom: 26, left: 38 } as const;

/** Props de label de eje: mono pequeño, mist, tabular. Estructuralmente
 * compatible con el `tickLabelProps` de @visx/axis (Partial<TextProps>). */
export const axisTickLabelProps = {
  fill: "var(--color-mist)",
  fontFamily: MONO,
  fontSize: 9,
  letterSpacing: 0.5,
} as const;

interface ChartLegendProps {
  series: ResolvedSeries[];
}

/** Leyenda horizontal con swatch del color de cada serie. */
export function ChartLegend({ series }: ChartLegendProps) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginBottom: 14 }}>
      {series.map((s) => (
        <span key={s.name} style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
          <span
            aria-hidden="true"
            style={{ width: 10, height: 2, borderRadius: 1, background: s.color }}
          />
          <span
            style={{
              fontFamily: MONO,
              fontSize: 10,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-mist)",
              lineHeight: 1,
            }}
          >
            {s.name}
          </span>
        </span>
      ))}
    </div>
  );
}
