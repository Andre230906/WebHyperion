"use client";

/**
 * StreamTable — tabla cuyas filas aparecen en "stream" (stagger) al entrar a
 * viewport. Celdas mono, headers mono pequeños, seams con --hairline. Con
 * `loop` activa un cursor "vivo" que recorre las filas resaltándolas.
 *
 * Las celdas son ReactNode: para estado se compone <StatusPill /> en la celda.
 */

import clsx from "clsx";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { easings, dur } from "@/lib/motion";
import { useInViewOnce } from "./internal";
import { MONO } from "./tokens";
import { MOCK_STREAM_COLUMNS, MOCK_STREAM_ROWS } from "./mock";

export interface StreamColumn {
  key: string;
  header: string;
  align?: "left" | "right";
  /** Track de grid (ej. "1fr", "120px"). Default "1fr". */
  width?: string;
}

export interface StreamRow {
  id: string | number;
  /** Contenido por columna, indexado por `key` de StreamColumn. */
  cells: Record<string, ReactNode>;
}

interface StreamTableProps {
  columns?: StreamColumn[];
  rows?: StreamRow[];
  /** Cursor "vivo" que recorre filas. Default false. */
  loop?: boolean;
  /** Intervalo del cursor en ms. Default 2200. */
  loopInterval?: number;
  className?: string;
  style?: CSSProperties;
}

export function StreamTable({
  columns = MOCK_STREAM_COLUMNS,
  rows = MOCK_STREAM_ROWS,
  loop = false,
  loopInterval = 2200,
  className,
  style,
}: StreamTableProps) {
  const reduce = useReducedMotion();
  const { ref, inView } = useInViewOnce<HTMLDivElement>({ threshold: 0.2 });
  const [cursor, setCursor] = useState<number>(-1);

  useEffect(() => {
    if (!loop || reduce || !inView || rows.length === 0) return;
    const id = window.setInterval(() => {
      setCursor((c) => (c + 1) % rows.length);
    }, loopInterval);
    return () => window.clearInterval(id);
  }, [loop, reduce, inView, rows.length, loopInterval]);

  const template = columns.map((c) => c.width ?? "1fr").join(" ");

  return (
    <div ref={ref} className={clsx(className)} style={{ width: "100%", ...style }} role="table">
      {/* Header */}
      <div
        role="row"
        style={{
          display: "grid",
          gridTemplateColumns: template,
          gap: 16,
          paddingBlock: 10,
          borderBottom: "1px solid var(--hairline-strong)",
        }}
      >
        {columns.map((c) => (
          <span
            key={c.key}
            role="columnheader"
            style={{
              fontFamily: MONO,
              fontSize: 9.5,
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--color-mist)",
              textAlign: c.align ?? "left",
              lineHeight: 1,
            }}
          >
            {c.header}
          </span>
        ))}
      </div>

      {/* Filas en stream */}
      <motion.div
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "visible"}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ staggerChildren: 0.07 }}
      >
        {rows.map((row, rIdx) => {
          const active = loop && !reduce && cursor === rIdx;
          return (
            <motion.div
              key={row.id}
              role="row"
              variants={{
                hidden: { opacity: 0, y: 8 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: dur.swift, ease: easings.cine },
                },
              }}
              style={{
                display: "grid",
                gridTemplateColumns: template,
                gap: 16,
                alignItems: "center",
                paddingBlock: 11,
                borderBottom: "1px solid var(--hairline)",
                background: active
                  ? "color-mix(in srgb, var(--color-volt) 8%, transparent)"
                  : "transparent",
                transition: "background 320ms var(--ease-cine)",
              }}
            >
              {columns.map((c) => (
                <span
                  key={c.key}
                  role="cell"
                  style={{
                    fontFamily: MONO,
                    fontSize: 12,
                    letterSpacing: "0.02em",
                    color: "var(--color-paper)",
                    textAlign: c.align ?? "left",
                    lineHeight: 1.3,
                    fontVariantNumeric: "tabular-nums",
                    display: "flex",
                    justifyContent: c.align === "right" ? "flex-end" : "flex-start",
                    alignItems: "center",
                    minWidth: 0,
                  }}
                >
                  {row.cells[c.key]}
                </span>
              ))}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
