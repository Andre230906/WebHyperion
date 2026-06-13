/**
 * Sala de Prensa · MODO LIGHT "newsroom" — ref Anduril News.
 *
 * Sección "documento" en claro (SectionBand mode="light": fondo bone, tinta
 * ink). Estructura editorial de redacción:
 *
 *   1. Cabecera: eyebrow + titular grande "Sala de prensa" / kicker
 *      "En las noticias" + enlace a la sala completa.
 *   2. Dos notas DESTACADAS en CutPanel (esquina cortada, tone light): cada
 *      una con categoría mono, titular y fecha.
 *   3. Grid 7/5:
 *        - IZQUIERDA: lista de notas (categoría mono NOTA/COMUNICADO/PRESS +
 *          titular + fecha), separadas por Hairline.
 *        - DERECHA: testimonios institucionales ANONIMIZADOS (cargo + región,
 *          sin nombres), en lenguaje claro, separados por HatchRule.
 *
 * Tono institucional, sin estridencias. Mobile-first: el grid colapsa a una
 * columna y las destacadas se apilan.
 */

import { Heading } from "@/components/editorial/Heading";
import { Caption } from "@/components/editorial/Caption";
import { Number } from "@/components/editorial/Number";
import { Hairline } from "@/components/editorial/Hairline";
import { HatchRule } from "@/components/editorial/HatchRule";
import { SectionBand } from "@/components/editorial/SectionBand";
import { CutPanel } from "@/components/editorial/CutPanel";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { MagneticLink } from "@/components/cinematic/MagneticLink";

// Tinta sobre claro: jerarquía de texto para modo light.
const INK = "var(--color-ink)";
const INK_DIM = "rgba(20, 20, 15, 0.62)";
const INK_FAINT = "rgba(20, 20, 15, 0.42)";

type Category = "NOTA" | "COMUNICADO" | "PRESS";

/** Color de acento por categoría (legible sobre bone). */
const CATEGORY_COLOR: Record<Category, string> = {
  COMUNICADO: "var(--color-volt)",
  PRESS: "var(--color-auctoritas-dim)",
  NOTA: INK_DIM,
};

interface PressItem {
  category: Category;
  headline: string;
  date: string;
}

/** Notas DESTACADAS (cabecera de la redacción). */
const FEATURED: PressItem[] = [
  {
    category: "COMUNICADO",
    headline:
      "Hyperion despliega cómputo soberano en una cuarta región de América Latina.",
    date: "2026.05.28",
  },
  {
    category: "PRESS",
    headline:
      "Atlas certifica cumplimiento de la Ley 1581 y del Registro Nacional de Bases de Datos.",
    date: "2026.04.11",
  },
];

/** Resto de notas (lista cronológica). */
const PRESS: PressItem[] = [
  {
    category: "NOTA",
    headline:
      "Victoria coordina una operación de campo a escala nacional en segunda vuelta presidencial.",
    date: "2026.03.02",
  },
  {
    category: "COMUNICADO",
    headline:
      "Polaris garantiza estar disponible el 99,95% del tiempo, con controles de banca y revisión externa.",
    date: "2026.02.19",
  },
  {
    category: "PRESS",
    headline:
      "El mapa de datos de Hyperion conecta más de cinco millones de elementos en uso real.",
    date: "2026.01.24",
  },
];

interface Testimonial {
  quote: string;
  role: string;
}

/** Testimonios institucionales anonimizados (cargo + región, sin nombres). */
const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Procesamos un ciclo electoral completo sin que un solo dato saliera del país. Antes, eso no existía en la región.",
    role: "Dirección de Operación Electoral · Cono Sur",
  },
  {
    quote:
      "Pasamos de auditorías manuales cada tres meses a trazabilidad por decisión. El regulador lo aprobó sin observaciones.",
    role: "CISO · Banca Tier-1",
  },
  {
    quote:
      "Por primera vez tenemos una sola fuente de verdad entre ministerios. La ontología hizo lo que diez consultoras no pudieron.",
    role: "Jefatura de Gabinete · Gobierno Andino",
  },
];

