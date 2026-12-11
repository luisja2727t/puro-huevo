import { siteConfig } from "@/config/site.config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { LegalPageShell } from "@/components/layout/LegalPageShell";

export const metadata = buildPageMetadata({
  title: "Política de Privacidad",
  description:
    "Información sobre el tratamiento de datos personales enviados a través de los formularios de contacto y solicitudes de pedido.",
  path: "/legal/politica-privacidad",
});

export default function PoliticaPrivacidadPage() {
  return (
    <LegalPageShell
      title="Política de privacidad"
      subtitle="Transparencia sobre cómo tratamos los datos que nos facilitas de forma voluntaria."
    >
      <section className="space-y-3">
        <h2>1. Responsable del tratamiento</h2>
        <p>
          El responsable del tratamiento de los datos personales recabados a través de
          esta web es <strong>{siteConfig.legal.companyName}</strong> ({siteConfig.legal.taxId}),
          con domicilio en {siteConfig.legal.registeredAddress} y correo electrónico de
          protección de datos{" "}
          <strong>{siteConfig.legal.dataProtectionEmail}</strong>.
        </p>
      </section>

      <section className="space-y-3">
        <h2>2. Finalidad y base jurídica</h2>
        <ul>
          <li>
            <strong>Atención de consultas:</strong> gestionar y responder los mensajes
            remitidos mediante el formulario de contacto, sobre la base de tu
            consentimiento expreso.
          </li>
          <li>
            <strong>Gestión de solicitudes de pedido:</strong> validar y tramitar las
            solicitudes enviadas desde el carrito para confirmar disponibilidad,
            tarifa y entrega, sobre la base de medidas precontractuales y ejecución de
            la relación comercial.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>3. Arquitectura sin base de datos propia</h2>
        <p>
          Este sitio web no utiliza bases de datos propias para almacenar perfiles de
          usuario, contraseñas ni datos bancarios. Los datos introducidos en los
          formularios se validan en el servidor y se remiten exclusivamente al canal
          externo de correo electrónico o gestión configurado por el titular.
        </p>
      </section>

      <section className="space-y-3">
        <h2>4. Conservación y derechos de las personas usuarias</h2>
        <p>
          Los datos se conservarán únicamente durante el tiempo necesario para atender
          la consulta o cumplir con las obligaciones legales aplicables. Puedes ejercer
          en cualquier momento tus derechos de acceso, rectificación, supresión,
          oposición, limitación y portabilidad escribiendo a{" "}
          <strong>{siteConfig.legal.dataProtectionEmail}</strong>.
        </p>
      </section>
    </LegalPageShell>
  );
}
