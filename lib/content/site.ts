/**
 * Constantes globales del sitio Hyperion v3 · Auctoritas.
 * Andrés puede cambiar todos los textos públicos editando este archivo.
 *
 * Idioma: castellano latinoamericano. Cero anglicismos innecesarios.
 */

export const SITE = {
  /** Marca pública. */
  brand: "Hyperion",
  /** Marca legal completa para metadata y footer. */
  brandLegal: "Hyperion",
  /** Dominio canónico. */
  domain: "hyperion.la",
  /** Email de contacto institucional. */
  contactEmail: "contacto@hyperion.la",
  /** Ciudad sede. */
  city: "Bucaramanga",
  country: "Colombia",
  /** Año de fundación (placa tipo Patek Philippe). */
  established: 2023,
  establishedRoman: "MMXXIII",
  /** Tagline interno (no se renderiza, norte). */
  tagline: "Software fundacional para instituciones críticas.",
  /** Año actual del copyright. */
  year: new Date().getFullYear(),
  /** Coordenadas Bogotá (referencia institucional). */
  coordinates: "4.6097°N · 74.0817°W",
} as const;

export const CONTACT_MAILTO = `mailto:${SITE.contactEmail}`;

/** Items de la navegación principal — 5 links institucionales. */
export const NAV_ITEMS = [
  { label: "Plataformas", href: "/#plataformas" },
  { label: "Ontología", href: "/plataformas/ontologia" },
  { label: "Manifiesto", href: "/manifiesto" },
  { label: "Compañía", href: "/compania" },
] as const;

/** Items del footer. Tres columnas editoriales. */
export const FOOTER_COLUMNS = [
  {
    title: "Plataformas",
    links: [
      { label: "Ontología", href: "/plataformas/ontologia" },
      { label: "Atlas", href: "/plataformas/atlas" },
      { label: "Polaris", href: "/plataformas/polaris" },
      { label: "Victoria OS", href: "/plataformas/victoria-os" },
    ],
  },
  {
    title: "Compañía",
    links: [
      { label: "Auctoritas", href: "/manifiesto" },
      { label: "Equipo", href: "/compania#equipo" },
      { label: "Cómputo soberano", href: "/compania#soberano" },
      { label: "Capacidades", href: "/compania#capacidades" },
      { label: "Contacto", href: CONTACT_MAILTO },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Aviso de privacidad", href: "/legal/privacidad" },
      { label: "Habeas data · Ley 1581", href: "/legal/habeas-data" },
      { label: "Términos", href: "/legal/terminos" },
    ],
  },
] as const;
