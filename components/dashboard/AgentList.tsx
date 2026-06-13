"use client";

/**
 * AgentList — lista lateral tipo "Active Agents".
 *
 * Cada fila: dot de estado + nombre + barra de progreso fina (se llena al
 * entrar a viewport) + valor mono a la derecha. Stagger de entrada y
 * reduced-motion respetado.
 */

import clsx from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";
import { easings, dur } from "@/lib/motion";
import { useInViewOnce } from "./internal";
import { MONO, STATUS_COLOR, type StatusVariant } from "./tokens";
import { MOCK_AGENTS } from "./mock";

export interface AgentItem {
  id: string | number;
  name: string;
  /** Progreso 0–100. */
  progress: number;
  /** Valor mono a la derecha (ej. "1.2k reg/s"). */
  value?: string;
  status?: StatusVariant;
}

interface AgentListProps {
  /** Agentes/procesos a listar. Default: MOCK_AGENTS. */
  items?: AgentItem[];
  className?: string;
  style?: CSSProperties;
}

export function AgentList({ items = MOCK_AGENTS, className, style }: AgentListProps) {
  const reduce = useReducedMotion();
  const { ref, inView } = useInViewOnce<HTMLDivElement>({ threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      className={clsx(className)}
      initial={reduce ? false : "hidden"}
      animate={inView || reduce ? "visible" : "hidden"}
      transition={{ staggerChildren: 0.08 }}
      style={{ display: "flex", flexDirection: "column", ...style }}
    >
      {items.map((item) => {
        const color = STATUS_COLOR[item.status ?? "active"];
        const pct = Math.max(0, Math.min(100, item.progress));
        return (
          <motion.div
            key={item.id}
            variants={{
              hidden: { opacity: 0, x: -8 },
              visible: { opacity: 1, x: 0, transition: { duration: dur.swift, ease: easings.cine } },
            }}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              paddingBlock: 12,
              borderBottom: "1px solid var(--hairline)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                aria-hidden="true"
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: color,
                  boxShadow: `0 0 8px color-mix(in srgb, ${color} 60%, transparent)`,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-instrument-sans)",
                  fontSize: 13.5,
                  fontWeight: 500,
                  letterSpacing: "-0.01em",
                  color: "var(--color-paper)",
                  lineHeight: 1.2,
                  flex: 1,
                  minWidth: 0,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {item.name}
              </span>
              {item.value && (
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 11,
                    letterSpacing: "0.08em",
                    color: "var(--color-mist)",
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.value}
                </span>
              )}
            </div>
            <div
              style={{
                position: "relative",
                height: 3,
                background: "var(--hairline)",
                borderRadius: "var(--r-pill)",
                overflow: "hidden",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: inView || reduce ? `${pct}%` : "0%",
                  background: color,
                  borderRadius: "var(--r-pill)",
                  transition: reduce
                    ? "none"
                    : `width ${dur.ceremonial}s cubic-bezier(${easings.silk.join(",")})`,
                }}
              />
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
