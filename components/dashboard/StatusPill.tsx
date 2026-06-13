/**
 * StatusPill — pill compacta de estado con dot + label mono.
 *
 * Variantes mapeadas a la paleta data-viz: active→green, warning→amber,
 * error→red, idle→mist. El dot puede pulsar (sólo `active` por defecto) y
 * respeta reduced-motion vía la animación CSS global.
 */

import clsx from "clsx";
import type { CSSProperties } from "react";
import { STATUS_COLOR, STATUS_LABEL, MONO, type StatusVariant } from "./tokens";

interface StatusPillProps {
  variant: StatusVariant;
  /** Texto override; por defecto usa la etiqueta canónica del estado. */
  label?: string;
  /** Si true, el dot respira. Por defecto sólo en `active`. */
  pulse?: boolean;
  size?: "xs" | "sm";
  className?: string;
  style?: CSSProperties;
}

export function StatusPill({
  variant,
  label,
  pulse,
  size = "sm",
  className,
  style,
}: StatusPillProps) {
  const color = STATUS_COLOR[variant];
  const text = label ?? STATUS_LABEL[variant];
  const animated = pulse ?? variant === "active";
  const dotSize = size === "xs" ? 5 : 6;

  return (
    <span
      className={clsx(className)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        paddingInline: size === "xs" ? 8 : 10,
        paddingBlock: size === "xs" ? 3 : 4,
        borderRadius: "var(--r-pill)",
        border: `1px solid color-mix(in srgb, ${color} 32%, transparent)`,
        background: `color-mix(in srgb, ${color} 10%, transparent)`,
        ...style,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: dotSize,
          height: dotSize,
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 8px color-mix(in srgb, ${color} 60%, transparent)`,
          animation: animated ? "hyperion-breathe 2.4s ease-in-out infinite" : undefined,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: MONO,
          fontSize: size === "xs" ? 10 : 11,
          fontWeight: 500,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color,
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {text}
      </span>
    </span>
  );
}
