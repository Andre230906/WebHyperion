"use client";

/**
 * InteligenciaTerritorial — mini-mapa de cobertura de campaña. Reusa LatamMap
 * (SVG d3-geo, importado bajo demanda) como selector de zona; al elegir un país
 * se actualizan las métricas de cobertura de esa operación.
 *
 * El mapa se carga con next/dynamic (ssr:false) dentro de un contenedor con
 * relación de aspecto fija para no provocar CLS y mantener el peso 3D/SVG bajo
 * el fold. NO editamos LatamMap: sólo lo consumimos vía su callback onSelect.
 */

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { DataPanel } from "@/components/dashboard/DataPanel";
import { StatusPill } from "@/components/dashboard/StatusPill";
import { type StatusVariant } from "@/components/dashboard/tokens";
import { COUNTRIES, type CountryFeature } from "@/lib/data/latam-geo";

const LatamMap = dynamic(
  () => import("@/components/scene/LatamMap").then((m) => m.LatamMap),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-jetbrains-mono)",
            fontSize: 10,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--color-mist)",
          }}
        >
          Cargando mapa…
        </span>
      </div>
    ),
  },
);

interface ZonaCobertura {
  cobertura: string;
  contactos: string;
  territorios: string;
  equipos: string;
  estado: StatusVariant;
  estadoLabel: string;
  resumen: string;
}

const COBERTURA: Record<string, ZonaCobertura> = {
  CO: {
    cobertura: "89 %",
    contactos: "1,24 M",
    territorios: "32 / 32 dptos.",
    equipos: "248",
    estado: "active",
    estadoLabel: "OPERATIVA",
    resumen: "Operación plena en los 32 departamentos, con refuerzo activo en zonas de menor contacto.",
  },
  MX: {
    cobertura: "63 %",
    contactos: "2,80 M",
    territorios: "21 / 32 entidades",
    equipos: "410",
    estado: "warning",
    estadoLabel: "EN EXPANSIÓN",
    resumen: "Apertura por entidades en curso; la voz de IA ya opera en las principales zonas metropolitanas.",
  },
  PE: {
    cobertura: "71 %",
    contactos: "0,86 M",
    territorios: "18 / 25 regiones",
    equipos: "172",
    estado: "active",
    estadoLabel: "OPERATIVA",
    resumen: "Cobertura sólida en la costa y la sierra central; abriendo contacto en regiones amazónicas.",
  },
  CL: {
    cobertura: "58 %",
    contactos: "0,52 M",
    territorios: "9 / 16 regiones",
    equipos: "96",
    estado: "warning",
    estadoLabel: "EN EXPANSIÓN",
    resumen: "Calibración de acento y temas por región antes de escalar el contacto al sur del país.",
  },
  AR: {
    cobertura: "44 %",
    contactos: "0,69 M",
    territorios: "10 / 24 provincias",
    equipos: "131",
    estado: "idle",
    estadoLabel: "ABRIENDO",
    resumen: "Fase inicial: conexión de fuentes autorizadas y línea base territorial por provincia.",
  },
  BR: {
    cobertura: "37 %",
    contactos: "3,10 M",
    territorios: "9 / 27 estados",
    equipos: "520",
    estado: "idle",
    estadoLabel: "ABRIENDO",
    resumen: "Arranque en los estados con mayor densidad; acento y escucha en portugués calibrados por región.",
  },
};

const FALLBACK: ZonaCobertura = {
  cobertura: "—",
  contactos: "—",
  territorios: "—",
  equipos: "—",
  estado: "idle",
  estadoLabel: "SIN DATOS",
  resumen: "Selecciona un país en el mapa para ver su cobertura de campaña.",
};

const METRIC_KEYS = [
  { key: "cobertura", label: "COBERTURA" },
  { key: "contactos", label: "CONTACTOS" },
  { key: "territorios", label: "TERRITORIOS" },
  { key: "equipos", label: "EQUIPOS EN CAMPO" },
] as const;

export function InteligenciaTerritorial() {
  const defaultCO = useMemo(() => COUNTRIES.find((c) => c.code === "CO") ?? COUNTRIES[0]!, []);
  const [zona, setZona] = useState<CountryFeature>(defaultCO);
  const data = COBERTURA[zona.code] ?? FALLBACK;

  return (
    <section
      id="inteligencia-territorial"
      style={{
        background: "var(--color-graphite)",
        paddingTop: "var(--spacing-section)",
        paddingBottom: "var(--spacing-section)",
        borderTop: "1px solid var(--panel-border)",
      }}
    >
      <SectionSeam index="05" label="Inteligencia territorial" align="left" inset={7} />

      <Container style={{ marginTop: 56 }}>
        <BlurFade style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: "54ch" }}>
          <Caption tone="auctoritas">§ COBERTURA TERRITORIAL</Caption>
          <Heading level="section" tone="paper" style={{ fontSize: "clamp(32px, 4.6vw, 60px)" }}>
            El territorio, visto desde la sala.
          </Heading>
          <Lede tone="mist" maxCh={58}>
            La campaña se opera en todo el continente, pero se decide zona por zona.
            Elige un país para ver el estado real de su cobertura.
          </Lede>
        </BlurFade>

        <div
          className="vic-terr-grid"
          style={{
            marginTop: 44,
            display: "grid",
            gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
            gap: 28,
            alignItems: "stretch",
          }}
        >
          {/* Mapa */}
          <DataPanel
            title="MAPA DE COBERTURA · AMÉRICA LATINA"
            meta="6 PAÍSES"
            tone="obsidian"
            padding={16}
          >
            <div style={{ width: "100%", aspectRatio: "3 / 2", position: "relative" }}>
              <LatamMap initialCode={zona.code} onSelect={setZona} />
            </div>
          </DataPanel>

          {/* Readout de la zona */}
          <DataPanel title={`ZONA · ${zona.code}`} meta={data.estadoLabel} tone="obsidian" padding={28}>
            <div style={{ display: "flex", flexDirection: "column", gap: 22, height: "100%" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
                <Heading level="sub" tone="paper" style={{ fontSize: "clamp(24px, 3vw, 34px)" }}>
                  {zona.name}
                </Heading>
                <StatusPill variant={data.estado} label={data.estadoLabel} size="xs" />
              </div>

              <Caption tone="default" size="xs" style={{ lineHeight: 1.5 }}>
                {zona.capital.toUpperCase()} · {zona.scale.toUpperCase()}
              </Caption>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 0,
                  borderTop: "1px solid var(--hairline)",
                  borderLeft: "1px solid var(--hairline)",
                }}
              >
                {METRIC_KEYS.map((m) => (
                  <div
                    key={m.key}
                    style={{
                      padding: "18px 18px",
                      borderRight: "1px solid var(--hairline)",
                      borderBottom: "1px solid var(--hairline)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <Caption tone="default" size="xs">
                      {m.label}
                    </Caption>
                    <span
                      style={{
                        fontFamily: "var(--font-instrument-sans)",
                        fontSize: "clamp(18px, 1.8vw, 24px)",
                        fontWeight: 500,
                        color: "var(--color-paper)",
                        letterSpacing: "-0.02em",
                        lineHeight: 1.15,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {data[m.key]}
                    </span>
                  </div>
                ))}
              </div>

              <Body size="sm" tone="mist" maxCh={44} style={{ marginTop: "auto" }}>
                {data.resumen}
              </Body>
            </div>
          </DataPanel>
        </div>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .vic-terr-grid { grid-template-columns: 1fr !important; }
          }
          `,
        }}
      />
    </section>
  );
}
