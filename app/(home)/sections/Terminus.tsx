/**
 * Terminus · Sección 06
 *
 * Cierre cinematográfico. 80vh centrada.
 *   - Number 06 outline arriba
 *   - Caption auctoritas
 *   - Headline ENORME tipo Hermès: "Auctoritas se gana. No se reclama."
 *   - MagneticLink "Iniciar conversación"
 *   - Sin CTA gritón. Sin status dots. Sin pulsos.
 *   - Vignette inferior pronunciada para que se sienta el final.
 */

import { Container } from "@/components/ui/Container";
import { Caption } from "@/components/editorial/Caption";
import { Number } from "@/components/editorial/Number";
import { Pull } from "@/components/editorial/Pull";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { MagneticLink } from "@/components/cinematic/MagneticLink";
import { Reveal } from "@/components/cinematic/RevealStack";
import { CONTACT_MAILTO } from "@/lib/content/site";

export function Terminus() {
  return (
    <section
      id="terminus"
      style={{
        position: "relative",
        minHeight: "80vh",
        background: "var(--color-obsidian)",
        paddingTop: "calc(var(--spacing-section) * 1.2)",
        paddingBottom: "calc(var(--spacing-section) * 1.2)",
        display: "flex",
        alignItems: "center",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Vignette ambiental */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(184,146,74,0.04) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {/* Costura de cierre — sangrado simétrico (lados largos) para el final */}
      <SectionSeam
        index="06"
        label="Terminus · Hyperion"
        align="left"
        inset={14}
        tone="auctoritas"
        style={{
          position: "absolute",
          top: "var(--spacing-section)",
          left: 0,
          right: 0,
          zIndex: 1,
        }}
      />

      <Container style={{ position: "relative", zIndex: 1 }}>
        <Reveal
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 48,
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <Number value="06" size="md" tone="auctoritas" outline />
            <Caption tone="auctoritas">§ TERMINUS</Caption>
          </div>

          {/* Headline gigante editorial — pull-quote XL */}
          <Pull size="xl" tone="paper" maxCh={20}>
            La autoridad se gana.
            <br />
            No se reclama.
          </Pull>

          <Caption tone="default" style={{ maxWidth: "50ch", lineHeight: 1.7, textTransform: "none", letterSpacing: "0.04em", fontSize: 13 }}>
            No entregamos informes: entregamos sistemas funcionando, dentro del
            país y con cada decisión registrada. Si su institución necesita eso,
            hablemos. Escribimos directamente, sin formularios.
          </Caption>

          <div style={{ marginTop: 32 }}>
            <MagneticLink
              href={CONTACT_MAILTO}
              tone="paper"
              size="lg"
              aria-label="Iniciar conversación institucional con Hyperion por correo"
            >
              Iniciar conversación
            </MagneticLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
