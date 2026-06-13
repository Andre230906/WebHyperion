import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Crawler de QA de Hyperion.
 *
 * Un test por combinacion ruta x breakpoint (21 tests, cada uno con su propio
 * timeout). Por cada vista captura:
 *   - errores y warnings de consola
 *   - excepciones de pagina (pageerror)
 *   - requests fallidos (assets rotos; los tiles externos del mapa se listan
 *     aparte porque pueden fallar por red, no por bug)
 *   - overflow horizontal (scrollWidth > clientWidth) en px
 *   - violaciones de accesibilidad (axe-core)
 *   - screenshot full-page
 *
 * `afterAll` vuelca todo a qa/report/report.json + RESUMEN.md.
 * Requiere workers:1 (config) para acumular en memoria del mismo worker.
 */

const ROUTES = [
  { path: "/", name: "home" },
  { path: "/manifiesto", name: "manifiesto" },
  { path: "/compania", name: "compania" },
  { path: "/plataformas/ontologia", name: "plat-ontologia" },
  { path: "/plataformas/atlas", name: "plat-atlas" },
  { path: "/plataformas/polaris", name: "plat-polaris" },
  { path: "/plataformas/victoria-os", name: "plat-victoria" },
];

const VIEWPORTS = [
  { w: 390, h: 844, name: "mobile" },
  { w: 768, h: 1024, name: "tablet" },
  { w: 1280, h: 800, name: "desktop" },
];

const EXTERNAL_HOSTS = ["basemaps.cartocdn.com", "cartocdn.com"];

interface PageResult {
  route: string;
  viewport: string;
  consoleErrors: string[];
  consoleWarnings: string[];
  pageErrors: string[];
  failedRequests: { url: string; failure: string }[];
  externalFailedRequests: { url: string; failure: string }[];
  overflowPx: number | null;
  axeViolations: {
    id: string;
    impact: string | null | undefined;
    nodes: number;
    targets: string[];
  }[];
  screenshot: string;
}

const REPORT_DIR = join(process.cwd(), "qa", "report");
const results: PageResult[] = [];

test.describe.configure({ mode: "serial" });

for (const vp of VIEWPORTS) {
  for (const route of ROUTES) {
    test(`${route.name} @ ${vp.name}`, async ({ browser }) => {
      const context = await browser.newContext({
        viewport: { width: vp.w, height: vp.h },
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();

      const consoleErrors: string[] = [];
      const consoleWarnings: string[] = [];
      const pageErrors: string[] = [];
      const failedRequests: PageResult["failedRequests"] = [];
      const externalFailedRequests: PageResult["externalFailedRequests"] = [];

      page.on("console", (msg) => {
        const t = msg.type();
        if (t === "error") consoleErrors.push(msg.text());
        else if (t === "warning") consoleWarnings.push(msg.text());
      });
      page.on("pageerror", (err) => pageErrors.push(err.message));
      page.on("requestfailed", (req) => {
        const url = req.url();
        const failure = req.failure()?.errorText ?? "unknown";
        if (EXTERNAL_HOSTS.some((h) => url.includes(h)))
          externalFailedRequests.push({ url, failure });
        else failedRequests.push({ url, failure });
      });

      const label = `${route.name}__${vp.name}`;

      try {
        await page.goto(route.path, { waitUntil: "load" });
        await page.waitForTimeout(1500);
      } catch (e) {
        pageErrors.push(`goto failed: ${(e as Error).message}`);
      }

      const overflowPx = await page
        .evaluate(() => {
          const el = document.documentElement;
          const diff = el.scrollWidth - el.clientWidth;
          return diff > 1 ? diff : null;
        })
        .catch(() => null);

      let axeViolations: PageResult["axeViolations"] = [];
      try {
        const axe = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa"])
          .analyze();
        axeViolations = axe.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.length,
          // Primeros selectores para localizar el offending element.
          targets: v.nodes.slice(0, 6).map((n) => String(n.target[0] ?? "")),
        }));
      } catch {
        /* axe opcional */
      }

      const screenshot = `${label}.png`;
      mkdirSync(REPORT_DIR, { recursive: true });
      await page
        .screenshot({ path: join(REPORT_DIR, screenshot), fullPage: true })
        .catch(() => {});

      results.push({
        route: route.path,
        viewport: vp.name,
        consoleErrors,
        consoleWarnings,
        pageErrors,
        failedRequests,
        externalFailedRequests,
        overflowPx,
        axeViolations,
        screenshot,
      });

      await context.close();

      // No abortamos por errores blandos; el analisis es sobre el RESUMEN.
      expect(pageErrors, `pageerror en ${label}`).toHaveLength(0);
    });
  }
}

