/**
 * /plataformas/[slug] · una ruta por producto.
 * SSG vía generateStaticParams.
 *
 * Cada slug renderiza un centerpiece distinto:
 *   - ontologia    → OntologiaPage  (grafo three.js full-screen interactivo)
 *   - atlas        → AtlasPage      (mapa LatAm con capas)
 *   - polaris      → PolarisPage    (constelación corporativa)
 *   - victoria-os  → VictoriaPage   (timeline electoral)
 *
 * Compartimos hero institucional + descripción densa + CTA al cierre.
 */

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  PLATFORM_SLUGS,
  getPlatformBySlug,
} from "@/lib/content/platforms";
import { OntologiaPage } from "@/components/platforms/OntologiaPage";
import { AtlasPage } from "@/components/platforms/AtlasPage";
import { PolarisPage } from "@/components/platforms/PolarisPage";
import { VictoriaPage } from "@/components/platforms/VictoriaPage";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PLATFORM_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const platform = getPlatformBySlug(slug);
  if (!platform) return { title: "Plataforma no encontrada" };
  return {
    title: platform.name,
    description: platform.tagline,
    openGraph: {
      title: `${platform.name} · Hyperion`,
      description: platform.tagline,
    },
  };
}

export default async function PlatformDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const platform = getPlatformBySlug(slug);
  if (!platform) notFound();

  switch (slug) {
    case "ontologia":
      return <OntologiaPage platform={platform} />;
    case "atlas":
      return <AtlasPage platform={platform} />;
    case "polaris":
      return <PolarisPage platform={platform} />;
    case "victoria-os":
      return <VictoriaPage platform={platform} />;
    default:
      notFound();
  }
}

export const dynamicParams = false;
export const dynamic = "force-static";
