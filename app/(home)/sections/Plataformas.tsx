"use client";

/**
 * Plataformas v5 · Palantir Pass — personalidad "ÍNDICE / REGISTRO".
 *
 * Se lee como el índice de un registro institucional: costuras asimétricas
 * (SectionSeam) que abren y cierran el listado, y FILAS de tipografía gigante
 * (una por plataforma) numeradas como entradas de un catálogo.
 *   - numeración mono `/01`..`/04`
 *   - nombre gigante Instrument Sans (clamp agresivo)
 *   - LETRA watermark gigante translúcida detrás de cada fila
 *   - una línea CLARA por plataforma (qué hace, sin jerga) que se revela en hover
 *   - flecha → + acento volt que crece a la izquierda
 *   - link a `/plataformas/[slug]`, hairline entre filas
 *
 * Variante secundaria: el BENTO grid asimétrico del v2 se conserva bajo un
 * toggle (ÍNDICE / MOSAICO). No se borra: solo deja de ser el default.
 *
 * Mobile-first: la fila colapsa a stack (número + nombre + línea) con clamp;
 * el watermark se atenúa para no competir con el texto.
 */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { Hairline } from "@/components/editorial/Hairline";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { NoiseOverlay } from "@/components/editorial/NoiseOverlay";
import { PLATFORMS, type Platform } from "@/lib/content/platforms";
import { easeCine } from "@/lib/motion";

/** Nombre corto en mayúsculas + letra watermark, por slug. */
const DISPLAY: Record<string, { name: string; letter: string }> = {
  ontologia: { name: "ONTOLOGÍA", letter: "O" },
  atlas: { name: "ATLAS", letter: "A" },
  polaris: { name: "POLARIS", letter: "P" },
  "victoria-os": { name: "VICTORIA", letter: "V" },
};

/**
 * Una sola línea CLARA por plataforma: qué hace, en palabras de todos los
 * días. Reemplaza al tagline técnico de platforms.ts solo en este índice.
 */
const CLARO: Record<string, string> = {
  ontologia:
    "Conecta todos los datos de la institución en un solo mapa que todas las plataformas entienden.",
  atlas:
    "El sistema para el Estado: junta registros, territorio y operación, con todo en regla y registrado.",
  polaris:
    "El sistema para la empresa: une lo que está suelto y automatiza decisiones, dejando registro de cada una.",
  "victoria-os":
    "El sistema para campañas: coordina territorio, voz y estrategia en tiempo real, con los datos protegidos.",
};

type View = "index" | "mosaic";

