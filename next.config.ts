import type { NextConfig } from "next";

// Configuración de producción para hyperion.la
// Se prioriza performance: optimización de paquetes pesados (three, drei),
// imágenes en formatos modernos y compresión.
const nextConfig: NextConfig = {
  // Desactivado: el doble-montaje de Strict Mode en dev desechaba el contexto
  // WebGL y hacía crashear @react-three/postprocessing (EffectComposer → null.alpha).
  // Estándar en apps R3F + postprocessing. En producción nunca aplicaba.
  reactStrictMode: false,
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: [
      "framer-motion",
      "gsap",
      "@react-three/drei",
      "@react-three/fiber",
      "@react-three/postprocessing",
      "three",
    ],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  // Headers de seguridad mínimos para sitio institucional
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
