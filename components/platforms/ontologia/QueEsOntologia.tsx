"use client";

/**
 * QueEsOntologia — explicador interactivo "qué es una ontología".
 *
 * Sección clara (modo documento). Lenguaje simple: "el cerebro que conecta
 * todos los datos". A la derecha, un diagrama vivo: al pasar el cursor (o
 * tocar) una entidad —Persona, Activo, Evento— se resaltan sus relaciones
 * tipadas y las entidades conectadas; el resto se atenúa.
 *
 * El diagrama es SVG (líneas) + chips HTML posicionados por porcentaje sobre
 * el mismo sistema de coordenadas (viewBox 0..100, preserveAspectRatio none,
 * vectorEffect non-scaling-stroke para que el trazo no se deforme). Altura
 * reservada → sin CLS. Funciona con teclado y respeta reduced-motion.
 */

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { Lede } from "@/components/editorial/Lede";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { Reveal } from "@/components/cinematic/RevealStack";

type NodeId =
  | "persona"
  | "organizacion"
  | "activo"
  | "evento"
  | "registro"
  | "lugar";

/** Las tres entidades que el usuario puede seleccionar. */
type SelectableId = "persona" | "activo" | "evento";

interface GraphNode {
  id: NodeId;
  label: string;
  /** Coordenadas en % del lienzo (0..100). */
  x: number;
  y: number;
}

interface GraphEdge {
  a: NodeId;
  b: NodeId;
  /** Verbo semántico que tipa la relación (dirección a → b). */
  verb: string;
}

const NODES: GraphNode[] = [
  { id: "organizacion", label: "Organización", x: 50, y: 13 },
  { id: "persona", label: "Persona", x: 20, y: 44 },
  { id: "activo", label: "Activo", x: 80, y: 44 },
  { id: "registro", label: "Registro", x: 16, y: 82 },
  { id: "evento", label: "Evento", x: 50, y: 87 },
  { id: "lugar", label: "Lugar", x: 84, y: 82 },
];

const EDGES: GraphEdge[] = [
  { a: "persona", b: "organizacion", verb: "trabaja en" },
  { a: "persona", b: "evento", verb: "participó en" },
  { a: "persona", b: "activo", verb: "es titular de" },
  { a: "persona", b: "registro", verb: "identificada en" },
  { a: "activo", b: "lugar", verb: "ubicado en" },
  { a: "activo", b: "registro", verb: "consta en" },
  { a: "organizacion", b: "activo", verb: "administra" },
  { a: "evento", b: "lugar", verb: "ocurrió en" },
  { a: "evento", b: "organizacion", verb: "convocado por" },
];

const SELECTABLE: { id: SelectableId; label: string; hint: string }[] = [
  { id: "persona", label: "Persona", hint: "un ciudadano, un funcionario" },
  { id: "activo", label: "Activo", hint: "un predio, un contrato, un equipo" },
  { id: "evento", label: "Evento", hint: "una transacción, una votación" },
];

const NODE_BY_ID: Record<NodeId, GraphNode> = NODES.reduce(
  (acc, n) => {
    acc[n.id] = n;
    return acc;
  },
  {} as Record<NodeId, GraphNode>,
);

const LABEL_BY_ID: Record<NodeId, string> = NODES.reduce(
  (acc, n) => {
    acc[n.id] = n.label;
    return acc;
  },
  {} as Record<NodeId, string>,
);

