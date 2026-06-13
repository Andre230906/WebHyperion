"use client";

/**
 * TimelineCampana — centerpiece de Victoria OS.
 *
 * Línea de campaña enriquecida (T-90d → T0). Cada hito tiene una fase, una
 * narrativa institucional amplia, un estado y un panel de métricas por hito
 * (contacto por voz, mensajería, cobertura territorial, simulaciones y
 * dosieres). Una pista superior muestra el avance acumulado de la operación
 * con relleno hasta el hito seleccionado; debajo, un sparkline traza el
 * escalado de contacto a lo largo de toda la campaña.
 *
 * Atmósfera nocturna 03:47 — la sala nunca duerme en la recta final.
 * Interacción: hover/clic sobre un hito lo selecciona.
 */

import { useId, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { Hairline } from "@/components/editorial/Hairline";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { StatusPill } from "@/components/dashboard/StatusPill";
import { Sparkline } from "@/components/dashboard/Sparkline";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { type StatusVariant } from "@/components/dashboard/tokens";
import { easeCine } from "@/lib/motion";

/** Volt para texto pequeño: variante clara que pasa AA sobre obsidian. */
const VOLT_TEXT = "#6ba4ff";

interface Hito {
  t: string;
  fase: string;
  titulo: string;
  estado: StatusVariant;
  estadoLabel: string;
  descripcion: string;
  /** Intensidad 0-100 de la operación en ese hito (pista + sparkline). */
  intensidad: number;
  metricas: {
    contactos: string;
    mensajes: string;
    cobertura: string;
    simulaciones: string;
    dosieres: string;
  };
}

const HITOS: Hito[] = [
  {
    t: "T-90d",
    fase: "Apertura",
    titulo: "Activación de la sala",
    estado: "active",
    estadoLabel: "EN MARCHA",
    descripcion:
      "Se abre la sala de campaña. Conectamos las fuentes de datos autorizadas, ajustamos las voces de IA al acento de cada zona y armamos el punto de partida del territorio. En esta fase no se contacta a nadie todavía: se trata de entender el mapa, confirmar los permisos y dejar todo registrado antes del primer mensaje.",
    intensidad: 14,
    metricas: {
      contactos: "12.000 / día",
      mensajes: "8.000 / día",
      cobertura: "18 %",
      simulaciones: "5.000",
      dosieres: "2",
    },
  },
  {
    t: "T-60d",
    fase: "Despliegue",
    titulo: "Despliegue territorial",
    estado: "active",
    estadoLabel: "EN MARCHA",
    descripcion:
      "La operación entra en el territorio. Cada región estrena su propio plan de contacto y su equipo de campo, coordinado desde la misma sala. La voz de IA empieza a escuchar a gran escala: anotamos temas, dudas y necesidades por zona para que la estrategia responda a lo que la gente realmente dice, no a lo que se supone.",
    intensidad: 38,
    metricas: {
      contactos: "24.000 / día",
      mensajes: "18.000 / día",
      cobertura: "44 %",
      simulaciones: "20.000",
      dosieres: "6",
    },
  },
  {
    t: "T-30d",
    fase: "Operación plena",
    titulo: "Operación plena",
    estado: "active",
    estadoLabel: "PICO",
    descripcion:
      "Todo el sistema corre a ritmo completo. Territorio, voz y estrategia trabajan al mismo tiempo sobre el mismo mapa de datos de la campaña. Las proyecciones se actualizan cada hora y alimentan las decisiones del día siguiente. Es la fase de mayor coordinación: el tablero de la sala muestra, en vivo, dónde concentrar el esfuerzo y dónde ya hay cobertura suficiente.",
    intensidad: 72,
    metricas: {
      contactos: "38.000 / día",
      mensajes: "42.000 / día",
      cobertura: "71 %",
      simulaciones: "60.000",
      dosieres: "12",
    },
  },
  {
    t: "T-14d",
    fase: "Cobertura máxima",
    titulo: "Cobertura máxima",
    estado: "warning",
    estadoLabel: "ALTA DEMANDA",
    descripcion:
      "Las dos últimas semanas concentran el mayor volumen de contacto de toda la campaña. El sistema prioriza las zonas con menor cobertura y refuerza la escucha en los temas que más se mueven. La sala vigila la capacidad en tiempo real para sostener la operación sin saturar a los equipos ni a la ciudadanía.",
    intensidad: 88,
    metricas: {
      contactos: "50.000 / día",
      mensajes: "62.000 / día",
      cobertura: "89 %",
      simulaciones: "100.000",
      dosieres: "18",
    },
  },
  {
    t: "T-7d",
    fase: "Cierre sereno",
    titulo: "Veda y pre-jornada",
    estado: "idle",
    estadoLabel: "MODO VEDA",
    descripcion:
      "Entra la veda. El contacto persuasivo se detiene y la operación cambia de naturaleza: pasa a logística, acreditaciones y preparación de la jornada. El sistema se mantiene encendido para verificar cobertura de testigos, rutas y materiales. La disciplina de esta fase protege la legitimidad de todo lo construido antes.",
    intensidad: 60,
    metricas: {
      contactos: "Pausa por veda",
      mensajes: "Sólo logística",
      cobertura: "94 %",
      simulaciones: "100.000 finales",
      dosieres: "20",
    },
  },
  {
    t: "T-1d",
    fase: "Vigilia",
    titulo: "Vigilia electoral",
    estado: "warning",
    estadoLabel: "VIGILIA 24H",
    descripcion:
      "La sala entra en vigilia continua. Se confirma la cobertura de testigos mesa por mesa, se prueban los canales de reporte y se ensaya el procedimiento de la jornada. Cada equipo conoce su rol y su punto de contacto. Nada se improvisa: el día de la elección es ejecución de un plan ya verificado.",
    intensidad: 76,
    metricas: {
      contactos: "Operación 24h",
      mensajes: "Sólo coordinación",
      cobertura: "98 %",
      simulaciones: "Escenarios sellados",
      dosieres: "20",
    },
  },
  {
    t: "T0",
    fase: "Jornada",
    titulo: "Jornada de elección",
    estado: "active",
    estadoLabel: "EN VIVO",
    descripcion:
      "Día de la elección. El sistema lee y digitaliza las actas solo, así los resultados se juntan rápido y con rastro de cada paso, mientras el reporte del territorio confirma la cobertura de cada mesa. La proyección se actualiza en vivo a medida que entran los datos oficiales. Todo queda registrado y se puede revisar, desde el primer reporte hasta el cierre.",
    intensidad: 100,
    metricas: {
      contactos: "Lectura de actas",
      mensajes: "Reporte territorial",
      cobertura: "100 %",
      simulaciones: "Proyección en vivo",
      dosieres: "21",
    },
  },
];

const METRIC_ROWS = [
  { key: "contactos", label: "CONTACTO · VOZ IA" },
  { key: "mensajes", label: "MENSAJERÍA" },
  { key: "cobertura", label: "COBERTURA TERRITORIAL" },
  { key: "simulaciones", label: "SIMULACIONES" },
  { key: "dosieres", label: "INFORMES ENTREGADOS" },
] as const;

const INTENSIDADES = HITOS.map((h) => h.intensidad);

export function TimelineCampana() {
  const [selected, setSelected] = useState<number>(2); // T-30d por defecto
  const uid = useId().replace(/[:]/g, "");
  const hito = HITOS[selected]!;
  const fillPct = (selected / (HITOS.length - 1)) * 100;

  return (
    <section
      id="campana-timeline"
      style={{
        background: "var(--color-obsidian)",
        paddingTop: "var(--spacing-section-sm)",
        paddingBottom: "var(--spacing-section)",
      }}
    >
      <SectionSeam index="01" label="Línea de campaña" align="left" inset={7} />

      <Container style={{ marginTop: 56 }}>
        <BlurFade
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: "32ch" }}>
            <Caption tone="auctoritas">§ OPERACIÓN ELECTORAL</Caption>
            <Heading level="section" tone="paper" style={{ fontSize: "clamp(34px, 5vw, 64px)" }}>
              De T-90 a la jornada, en una sola línea.
            </Heading>
          </div>
          <Caption tone="default" size="xs" style={{ whiteSpace: "nowrap" }}>
            03:47 · OPERACIÓN ACTIVA · {hito.t}
          </Caption>
        </BlurFade>

        <Hairline tone="default" opacity={0.16} spacing="40px" />

        {/* Pista de avance con hitos seleccionables */}
        <div style={{ position: "relative", paddingTop: 8, paddingBottom: 8 }}>
          {/* Riel base */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 28,
              height: 2,
              background:
                "linear-gradient(90deg, transparent 0%, rgba(105,107,111,0.35) 6%, rgba(105,107,111,0.35) 94%, transparent 100%)",
            }}
          />
          {/* Relleno de avance hasta el hito activo */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 0,
              top: 28,
              height: 2,
              width: `${fillPct}%`,
              background: `linear-gradient(90deg, transparent 0%, ${VOLT_TEXT} 20%, var(--color-volt) 100%)`,
              boxShadow: `0 0 12px color-mix(in srgb, var(--color-volt) 50%, transparent)`,
              transition: `width 420ms ${easeCine}`,
            }}
          />

          <div
            role="tablist"
            aria-label="Hitos de la campaña"
            style={{
              position: "relative",
              display: "grid",
              gridTemplateColumns: `repeat(${HITOS.length}, minmax(0, 1fr))`,
              gap: 8,
            }}
          >
            {HITOS.map((h, idx) => {
              const isActive = idx === selected;
              const reached = idx <= selected;
              return (
                <button
                  key={h.t}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${h.t} · ${h.titulo}`}
                  onMouseEnter={() => setSelected(idx)}
                  onFocus={() => setSelected(idx)}
                  onClick={() => setSelected(idx)}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 14,
                    cursor: "pointer",
                    background: "transparent",
                    border: "none",
                    padding: "20px 0 0",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: isActive ? 14 : 9,
                      height: isActive ? 14 : 9,
                      borderRadius: "50%",
                      background: reached ? "var(--color-volt)" : "var(--color-graphite)",
                      border: `1px solid ${reached ? VOLT_TEXT : "var(--color-mist)"}`,
                      boxShadow: isActive
                        ? `0 0 0 5px color-mix(in srgb, var(--color-volt) 16%, transparent)`
                        : "none",
                      transition: `all 250ms ${easeCine}`,
                    }}
                  />
                  <Caption tone={isActive ? "paper" : "default"} size="xs">
                    {h.t}
                  </Caption>
                  <span
                    style={{
                      fontFamily: "var(--font-instrument-sans)",
                      fontSize: 12.5,
                      fontWeight: isActive ? 500 : 400,
                      color: isActive ? "var(--color-paper)" : "var(--color-mist)",
                      letterSpacing: "-0.005em",
                      textAlign: "center",
                      lineHeight: 1.25,
                      overflowWrap: "anywhere",
                      transition: `color 250ms ${easeCine}`,
                    }}
                  >
                    {h.fase}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detalle del hito seleccionado */}
        <div
          className="vic-tl-detail"
          style={{
            marginTop: 48,
            display: "grid",
            gridTemplateColumns: "minmax(0, 5fr) minmax(0, 7fr)",
            gap: "clamp(28px, 4vw, 72px)",
            alignItems: "start",
          }}
        >
          {/* Narrativa de la fase */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
              <Caption tone="default" size="xs">
                FASE · {hito.fase.toUpperCase()}
              </Caption>
              <StatusPill variant={hito.estado} label={hito.estadoLabel} size="xs" />
            </div>
            <Heading level="sub" tone="paper" style={{ fontSize: "clamp(24px, 3vw, 38px)" }}>
              {hito.titulo}
            </Heading>
            <Body size="base" tone="mist" maxCh={52} key={`${uid}-${selected}`}>
              {hito.descripcion}
            </Body>

            {/* Sparkline de escalado de contacto a lo largo de la campaña */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginTop: 4,
                paddingTop: 20,
                borderTop: "1px solid var(--hairline)",
              }}
            >
              <Sparkline
                data={INTENSIDADES}
                width={140}
                height={34}
                color={VOLT_TEXT}
                fill
                style={{ width: 140, flexShrink: 0 }}
              />
              <Caption tone="default" size="xs" style={{ lineHeight: 1.5 }}>
                Intensidad de operación · T-90d → T0
              </Caption>
            </div>
          </div>

          {/* Métricas del hito */}
          <div
            className="vic-tl-metrics"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 0,
              borderTop: "1px solid var(--panel-border)",
              borderLeft: "1px solid var(--panel-border)",
            }}
          >
            {METRIC_ROWS.map((m) => {
              const value = hito.metricas[m.key];
              return (
                <div
                  key={m.key}
                  style={{
                    padding: "22px 24px",
                    borderRight: "1px solid var(--panel-border)",
                    borderBottom: "1px solid var(--panel-border)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    minHeight: 116,
                  }}
                >
                  <Caption tone="default" size="xs">
                    {m.label}
                  </Caption>
                  <span
                    style={{
                      fontFamily: "var(--font-instrument-sans)",
                      fontSize: "clamp(20px, 2vw, 28px)",
                      fontWeight: 500,
                      color: "var(--color-paper)",
                      letterSpacing: "-0.02em",
                      lineHeight: 1.15,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .vic-tl-detail { grid-template-columns: 1fr !important; }
          }
          @media (max-width: 560px) {
            .vic-tl-metrics { grid-template-columns: 1fr !important; }
          }
          `,
        }}
      />
    </section>
  );
}
