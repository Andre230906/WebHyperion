"use client";

/**
 * DotFieldWing — nube de puntos 3D que dibuja una silueta de ala/abanico
 * SIMÉTRICA (referencia CENTAUR). Pensado como fondo/acento de sección:
 * se monta en `position:absolute; inset:0` detrás del contenido.
 *
 * Decisiones de diseño:
 *   - Un único objeto THREE.Points con BufferGeometry (instanciado, una sola
 *     draw-call). Las costillas del abanico se generan en CPU una vez y se
 *     reflejan en el eje vertical → simetría perfecta izquierda/derecha.
 *   - Capeado a <= ~4000 puntos (costillas + polvo ambiental) para no quemar
 *     GPU en equipos modestos.
 *   - Paleta paper/north sobre obsidiana: las costillas interiores tiran a
 *     north (azul pizarra) y las puntas a paper, con additive blending para un
 *     leve glow. Bloom opcional y muy contenido.
 *   - Parallax sutil con el cursor: el grupo rota apenas siguiendo el puntero,
 *     con damping. Sin cursor, una deriva lentísima lo mantiene vivo.
 *
 * Accesibilidad / rendimiento:
 *   - OFF en mobile (<=768) y con prefers-reduced-motion → no renderiza nada
 *     (devuelve null). Es un acento decorativo; su ausencia no afecta lectura.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

// --- Paleta (coherente con OntologyGraph / tokens) --------------------
const COLOR_PAPER = new THREE.Color("#E8E5DE");
const COLOR_NORTH = new THREE.Color("#6B8AA4");

// --- Config del abanico ------------------------------------------------
const RIBS_PER_SIDE = 16; // costillas por lado (se reflejan → simetría)
const PTS_PER_RIB = 78; // puntos a lo largo de cada costilla
const AMBIENT_DOTS = 560; // polvo ambiental disperso alrededor
const MIN_ANGLE = 0.06; // costilla casi vertical (rad)
const MAX_ANGLE = 1.16; // costilla más abierta (~66°)
const SPAN = 2.15; // alto/alcance del abanico en unidades de mundo

/**
 * Genera la geometría del abanico simétrico: posiciones + colores por vértice.
 * Total de puntos = RIBS_PER_SIDE * 2 * PTS_PER_RIB + AMBIENT_DOTS.
 */
function buildWing(): { positions: Float32Array; colors: Float32Array; count: number } {
  const ribCount = RIBS_PER_SIDE * 2 * PTS_PER_RIB;
  const total = ribCount + AMBIENT_DOTS;
  const positions = new Float32Array(total * 3);
  const colors = new Float32Array(total * 3);
  const tmp = new THREE.Color();

  let idx = 0;
  // Pivote del abanico, ligeramente por debajo del centro de la escena.
  const pivotY = -SPAN * 0.46;

  for (let side = 0; side < 2; side++) {
    const sign = side === 0 ? -1 : 1; // espejo en X → simetría
    for (let r = 0; r < RIBS_PER_SIDE; r++) {
      // Math.max evita división por cero sin disparar el narrowing de literales
      // de TS (RIBS_PER_SIDE es constante, por eso `=== 1` se considera imposible).
      const angFrac = r / Math.max(1, RIBS_PER_SIDE - 1);
      const baseAngle = MIN_ANGLE + (MAX_ANGLE - MIN_ANGLE) * angFrac;
      // Las costillas centrales son un poco más largas → silueta de ala.
      const ribLen = SPAN * (0.72 + 0.28 * Math.cos(angFrac * Math.PI - 0.35));
      for (let p = 0; p < PTS_PER_RIB; p++) {
        const t = p / (PTS_PER_RIB - 1); // 0 (pivote) → 1 (punta)
        const radius = t * ribLen;
        // Leve curvatura: la costilla abre un poco más hacia la punta.
        const angle = baseAngle + Math.sin(t * Math.PI) * 0.14 * angFrac;
        // Jitter orgánico, más fuerte en la punta para "deshilachar".
        const jitter = 0.012 + t * 0.05;
        const jx = (Math.random() - 0.5) * jitter;
        const jy = (Math.random() - 0.5) * jitter;
        const jz = (Math.random() - 0.5) * (0.18 + t * 0.42);

        positions[idx * 3] = sign * (radius * Math.sin(angle)) + jx;
        positions[idx * 3 + 1] = pivotY + radius * Math.cos(angle) + jy;
        positions[idx * 3 + 2] = jz;

        // Interior north → punta paper.
        tmp.copy(COLOR_NORTH).lerp(COLOR_PAPER, Math.pow(t, 0.85));
        colors[idx * 3] = tmp.r;
        colors[idx * 3 + 1] = tmp.g;
        colors[idx * 3 + 2] = tmp.b;
        idx++;
      }
    }
  }

  // Polvo ambiental: dispersión suave alrededor del abanico para dar aire.
  for (let a = 0; a < AMBIENT_DOTS; a++) {
    const ang = Math.random() * Math.PI * 2;
    const rad = Math.pow(Math.random(), 0.6) * SPAN * 1.15;
    positions[idx * 3] = Math.cos(ang) * rad * 0.9;
    positions[idx * 3 + 1] = pivotY + Math.abs(Math.sin(ang)) * rad;
    positions[idx * 3 + 2] = (Math.random() - 0.5) * 1.1;
    const mix = 0.4 + Math.random() * 0.6;
    tmp.copy(COLOR_NORTH).lerp(COLOR_PAPER, mix);
    colors[idx * 3] = tmp.r;
    colors[idx * 3 + 1] = tmp.g;
    colors[idx * 3 + 2] = tmp.b;
    idx++;
  }

  return { positions, colors, count: total };
}

/** Textura radial para puntos redondos y suaves (en vez de cuadrados). */
function makeDotTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function WingPoints() {
  const groupRef = useRef<THREE.Group>(null);
  const targetRef = useRef({ x: 0, y: 0 });

  const { geometry, texture } = useMemo(() => {
    const { positions, colors } = buildWing();
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return { geometry: g, texture: makeDotTexture() };
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      targetRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const grp = groupRef.current;
    if (!grp) return;
    const k = Math.min(1, delta * 2.2);
    // Parallax sutil hacia el cursor + deriva lentísima para no quedar muerto.
    const drift = Math.sin(state.clock.elapsedTime * 0.08) * 0.04;
    const ty = targetRef.current.x * 0.16 + drift;
    const tx = -targetRef.current.y * 0.1;
    grp.rotation.y += (ty - grp.rotation.y) * k;
    grp.rotation.x += (tx - grp.rotation.x) * k;
    grp.position.x += (targetRef.current.x * 0.12 - grp.position.x) * k;
  });

  // Liberar recursos GPU al desmontar.
  useEffect(() => {
    return () => {
      geometry.dispose();
      texture.dispose();
    };
  }, [geometry, texture]);

  return (
    <group ref={groupRef}>
      <points geometry={geometry}>
        <pointsMaterial
          map={texture}
          size={0.05}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.72}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

interface DotFieldWingProps {
  /** Activa el bloom suave. Default true. */
  bloom?: boolean;
}

export function DotFieldWing({ bloom = true }: DotFieldWingProps) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(!mobile && !reduce);
  }, []);

  // OFF en mobile / reduced-motion: no es contenido, es acento → sin render.
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}
    >
      <Canvas
        dpr={[1, 1.6]}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        style={{ width: "100%", height: "100%" }}
      >
        <WingPoints />
        {bloom && (
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={0.45}
              luminanceThreshold={0.2}
              luminanceSmoothing={0.85}
              mipmapBlur
            />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
