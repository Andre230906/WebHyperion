/**
 * Arquitectura · Palantir Pass — "Connect everything. Embed AI into operations."
 *
 * SECCIÓN EN MODO CLARO (`.section-light`): fondo bone, tinta ink. Es una de
 * las dos secciones "documento" del sitio, un respiro luminoso entre el
 * obsidiana del resto.
 *
 * Estructura:
 *   1. Eyebrow + título "Conecta todo. Incrusta IA en la operación."
 *   2. Tres pills conectadas: Datos → Lógica → Acciones (con su lectura
 *      institucional: Información / Inteligencia / Resultados).
 *   3. PLANOS ISOMÉTRICOS explotados (CSS 3D, rotateX≈56deg) apilados con
 *      separación, conectados por leader-lines finas a labels laterales.
 *      Un plano (cómputo) acentuado con `--gradient-volt`.
 *
 * Mobile-first: bajo 768px los planos pierden el transform 3D y colapsan a
 * tarjetas 2D apiladas legibles, con su label inline; las leader-lines se
 * ocultan.
 */

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { VALUE } from "@/lib/content/voice";

const INK = "var(--color-ink)";
const INK_DIM = "rgba(20, 20, 15, 0.62)";
// Subido de 0.40 a 0.64: 0.40 sobre bone daba ~2.2:1 (ilegible). 0.64 ~4.8:1 (AA).
const INK_FAINT = "rgba(20, 20, 15, 0.64)";

interface Pill {
  k: string;
  v: string;
}

const PILLS: Pill[] = [
  { k: "Datos", v: "Información" },
  { k: "Lógica", v: "Inteligencia" },
  { k: "Acciones", v: "Resultados" },
];

interface Layer {
  id: string;
  tag: string;
  title: string;
  caption: string;
  side: "left" | "right";
  accent: boolean;
}

/** Orden visual de arriba (cómputo) hacia abajo (base soberana). */
const LAYERS: Layer[] = [
  {
    id: "compute",
    tag: "L3 · CÓMPUTO",
    title: "El motor que piensa",
    caption: "Máquinas potentes propias que hacen funcionar la inteligencia artificial.",
    side: "right",
    accent: true,
  },
  {
    id: "mesh",
    tag: "L2 · MALLA",
    title: "Una red que no se cae",
    caption: "Red privada en varias regiones: si una falla, otra toma el relevo al instante.",
    side: "left",
    accent: false,
  },
  {
    id: "data",
    tag: "L1 · BASE",
    title: "Datos que se quedan en el país",
    caption: "La información se guarda en servidores del país, bajo las leyes locales y con todo registrado.",
    side: "right",
    accent: false,
  },
];

