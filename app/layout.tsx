import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { SilkScroll } from "@/components/cinematic/SilkScroll";
import { PageTransition } from "@/components/cinematic/PageTransition";
import { TopNav } from "@/components/layout/TopNav";
import { Footer } from "@/components/layout/Footer";
import { ReadingProgress } from "@/components/interactive/ReadingProgress";
import "./globals.css";

/**
 * Root layout · Hyperion v4 Wow Pass
 *
 * Capas:
 *   - html + body (paleta obsidian, fuentes Instrument)
 *   - SilkScroll (Lenis recalibrado)
 *   - ReadingProgress (línea 1px auctoritas top)
 *   - TopNav (glass-pill floating)
 *   - PageTransition (Framer Motion AnimatePresence con blur-fade)
 *   - children
 *   - Footer
 *
 * ScrollDots solo en home (importado desde HomePage).
 */
export const metadata: Metadata = {
  metadataBase: new URL("https://hyperion.la"),
  title: {
    default: "Hyperion · Software fundacional para instituciones críticas",
    template: "%s · Hyperion",
  },
  description:
    "Construimos software para que las instituciones críticas integren datos, decisiones y operaciones a escala soberana.",
  applicationName: "Hyperion",
  authors: [{ name: "Hyperion" }],
  generator: "Next.js",
  keywords: [
    "Hyperion",
    "software fundacional",
    "inteligencia operativa",
    "Ontología",
    "Atlas",
    "Polaris",
    "Victoria OS",
    "América Latina",
    "auctoritas",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://hyperion.la",
    siteName: "Hyperion",
    title: "Hyperion · Software fundacional para instituciones críticas",
    description:
      "Construimos software para que las instituciones críticas integren datos, decisiones y operaciones a escala soberana.",
    images: [
      {
        url: "/images/hero-satelital.jpg",
        width: 1024,
        height: 683,
        alt: "Hyperion · Salk Institute al amanecer con LatAm satelital",
      },
    ],
  },
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0908",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={fontVariables} suppressHydrationWarning>
      <body>
        <SilkScroll>
          <ReadingProgress />
          <TopNav />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </SilkScroll>
      </body>
    </html>
  );
}
