"use client";

/**
 * PlatformShell — wrapper compartido para todas las páginas de plataforma.
 *
 * Client component: usa handlers de hover (onMouseEnter/Leave) en el back-link
 * y el cierre. En modo bespoke las páginas de producto son server components,
 * así que PlatformShell debe declararse cliente explícitamente.
 *
 * Estructura común:
 *   01. Hero institucional (Number + Caption + Heading hero + Lede)
 *   02. {centerpiece único} — children
 *   03. Descripción densa (Body editorial × 2 párrafos + audiencia)
 *   04. Capacidades específicas del producto en formato editorial
 *   05. Cierre + CTA único de vuelta a contacto
 *
 * Cada plataforma sólo define el centerpiece. El resto es idéntico para
 * mantener coherencia institucional.
 */

import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { Number } from "@/components/editorial/Number";
import { Hairline } from "@/components/editorial/Hairline";
import { MagneticLink } from "@/components/cinematic/MagneticLink";
import { Reveal, RevealGroup, RevealItem } from "@/components/cinematic/RevealStack";
import { type Platform } from "@/lib/content/platforms";
import { CONTACT_MAILTO, SITE } from "@/lib/content/site";

/**
 * Mapa slug → portada del producto (16:9, oscuras, espacio negativo arriba).
 * Si una plataforma no tiene cover propio, cae a la de la Ontología.
 */
const COVER_BY_SLUG: Record<string, string> = {
  ontologia: "/images/cover-ontologia.jpg",
  atlas: "/images/cover-atlas.jpg",
  polaris: "/images/cover-polaris.jpg",
  "victoria-os": "/images/cover-victoria.jpg",
};
const DEFAULT_COVER = "/images/cover-ontologia.jpg";

interface PlatformShellProps {
  platform: Platform;
  /** Índice del producto (00-03) para el Number editorial. */
  index: number;
  /** El centerpiece único de cada plataforma (o, en bespoke, todo el cuerpo). */
  children: React.ReactNode;
  /**
   * bespoke: el producto compone SUS propias secciones (children se renderiza
   * tal cual, sin el panel graphite ni la descripción/capacidades genéricas).
   * Se conservan la portada imponente y el cierre.
   */
  bespoke?: boolean;
}

