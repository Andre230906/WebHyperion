"use client";

/**
 * ModeloSemantico — explorador del esquema de tipos de objeto.
 *
 * Sección clara con una "ventana de software" (DataPanel) oscura encima:
 * cinco tipos de entidad —Persona, Organización, Activo, Evento, Lugar— en
 * pestañas. Cada pestaña revela el esquema del tipo: sus propiedades tipadas
 * y sus relaciones salientes hacia otros tipos. Es la prueba de que la
 * ontología no es un dibujo: es un modelo con tipos explícitos.
 */

import { useState, type CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { DataPanel } from "@/components/dashboard";
import { Reveal } from "@/components/cinematic/RevealStack";

type TypeId = "persona" | "organizacion" | "activo" | "evento" | "lugar";

interface Property {
  name: string;
  /** Tipo de dato del campo. */
  type: string;
  /** Si es clave/identificador. */
  key?: boolean;
}

interface Relation {
  verb: string;
  target: string;
  /** Cardinalidad (1, N). */
  card: string;
}

interface ObjectType {
  id: TypeId;
  label: string;
  blurb: string;
  count: string;
  properties: Property[];
  relations: Relation[];
}

const TYPES: ObjectType[] = [
  {
    id: "persona",
    label: "Persona",
    blurb: "Una persona concreta: un ciudadano, un funcionario, alguien con quien se hace un trato.",
    count: "2,4 M",
    properties: [
      { name: "id", type: "uuid", key: true },
      { name: "nombre_legal", type: "texto" },
      { name: "documento", type: "doc_id" },
      { name: "fecha_nacimiento", type: "fecha" },
      { name: "estado", type: "enum" },
      { name: "nivel_verificacion", type: "enum" },
    ],
    relations: [
      { verb: "trabaja en", target: "Organización", card: "N" },
      { verb: "es titular de", target: "Activo", card: "N" },
      { verb: "participó en", target: "Evento", card: "N" },
      { verb: "reside en", target: "Lugar", card: "1" },
      { verb: "identificada en", target: "Registro", card: "N" },
    ],
  },
  {
    id: "organizacion",
    label: "Organización",
    blurb: "Una organización: una empresa, una oficina pública, un proveedor.",
    count: "186 K",
    properties: [
      { name: "id", type: "uuid", key: true },
      { name: "razon_social", type: "texto" },
      { name: "registro", type: "doc_id" },
      { name: "sector", type: "enum" },
      { name: "fecha_constitucion", type: "fecha" },
      { name: "estado", type: "enum" },
    ],
    relations: [
      { verb: "emplea a", target: "Persona", card: "N" },
      { verb: "administra", target: "Activo", card: "N" },
      { verb: "convoca", target: "Evento", card: "N" },
      { verb: "opera en", target: "Lugar", card: "N" },
    ],
  },
  {
    id: "activo",
    label: "Activo",
    blurb: "Algo con valor: un terreno, un contrato, un equipo, una cuenta.",
    count: "5,1 M",
    properties: [
      { name: "id", type: "uuid", key: true },
      { name: "clase", type: "enum" },
      { name: "valor", type: "número" },
      { name: "estado", type: "enum" },
      { name: "adquirido", type: "fecha" },
      { name: "geometria", type: "geo" },
    ],
    relations: [
      { verb: "titular", target: "Persona", card: "1" },
      { verb: "administrado por", target: "Organización", card: "1" },
      { verb: "ubicado en", target: "Lugar", card: "1" },
      { verb: "consta en", target: "Registro", card: "N" },
    ],
  },
  {
    id: "evento",
    label: "Evento",
    blurb: "Algo que pasó en un momento dado: un pago, una votación, una alerta.",
    count: "28 M",
    properties: [
      { name: "id", type: "uuid", key: true },
      { name: "tipo", type: "enum" },
      { name: "marca_temporal", type: "timestamp" },
      { name: "severidad", type: "enum" },
      { name: "origen", type: "texto" },
    ],
    relations: [
      { verb: "involucra", target: "Persona", card: "N" },
      { verb: "convocado por", target: "Organización", card: "1" },
      { verb: "ocurrió en", target: "Lugar", card: "1" },
      { verb: "afecta a", target: "Activo", card: "N" },
    ],
  },
  {
    id: "lugar",
    label: "Lugar",
    blurb: "Un lugar en el mapa: un país, una región, un municipio, un terreno.",
    count: "1,3 M",
    properties: [
      { name: "id", type: "uuid", key: true },
      { name: "nombre", type: "texto" },
      { name: "nivel", type: "enum" },
      { name: "codigo_dane", type: "código" },
      { name: "geometria", type: "polígono" },
    ],
    relations: [
      { verb: "contiene", target: "Activo", card: "N" },
      { verb: "sede de", target: "Organización", card: "N" },
      { verb: "escenario de", target: "Evento", card: "N" },
    ],
  },
];

const TYPE_BY_ID: Record<TypeId, ObjectType> = TYPES.reduce(
  (acc, t) => {
    acc[t.id] = t;
    return acc;
  },
  {} as Record<TypeId, ObjectType>,
);

const MONO = "var(--font-jetbrains-mono)";

export function ModeloSemantico() {
  const [active, setActive] = useState<TypeId>("persona");
  const t = TYPE_BY_ID[active];

  return (
    <section id="modelo-semantico" className="section-light" style={{ position: "relative" }}>
      <div style={{ paddingTop: "var(--pad-asym-2)" }}>
        <SectionSeam index="03" label="Cómo se organizan los datos" align="left" tone="auctoritas" />
      </div>

      <Container style={{ paddingTop: "4rem", paddingBottom: "var(--pad-asym-1)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: "62ch", marginBottom: 44 }}>
          <Reveal>
            <Heading level="section" tone="obsidian" style={{ fontSize: "clamp(32px, 4.4vw, 60px)" }}>
              Cada tipo de cosa tiene su propia ficha.
            </Heading>
          </Reveal>
          <Reveal delay={0.08}>
            <Body tone="obsidian" maxCh={58}>
              No todo es &ldquo;un dato&rdquo; suelto. La ontología separa las cosas por
              tipo, y cada tipo dice qué datos lo describen y con qué otras cosas
              se puede conectar. Elija un tipo para ver su ficha.
            </Body>
          </Reveal>
        </div>

        {/* Pestañas de tipo */}
        <Reveal delay={0.1}>
          <div role="tablist" aria-label="Tipos de objeto" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
            {TYPES.map((type) => {
              const isActive = type.id === active;
              return (
                <button
                  key={type.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(type.id)}
                  style={{
                    cursor: "pointer",
                    fontFamily: MONO,
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    padding: "9px 16px",
                    borderRadius: "var(--r-pill)",
                    border: `1px solid ${isActive ? "var(--color-volt-dim)" : "var(--panel-border)"}`,
                    // Activo en volt-dim (no volt puro): texto paper alcanza AA (~5.5:1).
                    background: isActive ? "var(--color-volt-dim)" : "transparent",
                    color: isActive ? "var(--color-paper)" : "var(--color-ink)",
                    transition: "all 220ms var(--ease-cine)",
                  }}
                >
                  {type.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Ventana de esquema */}
        <DataPanel
          title={`esquema · ${t.label}`}
          meta={`${t.count} instancias`}
          tone="obsidian"
          padding={0}
          // El panel es oscuro dentro de una sección clara: .section-light
          // oscurece --color-mist a #5f6266 (ilegible sobre obsidian). Lo
          // devolvemos al mist de fondo oscuro (#82858a, AA) para todo el panel.
          style={{ "--color-mist": "#82858a" } as CSSProperties}
        >
          <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--hairline)" }}>
            <Body size="sm" tone="paper" maxCh={70}>
              {t.blurb}
            </Body>
          </div>
          <div
            className="ms-cols"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 0,
            }}
          >
            {/* Propiedades */}
            <div style={{ padding: "20px 24px", borderRight: "1px solid var(--hairline)" }}>
              <Caption tone="default" style={{ display: "block", marginBottom: 16 }}>
                Propiedades
              </Caption>
              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                {t.properties.map((p) => (
                  <div
                    key={p.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16,
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                      {p.key && (
                        <span
                          aria-label="clave"
                          title="identificador"
                          style={{
                          fontFamily: MONO,
                          fontSize: 8.5,
                          letterSpacing: "0.08em",
                          // volt puro (#2e6bff) no pasa AA en texto pequeño sobre
                          // obsidian; usamos el volt claro accesible.
                          color: "#6ba4ff",
                          border: "1px solid color-mix(in srgb, #6ba4ff 45%, transparent)",
                            borderRadius: 2,
                            padding: "1px 4px",
                            flexShrink: 0,
                          }}
                        >
                          PK
                        </span>
                      )}
                      <span
                        style={{
                          fontFamily: MONO,
                          fontSize: 12.5,
                          color: "var(--color-paper)",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {p.name}
                      </span>
                    </span>
                    <span
                      style={{
                        fontFamily: MONO,
                        fontSize: 10.5,
                        letterSpacing: "0.06em",
                        color: "var(--color-mist)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {p.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Relaciones */}
            <div style={{ padding: "20px 24px" }}>
              <Caption tone="default" style={{ display: "block", marginBottom: 16 }}>
                Se conecta con
              </Caption>
              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                {t.relations.map((r) => (
                  <div
                    key={`${r.verb}-${r.target}`}
                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                      <span
                        style={{
                          fontFamily: MONO,
                          fontSize: 10.5,
                          letterSpacing: "0.04em",
                          color: "#6ba4ff",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {r.verb}
                      </span>
                      <span aria-hidden style={{ color: "var(--color-mist)" }}>→</span>
                      <span
                        style={{
                          fontFamily: "var(--font-instrument-sans)",
                          fontSize: 13,
                          fontWeight: 500,
                          color: "var(--color-paper)",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {r.target}
                      </span>
                    </span>
                    <span
                      title={r.card === "N" ? "muchos" : "uno"}
                      style={{
                        fontFamily: MONO,
                        fontSize: 10,
                        letterSpacing: "0.08em",
                        color: "var(--color-mist)",
                        border: "1px solid var(--hairline-strong)",
                        borderRadius: 2,
                        padding: "1px 6px",
                        flexShrink: 0,
                      }}
                    >
                      {r.card}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DataPanel>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 720px) {
            .ms-cols { grid-template-columns: 1fr !important; }
            .ms-cols > div:first-child { border-right: none !important; border-bottom: 1px solid var(--hairline) !important; }
          }
        `,
        }}
      />
    </section>
  );
}
