import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CheckoutClient } from "@/components/shop/CheckoutClient";

export const metadata = buildPageMetadata({
  title: "Carrito y Solicitud de Pedido",
  description:
    "Revisa los huevos de campo seleccionados en tu carrito y envía tu solicitud de pedido con validación segura en servidor.",
  path: "/carrito",
  noIndex: true,
});

export default function CarritoPage() {
  return (
    <>
      <section className="border-b border-[#E2D9C8] bg-[#F5F0E4] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Migas de pan" className="text-xs text-[#6B5446]">
            <Link href="/" className="hover:text-[#3C1E11]">
              Inicio
            </Link>{" "}
            <span aria-hidden="true">/</span>{" "}
            <Link href="/tienda" className="hover:text-[#3C1E11]">
              Tienda
            </Link>{" "}
            <span aria-hidden="true">/</span>{" "}
            <span className="font-semibold text-[#3C1E11]">Carrito</span>
          </nav>

          <h1 className="mt-4 font-editorial text-4xl font-bold text-[#3C1E11] sm:text-5xl">
            Tu carrito de compra
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B5446] sm:text-base">
            Ajusta cantidades, comprueba tus formatos seleccionados y envía tu
            solicitud de pedido.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <CheckoutClient />
      </section>
    </>
  );
}
