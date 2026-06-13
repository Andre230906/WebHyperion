"use client";

/**
 * Gobierno — quién accede a qué, y queda auditado.
 *
 * Sección clara con una matriz de permisos: roles (filas) × dominios de datos
 * (columnas). Cada celda declara el nivel de acceso (Total, Parcial, Lectura,
 * Auditoría, Sin acceso) con color y etiqueta. Al pasar el cursor por una
 * celda se iluminan su fila y su columna, para leer la política de un vistazo.
 *
 * La leyenda usa StatusPill; las celdas usan el mismo lenguaje cromático. El
 * permiso vive a nivel de entidad en la ontología, no por aplicación.
 */

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { Reveal } from "@/components/cinematic/RevealStack";

type Level = "total" | "parcial" | "lectura" | "auditoria" | "ninguno";

const LEVEL_META: Record<Level, { label: string; color: string }> = {
  total: { label: "Total", color: "var(--data-green)" },
  parcial: { label: "Parcial", color: "var(--data-amber)" },
  lectura: { label: "Lectura", color: "var(--data-cyan)" },
  auditoria: { label: "Auditoría", color: "var(--color-volt)" },
  ninguno: { label: "Sin acceso", color: "var(--color-mist)" },
};

const DOMAINS = ["Personas", "Territorio", "Registros", "Operaciones", "Finanzas"] as const;

interface Role {
  role: string;
  /** Acceso por dominio, en el mismo orden que DOMAINS. */
  access: Level[];
}

const ROLES: Role[] = [
  { role: "Dirección", access: ["total", "total", "total", "total", "parcial"] },
  { role: "Analista", access: ["lectura", "total", "lectura", "total", "ninguno"] },
  { role: "Auditoría", access: ["auditoria", "auditoria", "auditoria", "auditoria", "auditoria"] },
  { role: "Operación de campo", access: ["lectura", "parcial", "ninguno", "total", "ninguno"] },
  { role: "Externo acreditado", access: ["ninguno", "lectura", "ninguno", "parcial", "ninguno"] },
];

const MONO = "var(--font-jetbrains-mono)";

