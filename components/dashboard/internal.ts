"use client";

/**
 * Utilidades internas del kit de dashboards.
 *
 * No se reexportan desde index.ts — son la plomería compartida (detección de
 * viewport y medición responsiva sin añadir @visx/responsive como dependencia).
 */

import { useEffect, useRef, useState } from "react";

interface InViewOpts {
  threshold?: number;
  rootMargin?: string;
}

/**
 * Dispara una sola vez cuando el elemento entra al viewport.
 * Con reduced-motion devuelve `inView` true de inmediato (sin esperar scroll).
 */
export function useInViewOnce<T extends Element>(opts?: InViewOpts) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            obs.disconnect();
          }
        }
      },
      {
        threshold: opts?.threshold ?? 0.25,
        rootMargin: opts?.rootMargin ?? "0px 0px -10% 0px",
      },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [opts?.threshold, opts?.rootMargin]);

  return { ref, inView } as const;
}

/** Mide el ancho/alto de un contenedor con ResizeObserver (charts responsivos). */
export function useMeasure<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setSize({ width, height });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return { ref, width: size.width, height: size.height } as const;
}