export function Arquitectura() {
  return (
    <section
      id="arquitectura"
      className="section-light"
      style={{
        // Aire asimétrico: respiro luminoso amplio arriba, cierre corto abajo.
        paddingTop: "var(--pad-asym-1)",
        paddingBottom: "var(--pad-asym-2)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Costura de apertura: rótulo del plano, en azul pizarra (línea blueprint) */}
      {/* tone default: en .section-light el mist se oscurece (#5f6266) y pasa AA;
          north (#6b8aa4) sobre bone fallaba contraste. */}
      <SectionSeam
        index="06"
        label="ARQUITECTURA · PLANO"
        align="left"
        inset={6}
        tone="default"
        style={{ marginBottom: 52 }}
      />

      <Container>
        <BlurFade delay={0.08}>
          <div
            className="arq-head"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
              gap: 56,
              alignItems: "end",
              marginBottom: 64,
            }}
          >
            <Heading level="section" tone="obsidian">
              Conecta todo. Pon la inteligencia artificial a trabajar en el día a día.
            </Heading>
            <Body size="lg" tone="obsidian" maxCh={56} style={{ color: INK_DIM }}>
              {VALUE.como}
            </Body>
          </div>
        </BlurFade>

        {/* Pills conectadas: Datos → Lógica → Acciones */}
        <BlurFade delay={0.16}>
          <div
            className="arq-pills"
            style={{
              display: "flex",
              alignItems: "stretch",
              gap: 0,
              marginBottom: "clamp(56px, 7vw, 96px)",
              flexWrap: "wrap",
            }}
          >
            {PILLS.map((pill, idx) => (
              <div
                key={pill.k}
                style={{ display: "flex", alignItems: "stretch", gap: 0 }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    padding: "18px 28px",
                    border: "1px solid var(--panel-border)",
                    borderRadius: "var(--r-pill)",
                    background: "rgba(255, 255, 255, 0.5)",
                    minWidth: 168,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-instrument-sans)",
                      fontSize: 20,
                      fontWeight: 500,
                      letterSpacing: "-0.02em",
                      color: INK,
                      lineHeight: 1.1,
                    }}
                  >
                    {pill.k}
                  </span>
                  <Caption style={{ color: INK_FAINT, letterSpacing: "0.14em" }}>
                    {pill.v}
                  </Caption>
                </div>

                {/* Conector entre pills */}
                {idx < PILLS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="arq-pill-link"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0,
                      paddingInline: 14,
                    }}
                  >
                    <span
                      style={{
                        width: "clamp(20px, 3vw, 44px)",
                        height: 1,
                        background: "var(--hairline-strong)",
                      }}
                    />
                    <span style={{ color: "var(--color-volt)", fontSize: 16, marginLeft: 4 }}>
                      →
                    </span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </BlurFade>

        {/* Escena de planos isométricos explotados */}
        <BlurFade delay={0.22}>
          <div className="arq-scene" style={{ position: "relative" }}>
            {/* Strut vertical central que une la pila (decorativo, desktop) */}
            <span aria-hidden="true" className="arq-strut" />

            <div className="arq-stack" style={{ display: "flex", flexDirection: "column" }}>
              {LAYERS.map((layer) => (
                <IsoLayer key={layer.id} layer={layer} />
              ))}
            </div>
          </div>
        </BlurFade>
      </Container>

      {/* Sin costura inferior: la abre el seam superior de la sección
          siguiente (evita costuras duplicadas en la transición). */}

      <style
        dangerouslySetInnerHTML={{
          __html: `
          /* Strut vertical central de la pila */
          .arq-strut {
            position: absolute;
            top: 90px;
            bottom: 90px;
            left: 50%;
            width: 1px;
            background: repeating-linear-gradient(
              180deg,
              var(--hairline-strong) 0 4px,
              transparent 4px 10px
            );
            z-index: 0;
          }

          .arq-row {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
            align-items: center;
            min-height: 196px;
          }

          /* Columna del plano: reserva alto porque el transform no ocupa caja */
          .arq-plane-col {
            grid-column: 2;
            display: flex;
            align-items: center;
            justify-content: center;
            height: 196px;
          }

          .arq-plane {
            position: relative;
            width: 264px;
            height: 168px;
            transform: rotateX(56deg) rotateZ(-44deg);
            transform-style: preserve-3d;
            box-shadow: 0 38px 50px -28px rgba(20, 20, 15, 0.45);
            transition: transform 0.6s cubic-bezier(0.2,0.85,0.25,1);
          }
          .arq-plane:hover { transform: rotateX(52deg) rotateZ(-44deg) translateZ(14px); }

          /* Leader-line + label lateral (desktop) */
          .arq-label { display: flex; align-items: center; gap: 0; }
          .arq-label.side-right { grid-column: 3; flex-direction: row; }
          .arq-label.side-left  { grid-column: 1; flex-direction: row-reverse; }
          .arq-leader { width: clamp(28px, 6vw, 90px); height: 1px; background: var(--hairline-strong); flex-shrink: 0; }
          .arq-node { width: 7px; height: 7px; border-radius: 50%; background: var(--color-volt); flex-shrink: 0; }
          .arq-label-text { padding-inline: 16px; max-width: 280px; }
          .side-left .arq-label-text { text-align: right; }

          .arq-inline-label { display: none; }

          @media (max-width: 1024px) {
            .arq-head { grid-template-columns: 1fr !important; gap: 28px !important; }
          }

          @media (max-width: 768px) {
            .arq-strut { display: none; }
            .arq-row {
              grid-template-columns: 1fr !important;
              min-height: 0;
              gap: 14px;
              padding-block: 6px;
            }
            .arq-plane-col {
              grid-column: 1 !important;
              height: auto !important;
              justify-content: stretch;
            }
            .arq-plane {
              transform: none !important;
              width: 100% !important;
              height: 96px !important;
              box-shadow: 0 14px 28px -20px rgba(20,20,15,0.4) !important;
              border-radius: var(--r-card);
            }
            .arq-plane:hover { transform: none !important; }
            .arq-label { display: none !important; }
            .arq-inline-label { display: block !important; grid-column: 1 !important; }
          }
          `,
        }}
      />
    </section>
  );
}

