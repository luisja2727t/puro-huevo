import Link from "next/link";
import { Info } from "lucide-react";
import { getAllProducts } from "@/services/catalog.service";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/json-ld";
import { JsonLd } from "@/components/ui/JsonLd";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";
import { siteConfig } from "@/config/site.config";

export const metadata = buildPageMetadata({
  title: "Tienda de Puro Huevo · AA, AAA y Jumbo",
  description:
    "Explora nuestra tienda online de huevos frescos de producción propia en tipos AA, AAA y Jumbo. Elige formato, cantidad y añade fácilmente a tu carrito.",
  path: "/tienda",
});

export default function TiendaPage() {
  const products = getAllProducts();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Tienda", path: "/tienda" },
        ])}
      />

      <section className="border-b border-[#E2D9C8] bg-[#F5F0E4] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Migas de pan" className="text-xs text-[#6B5446]">
            <Link href="/" className="hover:text-[#3C1E11]">
              Inicio
            </Link>{" "}
            <span aria-hidden="true">/</span>{" "}
            <span className="font-semibold text-[#3C1E11]">Tienda</span>
          </nav>

          <p className="eyebrow-label mt-5 text-[#8A6540]">Catálogo online</p>
          <h1 className="mt-2 font-editorial text-4xl font-bold text-[#3C1E11] sm:text-5xl">
            Nuestros huevos de campo
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6B5446]">
            Cuatro tipos, la misma frescura. Selecciona el formato y la cantidad de cada
            presentación para agregarla a tu carrito y gestionar tu solicitud de forma cómoda y
            transparente.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ShopCatalogClient products={products} />

        {/* Aviso transparente sobre configuración de precios */}
        <aside className="mt-12 flex items-start gap-3 rounded-2xl border border-[#E2D9C8] bg-[#F5F0E4] p-5 text-xs leading-relaxed text-[#6B5446] sm:text-sm">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#8A4F00]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#3C1E11]">
              Información sobre formatos, tarifas y pedidos
            </p>
            <p className="mt-1">{siteConfig.commerce.shippingNotice}</p>
          </div>
        </aside>
      </section>
    </>
  );
}
