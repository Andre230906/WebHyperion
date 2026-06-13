"use client";

/**
 * SoberaniaDatos — sección 05 de ATLAS (bespoke, fondo oscuro).
 *
 * Residencia de datos en territorio. A la izquierda, el mensaje claro —"los
 * datos no salen del país"— y cuatro SELLOS institucionales (CutPanel). A la
 * derecha, el GlobeTrajectory: globo wireframe con arcos de alcance soberano,
 * cargado en diferido (next/dynamic ssr:false) y bajo el fold, con altura
 * reservada para no provocar CLS.
 *
 * Mobile-first: el globo pasa debajo del mensaje. El globo respeta
 * prefers-reduced-motion por sí mismo (queda estático y dibujado).
 */

import dynamic from "next/dynamic";
import { SectionBand } from "@/components/editorial/SectionBand";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { CutPanel } from "@/components/editorial/CutPanel";
import { BlurFade } from "@/components/cinematic/BlurFade";

// Globo SVG: en diferido y sólo cliente. Placeholder cuadrado → sin CLS.
const GlobeTrajectory = dynamic(
  () => import("@/components/scene/GlobeTrajectory").then((m) => m.GlobeTrajectory),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        style={{
          width: "100%",
          aspectRatio: "1 / 1",
          background:
            "radial-gradient(circle at 50% 50%, rgba(107,138,164,0.08) 0%, transparent 62%)",
        }}
      />
    ),
  },
);

const SELLOS = [
  {
    code: "SELLO · I",
    title: "Cómputo soberano",
    body: "Servidores y máquinas de inteligencia artificial dentro del país. El sistema aprende y decide dentro de las fronteras del Estado.",
  },
  {
    code: "SELLO · II",
    title: "Los datos se quedan aquí",
    body: "Los datos importantes no salen del país. No se copian a nubes de afuera ni pasan por servidores de otros países.",
  },
  {
    code: "SELLO · III",
    title: "Ley 1581 / RNBD",
    body: "Las reglas de protección de datos personales (Ley 1581 y habeas data) vienen incluidas desde el diseño, no pegadas después.",
  },
  {
    code: "SELLO · IV",
    title: "Cero dependencia",
    body: "Sin proveedores extranjeros en el camino del dato. Que el sistema siga funcionando no depende de decisiones tomadas fuera del país.",
  },
];

export function SoberaniaDatos() {
  return (
    <SectionBand
      id="soberania-datos"
      mode="dark"
      seamTop={{ index: "05", label: "Datos en el país", align: "left", inset: 7 }}
    >
      <div
        className="atlas-sob-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
          gap: "5vw",
          alignItems: "center",
        }}
      >
        {/* Mensaje + sellos */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <Caption tone="auctoritas">§ 05 · TODO DENTRO DEL PAÍS</Caption>
          <Heading level="section" tone="paper">
            Sus datos no salen del país.
          </Heading>
          <Lede tone="paper" maxCh={44}>
            Que los datos no salgan del país no es una promesa del contrato: es la
            forma en que está hecho el sistema.
          </Lede>
          <Body size="lg" tone="mist" maxCh={60}>
            Para un Estado, perder el control de sus datos es perder poder. Atlas
            se construye al revés del modelo extranjero: el dato nace, vive, se
            procesa y se guarda dentro del país. Puede operar en todo el
            continente, pero la custodia es siempre nacional.
          </Body>

          <div
            className="atlas-sellos"
            style={{
              marginTop: 8,
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 16,
            }}
          >
            {SELLOS.map((s, i) => (
              <BlurFade key={s.code} subtle delay={0.08 * i}>
                <CutPanel tone="obsidian" corner="tr" notch={16} padding={20} as="article">
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <Caption tone="auctoritas" size="xs">
                      {s.code}
                    </Caption>
                    <Heading level="sub" tone="paper" style={{ fontSize: 19 }}>
                      {s.title}
                    </Heading>
                    <Body size="sm" tone="mist" maxCh={38}>
                      {s.body}
                    </Body>
                  </div>
                </CutPanel>
              </BlurFade>
            ))}
          </div>
        </div>

        {/* Globo de alcance soberano (lazy, altura reservada) */}
        <BlurFade
          delay={0.15}
          className="atlas-sob-globe"
          style={{ position: "relative", width: "100%" }}
        >
          <GlobeTrajectory label="Globo con arcos de alcance soberano sobre territorio latinoamericano; los datos permanecen en el país." />
          <Caption
            tone="default"
            size="xs"
            style={{ display: "block", textAlign: "center", marginTop: 16, opacity: 0.8 }}
          >
            ALCANCE CONTINENTAL · CUSTODIA NACIONAL
          </Caption>
        </BlurFade>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .atlas-sob-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
            .atlas-sob-globe { max-width: 440px; margin: 0 auto; }
          }
          @media (max-width: 460px) {
            .atlas-sellos { grid-template-columns: 1fr !important; }
          }
          `,
        }}
      />
    </SectionBand>
  );
}
