"use client";

/**
 * Soberanía v2 · Wow Pass — Sección 05
 *
 * Cambios respecto a v3:
 *   - Agrega bar chart horizontal comparativo "Datos en territorio LatAm"
 *     vs "Datos exportados a USA / UE" — la barra de territorio se llena
 *     al 100% en auctoritas; la de exportados queda al 0% en mist.
 *   - Stats numéricas siguen siendo formales (no counter arcade)
 *   - BlurFade signature en todos los reveals
 */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/editorial/Heading";
import { Lede } from "@/components/editorial/Lede";
import { Body } from "@/components/editorial/Body";
import { Caption } from "@/components/editorial/Caption";
import { Number } from "@/components/editorial/Number";
import { Hairline } from "@/components/editorial/Hairline";
import { MagneticLink } from "@/components/cinematic/MagneticLink";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { SectionSeam } from "@/components/editorial/SectionSeam";
import { StatBar, Sparkline, type Stat as KpiStat } from "@/components/dashboard";
import { GlobeTrajectory } from "@/components/scene/GlobeTrajectory";
import { easeCine, easings, dur } from "@/lib/motion";

interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

const STATS: Stat[] = [
  { value: "60", suffix: "+", label: "Servidores propios en la región" },
  { value: "12", suffix: "+", label: "Equipos potentes de IA, dedicados" },
  { value: "5", label: "Modelos de IA propios, hechos a la medida" },
  { value: "99.95", suffix: "%", label: "Disponibilidad, revisada por KPMG" },
];

/** KPIs soberanos para el StatBar del kit (números animados al entrar). */
const SOVEREIGN_KPIS: KpiStat[] = [
  { value: 4, label: "Regiones propias en el país", delta: 1, deltaSuffix: " Q2" },
  { value: 60, suffix: "+", label: "Servidores propios", delta: 8, deltaSuffix: "%" },
  { value: 2.4, suffix: " PB", label: "Datos guardados en el país", format: { maximumFractionDigits: 1 } },
  { value: 54, suffix: " ms", label: "Tiempo de respuesta en la región", delta: -6, deltaSuffix: "%" },
  { value: 99.95, suffix: "%", label: "Disponibilidad (90 días)", format: { maximumFractionDigits: 2 } },
];

/** Serie de disponibilidad 90d (normalizada) para el sparkline. */
const UPTIME_90D = [99.91, 99.94, 99.9, 99.96, 99.93, 99.97, 99.95, 99.98, 99.94, 99.99, 99.96, 99.95];

/** Coordenadas de los anclajes soberanos (metadata mono). */
const NODES_META = "BOG 04°36′N · LIM 12°02′S · SCL 33°26′S · EZE 34°49′S";

interface BarItem {
  label: string;
  caption: string;
  percent: number;
  tone: "auctoritas" | "mist";
}

const BARS: BarItem[] = [
  {
    label: "Datos en territorio LatAm",
    caption: "Servidores propios · bajo las leyes del país · revisado por KPMG",
    percent: 100,
    tone: "auctoritas",
  },
  {
    label: "Datos exportados a USA / UE",
    caption: "Cero — ningún dato sale del país del cliente",
    percent: 0,
    tone: "mist",
  },
];

