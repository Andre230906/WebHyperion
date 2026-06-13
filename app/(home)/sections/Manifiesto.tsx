"use client";

/**
 * Manifiesto · Sección 02 — personalidad "EDITORIAL / LITERARIA".
 *
 * Una página de revista impresa: márgenes asimétricos marcados, costuras
 * (SectionSeam) que enmarcan la cita como reglas de imprenta, y una sola
 * línea en serif italic — clara y potente, sin prepotencia.
 *
 * Se conserva el mecanismo de "ola de luz" sobre los caracteres (SplitType +
 * scroll progress) porque funciona y da vida literaria a la cita. El copy se
 * reescribe a la voz de Hyperion: no prometemos, mostramos lo que ya opera.
 */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import SplitType from "split-type";
import { Container } from "@/components/ui/Container";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { BlurFade } from "@/components/cinematic/BlurFade";

export function Manifiesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const pullRef = useRef<HTMLQuoteElement>(null);
  const [progress, setProgress] = useState(0);

  // Split caracteres al montar
  useEffect(() => {
    const el = pullRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;
    const split = new SplitType(el, { types: "chars,words" });
    return () => {
      split.revert();
    };
  }, []);

  // Calcular scroll progress de la sección
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }
    const section = sectionRef.current;
    if (!section) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh;
      const moved = vh - rect.top;
      const t = Math.min(1, Math.max(0, moved / total));
      setProgress(t);
    };

    const onScroll = () => {
      if (rafId === 0) rafId = window.requestAnimationFrame(update);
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

  // Aplicar ola de luz a los caracteres según progreso
  useEffect(() => {
    const el = pullRef.current;
    if (!el) return;
    const chars = el.querySelectorAll(".char");
    if (chars.length === 0) return;
    const total = chars.length;
    chars.forEach((char, idx) => {
      const charProgress = idx / total;
      const dist = Math.abs(progress - charProgress);
      const reach = Math.max(0, 1 - dist * 5);
      const opacity = 0.45 + reach * 0.55;
      (char as HTMLElement).style.color =
        reach > 0.5 ? "var(--color-paper)" : "var(--color-mist)";
      (char as HTMLElement).style.opacity = String(opacity);
      (char as HTMLElement).style.transition =
        "color 350ms cubic-bezier(0.2,0.85,0.25,1), opacity 350ms cubic-bezier(0.2,0.85,0.25,1)";
    });
  }, [progress]);

  return (
    <section
      ref={sectionRef}
      id="manifiesto"
      style={{
        position: "relative",
        minHeight: "100vh",
        background: "var(--color-obsidian)",
        // Asimetría marcada: gran aire arriba, cierre corto abajo.
        paddingTop: "var(--pad-asym-1)",
        paddingBottom: "var(--pad-asym-2)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Papel de archivo muy sutil al fondo */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, opacity: 0.08 }}>
        <Image
          src="/images/manifiesto-paper.jpg"
          alt=""
          fill
          sizes="100vw"
          style={{ objectFit: "cover", mixBlendMode: "overlay" }}
        />
      </div>

      {/* Costura de apertura: regla de imprenta corrida a la izquierda */}
      <SectionSeam
        index="02"
        label="AUCTORITAS · MANIFIESTO"
        align="left"
        inset={6}
        tone="auctoritas"
        style={{ position: "relative", zIndex: 1 }}
      />

      <Container style={{ position: "relative", zIndex: 1, marginBlock: "auto" }}>
        <div
          className="manifiesto-grid"
          style={{
            display: "grid",
            // Margen asimétrico marcado: gran columna vacía a la izquierda.
            gridTemplateColumns: "minmax(0, 2fr) minmax(0, 8fr)",
            gap: "clamp(32px, 6vw, 96px)",
            alignItems: "start",
          }}
        >
          {/* Folio / firma editorial a la izquierda */}
          <BlurFade subtle>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Caption tone="auctoritas">§ 02</Caption>
              <Caption tone="default">HO·DOC·001</Caption>
            </div>
          </BlurFade>

          {/* Cita editorial italic con la ola de luz */}
          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(40px, 6vw, 80px)" }}>
            <BlurFade delay={0.2}>
              <blockquote
                ref={pullRef}
                style={{
                  fontFamily: "var(--font-instrument-serif)",
                  fontStyle: "italic",
                  fontSize: "clamp(40px, 6.4vw, 108px)",
                  fontWeight: 400,
                  lineHeight: 1.16,
                  letterSpacing: "-0.015em",
                  color: "var(--color-paper)",
                  maxWidth: "24ch",
                }}
              >
                Otros entregan informes. Nosotros entregamos sistemas que ya
                están operando.
              </blockquote>
            </BlurFade>

            {/* Aclaración en lenguaje llano: que cualquiera lo entienda */}
            <BlurFade subtle delay={0.4}>
              <Body size="lg" tone="mist" maxCh={52}>
                No prometemos transformar nada en el futuro. Mostramos lo que ya
                está funcionando hoy y tomando decisiones todos los días. De
                verdad, no en una presentación.
              </Body>
            </BlurFade>
          </div>
        </div>
      </Container>

      {/* Sin costura inferior: la frontera la abre el seam superior de la
          sección siguiente (evita costuras duplicadas en la transición). */}

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .manifiesto-grid {
              grid-template-columns: 1fr !important;
              gap: 40px !important;
            }
          }
          `,
        }}
      />
    </section>
  );
}
