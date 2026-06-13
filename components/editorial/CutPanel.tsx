/**
 * CutPanel — panel con esquina(s) cortada(s) estilo Palantir/Anduril.
 *
 * El corte (notch diagonal) se hace con `clip-path: polygon(...)`. Como
 * clip-path recorta cualquier `border`, el borde se dibuja con la técnica
 * de doble capa: un contenedor exterior pintado del color del borde y un
 * inner pintado del relleno, ambos con el MISMO clip-path. El inner queda
 * inset 1px (vía el padding del exterior), así que el exterior asoma como
 * un borde uniforme — también en la diagonal del corte.
 *
 * Sin estado ni efectos → componente de servidor (sin "use client").
 */

import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";

type Tone = "obsidian" | "graphite" | "light";
type Corner = "tl" | "tr" | "bl" | "br" | "tr-bl";

/** Relleno por tono. Explícito para verse bien en claro y oscuro. */
const TONE_FILL: Record<Tone, string> = {
  obsidian: "var(--color-obsidian)",
  graphite: "var(--color-graphite)",
  light: "var(--color-bone)",
};

/** Color del borde por tono (la capa exterior). */
const TONE_BORDER: Record<Tone, string> = {
  obsidian: "rgba(232, 229, 222, 0.16)",
  graphite: "rgba(232, 229, 222, 0.12)",
  light: "rgba(20, 20, 15, 0.16)",
};

/**
 * Polígonos de recorte por esquina. El notch se mide en px desde la
 * esquina afectada. Mismo polígono para exterior e inner: el inset de 1px
 * (padding del exterior) genera el grosor del borde.
 */
const CLIP: Record<Corner, (n: number) => string> = {
  tl: (n) => `polygon(${n}px 0, 100% 0, 100% 100%, 0 100%, 0 ${n}px)`,
  tr: (n) => `polygon(0 0, calc(100% - ${n}px) 0, 100% ${n}px, 100% 100%, 0 100%)`,
  bl: (n) => `polygon(0 0, 100% 0, 100% 100%, ${n}px 100%, 0 calc(100% - ${n}px))`,
  br: (n) => `polygon(0 0, 100% 0, 100% calc(100% - ${n}px), calc(100% - ${n}px) 100%, 0 100%)`,
  "tr-bl": (n) =>
    `polygon(0 0, calc(100% - ${n}px) 0, 100% ${n}px, 100% 100%, ${n}px 100%, 0 calc(100% - ${n}px))`,
};

interface CutPanelProps {
  children: ReactNode;
  /** Fondo y borde del panel. Default "graphite". */
  tone?: Tone;
  /** Esquina(s) a cortar. */
  corner: Corner;
  /** Tamaño del corte diagonal en px. Default 18. */
  notch?: number;
  /** Padding interno (contenido). Default 28. */
  padding?: number | string;
  /** Etiqueta del elemento raíz. Default "div". */
  as?: "div" | "section" | "article" | "aside";
  className?: string;
  style?: CSSProperties;
  id?: string;
}

export function CutPanel({
  children,
  tone = "graphite",
  corner,
  notch = 18,
  padding = 28,
  as: Tag = "div",
  className,
  style,
  id,
}: CutPanelProps) {
  const clip = CLIP[corner](notch);

  return (
    <Tag
      id={id}
      className={clsx(className)}
      style={{
        position: "relative",
        // La capa exterior es el "borde": padding 1px revela el inner inset.
        padding: 1,
        background: TONE_BORDER[tone],
        clipPath: clip,
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          padding,
          background: TONE_FILL[tone],
          clipPath: clip,
        }}
      >
        {children}
      </div>
    </Tag>
  );
}
