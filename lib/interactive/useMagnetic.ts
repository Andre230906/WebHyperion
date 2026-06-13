"use client";

/**
 * useMagnetic v3 — sutil, institucional, curvado
 *
 * Cambios v2 → v3:
 *   - radio 60px (era 80px) — más cerca = más discreto
 *   - strength 8px (era 12px) — menos translación
 *   - easing curvado natural (era lineal industrial)
 *   - parallax interno opcional reducido a 3px (era 4)
 *
 * Para links institucionales tipo Hermès — apenas perceptible.
 */

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface MagneticOptions {
  /** Radio de detección. Default 60. */
  radius?: number;
  /** Translación máxima del contenedor. Default 8. */
  strength?: number;
  /** Translación del hijo interno (parallax). Default 3. */
  innerStrength?: number;
  /** Selector del hijo interno. Default ".magnetic-inner". */
  innerSelector?: string;
}

export function useMagnetic<T extends HTMLElement>(options: MagneticOptions = {}) {
  const ref = useRef<T>(null);
  const {
    radius = 60,
    strength = 8,
    innerStrength = 3,
    innerSelector = ".magnetic-inner",
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!finePointer || prefersReduced) return;

    const inner = el.querySelector<HTMLElement>(innerSelector);

    // Curva cinematográfica: power2.out aproxima cubic-bezier(0.2,0.85,0.25,1)
    const setX = gsap.quickTo(el, "x", { duration: 0.5, ease: "power2.out" });
    const setY = gsap.quickTo(el, "y", { duration: 0.5, ease: "power2.out" });

    const setInnerX = inner
      ? gsap.quickTo(inner, "x", { duration: 0.5, ease: "power2.out" })
      : null;
    const setInnerY = inner
      ? gsap.quickTo(inner, "y", { duration: 0.5, ease: "power2.out" })
      : null;

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = event.clientX - cx;
      const dy = event.clientY - cy;
      const distance = Math.hypot(dx, dy);
      const detection = Math.max(rect.width, rect.height) / 2 + radius;
      if (distance < detection) {
        const factor = 1 - distance / detection;
        const tx = (dx / detection) * strength;
        const ty = (dy / detection) * strength;
        setX(tx * factor);
        setY(ty * factor);
        if (setInnerX && setInnerY) {
          setInnerX(tx * factor * (innerStrength / strength));
          setInnerY(ty * factor * (innerStrength / strength));
        }
      } else {
        setX(0);
        setY(0);
        if (setInnerX && setInnerY) {
          setInnerX(0);
          setInnerY(0);
        }
      }
    };

    const onLeave = () => {
      setX(0);
      setY(0);
      if (setInnerX && setInnerY) {
        setInnerX(0);
        setInnerY(0);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [radius, strength, innerStrength, innerSelector]);

  return ref;
}
