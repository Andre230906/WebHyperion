"use client";

/**
 * TopNav v4 · Wow Pass — glass-pill floating estilo Equilibrium.
 *
 * Cambios respecto a v3:
 *   - El nav ya no toca los bordes ni cubre el viewport top
 *   - Logo flota a la izquierda (fuera de la pill)
 *   - Los 4 links + "Conversación" viven dentro de una píldora liquid-glass
 *     redondeada centrada en el top, separada del borde superior por 18px
 *   - Hover lift sutil en la pill
 *   - Mobile: hamburguesa colapsa la pill, drawer Framer Motion slide-down
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { MagneticLink } from "@/components/cinematic/MagneticLink";
import { CONTACT_MAILTO, NAV_ITEMS } from "@/lib/content/site";
import { easeCine } from "@/lib/motion";

export function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        inset: "18px 0 auto 0",
        zIndex: 80,
        height: 56,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 6vw",
        pointerEvents: "none",
      }}
    >
      {/* IZQUIERDA: Logo flotante fuera de la pill */}
      <Link
        href="/"
        aria-label="Ir al inicio · Hyperion"
        style={{
          display: "inline-flex",
          alignItems: "center",
          pointerEvents: "auto",
          transition: `opacity 250ms ${easeCine}, transform 350ms ${easeCine}`,
          transform: scrolled ? "translateY(-1px)" : "translateY(0)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.opacity = "0.7";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.opacity = "1";
        }}
      >
        <Logo theme="dark" size={18} />
      </Link>

      {/* CENTRO: Glass pill con links */}
      <nav
        aria-label="Principal"
        className="hyperion-pill"
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          transform: "translateX(-50%)",
          height: 56,
          display: "flex",
          alignItems: "center",
          gap: 32,
          padding: "0 28px",
          borderRadius: 100,
          background: scrolled
            ? "var(--glass-bg-obsidian)"
            : "rgba(10, 9, 8, 0.45)",
          backdropFilter: "var(--glass-blur)",
          WebkitBackdropFilter: "var(--glass-blur)",
          border: `1px solid var(--glass-border)`,
          boxShadow: "var(--glass-shadow), 0 4px 24px rgba(0,0,0,0.3)",
          transition: `background 350ms ${easeCine}, transform 350ms ${easeCine}`,
          pointerEvents: "auto",
        }}
      >
        <ul
          className="hyperion-nav__desktop"
          style={{
            display: "flex",
            gap: 28,
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                style={{
                  fontFamily: "var(--font-instrument-sans)",
                  fontSize: 12.5,
                  fontWeight: 500,
                  letterSpacing: "-0.005em",
                  color: "var(--color-paper)",
                  opacity: 0.78,
                  transition: `opacity 250ms ${easeCine}`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.opacity = "0.78";
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Separador hairline interno de la pill */}
        <span
          aria-hidden="true"
          className="hyperion-nav__desktop"
          style={{
            display: "inline-block",
            width: 1,
            height: 18,
            background: "rgba(232, 229, 222, 0.2)",
          }}
        />

        {/* CTA dentro de la pill */}
        <div className="hyperion-nav__desktop" style={{ display: "inline-flex" }}>
          <MagneticLink
            href={CONTACT_MAILTO}
            tone="paper"
            size="sm"
            mono
            aria-label="Iniciar conversación institucional con Hyperion"
          >
            Conversación
          </MagneticLink>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="hyperion-nav__toggle"
          style={{
            display: "none",
            fontFamily: "var(--font-jetbrains-mono)",
            fontSize: 11,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--color-paper)",
            cursor: "pointer",
            background: "transparent",
            border: 0,
          }}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </nav>

      {/* Mobile panel — debajo de la pill */}
      <div
        className="hyperion-nav__panel"
        aria-hidden={!open}
        // inert cuando esta cerrado: saca los links del orden de tabulacion y
        // del arbol de accesibilidad (corrige aria-hidden-focus en movil/tablet).
        inert={!open}
        style={{
          display: "none",
          position: "absolute",
          top: 80,
          left: "5vw",
          right: "5vw",
          background: "var(--glass-bg-obsidian)",
          backdropFilter: "var(--glass-blur)",
          WebkitBackdropFilter: "var(--glass-blur)",
          border: "1px solid var(--glass-border)",
          borderRadius: 8,
          maxHeight: open ? "70vh" : 0,
          overflow: "hidden",
          transition: `max-height 350ms ${easeCine}`,
          pointerEvents: "auto",
        }}
      >
        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                style={{
                  fontFamily: "var(--font-instrument-sans)",
                  fontSize: 16,
                  fontWeight: 500,
                  color: "var(--color-paper)",
                  letterSpacing: "-0.01em",
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li style={{ marginTop: 12 }}>
            <a
              href={CONTACT_MAILTO}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: "var(--font-jetbrains-mono)",
                fontSize: 13,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--color-auctoritas)",
              }}
            >
              Iniciar conversación →
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
