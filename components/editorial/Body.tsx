/**
 * Body editorial — párrafo institucional largo.
 * Instrument Sans 400, 16-18px, line-height 1.7, max 62ch, color mist.
 *
 * Para el cuerpo principal del texto. Generoso en line-height para que
 * los párrafos densos respiren — Foreign Affairs / New Yorker / Stripe Press.
 */

import clsx from "clsx";
import type { CSSProperties } from "react";

type Size = "sm" | "base" | "lg";
type Tone = "paper" | "plasma" | "mist" | "obsidian";

const SIZE: Record<Size, number> = { sm: 14, base: 16, lg: 18 };
const COLOR: Record<Tone, string> = {
  paper: "var(--color-paper)",
  plasma: "var(--color-plasma)",
  mist: "var(--color-mist)",
  obsidian: "var(--color-obsidian)",
};

interface BodyProps {
  children: React.ReactNode;
  size?: Size;
  tone?: Tone;
  /** Ancho máximo en caracteres. Default 62. */
  maxCh?: number;
  className?: string;
  style?: CSSProperties;
  as?: "p" | "div" | "span";
}

export function Body({
  children,
  size = "base",
  tone = "mist",
  maxCh = 62,
  className,
  style,
  as: Tag = "p",
}: BodyProps) {
  return (
    <Tag
      className={clsx(className)}
      style={{
        fontFamily: "var(--font-instrument-sans)",
        fontSize: SIZE[size],
        fontWeight: 400,
        lineHeight: 1.7,
        letterSpacing: "-0.005em",
        color: COLOR[tone],
        maxWidth: `${maxCh}ch`,
        fontVariantNumeric: "tabular-nums",
        textWrap: "pretty",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