export function Plataformas() {
  const [view, setView] = useState<View>("index");

  return (
    <section
      id="plataformas"
      style={{
        background: "var(--color-obsidian)",
        // Aire invertido respecto a las secciones vecinas: cierre amplio abajo.
        paddingTop: "var(--pad-asym-2)",
        paddingBottom: "var(--pad-asym-1)",
        position: "relative",
      }}
    >
      {/* Costura de apertura del índice: entrada del registro, corrida a la izquierda */}
      <SectionSeam
        index="03"
        label="PLATAFORMAS · ÍNDICE OPERATIVO"
        align="left"
        inset={5}
        tone="auctoritas"
        style={{ marginBottom: 56 }}
      />

      <Container style={{ marginBottom: 64 }}>
        <BlurFade>
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            <div
              className="plat-header"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 6fr) minmax(0, 6fr)",
                gap: 64,
                alignItems: "end",
              }}
            >
              <Heading level="section" tone="paper">
                Cuatro sistemas. Una sola Ontología debajo.
              </Heading>
              <Body size="lg" tone="mist" maxCh={48}>
                Atlas, Polaris y Victoria se construyen sobre la misma
                Ontología. Lo que aprende una, lo aprovechan todas: comparten el
                mismo mapa de datos.
              </Body>
            </div>

            {/* Toggle de vista: índice tipográfico (default) vs mosaico bento */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
                flexWrap: "wrap",
              }}
            >
              <Caption tone="default">
                {PLATFORMS.length.toString().padStart(2, "0")} SISTEMAS · ÍNDICE OPERATIVO
              </Caption>
              <ViewToggle view={view} onChange={setView} />
            </div>

            <Hairline tone="default" opacity={0.2} spacing={0} />
          </div>
        </BlurFade>
      </Container>

      {view === "index" ? (
        <Container>
          <div style={{ borderTop: "1px solid var(--hairline)" }}>
            {PLATFORMS.map((platform, idx) => (
              <BlurFade key={platform.slug} delay={idx * 0.08} subtle>
                <HugeRow platform={platform} index={idx + 1} />
              </BlurFade>
            ))}
          </div>
        </Container>
      ) : (
        <Container>
          <div
            className="bento-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(12, 1fr)",
              gap: 16,
            }}
          >
            <BentoCard
              platform={PLATFORMS.find((p) => p.slug === "ontologia")!}
              index={1}
              size="large"
              delay={0}
            />
            <BentoCard
              platform={PLATFORMS.find((p) => p.slug === "atlas")!}
              index={2}
              size="medium"
              delay={0.15}
            />
            <BentoCard
              platform={PLATFORMS.find((p) => p.slug === "polaris")!}
              index={3}
              size="medium"
              delay={0.3}
            />
            <BentoCard
              platform={PLATFORMS.find((p) => p.slug === "victoria-os")!}
              index={4}
              size="large"
              delay={0.45}
            />
          </div>
        </Container>
      )}

      {/* Sin costura inferior: la abre el seam superior de la sección
          siguiente (evita costuras duplicadas en la transición). */}

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 1024px) {
            .plat-header { grid-template-columns: 1fr !important; gap: 32px !important; }
            .bento-grid > * {
              grid-column: span 12 !important;
              aspect-ratio: 4/3 !important;
              min-height: 480px !important;
            }
          }
          @media (max-width: 768px) {
            .huge-row-inner { grid-template-columns: 1fr !important; gap: 16px !important; }
            .huge-row-arrow { display: none !important; }
            .huge-row-watermark { opacity: 0.035 !important; }
            .huge-row-tagline { max-height: 200px !important; opacity: 1 !important; }
          }
          `,
        }}
      />
    </section>
  );
}

/* ---------- Toggle de vista ---------- */

function ViewToggle({
  view,
  onChange,
}: {
  view: View;
  onChange: (v: View) => void;
}) {
  const options: { id: View; label: string }[] = [
    { id: "index", label: "ÍNDICE" },
    { id: "mosaic", label: "MOSAICO" },
  ];

  return (
    <div
      role="tablist"
      aria-label="Vista de plataformas"
      style={{
        display: "inline-flex",
        border: "1px solid var(--panel-border)",
        borderRadius: "var(--r-panel)",
        overflow: "hidden",
      }}
    >
      {options.map((opt, i) => {
        const active = view === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            style={{
              fontFamily: "var(--font-jetbrains-mono)",
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.18em",
              padding: "10px 18px",
              cursor: "pointer",
              border: "none",
              borderLeft: i === 0 ? "none" : "1px solid var(--panel-border)",
              background: active ? "var(--color-paper)" : "transparent",
              color: active ? "var(--color-obsidian)" : "var(--color-mist)",
              transition: `background 0.3s ${easeCine}, color 0.3s ${easeCine}`,
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Fila tipográfica gigante (variante primaria) ---------- */

function HugeRow({ platform, index }: { platform: Platform; index: number }) {
  const [hovered, setHovered] = useState(false);
  const meta = DISPLAY[platform.slug] ?? {
    name: platform.name.toUpperCase(),
    letter: platform.name.charAt(0).toUpperCase(),
  };
  // Línea clara local; si faltara, cae al tagline canónico de platforms.ts.
  const claro = CLARO[platform.slug] ?? platform.tagline;
  const num = `/0${index}`;

  return (
    <Link
      href={`/plataformas/${platform.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label={`${meta.name} — ${claro}`}
      style={{
        position: "relative",
        display: "block",
        borderBottom: "1px solid var(--hairline)",
        padding: "clamp(26px, 4.5vw, 56px) 0",
        overflow: "hidden",
        textDecoration: "none",
        isolation: "isolate",
      }}
    >
      {/* Acento volt que crece a la izquierda en hover */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 3,
          background: "var(--gradient-volt)",
          transformOrigin: "top center",
          transform: hovered ? "scaleY(1)" : "scaleY(0)",
          transition: `transform 0.6s ${easeCine}`,
          zIndex: 1,
        }}
      />

      {/* Letra watermark gigante translúcida */}
      <span
        aria-hidden="true"
        className="huge-row-watermark"
        style={{
          position: "absolute",
          top: "50%",
          right: "1%",
          transform: `translateY(-50%) translateX(${hovered ? "0px" : "12px"})`,
          fontFamily: "var(--font-instrument-sans)",
          fontSize: "clamp(180px, 28vw, 420px)",
          fontWeight: 600,
          lineHeight: 1,
          letterSpacing: "-0.04em",
          color: "var(--color-paper)",
          opacity: hovered ? 0.07 : 0.035,
          transition: `opacity 0.6s ${easeCine}, transform 0.8s ${easeCine}`,
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
      >
        {meta.letter}
      </span>

      {/* Contenido de la fila */}
      <div
        className="huge-row-inner"
        style={{
          position: "relative",
          zIndex: 2,
          display: "grid",
          gridTemplateColumns: "auto 1fr auto",
          alignItems: "center",
          gap: "clamp(20px, 4vw, 56px)",
          transform: hovered ? "translateX(16px)" : "translateX(0)",
          transition: `transform 0.6s ${easeCine}`,
        }}
      >
        {/* Numeración mono */}
        <span
          style={{
            fontFamily: "var(--font-jetbrains-mono)",
            fontSize: "clamp(13px, 1.1vw, 15px)",
            fontWeight: 500,
            letterSpacing: "0.16em",
            color: hovered ? "var(--color-volt)" : "var(--color-mist)",
            transition: `color 0.4s ${easeCine}`,
            paddingTop: 8,
            alignSelf: "start",
          }}
        >
          {num}
        </span>

        {/* Nombre gigante + tagline reveal */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
          <span
            style={{
              fontFamily: "var(--font-instrument-sans)",
              fontSize: "clamp(40px, 9vw, 132px)",
              fontWeight: 500,
              letterSpacing: "-0.045em",
              lineHeight: 0.92,
              color: hovered ? "var(--color-paper)" : "rgba(232, 229, 222, 0.52)",
              transition: `color 0.5s ${easeCine}`,
            }}
          >
            {meta.name}
          </span>

          {/* tagline que se revela/intensifica en hover */}
          <div
            className="huge-row-tagline"
            style={{
              maxHeight: hovered ? 120 : 0,
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateY(0)" : "translateY(-6px)",
              overflow: "hidden",
              transition: `max-height 0.5s ${easeCine}, opacity 0.5s ${easeCine}, transform 0.5s ${easeCine}`,
            }}
          >
            <Body size="base" tone="mist" maxCh={64} style={{ fontSize: 15 }}>
              {claro}
            </Body>
          </div>
        </div>

        {/* Flecha */}
        <span
          aria-hidden="true"
          className="huge-row-arrow"
          style={{
            fontFamily: "var(--font-instrument-sans)",
            fontSize: "clamp(28px, 3vw, 44px)",
            color: hovered ? "var(--color-volt)" : "var(--color-mist)",
            transform: hovered ? "translateX(8px)" : "translateX(0)",
            transition: `transform 0.5s ${easeCine}, color 0.4s ${easeCine}`,
            alignSelf: "center",
            lineHeight: 1,
          }}
        >
          →
        </span>
      </div>
    </Link>
  );
}

/* ---------- Bento card (variante secundaria, conservada del v2) ---------- */

interface BentoCardProps {
  platform: Platform;
  index: number;
  size: "large" | "medium";
  delay: number;
}

function BentoCard({ platform, index, size, delay }: BentoCardProps) {
  const cols = size === "large" ? 8 : 4;
  const aspect = size === "large" ? "16/10" : "4/5";

  return (
    <BlurFade
      delay={delay}
      style={{
        gridColumn: `span ${cols}`,
      }}
    >
      <Link
        href={`/plataformas/${platform.slug}`}
        style={{
          position: "relative",
          display: "block",
          width: "100%",
          aspectRatio: aspect,
          background: "var(--color-graphite)",
          overflow: "hidden",
          border: "1px solid var(--panel-border)",
          borderRadius: "var(--r-card)",
          minHeight: 380,
        }}
        onMouseEnter={(e) => {
          const img = e.currentTarget.querySelector("img");
          if (img) img.style.transform = "scale(1.04)";
        }}
        onMouseLeave={(e) => {
          const img = e.currentTarget.querySelector("img");
          if (img) img.style.transform = "scale(1)";
        }}
      >
        <Image
          src={platform.poster}
          alt={`Vista previa de ${platform.name}`}
          fill
          sizes={size === "large" ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 1024px) 100vw, 30vw"}
          style={{
            objectFit: "cover",
            opacity: 0.82,
            transition: `transform 1.2s ${easeCine}`,
          }}
        />

        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(10,9,8,0.1) 0%, rgba(10,9,8,0.65) 65%, rgba(10,9,8,0.92) 100%)",
            pointerEvents: "none",
          }}
        />

        <NoiseOverlay opacity={0.04} />

        <div
          style={{
            position: "absolute",
            top: 24,
            left: 24,
            display: "flex",
            alignItems: "baseline",
            gap: 14,
            zIndex: 2,
          }}
        >
          <Caption tone="auctoritas">0{index}</Caption>
          <Caption tone="default">{platform.kicker.split(" · ")[0]}</Caption>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: size === "large" ? "32px 36px" : "28px 24px",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <Heading
            level={size === "large" ? "sub" : "eyebrow"}
            tone="paper"
            style={{
              fontSize: size === "large" ? "clamp(28px, 3vw, 44px)" : "clamp(22px, 2vw, 30px)",
              lineHeight: 1.1,
            }}
          >
            {platform.name}
          </Heading>
          {size === "large" && (
            <Body size="base" tone="mist" maxCh={56} style={{ fontSize: 15 }}>
              {platform.tagline}
            </Body>
          )}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
            <Caption tone="auctoritas" style={{ fontSize: 11 }}>
              Profundizar
            </Caption>
            <span
              aria-hidden="true"
              style={{
                color: "var(--color-auctoritas)",
                fontSize: 12,
              }}
            >
              →
            </span>
          </div>
        </div>
      </Link>
    </BlurFade>
  );
}
