"use client";

/**
 * MagneticLink — link institucional discreto.
 *
 * Reemplaza el Button cinnabar gritón del v1/v2 por un link al estilo Hermès:
 *   - Solo texto + arrow micro a la derecha
 *   - Hairline inferior gradient paper→transparent que se anima
 *     de 0% a 100% en hover (no underline binario)
 *   - Magnético sutil (radio 60px, strength 8px)
 *
 * Variantes tonales:
 *   - paper:       texto blanco, hairline paper (default sobre obsidian)
 *   - obsidian:    texto negro, hairline obsidian (sobre paper)
 *   - auctoritas:  texto dorado, momentos premium
 *
 * Tamaños:
 *   - sm: caption mono 11px (links de footer/nav)
 *   - md: sans 14px (CTAs estándar)
 *   - lg: sans 18px (hero CTA)
 */

import Link from "next/link";
import clsx from "clsx";
import { useState } from "react";
import { useMagnetic } from "@/lib/interactive/useMagnetic";
import { easeCine } from "@/lib/motion";

type Tone = "paper" | "obsidian" | "auctoritas" | "mist";
type Size = "sm" | "md" | "lg";

const TONE_COLOR: Record<Tone, string> = {
  paper: "var(--color-paper)",
  obsidian: "var(--color-obsidian)",
  auctoritas: "var(--color-auctoritas)",
  mist: "var(--color-mist)",
};

const SIZE_PX: Record<Size, { fs: number; arrow: number; pad: number }> = {
  sm: { fs: 11, arrow: 11, pad: 6 },
  md: { fs: 14, arrow: 14, pad: 8 },
  lg: { fs: 18, arrow: 18, pad: 10 },
};

interface MagneticLinkProps {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  size?: Size;
  /** Si false, no aplica magnetic effect (más sobrio). */
  magnetic?: boolean;
  /** Forzar el arrow al final (true por default). */
  arrow?: boolean;
  /** Si caption mono (small caps tracking ancho), o normal sans. */
  mono?: boolean;
  /** aria-label descriptivo. */
  "aria-label"?: string;
  className?: string;
  external?: boolean;
}

export function MagneticLink({
  href,
  children,
  tone = "paper",
  size = "md",
  magnetic = true,
  arrow = true,
  mono = false,
  external,
  className,
  ...rest
}: MagneticLinkProps) {
  const [hovered, setHovered] = useState(false);
  const ref = useMagnetic<HTMLAnchorElement>({
    radius: magnetic ? 60 : 0,
    strength: magnetic ? 8 : 0,
    innerStrength: magnetic ? 3 : 0,
  });

  const isExternal =
    external ?? (href.startsWith("http") || href.startsWith("mailto:"));

  const px = SIZE_PX[size];
  const color = TONE_COLOR[tone];

  const baseStyle: React.CSSProperties = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    gap: px.pad,
    color,
    fontFamily: mono
      ? "var(--font-jetbrains-mono)"
      : "var(--font-instrument-sans)",
    fontSize: px.fs,
    fontWeight: mono ? 500 : 500,
    letterSpacing: mono ? "0.18em" : "-0.005em",
    textTransform: mono ? "uppercase" : "none",
    paddingBottom: 6,
    transition: `color ${0.25}s ${easeCine}`,
    willChange: "transform",
    cursor: "pointer",
  };

  // Hairline inferior gradient — animado de 0% a 100% en hover
  const hairline = (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 1,
        background: `linear-gradient(90deg, ${color} 0%, ${color} 50%, transparent 100%)`,
        transformOrigin: "left center",
        transform: hovered ? "scaleX(1)" : "scaleX(0.35)",
        opacity: hovered ? 1 : 0.5,
        transition: `transform ${0.5}s ${easeCine}, opacity ${0.25}s ${easeCine}`,
      }}
    />
  );

  const content = (
    <>
      <span className="magnetic-inner" style={{ display: "inline-block" }}>
        {children}
      </span>
      {arrow && (
        <span
          className="magnetic-inner"
          aria-hidden="true"
          style={{
            display: "inline-block",
            fontFamily: "var(--font-instrument-sans)",
            fontSize: px.arrow,
            transform: hovered ? "translateX(4px)" : "translateX(0)",
            transition: `transform ${0.4}s ${easeCine}`,
          }}
        >
          →
        </span>
      )}
      {hairline}
    </>
  );

  const eventHandlers = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  };

  if (isExternal) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        target={href.startsWith("mailto:") ? undefined : "_blank"}
        rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
        className={clsx(className)}
        style={baseStyle}
        {...eventHandlers}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      ref={ref as React.Ref<HTMLAnchorElement>}
      href={href}
      className={clsx(className)}
      style={baseStyle}
      {...eventHandlers}
      {...rest}
    >
      {content}
    </Link>
  );
}
