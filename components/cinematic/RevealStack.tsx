"use client";

/**
 * RevealStack — stack de revelaciones cinematográficas.
 *
 * Reemplaza Reveal y RevealStagger del v1/v2.
 * Differences v3:
 *   - Distance 16px (era 8px) — más generoso, más cinemático.
 *   - Duration 800ms (era 400ms) — más sedoso.
 *   - Easing curvado natural (era lineal industrial).
 *   - Stagger 120ms (era 80ms) — más deliberado.
 *
 * Tres componentes:
 *   - <Reveal> — un solo elemento revelado al entrar viewport
 *   - <RevealGroup> — padre que orquesta el stagger
 *   - <RevealItem> — hijo del Group, hereda timing del padre
 */

import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { easings, dur } from "@/lib/motion";

// ─── Reveal individual ──────────────────────────────────────────────────

interface RevealProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Distancia en px del fade-up. Default 16. */
  distance?: number;
  /** Duración en segundos. Default 0.8. */
  duration?: number;
  /** Delay en segundos. Default 0. */
  delay?: number;
  /** Margen del viewport. Default "-10%". */
  margin?: string;
  /** Si true, dispara solo una vez. Default true. */
  once?: boolean;
}

export function Reveal({
  children,
  className,
  style,
  distance = 16,
  duration = dur.slow,
  delay = 0,
  margin = "-10%",
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: `0px 0px ${margin} 0px` as `${number}%` }}
      transition={{ duration, delay, ease: easings.cine }}
    >
      {children}
    </motion.div>
  );
}

// ─── RevealGroup + RevealItem (orquestación con stagger) ────────────────

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  stagger?: number;
  delayChildren?: number;
  margin?: string;
  once?: boolean;
}

export function RevealGroup({
  children,
  className,
  style,
  stagger = 0.12,
  delayChildren = 0,
  margin = "-10%",
  once = true,
}: RevealGroupProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: `0px 0px ${margin} 0px` as `${number}%` }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  distance?: number;
  duration?: number;
}

export function RevealItem({
  children,
  className,
  style,
  distance = 16,
  duration = dur.slow,
}: RevealItemProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: { opacity: 0, y: distance },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration, ease: easings.cine },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
