"use client";

/**
 * ScrollDots — dots verticales lateral derecho.
 *
 * Sólo en home. Cada dot representa un hito del recorrido del home v5
 * (#hero, #arquitectura, #plataformas, #operamos, #despliegue,
 * #resultados, #soberano, #prensa, #terminus). El dot activo (sección
 * actual del viewport) es auctoritas dorado + tamaño 8px. Los inactivos
 * son mist 4px.
 *
 * Hover muestra label corto a la izquierda. Click smooth-scroll a la
 * sección.
 *
 * Solo visible en desktop (>= 1024px). En mobile se oculta.
 */

import { useEffect, useState } from "react";
import { easeCine } from "@/lib/motion";

interface SectionRef {
  id: string;
  label: string;
}

const SECTIONS: SectionRef[] = [
  { id: "hero", label: "Inicio" },
  { id: "arquitectura", label: "Arquitectura" },
  { id: "plataformas", label: "Plataformas" },
  { id: "operamos", label: "Donde operamos" },
  { id: "despliegue", label: "Despliegue" },
  { id: "resultados", label: "Resultados" },
  { id: "soberano", label: "Soberanía" },
  { id: "prensa", label: "Prensa" },
  { id: "terminus", label: "Cierre" },
];

export function ScrollDots() {
  const [active, setActive] = useState<string>("hero");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.intersectionRatio > 0.35) {
              setActive(s.id);
            }
          }
        },
        { threshold: [0.35, 0.5, 0.7] },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const handleClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Navegación de secciones"
      className="scroll-dots-nav"
      style={{
        position: "fixed",
        right: 24,
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        zIndex: 70,
        pointerEvents: "auto",
      }}
    >
      {SECTIONS.map((s) => {
        const isActive = active === s.id;
        const isHover = hovered === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={handleClick(s.id)}
            onMouseEnter={() => setHovered(s.id)}
            onMouseLeave={() => setHovered(null)}
            aria-label={`Ir a ${s.label}`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 12,
              padding: "6px 0",
              cursor: "pointer",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                fontFamily: "var(--font-jetbrains-mono)",
                fontSize: 10,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--color-paper)",
                opacity: isHover ? 1 : 0,
                transform: isHover ? "translateX(0)" : "translateX(8px)",
                transition: `opacity 200ms ${easeCine}, transform 200ms ${easeCine}`,
                whiteSpace: "nowrap",
              }}
            >
              {s.label}
            </span>
            <span
              aria-hidden="true"
              style={{
                width: isActive ? 8 : 4,
                height: isActive ? 8 : 4,
                borderRadius: "50%",
                background: isActive
                  ? "var(--color-auctoritas)"
                  : "var(--color-mist)",
                opacity: isActive ? 1 : isHover ? 0.8 : 0.5,
                transition: `all 250ms ${easeCine}`,
                flexShrink: 0,
              }}
            />
          </a>
        );
      })}

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 1024px) {
            .scroll-dots-nav { display: none !important; }
          }
          `,
        }}
      />
    </nav>
  );
}
