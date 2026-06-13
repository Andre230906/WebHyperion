"use client";

/**
 * CoberturaNacional — sección 04 de ATLAS (bespoke, fondo claro).
 *
 * Desglose país por país de la red operacional, sobre los datos reales de
 * `latam-geo`: nombre, capital, escala administrativa, estado de despliegue y
 * una barra de cobertura que se llena al entrar a viewport. Arriba, un panel
 * oscuro con el StatBar de totales nacionales (los números claros del StatBar
 * necesitan fondo oscuro para contraste, de ahí el DataPanel).
 *
 * Sección clara (.section-light): tinta sobre hueso. Mobile-first: la lista
 * colapsa a una columna y las barras siguen siendo legibles.
 */

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionBand } from "@/components/editorial/SectionBand";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { DataPanel, StatBar, type Stat } from "@/components/dashboard";
import { COUNTRIES, type CountryFeature } from "@/lib/data/latam-geo";
import { easings, dur } from "@/lib/motion";

// Totales nacionales agregados (van en panel oscuro por contraste del StatBar).
const NATIONAL_STATS: Stat[] = [
  { value: 6, label: "Países en red" },
  { value: 135, label: "Regiones y provincias", delta: 8 },
  { value: 11280, label: "Municipios cubiertos", delta: 12, deltaSuffix: "%" },
  { value: 94.2, label: "Cobertura media", suffix: "%", format: { maximumFractionDigits: 1 }, delta: 3 },
];

// Cobertura por país (coherente con el estado de despliegue de latam-geo).
const COVERAGE: Record<string, number> = {
  CO: 96,
  AR: 88,
  MX: 74,
  PE: 68,
  CL: 32,
  BR: 21,
};

// Estado institucional → etiqueta ES + color del punto/barra (AA sobre claro).
const STATUS_META: Record<CountryFeature["status"], { label: string; color: string }> = {
  ACTIVE: { label: "ACTIVO", color: "var(--data-green)" },
  DEPLOYED: { label: "DESPLEGADO", color: "var(--color-north)" },
  MONITORING: { label: "MONITOREO", color: "var(--data-amber)" },
};

function CoverageRow({ country }: { country: CountryFeature }) {
  const reduce = useReducedMotion();
  const pct = COVERAGE[country.code] ?? 0;
  const meta = STATUS_META[country.status];

  return (
    <div
      className="atlas-cob-row"
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 3fr) minmax(0, 5fr) 64px",
        alignItems: "center",
        gap: 24,
        padding: "22px 0",
        borderTop: "1px solid var(--hairline)",
      }}
    >
      {/* País + escala */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            aria-hidden="true"
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: meta.color,
              flexShrink: 0,
            }}
          />
          <Heading level="sub" tone="obsidian" style={{ fontSize: "clamp(20px, 2.2vw, 28px)" }}>
            {country.name}
          </Heading>
        </div>
        <Caption tone="default" size="xs" uppercase={false}>
          {country.capital} · {country.scale}
        </Caption>
      </div>

      {/* Barra de cobertura + estado */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <Caption tone="default" size="xs">
            {meta.label}
          </Caption>
          <Caption tone="default" size="xs" uppercase={false}>
            {country.deployment}
          </Caption>
        </div>
        <div
          role="img"
          aria-label={`Cobertura de ${country.name}: ${pct} por ciento`}
          style={{
            position: "relative",
            height: 6,
            width: "100%",
            background: "var(--hairline-strong)",
            borderRadius: "var(--r-pill)",
            overflow: "hidden",
          }}
        >
          <motion.span
            aria-hidden="true"
            initial={reduce ? false : { width: 0 }}
            whileInView={reduce ? undefined : { width: `${pct}%` }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: dur.ceremonial, ease: easings.silk }}
            style={{
              position: "absolute",
              insetBlock: 0,
              left: 0,
              width: reduce ? `${pct}%` : undefined,
              background: meta.color,
              borderRadius: "var(--r-pill)",
              display: "block",
            }}
          />
        </div>
      </div>

      {/* Porcentaje */}
      <span
        style={{
          fontFamily: "var(--font-instrument-sans)",
          fontSize: "clamp(22px, 2.4vw, 30px)",
          fontWeight: 500,
          letterSpacing: "-0.03em",
          color: "var(--color-ink)",
          textAlign: "right",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {pct}
        <span style={{ fontSize: "0.55em", color: "var(--color-mist)" }}>%</span>
      </span>
    </div>
  );
}

export function CoberturaNacional() {
  // Orden descendente por cobertura para una lectura limpia.
  const ordered = [...COUNTRIES].sort(
    (a, b) => (COVERAGE[b.code] ?? 0) - (COVERAGE[a.code] ?? 0),
  );

  return (
    <SectionBand
      id="cobertura-nacional"
      mode="light"
      seamTop={{ index: "04", label: "Cobertura nacional", align: "right", inset: 9 }}
    >
      {/* Encabezado */}
      <div style={{ maxWidth: "64ch", display: "flex", flexDirection: "column", gap: 20 }}>
        <Caption tone="auctoritas">§ 04 · DÓNDE ESTÁ FUNCIONANDO</Caption>
        <Heading level="section" tone="obsidian">
          Una sola red, seis administraciones.
        </Heading>
        <Lede tone="obsidian" maxCh={48}>
          El mismo sistema, ajustado a la división política de cada país.
        </Lede>
        <Body size="lg" tone="obsidian" maxCh={64}>
          Atlas no se programa de cero para cada Estado: se ajusta. La cobertura
          avanza por niveles —país, región, municipio— y se mide contra el padrón
          real de cada territorio, no contra un cálculo aproximado.
        </Body>
      </div>

      {/* Totales nacionales en panel oscuro (contraste del StatBar) */}
      <DataPanel
        title="TOTALES DE LA RED"
        meta="LATAM"
        tone="obsidian"
        padding="28px 8px"
        // Panel oscuro en sección clara: restauramos el mist de fondo oscuro
        // (#82858a, AA) que .section-light había oscurecido a #5f6266.
        style={{ marginTop: 40, "--color-mist": "#82858a" } as CSSProperties}
      >
        <StatBar stats={NATIONAL_STATS} className="atlas-cob-stats" />
      </DataPanel>

      {/* Desglose por país */}
      <div
        style={{
          marginTop: 36,
          borderBottom: "1px solid var(--hairline)",
        }}
      >
        {ordered.map((c) => (
          <CoverageRow key={c.code} country={c} />
        ))}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 760px) {
            .atlas-cob-row {
              grid-template-columns: 1fr auto !important;
              grid-template-areas: "name pct" "bar bar" !important;
              row-gap: 12px !important;
            }
            .atlas-cob-row > :nth-child(1) { grid-area: name; }
            .atlas-cob-row > :nth-child(2) { grid-area: bar; }
            .atlas-cob-row > :nth-child(3) { grid-area: pct; }
            .atlas-cob-stats {
              grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
              row-gap: 24px;
            }
          }
          `,
        }}
      />
    </SectionBand>
  );
}