export function SalaPrensa() {
  return (
    <SectionBand
      mode="light"
      id="prensa"
      seamTop={{ index: "07", label: "Sala de prensa", align: "left", inset: 6, tone: "north" }}
    >
      {/* Cabecera de la redacción */}
      <BlurFade>
        <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginBottom: 28 }}>
          <Number value="07" size="md" tone="obsidian" style={{ opacity: 0.16 }} />
          <Caption style={{ color: INK_DIM }}>§ SALA DE PRENSA</Caption>
        </div>
      </BlurFade>

      <BlurFade delay={0.08}>
        <div
          className="prensa-head"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) auto",
            gap: 40,
            alignItems: "end",
            marginBottom: 56,
          }}
        >
          <div>
            <Caption style={{ color: "var(--color-volt)", display: "block", marginBottom: 16 }}>
              EN LAS NOTICIAS
            </Caption>
            <Heading level="section" tone="obsidian" style={{ maxWidth: "14ch" }}>
              Sala de prensa.
            </Heading>
          </div>
          <div className="prensa-head-link">
            <MagneticLink
              href="/prensa"
              tone="obsidian"
              size="md"
              aria-label="Ver toda la sala de prensa"
            >
              Ver toda la sala
            </MagneticLink>
          </div>
        </div>
      </BlurFade>

      {/* Notas destacadas */}
      <div
        className="prensa-featured"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "clamp(20px, 2.4vw, 32px)",
          marginBottom: "clamp(48px, 6vw, 80px)",
        }}
      >
        {FEATURED.map((item, idx) => (
          <BlurFade key={idx} delay={0.12 + idx * 0.08}>
            <FeaturedCard item={item} />
          </BlurFade>
        ))}
      </div>

      {/* Lista de notas + testimonios institucionales */}
      <div
        className="prensa-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
          gap: "clamp(40px, 5vw, 80px)",
          alignItems: "start",
        }}
      >
        {/* IZQUIERDA: lista cronológica */}
        <BlurFade delay={0.18}>
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 8,
              }}
            >
              <Caption style={{ color: INK_DIM }}>ÚLTIMAS NOTAS</Caption>
              <Caption style={{ color: INK_FAINT }} size="xs">
                2026
              </Caption>
            </div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {PRESS.map((item, idx) => (
                <li key={idx}>
                  <Hairline tone="default" opacity={0.7} spacing={0} />
                  <PressRow item={item} />
                </li>
              ))}
            </ol>
          </div>
        </BlurFade>

        {/* DERECHA: testimonios institucionales anonimizados */}
        <BlurFade delay={0.24}>
          <aside>
            <Caption style={{ color: INK_DIM, display: "block", marginBottom: 24 }}>
              QUIENES YA OPERAN
            </Caption>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {TESTIMONIALS.map((t, idx) => (
                <div key={idx}>
                  {idx > 0 && (
                    <HatchRule
                      variant="hatch"
                      tone="default"
                      opacity={0.32}
                      style={{ marginBlock: 28 }}
                    />
                  )}
                  <TestimonialBlock testimonial={t} />
                </div>
              ))}
            </div>
          </aside>
        </BlurFade>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 1024px) {
            .prensa-grid { grid-template-columns: 1fr !important; gap: 56px !important; }
          }
          @media (max-width: 768px) {
            .prensa-head { grid-template-columns: 1fr !important; gap: 24px !important; align-items: start !important; }
            .prensa-head-link { justify-self: start; }
            .prensa-featured { grid-template-columns: 1fr !important; }
          }
          `,
        }}
      />
    </SectionBand>
  );
}

/* ---------- Nota destacada (CutPanel, esquina cortada) ---------- */

function FeaturedCard({ item }: { item: PressItem }) {
  return (
    <CutPanel
      as="article"
      tone="light"
      corner="tr"
      notch={20}
      padding={0}
      className="lift-on-hover"
      style={{ height: "100%" }}
    >
      <a
        href="/prensa"
        aria-label={item.headline}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 32,
          minHeight: 220,
          height: "100%",
          padding: "clamp(24px, 2.4vw, 34px)",
          textDecoration: "none",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            gap: 12,
          }}
        >
          <Caption style={{ color: CATEGORY_COLOR[item.category] }}>
            {item.category}
          </Caption>
          <Caption style={{ color: INK_FAINT }} size="xs">
            {item.date}
          </Caption>
        </div>
        <span
          style={{
            fontFamily: "var(--font-instrument-sans)",
            fontSize: "clamp(20px, 2.2vw, 28px)",
            fontWeight: 500,
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
            color: INK,
            textWrap: "balance",
          }}
        >
          {item.headline}
        </span>
      </a>
    </CutPanel>
  );
}

/* ---------- Fila de la lista de notas ---------- */

function PressRow({ item }: { item: PressItem }) {
  return (
    <a
      href="/prensa"
      className="lift-on-hover"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: "22px 0",
        textDecoration: "none",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
        <Caption style={{ color: CATEGORY_COLOR[item.category] }}>
          {item.category}
        </Caption>
        <Caption style={{ color: INK_FAINT }} size="xs">
          {item.date}
        </Caption>
      </div>
      <span
        style={{
          fontFamily: "var(--font-instrument-sans)",
          fontSize: "clamp(17px, 1.6vw, 20px)",
          fontWeight: 500,
          lineHeight: 1.32,
          letterSpacing: "-0.015em",
          color: INK,
          textWrap: "balance",
        }}
      >
        {item.headline}
      </span>
    </a>
  );
}

/* ---------- Testimonio institucional anonimizado ---------- */

function TestimonialBlock({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
      <blockquote
        style={{
          margin: 0,
          fontFamily: "var(--font-instrument-sans)",
          fontSize: "clamp(15px, 1.3vw, 17px)",
          fontWeight: 400,
          lineHeight: 1.55,
          letterSpacing: "-0.005em",
          color: INK,
        }}
      >
        <span aria-hidden="true" style={{ color: "var(--color-volt)" }}>
          “
        </span>
        {testimonial.quote}
        <span aria-hidden="true" style={{ color: "var(--color-volt)" }}>
          ”
        </span>
      </blockquote>
      <figcaption>
        <Caption
          style={{ color: INK_DIM, textTransform: "none", letterSpacing: "0.04em", lineHeight: 1.5 }}
        >
          {testimonial.role}
        </Caption>
      </figcaption>
    </figure>
  );
}
