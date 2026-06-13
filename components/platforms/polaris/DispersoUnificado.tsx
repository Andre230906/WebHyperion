"use client";

/**
 * DispersoUnificado — sección 2 bespoke de Polaris.
 *
 * El argumento central de Polaris contado como un diagrama vivo: de los silos
 * dispersos (CRM, ERP, hojas de cálculo, correos, archivos, reportería) a una
 * sola fuente de verdad. Un control permite alternar entre el estado "disperso"
 * y el estado "unificado": en disperso los sistemas no se hablan; en unificado
 * todos se reconcilian contra un único modelo.
 *
 * Sección clara (texto oscuro). El diagrama es SVG + HTML; las transiciones son
 * decorativas (no se requieren para entender el cambio de estado), por lo que
 * reduced-motion no pierde información.
 */

import { useState } from "react";
import { Caption } from "@/components/editorial/Caption";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { SectionBand } from "@/components/editorial/SectionBand";
import { BlurFade } from "@/components/cinematic/BlurFade";

type Mode = "disperso" | "unificado";

interface Silo {
  id: string;
  name: string;
  sub: string;
  /** Posición en % dentro del lienzo. */
  x: number;
  y: number;
}

const SILOS: Silo[] = [
  { id: "crm", name: "CRM", sub: "Clientes y oportunidades", x: 17, y: 20 },
  { id: "erp", name: "ERP", sub: "Finanzas y operación", x: 83, y: 20 },
  { id: "sheets", name: "Hojas de cálculo", sub: "Cuentas a mano", x: 11, y: 53 },
  { id: "mail", name: "Correos", sub: "Decisiones sin rastro", x: 89, y: 53 },
  { id: "files", name: "Archivos", sub: "Documentos sueltos", x: 27, y: 85 },
  { id: "bi", name: "Reportería", sub: "Reportes atrasados", x: 73, y: 85 },
];

const CENTER = { x: 50, y: 52 };

const COPY: Record<Mode, { title: string; body: string }> = {
  disperso: {
    title: "Cada sistema cuenta su propia versión.",
    body: "Los datos viven en seis lugares distintos y ninguno coincide. Para responder una sola pregunta hay que juntar a mano lo que dice cada sistema: ventas, finanzas, hojas de cálculo, correos y reportes. La respuesta depende de quién la arme y cuándo.",
  },
  unificado: {
    title: "Un solo dato, igual para todos.",
    body: "Polaris pone los seis sistemas a coincidir sobre un mismo mapa de datos. La pregunta se responde una vez, igual para todos, con el dato más reciente y sabiendo de dónde salió. Los sistemas no desaparecen: dejan de contradecirse.",
  },
};

