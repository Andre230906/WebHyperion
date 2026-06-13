/**
 * Lede — primer párrafo de una sección, peso medio, tamaño intermedio.
 * Instrument Sans 500, 22-26px, max 36ch, color paper.
 *
 * Es la frase puente entre el headline y el body. Tiene presencia
 * tipográfica pero no compite con el headline.
 */

import clsx from "clsx";
import type { CSSProperties } from "react";

type Tone = "paper" | "plasma" | "mist" | "obsidian";

const COLOR: Record<Tone, string> = {
  paper: "var(--color-paper)",
  plasma: "var(--color-plasma)",
  mist: "var(--color-mist)",
  obsidian: "var(--color-obsidian)",
};

interface LedeProps {
  children: React.ReactNode;
  tone?: Tone;
  /** Ancho máximo en caracteres. Default 38. */
  maxCh?: number;
  className?: string;
  style?: CSSProperties;
  as?: "p" | "div";
}

export function Lede({
  children,
  tone = "paper",
  maxCh = 38,
  className,
  style,
  as: Tag = "p",
}: LedeProps) {
  return (
    <Tag
      className={clsx(className)}
      style={{
        fontFamily: "var(--font-instrument-sans)",
        fontSize: "clamp(20px, 1.8vw, 26px)",
        fontWeight: 500,
        lineHeight: 1.4,
        letterSpacing: "-0.01em",
        color: COLOR[tone],
        maxWidth: `${maxCh}ch`,
        textWrap: "pretty",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
