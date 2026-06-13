"use client";

/**
 * Hero — Sección 01 · "Sala de control".
 *
 * Capas:
 *   1. DataPlaneField: backdrop de plano de datos isométrico (cae a la imagen
 *      estática /images/landing-plane.jpg en mobile o reduced-motion).
 *   2. Vignette inferior para anclar el texto.
 *   3. Contenido: eyebrow mono con coordenadas + reloj vivo, titular gigante
 *      claro (cualquiera entiende qué hacemos), subtítulo corto y CTA.
 *
 * Tipografía con clamp agresivo: sin overflow en 390px.
 */

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { MagneticLink } from "@/components/cinematic/MagneticLink";
import { Caption } from "@/components/editorial/Caption";
import { Container } from "@/components/ui/Container";
import { CONTACT_MAILTO, SITE } from "@/lib/content/site";

// Backdrop pesado solo en cliente; el componente ya maneja su propio fallback.
const DataPlaneField = dynamic(
  () =>
    import("@/components/scene/DataPlaneField").then((m) => ({
      default: m.DataPlaneField,
    })),
  { ssr: false },
);

/** Reloj vivo UTC-05 (HH:MM:SS) para la sensación de "sala de control". */
function useControlClock() {
  // Valor inicial estable para evitar desajuste de hidratación.
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const fmt = () => {
      // UTC-05 fijo (Colombia, sin horario de verano).
      const now = new Date(Date.now() - 5 * 60 * 60 * 1000);
      const hh = String(now.getUTCHours()).padStart(2, "0");
      const mm = String(now.getUTCMinutes()).padStart(2, "0");
      const ss = String(now.getUTCSeconds()).padStart(2, "0");
      setTime(`${hh}:${mm}:${ss}`);
    };
    fmt();
    const id = window.setInterval(fmt, 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function Hero() {
  const time = useControlClock();

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        height: "100vh",
        minHeight: 720,
        background: "var(--color-obsidian)",
        overflow: "hidden",
      }}
    >
      {/* CAPA 1: Plano de datos (con fallback a imagen estática integrado) */}
      <DataPlaneField />

      {/* CAPA 2: Vignette inferior para anclar el texto */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(10,9,8,0.55) 0%, transparent 26%, transparent 52%, rgba(10,9,8,0.88) 100%)",
          zIndex: 1,
        }}
      />

      {/* CAPA 3: Contenido */}
      <Container
        style={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          paddingBottom: "12vh",
          paddingTop: 120,
          gap: "clamp(20px, 3vw, 36px)",
          zIndex: 2,
        }}
      >
        {/* Eyebrow técnico: coordenadas + reloj vivo */}
        <BlurFade subtle delay={0.1} style={{ alignSelf: "flex-start" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 14px",
              borderRadius: "var(--r-pill, 100px)",
              background: "var(--glass-bg-obsidian)",
              backdropFilter: "var(--glass-blur)",
              WebkitBackdropFilter: "var(--glass-blur)",
              border: "1px solid var(--glass-border)",
              maxWidth: "100%",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                flex: "0 0 auto",
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "var(--color-volt)",
                boxShadow: "0 0 8px var(--color-volt)",
              }}
            />
            <Caption tone="default" size="xs">
              {SITE.coordinates} · {time} UTC-05
            </Caption>
          </span>
        </BlurFade>

        {/* Titular gigante: claro y seguro (derivado del discurso de valor) */}
        <BlurFade delay={0.3}>
          <h1
            style={{
              fontFamily: "var(--font-instrument-sans)",
              fontSize: "clamp(38px, 8.4vw, 132px)",
              fontWeight: 500,
              letterSpacing: "-0.035em",
              lineHeight: 0.98,
              color: "var(--color-plasma)",
              maxWidth: "17ch",
              textWrap: "balance",
              overflowWrap: "break-word",
            }}
          >
            De datos dispersos a decisiones que se ejecutan.
          </h1>
        </BlurFade>

        {/* Subtítulo corto: qué hacemos, en una frase */}
        <BlurFade subtle delay={0.5}>
          <p
            style={{
              fontFamily: "var(--font-instrument-sans)",
              fontSize: "clamp(15px, 2vw, 21px)",
              fontWeight: 400,
              lineHeight: 1.45,
              color: "var(--color-paper)",
              maxWidth: "46ch",
              textWrap: "pretty",
            }}
          >
            Juntamos todos los datos de una institución y los convertimos en
            decisiones que se ejecutan y quedan registradas para revisar.
          </p>
        </BlurFade>

        {/* CTA principal */}
        <BlurFade subtle delay={0.7} style={{ alignSelf: "flex-start" }}>
          <MagneticLink
            href={CONTACT_MAILTO}
            tone="paper"
            size="lg"
            aria-label="Iniciar conversación institucional con Hyperion"
          >
            Iniciar conversación
          </MagneticLink>
        </BlurFade>
      </Container>
    </section>
  );
}
