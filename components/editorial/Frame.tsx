/**
 * Frame — contenedor editorial con hairline opcional en uno o varios bordes.
 *
 * Cero corner-brackets militares. Solo hairlines editoriales finas.
 * Estilo Foreign Affairs / Linear Method / Stripe Press.
 *
 * Props:
 *   - lines: which sides have a hairline (top, bottom, left, right, all)
 *   - padding: padding interno configurable (default 32px)
 *   - container: si true, ancho máximo container-hyperion centrado
 *   - tone: color del hairline
 */

import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";

type Side = "top" | "bottom" | "left" | "right";
type Tone = "default" | "paper" | "auctoritas";

const TONE_COLOR: Record<Tone, string> = {
  default: "var(--color-mist)",
  paper: "var(--color-paper)",
  auctoritas: "var(--color-auctoritas)",
};

interface FrameProps {
  children: ReactNode;
  /** Lados con hairline. Puede ser un único side o un array. */
  lines?: Side[] | "all" | "none";
  /** Padding interno. Default 32. */
  padding?: number | string;
  /** Si true, usa max-width container. */
  container?: boolean;
  /** Tono del hairline. */
  tone?: Tone;
  /** Opacidad del hairline (0-1). Default 0.3. */
  lineOpacity?: number;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "section" | "article" | "aside";
  id?: string;
}

export function Frame({
  children,
  lines = "none",
  padding = 32,
  container = false,
  tone = "default",
  lineOpacity = 0.3,
  className,
  style,
  as: Tag = "div",
  id,
}: FrameProps) {
  const sides: Side[] = lines === "all"
    ? ["top", "bottom", "left", "right"]
    : lines === "none"
      ? []
      : lines;

  const borderColor = TONE_COLOR[tone];
  const borderStyle = `1px solid ${borderColor}`;

  return (
    <Tag
      id={id}
      className={clsx(container && "container-hyperion", className)}
      style={{
        position: "relative",
        padding,
        borderTop: sides.includes("top") ? borderStyle : undefined,
        borderBottom: sides.includes("bottom") ? borderStyle : undefined,
        borderLeft: sides.includes("left") ? borderStyle : undefined,
        borderRight: sides.includes("right") ? borderStyle : undefined,
        opacity: 1,
        ...style,
        // Hairlines via opacity wrapper para no afectar contenido
        ...(sides.length > 0
          ? {
              borderTopColor: sides.includes("top") ? `rgba(105, 107, 111, ${lineOpacity})` : undefined,
              borderBottomColor: sides.includes("bottom") ? `rgba(105, 107, 111, ${lineOpacity})` : undefined,
              borderLeftColor: sides.includes("left") ? `rgba(105, 107, 111, ${lineOpacity})` : undefined,
              borderRightColor: sides.includes("right") ? `rgba(105, 107, 111, ${lineOpacity})` : undefined,
            }
          : {}),
      }}
    >
      {children}
    </Tag>
  );
}
