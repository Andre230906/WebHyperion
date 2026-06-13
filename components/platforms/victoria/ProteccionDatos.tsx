/**
 * ProteccionDatos — protección de datos y soberanía de la campaña.
 *
 * Banda clara con paneles de esquina cortada (CutPanel) y copy directo: los
 * datos de la campaña están protegidos, cifrados, trazados y en territorio. La
 * discreción es parte del producto, no un añadido.
 *
 * Sin estado → puede ser componente de servidor; los hijos animados (BlurFade)
 * son los únicos client components.
 */

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { CutPanel } from "@/components/editorial/CutPanel";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { BlurFade } from "@/components/cinematic/BlurFade";

type Corner = "tl" | "tr" | "bl" | "br";

interface Principio {
  num: string;
  corner: Corner;
  titulo: string;
  cuerpo: string;
}

const PRINCIPIOS: Principio[] = [
  {
    num: "01",
    corner: "tl",
    titulo: "Los datos no salen del país",
    cuerpo:
      "Toda la operación corre en servidores propios dentro del país (eso es el cómputo soberano). La información estratégica de la campaña no viaja a servidores extranjeros: se queda donde la ley y la confianza lo exigen.",
  },
  {
    num: "02",
    corner: "tr",
    titulo: "Todo cifrado, de punta a punta",
    cuerpo:
      "Cada dato va cifrado —codificado para que nadie ajeno lo lea— mientras viaja y mientras está guardado. El acceso se da por rol y solo a quien lo necesita, nunca a todos. Aunque alguien viera dónde está guardado, no entendería nada sin las llaves correctas.",
  },
  {
    num: "03",
    corner: "bl",
    titulo: "Cada acceso queda registrado",
    cuerpo:
      "Quién consultó qué y cuándo queda guardado en un registro firmado que no se puede borrar. Ese rastro no es opcional: es lo que permite revisar el sistema de principio a fin, en cualquier momento.",
  },
  {
    num: "04",
    corner: "br",
    titulo: "Permiso y borrado",
    cuerpo:
      "Solo se contacta a quien dio su permiso, cumpliendo las reglas de protección de datos de la región. Al cerrar la campaña, los datos personales se borran según lo acordado: nada se queda sin motivo ni sin plazo.",
  },
];

export function ProteccionDatos() {
  return (
    <section
      id="proteccion-datos"
      className="section-light"
      style={{
        paddingTop: "var(--spacing-section)",
        paddingBottom: "var(--spacing-section)",
      }}
    >
      <SectionSeam index="06" label="Protección de datos" align="right" inset={7} />

      <Container style={{ marginTop: 56 }}>
        <BlurFade
          className="vic-pd-head"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 6fr) minmax(0, 5fr)",
            gap: "clamp(28px, 4vw, 72px)",
            alignItems: "end",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <Caption tone="auctoritas">§ DATOS EN EL PAÍS</Caption>
            <Heading level="section" tone="obsidian" style={{ fontSize: "clamp(32px, 4.6vw, 60px)" }}>
              La discreción es parte del producto.
            </Heading>
          </div>
          <Lede tone="obsidian" maxCh={52} style={{ paddingBottom: 6 }}>
            Una campaña maneja la información más sensible que existe. Victoria OS
            está hecho para protegerla desde el diseño, no de palabra.
          </Lede>
        </BlurFade>

        <div
          className="vic-pd-grid"
          style={{
            marginTop: 48,
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 20,
          }}
        >
          {PRINCIPIOS.map((p, i) => (
            <BlurFade key={p.num} delay={i * 0.06} subtle>
              <CutPanel tone="light" corner={p.corner} notch={22} padding={32} as="article" style={{ height: "100%" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%" }}>
                  <Caption tone="auctoritas" size="sm">
                    {p.num}
                  </Caption>
                  <Heading level="sub" tone="obsidian" style={{ fontSize: "clamp(21px, 2.4vw, 30px)" }}>
                    {p.titulo}
                  </Heading>
                  <Body size="base" tone="mist" maxCh={50}>
                    {p.cuerpo}
                  </Body>
                </div>
              </CutPanel>
            </BlurFade>
          ))}
        </div>

        <BlurFade
          subtle
          style={{
            marginTop: 48,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Caption tone="default" size="xs">
            CUMPLE LEY 1581 · HABEAS DATA · REGISTRO FIRMADO
          </Caption>
          <Heading level="sub" tone="obsidian" style={{ fontSize: "clamp(20px, 2.4vw, 30px)", maxWidth: "26ch" }}>
            Victoria OS se opera bajo contrato de confidencialidad institucional.
          </Heading>
        </BlurFade>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 860px) {
            .vic-pd-head { grid-template-columns: 1fr !important; align-items: start !important; }
            .vic-pd-grid { grid-template-columns: 1fr !important; }
          }
          `,
        }}
      />
    </section>
  );
}
