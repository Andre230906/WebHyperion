/**
 * VictoriaPage — página bespoke del producto Victoria OS.
 *
 * Sobre la portada imponente y el cierre de PlatformShell (modo `bespoke`),
 * compone seis secciones únicas, con seams asimétricos y alternancia
 * claro/oscuro:
 *
 *   01. TimelineCampana          — centerpiece: línea de campaña T-90d → T0
 *   02. SalaOperaciones          — dashboard en tiempo real (coordinación)
 *   03. VozTerritorio            — voz IA y cobertura por región
 *   04. MonteCarlo               — simulación: banda de probabilidad
 *   05. InteligenciaTerritorial  — mini-mapa de cobertura territorial
 *   06. ProteccionDatos          — soberanía y protección de datos
 *
 * Lenguaje institucional, NO bélico. Sin casos ni testimonios.
 */

import { PlatformShell } from "./PlatformShell";
import { type Platform } from "@/lib/content/platforms";
import { TimelineCampana } from "./victoria/TimelineCampana";
import { SalaOperaciones } from "./victoria/SalaOperaciones";
import { VozTerritorio } from "./victoria/VozTerritorio";
import { MonteCarlo } from "./victoria/MonteCarlo";
import { InteligenciaTerritorial } from "./victoria/InteligenciaTerritorial";
import { ProteccionDatos } from "./victoria/ProteccionDatos";

export function VictoriaPage({ platform }: { platform: Platform }) {
  return (
    <PlatformShell platform={platform} index={3} bespoke>
      <TimelineCampana />
      <SalaOperaciones />
      <VozTerritorio />
      <MonteCarlo />
      <InteligenciaTerritorial />
      <ProteccionDatos />
    </PlatformShell>
  );
}
