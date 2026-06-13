/**
 * Logo Hyperion One — wordmark de solo texto.
 *
 * Decisión del cliente: sin punto/orbe ni ningún símbolo. El logo es
 * únicamente el texto "Hyperion One". Todas las variantes (orb/lockup/
 * wordmark) se conservan por compatibilidad de API, pero las tres renderizan
 * el mismo wordmark de texto.
 */

import clsx from "clsx";

type LogoTheme = "dark" | "light";
type LogoVariant = "orb" | "lockup" | "wordmark";

interface LogoProps {
  variant?: LogoVariant;
  theme?: LogoTheme;
  className?: string;
  label?: string;
  /** Tamaño de fuente del wordmark en px. */
  size?: number;
}

const TEXT_COLOR: Record<LogoTheme, string> = {
  dark: "#F4F1EA",
  light: "#0A0908",
};

export function Logo({
  theme = "dark",
  className,
  label = "Hyperion One",
  size,
}: LogoProps) {
  return (
    <span
      className={clsx("select-none", className)}
      style={{
        fontFamily: "var(--font-instrument-sans)",
        fontWeight: 600,
        letterSpacing: "-0.01em",
        lineHeight: 1,
        color: TEXT_COLOR[theme],
        fontSize: size ?? 18,
        whiteSpace: "nowrap",
      }}
      aria-label={label}
    >
      Hyperion One
    </span>
  );
}
