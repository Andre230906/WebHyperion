"use client";

/**
 * GlassPanel — liquid-glass institucional.
 *
 * Adaptado de Max Reed / Equilibrium liquid-glass pattern. backdrop-filter
 * blur 14px + saturate 130% + inset box-shadow 1px paper-tint + gradient
 * pseudo-border para que el panel parezca cristal sobre obsidian.
 *
 * Uso restringido — máximo 3 lugares por página (nav, card lateral de Atlas,
 * card detalle de Polaris). Demasiado glass se siente barato.
 *
 * Variants:
 *   - obsidian: glass sobre fondo obsidian (default — semi-translucente oscuro)
 *   - graphite: glass sobre fondo graphite (más claro)
 *   - inverse: glass sobre fondo paper (modo claro)
 */

import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";

type Tone = "obsidian" | "graphite" | "inverse";

const TONE_BG: Record<Tone, string> = {
  obsidian: "rgba(10, 9, 8, 0.62)",
  graphite: "rgba(20, 21, 26, 0.55)",
  inverse: "rgba(232, 229, 222, 0.6)",
};

const TONE_BORDER: Record<Tone, string> = {
  obsidian: "rgba(232, 229, 222, 0.12)",
  graphite: "rgba(232, 229, 222, 0.14)",
  inverse: "rgba(10, 9, 8, 0.18)",
};

const TONE_INSET: Record<Tone, string> = {
  obsidian: "inset 0 1px 0 0 rgba(232, 229, 222, 0.06)",
  graphite: "inset 0 1px 0 0 rgba(232, 229, 222, 0.08)",
  inverse: "inset 0 1px 0 0 rgba(255, 255, 255, 0.45)",
};

interface GlassPanelProps {
  children: ReactNode;
  tone?: Tone;
  /** Padding interno. Default 32. */
  padding?: number | string;
  /** Border-radius. Default 2 (institucional, casi recto). */
  radius?: number;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "section" | "article" | "aside";
  id?: string;
}

export function GlassPanel({
  children,
  tone = "obsidian",
  padding = 32,
  radius = 2,
  className,
  style,
  as: Tag = "div",
  id,
}: GlassPanelProps) {
  return (
    <Tag
      id={id}
      className={clsx(className)}
      style={{
        position: "relative",
        padding,
        borderRadius: radius,
        background: TONE_BG[tone],
        backdropFilter: "blur(14px) saturate(130%)",
        WebkitBackdropFilter: "blur(14px) saturate(130%)",
        border: `1px solid ${TONE_BORDER[tone]}`,
        boxShadow: TONE_INSET[tone],
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
