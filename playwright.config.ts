import { defineConfig } from "@playwright/test";

/**
 * Config de QA de Hyperion. El harness vive en `qa/`.
 *
 * Levanta el server de produccion (`next start -p 3050`) automaticamente y
 * corre el crawler contra el. Requiere haber hecho `next build` antes
 * (lo encadena el script `qa` de package.json).
 */
const PORT = 3050;

export default defineConfig({
  testDir: "./qa",
  testMatch: /.*\.spec\.ts/,
  // Crawl secuencial: un solo worker para acumular el reporte de forma ordenada.
  workers: 1,
  fullyParallel: false,
  timeout: 180_000,
  expect: { timeout: 15_000 },
  reporter: [["line"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    // Damos margen porque hay piezas WebGL/canvas y tiles externos.
    actionTimeout: 20_000,
    navigationTimeout: 45_000,
  },
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
