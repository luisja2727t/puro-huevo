import { buildPageMetadata } from "@/lib/seo/metadata";
import { LegalPageShell } from "@/components/layout/LegalPageShell";

export const metadata = buildPageMetadata({
  title: "Política de Cookies",
  description:
    "Detalle del almacenamiento técnico utilizado en el navegador para el carrito y las preferencias de usuario.",
  path: "/legal/politica-cookies",
});

export default function PoliticaCookiesPage() {
  return (
    <LegalPageShell
      title="Política de cookies"
      subtitle="Uso minimalista de almacenamiento técnico esencial en el navegador, sin publicidad intrusiva."
    >
      <section className="space-y-3">
        <h2>1. ¿Qué tecnologías de almacenamiento utiliza esta web?</h2>
        <p>
          Esta web prioriza la privacidad y funciona sin cookies publicitarias ni de
          seguimiento entre sitios. Para ofrecerte una experiencia cómoda sin bases de
          datos de sesión, empleamos únicamente almacenamiento local del navegador (
          <code>localStorage</code>) estrictamente técnico:
        </p>
        <ul>
          <li>
            <strong>ph_cart_v1:</strong> guarda localmente los productos, formatos y
            cantidades que añades a tu carrito para que no los pierdas al navegar
            entre páginas.
          </li>
          <li>
            <strong>ph_cookie_pref_v1:</strong> recuerda tu preferencia sobre este
            aviso informativo para no mostrártelo repetidamente.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2>2. Cookies de terceros</h2>
        <p>
          De forma predeterminada no se cargan scripts analíticos ni píxeles de
          terceros. Si en el futuro el titular integrase una pasarela de pago externa
          (por ejemplo, Stripe Checkout) o analítica consentida, esta política deberá
          actualizarse antes de su activación.
        </p>
      </section>

      <section className="space-y-3">
        <h2>3. Cómo gestionar o borrar el almacenamiento local</h2>
        <p>
          Puedes eliminar los datos guardados en cualquier momento vaciando tu carrito
          desde la propia tienda o borrando las cookies y datos de sitios web desde la
          configuración de tu navegador (Chrome, Safari, Firefox o Edge).
        </p>
      </section>
    </LegalPageShell>
  );
}
