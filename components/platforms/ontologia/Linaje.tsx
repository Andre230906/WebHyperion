"use client";

/**
 * Linaje — trazabilidad de extremo a extremo.
 *
 * Sección tinte (graphite). Un diagrama SVG animado muestra el recorrido de un
 * dato: Fuente → Captura → Resolución → Modelo → Decisión. Los conectores se
 * "dibujan" con stroke-dashoffset al entrar en viewport (pathLength=1 →
 * dasharray=1, offset 1→0). Un trazo de retorno dorado representa la auditoría:
 * cada decisión se puede rastrear hasta su origen.
 *
 * El SVG es decorativo (aria-hidden); debajo va la misma secuencia como lista
 * accesible con la explicación de cada etapa. Altura reservada vía aspect-ratio
 * → sin CLS. Respeta reduced-motion (el trazo aparece ya dibujado).
 */

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { Number } from "@/components/editorial/Number";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { Reveal } from "@/components/cinematic/RevealStack";

interface Stage {
  tag: string;
  title: string;
  detail: string;
}

const STAGES: Stage[] = [
  {
    tag: "Origen",
    title: "Fuente",
    detail:
      "Un dato nace en su sistema de origen: el registro civil, el catastro, un pago, un sensor. Es el hecho tal cual, sin tocar.",
  },
  {
    tag: "Captura",
    title: "Entrada",
    detail:
      "Al entrar se le pone la fecha y una firma. Queda constancia de qué entró, cuándo y desde dónde.",
  },
  {
    tag: "Entidades",
    title: "Sin duplicados",
    detail:
      "Se quitan los duplicados y se revisa: dos registros de la misma persona se juntan en uno solo.",
  },
  {
    tag: "Modelo",
    title: "Ontología",
    detail:
      "El dato se ordena por tipo y se conecta con otros en el mapa. Ya forma parte del modelo vivo de la institución.",
  },
  {
    tag: "Acción",
    title: "Decisión",
    detail:
      "Sobre ese mapa se toma una decisión. Y esa decisión guarda todo el rastro del dato en que se apoya.",
  },
];

// --- Geometría del SVG -------------------------------------------------
const VB_W = 1000;
const VB_H = 240;
const NODE_W = 168;
const NODE_H = 70;
const NODE_Y = 116;
const GAP = (VB_W - NODE_W * STAGES.length) / (STAGES.length - 1);
const nodeX = (i: number) => i * (NODE_W + GAP);
const cy = NODE_Y + NODE_H / 2;

