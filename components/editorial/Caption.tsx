/**
 * Caption — texto técnico mono micro.
 * JetBrains Mono 400/500, 10-12px, tracking 0.18em.
 *
 * Para metadata, códigos de documento, eyebrows técnicos, captions
 * editoriales. Variantes tonales restringidas:
 *   - default: mist (gris medio)
 *   - paper: paper (claro)
 *   - auctoritas: dorado institucional, momentos de autoridad
 *   - archive: cinnabar/archive, sólo para sellos editoriales puntuales
 *
 * NO badges grandes. NO pulse. NO StatusDot. Solo texto técnico discreto.
 */

import clsx from "clsx";
import type { CSSProperties } from "react";

type Tone = "default" | "paper" | "auctoritas" | "archive" | "north";

const COLOR: Record<Tone, string> = {
  default: "var(--color-mist)",
  paper: "var(--color-paper)",
  auctoritas: "var(--color-auctoritas)",
  archive: "var(--color-archive)",
  north: "var(--color-north)",
};

interface CaptionProps {
  children: React.ReactNode;
  tone?: Tone;
  size?: "xs" | "sm";
  uppercase?: boolean;
  className?: string;
  style?: CSSProperties;
  as?: "span" | "div" | "p";
}

export function Caption({
  children,
  tone = "default",
  size = "sm",
  uppercase = true,
  className,
  style,
  as: Tag = "span",
}: CaptionProps) {
  return (
    <Tag
      className={clsx(className)}
      style={{
        fontFamily: "var(--font-jetbrains-mono)",
        fontSize: size === "xs" ? 10 : 11,
        fontWeight: 500,
        letterSpacing: "0.18em",
        textTransform: uppercase ? "uppercase" : "none",
        color: COLOR[tone],
        lineHeight: 1.4,
        fontVariantNumeric: "tabular-nums",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
