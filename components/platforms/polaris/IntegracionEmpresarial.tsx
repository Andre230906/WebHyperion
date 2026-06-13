/**
 * IntegracionEmpresarial — sección 6 bespoke de Polaris.
 *
 * Cierra el argumento operativo: Polaris no pide tirar nada. Se conecta a los
 * sistemas que la empresa ya tiene (ERP, CRM, core financiero, data lake,
 * identidad, mensajería) y los reconcilia contra la ontología. Cada fila del
 * acordeón explica, en lenguaje simple, qué aporta cada conexión.
 *
 * Presentacional: compone AccordionRows del kit (cliente) desde un componente
 * de servidor.
 */

import { Caption } from "@/components/editorial/Caption";
import { Heading } from "@/components/editorial/Heading";
import { Body } from "@/components/editorial/Body";
import { Lede } from "@/components/editorial/Lede";
import { Hairline } from "@/components/editorial/Hairline";
import { SectionBand } from "@/components/editorial/SectionBand";
import { BlurFade } from "@/components/cinematic/BlurFade";
import { AccordionRows, type AccordionItem } from "@/components/editorial/AccordionRows";

const ITEMS: AccordionItem[] = [
  {
    id: "erp",
    name: "ERP",
    tag: "SAP · ORACLE · DYNAMICS",
    body: "El sistema central de la empresa: compras, inventario, producción, nómina. Polaris lee sus datos sin moverlos y conecta cada movimiento al mapa general. El ERP sigue mandando en la operación; Polaris le suma contexto y memoria de largo plazo.",
  },
  {
    id: "crm",
    name: "CRM",
    tag: "API · EVENTOS",
    body: "Clientes, oportunidades y contratos. Al conectarlo, una venta deja de ser un dato suelto: se une con la entrega, el cobro y el riesgo de ese cliente. La relación comercial se ve completa, de principio a fin.",
  },
  {
    id: "core",
    name: "Core financiero",
    tag: "ISO 20022 · CONCILIACIÓN",
    body: "Pagos, cobros y dinero en caja. Polaris cruza cada movimiento con su origen y su destino, y lo deja registrado. La caja deja de cuadrarse a fin de mes: se cuadra al instante, con el rastro de cada operación.",
  },
  {
    id: "lake",
    name: "Data lake",
    tag: "BATCH · STREAMING",
    body: "El gran depósito donde ya se guarda todo lo demás: datos de uso, registros, archivos e históricos. Polaris no lo reemplaza; usa esos datos en bruto y les da sentido, hasta volverlos información que se puede consultar.",
  },
  {
    id: "iam",
    name: "Identidad y permisos",
    tag: "SSO · SAML · OIDC",
    body: "Quién puede ver qué. Polaris se conecta con el sistema de usuarios de la empresa y da permisos dato por dato: dos personas abren la misma pantalla y cada una ve sólo lo que le toca. La seguridad no es un añadido: es parte del diseño.",
  },
  {
    id: "msg",
    name: "Mensajería y correo",
    tag: "WEBHOOK · BUS",
    body: "Donde hoy se deciden cosas sin dejar rastro. Polaris guarda los mensajes que importan y los une al mapa de datos, para que una conversación que cambia una decisión quede ligada a esa decisión y a su registro.",
  },
];

export function IntegracionEmpresarial() {
  return (
    <SectionBand
      id="integracion-empresarial"
      mode="dark"
      seamTop={{ index: "06", label: "Integración empresarial", align: "right" }}
    >
      <div
        className="pol-int-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 4fr) minmax(0, 8fr)",
          gap: "5vw",
          alignItems: "start",
        }}
      >
        <BlurFade>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
              position: "sticky",
              top: 96,
            }}
          >
            <Caption tone="auctoritas">§ SE CONECTA, NO REEMPLAZA</Caption>
            <Heading level="section" tone="paper" style={{ maxWidth: "12ch" }}>
              Sobre lo que ya tiene.
            </Heading>
            <Lede tone="mist" maxCh={34}>
              La integración es la diferencia entre un proyecto de dos años y un
              sistema operando en meses. Polaris se enchufa a los sistemas
              vivos de la empresa y los hace coincidir.
            </Lede>
            <Hairline tone="default" opacity={0.18} spacing="4px" />
            <Body size="sm" tone="mist" maxCh={40}>
              Conexiones probadas, lectura sin interrumpir la operación y un solo
              mapa de datos debajo. Ningún sistema se apaga; todos empiezan a
              hablar el mismo idioma.
            </Body>
          </div>
        </BlurFade>

        <BlurFade delay={0.12}>
          <AccordionRows items={ITEMS} />
        </BlurFade>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 900px) {
            .pol-int-grid { grid-template-columns: minmax(0, 1fr) !important; gap: 32px !important; }
            .pol-int-grid > div:first-child > div { position: static !important; }
          }
          `,
        }}
      />
    </SectionBand>
  );
}