export function DispersoUnificado() {
  const [mode, setMode] = useState<Mode>("disperso");
  const unified = mode === "unificado";

  return (
    <SectionBand
      id="disperso-unificado"
      mode="light"
      seamTop={{ index: "02", label: "De lo disperso a lo unificado", align: "right" }}
    >
      <div
        className="pol-disp-head"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 5fr) minmax(0, 7fr)",
          gap: "5vw",
          alignItems: "end",
          marginBottom: 56,
        }}
      >
        <BlurFade>
          <Caption tone="auctoritas">§ EL PROBLEMA Y EL CAMBIO</Caption>
          <Heading
            level="section"
            tone="obsidian"
            style={{ maxWidth: "14ch", marginTop: 20 }}
          >
            Datos por todas partes. Verdad en ninguna.
          </Heading>
        </BlurFade>
        <BlurFade delay={0.1}>
          <Lede tone="obsidian" maxCh={48}>
            A la mayoría de las empresas no les faltan datos: les sobra que esos
            datos no se hablen entre sí. Polaris no reemplaza sus sistemas; los
            hace coincidir.
          </Lede>
        </BlurFade>
      </div>

      {/* Control de estado */}
      <BlurFade delay={0.05}>
        <div
          role="tablist"
          aria-label="Estado de los datos"
          style={{
            display: "inline-flex",
            flexWrap: "wrap",
            gap: 4,
            padding: 4,
            border: "1px solid var(--panel-border)",
            borderRadius: 2,
            marginBottom: 32,
          }}
        >
          {(["disperso", "unificado"] as Mode[]).map((m) => {
            const isActive = mode === m;
            return (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setMode(m)}
                style={{
                  fontFamily: "var(--font-jetbrains-mono)",
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  padding: "10px 18px",
                  cursor: "pointer",
                  border: "none",
                  borderRadius: 1,
                  background: isActive ? "var(--color-ink)" : "transparent",
                  color: isActive ? "var(--color-bone)" : "var(--color-ink)",
                  transition: "background 320ms var(--ease-cine), color 320ms var(--ease-cine)",
                }}
              >
                {m === "disperso" ? "Disperso" : "Unificado"}
              </button>
            );
          })}
        </div>
      </BlurFade>

      <div
        className="pol-disp-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
          gap: "3vw",
          alignItems: "stretch",
        }}
      >
        {/* Lienzo del diagrama */}
        <BlurFade delay={0.12} style={{ display: "flex", minWidth: 0 }}>
          <div
            style={{
              position: "relative",
              // minWidth:0 + maxWidth:100% evitan que la combinación de
              // aspectRatio + minHeight imponga un ancho mínimo implícito
              // (~524px) que desbordaba el viewport en móvil.
              width: "100%",
              minWidth: 0,
              maxWidth: "100%",
              aspectRatio: "16 / 11",
              minHeight: 360,
              border: "1px solid var(--panel-border)",
              background:
                "linear-gradient(180deg, rgba(20,20,15,0.02) 0%, rgba(20,20,15,0.05) 100%)",
              overflow: "hidden",
            }}
          >
            {/* Conectores hacia el centro */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            >
              {SILOS.map((s) => (
                <line
                  key={s.id}
                  x1={s.x}
                  y1={s.y}
                  x2={CENTER.x}
                  y2={CENTER.y}
                  stroke={unified ? "var(--color-volt)" : "var(--color-ink)"}
                  strokeWidth={unified ? 0.5 : 0.35}
                  strokeDasharray={unified ? "0" : "1.4 1.6"}
                  style={{
                    opacity: unified ? 0.55 : 0.16,
                    transition: "opacity 480ms var(--ease-cine), stroke 480ms var(--ease-cine)",
                  }}
                />
              ))}
            </svg>

            {/* Nodo central: fuente única de verdad */}
            <div
              style={{
                position: "absolute",
                left: `${CENTER.x}%`,
                top: `${CENTER.y}%`,
                transform: `translate(-50%, -50%) scale(${unified ? 1 : 0.86})`,
                transition: "transform 520ms var(--ease-cine), opacity 520ms var(--ease-cine)",
                opacity: unified ? 1 : 0.34,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                width: 132,
                textAlign: "center",
                pointerEvents: "none",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: unified ? "var(--color-volt)" : "var(--color-ink)",
                  boxShadow: unified
                    ? "0 0 0 6px color-mix(in srgb, var(--color-volt) 18%, transparent), 0 0 22px color-mix(in srgb, var(--color-volt) 60%, transparent)"
                    : "none",
                  transition: "box-shadow 520ms var(--ease-cine), background 520ms var(--ease-cine)",
                }}
              />
              <Caption
                tone={unified ? "north" : "default"}
                size="xs"
                style={{ color: unified ? "var(--color-volt)" : undefined }}
              >
                FUENTE ÚNICA
              </Caption>
              <Caption tone="default" size="xs" uppercase={false}>
                Mapa único de datos
              </Caption>
            </div>

            {/* Chips de silo */}
            {SILOS.map((s) => (
              <div
                key={s.id}
                style={{
                  position: "absolute",
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  transform: "translate(-50%, -50%)",
                  width: 124,
                  maxWidth: "38%",
                  padding: "10px 12px",
                  background: "var(--color-bone)",
                  border: `1px solid ${unified ? "color-mix(in srgb, var(--color-volt) 45%, var(--panel-border))" : "var(--panel-border)"}`,
                  borderRadius: 2,
                  boxShadow: unified
                    ? "0 1px 0 0 color-mix(in srgb, var(--color-volt) 20%, transparent)"
                    : "none",
                  transition: "border-color 480ms var(--ease-cine), box-shadow 480ms var(--ease-cine)",
                  textAlign: "center",
                }}
              >
                <span
                  style={{
                    display: "block",
                    fontFamily: "var(--font-instrument-sans)",
                    fontSize: 14,
                    fontWeight: 600,
                    letterSpacing: "-0.01em",
                    color: "var(--color-ink)",
                    lineHeight: 1.2,
                  }}
                >
                  {s.name}
                </span>
                <span
                  style={{
                    display: "block",
                    marginTop: 3,
                    fontFamily: "var(--font-jetbrains-mono)",
                    fontSize: 9,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-mist)",
                    lineHeight: 1.3,
                  }}
                >
                  {s.sub}
                </span>
              </div>
            ))}
          </div>
        </BlurFade>

        {/* Lectura del estado */}
        <BlurFade delay={0.2} style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              justifyContent: "center",
              borderLeft: "1px solid var(--panel-border)",
              paddingLeft: "2vw",
            }}
          >
            <Caption tone="auctoritas">
              {unified ? "ESTADO · UNIFICADO" : "ESTADO · DISPERSO"}
            </Caption>
            <Heading level="sub" tone="obsidian" style={{ maxWidth: "16ch" }}>
              {COPY[mode].title}
            </Heading>
            <Body size="base" tone="obsidian" maxCh={46}>
              {COPY[mode].body}
            </Body>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                marginTop: 8,
              }}
            >
              {[
                { k: "Sistemas conectados", v: unified ? "6 / 6" : "0 / 6" },
                { k: "Versiones del mismo dato", v: unified ? "1" : "6" },
                { k: "Origen del dato", v: unified ? "Con registro" : "Desconocido" },
              ].map((row) => (
                <div
                  key={row.k}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 16,
                    paddingBlock: 8,
                    borderTop: "1px solid var(--hairline)",
                  }}
                >
                  <Caption tone="default" size="xs">
                    {row.k}
                  </Caption>
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains-mono)",
                      fontSize: 13,
                      fontWeight: 600,
                      letterSpacing: "0.04em",
                      color: unified ? "var(--color-volt)" : "var(--color-ink)",
                      fontVariantNumeric: "tabular-nums",
                      transition: "color 320ms var(--ease-cine)",
                    }}
                  >
                    {row.v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </BlurFade>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            /* minmax(0, 1fr): la pista no debe crecer hasta el min-content del
               lienzo (aspectRatio + minHeight), o desborda en móvil. */
            .pol-disp-head { grid-template-columns: minmax(0, 1fr) !important; gap: 24px !important; }
            .pol-disp-grid { grid-template-columns: minmax(0, 1fr) !important; gap: 28px !important; }
            .pol-disp-grid > div:last-child > div { border-left: none !important; padding-left: 0 !important; }
          }
          `,
        }}
      />
    </SectionBand>
  );
}