test.afterAll(() => {
  mkdirSync(REPORT_DIR, { recursive: true });
  writeFileSync(
    join(REPORT_DIR, "report.json"),
    JSON.stringify(results, null, 2),
    "utf8",
  );
  writeFileSync(join(REPORT_DIR, "RESUMEN.md"), buildSummary(results), "utf8");
});

function buildSummary(rows: PageResult[]): string {
  const lines: string[] = [];
  lines.push("# QA Hyperion - Resumen del crawl\n");
  lines.push(`Generado: ${new Date().toISOString()}`);
  lines.push(`Vistas analizadas: ${rows.length} de ${ROUTES.length * VIEWPORTS.length}\n`);

  lines.push("## Totales");
  lines.push(`- Errores de consola: ${sum(rows, (r) => r.consoleErrors.length)}`);
  lines.push(`- Warnings de consola: ${sum(rows, (r) => r.consoleWarnings.length)}`);
  lines.push(`- Page errors: ${sum(rows, (r) => r.pageErrors.length)}`);
  lines.push(`- Assets internos rotos: ${sum(rows, (r) => r.failedRequests.length)}`);
  lines.push(`- Requests externos fallidos (tiles): ${sum(rows, (r) => r.externalFailedRequests.length)}`);
  lines.push(`- Vistas con overflow horizontal: ${rows.filter((r) => r.overflowPx).length}`);
  lines.push(`- Violaciones axe (suma): ${sum(rows, (r) => r.axeViolations.length)}\n`);

  lines.push("## Detalle por vista\n");
  for (const r of rows) {
    const flags: string[] = [];
    if (r.pageErrors.length) flags.push("PAGEERROR");
    if (r.failedRequests.length) flags.push("ASSET-ROTO");
    if (r.consoleErrors.length) flags.push("CONSOLE-ERR");
    if (r.overflowPx) flags.push(`OVERFLOW ${r.overflowPx}px`);
    if (r.axeViolations.length) flags.push(`AXE x${r.axeViolations.length}`);
    lines.push(`### ${r.route} @ ${r.viewport}${flags.length ? " - " + flags.join(" · ") : " - OK"}`);
    if (r.pageErrors.length) lines.push(`- pageerror: ${r.pageErrors.join(" | ")}`);
    if (r.failedRequests.length) lines.push(`- assets rotos: ${r.failedRequests.map((f) => f.url).join(", ")}`);
    if (r.consoleErrors.length) lines.push(`- console.error: ${r.consoleErrors.slice(0, 6).join(" | ")}`);
    if (r.consoleWarnings.length) lines.push(`- console.warn: ${r.consoleWarnings.slice(0, 6).join(" | ")}`);
    if (r.axeViolations.length) {
      lines.push(`- axe: ${r.axeViolations.map((v) => `${v.id}(${v.impact},x${v.nodes})`).join(", ")}`);
      for (const v of r.axeViolations)
        lines.push(`  - ${v.id} → ${v.targets.join(" , ")}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

function sum<T>(arr: T[], f: (t: T) => number): number {
  return arr.reduce((a, t) => a + f(t), 0);
}
