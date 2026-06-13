/**
 * PolarisPage — bespoke. El sistema operativo para la empresa.
 *
 * Deja de usar el cuerpo genérico de PlatformShell (se conservan la portada
 * imponente y el cierre/CTA) y compone seis secciones únicas en
 * `components/platforms/polaris/`:
 *
 *   01 · Constelación corporativa   — centerpiece 3D (StarConstellation, lazy)
 *   02 · De lo disperso a lo unificado
 *   03 · Automatización con trazabilidad
 *   04 · Panel ejecutivo
 *   05 · Modelos y predicción
 *   06 · Integración empresarial
 *
 * Alternancia de fondo (oscuro / claro / oscuro / tint / claro / oscuro) y
 * costuras asimétricas entre bandas. Todo lo pesado (3D, charts) es lazy y vive
 * bajo el fold sin provocar CLS.
 */

import { PlatformShell } from "./PlatformShell";
import { type Platform } from "@/lib/content/platforms";
import { ConstelacionCorporativa } from "./polaris/ConstelacionCorporativa";
import { DispersoUnificado } from "./polaris/DispersoUnificado";
import { AutomatizacionTrazabilidad } from "./polaris/AutomatizacionTrazabilidad";
import { PanelEjecutivo } from "./polaris/PanelEjecutivo";
import { ModelosPrediccion } from "./polaris/ModelosPrediccion";
import { IntegracionEmpresarial } from "./polaris/IntegracionEmpresarial";

export function PolarisPage({ platform }: { platform: Platform }) {
  return (
    <PlatformShell platform={platform} index={2} bespoke>
      <ConstelacionCorporativa />
      <DispersoUnificado />
      <AutomatizacionTrazabilidad />
      <PanelEjecutivo />
      <ModelosPrediccion />
      <IntegracionEmpresarial />
    </PlatformShell>
  );
}