export function Linaje() {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            obs.disconnect();
          }
        }
      },
      { threshold: 0.25 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="linaje" style={{ position: "relative", background: "var(--color-graphite)" }}>
      <div style={{ paddingTop: "var(--pad-asym-2)" }}>
        <SectionSeam index="04" label="El rastro de cada dato" align="right" tone="auctoritas" />
      </div>

      <Container style={{ paddingTop: "4rem", paddingBottom: "var(--pad-asym-1)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: "62ch", marginBottom: 44 }}>
          <Reveal>
            <Heading level="section" tone="paper" style={{ fontSize: "clamp(32px, 4.4vw, 60px)" }}>
              Toda decisión se puede rastrear hasta su origen.
            </Heading>
          </Reveal>
          <Reveal delay={0.08}>
            <Body tone="mist" maxCh={58}>
              El linaje es el rastro de un dato: de dónde salió y por dónde pasó.
              Cada cambio queda guardado, así que ante cualquier resultado se
              puede decir con certeza de qué fuente vino, qué se le hizo y quién
              lo decidió. No es una promesa: el sistema funciona así.
            </Body>
          </Reveal>
        </div>

        {/* Diagrama animado */}
        <Reveal delay={0.1}>
          <div
            ref={ref}
            aria-hidden="true"
            style={{
              width: "100%",
              aspectRatio: `${VB_W} / ${VB_H}`,
              border: "1px solid var(--panel-border)",
              borderRadius: "var(--r-card)",
              background:
                "radial-gradient(100% 120% at 50% -10%, color-mix(in srgb, var(--color-volt) 6%, transparent) 0%, transparent 55%)",
              overflow: "hidden",
            }}
          >
            <svg width="100%" height="100%" viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="xMidYMid meet">
              {/* Conectores hacia adelante (flujo del dato) */}
              {STAGES.slice(0, -1).map((_, i) => {
                const x1 = nodeX(i) + NODE_W;
                const x2 = nodeX(i + 1);
                return (
                  <g key={`flow-${i}`}>
                    <path
                      d={`M ${x1} ${cy} L ${x2} ${cy}`}
                      fill="none"
                      stroke="var(--color-volt)"
                      strokeWidth={2}
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={inView ? 0 : 1}
                      style={{
                        transition: "stroke-dashoffset 700ms var(--ease-cine)",
                        transitionDelay: `${i * 260}ms`,
                      }}
                    />
                    {/* Punta de flecha */}
                    <path
                      d={`M ${x2 - 9} ${cy - 5} L ${x2} ${cy} L ${x2 - 9} ${cy + 5}`}
                      fill="none"
                      stroke="var(--color-volt)"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity={inView ? 1 : 0}
                      style={{ transition: "opacity 300ms var(--ease-cine)", transitionDelay: `${i * 260 + 500}ms` }}
                    />
                  </g>
                );
              })}

              {/* Trazo de retorno: auditoría hacia el origen (dashed, aparece) */}
              <path
                d={`M ${nodeX(STAGES.length - 1) + NODE_W / 2} ${NODE_Y} C ${nodeX(STAGES.length - 1) + NODE_W / 2} 24, ${nodeX(0) + NODE_W / 2} 24, ${nodeX(0) + NODE_W / 2} ${NODE_Y}`}
                fill="none"
                stroke="var(--color-auctoritas)"
                strokeWidth={1.5}
                strokeDasharray="5 5"
                opacity={inView ? 0.85 : 0}
                style={{
                  transition: "opacity 800ms var(--ease-cine)",
                  transitionDelay: `${(STAGES.length - 1) * 260 + 300}ms`,
                }}
              />
              <text
                x={(nodeX(0) + nodeX(STAGES.length - 1) + NODE_W) / 2}
                y={18}
                textAnchor="middle"
                fill="var(--color-auctoritas)"
                style={{ fontFamily: "var(--font-jetbrains-mono)", fontSize: 11, letterSpacing: "2px", textTransform: "uppercase" }}
              >
                rastrear hasta el origen
              </text>

              {/* Nodos de etapa */}
              {STAGES.map((s, i) => {
                const x = nodeX(i);
                return (
                  <g key={s.title}>
                    <rect
                      x={x}
                      y={NODE_Y}
                      width={NODE_W}
                      height={NODE_H}
                      rx={4}
                      fill="var(--color-obsidian)"
                      stroke="var(--hairline-strong)"
                      strokeWidth={1}
                    />
                    <text
                      x={x + 16}
                      y={NODE_Y + 27}
                      fill="#6ba4ff"
                      style={{ fontFamily: "var(--font-jetbrains-mono)", fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase" }}
                    >
                      {`0${i + 1} · ${s.tag}`}
                    </text>
                    <text
                      x={x + 16}
                      y={NODE_Y + 52}
                      fill="var(--color-paper)"
                      style={{ fontFamily: "var(--font-instrument-sans)", fontSize: 20, fontWeight: 500, letterSpacing: "-0.01em" }}
                    >
                      {s.title}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </Reveal>

        {/* Lista accesible con el detalle de cada etapa */}
        <div
          className="ln-steps"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${STAGES.length}, 1fr)`,
            gap: 0,
            marginTop: 40,
            borderTop: "1px solid var(--hairline)",
          }}
        >
          {STAGES.map((s, i) => (
            <Reveal
              key={s.title}
              delay={0.05 * i}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                padding: "24px 20px 8px 0",
                borderRight: i < STAGES.length - 1 ? "1px solid var(--hairline)" : "none",
                paddingLeft: i === 0 ? 0 : 20,
              }}
            >
              <Number value={i + 1} size="md" tone="mist" outline style={{ fontSize: "clamp(32px, 3vw, 48px)" }} />
              <Caption tone="auctoritas">{s.tag}</Caption>
              <Heading level="sub" tone="paper" style={{ fontSize: "clamp(18px, 1.8vw, 24px)" }}>
                {s.title}
              </Heading>
              <Body size="sm" tone="mist" maxCh={32}>
                {s.detail}
              </Body>
            </Reveal>
          ))}
        </div>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 820px) {
            .ln-steps { grid-template-columns: 1fr 1fr !important; }
            .ln-steps > div { border-right: none !important; padding-left: 0 !important; }
          }
          @media (max-width: 480px) {
            .ln-steps { grid-template-columns: 1fr !important; }
          }
        `,
        }}
      />
    </section>
  );
}
