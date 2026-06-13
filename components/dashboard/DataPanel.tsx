"use client";

/**
 * DataPanel — contenedor "ventana de software", base de todo dashboard.
 *
 * Barra de título superior con 3 dots + label mono + acción opcional a la
 * derecha; body con padding. Borde y seam consistentes vía tokens (--panel-border,
 * --hairline, --r-panel). Entra con un fade-up sutil al viewport (reduced-motion
 * lo desactiva).
 */

import clsx from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { easings, dur } from "@/lib/motion";
import { MONO } from "./tokens";

type Tone = "obsidian" | "graphite";

const TONE_BG: Record<Tone, string> = {
  obsidian: "var(--color-obsidian)",
  graphite: "var(--color-graphite)",
};

const TONE_BAR: Record<Tone, string> = {
  obsidian: "color-mix(in srgb, var(--color-graphite) 60%, var(--color-obsidian))",
  graphite: "color-mix(in srgb, var(--color-concrete) 35%, var(--color-graphite))",
};

interface DataPanelProps {
  children: ReactNode;
  /** Etiqueta mono de la barra de título. */
  title: string;
  /** Metadata mono opcional a la derecha del título (antes de la acción). */
  meta?: string;
  /** Nodo de acción opcional al extremo derecho de la barra (botón/tabs/etc). */
  action?: ReactNode;
  tone?: Tone;
  /** Padding del body. Default 24. */
  padding?: number | string;
  /** Si false, no anima la entrada. Default true. */
  animate?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Estilo del body (el contenedor interno con padding). */
  bodyStyle?: CSSProperties;
  id?: string;
}

export function DataPanel({
  children,
  title,
  meta,
  action,
  tone = "obsidian",
  padding = 24,
  animate = true,
  className,
  style,
  bodyStyle,
  id,
}: DataPanelProps) {
  const reduce = useReducedMotion();
  const shouldAnimate = animate && !reduce;

  return (
    <motion.div
      id={id}
      className={clsx(className)}
      initial={shouldAnimate ? { opacity: 0, y: 16 } : false}
      whileInView={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: dur.slow, ease: easings.cine }}
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        background: TONE_BG[tone],
        border: "1px solid var(--panel-border)",
        borderRadius: "var(--r-panel)",
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Barra de título */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          paddingInline: 14,
          height: 38,
          background: TONE_BAR[tone],
          borderBottom: "1px solid var(--hairline)",
          flexShrink: 0,
        }}
      >
        <span aria-hidden="true" style={{ display: "inline-flex", gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "color-mix(in srgb, var(--color-mist) 55%, transparent)",
              }}
            />
          ))}
        </span>
        <span
          style={{
            fontFamily: MONO,
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--color-paper)",
            lineHeight: 1,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </span>
        <span style={{ flex: 1 }} />
        {meta && (
          <span
            style={{
              fontFamily: MONO,
              fontSize: 10,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-mist)",
              lineHeight: 1,
              whiteSpace: "nowrap",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {meta}
          </span>
        )}
        {action}
      </div>

      {/* Body */}
      <div style={{ padding, flex: 1, minWidth: 0, ...bodyStyle }}>{children}</div>
    </motion.div>
  );
}
