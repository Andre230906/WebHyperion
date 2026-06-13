"use client";

/**
 * Escala — la ontología en vivo, a escala de país.
 *
 * Sección oscura con contadores que respiran: entidades, relaciones y eventos
 * por segundo. Los números grandes se animan con number-flow (StatBar) y, una
 * vez en pantalla, suben en tiempo real; cada KPI lleva su Sparkline con una
 * ventana deslizante. La métrica viva ES la demostración de escala.
 *
 * El ticker en vivo se activa sólo cuando la sección entra en viewport y se
 * apaga con reduced-motion (los números quedan estáticos pero presentes).
 */

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { StatBar, Sparkline, type Stat } from "@/components/dashboard";
import { Reveal } from "@/components/cinematic/RevealStack";

/** Empuja un valor a una serie deslizante de longitud fija. */
function pushWindow(arr: number[], value: number, max = 28): number[] {
  const next = [...arr, value];
  return next.length > max ? next.slice(next.length - max) : next;
}

function seedSeries(base: number, jitter: number, n = 28): number[] {
  return Array.from({ length: n }, (_, i) =>
    base + Math.sin(i * 0.6) * jitter + (i % 3) * (jitter * 0.2),
  );
}

export function Escala() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [live, setLive] = useState(false);

  const [entidades, setEntidades] = useState(9_642_118);
  const [relaciones, setRelaciones] = useState(31_408_770);
  const [eventosSeg, setEventosSeg] = useState(1_842);

  const [sparkEnt, setSparkEnt] = useState<number[]>(() => seedSeries(60, 14));
  const [sparkRel, setSparkRel] = useState<number[]>(() => seedSeries(180, 36));
  const [sparkEvt, setSparkEvt] = useState<number[]>(() => seedSeries(1840, 220));

  // Activar el ticker sólo en viewport y fuera de reduced-motion.
  useEffect(() => {
    const el = ref.current;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !el || typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setLive(entry.isIntersecting);
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => {
      const dEnt = 40 + Math.floor(Math.random() * 60);
      const dRel = 130 + Math.floor(Math.random() * 180);
      const evt = 1_700 + Math.floor(Math.random() * 420);
      setEntidades((v) => v + dEnt);
      setRelaciones((v) => v + dRel);
      setEventosSeg(evt);
      setSparkEnt((s) => pushWindow(s, dEnt));
      setSparkRel((s) => pushWindow(s, dRel));
      setSparkEvt((s) => pushWindow(s, evt));
    }, 1_600);
    return () => window.clearInterval(id);
  }, [live]);

  const stats: Stat[] = [
    { value: entidades, label: "Cosas en el mapa", delta: 2, deltaSuffix: "%/día" },
    { value: relaciones, label: "Conexiones", delta: 3, deltaSuffix: "%/día" },
    { value: eventosSeg, label: "Hechos por segundo", suffix: " /s" },
  ];

  const sparks = [
    { data: sparkEnt, color: "var(--color-volt)" },
    { data: sparkRel, color: "var(--data-cyan)" },
    { data: sparkEvt, color: "var(--data-amber)" },
  ];

  return (
    <section id="escala" style={{ position: "relative", background: "var(--color-obsidian)" }}>
      <div style={{ paddingTop: "var(--pad-asym-2)" }}>
        <SectionSeam index="05" label="Escala" align="left" tone="auctoritas" />
      </div>

      <Container style={{ paddingTop: "4rem", paddingBottom: "var(--pad-asym-1)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: "60ch", marginBottom: 48 }}>
          <Reveal>
            <Heading level="section" tone="paper" style={{ fontSize: "clamp(32px, 4.4vw, 60px)" }}>
              Pensada para la escala de un país entero.
            </Heading>
          </Reveal>
          <Reveal delay={0.08}>
            <Body tone="mist" maxCh={58}>
              El mapa de una institución no es pequeño: son millones de cosas y
              decenas de millones de conexiones que cambian todo el tiempo. El
              sistema aguanta ese flujo constante sin dejar de responder. Los
              contadores de abajo se mueven en vivo.
            </Body>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div
            ref={ref}
            style={{
              border: "1px solid var(--panel-border)",
              borderRadius: "var(--r-panel)",
              background: "var(--color-graphite)",
              overflow: "hidden",
            }}
          >
            {/* Barra superior estilo telemetría */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 22px",
                borderBottom: "1px solid var(--hairline)",
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: live ? "var(--data-green)" : "var(--color-mist)",
                  boxShadow: live ? "0 0 10px color-mix(in srgb, var(--data-green) 70%, transparent)" : "none",
                  animation: live ? "hyperion-breathe 2.4s ease-in-out infinite" : undefined,
                }}
              />
              <Caption tone="paper">Datos en vivo · Ontología</Caption>
              <span style={{ flex: 1 }} />
              <Caption tone="default" size="xs">{live ? "Transmitiendo" : "En espera"}</Caption>
            </div>

            <div style={{ padding: "32px 22px" }}>
              <StatBar stats={stats} columns={3} size="lg" />

              {/* Sparklines alineadas a las 3 columnas */}
              <div
                className="esc-sparks"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 0,
                  marginTop: 28,
                }}
              >
                {sparks.map((sp, i) => (
                  <div
                    key={i}
                    style={{
                      paddingInline: 20,
                      borderLeft: i === 0 ? "none" : "1px solid var(--hairline)",
                    }}
                  >
                    <Sparkline data={sp.data} color={sp.color} fill width={220} height={44} style={{ width: "100%" }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.16} style={{ marginTop: 18 }}>
          <Caption tone="default" as="p">
            Cifras de ejemplo. El tamaño real depende de cada caso, y todo corre
            en servidores dentro del país (cómputo soberano).
          </Caption>
        </Reveal>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 640px) {
            .esc-sparks { grid-template-columns: 1fr !important; gap: 18px !important; }
            .esc-sparks > div { border-left: none !important; padding-inline: 0 !important; }
          }
        `,
        }}
      />
    </section>
  );
}
