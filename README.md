# Hyperion One — Web institucional

Sitio web de Hyperion. Construido con **Next.js 15**, **React 19**, **TypeScript** y **Tailwind CSS 4**, con visualizaciones en Three.js / MapLibre / visx.

## Requisitos

- Node.js 20 o superior
- npm 10 o superior
- git

## Arranque local

```bash
git clone https://github.com/Andre230906/WebHyperion.git
cd WebHyperion
npm install            # usa .npmrc (legacy-peer-deps) automáticamente
npm run dev            # http://localhost:3000
```

## Producción

```bash
npm run build          # compila el sitio
npm run start          # sirve en http://localhost:3000
```

## Comandos útiles

- `npm run dev` — desarrollo con recarga en caliente.
- `npm run build` — build de producción.
- `npm run start` — servidor de producción (requiere `build` antes).
- `npm run lint` — linter.
- `npm run type-check` — chequeo de tipos.
- `npm run qa` — suite de QA visual/accesibilidad (Playwright, opcional).

## Estructura

- `app/` — páginas (App Router). Home, `/manifiesto`, `/compania`, `/plataformas/[slug]`.
- `components/` — UI: `editorial/` (tipografía y paneles), `dashboard/` (gráficas), `scene/` (3D/mapas), `platforms/` (páginas de producto), `layout/` (nav y footer).
- `lib/content/` — textos del sitio (`site.ts`, `voice.ts`, `platforms.ts`). **Aquí se edita el copy.**
- `public/images/` — imágenes.

## Despliegue

Ver **[DEPLOY.md](DEPLOY.md)**: guía paso a paso para Vercel (lo más fácil), o un servidor propio en **Contabo** o **GCP**, y cómo conectar un dominio de **Hostinger**.

## Notas

- El mapa (sección "Dónde operamos" y producto Atlas) usa teselas de CARTO vía internet; si no hay red, cae a un mapa SVG de respaldo.
- No hay backend ni base de datos: es un sitio estático/SSG. No requiere variables de entorno con secretos.
