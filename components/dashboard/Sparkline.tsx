/**
 * Sparkline — mini línea SVG inline para meter en filas/cards.
 *
 * Sin dependencias: calcula el path a mano sobre un viewBox normalizado y
 * escala vía `preserveAspectRatio="none"` para llenar el contenedor. Stateless
 * (no anima por sí sola — vive dentro de filas que ya tienen su propio stagger).
 */

import type { CSSProperties } from "react";
import { MOCK_SPARKLINE } from "./mock";

interface SparklineProps {
  /** Serie a dibujar. Default: MOCK_SPARKLINE. */
  data?: number[];
  width?: number;
  height?: number;
  color?: string;
  /** Si true, rellena el área bajo la línea con un degradado tenue. */
  fill?: boolean;
  strokeWidth?: number;
  className?: string;
  style?: CSSProperties;
}

export function Sparkline({
  data = MOCK_SPARKLINE,
  width = 72,
  height = 24,
  color = "var(--color-volt)",
  fill = false,
  strokeWidth = 1.5,
  className,
  style,
}: SparklineProps) {
  if (data.length < 2) return null;

  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const stepX = width / (data.length - 1);

  // Padding vertical para que picos/valles no se corten con el stroke.
  const pad = strokeWidth + 0.5;
  const usableH = height - pad * 2;

  const points = data.map((value, i) => {
    const x = i * stepX;
    const y = pad + (1 - (value - min) / span) * usableH;
    return [x, y] as const;
  });

  const line = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`)
    .join(" ");

  const last = points[points.length - 1];
  const area =
    last !== undefined
      ? `${line} L${width} ${height} L0 ${height} Z`
      : undefined;
  const gradId = `spark-${Math.round(width)}-${Math.round(height)}-${data.length}`;

  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ display: "block", overflow: "visible", ...style }}
    >
      {fill && area && (
        <>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.22} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#${gradId})`} stroke="none" />
        </>
      )}
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
