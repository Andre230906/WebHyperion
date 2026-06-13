import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Lede } from "@/components/editorial/Lede";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { Number } from "@/components/editorial/Number";
import { Pull } from "@/components/editorial/Pull";
import { Hairline } from "@/components/editorial/Hairline";
import { MagneticLink } from "@/components/cinematic/MagneticLink";
import { Reveal, RevealGroup, RevealItem } from "@/components/cinematic/RevealStack";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { Timeline } from "@/components/editorial/Timeline";
import { CONTACT_MAILTO, SITE } from "@/lib/content/site";

const TIMELINE_EVENTS = [
  {
    year: "MMXXIII",
    label: "Fundación",
    detail: "Bucaramanga · primer equipo técnico",
  },
  {
    year: "MMXXIV",
    label: "Primera operación electoral",
    detail: "224 mil llamadas con IA · 95% de acierto en las proyecciones",
    highlight: true,
  },
  {
    year: "MMXXV",
    label: "Llegamos a más países",
    detail: "Operando en Colombia, México, Perú y Argentina",
  },
  {
    year: "MMXXVI",
    label: "Hoy",
    detail: "5 modelos de IA propios · 60+ servidores · 12+ GPUs",
    highlight: true,
  },
];

export const metadata: Metadata = {
  title: "Compañía",
  description:
    "Hyperion · Equipo, cómputo soberano y capacidades operativas. Bucaramanga, Colombia.",
};

const CAPACIDADES = [
  { i: "01", n: "Equipos de agentes de IA", d: "Varios programas de IA que trabajan juntos como un equipo: cada uno con su tarea, comparten lo que aprenden y un coordinador propio los dirige." },
  { i: "02", n: "Llamadas con voz de IA", d: "Centros de llamadas atendidos por IA, con acento de la región. Hasta 50.000 llamadas a la vez. Todo se graba, se pasa a texto y se ordena por tema." },
  { i: "03", n: "Tareas repetitivas en automático", d: "Le quitamos a las personas el trabajo manual que se repite todos los días. Cada acción que hace la máquina queda registrada y no se puede alterar." },
  { i: "04", n: "Modelos de IA propios", d: "Cinco modelos de lenguaje (las IA que leen y escriben texto) entrenados con datos de América Latina. Hechos aquí, no traducidos ni genéricos." },
  { i: "05", n: "Lectura automática de documentos", d: "La IA lee sola actas, formularios escaneados y documentos legales. Hasta mil documentos por minuto." },
  { i: "06", n: "Mapas de datos enormes", d: "Cinco millones de datos conectados por treinta millones de relaciones. Es la base que une toda la información en un solo lugar." },
  { i: "07", n: "Sistemas hechos a la medida", d: "Creamos los programas de ventas, de clientes y de gestión que cada institución necesita, con tecnología moderna, para operaciones críticas que los productos de siempre no resuelven bien." },
  { i: "08", n: "Datos separados por institución", d: "Cada institución guarda sus datos en compartimentos aparte, separados desde la raíz. La información de una nunca se mezcla con la de otra." },
  { i: "09", n: "Simulación de escenarios", d: "Probamos cien mil escenarios posibles —de una elección o de un negocio— en una hora, para ver qué puede pasar. Y podemos llegar a cincuenta y siete millones." },
];

const INFRA_ROWS = [
  { k: "Región primaria", v: "GRU1 · São Paulo, Brasil" },
  { k: "Regiones secundarias", v: "SCL1 · Santiago de Chile · BOG1 · Bogotá" },
  { k: "GPUs activas", v: "12+ A100 / H100 / RTX dedicadas" },
  { k: "Modelos propietarios", v: "5 LLMs fine-tuned LATAM" },
  { k: "RAM agregada", v: "2.4 TB en cluster operacional" },
  { k: "Storage encriptado", v: "180 TB · AES-256" },
  { k: "Bandwidth", v: "10 Gbps simétricos · multi-carrier" },
  { k: "Uptime (12M)", v: "99.97% medido · 99.95% comprometido" },
  { k: "Encripción en tránsito", v: "TLS 1.3 obligatorio" },
  { k: "Cumplimiento", v: "Ley 1581 · RNBD · ISO 27001" },
];

