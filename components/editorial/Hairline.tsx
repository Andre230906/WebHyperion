/**
 * Hairline — divisor editorial sutil.
 *
 * Variantes:
 *   - horizontal | vertical
 *   - full (linear) | gradient (transparent → mist → transparent)
 *   - tone: default mist, paper, auctoritas
 *
 * Reemplaza el uso de "border-bottom: 1px solid var(--color-gray-70)"
 * que se repetía en v2. Más institucional, más editorial.
 */

import clsx from "clsx";
import type { CSSProperties } from "react";

type Orient = "horizontal" | "vertical";
type Style = "solid" | "gradient";
type Tone = "default" | "paper" | "auctoritas";

const COLOR: Record<Tone, string> = {
  default: "var(--color-mist)",
  paper: "var(--color-paper)",
  auctoritas: "var(--color-auctoritas)",
};

interface HairlineProps {
  orient?: Orient;
  variant?: Style;
  tone?: Tone;
  /** Opacity adicional (0-1). Default 0.35 — el hairline es sutil. */
  opacity?: number;
  /** Margen vertical (horizontal=margin-block, vertical=margin-inline). */
  spacing?: number | string;
  className?: string;
  style?: CSSProperties;
}

export function Hairline({
  orient = "horizontal",
  variant = "solid",
  tone = "default",
  opacity = 0.35,
  spacing,
  className,
  style,
}: HairlineProps) {
  const c = COLOR[tone];

  if (orient === "vertical") {
    return (
      <span
        aria-hidden="true"
        className={clsx(className)}
        style={{
          display: "inline-block",
          width: 1,
          alignSelf: "stretch",
          minHeight: 24,
          background:
            variant === "gradient"
              ? `linear-gradient(180deg, transparent 0%, ${c} 50%, transparent 100%)`
              : c,
          opacity,
          marginInline: spacing,
          ...style,
        }}
      />
    );
  }

  return (
    <hr
      aria-hidden="true"
      className={clsx(className)}
      style={{
        width: "100%",
        height: 1,
        border: 0,
        background:
          variant === "gradient"
            ? `linear-gradient(90deg, transparent 0%, ${c} 50%, transparent 100%)`
            : c,
        opacity,
        marginBlock: spacing,
        ...style,
      }}
    />
  );
}
