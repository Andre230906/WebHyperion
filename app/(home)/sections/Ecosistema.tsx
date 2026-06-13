/**
 * Ecosistema — qué integramos y por qué importa.
 *
 * Sección oscura que explica, en lenguaje simple, las fuentes
 * institucionales que Hyperion conecta para construir la ontología viva
 * (VALUE.como). Usa AccordionRows para que cada fuente se explique sola al
 * abrirla, y un bloque de RedactedCard "casos en operación [CONFIDENCIAL]"
 * que prueba —sin revelar— que ya está funcionando.
 *
 * Costura asimétrica arriba (SectionSeam vía SectionBand). Mobile: stack.
 *
 * El AccordionRows es cliente; esta sección puede ser de servidor (solo
 * compone y pasa datos), así que no lleva "use client".
 */

import { SectionBand } from "@/components/editorial/SectionBand";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { Number } from "@/components/editorial/Number";
import { AccordionRows, type AccordionItem } from "@/components/editorial/AccordionRows";
import { RedactedCard } from "@/components/editorial/RedactedCard";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { VALUE } from "@/lib/content/voice";

/**
 * Fuentes institucionales LatAm. Cada explicación es deliberadamente simple:
 * qué es y qué se conecta. Nada de jerga.
 */
const FUENTES: AccordionItem[] = [
  {
    id: "catastro",
    name: "Catastro y territorio",
    tag: "TERRITORIO",
    body: "Predios, límites, uso del suelo y valor de cada lote. Lo conectamos para que cada decisión sepa exactamente dónde ocurre y sobre qué terreno: planeación, impuestos, obras y riesgo, sobre un mismo mapa.",
  },
  {
    id: "registraduria",
    name: "Registraduría / identidad civil",
    tag: "IDENTIDAD",
    body: "El registro de personas: quién es quién, sin duplicados ni homónimos. Es la base para que un trámite, un subsidio o una alerta lleguen a la persona correcta y queden auditados.",
  },
  {
    id: "core-bancario",
    name: "Core bancario y financiero",
    tag: "FINANZAS",
    body: "Cuentas, pagos y movimientos del sistema financiero. Conectarlo permite cruzar identidad y territorio con flujos de dinero para detectar fraude, formalizar economía y dirigir recursos con trazabilidad.",
  },
  {
    id: "telco",
    name: "Telco y telecom",
    tag: "REDES",
    body: "Cobertura, tráfico y señales de las redes de telecomunicaciones. Aporta el pulso en tiempo real del territorio: dónde hay gente, dónde falla el servicio y cómo se mueve la población.",
  },
  {
    id: "nube-soberana",
    name: "Nube en el país y servidores propios",
    tag: "CÓMPUTO",
    body: "Servidores en territorio nacional, propios o en nube soberana. Todo corre aquí: los datos críticos no salen del país y cada operación queda registrada bajo control de la institución.",
  },
  {
    id: "legados-erp",
    name: "Sistemas legados / ERP del Estado",
    tag: "LEGADO",
    body: "Los sistemas viejos que ya operan: ERP, bases de datos y aplicaciones del Estado que nadie va a apagar. Nos conectamos a ellos sin reemplazarlos, para sumar su información a la ontología.",
  },
];

/** Casos en operación — clasificados. El sello prueba sin revelar. */
const CASOS: { title: string }[] = [
  { title: "[CONFIDENCIAL]" },
  { title: "[CLASIFICADO]" },
  { title: "[CONFIDENCIAL]" },
];

export function Ecosistema() {
  return (
    <SectionBand
      id="ecosistema"
      mode="dark"
      seamTop={{
        label: "Qué integramos",
        index: "06",
        align: "right",
        inset: 10,
        tone: "auctoritas",
      }}
    >
      {/* Encabezado: qué integramos y por qué importa */}
      <BlurFade
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 24,
          maxWidth: "72ch",
          marginBottom: 64,
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <Number value="06" size="md" tone="auctoritas" outline />
          <Caption tone="auctoritas">§ ECOSISTEMA · QUÉ CONECTAMOS</Caption>
        </div>

        <Heading level="section" tone="paper" style={{ maxWidth: "20ch" }}>
          Nos conectamos a lo que ya existe.
        </Heading>

        <Body size="lg" tone="mist" maxCh={68}>
          {VALUE.como}
        </Body>

        <Body size="base" tone="mist" maxCh={68}>
          No pedimos que cambien sus sistemas. Nos conectamos a las fuentes de
          datos de la región y las juntamos en un solo mapa donde todo queda
          conectado. Esto es lo que conectamos y por qué importa.
        </Body>
      </BlurFade>

      {/* Filas expandibles: cada fuente se explica sola */}
      <BlurFade delay={0.1}>
        <AccordionRows items={FUENTES} />
      </BlurFade>

      {/* Casos en operación — clasificados */}
      <div style={{ marginTop: 96 }}>
        <BlurFade
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            maxWidth: "62ch",
            marginBottom: 36,
          }}
        >
          <Caption tone="archive">§ CASOS EN OPERACIÓN · [CONFIDENCIAL]</Caption>
          <Body size="base" tone="mist" maxCh={64}>
            Ya está funcionando en producción. Por acuerdos de
            confidencialidad no mostramos los detalles: el expediente está, los
            datos van tapados.
          </Body>
        </BlurFade>

        <div
          className="ecosistema-casos"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 20,
          }}
        >
          {CASOS.map((caso, i) => (
            <BlurFade key={i} delay={0.08 * i} subtle>
              <RedactedCard
                title={caso.title}
                tone={i === 1 ? "obsidian" : "graphite"}
              />
            </BlurFade>
          ))}
        </div>
      </div>

      {/* Mobile: las tarjetas de casos pasan a una sola columna (stack) */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .ecosistema-casos { grid-template-columns: 1fr !important; }
          }
          `,
        }}
      />
    </SectionBand>
  );
}
