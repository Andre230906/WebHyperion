/**
 * AutomatizacionTrazabilidad — sección 3 bespoke de Polaris.
 *
 * La promesa de Polaris no es "automatizar": es automatizar dejando rastro.
 * Cada decisión automática nace de una regla, consume una entrada, produce una
 * salida y queda sellada en una bitácora inmutable. La sección muestra el
 * pipeline de decisión como un flujo de etapas y, debajo, el registro en vivo
 * de las decisiones con su sello de auditoría.
 *
 * Presentacional (sin estado propio): compone StreamTable/StatusPill del kit.
 */

import { Caption } from "@/components/editorial/Caption";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { CutPanel } from "@/components/editorial/CutPanel";
import { SectionBand } from "@/components/editorial/SectionBand";
import { BlurFade } from "@/components/cinematic/BlurFade";
import {
  DataPanel,
  StreamTable,
  StatusPill,
  type StreamColumn,
  type StreamRow,
} from "@/components/dashboard";

interface Stage {
  index: string;
  name: string;
  desc: string;
}

const STAGES: Stage[] = [
  { index: "01", name: "Entrada", desc: "Llega un dato nuevo al mapa: un pago, una orden, un registro." },
  { index: "02", name: "Regla", desc: "Se aplica la regla vigente, con su versión y su firma." },
  { index: "03", name: "Evaluación", desc: "Se decide mirando toda la información conectada, no un dato suelto." },
  { index: "04", name: "Decisión", desc: "Sale una acción clara: aprobar, pasar a revisión o rechazar." },
  { index: "05", name: "Registro", desc: "Quién, qué, cuándo y con qué regla: todo queda guardado y no se puede borrar." },
];

const STREAM_COLUMNS: StreamColumn[] = [
  { key: "ts", header: "T", width: "84px" },
  { key: "rule", header: "Regla", width: "1.5fr" },
  { key: "input", header: "Entrada", width: "1.4fr" },
  { key: "output", header: "Salida", width: "1.2fr" },
  { key: "seal", header: "Registro", width: "126px", align: "right" },
];

const STREAM_ROWS: StreamRow[] = [
  {
    id: 1,
    cells: {
      ts: "11:02:41",
      rule: "CRÉDITO · LÍMITE-V7",
      input: "Solicitud #48211",
      output: "Aprobado · 80%",
      seal: <StatusPill variant="active" label="REGISTRADO" size="xs" />,
    },
  },
  {
    id: 2,
    cells: {
      ts: "11:02:39",
      rule: "DESPACHO · PRIORIDAD-V3",
      input: "Orden LOG-7740",
      output: "Ruta reasignada",
      seal: <StatusPill variant="active" label="REGISTRADO" size="xs" />,
    },
  },
  {
    id: 3,
    cells: {
      ts: "11:02:36",
      rule: "DUPLICADOS · MATCH-V5",
      input: "Factura F-90122",
      output: "Marcada duplicada",
      seal: <StatusPill variant="warning" label="REVISIÓN" size="xs" />,
    },
  },
  {
    id: 4,
    cells: {
      ts: "11:02:33",
      rule: "PAGOS · CONCILIA-V9",
      input: "Movimiento BNK-31",
      output: "Conciliado",
      seal: <StatusPill variant="active" label="REGISTRADO" size="xs" />,
    },
  },
  {
    id: 5,
    cells: {
      ts: "11:02:30",
      rule: "RIESGO · EXPOSICIÓN-V4",
      input: "Contraparte N09",
      output: "Alerta emitida",
      seal: <StatusPill variant="active" label="REGISTRADO" size="xs" />,
    },
  },
  {
    id: 6,
    cells: {
      ts: "11:02:27",
      rule: "GASTO · APROBACIÓN-V2",
      input: "OC #5521",
      output: "Escalado a humano",
      seal: <StatusPill variant="idle" label="EN ESPERA" size="xs" />,
    },
  },
];

