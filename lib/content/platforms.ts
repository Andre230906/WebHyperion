/**
 * Datos canónicos de las 4 plataformas Hyperion.
 *
 * Estructura mental del brief:
 *   - Arriba: Hyperion (marca paraguas).
 *   - Debajo: la Ontología (componente fundacional).
 *   - Sobre la Ontología: Atlas (gobierno), Polaris (empresa), Victoria OS (campañas).
 *
 * Reglas de tono (brief sección "Copy"):
 *   - Frases declarativas, primera persona plural.
 *   - Sin adjetivos calificativos vacíos.
 *   - Métricas duras donde aplique.
 *   - Cero anglicismos ("operacional" no "operational").
 */

export type PlatformAccent = "sovereign" | "aurum" | "obsidian" | "plasma";

export interface Capability {
  /** Número de capacidad (formato "01", "02", …). */
  index: string;
  name: string;
  description: string;
}

export interface Platform {
  slug: string;
  kicker: string;
  name: string;
  /** Línea de definición — una sola oración. */
  tagline: string;
  /** Descripción larga densa, 2-3 párrafos en informe técnico. */
  description: string[];
  /** Capacidades específicas que esta plataforma encapsula. */
  capabilities: Capability[];
  /** Acento visual: sovereign navy (Ontología), aurum (Atlas), obsidian (resto). */
  accent: PlatformAccent;
  /** Audiencia primaria. */
  audience: string;
  /** Ruta del poster de video AI (placeholder en el sprint actual). */
  poster: string;
  /** Ruta del MP4 cuando esté disponible. */
  video: string;
}

