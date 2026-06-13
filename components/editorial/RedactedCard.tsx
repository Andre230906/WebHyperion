/**
 * RedactedCard — tarjeta "[CONFIDENCIAL]" estilo Anduril.
 *
 * Una ficha de caso clasificado: panel con esquina cortada (CutPanel), un
 * sello mono "[CONFIDENCIAL]" / "[CLASIFICADO]", una zona de "imagen
 * censurada" generada 100% con CSS (grid de cuadros pixelados gris/obsidian
 * con algunos negros — NO es una imagen real) y, debajo, líneas de specs
 * donde el valor real está tapado con una barra "redacted" (rectángulo gris
 * que simula texto censurado).
 *
 * Sin estado ni efectos → componente de servidor. La estética pixelada es
 * estática (no parpadea), por lo que es seguro para reduced-motion sin
 * lógica extra.
 */

import type { CSSProperties } from "react";
import { CutPanel } from "./CutPanel";
import { Caption } from "./Caption";

type Tone = "obsidian" | "graphite" | "light";

interface SpecRow {
  /** Etiqueta visible (el valor va siempre censurado). */
  label: string;
}

interface RedactedCardProps {
  /** Sello superior. Default "[CONFIDENCIAL]". */
  title?: string;
  /** Filas de specs. Default: SECTOR / OPERACIÓN / ALCANCE / ESTADO. */
  specs?: SpecRow[];
  /** Tono del panel. Default "graphite". */
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
}

/** Specs por defecto: la nomenclatura de un expediente clasificado. */
const DEFAULT_SPECS: SpecRow[] = [
  { label: "SECTOR" },
  { label: "OPERACIÓN" },
  { label: "ALCANCE" },
  { label: "ESTADO" },
];

/** Dimensiones del mosaico pixelado de la "imagen censurada". */
const GRID_COLS = 16;
const GRID_ROWS = 8;
const CELL_COUNT = GRID_COLS * GRID_ROWS;

/**
 * Generador determinista (LCG) para que el patrón pixelado sea estable
 * entre render de servidor y cliente — nada de Math.random() (causaría
 * mismatch de hidratación y, además, no queremos parpadeo).
 */
function pixelTone(index: number): string {
  // Hash simple y barato sobre el índice → 0..1 estable.
  const n = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
  const r = n - Math.floor(n);
  if (r < 0.16) return "var(--color-obsidian)"; // negros (datos tapados)
  if (r < 0.42) return "var(--color-concrete)"; // grises medios
  if (r < 0.7) return "var(--color-graphite)"; // grises oscuros
  return "rgba(105, 107, 111, 0.35)"; // mist atenuado (ruido claro)
}

/**
 * Ancho de la barra censurada por fila, determinista y variado para que
 * parezca texto real tapado (no todas las líneas miden igual).
 */
function redactedWidth(index: number): string {
  const widths = ["72%", "54%", "88%", "63%", "46%", "79%"];
  return widths[index % widths.length] ?? "60%";
}

export function RedactedCard({
  title = "[CONFIDENCIAL]",
  specs = DEFAULT_SPECS,
  tone = "graphite",
  className,
  style,
}: RedactedCardProps) {
  return (
    <CutPanel
      tone={tone}
      corner="tr"
      notch={20}
      padding={20}
      as="article"
      className={className}
      style={style}
    >
      {/* Sello superior: código de expediente clasificado */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <Caption tone="archive">{title}</Caption>
        <Caption tone="default" size="xs">
          NO DIST.
        </Caption>
      </header>

      {/* Zona de "imagen censurada": mosaico pixelado generado por CSS */}
      <div
        aria-label="Imagen clasificada — censurada"
        role="img"
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_ROWS}, 1fr)`,
          aspectRatio: "16 / 9",
          width: "100%",
          gap: 0,
          overflow: "hidden",
          border: "1px solid var(--hairline)",
          borderRadius: "var(--r-panel)",
        }}
      >
        {Array.from({ length: CELL_COUNT }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            style={{ background: pixelTone(i) }}
          />
        ))}

        {/* Sello diagonal "CLASIFICADO" sobre el mosaico */}
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-jetbrains-mono)",
              fontSize: "clamp(10px, 1.6vw, 13px)",
              fontWeight: 500,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "var(--color-paper)",
              opacity: 0.62,
              padding: "5px 12px",
              background: "rgba(10, 9, 8, 0.55)",
              border: "1px solid rgba(232, 229, 222, 0.22)",
              transform: "rotate(-7deg)",
              whiteSpace: "nowrap",
            }}
          >
            CLASIFICADO
          </span>
        </span>
      </div>

      {/* Specs: label mono visible + valor tapado con barra "redacted" */}
      <dl
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          marginTop: 18,
          marginBottom: 0,
        }}
      >
        {specs.map((spec, i) => (
          <div
            key={spec.label}
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 84px) 1fr",
              alignItems: "center",
              gap: 14,
            }}
          >
            <dt style={{ margin: 0 }}>
              <Caption tone="default" size="xs">
                {spec.label}
              </Caption>
            </dt>
            <dd style={{ margin: 0 }}>
              <span
                aria-label="Dato censurado"
                role="img"
                style={{
                  display: "block",
                  height: 12,
                  width: redactedWidth(i),
                  // Barra de "censura": gradiente sutil para que parezca
                  // texto tapado en bloque, no un rectángulo plano.
                  background:
                    "repeating-linear-gradient(90deg, rgba(105,107,111,0.55) 0, rgba(105,107,111,0.55) 14px, rgba(105,107,111,0.4) 14px, rgba(105,107,111,0.4) 17px)",
                  borderRadius: 1,
                }}
              />
            </dd>
          </div>
        ))}
      </dl>
    </CutPanel>
  );
}
