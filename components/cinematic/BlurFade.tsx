"use client";

/**
 * BlurFade — wrapper signature reveal del v4.
 *
 * Inspirado en Equilibrium template + Apple keynote. La firma de movimiento
 * del v4 es: el elemento descomprime su luz al entrar al viewport.
 *
 * Reemplaza progresivamente a Reveal en lugares donde queremos más impacto
 * cinemático. Reveal (translateY only) sigue existiendo para casos donde
 * no se quiere el blur (texto pequeño, listas largas — el blur penaliza
 * legibilidad mientras dura).
 *
 * Props:
 *   - delay: segundos antes de iniciar (cuando ya entró al viewport)
 *   - distance: px de translateY inicial (default 20)
 *   - blurAmount: px de filter blur inicial (default 10)
 *   - duration: segundos (default 1.2 = ceremonial)
 *   - once: dispara una sola vez (default true)
 *   - subtle: usa variant atenuado (blur 6px, y 12, duration 0.8)
 */

import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { easings, dur } from "@/lib/motion";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  distance?: number;
  blurAmount?: number;
  duration?: number;
  margin?: string;
  once?: boolean;
  subtle?: boolean;
}

export function BlurFade({
  children,
  className,
  style,
  delay = 0,
  distance,
  blurAmount,
  duration,
  margin = "-12%",
  once = true,
  subtle = false,
}: BlurFadeProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  const d = distance ?? (subtle ? 12 : 20);
  const b = blurAmount ?? (subtle ? 6 : 10);
  const t = duration ?? (subtle ? dur.slow : dur.ceremonial);

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, filter: `blur(${b}px)`, y: d }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={{ once, margin: `0px 0px ${margin} 0px` as `${number}%` }}
      transition={{
        duration: t,
        delay,
        ease: easings.silk,
      }}
    >
      {children}
    </motion.div>
  );
}