export function Soberania() {
  return (
    <section
      id="soberano"
      style={{
        position: "relative",
        background: "var(--color-obsidian)",
        paddingTop: "var(--spacing-section)",
        paddingBottom: "var(--spacing-section)",
        overflow: "hidden",
      }}
    >
      {/* Imagen datacenter como background muy oscuro */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
        <Image
          src="/images/datacenter.jpg"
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
              "linear-gradient(180deg, rgba(10,9,8,0.94) 0%, rgba(10,9,8,0.72) 50%, rgba(10,9,8,0.96) 100%)",
          }}
        />
      </div>

      {/* Costura superior asimétrica — marca el inicio de "alcance soberano" */}
      <SectionSeam
        index="05"
        label="Cómputo soberano"
        align="left"
        inset={6}
        tone="auctoritas"
        style={{ position: "relative", zIndex: 1, marginBottom: 72 }}
      />

      <Container style={{ position: "relative", zIndex: 1 }}>
        <BlurFade
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 20,
            marginBottom: 56,
          }}
        >
          <Number value="05" size="md" tone="auctoritas" outline />
          <Caption tone="auctoritas">§ ALCANCE · TERRITORIO LATAM</Caption>
        </BlurFade>

        {/* Hero de alcance: copy claro a la izquierda, globo de trayectorias a la derecha */}
        <div
          className="sob-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
            gap: "6vw",
            alignItems: "center",
            marginBottom: 88,
          }}
        >
          <BlurFade delay={0.1} style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <Heading level="section" tone="paper">
              Infraestructura propia. Datos propios. Reglas propias.
            </Heading>
            <Lede tone="paper" maxCh={46}>
              Los datos de nuestros clientes no salen del país. Punto.
            </Lede>
            <Body size="base" tone="mist" maxCh={60}>
              En palabras simples: los servidores y los modelos de IA están en
              territorio latinoamericano. La información no viaja al extranjero —
              ni a OpenAI, ni a Anthropic, ni a Google. Nosotros controlamos toda
              la tecnología, y la revisan cada año con los mismos controles que
              usa la banca.
            </Body>
          </BlurFade>

          {/* Globo de alcance — pieza visual, no transmite datos accionables */}
          <BlurFade
            delay={0.25}
            style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}
          >
            <GlobeTrajectory
              className="sob-globe"
              style={{ maxWidth: 420, marginInline: "auto" }}
            />
            <Caption
              tone="default"
              size="xs"
              style={{ textAlign: "center", color: "var(--color-mist)" }}
            >
              RED PROPIA · TODO EL CONTINENTE
            </Caption>
          </BlurFade>
        </div>

        <Hairline tone="default" opacity={0.18} />

        {/* BAR CHART COMPARATIVO */}
        <BlurFade delay={0.2}>
          <div
            className="sob-bars"
            style={{
              marginTop: 56,
              marginBottom: 80,
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            <div
              className="sob-dosier-head"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 24,
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <Caption tone="default">EXPEDIENTE · DÓNDE VIVEN LOS DATOS</Caption>
                <Caption tone="default" size="xs" style={{ letterSpacing: "0.12em", color: "var(--color-mist)" }}>
                  {NODES_META}
                </Caption>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Caption tone="default" size="xs">DISPONIBILIDAD 90d</Caption>
                <Sparkline data={UPTIME_90D} width={96} height={26} color="var(--color-volt)" fill />
                <Caption tone="default">v2026.Q2 · KPMG AUDITED</Caption>
              </div>
            </div>
            {BARS.map((bar, idx) => (
              <SoberaniaBar key={idx} bar={bar} delay={idx * 0.25} />
            ))}
          </div>
        </BlurFade>

        <Hairline tone="default" opacity={0.18} />

        {/* Tira de telemetría soberana — StatBar del kit con KPIs animados */}
        <BlurFade delay={0.15}>
          <div
            style={{
              marginTop: 56,
              marginBottom: 8,
              border: "1px solid var(--panel-border)",
              borderRadius: "var(--r-panel)",
              background: "rgba(20, 21, 26, 0.4)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                padding: "14px 20px",
                borderBottom: "1px solid var(--hairline)",
                flexWrap: "wrap",
              }}
            >
              <Caption tone="paper">MEDICIONES EN VIVO · SERVIDORES EN EL PAÍS</Caption>
              <Caption tone="default" size="xs">EN VIVO · TERRITORIO LATAM</Caption>
            </div>
            <StatBar
              stats={SOVEREIGN_KPIS}
              size="sm"
              className="sob-statbar"
              style={{ paddingBlock: 24, paddingInline: 4 }}
            />
          </div>
        </BlurFade>

        {/* Stats columna formal */}
        <div
          className="sob-stats"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            paddingTop: 64,
            paddingBottom: 32,
            gap: 0,
          }}
        >
          {STATS.map((stat, idx) => (
            <BlurFade
              key={idx}
              delay={0.1 + idx * 0.1}
              style={{
                padding: "8px 32px 8px 0",
                borderLeft: idx === 0 ? "none" : "1px solid var(--hairline)",
                paddingLeft: idx === 0 ? 0 : 32,
                display: "flex",
                flexDirection: "column",
                gap: 16,
                minHeight: 140,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-instrument-sans)",
                  fontSize: "clamp(48px, 6vw, 88px)",
                  fontWeight: 500,
                  letterSpacing: "-0.045em",
                  color: "var(--color-paper)",
                  lineHeight: 1,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {stat.value}
                {stat.suffix && (
                  <span style={{ color: "var(--color-auctoritas)", marginLeft: 2 }}>
                    {stat.suffix}
                  </span>
                )}
              </span>
              <Caption tone="default" size="sm" style={{ maxWidth: "22ch", lineHeight: 1.5 }}>
                {stat.label}
              </Caption>
            </BlurFade>
          ))}
        </div>

        <BlurFade delay={0.3} style={{ marginTop: 64 }}>
          <MagneticLink
            href="/compania#soberano"
            tone="paper"
            size="md"
            aria-label="Profundizar en cómputo soberano y arquitectura"
          >
            Profundizar en arquitectura
          </MagneticLink>
        </BlurFade>
      </Container>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .sob-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
            .sob-stats { grid-template-columns: repeat(2, 1fr) !important; gap: 32px !important; }
            .sob-stats > * { border-left: none !important; padding-left: 0 !important; }
          }
          @media (max-width: 540px) {
            .sob-stats { grid-template-columns: 1fr !important; }
          }
          `,
        }}
      />
    </section>
  );
}

function SoberaniaBar({ bar, delay }: { bar: BarItem; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setTimeout(() => setShown(true), delay * 1000);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  const color =
    bar.tone === "auctoritas"
      ? "var(--color-auctoritas)"
      : "var(--color-mist)";

  return (
    <div
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 4fr) minmax(0, 8fr)",
        gap: "3vw",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span
          style={{
            fontFamily: "var(--font-instrument-sans)",
            fontSize: 18,
            fontWeight: 500,
            letterSpacing: "-0.015em",
            color: "var(--color-paper)",
          }}
        >
          {bar.label}
        </span>
        <Caption
          tone="default"
          style={{ textTransform: "none", letterSpacing: "0.04em", fontSize: 12 }}
        >
          {bar.caption}
        </Caption>
      </div>
      <div
        style={{
          position: "relative",
          height: 40,
          background: "rgba(105,107,111,0.08)",
          border: "1px solid var(--panel-border)",
          overflow: "hidden",
        }}
      >
        <div
          ref={fillRef}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: shown ? `${bar.percent}%` : "0%",
            background: color,
            opacity: bar.tone === "auctoritas" ? 1 : 0.18,
            transition: `width ${dur.cinematic}s cubic-bezier(${easings.silk.join(",")})`,
          }}
        />
        <span
          style={{
            position: "absolute",
            right: 14,
            top: "50%",
            transform: "translateY(-50%)",
            fontFamily: "var(--font-jetbrains-mono)",
            fontSize: 13,
            letterSpacing: "0.16em",
            color: bar.tone === "auctoritas" ? "var(--color-obsidian)" : "var(--color-paper)",
            fontWeight: 600,
            opacity: shown ? 1 : 0,
            transition: `opacity 350ms ${easeCine} 800ms`,
            zIndex: 2,
          }}
        >
          {bar.percent}%
        </span>
      </div>
    </div>
  );
}