function IsoLayer({ layer }: { layer: Layer }) {
  // Patrón de malla del plano: rejilla fina sobre fondo.
  const lineColor = layer.accent ? "rgba(255,255,255,0.30)" : "rgba(20,20,15,0.10)";
  const planeBg = layer.accent
    ? "var(--gradient-volt)"
    : "rgba(255, 255, 255, 0.72)";
  const gridImage = `repeating-linear-gradient(0deg, ${lineColor} 0 1px, transparent 1px 24px), repeating-linear-gradient(90deg, ${lineColor} 0 1px, transparent 1px 24px)`;
  const chipColor = layer.accent ? "rgba(255,255,255,0.92)" : INK_DIM;

  return (
    <div className="arq-row">
      <div className="arq-plane-col">
        <div
          className="arq-plane"
          style={{
            background: planeBg,
            backgroundImage: gridImage,
            border: layer.accent
              ? "1px solid rgba(255,255,255,0.45)"
              : "1px solid var(--panel-border)",
            borderRadius: 2,
          }}
        >
          {/* Chip de capa (mono) dentro del plano */}
          <span
            style={{
              position: "absolute",
              top: 10,
              left: 12,
              fontFamily: "var(--font-jetbrains-mono)",
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.16em",
              color: chipColor,
            }}
          >
            {layer.tag}
          </span>

          {/* Nodos decorativos (más densos en el plano de cómputo) */}
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              right: 16,
              bottom: 14,
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: layer.accent ? "rgba(255,255,255,0.9)" : "var(--color-volt)",
              boxShadow: layer.accent
                ? "0 0 0 4px rgba(255,255,255,0.18)"
                : "0 0 0 4px rgba(46,107,255,0.14)",
            }}
          />
        </div>
      </div>

      {/* Leader-line + label lateral (desktop) */}
      <div className={`arq-label side-${layer.side}`}>
        <span className="arq-node" aria-hidden="true" />
        <span className="arq-leader" aria-hidden="true" />
        <div className="arq-label-text">
          <span
            style={{
              display: "block",
              fontFamily: "var(--font-instrument-sans)",
              fontSize: 19,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              color: INK,
              lineHeight: 1.15,
              marginBottom: 6,
            }}
          >
            {layer.title}
          </span>
          <Caption
            as="span"
            style={{
              color: INK_FAINT,
              letterSpacing: "0.04em",
              textTransform: "none",
              fontSize: 12,
              lineHeight: 1.5,
            }}
          >
            {layer.caption}
          </Caption>
        </div>
      </div>

      {/* Label inline (mobile) */}
      <div className="arq-inline-label">
        <span
          style={{
            display: "block",
            fontFamily: "var(--font-instrument-sans)",
            fontSize: 17,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            color: INK,
            lineHeight: 1.2,
            marginBottom: 4,
          }}
        >
          {layer.title}
        </span>
        <Caption
          as="span"
          style={{
            color: INK_FAINT,
            letterSpacing: "0.04em",
            textTransform: "none",
            fontSize: 12,
            lineHeight: 1.5,
          }}
        >
          {layer.caption}
        </Caption>
      </div>
    </div>
  );
}
