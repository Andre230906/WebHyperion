/**
 * NoiseOverlay — capa de grano editorial muy sutil para cards.
 *
 * Adaptado de Max Reed template noise-overlay pattern. SVG fractal noise
 * inline (sin asset adicional) sobre cualquier card con mix-blend overlay.
 * Opacidad 0.025 — apenas perceptible pero da textura premium tipo papel
 * de archivo institucional.
 *
 * Uso: envuelve la card con position:relative y este componente con
 * position:absolute inset:0 pointer-events:none.
 */

import type { CSSProperties } from "react";

interface NoiseOverlayProps {
  /** Opacidad. Default 0.025. Más alto = más visible (cuidado). */
  opacity?: number;
  /** Z-index. Default 1. */
  zIndex?: number;
  className?: string;
  style?: CSSProperties;
}

const NOISE_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.94 0 0 0 0 0.91 0 0 0 0 0.86 0 0 0 0.5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function NoiseOverlay({
  opacity = 0.025,
  zIndex = 1,
  className,
  style,
}: NoiseOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: NOISE_SVG,
        opacity,
        mixBlendMode: "overlay",
        pointerEvents: "none",
        zIndex,
        ...style,
      }}
    />
  );
}
