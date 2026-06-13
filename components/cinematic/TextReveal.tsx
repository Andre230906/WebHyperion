"use client";

/**
 * TextReveal — revelación cinematográfica palabra-por-palabra.
 *
 * Reemplaza ScrambleText del v2 (que era industrial Anduril).
 * En v3 las palabras siempre son legibles desde el inicio (transparente
 * pero alineadas). Al entrar al viewport, cada palabra fade-up con stagger
 * fino, easing curvado natural — Apple keynote style.
 *
 * Usa SplitType (free) para fragmentar el texto en spans <word>.
 *
 * Reglas:
 *   - duration 800ms easeCine
 *   - stagger entre palabras 60ms
 *   - distance 16px (fade-up)
 *   - prefers-reduced-motion: el texto se ve completo sin animación
 */

import { createElement, useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap } from "gsap";
import { easings, dur } from "@/lib/motion";

type AsTag = "span" | "div" | "h1" | "h2" | "h3" | "h4" | "p";

interface TextRevealProps {
  /** Texto a revelar. Puede contener tags HTML inline (br, span, em). */
  children: string;
  /** Tag a renderizar. Default span. */
  as?: AsTag;
  className?: string;
  style?: React.CSSProperties;
  /** Delay antes de iniciar (s). Default 0. */
  delay?: number;
  /** Stagger entre palabras (s). Default 0.06. */
  stagger?: number;
  /** Distance fade-up (px). Default 16. */
  distance?: number;
}

export function TextReveal({
  children,
  as = "span",
  className,
  style,
  delay = 0,
  stagger = 0.06,
  distance = 16,
}: TextRevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    // Fragmentar en palabras
    const split = new SplitType(node, { types: "words" });
    if (!split.words || split.words.length === 0) return;

    gsap.set(split.words, { opacity: 0, y: distance });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          gsap.to(split.words, {
            opacity: 1,
            y: 0,
            duration: dur.slow,
            ease: `cubic-bezier(${easings.cine.join(",")})`,
            stagger,
            delay,
          });
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      split.revert();
    };
  }, [delay, stagger, distance, children]);

  return createElement(
    as,
    { ref, className, style },
    children,
  );
}
