/**
 * AntesDespues — el contraste fundacional: del caos a la estructura.
 *
 * Sección oscura, a dos columnas. Izquierda: las fuentes tal como llegan —
 * dispersas, desalineadas, incompatibles, grises, sin vínculos. Derecha: la
 * misma realidad después de la ontología — un solo modelo, alineado, tipado y
 * conectado. El contraste visual ES el argumento.
 *
 * Presentacional (sin estado) → componente de servidor. Las revelaciones de
 * entrada respetan reduced-motion vía los wrappers cinematográficos.
 */

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { Hairline } from "@/components/editorial/Hairline";
import { CutPanel } from "@/components/editorial/CutPanel";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { StatusPill } from "@/components/dashboard";
import { Reveal } from "@/components/cinematic/RevealStack";

/** Fuentes sueltas del "antes": etiqueta + posición/rotación del desorden. */
const SCATTERED: { label: string; tag: string; top: string; left: string; rot: number }[] = [
  { label: "Hoja de cálculo · RR. HH.", tag: "XLSX", top: "4%", left: "2%", rot: -6 },
  { label: "Sistema de ventas", tag: "API", top: "16%", left: "46%", rot: 4 },
  { label: "Contratos escaneados", tag: "PDF", top: "30%", left: "10%", rot: -3 },
  { label: "Base catastral", tag: "SHP", top: "44%", left: "52%", rot: 7 },
  { label: "Correo institucional", tag: "EML", top: "58%", left: "6%", rot: -5 },
  { label: "Sistema viejo · 1998", tag: "DBF", top: "70%", left: "44%", rot: 5 },
  { label: "Padrón regional", tag: "CSV", top: "84%", left: "14%", rot: -4 },
  { label: "Sensores de operación", tag: "JSON", top: "2%", left: "60%", rot: -8 },
];

/** Modelo unificado del "después": entidades tipadas y conectadas. */
const UNIFIED: { entity: string; rel: string; target: string }[] = [
  { entity: "Persona", rel: "trabaja en", target: "Organización" },
  { entity: "Organización", rel: "administra", target: "Activo" },
  { entity: "Activo", rel: "ubicado en", target: "Lugar" },
  { entity: "Persona", rel: "participó en", target: "Evento" },
  { entity: "Evento", rel: "aparece en", target: "Registro" },
];

export function AntesDespues() {
  return (
    <section id="antes-despues" style={{ position: "relative", background: "var(--color-obsidian)" }}>
      <div style={{ paddingTop: "var(--pad-asym-2)" }}>
        <SectionSeam index="02" label="Antes y después" align="right" tone="auctoritas" />
      </div>

      <Container style={{ paddingTop: "4rem", paddingBottom: "var(--pad-asym-1)" }}>
        <Reveal style={{ marginBottom: 48, maxWidth: "60ch" }}>
          <Heading level="section" tone="paper" style={{ fontSize: "clamp(32px, 4.4vw, 60px)" }}>
            Los datos no faltan. Falta que hablen entre sí.
          </Heading>
        </Reveal>

        <div
          className="ad-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(24px, 3vw, 48px)",
            alignItems: "stretch",
          }}
        >
          {/* ANTES — caos */}
          <Reveal style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <Caption tone="default">Antes · Fuentes dispersas</Caption>
              <StatusPill variant="error" label="Sin conectar" />
            </div>
            <div
              aria-hidden="true"
              style={{
                position: "relative",
                height: "clamp(340px, 40vw, 460px)",
                borderRadius: "var(--r-card)",
                border: "1px dashed color-mix(in srgb, var(--color-mist) 40%, transparent)",
                background: "color-mix(in srgb, var(--color-graphite) 50%, transparent)",
                overflow: "hidden",
              }}
            >
              {SCATTERED.map((s) => (
                <span
                  key={s.label}
                  style={{
                    position: "absolute",
                    top: s.top,
                    left: s.left,
                    transform: `rotate(${s.rot}deg)`,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    maxWidth: "48%",
                    padding: "8px 12px",
                    borderRadius: 3,
                    border: "1px solid color-mix(in srgb, var(--color-mist) 28%, transparent)",
                    background: "color-mix(in srgb, var(--color-concrete) 55%, transparent)",
                    // Gris algo más claro que mist: sobre el fondo de la tarjeta
                    // (~#1e1e21) mist quedaba en 4.49; este pasa AA (~5:1).
                    color: "#929599",
                    filter: "grayscale(1)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains-mono)",
                      fontSize: 8.5,
                      letterSpacing: "0.12em",
                      padding: "1px 4px",
                      borderRadius: 2,
                      border: "1px solid color-mix(in srgb, var(--color-mist) 35%, transparent)",
                      flexShrink: 0,
                    }}
                  >
                    {s.tag}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-instrument-sans)",
                      fontSize: 12,
                      lineHeight: 1.2,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {s.label}
                  </span>
                </span>
              ))}
            </div>
            <Body size="sm" tone="mist" maxCh={48}>
              Cada sistema guarda un pedazo en su propio formato. Para responder
              una sola pregunta hay que cruzar todo a mano. Nada queda
              registrado y nada se vuelve a usar.
            </Body>
          </Reveal>

          {/* DESPUÉS — orden */}
          <Reveal delay={0.12} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <Caption tone="auctoritas">Después · Ontología</Caption>
              <StatusPill variant="active" label="Conectado" />
            </div>
            <CutPanel
              corner="tr"
              tone="graphite"
              notch={22}
              padding={0}
              style={{ height: "clamp(340px, 40vw, 460px)" }}
            >
              <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "16px 22px",
                    borderBottom: "1px solid var(--hairline)",
                  }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: "var(--color-volt)",
                      boxShadow: "0 0 10px color-mix(in srgb, var(--color-volt) 70%, transparent)",
                    }}
                  />
                  <Caption tone="paper">Un solo mapa de datos</Caption>
                </div>
                <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center", padding: "8px 22px" }}>
                  {UNIFIED.map((u, i) => (
                    <div key={`${u.entity}-${u.target}-${i}`}>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr)",
                          alignItems: "center",
                          gap: 12,
                          paddingBlock: 13,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-instrument-sans)",
                            fontSize: 14,
                            fontWeight: 500,
                            color: "var(--color-paper)",
                            textAlign: "right",
                          }}
                        >
                          {u.entity}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-jetbrains-mono)",
                            fontSize: 9.5,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color: "#6ba4ff",
                            whiteSpace: "nowrap",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                          }}
                        >
                          <span aria-hidden>—</span>
                          {u.rel}
                          <span aria-hidden>→</span>
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-instrument-sans)",
                            fontSize: 14,
                            fontWeight: 500,
                            color: "var(--color-paper)",
                          }}
                        >
                          {u.target}
                        </span>
                      </div>
                      {i < UNIFIED.length - 1 && <Hairline tone="default" opacity={0.1} />}
                    </div>
                  ))}
                </div>
              </div>
            </CutPanel>
            <Body size="sm" tone="mist" maxCh={48}>
              Las mismas fuentes, traducidas a un solo idioma. Cada cosa aparece
              una sola vez y cada conexión significa algo. La pregunta se
              responde sobre el mapa, y queda registrada.
            </Body>
          </Reveal>
        </div>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 820px) {
            .ad-grid { grid-template-columns: 1fr !important; }
          }
        `,
        }}
      />
    </section>
  );
}