export default function CompaniaPage() {
  return (
    <main style={{ paddingTop: 64 }}>
      {/* HERO */}
      <section
        style={{
          background: "var(--color-obsidian)",
          paddingTop: "calc(var(--spacing-section) * 0.7)",
          paddingBottom: "var(--spacing-section-sm)",
        }}
      >
        <Container>
          <Reveal style={{ display: "flex", alignItems: "baseline", gap: 20, marginBottom: 56 }}>
            <Number value="07" size="md" tone="auctoritas" outline />
            <Caption tone="auctoritas">§ COMPAÑÍA · HYPERION</Caption>
          </Reveal>
          <Reveal delay={0.1} style={{ marginBottom: 40 }}>
            <Heading level="hero" tone="paper">
              Una empresa de software,
              <br />
              hecha con la disciplina
              <br />
              de una institución.
            </Heading>
          </Reveal>
          <Reveal delay={0.2}>
            <Lede tone="paper" maxCh={44}>
              Trabajamos desde {SITE.city}, Colombia, con nuestros propios
              servidores repartidos por América Latina.
            </Lede>
          </Reveal>
        </Container>
      </section>

      {/* SECCIÓN TIMELINE */}
      <section
        style={{
          background: "var(--color-obsidian)",
          paddingTop: "var(--spacing-section)",
          paddingBottom: "var(--spacing-section)",
          borderTop: "1px solid var(--panel-border)",
        }}
      >
        <Container>
          <BlurFade
            style={{
              marginBottom: 56,
              display: "flex",
              alignItems: "baseline",
              gap: 20,
            }}
          >
            <Number value="//" size="md" tone="mist" outline />
            <Caption tone="auctoritas">§ TRAYECTORIA</Caption>
          </BlurFade>
          <BlurFade delay={0.15} style={{ marginBottom: 48 }}>
            <Heading level="section" tone="paper" style={{ maxWidth: "24ch" }}>
              Tres años trabajando. Cuatro momentos que marcaron el camino.
            </Heading>
          </BlurFade>
          <Timeline events={TIMELINE_EVENTS} />
        </Container>
      </section>

      {/* SECCIÓN EQUIPO */}
      <section
        id="equipo"
        style={{
          position: "relative",
          background: "var(--color-graphite)",
          paddingTop: "var(--spacing-section)",
          paddingBottom: "var(--spacing-section)",
          borderTop: "1px solid var(--panel-border)",
          overflow: "hidden",
        }}
      >
        <div aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
          <Image
            src="/images/siluetas.jpg"
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: "cover", opacity: 0.18 }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(20,21,26,0.85) 0%, rgba(20,21,26,0.92) 100%)",
            }}
          />
        </div>

        <Container style={{ position: "relative", zIndex: 1 }}>
          <Reveal style={{ marginBottom: 64, display: "flex", alignItems: "baseline", gap: 20 }}>
            <Number value="//" size="md" tone="mist" outline />
            <Caption tone="auctoritas">§ EQUIPO</Caption>
          </Reveal>

          <div
            className="comp-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 6fr) minmax(0, 6fr)",
              gap: "6vw",
              alignItems: "end",
            }}
          >
            <Reveal>
              <Heading level="section" tone="paper">
                Un equipo de muchas disciplinas que trabaja sin poner su nombre.
              </Heading>
            </Reveal>
            <Reveal delay={0.15} style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <Body size="lg" tone="paper" maxCh={56}>
                Matemáticos expertos en estadística. Ingenieros que han
                construido sistemas tan seguros como los de un banco. Científicos
                de datos que saben conectar información y manejar agentes de IA. Y
                politólogos que entienden a fondo la realidad de América Latina.
              </Body>
              <Body size="base" tone="mist" maxCh={62}>
                No publicamos nombres, ni caras, ni perfiles de LinkedIn.
                Trabajamos con clientes que necesitan que su proveedor sepa
                guardar silencio.
              </Body>
              <Hairline tone="default" opacity={0.2} spacing="16px" />
              <Pull size="md" tone="auctoritas" maxCh={30}>
                Saber callar es parte del producto.
              </Pull>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* SECCIÓN CÓMPUTO SOBERANO */}
      <section
        id="soberano"
        style={{
          background: "var(--color-obsidian)",
          paddingTop: "var(--spacing-section)",
          paddingBottom: "var(--spacing-section)",
          borderTop: "1px solid var(--panel-border)",
        }}
      >
        <Container>
          <Reveal style={{ marginBottom: 64, display: "flex", alignItems: "baseline", gap: 20 }}>
            <Number value="//" size="md" tone="mist" outline />
            <Caption tone="auctoritas">§ CÓMPUTO SOBERANO</Caption>
          </Reveal>

          <Reveal style={{ marginBottom: 64 }}>
            <Heading level="section" tone="paper">
              Servidores propios. <br />
              Revisados cada año.
            </Heading>
          </Reveal>

          {/* Tabla técnica institucional */}
          <Reveal delay={0.15}>
            <div
              style={{
                border: "1px solid var(--hairline-strong)",
                background: "rgba(20,21,26,0.5)",
              }}
            >
              <div
                style={{
                  padding: "18px 28px",
                  borderBottom: "1px solid var(--hairline-strong)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Caption tone="auctoritas">DOSIER · INFRAESTRUCTURA</Caption>
                <Caption tone="default">v2026.Q2 · AUDITADO · KPMG</Caption>
              </div>

              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {INFRA_ROWS.map((r, idx) => (
                  <li
                    key={r.k}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(200px, 260px) 1fr",
                      gap: 24,
                      alignItems: "baseline",
                      padding: "18px 28px",
                      borderBottom:
                        idx === INFRA_ROWS.length - 1
                          ? "none"
                          : "1px solid rgba(105,107,111,0.15)",
                    }}
                  >
                    <Caption tone="default" size="xs" style={{ letterSpacing: "0.16em" }}>
                      {r.k}
                    </Caption>
                    <span
                      style={{
                        fontFamily: "var(--font-instrument-sans)",
                        fontSize: 15,
                        color: "var(--color-paper)",
                        fontWeight: 500,
                        letterSpacing: "-0.005em",
                      }}
                    >
                      {r.v}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* SECCIÓN CAPACIDADES */}
      <section
        id="capacidades"
        style={{
          background: "var(--color-obsidian)",
          paddingTop: "var(--spacing-section)",
          paddingBottom: "var(--spacing-section)",
          borderTop: "1px solid var(--panel-border)",
        }}
      >
        <Container>
          <Reveal style={{ marginBottom: 64, display: "flex", alignItems: "baseline", gap: 20 }}>
            <Number value="//" size="md" tone="mist" outline />
            <Caption tone="auctoritas">§ CAPACIDADES OPERATIVAS</Caption>
          </Reveal>

          <Reveal style={{ marginBottom: 80 }}>
            <Heading level="section" tone="paper">
              Nueve cosas que sabemos hacer. Una sola plataforma.
            </Heading>
          </Reveal>

          <RevealGroup
            stagger={0.08}
            className="cap-grid-comp"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              borderTop: "1px solid var(--panel-border)",
            }}
          >
            {CAPACIDADES.map((c) => (
              <RevealItem
                key={c.i}
                style={{
                  padding: "32px 28px",
                  borderBottom: "1px solid var(--panel-border)",
                  borderRight: "1px solid var(--panel-border)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  minHeight: 260,
                }}
              >
                <Number value={c.i} size="md" tone="mist" outline />
                <Heading level="sub" tone="paper" style={{ fontSize: "clamp(20px, 1.8vw, 26px)" }}>
                  {c.n}
                </Heading>
                <Body size="sm" tone="mist" maxCh={42}>
                  {c.d}
                </Body>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* CIERRE */}
      <section
        style={{
          background: "var(--color-obsidian)",
          paddingTop: "var(--spacing-section)",
          paddingBottom: "var(--spacing-section)",
          textAlign: "center",
          borderTop: "1px solid var(--panel-border)",
        }}
      >
        <Container>
          <Reveal
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 40,
            }}
          >
            <Caption tone="auctoritas">§ CONTACTO</Caption>
            <Heading level="section" tone="paper" style={{ maxWidth: "22ch" }}>
              {SITE.city}, {SITE.country}.<br />
              MMXXIII.
            </Heading>
            <MagneticLink
              href={CONTACT_MAILTO}
              tone="paper"
              size="lg"
              aria-label="Iniciar conversación con Hyperion"
            >
              Iniciar conversación
            </MagneticLink>
          </Reveal>
        </Container>
      </section>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .comp-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
            .cap-grid-comp { grid-template-columns: repeat(2, 1fr) !important; }
          }
          @media (max-width: 540px) {
            .cap-grid-comp { grid-template-columns: 1fr !important; }
          }
          `,
        }}
      />
    </main>
  );
}
