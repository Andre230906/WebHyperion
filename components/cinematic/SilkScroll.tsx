"use client";

/**
 * SilkScroll v3 — wrapper Lenis recalibrado para sedosidad cinematográfica.
 *
 * Cambios respecto a LenisProvider v1/v2:
 *   - lerp 0.07 (era 0.1) → más sedoso, menos respuesta inmediata
 *   - wheelMultiplier 0.9 (era 1.0) → scroll más deliberado
 *   - touchMultiplier 1.4 (era 1.5) → más controlado en mobile
 *   - easing más curvado natural — no exponencial-out agresivo
 *
 * Conecta con GSAP ticker (igual que antes) para que ScrollTrigger y Lenis
 * compartan el mismo loop de animación.
 *
 * Respeta prefers-reduced-motion: si está activo, scroll nativo del browser.
 */

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function SilkScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.07,
      // Easing curvado natural — más cinemático que el exponencial-out duro
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
