"use client";

/**
 * LatamMap — mapa institucional interactivo de los 6 países operacionales.
 *
 * - Proyección d3-geo Mercator centrada en el bbox LatAm.
 * - Cada país es un SVG path animado con line-drawing al cargar
 *   (stroke-dasharray + stroke-dashoffset, stagger 200ms entre países,
 *   curva ease-out cubic).
 * - Hover sobre país: fill auctoritas semi-translucente + stroke paper
 *   + callback al padre con el country code seleccionado.
 * - Default seleccionado: Colombia (CO).
 *
 * No es un mapa GPS — es un mapa institucional estilizado, con la silueta
 * suficiente para reconocer cada país.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { geoMercator, geoPath } from "d3-geo";
import {
  COUNTRIES,
  type CountryFeature,
  DEFAULT_COUNTRY_CODE,
} from "@/lib/data/latam-geo";
import { easeCine } from "@/lib/motion";

interface LatamMapProps {
  /** Callback cuando cambia el país seleccionado. */
  onSelect?: (country: CountryFeature) => void;
  /** Default seleccionado. */
  initialCode?: string;
  /** ViewBox del SVG. Default 1200×800. */
  width?: number;
  height?: number;
}

export function LatamMap({
  onSelect,
  initialCode = DEFAULT_COUNTRY_CODE,
  width = 1200,
  height = 800,
}: LatamMapProps) {
  const [selected, setSelected] = useState<string>(initialCode);
  const [drawProgress, setDrawProgress] = useState(0);
  const startRef = useRef<number>(0);

  // Calcular paths con d3-geo
  const paths = useMemo(() => {
    // Proyección Mercator ajustada al bounding box LatAm
    const projection = geoMercator()
      .center([-72, -10])
      .scale(440)
      .translate([width / 2, height / 2]);
    const pathGen = geoPath(projection);
    return COUNTRIES.map((c) => {
      const geo = {
        type: "Feature" as const,
        properties: { code: c.code },
        geometry: {
          type: "Polygon" as const,
          coordinates: [c.polygon],
        },
      };
      const d = pathGen(geo) ?? "";
      return { country: c, d };
    });
  }, [width, height]);

  // Animación de line-drawing al cargar
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      setDrawProgress(1);
      return;
    }

    startRef.current = performance.now();
    let rafId = 0;
    const totalDuration = 2200; // 1.6s drawing + 0.6s extra para el stagger

    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const t = Math.min(1, elapsed / totalDuration);
      setDrawProgress(t);
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleSelect = (country: CountryFeature) => {
    setSelected(country.code);
    onSelect?.(country);
  };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid meet"
      style={{
        width: "100%",
        height: "100%",
        display: "block",
      }}
      role="img"
      aria-label="Mapa institucional de despliegues en América Latina"
    >
      <defs>
        {/* Gradiente para fill activo */}
        <radialGradient id="latam-active-fill" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#B8924A" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#B8924A" stopOpacity="0.02" />
        </radialGradient>

        {/* Filtro glow muy sutil para país activo */}
        <filter id="latam-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Grid técnico sutil de fondo */}
      <g opacity="0.06">
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`v${i}`}
            x1={(width / 12) * i}
            y1={0}
            x2={(width / 12) * i}
            y2={height}
            stroke="#E8E5DE"
            strokeWidth="0.5"
          />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`h${i}`}
            x1={0}
            y1={(height / 8) * i}
            x2={width}
            y2={(height / 8) * i}
            stroke="#E8E5DE"
            strokeWidth="0.5"
          />
        ))}
      </g>

      {/* Países */}
      {paths.map(({ country, d }, idx) => {
        const isSelected = selected === country.code;
        // Stagger entre países: cada país comienza a "dibujarse" con un offset
        const stagger = idx * 0.07; // 7% del total por país
        const localT = Math.max(0, Math.min(1, (drawProgress - stagger) / 0.6));
        const easedT = 1 - Math.pow(1 - localT, 3);

        return (
          <g
            key={country.code}
            style={{ cursor: "pointer" }}
            onMouseEnter={() => handleSelect(country)}
            onClick={() => handleSelect(country)}
          >
            {/* Fill (sólo visible si el país está completamente dibujado) */}
            <path
              d={d}
              fill={isSelected ? "url(#latam-active-fill)" : "rgba(20, 21, 26, 0.5)"}
              opacity={easedT >= 1 ? 1 : 0}
              style={{
                transition: `fill 350ms ${easeCine}, opacity 350ms ${easeCine}`,
              }}
            />
            {/* Stroke con line-drawing */}
            <path
              d={d}
              fill="none"
              stroke={isSelected ? "#B8924A" : "rgba(232, 229, 222, 0.45)"}
              strokeWidth={isSelected ? 1.5 : 0.85}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1000}
              strokeDasharray={1000}
              strokeDashoffset={1000 - easedT * 1000}
              filter={isSelected ? "url(#latam-glow)" : undefined}
              style={{
                transition: `stroke 350ms ${easeCine}, stroke-width 350ms ${easeCine}`,
              }}
            />
            {/* Label del país (sólo cuando está dibujado) */}
            {easedT > 0.95 && (
              <CountryLabel
                country={country}
                d={d}
                isSelected={isSelected}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Etiqueta de país con código en posición centroide aproximada del path. */
function CountryLabel({
  country,
  isSelected,
}: {
  country: CountryFeature;
  d: string;
  isSelected: boolean;
}) {
  // Calcular centroide aproximado del polígono en coordenadas proyectadas
  const centroid = useMemo(() => {
    const projection = geoMercator()
      .center([-72, -10])
      .scale(440)
      .translate([600, 400]);
    const pathGen = geoPath(projection);
    const geo = {
      type: "Feature" as const,
      properties: {},
      geometry: {
        type: "Polygon" as const,
        coordinates: [country.polygon],
      },
    };
    const [cx, cy] = pathGen.centroid(geo);
    return { cx, cy };
  }, [country]);

  return (
    <text
      x={centroid.cx}
      y={centroid.cy}
      textAnchor="middle"
      dominantBaseline="middle"
      fill={isSelected ? "#B8924A" : "rgba(232, 229, 222, 0.55)"}
      fontFamily="var(--font-jetbrains-mono)"
      fontSize="11"
      letterSpacing="0.2em"
      fontWeight={isSelected ? 600 : 500}
      style={{
        transition: `fill 350ms ${easeCine}, font-weight 250ms ${easeCine}`,
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      {country.code}
    </text>
  );
}
