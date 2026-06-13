/**
 * Home v5 · Ola 2 "Personalidad + Wow" · hyperion.la
 *
 * Secuencia con alternancia claro/oscuro intencional y separadores
 * asimétricos (cada sección abre con su propio SectionSeam; los seams
 * inferiores se retiraron para no duplicar costuras en las fronteras).
 *
 * Orden:
 *   Hero(dark) → Manifiesto(dark) → Arquitectura(LIGHT) → Ontología(dark)
 *   → Plataformas(dark) → Operamos(dark · mapa) → Escala(dark)
 *   → Despliegue(dark) → Resultados(LIGHT) → Cadena de decisión(dark)
 *   → Soberanía(dark) → Ecosistema(dark) → Sala de prensa(LIGHT)
 *   → Terminus(dark).
 */

import { Hero } from "./(home)/sections/Hero";
import { Manifiesto } from "./(home)/sections/Manifiesto";
import { Arquitectura } from "./(home)/sections/Arquitectura";
import { Ontologia } from "./(home)/sections/Ontologia";
import { Plataformas } from "./(home)/sections/Plataformas";
import { Operamos } from "./(home)/sections/Operamos";
import { Escala } from "./(home)/sections/Escala";
import { Despliegue } from "./(home)/sections/Despliegue";
import { Resultados } from "./(home)/sections/Resultados";
import { CadenaDecision } from "./(home)/sections/CadenaDecision";
import { Soberania } from "./(home)/sections/Soberania";
import { Ecosistema } from "./(home)/sections/Ecosistema";
import { SalaPrensa } from "./(home)/sections/SalaPrensa";
import { Terminus } from "./(home)/sections/Terminus";
import { ScrollDots } from "@/components/interactive/ScrollDots";

export default function HomePage() {
  return (
    <main>
      <ScrollDots />
      <Hero />
      <Manifiesto />
      <Arquitectura />
      <Ontologia />
      <Plataformas />
      <Operamos />
      <Escala />
      <Despliegue />
      <Resultados />
      <CadenaDecision />
      <Soberania />
      <Ecosistema />
      <SalaPrensa />
      <Terminus />
    </main>
  );
}