export function QueEsOntologia() {
  const [active, setActive] = useState<SelectableId>("persona");

  const incident = EDGES.filter((e) => e.a === active || e.b === active);
  const litNodes = new Set<NodeId>([active]);
  for (const e of incident) {
    litNodes.add(e.a);
    litNodes.add(e.b);
  }

  return (
    <section id="que-es-ontologia" className="section-light" style={{ position: "relative" }}>
      <div style={{ paddingTop: "var(--pad-asym-2)" }}>
        <SectionSeam index="01" label="Qué es una ontología" align="left" tone="auctoritas" />
      </div>

      <Container style={{ paddingTop: "4rem", paddingBottom: "var(--pad-asym-1)" }}>
        <div
          className="qeo-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 5fr) minmax(0, 7fr)",
            gap: "clamp(40px, 5vw, 80px)",
            alignItems: "start",
          }}
        >
          {/* Columna texto */}
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <Reveal>
              <Heading level="section" tone="obsidian" style={{ fontSize: "clamp(34px, 4.6vw, 64px)" }}>
                El cerebro que conecta todos los datos.
              </Heading>
            </Reveal>
            <Reveal delay={0.08}>
              <Lede tone="obsidian" maxCh={44}>
                Una ontología es un mapa vivo de la institución: dice qué cosas
                existen, cómo se llaman y cómo se conectan entre sí.
              </Lede>
            </Reveal>
            <Reveal delay={0.14} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <Body tone="obsidian" maxCh={52}>
                En la mayoría de las instituciones cada sistema guarda un pedazo
                de la realidad: un padrón aquí, un catastro allá, un correo, una
                hoja de cálculo. Nadie ve el conjunto. La ontología toma todos
                esos pedazos y los traduce a un mismo idioma.
              </Body>
              <Body tone="obsidian" maxCh={52}>
                Cada cosa del mundo real se vuelve una entidad —una persona, una
                propiedad, un hecho, un lugar— y cada vínculo, una conexión con
                un significado claro: <em>participó en</em>,{" "}
                <em>es dueño de</em>, <em>ocurrió en</em>. Así, una pregunta deja
                de necesitar diez búsquedas en diez sistemas: se responde sobre
                un solo mapa.
              </Body>
            </Reveal>

            {/* Selector de entidad */}
            <Reveal delay={0.2} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Caption tone="auctoritas">Pase el cursor sobre una entidad</Caption>
              <div role="tablist" aria-label="Entidades de ejemplo" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {SELECTABLE.map((s) => {
                  const isActive = s.id === active;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onMouseEnter={() => setActive(s.id)}
                      onFocus={() => setActive(s.id)}
                      onClick={() => setActive(s.id)}
                      style={{
                        cursor: "pointer",
                        display: "inline-flex",
                        flexDirection: "column",
                        gap: 4,
                        textAlign: "left",
                        padding: "10px 16px",
                        borderRadius: "var(--r-card)",
                        border: `1px solid ${isActive ? "var(--color-volt)" : "var(--panel-border)"}`,
                        background: isActive
                          ? "color-mix(in srgb, var(--color-volt) 12%, transparent)"
                          : "transparent",
                        transition: "border-color 250ms var(--ease-cine), background 250ms var(--ease-cine)",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-instrument-sans)",
                          fontSize: 15,
                          fontWeight: 500,
                          letterSpacing: "-0.01em",
                          color: isActive ? "var(--color-volt-dim)" : "var(--color-ink)",
                        }}
                      >
                        {s.label}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-jetbrains-mono)",
                          fontSize: 10,
                          letterSpacing: "0.08em",
                          // Gris algo más oscuro que mist: pasa AA incluso sobre
                          // el fondo azulado del botón activo (volt 12% sobre bone).
                          color: "#54585e",
                        }}
                      >
                        {s.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Columna diagrama */}
          <Reveal delay={0.1} style={{ minWidth: 0 }}>
            <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                aria-hidden="true"
                style={{
                  position: "relative",
                  width: "100%",
                  height: "clamp(360px, 42vw, 520px)",
                  borderRadius: "var(--r-card)",
                  border: "1px solid var(--panel-border)",
                  background:
                    "radial-gradient(120% 90% at 50% 30%, color-mix(in srgb, var(--color-volt) 4%, transparent) 0%, transparent 60%)",
                  overflow: "hidden",
                }}
              >
                {/* Aristas */}
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  style={{ position: "absolute", inset: 0 }}
                >
                  {EDGES.map((e) => {
                    const pa = NODE_BY_ID[e.a];
                    const pb = NODE_BY_ID[e.b];
                    const lit = e.a === active || e.b === active;
                    return (
                      <line
                        key={`${e.a}-${e.b}`}
                        x1={pa.x}
                        y1={pa.y}
                        x2={pb.x}
                        y2={pb.y}
                        stroke={lit ? "var(--color-volt)" : "var(--color-ink)"}
                        strokeWidth={lit ? 1.6 : 1}
                        strokeOpacity={lit ? 0.9 : 0.14}
                        vectorEffect="non-scaling-stroke"
                        style={{ transition: "stroke 280ms var(--ease-cine), stroke-opacity 280ms var(--ease-cine)" }}
                      />
                    );
                  })}
                </svg>

                {/* Etiquetas de relación sobre las aristas incidentes */}
                {incident.map((e) => {
                  const pa = NODE_BY_ID[e.a];
                  const pb = NODE_BY_ID[e.b];
                  const mx = (pa.x + pb.x) / 2;
                  const my = (pa.y + pb.y) / 2;
                  return (
                    <span
                      key={`lbl-${e.a}-${e.b}`}
                      style={{
                        position: "absolute",
                        left: `${mx}%`,
                        top: `${my}%`,
                        transform: "translate(-50%, -50%)",
                        fontFamily: "var(--font-jetbrains-mono)",
                        fontSize: 9.5,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "var(--color-volt-dim)",
                        background: "color-mix(in srgb, var(--color-bone) 86%, transparent)",
                        padding: "2px 6px",
                        borderRadius: 2,
                        whiteSpace: "nowrap",
                        pointerEvents: "none",
                      }}
                    >
                      {e.verb}
                    </span>
                  );
                })}

                {/* Nodos */}
                {NODES.map((n) => {
                  const lit = litNodes.has(n.id);
                  const isActive = n.id === active;
                  return (
                    <span
                      key={n.id}
                      style={{
                        position: "absolute",
                        left: `${n.x}%`,
                        top: `${n.y}%`,
                        transform: "translate(-50%, -50%)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "7px 13px",
                        borderRadius: "var(--r-pill)",
                        border: `1px solid ${isActive ? "var(--color-volt-dim)" : lit ? "color-mix(in srgb, var(--color-volt) 40%, var(--panel-border))" : "var(--panel-border)"}`,
                        // Nodo activo en volt-dim: la etiqueta paper alcanza AA (~5.5:1).
                        background: isActive
                          ? "var(--color-volt-dim)"
                          : "color-mix(in srgb, var(--color-bone) 70%, var(--color-paper))",
                        boxShadow: isActive ? "0 6px 24px color-mix(in srgb, var(--color-volt) 35%, transparent)" : "none",
                        opacity: lit ? 1 : 0.4,
                        transition: "opacity 280ms var(--ease-cine), border-color 280ms var(--ease-cine), background 280ms var(--ease-cine)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: isActive ? "var(--color-paper)" : lit ? "var(--color-volt)" : "var(--color-mist)",
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "var(--font-instrument-sans)",
                          fontSize: 13,
                          fontWeight: 500,
                          letterSpacing: "-0.01em",
                          color: isActive ? "var(--color-paper)" : "var(--color-ink)",
                        }}
                      >
                        {n.label}
                      </span>
                    </span>
                  );
                })}
              </div>

              <figcaption>
                <Caption tone="default" as="p">
                  {LABEL_BY_ID[active]} ·{" "}
                  {incident.length} conexiones con{" "}
                  {Array.from(litNodes)
                    .filter((id) => id !== active)
                    .map((id) => LABEL_BY_ID[id])
                    .join(" · ")}
                </Caption>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .qeo-grid { grid-template-columns: 1fr !important; }
          }
        `,
        }}
      />
    </section>
  );
}
