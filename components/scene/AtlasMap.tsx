"use client";

/**
 * AtlasMap — mapa institucional oscuro (MapLibre GL JS) centrado en LatAm.
 *
 * - Tiles raster CARTO "dark_nolabels" (sin API key) sobre fondo obsidian,
 *   teñidos en frío y oscurecidos vía paint para integrarse con el sistema.
 * - 5 marcadores de despliegue (Bogotá, Lima, CDMX, Buenos Aires, Santiago)
 *   con dot dorado + halo pulsante (keyframe inyectado) y popup institucional.
 * - Aparición escalonada de marcadores; respeta prefers-reduced-motion.
 * - Robusto: si no hay soporte WebGL o falla la creación del mapa, cae al
 *   fallback SVG <LatamMap/>. Cleanup completo del mapa en unmount.
 *
 * Se importa con next/dynamic ssr:false desde AtlasPage (es WebGL).
 */

import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import type { StyleSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { LatamMap } from "@/components/scene/LatamMap";
import { COUNTRIES } from "@/lib/data/latam-geo";

// Límites aproximados de Latinoamérica para el fitBounds inicial.
const LATAM_BOUNDS: [[number, number], [number, number]] = [
  [-118, -56],
  [-34, 33],
];

// Estado institucional → etiqueta ES + color de marcador (dorado/volt/frío).
const STATUS_ES: Record<string, string> = {
  ACTIVE: "ACTIVO",
  DEPLOYED: "DESPLEGADO",
  MONITORING: "MONITOREO",
};
const STATUS_DOT: Record<string, string> = {
  ACTIVE: "var(--color-auctoritas)",
  DEPLOYED: "var(--color-volt)",
  MONITORING: "var(--color-north)",
};

interface Deployment {
  code: string;
  city: string;
  lon: number;
  lat: number;
  /** Métrica institucional para el popup. */
  metric: string;
}

// Ciudades de despliegue; el resto de metadata se reutiliza de latam-geo.
const DEPLOYMENTS: Deployment[] = [
  { code: "CO", city: "Bogotá", lon: -74.07, lat: 4.71, metric: "122,000 mesas" },
  { code: "PE", city: "Lima", lon: -77.04, lat: -12.05, metric: "196 provincias" },
  { code: "MX", city: "Ciudad de México", lon: -99.13, lat: 19.43, metric: "2,469 municipios" },
  { code: "AR", city: "Buenos Aires", lon: -58.38, lat: -34.6, metric: "2,200 municipios" },
  { code: "CL", city: "Santiago", lon: -70.65, lat: -33.45, metric: "346 comunas" },
];

/** Detección defensiva de WebGL (maplibre v5 no expone supported()). */
function hasWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const ctx =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(ctx);
  } catch {
    return false;
  }
}

