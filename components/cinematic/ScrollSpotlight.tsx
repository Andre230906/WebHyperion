"use client";

/**
 * ScrollSpotlight — efecto Readymag spotlight sobre headlines.
 *
 * El texto se renderiza en mist (gris medio). Un spotlight gradient sigue
 * al cursor y revela el texto en paper (blanco institucional) donde pasa.
 * Mecánica: clip-path con radial-gradient mask + CSS vars --x --y que se
 * actualizan en pointermove.
 *
 * Uso restringido: para headlines premium específicos (cierre, manifiesto).
 * NO usar en muchos sitios — pierde su impacto.
 *
 * Desactivado en touch y reduced-motion.
 */

import { useEffect, useRef } from "react";

interface ScrollSpotlightProps {
  children: React.ReactNode;
  /** Tag del elemento. */
  as?: "h1" | "h2" | "h3" | "div" | "span" | "p";
  /** Radio del spotlight en px. Default 200. */
  radius?: number;
  /** Color base (sin spotlight). Default mist. */
  baseColor?: string;
  /** Color del spotlight. Default paper. */
  spotColor?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function ScrollSpotlight({
  children,
  as: Tag = "h2",
  radius = 200,
  baseColor = "var(--color-mist)",
  spotColor = "var(--color-paper)",
  className,
  style,
}: ScrollSpotlightProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!finePointer || prefersReduced) return;

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      el.style.setProperty("--spot-x", `${x}px`);
      el.style.setProperty("--spot-y", `${y}px`);
      el.style.setProperty("--spot-opacity", "1");
    };

    const onLeave = () => {
      el.style.setProperty("--spot-opacity", "0");
    };

    // Listener globalmente para que también funcione "cerca" del elemento
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Tag dinámico con createElement para evitar problema de tipos React 19
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Element = Tag as any;

  return (
    <Element
      ref={ref}
      className={className}
      style={
        {
          position: "relative",
          color: baseColor,
          backgroundImage: `radial-gradient(${radius}px circle at var(--spot-x, -200px) var(--spot-y, -200px), ${spotColor} 0%, ${spotColor} 30%, ${baseColor} 70%)`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          transition: "all 250ms cubic-bezier(0.2,0.85,0.25,1)",
          "--spot-opacity": "0",
          ...style,
        } as React.CSSProperties
      }
    >
      {children}
    </Element>
  );
}
