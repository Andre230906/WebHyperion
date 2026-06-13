/**
 * Sistema de motion canónico Hyperion v3.
 *
 * Tres curvas, cuatro duraciones, una doctrina:
 *   - Cinemático (easeCine): la curva universal del sitio. Apple-grade.
 *   - Sedoso (easeSilk): para transiciones largas y orgánicas. Lenis-grade.
 *   - Institucional (easeInst): cuando se quiere un cierre firme.
 *
 * Reglas:
 *   - Todo respeta prefers-reduced-motion.
 *   - Duraciones canónicas, no improvisar valores.
 *   - Cero spring physics. Cero bounce. Cero "playful".
 */

/** Curvas Bézier canónicas — strings para CSS, tuplas para framer-motion. */
export const easings = {
  /** La curva universal. Apple/Linear/Vercel. */
  cine: [0.2, 0.85, 0.25, 1] as const,
  /** Más sedosa. Para transiciones largas, Lenis-style. */
  silk: [0.16, 1, 0.3, 1] as const,
  /** Cierre más firme. Cuando el movimiento debe "asentarse". */
  inst: [0.5, 0, 0.5, 1] as const,
} as const;

export const easeCine = `cubic-bezier(${easings.cine.join(",")})`;
export const easeSilk = `cubic-bezier(${easings.silk.join(",")})`;
export const easeInst = `cubic-bezier(${easings.inst.join(",")})`;

/** Duraciones canónicas en milisegundos. */
export const durations = {
  instant: 150,
  swift: 400,
  slow: 800,
  ceremonial: 1200,
  cinematic: 1800,
} as const;

/** Versión en segundos para framer-motion. */
export const dur = {
  instant: durations.instant / 1000,
  swift: durations.swift / 1000,
  slow: durations.slow / 1000,
  ceremonial: durations.ceremonial / 1000,
  cinematic: durations.cinematic / 1000,
} as const;

/** Detector de reduced-motion para usar en componentes cliente. */
export function isReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Helper común para variantes de Framer Motion con la curva cinematográfica. */
export const cineTransition = {
  duration: dur.slow,
  ease: easings.cine,
} as const;

export const swiftTransition = {
  duration: dur.swift,
  ease: easings.cine,
} as const;

export const ceremonialTransition = {
  duration: dur.ceremonial,
  ease: easings.silk,
} as const;

/**
 * Blur-fade signature reveal — la curva premium del v4.
 *
 * Inspirado en Equilibrium template + Apple keynote: el elemento entra desde
 * opacidad 0 + blur 10px + translateY 20px hacia opacidad 1 + blur 0 + Y 0,
 * todo con easing silk (cubic-bezier(0.16, 1, 0.3, 1)) en 1200ms.
 *
 * El blur descomprime la luz y da sensación de "enfoque" cinematográfico.
 */
export const blurFadeVariants = {
  hidden: {
    opacity: 0,
    filter: "blur(10px)",
    y: 20,
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: {
      duration: dur.ceremonial,
      ease: easings.silk,
    },
  },
  exit: {
    opacity: 0,
    filter: "blur(8px)",
    y: -16,
    transition: {
      duration: dur.swift,
      ease: easings.cine,
    },
  },
} as const;

/** Variant más sutil — para componentes secundarios. */
export const blurFadeSubtleVariants = {
  hidden: {
    opacity: 0,
    filter: "blur(6px)",
    y: 12,
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: {
      duration: dur.slow,
      ease: easings.silk,
    },
  },
} as const;

/**
 * drawLine — preset para "dibujar" trazos SVG al entrar a viewport.
 *
 * Dos formas de uso, según el motor de animación:
 *   - framer-motion: `<motion.path>` con `pathLength` 0 → 1 (usa `variants`).
 *   - CSS puro: animar `stroke-dashoffset` desde `pathLength` hasta 0 con
 *     `transition: stroke-dashoffset {durationS}s {easeCss}` (usa `durationS`/`easeCss`).
 *
 * Para charts del kit de dashboards (líneas que se trazan), conectores SVG.
 */
export const drawLine = {
  /** Duración en ms. */
  duration: durations.cinematic,
  /** Duración en segundos (framer-motion). */
  durationS: dur.cinematic,
  /** Curva como tupla (framer-motion). */
  ease: easings.cine,
  /** Curva como string CSS. */
  easeCss: easeCine,
  /** Variantes listas para `<motion.path pathLength>` con whileInView. */
  variants: {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: dur.cinematic, ease: easings.cine },
    },
  },
} as const;

/**
 * countUp — config para contadores vivos (@number-flow/react) y conteos manuales.
 *
 * `timing` se pasa directo a `transformTiming`/`spinTiming` de NumberFlow.
 * `duration`/`ease` quedan disponibles para conteos hechos a mano.
 */
export const countUp = {
  /** Duración en ms. */
  duration: durations.slow,
  /** Duración en segundos. */
  durationS: dur.slow,
  /** Curva como tupla (framer-motion). */
  ease: easings.cine,
  /** Curva como string CSS. */
  easeCss: easeCine,
  /** Config `{ duration, easing }` para NumberFlow timings. */
  timing: { duration: durations.slow, easing: easeCine },
} as const;
