"use client";

/**
 * Timeline — editorial horizontal line con nodos institucionales.
 *
 * Cada evento es un año con un caption corto. La línea se dibuja al entrar
 * al viewport con stroke-dasharray, los nodos aparecen con stagger.
 *
 * Estilo institucional — sin colores brillantes, paleta v3 mantenida.
 */

import { useEffect, useRef, useState } from "react";
import { Caption } from "@/components/editorial/Caption";

interface Event {
  year: string;
  label: string;
  detail: string;
  highlight?: boolean;
}

interface TimelineProps {
  events: Event[];
}

export function Timeline({ events }: TimelineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    let startTime = 0;
    const totalDuration = 1800;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && progress === 0) {
            const tick = (now: number) => {
              if (startTime === 0) startTime = now;
              const elapsed = now - startTime;
              const t = Math.min(1, elapsed / totalDuration);
              const eased = 1 - Math.pow(1 - t, 3);
              setProgress(eased);
              if (t < 1) rafId = requestAnimationFrame(tick);
            };
            rafId = requestAnimationFrame(tick);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [progress]);

  return (
    <div ref={ref} style={{ position: "relative", paddingTop: 32, paddingBottom: 56 }}>
      {/* Línea horizontal */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 60,
          left: "5%",
          right: "5%",
          height: 1,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(105,107,111,0.4) 10%, rgba(105,107,111,0.4) 90%, transparent 100%)",
        }}
      />

      {/* Línea de progreso encima (en auctoritas) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 60,
          left: "5%",
          height: 1,
          width: `calc((100% - 10%) * ${progress})`,
          background:
            "linear-gradient(90deg, transparent 0%, var(--color-auctoritas) 30%, var(--color-auctoritas) 100%)",
          transition: "width 80ms linear",
        }}
      />

      {/* Eventos */}
      <div
        className="timeline-events"
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: `repeat(${events.length}, 1fr)`,
          gap: 16,
        }}
      >
        {events.map((e, idx) => {
          const t = idx / Math.max(1, events.length - 1);
          const visible = progress >= t * 0.85;
          return (
            <div
              key={e.year}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(12px)",
                transition: `opacity 600ms cubic-bezier(0.2,0.85,0.25,1) ${idx * 150}ms, transform 600ms cubic-bezier(0.2,0.85,0.25,1) ${idx * 150}ms`,
              }}
            >
              <Caption tone={e.highlight ? "auctoritas" : "default"}>{e.year}</Caption>
              {/* Nodo en la línea */}
              <span
                aria-hidden="true"
                style={{
                  width: e.highlight ? 12 : 8,
                  height: e.highlight ? 12 : 8,
                  borderRadius: "50%",
                  background: e.highlight ? "var(--color-auctoritas)" : "var(--color-mist)",
                  border: e.highlight ? "1px solid var(--color-auctoritas)" : "1px solid rgba(105,107,111,0.4)",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-instrument-sans)",
                  fontSize: 14,
                  fontWeight: 500,
                  color: e.highlight ? "var(--color-paper)" : "var(--color-mist)",
                  letterSpacing: "-0.01em",
                  textAlign: "center",
                  maxWidth: "16ch",
                  lineHeight: 1.3,
                }}
              >
                {e.label}
              </span>
              <Caption
                tone="default"
                style={{
                  textTransform: "none",
                  letterSpacing: "0.04em",
                  fontSize: 11,
                  textAlign: "center",
                  maxWidth: "20ch",
                  lineHeight: 1.5,
                  opacity: 0.7,
                }}
              >
                {e.detail}
              </Caption>
            </div>
          );
        })}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 768px) {
            .timeline-events {
              grid-template-columns: 1fr !important;
              gap: 40px !important;
            }
          }
          `,
        }}
      />
    </div>
  );
}