export function PlatformShell({ platform, index, children, bespoke = false }: PlatformShellProps) {
  // Portada del producto; default Ontología si no hay cover específico.
  const cover = COVER_BY_SLUG[platform.slug] ?? DEFAULT_COVER;

  return (
    <main style={{ paddingTop: 64 /* compensa nav */ }}>
      {/* 01. HERO INSTITUCIONAL — PORTADA IMPONENTE (estilo ShipOS) */}
      <section
        className="ps-hero"
        style={{
          position: "relative",
          width: "100%",
          height: "88vh",
          minHeight: 520,
          background: "var(--color-obsidian)",
          overflow: "hidden",
        }}
      >
        {/* Cover full-bleed del producto */}
        <Image
          src={cover}
          alt={`Portada institucional de ${platform.name}`}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />

        {/* Overlay gradiente oscuro: oscurece arriba/abajo para que respiren los textos */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(10,9,8,0.62) 0%, rgba(10,9,8,0.12) 36%, rgba(10,9,8,0.40) 64%, rgba(10,9,8,0.86) 100%)",
          }}
        />
        {/* Vignette radial: enfoca el centro y sella los bordes */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(125% 95% at 50% 32%, transparent 38%, rgba(10,9,8,0.55) 100%)",
          }}
        />

        {/* Contenido superpuesto: esquinas mono + nombre gigante abajo */}
        <Container
          style={{
            position: "relative",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            paddingTop: 32,
            paddingBottom: 40,
          }}
        >
          {/* Zona superior: izq (volver + kicker) · der (coords/estado) */}
          <div
            className="ps-hero-top"
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
              {/* Botón volver discreto */}
              <Link
                href="/#plataformas"
                style={{
                  fontFamily: "var(--font-instrument-sans)",
                  fontSize: 13,
                  color: "var(--color-mist)",
                  transition: "color 250ms cubic-bezier(0.2,0.85,0.25,1)",
                  width: "fit-content",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--color-paper)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--color-mist)";
                }}
              >
                ← Plataformas
              </Link>
              {/* Esquina superior izquierda: kicker */}
              <Caption tone="auctoritas">{platform.kicker}</Caption>
            </div>

            {/* Esquina superior derecha: coordenadas + estado */}
            <div
              className="ps-hero-coords"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                textAlign: "right",
                flexShrink: 0,
              }}
            >
              <Caption tone="paper" size="xs">
                {SITE.coordinates}
              </Caption>
              <Caption tone="default" size="xs">
                {`0${index + 1}`} · EN OPERACIÓN
              </Caption>
            </div>
          </div>

          {/* Zona inferior: nombre gigante (izq) · scroll cue (der) */}
          <div
            className="ps-hero-bottom"
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <Reveal style={{ minWidth: 0 }}>
              <Heading
                level="hero"
                tone="paper"
                className="ps-hero-name"
                style={{
                  fontSize: "clamp(40px, 11vw, 140px)",
                  lineHeight: 0.94,
                  overflowWrap: "break-word",
                  textShadow: "0 2px 40px rgba(10,9,8,0.55)",
                }}
              >
                {platform.name}
              </Heading>
            </Reveal>

            {/* Esquina inferior derecha: scroll cue */}
            <Caption
              tone="default"
              size="xs"
              className="ps-hero-cue"
              style={{ flexShrink: 0, whiteSpace: "nowrap" }}
            >
              Desplazar ↓
            </Caption>
          </div>
        </Container>
      </section>

      {/* 02. CUERPO. bespoke: el producto compone sus propias secciones tal
          cual. legacy: centerpiece dentro de un panel graphite. */}
      {bespoke ? (
        children
      ) : (
        <section
          style={{
            background: "var(--color-graphite)",
            borderTop: "1px solid var(--panel-border)",
            borderBottom: "1px solid var(--panel-border)",
          }}
        >
          {children}
        </section>
      )}

      {!bespoke && (
      <>
      {/* 03. DESCRIPCIÓN DENSA */}
      <section
        style={{
          background: "var(--color-obsidian)",
          paddingTop: "var(--spacing-section)",
          paddingBottom: "var(--spacing-section-sm)",
        }}
      >
        <Container>
          <div
            className="ps-desc-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 4fr) minmax(0, 8fr)",
              gap: "6vw",
              alignItems: "start",
            }}
          >
            <Reveal>
              <Caption tone="auctoritas">§ DESCRIPCIÓN</Caption>
            </Reveal>
            <Reveal delay={0.1} style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {platform.description.map((para, i) => (
                <Body key={i} size="lg" tone={i === 0 ? "paper" : "mist"} maxCh={62}>
                  {para}
                </Body>
              ))}
              <Hairline tone="default" opacity={0.18} spacing="16px" />
              <Caption tone="default">AUDIENCIA · {platform.audience.toUpperCase()}</Caption>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 04. CAPACIDADES */}
      <section
        style={{
          background: "var(--color-obsidian)",
          paddingTop: "var(--spacing-section-sm)",
          paddingBottom: "var(--spacing-section)",
        }}
      >
        <Container>
          <Reveal style={{ marginBottom: 64, display: "flex", alignItems: "baseline", gap: 20 }}>
            <Number value="//" size="md" tone="mist" outline />
            <Caption tone="auctoritas">§ CAPACIDADES</Caption>
          </Reveal>

          <RevealGroup
            stagger={0.12}
            className="ps-caps"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 0,
              borderTop: "1px solid var(--panel-border)",
            }}
          >
            {platform.capabilities.map((cap) => (
              <RevealItem
                key={cap.index}
                style={{
                  padding: "40px 32px 40px 0",
                  borderBottom: "1px solid var(--panel-border)",
                  borderRight: "1px solid var(--panel-border)",
                  paddingLeft: 32,
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                  minHeight: 240,
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                  <Number value={cap.index} size="md" tone="mist" outline />
                  <Caption tone="default" size="xs">
                    {platform.slug.toUpperCase()}·{cap.index}
                  </Caption>
                </div>
                <Heading level="sub" tone="paper" style={{ fontSize: "clamp(22px, 2.2vw, 30px)" }}>
                  {cap.name}
                </Heading>
                <Body size="base" tone="mist" maxCh={42}>
                  {cap.description}
                </Body>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>
      </>
      )}

      {/* 05. CIERRE */}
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
            <Heading level="section" tone="paper" style={{ maxWidth: "20ch" }}>
              Si tiene sentido hablar, hablamos.
            </Heading>
            <MagneticLink
              href={CONTACT_MAILTO}
              tone="paper"
              size="lg"
              aria-label={`Escribir al equipo de Hyperion sobre ${platform.name}`}
            >
              Hablar con el equipo
            </MagneticLink>
          </Reveal>
        </Container>
      </section>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .ps-desc-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
            .ps-caps { grid-template-columns: 1fr !important; }
          }
          /* Hero: reposiciona las etiquetas de esquina en pantallas estrechas */
          @media (max-width: 640px) {
            .ps-hero { height: 80vh; min-height: 460px; }
            .ps-hero-top { flex-direction: column; gap: 18px; }
            .ps-hero-coords { text-align: left !important; }
            .ps-hero-cue { display: none !important; }
          }
          `,
        }}
      />
    </main>
  );
}
