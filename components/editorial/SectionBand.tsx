/**
 * SectionBand — wrapper de sección con personalidad propia.
 *
 *   - mode: "dark" (obsidian) · "light" (.section-light bone/ink) ·
 *           "tint" (graphite, superficie alterna sutil).
 *   - padTop / padBottom: padding vertical ASIMÉTRICO con defaults grandes
 *     y distintos (tokens --pad-asym-1 / --pad-asym-2; se reducen en mobile).
 *   - seamTop / seamBottom: render de SectionSeam (true = costura por
 *     defecto, u objeto de props para configurarla).
 *   - bleed: rompe el container (contenido a sangre completa).
 *
 * Presentacional, sin estado → componente de servidor.
 */

import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";
import { SectionSeam, type SectionSeamProps } from "./SectionSeam";

type Mode = "dark" | "light" | "tint";
type Seam = boolean | SectionSeamProps;

const MODE_BG: Record<Mode, string | undefined> = {
  dark: "var(--color-obsidian)",
  light: undefined, // lo aporta .section-light
  tint: "var(--color-graphite)",
};

interface SectionBandProps {
  children: ReactNode;
  /** Fondo/contexto de color. Default "dark". */
  mode?: Mode;
  /** Padding superior. Default --pad-asym-1 (lado dominante). */
  padTop?: number | string;
  /** Padding inferior. Default --pad-asym-2 (asimetría intencional). */
  padBottom?: number | string;
  /** Costura superior: true = por defecto, u objeto de props de SectionSeam. */
  seamTop?: Seam;
  /** Costura inferior: true = por defecto, u objeto de props de SectionSeam. */
  seamBottom?: Seam;
  /** Si true, el contenido va a sangre completa (sin container). */
  bleed?: boolean;
  id?: string;
  as?: "section" | "div" | "article";
  className?: string;
  style?: CSSProperties;
}

/** Normaliza el valor de seam a props (o null si no se pinta). */
function seamProps(seam: Seam | undefined): SectionSeamProps | null {
  if (!seam) return null;
  return seam === true ? {} : seam;
}

export function SectionBand({
  children,
  mode = "dark",
  padTop = "var(--pad-asym-1)",
  padBottom = "var(--pad-asym-2)",
  seamTop,
  seamBottom,
  bleed = false,
  id,
  as: Tag = "section",
  className,
  style,
}: SectionBandProps) {
  const top = seamProps(seamTop);
  const bottom = seamProps(seamBottom);

  return (
    <Tag
      id={id}
      className={clsx(mode === "light" && "section-light", className)}
      style={{
        position: "relative",
        paddingTop: top ? undefined : padTop,
        paddingBottom: bottom ? undefined : padBottom,
        background: MODE_BG[mode],
        ...style,
      }}
    >
      {top && (
        <div style={{ paddingTop: padTop, paddingBottom: padTop }}>
          <SectionSeam {...top} />
        </div>
      )}

      {bleed ? (
        children
      ) : (
        <div className="container-hyperion">{children}</div>
      )}

      {bottom && (
        <div style={{ paddingTop: padBottom, paddingBottom: padBottom }}>
          <SectionSeam {...bottom} />
        </div>
      )}
    </Tag>
  );
}
