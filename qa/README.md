# QA Harness — Hyperion

Pruebas automatizadas de humo visual + accesibilidad + performance.

## Qué hace

- `crawl.spec.ts` (Playwright): recorre las 7 rutas reales en 3 breakpoints
  (390 / 768 / 1280) y captura por cada vista:
  - errores y warnings de consola,
  - excepciones de página (`pageerror`),
  - requests fallidos (assets rotos; los tiles externos del mapa se listan aparte),
  - overflow horizontal en px,
  - violaciones de accesibilidad (axe-core, WCAG 2 A/AA),
  - screenshot full-page.
  Vuelca todo a `qa/report/report.json`, `qa/report/RESUMEN.md` y `qa/report/*.png`.
- `lighthouse.mjs`: Lighthouse sobre `/` (performance, accesibilidad,
  best-practices, seo) → `qa/report/lighthouse.json`.

## Cómo correrlo

```bash
# 1. build de producción (necesario para next start)
npm run build

# 2. crawler (levanta next start -p 3050 automáticamente)
npm run qa

# 3. lighthouse (con el server arriba en 3050)
npm run qa:lh
```

El reporte legible queda en `qa/report/RESUMEN.md`.

## Notas

- Los tiles del mapa (CARTO) son externos: si no hay red salen como
  "requests externos fallidos" — no es un bug del código (el mapa tiene
  fallback SVG).
- El crawl usa 1 worker (secuencial) para acumular el reporte ordenado.
