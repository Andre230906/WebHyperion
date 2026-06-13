/**
 * Pull-quote editorial — el único lugar autorizado para serif italic.
 * Instrument Serif italic 400, 28-44px, max 30ch, color paper.
 *
 * Para frases destacadas dentro de un párrafo, citas, o el manifesto.
 * Estilo Foreign Affairs / Linear Method.
 */

import clsx from "clsx";
import type { CSSProperties } from "react";

type Size = "sm" | "md" | "lg" | "xl";

const SIZE: Record<Size, string> = {
  sm: "clamp(22px, 2.6vw, 32px)",
  md: "clamp(28px, 3.2vw, 44px)",
  lg: "clamp(36px, 4.4vw, 64px)",
  xl: "clamp(56px, 7vw, 120px)",
};

type Tone = "paper" | "plasma" | "auctoritas" | "mist";
const COLOR: Record<Tone, string> = {
  paper: "var(--color-paper)",
  plasma: "var(--color-plasma)",
  auctoritas: "var(--color-auctoritas)",
  mist: "var(--color-mist)",
};

interface PullProps {
  children: React.ReactNode;
  size?: Size;
  tone?: Tone;
  /** Ancho máximo en caracteres. Default 30. */
  maxCh?: number;
  className?: string;
  style?: CSSProperties;
  as?: "p" | "blockquote" | "div";
}

export function Pull({
  children,
  size = "md",
  tone = "paper",
  maxCh = 30,
  className,
  style,
  as: Tag = "blockquote",
}: PullProps) {
  return (
    <Tag
      className={clsx(className)}
      style={{
        fontFamily: "var(--font-instrument-serif)",
        fontStyle: "italic",
        fontSize: SIZE[size],
        fontWeight: 400,
        lineHeight: 1.18,
        letterSpacing: "-0.015em",
        color: COLOR[tone],
        maxWidth: `${maxCh}ch`,
        textWrap: "balance",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
