/**
 * Heading editorial — Hyperion v3 Auctoritas
 *
 * Escala editorial Foreign Affairs / Stripe Press / Linear Method.
 * Instrument Sans en pesos medios (400/500/600) — NUNCA extra-bold.
 * El peso visual viene del tamaño y del espacio, no del grosor de la letra.
 *
 * Niveles:
 *   - display: clamp 96-220px  (cierre / manifiesto)
 *   - hero:    clamp 64-160px  (hero principal)
 *   - section: clamp 48-96px   (sección estándar)
 *   - sub:     clamp 32-56px   (subsección)
 *   - eyebrow: clamp 22-32px   (encabezado pequeño)
 *
 * Reglas:
 *   - Cero italic por default (la propiedad `serif` activa Instrument Serif italic).
 *   - Tracking apretado pero no agresivo (-0.025em a -0.04em según nivel).
 *   - Line-height generoso 0.95-1.1 para que respire.
 */

import clsx from "clsx";
import type { CSSProperties } from "react";

type Level = "display" | "hero" | "section" | "sub" | "eyebrow";
type Tone = "plasma" | "paper" | "obsidian" | "mist" | "north" | "auctoritas";

const FONT_SIZE: Record<Level, string> = {
  display: "clamp(96px, 14vw, 220px)",
  hero: "clamp(64px, 10vw, 160px)",
  section: "clamp(48px, 7vw, 96px)",
  sub: "clamp(32px, 4vw, 56px)",
  eyebrow: "clamp(22px, 2.5vw, 32px)",
};

const LINE_HEIGHT: Record<Level, number> = {
  display: 0.92,
  hero: 0.94,
  section: 1.0,
  sub: 1.08,
  eyebrow: 1.15,
};

const TRACKING: Record<Level, string> = {
  display: "-0.04em",
  hero: "-0.035em",
  section: "-0.03em",
  sub: "-0.02em",
  eyebrow: "-0.012em",
};

const WEIGHT: Record<Level, number> = {
  display: 500,
  hero: 500,
  section: 500,
  sub: 500,
  eyebrow: 600,
};

const COLOR: Record<Tone, string> = {
  plasma: "var(--color-plasma)",
  paper: "var(--color-paper)",
  obsidian: "var(--color-obsidian)",
  mist: "var(--color-mist)",
  north: "var(--color-north)",
  auctoritas: "var(--color-auctoritas)",
};

const TAG_FOR: Record<Level, "h1" | "h2" | "h3" | "h4"> = {
  display: "h1",
  hero: "h1",
  section: "h2",
  sub: "h3",
  eyebrow: "h4",
};

interface HeadingProps {
  children: React.ReactNode;
  level?: Level;
  tone?: Tone;
  /** Si true, usa Instrument Serif italic. Solo para momentos editoriales. */
  serif?: boolean;
  /** Si true, uppercase. */
  uppercase?: boolean;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  style?: CSSProperties;
  id?: string;
}

export function Heading({
  children,
  level = "section",
  tone = "paper",
  serif = false,
  uppercase = false,
  as,
  className,
  style,
  id,
}: HeadingProps) {
  const Tag = as ?? TAG_FOR[level];
  const finalFamily = serif ? "var(--font-instrument-serif)" : "var(--font-instrument-sans)";
  return (
    <Tag
      id={id}
      className={clsx(className)}
      style={{
        fontFamily: finalFamily,
        fontStyle: serif ? "italic" : "normal",
        fontWeight: serif ? 400 : WEIGHT[level],
        fontSize: FONT_SIZE[level],
        letterSpacing: TRACKING[level],
        lineHeight: LINE_HEIGHT[level],
        color: COLOR[tone],
        textTransform: uppercase ? "uppercase" : "none",
        textWrap: "balance",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
