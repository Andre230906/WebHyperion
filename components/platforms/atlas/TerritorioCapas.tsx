"use client";

/**
 * TerritorioCapas — sección 01 de ATLAS (bespoke).
 *
 * El territorio "capa por capa": un lienzo SVG con la silueta de los seis
 * países donde ATLAS opera (proyección equirectangular ligera sobre los
 * polígonos de `latam-geo`) y CUATRO capas de datos —Catastro, Electoral,
 * Infraestructura y Salud— que el usuario enciende y apaga con botones.
 *
 * Cada capa es una nube de nodos deterministas recortada a la tierra firme;
 * al activarla, sus puntos aparecen sobre el mapa en su color. La leyenda
 * lateral usa StatusPill (ACTIVO / EN ESPERA) y muestra la métrica de cada
 * capa. Interacción real, sin dependencias 3D: SVG liviano, sin CLS.
 *
 * Mobile-first: el mapa pasa arriba y la consola de capas debajo en una sola
 * columna. Respeta prefers-reduced-motion (sin fundidos de capa).
 */

import { useMemo, useState, type CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { Hairline } from "@/components/editorial/Hairline";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { StatusPill } from "@/components/dashboard";
import { COUNTRIES, LATAM_BOUNDS } from "@/lib/data/latam-geo";

// ---- Proyección equirectangular ligera (lon/lat → x/y del viewBox) ----------
const VB_W = 440;
const VB_H = 466;

function project(lon: number, lat: number): [number, number] {
  const { minLon, maxLon, minLat, maxLat } = LATAM_BOUNDS;
  const x = ((lon - minLon) / (maxLon - minLon)) * VB_W;
  const y = (1 - (lat - minLat) / (maxLat - minLat)) * VB_H;
  return [x, y];
}

/** Polígono geográfico → path SVG cerrado en coordenadas de viewBox. */
function polygonToPath(poly: ReadonlyArray<readonly [number, number]>): string {
  return (
    poly
      .map(([lon, lat], i) => {
        const [x, y] = project(lon, lat);
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ") + " Z"
  );
}

/** LCG determinista: misma nube de puntos en servidor y cliente (sin parpadeo). */
function makeRng(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

interface LayerDef {
  id: string;
  name: string;
  color: string;
  metric: string;
  /** Cantidad de nodos a sembrar. */
  count: number;
  /** Semilla del RNG para que la nube sea estable y distinta por capa. */
  seed: number;
}

// Las cuatro capas de gobierno. Colores de la paleta data-viz del sistema.
const LAYERS: LayerDef[] = [
  { id: "catastro", name: "Catastro", color: "var(--data-cyan)", metric: "12.4 M predios", count: 84, seed: 7 },
  { id: "electoral", name: "Electoral", color: "var(--data-amber)", metric: "122 K mesas", count: 96, seed: 23 },
  { id: "infraestructura", name: "Infraestructura", color: "var(--data-violet)", metric: "8.6 K puntos", count: 58, seed: 51 },
  { id: "salud", name: "Salud", color: "var(--data-green)", metric: "3.1 K centros", count: 44, seed: 89 },
];

interface Node {
  x: number;
  y: number;
}

/** Siembra `count` puntos en el viewBox; el clip a tierra firme lo hace el SVG. */
function seedNodes(layer: LayerDef): Node[] {
  const rng = makeRng(layer.seed);
  const nodes: Node[] = [];
  for (let i = 0; i < layer.count; i++) {
    nodes.push({ x: rng() * VB_W, y: rng() * VB_H });
  }
  return nodes;
}

export function TerritorioCapas() {
  // Estado inicial: catastro y electoral encendidas; las otras dos en espera.
  const [active, setActive] = useState<Record<string, boolean>>({
    catastro: true,
    electoral: true,
    infraestructura: false,
    salud: false,
  });

  const countryPaths = useMemo(
    () => COUNTRIES.map((c) => ({ code: c.code, d: polygonToPath(c.polygon) })),
    [],
  );
  const layerNodes = useMemo(
    () => LAYERS.map((l) => ({ id: l.id, nodes: seedNodes(l) })),
    [],
  );
  const capitals = useMemo(
    () =>
      COUNTRIES.map((c) => {
        const [x, y] = project(c.polygon[0]?.[0] ?? 0, c.polygon[0]?.[1] ?? 0);
        return { code: c.code, x, y };
      }),
    [],
  );

  const activeCount = Object.values(active).filter(Boolean).length;

  function toggle(id: string) {
    setActive((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section
      id="territorio-capas"
      style={{ background: "var(--color-obsidian)", paddingBottom: "var(--pad-asym-2)" }}
    >
      <div style={{ paddingTop: "var(--pad-asym-1)", paddingBottom: "var(--pad-asym-1)" }}>
        <SectionSeam index="01" label="Territorio por capas" align="left" inset={8} />
      </div>

      <Container>
        {/* Encabezado editorial */}
        <BlurFade subtle style={{ maxWidth: "62ch", display: "flex", flexDirection: "column", gap: 20 }}>
          <Caption tone="auctoritas">§ 01 · UN SOLO MAPA</Caption>
          <Heading level="section" tone="paper">
            El territorio, capa por capa.
          </Heading>
          <Lede tone="paper" maxCh={46}>
            Un solo mapa para todo lo que el Estado maneja en el territorio.
          </Lede>
          <Body size="lg" tone="mist" maxCh={62}>
            El catastro (el registro de los terrenos), el padrón electoral, la
            infraestructura clave y la red de salud viven sobre el mismo mapa. No
            son cuatro sistemas que se revisan por separado: son capas de una
            misma realidad que se encienden o apagan según lo que necesite saber.
          </Body>
          <Body size="base" tone="mist" maxCh={62}>
            Cada punto es algo real, fijo en su lugar exacto. Encienda las capas
            que necesite y el mapa se reordena al instante; ninguna consulta sale
            de los servidores del país donde corre Atlas.
          </Body>
        </BlurFade>

        {/* Lienzo + consola de capas */}
        <div
          className="atlas-capas-grid"
          style={{
            marginTop: 48,
            display: "grid",
            gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
            gap: 0,
            border: "1px solid var(--panel-border)",
            borderRadius: "var(--r-panel)",
            overflow: "hidden",
          }}
        >
          {/* MAPA SVG */}
          <BlurFade
            delay={0.1}
            className="atlas-capas-canvas"
            style={{
              position: "relative",
              minHeight: 420,
              background:
                "radial-gradient(ellipse at 50% 35%, rgba(95,176,196,0.05) 0%, var(--color-obsidian) 72%)",
              padding: "28px 24px",
            }}
          >
            <svg
              viewBox={`0 0 ${VB_W} ${VB_H}`}
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={`Mapa de América Latina con ${activeCount} de ${LAYERS.length} capas de datos activas`}
              style={{ display: "block", overflow: "visible" }}
            >
              <defs>
                {/* Recorte: cada capa de nodos sólo se ve sobre tierra firme. */}
                <clipPath id="atlas-land-clip">
                  {countryPaths.map((c) => (
                    <path key={c.code} d={c.d} />
                  ))}
                </clipPath>
              </defs>

              {/* Siluetas base de los países */}
              {countryPaths.map((c) => (
                <path
                  key={c.code}
                  d={c.d}
                  fill="rgba(232, 229, 222, 0.04)"
                  stroke="var(--color-mist)"
                  strokeOpacity={0.32}
                  strokeWidth={0.8}
                  strokeLinejoin="round"
                />
              ))}

              {/* Capas de nodos (recortadas a tierra) */}
              <g clipPath="url(#atlas-land-clip)">
                {LAYERS.map((layer) => {
                  const set = layerNodes.find((l) => l.id === layer.id);
                  const on = active[layer.id];
                  return (
                    <g
                      key={layer.id}
                      className="atlas-layer"
                      style={{ opacity: on ? 1 : 0 }}
                      aria-hidden="true"
                    >
                      {set?.nodes.map((n, i) => (
                        <circle
                          key={i}
                          cx={n.x}
                          cy={n.y}
                          r={1.7}
                          fill={layer.color}
                          fillOpacity={0.85}
                        />
                      ))}
                    </g>
                  );
                })}
              </g>

              {/* Capitales: anclas dorados siempre visibles */}
              {capitals.map((c) => (
                <g key={c.code}>
                  <circle cx={c.x} cy={c.y} r={3.4} fill="var(--color-auctoritas)" />
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={6}
                    fill="none"
                    stroke="var(--color-auctoritas)"
                    strokeOpacity={0.4}
                    strokeWidth={0.8}
                  />
                </g>
              ))}
            </svg>

            <Caption
              tone="default"
              size="xs"
              style={{ position: "absolute", left: 24, bottom: 18, opacity: 0.8 }}
            >
              {activeCount} / {LAYERS.length} CAPAS · 6 PAÍSES
            </Caption>
          </BlurFade>

          {/* CONSOLA DE CAPAS */}
          <BlurFade
            delay={0.2}
            className="atlas-capas-console"
            style={{
              // Sobre graphite (más claro que obsidian) el mist por defecto
              // (#82858a) queda en ~4.4; lo subimos para pasar AA en las
              // métricas y en el estado "EN ESPERA" (idle usa mist).
              "--color-mist": "#969a9f",
              borderLeft: "1px solid var(--panel-border)",
              background: "var(--color-graphite)",
              padding: "28px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 18,
            } as CSSProperties}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <Caption tone="paper">CAPAS DEL MAPA</Caption>
              <Caption tone="default" size="xs">
                ACTIVAR
              </Caption>
            </div>
            <Hairline tone="default" opacity={0.16} />

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {LAYERS.map((layer) => {
                const on = active[layer.id] ?? false;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => toggle(layer.id)}
                    aria-pressed={on}
                    className="atlas-capa-btn"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "auto 1fr auto",
                      alignItems: "center",
                      gap: 14,
                      width: "100%",
                      textAlign: "left",
                      padding: "14px 16px",
                      cursor: "pointer",
                      borderRadius: "var(--r-panel)",
                      border: `1px solid ${on ? "color-mix(in srgb, var(--color-paper) 24%, transparent)" : "var(--hairline)"}`,
                      background: on
                        ? "color-mix(in srgb, var(--color-paper) 5%, transparent)"
                        : "transparent",
                      transition: "border-color 240ms var(--ease-cine), background 240ms var(--ease-cine)",
                    }}
                  >
                    {/* Swatch de color de la capa */}
                    <span
                      aria-hidden="true"
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: 3,
                        background: layer.color,
                        opacity: on ? 1 : 0.35,
                        boxShadow: on
                          ? `0 0 10px color-mix(in srgb, ${layer.color} 60%, transparent)`
                          : "none",
                        transition: "opacity 240ms var(--ease-cine)",
                      }}
                    />
                    <span style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
                      <span
                        style={{
                          fontFamily: "var(--font-instrument-sans)",
                          fontSize: 15,
                          fontWeight: 500,
                          letterSpacing: "-0.01em",
                          color: "var(--color-paper)",
                          lineHeight: 1.1,
                        }}
                      >
                        {layer.name}
                      </span>
                      <Caption tone="default" size="xs" uppercase={false}>
                        {layer.metric}
                      </Caption>
                    </span>
                    <StatusPill
                      variant={on ? "active" : "idle"}
                      label={on ? "ACTIVO" : "EN ESPERA"}
                      size="xs"
                    />
                  </button>
                );
              })}
            </div>

            <Body size="sm" tone="mist" maxCh={40} style={{ marginTop: 4 }}>
              Las capas se cruzan: un mismo terreno puede ser a la vez una mesa
              de votación y un punto de salud. Atlas guarda esas conexiones, no
              copias sueltas.
            </Body>
          </BlurFade>
        </div>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          .atlas-layer { transition: opacity 420ms var(--ease-cine); }
          @media (prefers-reduced-motion: reduce) {
            .atlas-layer { transition: none; }
            .atlas-capa-btn { transition: none; }
          }
          @media (max-width: 900px) {
            .atlas-capas-grid { grid-template-columns: 1fr !important; }
            .atlas-capas-console {
              border-left: none !important;
              border-top: 1px solid var(--panel-border) !important;
            }
            .atlas-capas-canvas { min-height: 340px !important; }
          }
          `,
        }}
      />
    </section>
  );
}
