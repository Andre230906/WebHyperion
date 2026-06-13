/**
 * Tokens compartidos del kit de dashboards.
 *
 * Mapea los estados semánticos del producto a la paleta data-viz definida en
 * globals.css. Centralizar aquí evita que cada componente invente su propio
 * color y mantiene la policromía controlada.
 */

/** Estados de un recurso/operación. */
export type StatusVariant = "active" | "warning" | "error" | "idle";

/** Color de la paleta data-viz por estado. */
export const STATUS_COLOR: Record<StatusVariant, string> = {
  active: "var(--data-green)",
  warning: "var(--data-amber)",
  error: "var(--data-red)",
  idle: "var(--color-mist)",
};

/** Etiqueta mono por defecto para cada estado (en mayúsculas, español institucional). */
export const STATUS_LABEL: Record<StatusVariant, string> = {
  active: "ACTIVO",
  warning: "ALERTA",
  error: "FALLA",
  idle: "EN ESPERA",
};

/** Secuencia de colores data-viz para asignar a series de charts sin color explícito. */
export const SERIES_PALETTE: readonly string[] = [
  "var(--color-volt)",
  "var(--data-cyan)",
  "var(--data-amber)",
  "var(--data-violet)",
  "var(--data-green)",
  "var(--data-red)",
];

/** Fuente mono canónica para metadata/celdas. */
export const MONO = "var(--font-jetbrains-mono)";