export function Gobierno() {
  const [hover, setHover] = useState<{ r: number; c: number } | null>(null);

  return (
    <section id="gobierno" className="section-light" style={{ position: "relative" }}>
      <div style={{ paddingTop: "var(--pad-asym-2)" }}>
        <SectionSeam index="06" label="Quién accede a qué" align="right" tone="auctoritas" />
      </div>

      <Container style={{ paddingTop: "4rem", paddingBottom: "var(--pad-asym-1)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: "62ch", marginBottom: 40 }}>
          <Reveal>
            <Heading level="section" tone="obsidian" style={{ fontSize: "clamp(32px, 4.4vw, 60px)" }}>
              Quién ve qué. Sin zonas grises.
            </Heading>
          </Reveal>
          <Reveal delay={0.08}>
            <Body tone="obsidian" maxCh={58}>
              El permiso no se da por aplicación entera, sino dato por dato. Cada
              tipo de cargo tiene un nivel de acceso claro sobre cada grupo de
              datos, y toda consulta queda registrada. La pregunta &ldquo;¿quién pudo
              ver esto?&rdquo; siempre tiene respuesta.
            </Body>
          </Reveal>
        </div>

        {/* Leyenda */}
        <Reveal delay={0.1}>
          {/* Leyenda en LevelChip (texto en tinta, AA): StatusPill colorea el
              texto con el color de estado, que no pasa contraste sobre claro. */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 22 }}>
            <LevelChip level="total" />
            <LevelChip level="parcial" />
            <LevelChip level="lectura" />
            <LevelChip level="auditoria" />
            <LevelChip level="ninguno" />
          </div>
        </Reveal>

        {/* Matriz */}
        <Reveal delay={0.14}>
          <div style={{ width: "100%", overflowX: "auto" }}>
            <div
              role="table"
              aria-label="Matriz de permisos por rol y dominio de datos"
              style={{ minWidth: 640, border: "1px solid var(--panel-border)", borderRadius: "var(--r-card)", overflow: "hidden" }}
            >
              {/* Cabecera de dominios */}
              <div
                role="row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(150px, 1.4fr) repeat(5, 1fr)",
                  background: "color-mix(in srgb, var(--color-ink) 5%, transparent)",
                  borderBottom: "1px solid var(--hairline-strong)",
                }}
              >
                <span role="columnheader" style={{ padding: "14px 16px" }}>
                  <Caption tone="default">Cargo \ Datos</Caption>
                </span>
                {DOMAINS.map((d, c) => (
                  <span
                    key={d}
                    role="columnheader"
                    style={{
                      padding: "14px 12px",
                      textAlign: "center",
                      background: hover?.c === c ? "color-mix(in srgb, var(--color-volt) 8%, transparent)" : "transparent",
                      transition: "background 200ms var(--ease-cine)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: MONO,
                        fontSize: 10.5,
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--color-ink)",
                      }}
                    >
                      {d}
                    </span>
                  </span>
                ))}
              </div>

              {/* Filas de roles */}
              {ROLES.map((row, r) => (
                <div
                  key={row.role}
                  role="row"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(150px, 1.4fr) repeat(5, 1fr)",
                    borderBottom: r < ROLES.length - 1 ? "1px solid var(--hairline)" : "none",
                    background: hover?.r === r ? "color-mix(in srgb, var(--color-volt) 5%, transparent)" : "transparent",
                    transition: "background 200ms var(--ease-cine)",
                  }}
                >
                  <span
                    role="rowheader"
                    style={{
                      padding: "16px",
                      display: "flex",
                      alignItems: "center",
                      borderRight: "1px solid var(--hairline)",
                      fontFamily: "var(--font-instrument-sans)",
                      fontSize: 14,
                      fontWeight: 500,
                      color: "var(--color-ink)",
                    }}
                  >
                    {row.role}
                  </span>
                  {row.access.map((lvl, c) => {
                    const meta = LEVEL_META[lvl];
                    const isCross = hover?.r === r || hover?.c === c;
                    const none = lvl === "ninguno";
                    return (
                      <button
                        type="button"
                        key={`${row.role}-${DOMAINS[c]}`}
                        role="cell"
                        aria-label={`${row.role}, ${DOMAINS[c]}: ${meta.label}`}
                        onMouseEnter={() => setHover({ r, c })}
                        onFocus={() => setHover({ r, c })}
                        onMouseLeave={() => setHover(null)}
                        onBlur={() => setHover(null)}
                        style={{
                          cursor: "default",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 7,
                          padding: "16px 8px",
                          borderRight: c < DOMAINS.length - 1 ? "1px solid var(--hairline)" : "none",
                          background: none
                            ? "transparent"
                            : `color-mix(in srgb, ${meta.color} ${isCross ? 22 : 12}%, transparent)`,
                          transition: "background 200ms var(--ease-cine)",
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: none ? "transparent" : meta.color,
                            border: none ? "1px solid var(--color-mist)" : "none",
                            boxShadow: none ? "none" : `0 0 8px color-mix(in srgb, ${meta.color} 55%, transparent)`,
                          }}
                        />
                        <span
                          style={{
                            fontFamily: MONO,
                            fontSize: 9.5,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: none ? "var(--color-mist)" : "var(--color-ink)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {none ? "—" : meta.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.18} style={{ marginTop: 18 }}>
          <Caption tone="default" as="p">
            Ejemplo de configuración. Los cargos y los grupos de datos se ajustan
            en cada institución; cada acceso queda firmado y registrado.
          </Caption>
        </Reveal>
      </Container>
    </section>
  );
}

/** Chip de leyenda para niveles que no tienen StatusPill canónico. */
function LevelChip({ level }: { level: Level }) {
  const meta = LEVEL_META[level];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        paddingInline: 8,
        paddingBlock: 3,
        borderRadius: "var(--r-pill)",
        border: `1px solid color-mix(in srgb, ${meta.color} 32%, transparent)`,
        background: `color-mix(in srgb, ${meta.color} 10%, transparent)`,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: meta.color,
          boxShadow: `0 0 8px color-mix(in srgb, ${meta.color} 60%, transparent)`,
        }}
      />
      <span
        style={{
          fontFamily: MONO,
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          // En sección clara, texto en tinta (AA); el color lo aporta el dot.
          color: "var(--color-ink)",
          lineHeight: 1,
        }}
      >
        {meta.label}
      </span>
    </span>
  );
}
