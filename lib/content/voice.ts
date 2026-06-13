/**
 * voice.ts — fuente única de copy de Hyperion.
 *
 * Todas las secciones consumen estas líneas para que el mensaje sea coherente
 * y, sobre todo, CLARO: cualquiera —técnico o no— debe entender qué hacemos,
 * cómo y por qué, sin tener que descifrar jerga.
 *
 * Regla de oro: si un término técnico aparece (ontología, cómputo soberano),
 * se explica en la misma frase con palabras normales.
 */

/**
 * Guía breve de tono. No se renderiza tal cual; orienta a quien escribe.
 */
export const VOICE = {
  summary:
    "Claros y seguros, sin presumir. Decimos qué hacemos, en palabras simples, y lo demostramos.",
  principles: [
    "Frases cortas. Una idea por frase.",
    "Palabras de todos los días. Si hay un término técnico, se explica ahí mismo.",
    "Primero qué resuelve y para qué sirve; después el detalle.",
    "Seguridad sin arrogancia: hechos, no adjetivos.",
    "Hablamos de lo que ya funciona, no de promesas.",
  ],
  avoid: [
    "Jerga que esconde la idea (sinergia, holístico, disruptivo).",
    "Superlativos vacíos (el mejor del mundo, revolucionario).",
    "Promesas a futuro sin respaldo.",
  ],
} as const;

/**
 * Líneas canónicas de valor. El núcleo del mensaje, en lenguaje simple.
 */
export const VALUE = {
  /** QUÉ hacemos. */
  que:
    "Una institución guarda su información en muchos sistemas que no se hablan entre sí. Nosotros la juntamos toda en un solo lugar y la volvemos decisiones concretas: qué hacer, cuándo y con qué datos detrás.",

  /** CÓMO lo hacemos. */
  como:
    "Primero conectamos toda la información en un solo mapa: personas, lugares, registros y lo que pasa cada día. Sobre ese mapa funcionan nuestras plataformas —Atlas, Polaris y Victoria—. Y todo corre en servidores dentro del país: los datos no se van al extranjero.",

  /** POR QUÉ confiar en nosotros (seguro, sin presumir). */
  porque:
    "Otros entregan informes y presentaciones. Nosotros entregamos sistemas que ya están funcionando y tomando decisiones todos los días.",

  /**
   * Los tres pilares del CÓMO, para secciones que los explican uno por uno.
   */
  pilares: [
    {
      nombre: "Un solo mapa de datos",
      linea:
        "Conectamos en un mismo lugar a las personas, los lugares, los registros y lo que ocurre cada día. Se acaban los datos sueltos: queda un mapa claro de toda la institución.",
    },
    {
      nombre: "Plataformas que actúan",
      linea:
        "Atlas para el Estado, Polaris para la empresa y Victoria para campañas. No son solo tableros para mirar: ejecutan decisiones sobre ese mapa de datos.",
    },
    {
      nombre: "Datos que no salen del país",
      linea:
        "Los servidores y la inteligencia artificial viven en territorio nacional. La información sensible no se va al extranjero, y cada decisión queda registrada.",
    },
  ],
} as const;

/**
 * Titulares cortos reutilizables por las secciones. Claros y potentes.
 */
export const HEADLINES = [
  "De datos regados a decisiones que se ejecutan.",
  "El software que hace funcionar a las instituciones que no pueden fallar.",
  "Entregamos sistemas funcionando, no presentaciones.",
  "Toda la información de la institución, conectada en un solo lugar.",
  "Sus datos se quedan en el país.",
  "Hecho para América Latina, no traducido del inglés.",
  "Cada decisión queda registrada y se puede revisar.",
  "No entregamos informes: entregamos sistemas operando.",
] as const;

/**
 * Pruebas concretas en lenguaje simple. Respaldan el "por qué".
 */
export const PROOF = [
  {
    titulo: "Datos en el país",
    detalle:
      "Servidores e inteligencia artificial dentro del territorio nacional. La información sensible no sale al extranjero.",
  },
  {
    titulo: "Funcionando de verdad",
    detalle:
      "Sistemas en operación real, tomando decisiones todos los días. No son pruebas ni maquetas.",
  },
  {
    titulo: "Todo queda registrado",
    detalle:
      "Cada decisión automática se guarda y se firma. Se puede revisar quién, qué y cuándo, en cualquier momento.",
  },
  {
    titulo: "Escala de país",
    detalle:
      "Pensado para operar en todo el territorio a la vez: millones de registros sin perder el control.",
  },
  {
    titulo: "Ley de la región",
    detalle:
      "Cumple desde el primer día la Ley 1581 y el habeas data (las reglas de protección de datos personales). No es un parche añadido después.",
  },
] as const;

/** Tipos derivados para consumo tipado en las secciones. */
export type Pilar = (typeof VALUE.pilares)[number];
export type Headline = (typeof HEADLINES)[number];
export type Proof = (typeof PROOF)[number];
