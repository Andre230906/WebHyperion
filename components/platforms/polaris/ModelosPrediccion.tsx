"use client";

/**
 * ModelosPrediccion — sección 5 bespoke de Polaris.
 *
 * Sobre datos unificados, predecir deja de ser adivinar. La sección muestra una
 * proyección con bandas de confianza: el pasado es una sola línea (ya ocurrió);
 * el futuro se abre en un abanico de escenarios. Un control permite cambiar el
 * supuesto central (conservador / base / optimista) y ver cómo se mueve la
 * banda. El AreaChart del kit dibuja las series al entrar al viewport.
 *
 * Sección clara: el chart vive sobre superficie clara (texto oscuro legible) y
 * sus ejes/leyenda heredan los tokens de .section-light.
 */

import { useMemo, useState } from "react";
import { Caption } from "@/components/editorial/Caption";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { SectionBand } from "@/components/editorial/SectionBand";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { AreaChart, type ChartSeries } from "@/components/dashboard";

type Scenario = "conservador" | "base" | "optimista";

const LABELS = [
  "T-5", "T-4", "T-3", "T-2", "T-1", "HOY",
  "T+1", "T+2", "T+3", "T+4", "T+5", "T+6",
];

/** Histórico compartido (ya ocurrió: sin incertidumbre). */
const HISTORICO = [100, 104, 103, 108, 112, 115];

/** Trayectoria proyectada por escenario (6 períodos hacia el futuro). */
const PROYECCION: Record<Scenario, number[]> = {
  conservador: [116, 117, 119, 120, 122, 124],
  base: [118, 121, 124, 127, 131, 135],
  optimista: [120, 125, 131, 138, 146, 154],
};

const SCENARIO_META: Record<Scenario, { label: string; note: string }> = {
  conservador: {
    label: "Conservador",
    note: "Supone que las ventas se frenan y los costos suben. El rango se mantiene plano.",
  },
  base: {
    label: "Base",
    note: "Sigue la tendencia actual. Es el escenario más probable.",
  },
  optimista: {
    label: "Optimista",
    note: "Supone que el crecimiento se acelera. El tope del rango se dispara.",
  },
};

/** Construye las tres series (inferior, central, superior) con forma de abanico. */
function buildSeries(scenario: Scenario): ChartSeries[] {
  const proj = PROYECCION[scenario];
  const central = [...HISTORICO, ...proj];
  // Las bandas sólo se abren en el futuro; el pasado es una sola línea.
  const upper = central.map((v, i) =>
    i < HISTORICO.length ? v : Math.round(v * 1.07),
  );
  const lower = central.map((v, i) =>
    i < HISTORICO.length ? v : Math.round(v * 0.93),
  );
  return [
    { name: "Tope del rango", data: upper, color: "var(--data-cyan)" },
    { name: "Proyección", data: central, color: "var(--color-volt)" },
    { name: "Piso del rango", data: lower, color: "var(--data-violet)" },
  ];
}

