"use client";

/**
 * TargetBoard — panel lateral estilo Gotham, en lenguaje institucional Hyperion
 * (no bélico): tablero de operaciones de despliegue / ingesta / registros por
 * nodo. Cada entrada lleva código mono, etapa, StatusPill y tags mono.
 */

import clsx from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";
import { easings, dur } from "@/lib/motion";
import { StatusPill } from "./StatusPill";
import { useInViewOnce } from "./internal";
import { MONO, type StatusVariant } from "./tokens";
import { MOCK_TARGETS } from "./mock";

export interface TargetOp {
  id: string | number;
  /** Código de operación mono (ej. "OP NODO ANDINO"). */
  code: string;
  /** Etapa del ciclo (ej. "DESPLIEGUE", "INGESTA", "AUDITORÍA"). */
  stage: string;
  status: StatusVariant;
  /** Detalle secundario (ciudad/sector/jurisdicción). */
  detail?: string;
  /** Tags mono adicionales. */
  tags?: string[];
}

interface TargetBoardProps {
  /** Operaciones a listar. Default: MOCK_TARGETS (despliegues LatAm). */
  ops?: TargetOp[];
  className?: string;
  style?: CSSProperties;
}

export function TargetBoard({ ops = MOCK_TARGETS, className, style }: TargetBoardProps) {
  const reduce = useReducedMotion();
  const { ref, inView } = useInViewOnce<HTMLDivElement>({ threshold: 0.15 });

  return (
    <motion.div
      ref={ref}
      className={clsx(className)}
      initial={reduce ? false : "hidden"}
      animate={inView || reduce ? "visible" : "hidden"}
      transition={{ staggerChildren: 0.09 }}
      style={{ display: "flex", flexDirection: "column", ...style }}
    >
      {ops.map((op) => (
        <motion.div
          key={op.id}
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0, transition: { duration: dur.swift, ease: easings.cine } },
          }}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            paddingBlock: 16,
            borderBottom: "1px solid var(--hairline)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <span
              style={{
                fontFamily: MONO,
                fontSize: 12.5,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--color-paper)",
                lineHeight: 1.1,
                minWidth: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {op.code}
            </span>
            <StatusPill variant={op.status} size="xs" />
          </div>

          <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
            <span
              style={{
                fontFamily: MONO,
                fontSize: 10,
                fontWeight: 500,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--color-north)",
                lineHeight: 1,
              }}
            >
              {op.stage}
            </span>
            {op.detail && (
              <span
                style={{
                  fontFamily: "var(--font-instrument-sans)",
                  fontSize: 12.5,
                  color: "var(--color-mist)",
                  lineHeight: 1.3,
                }}
              >
                {op.detail}
              </span>
            )}
          </div>

          {op.tags && op.tags.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {op.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontFamily: MONO,
                    fontSize: 9.5,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-mist)",
                    border: "1px solid var(--hairline-strong)",
                    borderRadius: "var(--r-card)",
                    paddingInline: 7,
                    paddingBlock: 3,
                    lineHeight: 1,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
}