/** Construye el style JSON oscuro inline (sin API key). */
function buildStyle(): StyleSpecification {
  return {
    version: 8,
    sources: {
      carto: {
        type: "raster",
        tiles: [
          "https://a.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}.png",
          "https://b.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}.png",
          "https://c.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}.png",
          "https://d.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}.png",
        ],
        tileSize: 256,
        attribution:
          '© <a href="https://carto.com/attributions">CARTO</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      },
    },
    layers: [
      // Fondo obsidian del sistema.
      { id: "obsidian", type: "background", paint: { "background-color": "#0a0908" } },
      // Raster CARTO oscurecido + desaturado + virado en frío.
      {
        id: "carto",
        type: "raster",
        source: "carto",
        paint: {
          "raster-opacity": 0.9,
          "raster-brightness-max": 0.82,
          "raster-saturation": -0.25,
          "raster-contrast": 0.05,
          "raster-hue-rotate": -12,
        },
      },
      // Velo frío institucional encima para unificar el tono.
      {
        id: "cold-tint",
        type: "background",
        paint: { "background-color": "#0c151f", "background-opacity": 0.22 },
      },
    ],
  };
}

export function AtlasMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  // "map" optimista; cae a "fallback" si WebGL falla.
  const [mode, setMode] = useState<"map" | "fallback">("map");

  useEffect(() => {
    if (!hasWebGL() || !containerRef.current) {
      setMode("fallback");
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let map: maplibregl.Map | null = null;
    const markers: maplibregl.Marker[] = [];
    const timers: number[] = [];

    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: buildStyle(),
        bounds: LATAM_BOUNDS,
        fitBoundsOptions: { padding: 48 },
        dragRotate: false,
        pitchWithRotate: false,
        // Desactivamos la atribución interactiva de maplibre (su botón toggle
        // disparaba un nested-interactive en axe); ponemos atribución estática.
        attributionControl: false,
        scrollZoom: false, // no secuestrar el scroll de la página
        minZoom: 1.5,
        maxZoom: 9,
      });

      // Bloquear cualquier rotación (también en touch).
      map.touchZoomRotate.disableRotation();

      map.addControl(
        new maplibregl.NavigationControl({ showCompass: false, visualizePitch: false }),
        "top-right",
      );

      // Si el contexto WebGL se pierde/falla, caer al fallback.
      const failover = () => setMode("fallback");
      map.on("error", (e) => {
        // Errores de tile son recuperables; sólo el contexto WebGL es fatal.
        if (e?.error?.message?.toLowerCase().includes("webgl")) failover();
      });
      map.getCanvas().addEventListener("webglcontextlost", failover);

      map.on("load", () => {
        DEPLOYMENTS.forEach((d, idx) => {
          const country = COUNTRIES.find((c) => c.code === d.code);
          const status = country?.status ?? "DEPLOYED";
          const dotColor = STATUS_DOT[status] ?? "var(--color-auctoritas)";

          // Elemento HTML custom: halo pulsante + dot.
          const el = document.createElement("div");
          el.className = "atlas-marker";
          if (!prefersReduced) el.classList.add("is-anim");
          el.style.setProperty("--dot", dotColor);

          const halo = document.createElement("span");
          halo.className = "atlas-marker__halo";
          const dot = document.createElement("span");
          dot.className = "atlas-marker__dot";
          el.appendChild(halo);
          el.appendChild(dot);

          // Popup institucional.
          const popup = new maplibregl.Popup({
            offset: 16,
            closeButton: false,
            className: "atlas-popup",
            maxWidth: "240px",
          }).setHTML(
            `<div class="atlas-popup__inner">
               <div class="atlas-popup__kicker">DESPLIEGUE · ${d.code}</div>
               <div class="atlas-popup__city">${d.city}</div>
               <div class="atlas-popup__row">
                 <span class="atlas-popup__dot" style="background:${dotColor}"></span>
                 <span class="atlas-popup__status">${STATUS_ES[status] ?? status}</span>
               </div>
               <div class="atlas-popup__metric">${d.metric}</div>
             </div>`,
          );

          const marker = new maplibregl.Marker({ element: el, anchor: "center" })
            .setLngLat([d.lon, d.lat])
            .setPopup(popup);

          // Hover muestra; click fija/alterna.
          el.addEventListener("mouseenter", () => {
            if (map) popup.addTo(map);
          });
          el.addEventListener("mouseleave", () => {
            if (!el.dataset["pinned"]) popup.remove();
          });
          el.addEventListener("click", (ev) => {
            ev.stopPropagation();
            el.dataset["pinned"] = el.dataset["pinned"] ? "" : "1";
            if (el.dataset["pinned"] && map) popup.addTo(map);
            else popup.remove();
          });

          if (map) marker.addTo(map);
          markers.push(marker);

          // Aparición escalonada (sin stagger si reduced-motion).
          if (prefersReduced) {
            el.classList.add("is-in");
          } else {
            const t = window.setTimeout(() => el.classList.add("is-in"), 180 + idx * 130);
            timers.push(t);
          }
        });
      });
    } catch {
      setMode("fallback");
      return;
    }

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      markers.forEach((m) => m.remove());
      map?.remove();
    };
  }, []);

  if (mode === "fallback") {
    return <LatamMap />;
  }

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        background: "var(--color-obsidian)",
      }}
    >
      <div
        ref={containerRef}
        style={{ position: "absolute", inset: 0 }}
        aria-label="Mapa de despliegues institucionales en América Latina"
        role="region"
      />

      {/* Atribución estática no interactiva (reemplaza el control de maplibre). */}
      <div
        style={{
          position: "absolute",
          right: 8,
          bottom: 6,
          fontFamily: "var(--font-jetbrains-mono)",
          fontSize: 9,
          letterSpacing: "0.04em",
          color: "var(--color-mist)",
          opacity: 0.7,
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        © CARTO · OpenStreetMap
      </div>

      {/* Keyframes + estilos de marcador/popup inyectados por el componente. */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          .atlas-marker {
            position: relative;
            width: 14px;
            height: 14px;
            cursor: pointer;
          }
          .atlas-marker.is-anim {
            opacity: 0;
            transform: scale(0.6);
            transition: opacity 600ms cubic-bezier(0.2,0.85,0.25,1),
                        transform 600ms cubic-bezier(0.2,0.85,0.25,1);
          }
          .atlas-marker.is-in { opacity: 1; transform: scale(1); }
          .atlas-marker__dot {
            position: absolute;
            inset: 3px;
            border-radius: 50%;
            background: var(--dot, var(--color-auctoritas));
            box-shadow: 0 0 8px color-mix(in srgb, var(--dot, var(--color-auctoritas)) 70%, transparent);
          }
          .atlas-marker__halo {
            position: absolute;
            inset: 0;
            border-radius: 50%;
            border: 1px solid var(--dot, var(--color-auctoritas));
            opacity: 0;
          }
          .atlas-marker.is-anim .atlas-marker__halo {
            animation: atlas-halo 2.6s ease-out infinite;
          }
          @keyframes atlas-halo {
            0%   { transform: scale(1);   opacity: 0.7; }
            70%  { transform: scale(2.8); opacity: 0; }
            100% { transform: scale(2.8); opacity: 0; }
          }
          /* Popup institucional sobre el chrome de MapLibre. */
          .atlas-popup .maplibregl-popup-content {
            background: var(--color-obsidian);
            border: 1px solid var(--panel-border);
            border-radius: var(--r-panel);
            padding: 14px 16px;
            box-shadow: 0 8px 28px rgba(0,0,0,0.45);
          }
          .atlas-popup .maplibregl-popup-tip { display: none; }
          .atlas-popup__kicker {
            font-family: var(--font-jetbrains-mono);
            font-size: 9.5px;
            letter-spacing: 0.18em;
            color: var(--color-mist);
          }
          .atlas-popup__city {
            font-family: var(--font-instrument-sans);
            font-size: 18px;
            font-weight: 500;
            letter-spacing: -0.02em;
            color: var(--color-paper);
            margin-top: 6px;
          }
          .atlas-popup__row {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-top: 10px;
          }
          .atlas-popup__dot { width: 7px; height: 7px; border-radius: 50%; }
          .atlas-popup__status {
            font-family: var(--font-jetbrains-mono);
            font-size: 10px;
            letter-spacing: 0.16em;
            color: var(--color-paper);
          }
          .atlas-popup__metric {
            font-family: var(--font-jetbrains-mono);
            font-size: 10px;
            letter-spacing: 0.1em;
            color: var(--color-mist);
            margin-top: 8px;
          }
          .maplibregl-ctrl-attrib {
            font-family: var(--font-jetbrains-mono);
            font-size: 9px;
          }
          @media (prefers-reduced-motion: reduce) {
            .atlas-marker.is-anim .atlas-marker__halo { animation: none; }
            .atlas-marker.is-anim { transition: none; }
          }
          `,
        }}
      />
    </div>
  );
}
