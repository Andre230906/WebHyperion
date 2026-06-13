/**
 * GeoJSON simplificado para 6 países LatAm operacionales de Hyperion.
 *
 * No es cartográfico de precisión — es un mapa INSTITUCIONAL estilizado.
 * Polígonos manualmente simplificados a 20-35 vértices cada uno,
 * suficientes para reconocer la silueta de cada país sin overhead.
 *
 * Coordenadas en (longitud, latitud). Proyección la hace d3-geo en runtime.
 *
 * Total payload: ~3.5 kB.
 */

export interface CountryFeature {
  code: string;
  name: string;
  capital: string;
  status: "ACTIVE" | "MONITORING" | "DEPLOYED";
  deployment: string;
  scale: string;
  /** GeoJSON Polygon coordinates [[lon, lat], ...]. */
  polygon: Array<[number, number]>;
}

export const COUNTRIES: CountryFeature[] = [
  {
    code: "MX",
    name: "México",
    capital: "Ciudad de México",
    status: "DEPLOYED",
    deployment: "Federal · Q2 2024",
    scale: "32 entidades · 2,469 municipios",
    polygon: [
      [-117, 32.5], [-114, 32.5], [-110, 31.5], [-106, 31.7], [-104, 30.5],
      [-101, 29.8], [-99.5, 27.7], [-97.5, 26], [-97.2, 25], [-97.4, 21.5],
      [-95, 18.5], [-92, 18.6], [-90.5, 21], [-88, 21.5], [-86.8, 21.4],
      [-87.5, 20], [-89, 19], [-91, 17.5], [-92.3, 14.6], [-93, 16],
      [-95.5, 16], [-98, 16.5], [-101, 17.5], [-104.5, 18.5], [-107, 19.5],
      [-109.5, 22.8], [-112, 24], [-114, 27], [-115, 29], [-117, 32.5],
    ],
  },
  {
    code: "CO",
    name: "Colombia",
    capital: "Bogotá D.C.",
    status: "ACTIVE",
    deployment: "Operativo · 2023-presente",
    scale: "32 departamentos · 122,000 mesas",
    polygon: [
      [-77.5, 8.7], [-77.3, 7.5], [-78.5, 6.4], [-79, 1.8], [-77.5, 0.7],
      [-76, -0.8], [-74.5, -1], [-72, -2.2], [-70.5, -3], [-69.5, -1.5],
      [-69.4, 1], [-67, 1.2], [-67, 4.5], [-69.5, 6.2], [-70.5, 6.8],
      [-71.5, 7], [-72.5, 8.4], [-73, 9.5], [-72.5, 11], [-71, 12.3],
      [-73, 11.2], [-74.5, 11], [-76, 9.5], [-77.5, 8.7],
    ],
  },
  {
    code: "PE",
    name: "Perú",
    capital: "Lima",
    status: "DEPLOYED",
    deployment: "Subnacional · Q4 2024",
    scale: "25 regiones · 196 provincias",
    polygon: [
      [-81.3, -4.5], [-80.5, -3.5], [-79.5, -4.7], [-78.5, -8], [-77, -10.5],
      [-76, -14], [-74, -16], [-72, -17.3], [-70.5, -18.3], [-69.5, -17.5],
      [-69.2, -16], [-68.8, -15.7], [-68.5, -13], [-69, -10.9], [-70.5, -9.5],
      [-72.5, -9.8], [-72.5, -7], [-73, -4.5], [-72.8, -2.4], [-75, -0.5],
      [-78, -1.5], [-80.5, -3], [-81.3, -4.5],
    ],
  },
  {
    code: "CL",
    name: "Chile",
    capital: "Santiago",
    status: "MONITORING",
    deployment: "Piloto · 2025",
    scale: "16 regiones · 346 comunas",
    polygon: [
      [-70.5, -18.3], [-69.5, -17.5], [-69, -20], [-68, -22], [-68, -24],
      [-69, -27], [-70, -30], [-71.5, -33], [-72, -36], [-73.5, -39],
      [-73.5, -42], [-74.5, -45], [-75, -49], [-74.5, -53], [-72, -54],
      [-70, -54.5], [-68, -54], [-69, -52], [-71, -50], [-72.5, -47],
      [-72.5, -44], [-72, -42], [-72, -40], [-71, -37], [-70.5, -33],
      [-70, -30], [-69.5, -27], [-68.5, -24], [-68.5, -22], [-69, -20],
      [-69.5, -18.3], [-70.5, -18.3],
    ],
  },
  {
    code: "AR",
    name: "Argentina",
    capital: "Buenos Aires",
    status: "ACTIVE",
    deployment: "Provincial · 2024",
    scale: "23 provincias · 2,200 municipios",
    polygon: [
      [-69.5, -22], [-65.5, -22], [-62.5, -22.4], [-60, -23], [-57, -25],
      [-55.5, -27], [-54, -27], [-54.5, -29], [-56, -30.5], [-57.5, -34],
      [-58.5, -34.5], [-59, -36], [-58, -38], [-57, -38.7], [-58.5, -41],
      [-63, -41.5], [-64, -42.5], [-65, -44.5], [-65, -47], [-67.5, -50],
      [-68.5, -52], [-68.5, -54.5], [-70, -54.5], [-72.5, -54], [-72.5, -50],
      [-72, -47], [-71.5, -44], [-71, -42], [-71, -40], [-71, -37],
      [-70.5, -34], [-70, -30], [-69.5, -27], [-68, -24], [-69.5, -22],
    ],
  },
  {
    code: "BR",
    name: "Brasil",
    capital: "Brasília",
    status: "MONITORING",
    deployment: "Evaluación · 2026",
    scale: "27 estados · 5,570 municípios",
    polygon: [
      [-73.5, -7], [-70, -9.5], [-68, -10.9], [-65, -10.5], [-62, -13],
      [-60, -15], [-58, -17], [-57.5, -19], [-58, -20], [-58, -22],
      [-56, -25], [-54, -27], [-53.5, -29], [-52, -31], [-50, -32],
      [-48, -28], [-45, -23.5], [-42, -22.5], [-40, -22], [-38, -16],
      [-37, -10], [-35, -8], [-35, -5], [-37, -2], [-42, -2],
      [-44, 0.5], [-48, 1.5], [-50, 2], [-52, 2], [-54, 2.5],
      [-56, 1.8], [-58, 1.5], [-60, 2], [-62, 2.5], [-65, 2],
      [-67, 1.2], [-69.4, 1], [-69.5, -1.5], [-70, -4], [-72, -5],
      [-73.5, -7],
    ],
  },
];

/** Bounding box global LatAm para proyección automática. */
export const LATAM_BOUNDS = {
  minLon: -118,
  maxLon: -34,
  minLat: -56,
  maxLat: 33,
};

/** Para el callback de selección. */
export const DEFAULT_COUNTRY_CODE = "CO";
