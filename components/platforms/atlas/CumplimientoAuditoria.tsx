/**
 * CumplimientoAuditoria — sección 03 de ATLAS (bespoke, fondo oscuro).
 *
 * Bitácora inmutable: cada acción sobre datos del Estado queda registrada,
 * sellada criptográficamente y encadenada a la anterior. Se muestra como un
 * StreamTable "vivo" (filas que entran en stagger + cursor que recorre),
 * dentro de un DataPanel, con columnas Acción / Actor / Sello / Estado.
 *
 * A la izquierda, el porqué del registro inmutable; a la derecha, la bitácora.
 * Sin estado propio → componente de servidor (los hijos del kit son client).
 */

import { SectionBand } from "@/components/editorial/SectionBand";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { Hairline } from "@/components/editorial/Hairline";
import {
  DataPanel,
  StreamTable,
  StatusPill,
  type StreamColumn,
  type StreamRow,
} from "@/components/dashboard";

const MONO = "var(--font-jetbrains-mono)";

const COLUMNS: StreamColumn[] = [
  { key: "ts", header: "Hora", width: "84px" },
  { key: "action", header: "Acción", width: "1.7fr" },
  { key: "actor", header: "Actor", width: "1.2fr" },
  { key: "seal", header: "Sello", width: "118px" },
  { key: "status", header: "Estado", width: "128px", align: "right" },
];

/** Hash mono corto, sólo presentación (sello del bloque). */
function seal(hex: string) {
  return (
    <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.04em", color: "var(--color-north)" }}>
      {hex}
    </span>
  );
}

const ROWS: StreamRow[] = [
  {
    id: 1,
    cells: {
      ts: "09:42:11",
      action: "Actualización catastral · lote 4471",
      actor: "svc-ingesta · CAT",
      seal: seal("0x9f3a…c1"),
      status: <StatusPill variant="active" label="SELLADO" size="xs" />,
    },
  },
  {
    id: 2,
    cells: {
      ts: "09:42:03",
      action: "Consulta padrón electoral · zona 12",
      actor: "j.morales · RNEC",
      seal: seal("0x71be…0d"),
      status: <StatusPill variant="active" label="SELLADO" size="xs" />,
    },
  },
  {
    id: 3,
    cells: {
      ts: "09:41:55",
      action: "Cruce identidad · registro civil",
      actor: "svc-resolver · RC",
      seal: seal("0x2c40…7a"),
      status: <StatusPill variant="active" label="VERIFICADO" size="xs" />,
    },
  },
  {
    id: 4,
    cells: {
      ts: "09:41:40",
      action: "Exportación reporte RNBD",
      actor: "a.duarte · MIN",
      seal: seal("0xe118…b9"),
      status: <StatusPill variant="warning" label="EN REVISIÓN" size="xs" />,
    },
  },
  {
    id: 5,
    cells: {
      ts: "09:41:22",
      action: "Revocación de consentimiento · 1 titular",
      actor: "habeas-data · auto",
      seal: seal("0x5da7…3f"),
      status: <StatusPill variant="active" label="APLICADO" size="xs" />,
    },
  },
  {
    id: 6,
    cells: {
      ts: "09:41:05",
      action: "Acceso negado · permiso insuficiente",
      actor: "r.salas · DIAN",
      seal: seal("0x88f2…12"),
      status: <StatusPill variant="error" label="BLOQUEADO" size="xs" />,
    },
  },
  {
    id: 7,
    cells: {
      ts: "09:40:48",
      action: "Sincronía afiliación salud · región 3",
      actor: "svc-sync · SAL",
      seal: seal("0x3b91…aa"),
      status: <StatusPill variant="active" label="SELLADO" size="xs" />,
    },
  },
  {
    id: 8,
    cells: {
      ts: "09:40:30",
      action: "Copia de seguridad · cierre de turno",
      actor: "scheduler · auto",
      seal: seal("0xff0c…e4"),
      status: <StatusPill variant="idle" label="ARCHIVADO" size="xs" />,
    },
  },
];

export function CumplimientoAuditoria() {
  return (
    <SectionBand
      id="cumplimiento-auditoria"
      mode="dark"
      seamTop={{ index: "03", label: "Cumplimiento y auditoría", align: "left", inset: 12 }}
    >
      <div
        className="atlas-audit-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 4fr) minmax(0, 8fr)",
          gap: "5vw",
          alignItems: "start",
        }}
      >
        {/* Columna explicativa */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Caption tone="auctoritas">§ 03 · TODO QUEDA REGISTRADO</Caption>
          <Heading level="section" tone="paper" style={{ fontSize: "clamp(36px, 5vw, 64px)" }}>
            Quién, qué y cuándo. Para siempre.
          </Heading>
          <Lede tone="paper" maxCh={36}>
            Si una decisión no se puede revisar después, no debería poder tomarse.
          </Lede>
          <Body size="base" tone="mist" maxCh={52}>
            Cada acción sobre los datos del Estado —una consulta, un cambio, una
            descarga, una baja— se anota en un registro que nadie puede alterar
            después. No se puede editar: cada anotación queda sellada y unida a la
            anterior, como los eslabones de una cadena.
          </Body>
          <Body size="base" tone="mist" maxCh={52}>
            Si alguien intentara cambiar el pasado, el sello deja de cuadrar y el
            sistema lo avisa. Así, la revisión es una prueba, no una promesa.
          </Body>

          <Hairline tone="default" opacity={0.16} spacing="6px" />

          {/* Sellos del encadenamiento */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { k: "Tipo de sello", v: "SHA-256 encadenado" },
              { k: "Bloque actual", v: "#4 471 902" },
              { k: "Se guarda por ley", v: "10 años · RNBD" },
            ].map((row) => (
              <div
                key={row.k}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16 }}
              >
                <Caption tone="default" size="xs" uppercase={false}>
                  {row.k}
                </Caption>
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 12,
                    letterSpacing: "0.06em",
                    color: "var(--color-paper)",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {row.v}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bitácora en vivo */}
        <DataPanel
          title="ATLAS · REGISTRO DE AUDITORÍA"
          meta="EN VIVO"
          tone="obsidian"
          padding={20}
        >
          <StreamTable columns={COLUMNS} rows={ROWS} loop loopInterval={2400} />
          <Caption
            tone="default"
            size="xs"
            as="p"
            uppercase={false}
            style={{ marginTop: 16, lineHeight: 1.6, maxWidth: "60ch" }}
          >
            Cada fila lleva su sello; el sello de cada bloque incluye el del
            anterior. Cambiar una sola entrada rompería toda la cadena.
          </Caption>
        </DataPanel>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .atlas-audit-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          }
          `,
        }}
      />
    </SectionBand>
  );
}
