/**
 * HatchRule — regla/separador rayado horizontal.
 *
 * Tres variantes de patrón sobre un `repeating-linear-gradient`:
 *   - hatch:  rayado diagonal a 45° (banda fina tipo plano técnico)
 *   - dashed: guiones horizontales
 *   - solid:  línea llena (equivalente a un hairline)
 *
 * El color sale de un token por `tone`; la altura y la opacidad son
 * configurables. Decorativo → aria-hidden, sin estado ni efectos.
 */

import clsx from "clsx";
import type { CSSProperties } from "react";

type Variant = "hatch" | "dashed" | "solid";
type Tone = "default" | "paper" | "auctoritas" | "north";

const TONE_COLOR: Record<Tone, string> = {
  default: "var(--color-mist)",
  paper: "var(--color-paper)",
  auctoritas: "var(--color-auctoritas)",
  north: "var(--color-north)",
};

/** Altura por defecto según variante (la banda rayada necesita más alto). */
const DEFAULT_HEIGHT: Record<Variant, number> = {
  hatch: 8,
  dashed: 2,
  solid: 1,
};

/** Construye el background del patrón con el color resuelto. */
function patternFor(variant: Variant, color: string): string {
  switch (variant) {
    case "hatch":
      return `repeating-linear-gradient(45deg, ${color} 0, ${color} 1px, transparent 1px, transparent 7px)`;
    case "dashed":
      return `repeating-linear-gradient(90deg, ${color} 0, ${color} 8px, transparent 8px, transparent 16px)`;
    case "solid":
      return color;
  }
}

interface HatchRuleProps {
  variant?: Variant;
  tone?: Tone;
  /** Alto en px. Default según variante (hatch 8, dashed 2, solid 1). */
  height?: number;
  /** Opacidad del patrón (0-1). Default 0.45 — el separador es sutil. */
  opacity?: number;
  className?: string;
  style?: CSSProperties;
}

export function HatchRule({
  variant = "hatch",
  tone = "default",
  height,
  opacity = 0.45,
  className,
  style,
}: HatchRuleProps) {
  const color = TONE_COLOR[tone];

  return (
    <span
      aria-hidden="true"
      className={clsx(className)}
      style={{
        display: "block",
        width: "100%",
        height: height ?? DEFAULT_HEIGHT[variant],
        background: patternFor(variant, color),
        opacity,
        ...style,
      }}
    />
  );
}
