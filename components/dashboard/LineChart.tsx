"use client";

/**
 * LineChart — multi-serie con @visx. Las líneas se DIBUJAN al entrar a viewport
 * (framer-motion pathLength 0→1). Grid sutil, ejes mono pequeños, leyenda con
 * colores data-viz. Responsivo vía ResizeObserver (sin @visx/responsive).
 */

import clsx from "clsx";
import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LinePath } from "@visx/shape";
import { Group } from "@visx/group";
import { scaleLinear, scalePoint } from "@visx/scale";
import { curveMonotoneX } from "@visx/curve";
import { AxisBottom, AxisLeft } from "@visx/axis";
import type { CSSProperties } from "react";
import { drawLine } from "@/lib/motion";
import { useInViewOnce, useMeasure } from "./internal";
import {
  CHART_MARGIN,
  ChartLegend,
  axisTickLabelProps,
  resolveSeriesColors,
  type ChartSeries,
} from "./chart-shared";
import { MOCK_LINE_SERIES, MOCK_TIME_LABELS } from "./mock";

interface LineChartProps {
  /** Series multi-línea. Default: throughput por ciudad (MOCK_LINE_SERIES). */
  series?: ChartSeries[];
  /** Etiquetas del eje X (categorías), comparten longitud con cada serie. */
  labels?: string[];
  height?: number;
  showLegend?: boolean;
  showGrid?: boolean;
  /** Máx. de etiquetas X visibles (para no saturar en móvil). Default 6. */
  maxXTicks?: number;
  /** Formateador del valor del eje Y. */
  formatY?: (v: number) => string;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

interface Pt {
  x: number;
  y: number;
}

export function LineChart({
  series = MOCK_LINE_SERIES,
  labels = MOCK_TIME_LABELS,
  height = 200,
  showLegend = true,
  showGrid = true,
  maxXTicks = 6,
  formatY,
  ariaLabel = "Gráfico de líneas",
  className,
  style,
}: LineChartProps) {
  const reduce = useReducedMotion();
  const { ref: viewRef, inView } = useInViewOnce<HTMLDivElement>({ threshold: 0.2 });
  const { ref: measureRef, width } = useMeasure<HTMLDivElement>();

  const resolved = useMemo(() => resolveSeriesColors(series), [series]);

  const innerW = Math.max(0, width - CHART_MARGIN.left - CHART_MARGIN.right);
  const innerH = Math.max(0, height - CHART_MARGIN.top - CHART_MARGIN.bottom);

  const { xScale, yScale, yTicks, xTickValues } = useMemo(() => {
    const allValues = resolved.flatMap((s) => s.data);
    const min = allValues.length ? Math.min(...allValues) : 0;
    const max = allValues.length ? Math.max(...allValues) : 1;
    const pad = (max - min) * 0.12 || 1;

    const x = scalePoint<string>({ domain: labels, range: [0, innerW], padding: 0 });
    const y = scaleLinear<number>({
      domain: [min - pad, max + pad],
      range: [innerH, 0],
      nice: true,
    });

    // Submuestreo de etiquetas X para que no se amontonen.
    const step = Math.max(1, Math.ceil(labels.length / maxXTicks));
    const xt = labels.filter((_, i) => i % step === 0);

    return { xScale: x, yScale: y, yTicks: y.ticks(4), xTickValues: xt };
  }, [resolved, labels, innerW, innerH, maxXTicks]);

  return (
    <div ref={viewRef} className={clsx(className)} style={style}>
      {showLegend && <ChartLegend series={resolved} />}
      <div ref={measureRef} style={{ width: "100%" }}>
        {width > 0 && (
          <svg width={width} height={height} role="img" aria-label={ariaLabel}>
            <Group left={CHART_MARGIN.left} top={CHART_MARGIN.top}>
              {showGrid &&
                yTicks.map((t) => (
                  <line
                    key={t}
                    x1={0}
                    x2={innerW}
                    y1={yScale(t)}
                    y2={yScale(t)}
                    stroke="var(--hairline)"
                    strokeWidth={1}
                  />
                ))}

              {resolved.map((s, sIdx) => {
                const pts: Pt[] = s.data.map((v, i) => ({
                  x: xScale(labels[i] ?? "") ?? 0,
                  y: yScale(v),
                }));
                return (
                  <LinePath<Pt>
                    key={s.name}
                    data={pts}
                    x={(d) => d.x}
                    y={(d) => d.y}
                    curve={curveMonotoneX}
                  >
                    {({ path }) => (
                      <motion.path
                        d={path(pts) ?? ""}
                        fill="none"
                        stroke={s.color}
                        strokeWidth={1.75}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: reduce ? 1 : 0 }}
                        animate={{ pathLength: inView ? 1 : reduce ? 1 : 0 }}
                        transition={{
                          duration: reduce ? 0 : drawLine.durationS,
                          ease: drawLine.ease,
                          delay: reduce ? 0 : sIdx * 0.12,
                        }}
                      />
                    )}
                  </LinePath>
                );
              })}

              <AxisLeft
                scale={yScale}
                numTicks={4}
                hideAxisLine
                hideTicks
                tickFormat={formatY ? (v) => formatY(Number(v)) : undefined}
                tickLabelProps={axisTickLabelProps}
              />
              <AxisBottom
                top={innerH}
                scale={xScale}
                tickValues={xTickValues}
                hideTicks
                stroke="var(--hairline)"
                tickLabelProps={{ ...axisTickLabelProps, textAnchor: "middle" }}
              />
            </Group>
          </svg>
        )}
      </div>
    </div>
  );
}
