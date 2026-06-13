// Lighthouse programatico sobre la home de Hyperion.
// Requiere el server corriendo en http://localhost:3050 (lo levanta el script qa).
// Uso: node qa/lighthouse.mjs

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const URL = process.env.QA_URL ?? "http://localhost:3050/";
const REPORT_DIR = join(process.cwd(), "qa", "report");

async function main() {
  mkdirSync(REPORT_DIR, { recursive: true });

  const chrome = await chromeLauncher.launch({
    chromeFlags: ["--headless=new", "--no-sandbox"],
  });

  try {
    const result = await lighthouse(
      URL,
      { port: chrome.port, output: "json", logLevel: "error" },
      {
        extends: "lighthouse:default",
        settings: {
          onlyCategories: [
            "performance",
            "accessibility",
            "best-practices",
            "seo",
          ],
          formFactor: "desktop",
          screenEmulation: { disabled: true },
        },
      },
    );

    const lhr = result.lhr;
    const scores = Object.fromEntries(
      Object.entries(lhr.categories).map(([k, v]) => [
        k,
        Math.round((v.score ?? 0) * 100),
      ]),
    );

    writeFileSync(
      join(REPORT_DIR, "lighthouse.json"),
      JSON.stringify({ url: URL, scores, fetchedAt: lhr.fetchTime }, null, 2),
      "utf8",
    );

    console.log("Lighthouse:", JSON.stringify(scores));
  } finally {
    await chrome.kill();
  }
}

main().catch((e) => {
  console.error("Lighthouse fallo:", e?.message ?? e);
  process.exit(0); // no abortar el pipeline de QA por Lighthouse
});
