"use client";

/**
 * AreaChart — multi-serie con @visx. Relleno con degradado tenue que aparece al
 * entrar a viewport + línea superior que se DIBUJA (pathLength). Mismos ejes/grid
 * y leyenda que LineChart. Responsivo vía ResizeObserver.
 */

import clsx from "clsx";
import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AreaClosed, LinePath } from "@visx/shape";
import { Group } from "@visx/group";
import { LinearGradient } from "@visx/gradient";
import { scaleLinear, scalePoint } from "@visx/scale";
import { curveMonotoneX } from "@visx/curve";
import { AxisBottom, AxisLeft } from "@visx/axis";
import type { CSSProperties } from "react";
import { drawLine, dur, easings } from "@/lib/motion";
import { useInViewOnce, useMeasure } from "./internal";
import {
  CHART_MARGIN,
  ChartLegend,
  axisTickLabelProps,
  resolveSeriesColors,
  type ChartSeries,
} from "./chart-shared";
import { MOCK_AREA_SERIES, MOCK_TIME_LABELS } from "./mock";

interface AreaChartProps {
  /** Series de área. Default: cobertura/capacidad (MOCK_AREA_SERIES). */
  series?: ChartSeries[];
  labels?: string[];
  height?: number;
  showLegend?: boolean;
  showGrid?: boolean;
  maxXTicks?: number;
  formatY?: (v: number) => string;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

interface Datum {
  i: number;
  v: number;
}

/** id seguro para gradiente SVG a partir del nombre de la serie. */
function gradId(name: string, idx: number): string {
  return `area-grad-${idx}-${name.replace(/[^a-z0-9]/gi, "")}`;
}

export function AreaChart({
  series = MOCK_AREA_SERIES,
  labels = MOCK_TIME_LABELS,
  height = 200,
  showLegend = true,
  showGrid = true,
  maxXTicks = 6,
  formatY,
  ariaLabel = "Gráfico de área",
  className,
  style,
}: AreaChartProps) {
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
      domain: [Math.min(0, min - pad), max + pad],
      range: [innerH, 0],
      nice: true,
    });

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
            <defs>
              {resolved.map((s, i) => (
                <LinearGradient
                  key={s.name}
                  id={gradId(s.name, i)}
                  from={s.color}
                  to={s.color}
                  fromOpacity={0.28}
                  toOpacity={0}
                />
              ))}
            </defs>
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
                const pts: Datum[] = s.data.map((v, i) => ({ i, v }));
                return (
                  <g key={s.name}>
                    <motion.g
                      initial={{ opacity: reduce ? 1 : 0 }}
                      animate={{ opacity: inView ? 1 : reduce ? 1 : 0 }}
                      transition={{ duration: reduce ? 0 : dur.slow, ease: easings.cine, delay: sIdx * 0.1 }}
                    >
                      <AreaClosed<Datum>
                        data={pts}
                        x={(d) => xScale(labels[d.i] ?? "") ?? 0}
                        y={(d) => yScale(d.v)}
                        yScale={yScale}
                        curve={curveMonotoneX}
                        fill={`url(#${gradId(s.name, sIdx)})`}
                        stroke="none"
                      />
                    </motion.g>
                    <LinePath<Datum>
                      data={pts}
                      x={(d) => xScale(labels[d.i] ?? "") ?? 0}
                      y={(d) => yScale(d.v)}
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
                  </g>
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
