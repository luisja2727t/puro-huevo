import { siteConfig } from "@/config/site.config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { LegalPageShell } from "@/components/layout/LegalPageShell";

export const metadata = buildPageMetadata({
  title: "Condiciones de Compra",
  description:
    "Condiciones generales aplicables a la solicitud de pedidos, tarifas configurables, entregas y pagos externos en Puro Huevo.",
  path: "/legal/condiciones-compra",
});

export default function CondicionesCompraPage() {
  return (
    <LegalPageShell
      title="Condiciones de compra"
      subtitle="Información clara sobre disponibilidad por tipo de huevo, precios configurables, pedidos y entregas."
    >
      <section className="space-y-3">
        <h2>1. Catálogo y disponibilidad natural</h2>
        <p>
          Los huevos comercializados en esta tienda online corresponden a las tipos de huevo{" "}
          <strong>AA, AAA y Jumbo</strong>. Al tratarse de un producto natural de
          campo, la disponibilidad de determinados tipos —en especial las de mayor
          calibre— puede variar según la puesta diaria.
        </p>
      </section>

      <section className="space-y-3">
        <h2>2. Precios y formatos configurables</h2>
        <p>
          Los formatos y tarifas mostrados en el catálogo se configuran directamente
          por el titular. Cuando un formato muestre «Consultar precio», el envío de la
          solicitud de pedido no implica ningún compromiso de pago automático hasta
          que la empresa confirme el presupuesto vigente y la disponibilidad.
        </p>
      </section>

      <section className="space-y-3">
        <h2>3. Proceso de pedido y pasarela de pago</h2>
        <p>
          El cliente puede preparar su selección en el carrito y remitir una solicitud
          de pedido que es validada íntegramente en servidor contra el catálogo
          vigente. En caso de habilitarse pago online, el cobro se realizará siempre a
          través de una pasarela de pago externa segura; esta web nunca solicita ni
          almacena números de tarjeta o credenciales bancarias.
        </p>
      </section>

      <section className="space-y-3">
        <h2>4. Entregas, recogidas e incidencias</h2>
        <p>
          {siteConfig.commerce.shippingNotice} Al tratarse de un alimento fresco y
          perecedero, revisa tu pedido al recibirlo y comunícanos cualquier incidencia
          lo antes posible a través de{" "}
          <strong>{siteConfig.contact.email}</strong> o{" "}
          <strong>{siteConfig.contact.phoneDisplay}</strong>.
        </p>
      </section>
    </LegalPageShell>
  );
}