export function AutomatizacionTrazabilidad() {
  return (
    <SectionBand
      id="automatizacion-trazabilidad"
      mode="dark"
      seamTop={{ index: "03", label: "Automatización con trazabilidad", align: "left" }}
    >
      <div
        className="pol-auto-head"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 6fr) minmax(0, 6fr)",
          gap: "5vw",
          alignItems: "end",
          marginBottom: 56,
        }}
      >
        <BlurFade>
          <Caption tone="auctoritas">§ DECISIONES AUTOMÁTICAS, CON REGISTRO</Caption>
          <Heading
            level="section"
            tone="paper"
            style={{ maxWidth: "15ch", marginTop: 20 }}
          >
            Automatizar sin perder el rastro.
          </Heading>
        </BlurFade>
        <BlurFade delay={0.1}>
          <Lede tone="mist" maxCh={48}>
            Una decisión que no se puede explicar no sirve para una empresa
            grande. En Polaris, cada decisión automática guarda su regla, qué
            entró, qué salió y quién la firmó. Se puede revisar años después.
          </Lede>
        </BlurFade>
      </div>

      {/* Pipeline de decisión */}
      <BlurFade delay={0.05}>
        <div
          className="pol-auto-pipe"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: 12,
            marginBottom: 64,
          }}
        >
          {STAGES.map((s, i) => (
            <div
              key={s.index}
              style={{ position: "relative", display: "flex" }}
            >
              <CutPanel
                tone="graphite"
                corner={i === STAGES.length - 1 ? "tr-bl" : "br"}
                notch={16}
                padding={20}
                style={{ width: "100%" }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    minHeight: 168,
                  }}
                >
                  <Caption
                    tone={i === STAGES.length - 1 ? "auctoritas" : "north"}
                    size="xs"
                  >
                    {s.index}
                  </Caption>
                  <Heading
                    level="eyebrow"
                    tone="paper"
                    style={{ fontSize: "clamp(17px, 1.6vw, 21px)" }}
                  >
                    {s.name}
                  </Heading>
                  <Body size="sm" tone="mist" maxCh={30}>
                    {s.desc}
                  </Body>
                </div>
              </CutPanel>
              {i < STAGES.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pol-auto-arrow"
                  style={{
                    position: "absolute",
                    right: -11,
                    top: "50%",
                    transform: "translateY(-50%)",
                    fontFamily: "var(--font-instrument-sans)",
                    fontSize: 18,
                    color: "var(--color-north)",
                    zIndex: 2,
                  }}
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </BlurFade>

      {/* Registro en vivo de decisiones */}
      <BlurFade delay={0.1}>
        <DataPanel
          title="REGISTRO DE DECISIONES · NO SE PUEDE ALTERAR"
          meta="FIRMADO Y ENCADENADO"
          tone="obsidian"
          padding={24}
        >
          <StreamTable
            columns={STREAM_COLUMNS}
            rows={STREAM_ROWS}
            loop
            loopInterval={2400}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginTop: 18,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "var(--data-green)",
                boxShadow: "0 0 8px color-mix(in srgb, var(--data-green) 60%, transparent)",
              }}
            />
            <Caption tone="default" size="xs">
              CADA FILA SE FIRMA Y SE ENCADENA A LA ANTERIOR · NADIE PUEDE ALTERARLA
            </Caption>
          </div>
        </DataPanel>
      </BlurFade>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 1080px) {
            .pol-auto-pipe { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
            .pol-auto-arrow { display: none !important; }
          }
          @media (max-width: 900px) {
            .pol-auto-head { grid-template-columns: minmax(0, 1fr) !important; gap: 24px !important; }
          }
          @media (max-width: 560px) {
            .pol-auto-pipe { grid-template-columns: minmax(0, 1fr) !important; }
          }
          `,
        }}
      />
    </SectionBand>
  );
}
