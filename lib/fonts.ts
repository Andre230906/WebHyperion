/**
 * Sistema tipográfico Hyperion v3 · Auctoritas
 *
 * Stack final — 100% Google Fonts, OFL, free, alta calidad reciente:
 *
 *   - SANS      · Instrument Sans (display + body)
 *                 Neo-grotesque editorial moderna. La fuente más cercana a
 *                 Söhne / GT America / ABC Diatype en el catálogo gratuito.
 *                 Tabular nums por default, italic intencional, métricas
 *                 afiladas. Calidad para un sitio institucional premium.
 *
 *   - SERIF    · Instrument Serif (italic editorial)
 *                 Display serif italic estilo Foreign Affairs / Stripe Press.
 *                 Uso restringido — sólo para /manifiesto y momentos
 *                 editoriales puntuales. Cero uso en UI o body.
 *
 *   - MONO     · JetBrains Mono (metadata)
 *                 Para coordenadas, códigos de documento y captions micro.
 *                 No para body, no para headlines.
 *
 * Fuera del proyecto: Inter, Bricolage Grotesque, Geist Sans, Geist Mono,
 * Söhne (sin licencia). Si en el futuro Andrés compra Söhne ($400),
 * se reemplaza en este archivo en 10 minutos.
 */

import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";

export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
  preload: true,
  style: ["normal", "italic"],
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-instrument-serif",
  display: "swap",
  preload: false,
  style: ["normal", "italic"],
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: true,
  style: ["normal"],
});

/** Clase combinada para aplicar en <html>. */
export const fontVariables = `${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`;
