"use client";

/**
 * Footer v4 · Wow Pass — placa institucional reforzada.
 *
 * Cambios respecto a v3:
 *   - Sub-fila superior editorial con caption institucional grande
 *   - Grid 4 columnas con Hairline gradient entre cada una
 *   - Placa MMXXIII más prominente con orb dorado al lado
 *   - Línea de coordenadas Bogotá como ancla geográfica
 *   - Hover lift sutil en links
 */

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Caption } from "@/components/editorial/Caption";
import { Hairline } from "@/components/editorial/Hairline";
import { FOOTER_COLUMNS, SITE } from "@/lib/content/site";
import { easeCine } from "@/lib/motion";

export function Footer() {
  return (
    <footer
      style={{
        background: "var(--color-obsidian)",
        borderTop: "1px solid var(--panel-border)",
        marginTop: "var(--spacing-section)",
        position: "relative",
        zIndex: 5,
      }}
    >
      <div
        className="container-hyperion"
        style={{
          paddingTop: 96,
          paddingBottom: 48,
          display: "flex",
          flexDirection: "column",
          gap: 80,
        }}
      >
        {/* Sub-fila superior editorial */}
        <div className="footer-top-row">
          <div className="footer-brand-block">
            <Logo theme="dark" size={28} />
            <p
              style={{
                marginTop: 28,
                fontFamily: "var(--font-instrument-sans)",
                fontSize: 22,
                fontWeight: 500,
                letterSpacing: "-0.015em",
                color: "var(--color-paper)",
                maxWidth: "20ch",
                lineHeight: 1.3,
              }}
            >
              Software fundacional para instituciones críticas.
            </p>
            <Caption tone="default" style={{ marginTop: 18, display: "block" }}>
              {SITE.city} · {SITE.country} · {SITE.coordinates}
            </Caption>
          </div>

          {/* Grid 3 columnas links */}
          <div className="footer-cols">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="footer-col">
                <h3
                  style={{
                    fontFamily: "var(--font-instrument-sans)",
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--color-mist)",
                    marginBottom: 24,
                  }}
                >
                  {col.title}
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    padding: 0,
                    margin: 0,
                  }}
                >
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        style={{
                          fontFamily: "var(--font-instrument-sans)",
                          fontSize: 14,
                          color: "var(--color-paper)",
                          opacity: 0.72,
                          transition: `opacity 250ms ${easeCine}, transform 250ms ${easeCine}`,
                          display: "inline-block",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.opacity = "1";
                          (e.currentTarget as HTMLElement).style.transform = "translateX(2px)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.opacity = "0.72";
                          (e.currentTarget as HTMLElement).style.transform = "translateX(0)";
                        }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Hairline tone="default" opacity={0.2} />

        {/* Placa institucional reforzada */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
            <span
              aria-hidden="true"
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "var(--color-auctoritas)",
              }}
            />
            <Caption tone="auctoritas" size="xs">
              HYPERION ONE · {SITE.city.toUpperCase()} · {SITE.establishedRoman}
            </Caption>
          </div>

          <Caption tone="default" size="xs">
            © {SITE.year} · {SITE.domain}
          </Caption>

          <a
            href="https://www.linkedin.com/company/hyperion-one"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-jetbrains-mono)",
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--color-mist)",
              transition: `color 250ms ${easeCine}`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--color-paper)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--color-mist)";
            }}
          >
            LinkedIn →
          </a>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          .footer-top-row {
            display: grid;
            grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
            gap: 64px;
            align-items: start;
          }
          .footer-cols {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 32px;
          }
          @media (max-width: 900px) {
            .footer-top-row { grid-template-columns: 1fr; gap: 56px; }
            .footer-cols { grid-template-columns: repeat(2, 1fr); gap: 40px 24px; }
          }
          @media (max-width: 540px) {
            .footer-cols { grid-template-columns: 1fr; gap: 32px; }
          }
          `,
        }}
      />
    </footer>
  );
}
