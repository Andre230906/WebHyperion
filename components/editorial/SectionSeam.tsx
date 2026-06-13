/**
 * SectionSeam — costura asimétrica entre secciones.
 *
 * Combina un HatchRule que NO ocupa todo el ancho (sangrado lateral
 * intencional: arranca a `inset%` y termina antes del 100%), más una
 * etiqueta mono opcional y un índice tipo "03". Es el separador "no tan
 * simétrico" del cliente: el lado del índice y el sangrado dependen de
 * `align`.
 *
 * Decorativo/estructural, sin estado → componente de servidor.
 */

import clsx from "clsx";
import type { CSSProperties } from "react";
import { Caption } from "./Caption";
import { HatchRule } from "./HatchRule";

type Align = "left" | "right";
type Tone = "default" | "paper" | "auctoritas" | "north";

export interface SectionSeamProps {
  /** Etiqueta mono opcional (p.ej. "Donde operamos"). */
  label?: string;
  /** Índice corto opcional (p.ej. "03"). */
  index?: string;
  /** Lado del índice/etiqueta y del sangrado corto. Default "left". */
  align?: Align;
  /** Sangrado lateral en % (lado corto). Default 8. */
  inset?: number;
  /** Tono del rayado y del índice. Default "default". */
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
}

export function SectionSeam({
  label,
  index,
  align = "left",
  inset = 8,
  tone = "default",
  className,
  style,
}: SectionSeamProps) {
  const hasMeta = Boolean(index || label);
  // Asimetría: el lado del índice arranca a `inset`; el opuesto cierra antes
  // (≈ inset*3) para que la costura nunca quede centrada ni a sangre total.
  const lead = `${inset}%`;
  const trail = `${Math.min(inset * 3, 40)}%`;

  return (
    <div
      className={clsx("container-hyperion", className)}
      style={{ width: "100%", ...style }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          flexDirection: align === "right" ? "row-reverse" : "row",
          marginLeft: align === "left" ? lead : trail,
          marginRight: align === "right" ? lead : trail,
        }}
      >
        {hasMeta && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "baseline",
              gap: 10,
              flexShrink: 0,
              whiteSpace: "nowrap",
            }}
          >
            {index && (
              <Caption tone={tone === "default" ? "auctoritas" : tone} size="sm">
                {index}
              </Caption>
            )}
            {label && <Caption tone={tone}>{label}</Caption>}
          </span>
        )}
        <HatchRule variant="hatch" tone={tone} style={{ flex: "1 1 auto" }} />
      </div>
    </div>
  );
}