export function ModelosPrediccion() {
  const [scenario, setScenario] = useState<Scenario>("base");
  const series = useMemo(() => buildSeries(scenario), [scenario]);
  const proj = PROYECCION[scenario];
  const start = HISTORICO[HISTORICO.length - 1]!;
  const end = proj[proj.length - 1]!;
  const growth = Math.round(((end - start) / start) * 100);

  return (
    <SectionBand
      id="modelos-prediccion"
      mode="light"
      seamTop={{ index: "05", label: "Modelos y predicción", align: "left" }}
    >
      <div
        className="pol-pred-head"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 6fr) minmax(0, 6fr)",
          gap: "5vw",
          alignItems: "end",
          marginBottom: 48,
        }}
      >
        <BlurFade>
          <Caption tone="auctoritas">§ DEL DATO AL PRONÓSTICO</Caption>
          <Heading
            level="section"
            tone="obsidian"
            style={{ maxWidth: "15ch", marginTop: 20 }}
          >
            El pasado es una línea. El futuro, un abanico.
          </Heading>
        </BlurFade>
        <BlurFade delay={0.1}>
          <Lede tone="obsidian" maxCh={48}>
            Polaris no entrega un número mágico. Entrega un rango honesto: lo más
            probable, y cuánto puede subir o bajar. Decidir sabiendo el margen es
            mejor que decidir a ciegas.
          </Lede>
        </BlurFade>
      </div>

      {/* Control de escenario */}
      <BlurFade delay={0.05}>
        <div
          role="tablist"
          aria-label="Escenario de proyección"
          style={{
            display: "inline-flex",
            flexWrap: "wrap",
            gap: 4,
            padding: 4,
            border: "1px solid var(--panel-border)",
            borderRadius: 2,
            marginBottom: 28,
          }}
        >
          {(["conservador", "base", "optimista"] as Scenario[]).map((s) => {
            const isActive = scenario === s;
            return (
              <button
                key={s}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setScenario(s)}
                style={{
                  fontFamily: "var(--font-jetbrains-mono)",
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  padding: "10px 18px",
                  cursor: "pointer",
                  border: "none",
                  borderRadius: 1,
                  background: isActive ? "var(--color-ink)" : "transparent",
                  color: isActive ? "var(--color-bone)" : "var(--color-ink)",
                  transition: "background 320ms var(--ease-cine), color 320ms var(--ease-cine)",
                }}
              >
                {SCENARIO_META[s].label}
              </button>
            );
          })}
        </div>
      </BlurFade>

      <div
        className="pol-pred-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 8fr) minmax(0, 4fr)",
          gap: "3vw",
          alignItems: "stretch",
        }}
      >
        {/* Chart de proyección con bandas */}
        <BlurFade delay={0.12} style={{ display: "flex", minWidth: 0 }}>
          <div
            style={{
              width: "100%",
              minWidth: 0,
              border: "1px solid var(--panel-border)",
              background: "color-mix(in srgb, var(--color-ink) 4%, var(--color-bone))",
              padding: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 16,
                flexWrap: "wrap",
                gap: 10,
              }}
            >
              <Caption tone="default" size="xs">
                PROYECCIÓN · BASE 100 · MARGEN ±7%
              </Caption>
              <Caption tone="default" size="xs">
                HISTÓRICO T-5…HOY · PROYECTADO T+1…T+6
              </Caption>
            </div>
            <AreaChart
              series={series}
              labels={LABELS}
              height={280}
              maxXTicks={12}
              ariaLabel={`Proyección con bandas de confianza, escenario ${SCENARIO_META[scenario].label}`}
            />
          </div>
        </BlurFade>

        {/* Lectura del escenario */}
        <BlurFade delay={0.2} style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              justifyContent: "center",
              borderLeft: "1px solid var(--panel-border)",
              paddingLeft: "2vw",
            }}
          >
            <Caption tone="auctoritas">
              ESCENARIO · {SCENARIO_META[scenario].label.toUpperCase()}
            </Caption>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span
                style={{
                  fontFamily: "var(--font-instrument-sans)",
                  fontSize: "clamp(40px, 6vw, 64px)",
                  fontWeight: 500,
                  letterSpacing: "-0.04em",
                  lineHeight: 0.9,
                  color: "var(--color-volt)",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {growth > 0 ? "+" : ""}
                {growth}%
              </span>
              <Caption tone="default" size="xs">
                A 6 PERÍODOS
              </Caption>
            </div>
            <Body size="base" tone="obsidian" maxCh={40}>
              {SCENARIO_META[scenario].note}
            </Body>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
              {[
                { k: "Tope del rango", v: `${Math.round(end * 1.07)}`, c: "var(--data-cyan)" },
                { k: "Valor central", v: `${end}`, c: "var(--color-volt)" },
                { k: "Piso del rango", v: `${Math.round(end * 0.93)}`, c: "var(--data-violet)" },
              ].map((row) => (
                <div
                  key={row.k}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                    paddingBlock: 8,
                    borderTop: "1px solid var(--hairline)",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
                    <span
                      aria-hidden="true"
                      style={{ width: 10, height: 2, borderRadius: 1, background: row.c }}
                    />
                    <Caption tone="default" size="xs">
                      {row.k}
                    </Caption>
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains-mono)",
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--color-ink)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {row.v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </BlurFade>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .pol-pred-head { grid-template-columns: minmax(0, 1fr) !important; gap: 24px !important; }
            .pol-pred-grid { grid-template-columns: minmax(0, 1fr) !important; gap: 28px !important; }
            .pol-pred-grid > div:last-child > div { border-left: none !important; padding-left: 0 !important; }
          }
          `,
        }}
      />
    </SectionBand>
  );
}
