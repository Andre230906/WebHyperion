"use client";

/**
 * ReadingProgress — línea 1px en el top del viewport.
 *
 * Color auctoritas (dorado institucional). ScaleX según progreso de scroll
 * del documento. Position fixed, z-index alto, pointer-events none.
 *
 * Implementación liviana: RAF + scroll listener directo, no Framer Motion
 * para evitar overhead.
 */

import { useEffect, useRef } from "react";

export function ReadingProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      ref={ref}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 1,
        background: "var(--color-auctoritas)",
        transformOrigin: "left center",
        transform: "scaleX(0)",
        pointerEvents: "none",
        zIndex: 95,
        willChange: "transform",
        transition: "transform 80ms linear",
      }}
    />
  );
}
