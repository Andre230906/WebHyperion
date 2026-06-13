"use client";

/**
 * Despliegue — monta el dashboard estrella INTERACTIVO (DeploymentMatrix)
 * dentro de una sección con Container, eyebrow y heading.
 *
 * El DeploymentMatrix no es una <section>: aquí le damos el marco editorial
 * (Caption + Heading) y el contenedor responsivo. Fondo obsidian.
 */

import dynamic from "next/dynamic";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { HatchRule } from "@/components/editorial/HatchRule";
import { BlurFade } from "@/components/cinematic/BlurFade";

// Dashboard interactivo grande (CSS 3D + framer + SVG): fuera del bundle
// inicial del home. El placeholder reserva altura para no provocar CLS.
const DeploymentMatrix = dynamic(
  () =>
    import("@/components/dashboard/DeploymentMatrix").then((m) => ({
      default: m.DeploymentMatrix,
    })),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        style={{
          minHeight: 560,
          width: "100%",
          border: "1px solid var(--panel-border)",
          borderRadius: "var(--r-panel)",
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(107,138,164,0.05) 0%, var(--color-obsidian) 70%)",
        }}
      />
    ),
  },
);

/** Flujo esquemático del despliegue — lenguaje simple, de izquierda a derecha. */
const FLUJO = ["Datos de la institución", "Un mismo mapa", "Plataformas operando", "Decisiones auditadas"] as const;

export function Despliegue() {
  return (
    <section
      id="despliegue"
      style={{
        position: "relative",
        background: "var(--color-obsidian)",
        paddingTop: "var(--spacing-section)",
        paddingBottom: "var(--spacing-section)",
        overflow: "hidden",
      }}
    >
      {/* Costura superior tipo plano técnico, sangrado a la izquierda */}
      <SectionSeam
        index="03"
        label="Esquema de instalación"
        align="left"
        inset={6}
        tone="north"
        style={{ marginBottom: 64 }}
      />

      <Container>
        {/* Encabezado editorial */}
        <BlurFade
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            marginBottom: 40,
            maxWidth: "64ch",
          }}
        >
          <Caption tone="default">§ INSTALACIÓN · MATRIZ DE DESPLIEGUE</Caption>
          <Heading level="section" tone="paper" style={{ maxWidth: "18ch" }}>
            Despliegue
          </Heading>
          <p
            style={{
              fontFamily: "var(--font-jetbrains-mono)",
              fontSize: 13,
              letterSpacing: "0.04em",
              lineHeight: 1.7,
              color: "var(--color-mist)",
              maxWidth: "62ch",
            }}
          >
            Desplegar Hyperion en una institución es simple de explicar: tomamos
            sus datos —dispersos y en formatos distintos—, los conectamos a un
            mismo mapa y ponemos a operar las plataformas encima. Cada decisión
            queda registrada. Elige un área y observa cómo encaja todo.
          </p>
        </BlurFade>

        {/* Tira esquemática del flujo — lenguaje simple, izquierda a derecha */}
        <BlurFade delay={0.06}>
          <ol
            className="desp-flujo"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 14,
              listStyle: "none",
              margin: 0,
              padding: 0,
              marginBottom: 48,
            }}
          >
            {FLUJO.map((paso, i) => (
              <li
                key={paso}
                style={{ display: "inline-flex", alignItems: "center", gap: 14 }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "baseline",
                    gap: 8,
                    fontFamily: "var(--font-jetbrains-mono)",
                    fontSize: 12,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-paper)",
                  }}
                >
                  <span style={{ color: "var(--color-north)" }}>
                    0{i + 1}
                  </span>
                  {paso}
                </span>
                {i < FLUJO.length - 1 && (
                  <HatchRule
                    variant="dashed"
                    tone="north"
                    style={{ width: 36, opacity: 0.5 }}
                  />
                )}
              </li>
            ))}
          </ol>
        </BlurFade>

        {/* Dashboard estrella interactivo */}
        <BlurFade delay={0.1}>
          <DeploymentMatrix />
        </BlurFade>
      </Container>

      {/* Sin costura inferior: la abre el seam superior de la sección
          siguiente (evita costuras duplicadas en la transición). */}
    </section>
  );
}
