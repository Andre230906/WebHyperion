/**
 * Number — numeración editorial gigante tipo Stripe Press / Linear Method.
 * Instrument Sans 500, clamp 120-240px, tabular-nums, line-height 0.85.
 *
 * "01", "02", "03" — numera capítulos, secciones, momentos.
 * El número es decoración estructural — la marca de archivo institucional.
 *
 * Tono default: mist (gris medio para no competir con headlines).
 * Tono auctoritas: dorado raro, para el cierre del sitio.
 */

import clsx from "clsx";
import type { CSSProperties } from "react";

type Tone = "mist" | "paper" | "auctoritas" | "obsidian" | "outline";

const COLOR: Record<Tone, string> = {
  mist: "var(--color-mist)",
  paper: "var(--color-paper)",
  auctoritas: "var(--color-auctoritas)",
  obsidian: "var(--color-obsidian)",
  outline: "transparent",
};

type Size = "md" | "lg" | "xl" | "xxl";

const SIZE: Record<Size, string> = {
  md: "clamp(64px, 8vw, 120px)",
  lg: "clamp(96px, 11vw, 168px)",
  xl: "clamp(120px, 14vw, 200px)",
  xxl: "clamp(140px, 18vw, 280px)",
};

interface NumberProps {
  value: string | number;
  tone?: Tone;
  size?: Size;
  /** Si true, aplica outline (text-stroke) en vez de fill. */
  outline?: boolean;
  className?: string;
  style?: CSSProperties;
  as?: "span" | "div";
}

export function Number({
  value,
  tone = "mist",
  size = "lg",
  outline = false,
  className,
  style,
  as: Tag = "span",
}: NumberProps) {
  const display = typeof value === "number" ? String(value).padStart(2, "0") : value;

  return (
    <Tag
      aria-hidden="true"
      className={clsx(className)}
      style={{
        fontFamily: "var(--font-instrument-sans)",
        fontSize: SIZE[size],
        fontWeight: 500,
        letterSpacing: "-0.06em",
        lineHeight: 0.85,
        color: outline ? "transparent" : COLOR[tone],
        WebkitTextStroke: outline ? "1px var(--color-mist)" : undefined,
        fontVariantNumeric: "tabular-nums",
        display: "inline-block",
        ...style,
      }}
    >
      {display}
    </Tag>
  );
}