export const PLATFORMS: Platform[] = [
  {
    slug: "ontologia",
    kicker: "La base · Conecta todos los datos",
    name: "Ontología Hyperion",
    tagline:
      "Un solo mapa que conecta toda la información de la institución.",
    description: [
      "La Ontología es la base sobre la que funcionan Atlas, Polaris y Victoria. Toma información que hoy vive separada —bases de datos, registros, lo que pasa minuto a minuto— y la junta en un solo mapa donde todo queda conectado.",
      "En ese mapa, cada cosa del mundo real es un punto: una persona, un municipio, una mesa de votación, una factura. Y cada punto está unido a otros con una relación clara: vive en, reportó a, pagó, participó en. No es un tablero para mirar gráficas: es el cimiento sobre el que se apoya todo lo demás.",
    ],
    capabilities: [
      { index: "01", name: "Un modelo de todo", description: "Millones de datos —personas, lugares, registros— conectados entre sí con relaciones claras." },
      { index: "02", name: "Detecta duplicados", description: "Reconoce cuándo dos registros son la misma persona o cosa, con revisión humana cuando la decisión es delicada." },
      { index: "03", name: "Ver el pasado", description: "Permite reconstruir cómo estaba la información en cualquier fecha anterior." },
      { index: "04", name: "Permiso por dato", description: "Cada persona ve solo lo que le corresponde, dato por dato, no por aplicación entera." },
    ],
    accent: "sovereign",
    audience: "Equipos de tecnología y datos de la institución.",
    poster: "/images/poster-ontologia.jpg",
    video: "/videos/ontologia-preview.mp4",
  },
  {
    slug: "atlas",
    kicker: "Para el Estado · Gobierno y sector público",
    name: "Atlas",
    tagline: "El sistema para hacer funcionar al Estado.",
    description: [
      "Atlas toma ese mapa de datos y lo pone a trabajar para el Estado. Conecta los registros oficiales —registro civil, censo electoral, catastro, archivos del territorio— cumpliendo la ley de protección de datos (Ley 1581) desde el primer día.",
      "Todo corre en servidores dentro del país, sin depender de proveedores extranjeros, y cada consulta queda registrada. Atlas está hecho para cómo funcionan de verdad los gobiernos de la región: pensado aquí, no traducido del inglés.",
    ],
    capabilities: [
      { index: "01", name: "Cumple la ley de datos", description: "Protección de datos personales (Ley 1581 y habeas data) incluida desde el diseño, no como un parche." },
      { index: "02", name: "Opera en todo el país", description: "Maneja a la vez la operación de un país entero: por ejemplo, 122.000 mesas electorales en simultáneo." },
      { index: "03", name: "Datos en el país", description: "Servidores y equipos de IA en territorio nacional. La información sensible nunca sale del país." },
      { index: "04", name: "Todo queda registrado", description: "Cada decisión automática se guarda y se firma; siempre se puede revisar qué pasó y quién la tomó." },
    ],
    accent: "aurum",
    audience: "Ministerios, agencias nacionales, gobernaciones y mando policial.",
    poster: "/images/poster-atlas.jpg",
    video: "/videos/atlas-preview.mp4",
  },
  {
    slug: "polaris",
    kicker: "Para la empresa · Corporaciones y banca",
    name: "Polaris",
    tagline: "El sistema para hacer funcionar a la gran empresa.",
    description: [
      "Polaris resuelve lo que las grandes consultoras cobran carísimo y tardan un año en montar. Junta los sistemas que la empresa ya usa —contabilidad, ventas, operación, transacciones— sobre el mismo mapa de datos.",
      "Está hecho para los entornos más exigentes: banca grande, energía, industria, telecomunicaciones y retail en varios países. No es un programa genérico de suscripción: es una plataforma propia, con disponibilidad del 99,95% del tiempo.",
    ],
    capabilities: [
      { index: "01", name: "Datos separados por cliente", description: "La información de cada cliente queda físicamente aparte, no mezclada en una misma aplicación." },
      { index: "02", name: "Asistentes de IA que cooperan", description: "Varios asistentes de inteligencia artificial trabajan juntos, cada uno con su rol y su memoria." },
      { index: "03", name: "Automatiza con registro", description: "Reemplaza tareas manuales repetitivas y deja registro de cada decisión que toma." },
      { index: "04", name: "El negocio, en un mapa", description: "Representa toda la empresa —clientes, productos, procesos— sobre el mismo mapa de datos." },
    ],
    accent: "obsidian",
    audience: "Dirección de las empresas más grandes de América Latina.",
    poster: "/images/poster-polaris.jpg",
    video: "/videos/polaris-preview.mp4",
  },
  {
    slug: "victoria-os",
    kicker: "Para campañas · Estrategia electoral",
    name: "Victoria OS",
    tagline: "El sistema para coordinar una campaña completa, en tiempo real.",
    description: [
      "Victoria funciona en los momentos de mayor presión de una campaña: primera y segunda vuelta, elecciones legislativas, consultas. Reúne en una sola plataforma la información del territorio, las llamadas con voz de IA, las proyecciones de resultados y el mando de la operación.",
      "Todo se apoya en una regla: la información estratégica no sale de los servidores del cliente. La discreción es parte del producto. Victoria no se vende abiertamente: se opera bajo acuerdo de confidencialidad.",
    ],
    capabilities: [
      { index: "01", name: "Llamadas con voz de IA", description: "Llamadas automáticas con voz y acento de la región: hasta 50.000 al mismo tiempo." },
      { index: "02", name: "Proyección de resultados", description: "Calcula miles de escenarios posibles en una hora para anticipar cómo puede terminar la elección." },
      { index: "03", name: "Lectura automática de actas", description: "Lee y digitaliza actas y formularios escaneados: mil documentos por minuto, sin teclear a mano." },
      { index: "04", name: "Mando del territorio", description: "Coordina desde un solo lugar toda la operación de campo en el país." },
    ],
    accent: "obsidian",
    audience: "Jefaturas de campaña y direcciones de estrategia.",
    poster: "/images/poster-victoria.jpg",
    video: "/videos/victoria-preview.mp4",
  },
];

export function getPlatformBySlug(slug: string): Platform | undefined {
  return PLATFORMS.find((p) => p.slug === slug);
}

export const PLATFORM_SLUGS = PLATFORMS.map((p) => p.slug);
