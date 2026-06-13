import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Pull } from "@/components/editorial/Pull";
import { Number } from "@/components/editorial/Number";
import { Caption } from "@/components/editorial/Caption";
import { Hairline } from "@/components/editorial/Hairline";
import { Body } from "@/components/editorial/Body";
import { Reveal } from "@/components/cinematic/RevealStack";

export const metadata: Metadata = {
  title: "Manifiesto · Auctoritas",
  description:
    "El Manifiesto Auctoritas de Hyperion. Documento institucional. HO-DOC-001.",
};

/**
 * Manifiesto · página tipográfica masiva.
 *
 * Single-page editorial puro al estilo Foreign Affairs / Stripe Press.
 * Pull-quote XL serif italic. Páginas separadas en momentos editoriales.
 * Nav presente pero atenuada por contexto.
 */
export default function ManifiestoPage() {
  return (
    <main
      style={{
        background: "var(--color-obsidian)",
        paddingTop: 120, // compensa nav
      }}
    >
      {/* Header del documento */}
      <Container style={{ paddingTop: "calc(var(--spacing-section) * 0.6)", paddingBottom: 80 }}>
        <Reveal>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 16 }}>
            <Caption tone="auctoritas">§ DOCUMENTO · AUCTORITAS</Caption>
            <Caption tone="default">HO-DOC-001 · 06.2026</Caption>
          </div>
          <Hairline tone="default" opacity={0.2} spacing="24px" />
        </Reveal>
      </Container>

      {/* Primer pull — el corazón del manifiesto */}
      <section
        style={{
          minHeight: "85vh",
          display: "flex",
          alignItems: "center",
          paddingTop: "var(--spacing-section-sm)",
          paddingBottom: "var(--spacing-section-sm)",
        }}
      >
        <Container>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 11fr)", gap: 48 }} className="manifiesto-row">
            <Reveal>
              <Number value="01" size="md" tone="mist" outline />
            </Reveal>
            <Reveal delay={0.2}>
              <Pull size="xl" tone="paper" maxCh={22}>
                Cuando ustedes terminen de discutir si el problema tiene
                solución, nosotros ya la habremos construido.
              </Pull>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Segundo pull — la doctrina de soberanía */}
      <section
        style={{
          minHeight: "75vh",
          display: "flex",
          alignItems: "center",
          paddingTop: "var(--spacing-section-sm)",
          paddingBottom: "var(--spacing-section-sm)",
          background: "var(--color-graphite)",
        }}
      >
        <Container>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 11fr)", gap: 48 }} className="manifiesto-row">
            <Reveal>
              <Number value="02" size="md" tone="mist" outline />
            </Reveal>
            <Reveal delay={0.2} style={{ display: "flex", flexDirection: "column", gap: 40 }}>
              <Pull size="lg" tone="paper" maxCh={28}>
                Los datos de un país tienen que quedarse en el país. Cuando lo
                que está en juego es un Estado, no hay otra opción.
              </Pull>
              <Body size="lg" tone="mist" maxCh={56}>
                Usamos nuestros propios servidores, dentro de América Latina. No
                dependemos de empresas extranjeras. Y cada decisión que toma la
                máquina queda guardada para siempre: se puede revisar quién, qué
                y cuándo.
              </Body>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Tercer pull — la doctrina de discreción */}
      <section
        style={{
          minHeight: "75vh",
          display: "flex",
          alignItems: "center",
          paddingTop: "var(--spacing-section-sm)",
          paddingBottom: "var(--spacing-section-sm)",
        }}
      >
        <Container>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 11fr)", gap: 48 }} className="manifiesto-row">
            <Reveal>
              <Number value="03" size="md" tone="mist" outline />
            </Reveal>
            <Reveal delay={0.2} style={{ display: "flex", flexDirection: "column", gap: 40 }}>
              <Pull size="lg" tone="paper" maxCh={28}>
                Saber callar no es modestia. Es parte del contrato.
              </Pull>
              <Body size="lg" tone="mist" maxCh={56}>
                No publicamos caras. No publicamos nombres. No publicamos
                perfiles de LinkedIn. Trabajamos con instituciones que necesitan
                que su proveedor sepa guardar silencio. Eso también es parte del
                producto.
              </Body>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Cierre */}
      <Container style={{ paddingTop: "var(--spacing-section)", paddingBottom: "calc(var(--spacing-section) * 0.6)" }}>
        <Reveal>
          <Hairline tone="default" opacity={0.2} spacing="40px" />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 16 }}>
            <Caption tone="auctoritas">§ FIN DEL DOCUMENTO</Caption>
            <Caption tone="default">HO-DOC-001 · AUCTORITAS · 06.2026</Caption>
          </div>
        </Reveal>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .manifiesto-row {
              grid-template-columns: 1fr !important;
              gap: 24px !important;
            }
          }
          `,
        }}
      />
    </main>
  );
}
