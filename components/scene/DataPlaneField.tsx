"use client";

/**
 * DataPlaneField — backdrop "MULTIMODAL DATA PLANE".
 *
 * Un campo de tiles/diamantes isométricos en perspectiva que se pierde en el
 * horizonte: representa fuentes de datos dispersas conectándose hacia un mismo
 * plano. Liviano por diseño: Canvas 2D puro (sin Three.js), ~350 tiles/frame.
 *
 * Comportamiento:
 *   - Tiles fluyen hacia el espectador (datos entrando al sistema).
 *   - Glow ocasional en --color-volt y --color-north (parpadeo orgánico).
 *   - Líneas finas conectan algunos tiles vecinos (enlaces de datos).
 *   - Parallax MUY sutil con el cursor (desactivado en touch).
 *
 * Seguro y lazy: si reduced-motion o ancho <=768px, NO anima y muestra el
 * fallback estático = /images/landing-plane.jpg con object-cover.
 *
 * Ocupa el 100% del contenedor padre (absolute inset 0).
 */

import { useEffect, useRef, useState } from "react";

/** Imagen de respaldo (campo de diamantes oscuro, 16:9). */
const FALLBACK_SRC = "/images/landing-plane.jpg";

/** Convierte "#rrggbb" a [r,g,b]; tolera espacios del getPropertyValue. */
function hexToRgb(hex: string, fallback: [number, number, number]): [number, number, number] {
  const m = hex.trim().match(/^#?([0-9a-f]{6})$/i);
  if (!m?.[1]) return fallback;
  const int = parseInt(m[1], 16);
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255];
}

/** Hash determinista 0..1 a partir de un entero (ruido barato). */
function hash(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function DataPlaneField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Empieza desactivado: SSR muestra el fallback; el efecto decide animar.
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 768px)").matches;
    if (reduce || small) return; // se queda el fallback estático
    setAnimate(true);
  }, []);

  useEffect(() => {
    if (!animate) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // ---- Tokens de color (honra el sistema; con fallbacks seguros) ----
    const root = getComputedStyle(document.documentElement);
    const volt = hexToRgb(root.getPropertyValue("--color-volt"), [46, 107, 255]);
    const north = hexToRgb(root.getPropertyValue("--color-north"), [107, 138, 164]);
    const paper = hexToRgb(root.getPropertyValue("--color-paper"), [232, 229, 222]);

    // ---- Geometría del plano ----
    const HALF_COLS = 9; // columnas a cada lado del centro
    const ROWS = 24; // franjas de profundidad
    const D_NEAR = 1.15;
    const D_FAR = 24;
    const INV_NEAR = 1 / D_NEAR;
    const INV_FAR = 1 / D_FAR;
    const HORIZON_FRAC = 0.3; // horizonte alto: deja espacio negativo arriba
    const V_SQUISH = 0.5; // aplastado vertical para look isométrico

    // Dependen del tamaño (se recalculan en resize)
    let W = 0;
    let H = 0;
    let dpr = 1;
    let TILE = 0;
    let SPREAD = 0;
    let K = 0;

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas!.width = Math.round(W * dpr);
      canvas!.height = Math.round(H * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const horizonY = H * HORIZON_FRAC;
      K = (H * 0.98 - horizonY) / INV_NEAR;
      TILE = (W * 0.032) / INV_NEAR;
      SPREAD = (W * 0.58) / (HALF_COLS * INV_NEAR);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // ---- Parallax de cursor (suavizado) ----
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    function onMove(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    window.addEventListener("pointermove", onMove, { passive: true });

    // ---- Loop de animación ----
    let raf = 0;
    let last = performance.now();
    let flow = 0; // avance del campo, en unidades de franja
    let elapsed = 0;

    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;
      flow += dt * 0.9; // tiles fluyen hacia el espectador

      current.x += (target.x - current.x) * Math.min(1, dt * 3);
      current.y += (target.y - current.y) * Math.min(1, dt * 3);

      const cx = W / 2 + current.x * 22;
      const horizonY = H * HORIZON_FRAC + current.y * 12;

      ctx!.clearRect(0, 0, W, H);

      // Recorre de lejos (p≈1) a cerca (p≈0) para superponer correctamente.
      for (let s = ROWS - 1; s >= 0; s--) {
        // f recicla en [0,ROWS); al avanzar flow, los tiles bajan hacia el frente.
        const f = ((s - flow) % ROWS + ROWS) % ROWS;
        const p = f / ROWS; // 0 = cerca, 1 = horizonte
        const inv = INV_FAR + (INV_NEAR - INV_FAR) * (1 - p);
        const rowY = horizonY + K * inv;
        const hw = TILE * inv;
        const hh = hw * V_SQUISH;

        // Desvanecido hacia el horizonte y al recién aparecer.
        let alpha = 1;
        if (p > 0.72) alpha *= 1 - (p - 0.72) / 0.28;
        if (p < 0.05) alpha *= p / 0.05;
        if (alpha <= 0.01) continue;

        // Posiciones X de cada columna en esta franja.
        for (let c = -HALF_COLS; c <= HALF_COLS; c++) {
          const x = cx + c * SPREAD * inv;
          if (x < -hw || x > W + hw) continue;

          const id = (c + HALF_COLS) * 131 + s * 17;
          const accent = hash(id) < 0.5 ? volt : north;

          // Línea de enlace hacia la columna vecina (algunos tiles).
          if (c < HALF_COLS && hash(id + 7) < 0.16) {
            const x2 = cx + (c + 1) * SPREAD * inv;
            const pulse = 0.25 + 0.25 * Math.sin(elapsed * 0.8 + hash(id) * 6.28);
            ctx!.beginPath();
            ctx!.moveTo(x, rowY);
            ctx!.lineTo(x2, rowY);
            ctx!.strokeStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},${alpha * pulse * 0.5})`;
            ctx!.lineWidth = Math.max(0.5, hw * 0.04);
            ctx!.stroke();
          }

          // Diamante (tile isométrico).
          ctx!.beginPath();
          ctx!.moveTo(x, rowY - hh);
          ctx!.lineTo(x + hw, rowY);
          ctx!.lineTo(x, rowY + hh);
          ctx!.lineTo(x - hw, rowY);
          ctx!.closePath();

          // Relleno base muy tenue.
          ctx!.fillStyle = `rgba(${paper[0]},${paper[1]},${paper[2]},${alpha * 0.04})`;
          ctx!.fill();

          // Glow ocasional pulsante en volt/north.
          const phase = hash(id + 3) * 6.28;
          const g = Math.pow(Math.max(0, Math.sin(elapsed * 0.7 + phase)), 8);
          if (g > 0.02) {
            ctx!.fillStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},${alpha * g * 0.55})`;
            ctx!.fill();
          }

          // Borde hairline del tile.
          ctx!.strokeStyle = `rgba(${paper[0]},${paper[1]},${paper[2]},${alpha * 0.1})`;
          ctx!.lineWidth = Math.max(0.4, hw * 0.025);
          ctx!.stroke();
        }
      }

      raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [animate]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: "var(--color-obsidian)",
        pointerEvents: "none",
      }}
    >
      {/* Capa base / fallback estático: imagen de respaldo siempre presente. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={FALLBACK_SRC}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          // Se atenúa cuando el campo animado es protagonista.
          opacity: animate ? 0.22 : 1,
          transition: "opacity 0.8s var(--ease-cine, ease)",
        }}
      />
      {/* Capa animada: solo cuando está habilitada (desktop, sin reduced-motion). */}
      {animate && (
        <canvas
          ref={canvasRef}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        />
      )}
    </div>
  );
}
