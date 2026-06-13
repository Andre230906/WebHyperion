"use client";

/**
 * AccordionRows — filas expandibles "+" estilo Anduril partners.
 *
 * Cada fila es un botón accesible: icono +/- a la izquierda, nombre al
 * centro y una etiqueta/marca opcional a la derecha. Al expandir, revela un
 * cuerpo (descripción simple) con animación de altura.
 *
 * Accesibilidad:
 *   - El disparador es un <button> real (no un div con onClick).
 *   - aria-expanded refleja el estado; aria-controls apunta al panel.
 *   - El panel usa role="region" con aria-labelledby al botón.
 *
 * Motion: la altura anima con framer-motion (height: 0 ↔ auto). Si el
 * usuario pide reduced-motion, el panel aparece/desaparece sin transición.
 *
 * Hairline entre filas (borde superior por fila + borde inferior de cierre).
 */

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { easings, dur } from "@/lib/motion";
import { Body } from "./Body";
import { Caption } from "./Caption";

export interface AccordionItem {
  /** Identificador estable (clave + control de estado). */
  id: string;
  /** Nombre central de la fila. */
  name: string;
  /** Etiqueta/marca opcional a la derecha (mono). */
  tag?: string;
  /** Contenido revelado al expandir. */
  body: ReactNode;
}

interface AccordionRowsProps {
  items: AccordionItem[];
  /** Si true, permite varias filas abiertas a la vez. Default false. */
  allowMultiple?: boolean;
  className?: string;
}

export function AccordionRows({
  items,
  allowMultiple = false,
  className,
}: AccordionRowsProps) {
  // Conjunto de ids abiertos. En modo single solo guardamos uno.
  const [open, setOpen] = useState<Set<string>>(() => new Set());

  function toggle(id: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!allowMultiple) next.clear();
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div
      className={className}
      style={{
        // Hairline de cierre: cada fila aporta su borde superior; este cierra.
        borderBottom: "1px solid var(--hairline)",
      }}
    >
      {items.map((item) => (
        <Row
          key={item.id}
          item={item}
          isOpen={open.has(item.id)}
          onToggle={() => toggle(item.id)}
        />
      ))}
    </div>
  );
}

function Row({
  item,
  isOpen,
  onToggle,
}: {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();
  const baseId = useId();
  const buttonId = `${baseId}-trigger`;
  const panelId = `${baseId}-panel`;

  return (
    <div style={{ borderTop: "1px solid var(--hairline)" }}>
      <button
        type="button"
        id={buttonId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr auto",
          alignItems: "center",
          gap: 18,
          width: "100%",
          padding: "22px 4px",
          cursor: "pointer",
          textAlign: "left",
          background: "transparent",
          color: "inherit",
        }}
      >
        {/* Icono +/- a la izquierda */}
        <span
          aria-hidden="true"
          style={{
            position: "relative",
            width: 16,
            height: 16,
            flexShrink: 0,
            color: isOpen ? "var(--color-paper)" : "var(--color-mist)",
            transition: reduce ? undefined : `color ${dur.swift}s`,
          }}
        >
          {/* Trazo horizontal (siempre visible) */}
          <span
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              width: "100%",
              height: 1.5,
              background: "currentColor",
              transform: "translateY(-50%)",
            }}
          />
          {/* Trazo vertical (rota a 0 al abrir → queda "−") */}
          <span
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              width: 1.5,
              height: "100%",
              background: "currentColor",
              transform: `translateX(-50%) rotate(${isOpen ? 90 : 0}deg)`,
              transformOrigin: "center",
              transition: reduce
                ? undefined
                : `transform ${dur.swift}s cubic-bezier(${easings.cine.join(",")})`,
            }}
          />
        </span>

        {/* Nombre central */}
        <span
          style={{
            fontFamily: "var(--font-instrument-sans)",
            fontSize: "clamp(18px, 2.4vw, 26px)",
            fontWeight: 500,
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            color: "var(--color-paper)",
            minWidth: 0,
          }}
        >
          {item.name}
        </span>

        {/* Etiqueta/marca a la derecha */}
        {item.tag && (
          <Caption tone="default" size="sm" style={{ flexShrink: 0 }}>
            {item.tag}
          </Caption>
        )}
      </button>

      {/* Panel revelado */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: dur.swift, ease: easings.cine }
            }
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                // Alinea el cuerpo con el nombre (ancho icono + gap).
                paddingLeft: 34,
                paddingRight: 4,
                paddingBottom: 24,
                maxWidth: "70ch",
              }}
            >
              {typeof item.body === "string" ? (
                <Body size="base" tone="mist">
                  {item.body}
                </Body>
              ) : (
                item.body
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
