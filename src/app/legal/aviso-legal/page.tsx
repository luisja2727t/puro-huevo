import { siteConfig } from "@/config/site.config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { LegalPageShell } from "@/components/layout/LegalPageShell";

export const metadata = buildPageMetadata({
  title: "Aviso Legal",
  description:
    "Datos identificativos del titular, condiciones de acceso y propiedad intelectual del sitio web Puro Huevo.",
  path: "/legal/aviso-legal",
});

export default function AvisoLegalPage() {
  return (
    <LegalPageShell
      title="Aviso legal"
      subtitle="Información general del titular del sitio web y condiciones de uso."
    >
      <section className="space-y-3">
        <h2>1. Datos identificativos del titular</h2>
        <p>
          En cumplimiento de la normativa aplicable sobre servicios de la sociedad de
          la información y comercio electrónico, se facilitan los datos configurables
          del titular de este sitio web:
        </p>
        <ul>
          <li>
            <strong>Denominación social:</strong> {siteConfig.legal.companyName}
          </li>
          <li>
            <strong>NIT:</strong> {siteConfig.legal.taxId}
          </li>
          <li>
            <strong>Domicilio social:</strong> {siteConfig.legal.registeredAddress}
          </li>
          <li>
            <strong>Datos registrales:</strong> {siteConfig.legal.registryInfo}
          </li>
          <li>
            <strong>Correo electrónico de contacto:</strong>{" "}
            {siteConfig.contact.email}
          </li>
          <li>
            <strong>Teléfono de contacto:</strong> {siteConfig.contact.phoneDisplay}
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>2. Objeto y ámbito de aplicación</h2>
        <p>
          El presente Aviso Legal regula el acceso, navegación y uso del sitio web de{" "}
          <strong>
            {siteConfig.brand.name} · {siteConfig.brand.subtitle}
          </strong>
          , así como las responsabilidades derivadas de la utilización de sus
          contenidos y canales de solicitud de información o pedidos.
        </p>
      </section>

      <section className="space-y-3">
        <h2>3. Propiedad intelectual e industrial</h2>
        <p>
          El logotipo, la identidad visual, los textos, fotografías, diseño gráfico y
          código fuente de este sitio web están protegidos por la normativa de
          propiedad intelectual e industrial. Queda prohibida su reproducción,
          distribución o transformación sin autorización previa y por escrito del
          titular.
        </p>
      </section>

      <section className="space-y-3">
        <h2>4. Responsabilidad y enlaces externos</h2>
        <p>
          El titular adopta medidas técnicas de seguridad para garantizar una
          navegación fiable, pero no se responsabiliza de interrupciones temporales
          ajenas a su control ni del contenido de enlaces externos de terceros.
        </p>
      </section>
    </LegalPageShell>
  );
}
