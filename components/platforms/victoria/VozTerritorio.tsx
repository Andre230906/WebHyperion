"use client";

/**
 * VozTerritorio — voz IA y territorio. Muestra el contacto y la cobertura por
 * región (llamadas de voz IA y mensajería), con el estado de escucha de cada
 * zona vía StatusPill.
 *
 * La sección vive en banda clara; la tabla de datos se monta dentro de un
 * DataPanel oscuro para preservar contraste AA (las celdas del kit usan tinta
 * clara). Alrededor, copy institucional sobre cómo opera la voz: con acento
 * regional, con escucha real y siempre con consentimiento.
 */

import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { Hairline } from "@/components/editorial/Hairline";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { DataPanel } from "@/components/dashboard/DataPanel";
import { StreamTable, type StreamColumn, type StreamRow } from "@/components/dashboard/StreamTable";
import { StatusPill } from "@/components/dashboard/StatusPill";

const COLUMNS: StreamColumn[] = [
  { key: "region", header: "Región", width: "1.3fr" },
  { key: "llamadas", header: "Voz IA · contactos", width: "1fr", align: "right" },
  { key: "mensajes", header: "Mensajería", width: "1fr", align: "right" },
  { key: "cobertura", header: "Cobertura", width: "84px", align: "right" },
  { key: "estado", header: "Escucha", width: "116px", align: "right" },
];

const ROWS: StreamRow[] = [
  {
    id: "and",
    cells: {
      region: "Andina",
      llamadas: "11.240",
      mensajes: "14.880",
      cobertura: "89 %",
      estado: <StatusPill variant="active" label="ACTIVA" size="xs" />,
    },
  },
  {
    id: "car",
    cells: {
      region: "Caribe",
      llamadas: "8.620",
      mensajes: "10.410",
      cobertura: "76 %",
      estado: <StatusPill variant="active" label="ACTIVA" size="xs" />,
    },
  },
  {
    id: "pac",
    cells: {
      region: "Pacífico",
      llamadas: "5.980",
      mensajes: "7.220",
      cobertura: "61 %",
      estado: <StatusPill variant="warning" label="EN ALZA" size="xs" />,
    },
  },
  {
    id: "cap",
    cells: {
      region: "Capital",
      llamadas: "9.450",
      mensajes: "12.690",
      cobertura: "92 %",
      estado: <StatusPill variant="active" label="ACTIVA" size="xs" />,
    },
  },
  {
    id: "ori",
    cells: {
      region: "Oriental",
      llamadas: "4.110",
      mensajes: "5.340",
      cobertura: "54 %",
      estado: <StatusPill variant="warning" label="EN ALZA" size="xs" />,
    },
  },
  {
    id: "sur",
    cells: {
      region: "Sur",
      llamadas: "3.290",
      mensajes: "4.020",
      cobertura: "48 %",
      estado: <StatusPill variant="idle" label="ABRIENDO" size="xs" />,
    },
  },
];

const PRINCIPIOS = [
  {
    titulo: "Acento de la región",
    cuerpo:
      "Cada agente de voz habla como se habla en su zona. No es una grabación genérica: conversa, entiende y responde en el idioma y el tono de quien contesta.",
  },
  {
    titulo: "Escucha que se usa",
    cuerpo:
      "Cada conversación deja un registro ordenado de temas y necesidades por región. La estrategia se ajusta a lo que la gente plantea, no al revés.",
  },
  {
    titulo: "Siempre con permiso",
    cuerpo:
      "El contacto opera sobre bases con consentimiento y respeta horarios y preferencias. Quien pide no ser contactado, sale de inmediato y queda registrado.",
  },
];

export function VozTerritorio() {
  return (
    <section
      id="voz-territorio"
      className="section-light"
      style={{
        paddingTop: "var(--spacing-section)",
        paddingBottom: "var(--spacing-section)",
      }}
    >
      <SectionSeam index="03" label="Voz y territorio" align="left" inset={7} />

      <Container style={{ marginTop: 56 }}>
        <BlurFade
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 5fr) minmax(0, 6fr)",
            gap: "clamp(28px, 4vw, 72px)",
            alignItems: "end",
          }}
          className="vic-voz-head"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <Caption tone="auctoritas">§ VOZ IA · COBERTURA</Caption>
            <Heading level="section" tone="obsidian" style={{ fontSize: "clamp(32px, 4.6vw, 60px)" }}>
              Hablar con un país, región por región.
            </Heading>
          </div>
          <Lede tone="obsidian" maxCh={52} style={{ paddingBottom: 6 }}>
            La voz de IA llama a millones de personas y, a la vez, escucha caso
            por caso. El territorio deja de ser un mapa abstracto: es contacto
            real, medible y con registro por zona.
          </Lede>
        </BlurFade>

        {/* Tabla por región — panel oscuro sobre banda clara */}
        <DataPanel
          title="CONTACTO Y COBERTURA POR REGIÓN"
          meta="ÚLTIMAS 24H"
          tone="obsidian"
          padding={24}
          // Panel oscuro en banda clara: devolvemos el mist de fondo oscuro
          // (#82858a, AA) para los encabezados de la tabla y el estado idle.
          style={{ marginTop: 44, "--color-mist": "#82858a" } as CSSProperties}
        >
          <StreamTable columns={COLUMNS} rows={ROWS} loop loopInterval={2600} />
        </DataPanel>

        <Hairline tone="default" opacity={0.5} spacing="56px" />

        {/* Principios de operación de la voz */}
        <div
          className="vic-voz-principios"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 0,
            borderTop: "1px solid var(--hairline-strong)",
          }}
        >
          {PRINCIPIOS.map((p, i) => (
            <BlurFade
              key={p.titulo}
              delay={i * 0.08}
              subtle
              style={{
                padding: "32px 28px 32px 0",
                paddingLeft: i === 0 ? 0 : 28,
                borderRight: i < PRINCIPIOS.length - 1 ? "1px solid var(--hairline)" : "none",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <Caption tone="default" size="xs">
                {`0${i + 1}`}
              </Caption>
              <Heading level="sub" tone="obsidian" style={{ fontSize: "clamp(20px, 2.2vw, 26px)" }}>
                {p.titulo}
              </Heading>
              <Body size="base" tone="mist" maxCh={40}>
                {p.cuerpo}
              </Body>
            </BlurFade>
          ))}
        </div>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 860px) {
            .vic-voz-head { grid-template-columns: 1fr !important; align-items: start !important; }
            .vic-voz-principios { grid-template-columns: 1fr !important; }
            .vic-voz-principios > * {
              border-right: none !important;
              border-bottom: 1px solid var(--hairline);
              padding-left: 0 !important;
              padding-right: 0 !important;
            }
          }
          `,
        }}
      />
    </section>
  );
}
