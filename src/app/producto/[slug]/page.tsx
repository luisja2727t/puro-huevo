import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, Snowflake, Utensils } from "lucide-react";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/services/catalog.service";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
} from "@/lib/seo/json-ld";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";
import { ProductCard } from "@/components/shop/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return buildPageMetadata({
      title: "Producto no encontrado",
      description: "El producto solicitado no está disponible.",
      path: `/producto/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: product.seo.title,
    description: product.seo.description,
    path: `/producto/${product.slug}`,
    image: product.image,
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.slug);

  return (
    <>
      <JsonLd data={buildProductJsonLd(product)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Tienda", path: "/tienda" },
          { name: product.name, path: `/producto/${product.slug}` },
        ])}
      />

      <div className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8">
        {/* Migas de pan */}
        <nav aria-label="Migas de pan" className="text-xs text-[#6B5446]">
          <Link href="/" className="hover:text-[#3C1E11]">
            Inicio
          </Link>{" "}
          <span aria-hidden="true">/</span>{" "}
          <Link href="/tienda" className="hover:text-[#3C1E11]">
            Tienda
          </Link>{" "}
          <span aria-hidden="true">/</span>{" "}
          <span className="font-semibold text-[#3C1E11]">{product.name}</span>
        </nav>

        {/* Ficha principal */}
        <section className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Galería / Fotografía */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#3C1E11]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#FFBC00] [clip-path:polygon(55%_0,100%_0,100%_100%,35%_100%)]"
              />
              <div className="relative aspect-[4/4] w-full sm:aspect-[4/4]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-8 drop-shadow-[0_24px_24px_rgba(30,12,4,0.45)] sm:p-12"
                />
              </div>
              <span
                className="absolute top-5 left-5 rounded-full px-4 py-1.5 text-xs font-bold tracking-[0.14em] uppercase shadow-xs"
                style={{
                  backgroundColor: product.theme.badgeBg,
                  color: product.theme.badgeText,
                }}
              >
                {product.shortName}
              </span>
            </div>
          </div>

          {/* Información y compra */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="eyebrow-label text-[#8A6540]">{product.eyebrow}</p>
            <h1 className="mt-2 font-editorial text-4xl font-bold text-[#3C1E11] sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-2 font-editorial text-xl italic text-[#8A4F00]">
              {product.tagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#6B5446]">
              {product.description}
            </p>

            <div className="mt-7">
              <ProductDetailClient product={product} />
            </div>

            {/* Usos culinarios + conservación */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#E2D9C8] pt-7 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E2D9C8] bg-white p-5">
                <div className="flex items-center gap-2 text-[#3C1E11]">
                  <Utensils className="h-4 w-4 text-[#8A4F00]" aria-hidden="true" />
                  <h2 className="font-editorial text-lg font-semibold">
                    Ideal en tu cocina
                  </h2>
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#6B5446]">
                  {product.culinaryUses.map((use) => (
                    <li key={use} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8A4F00]"
                        aria-hidden="true"
                      />
                      <span>{use}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E2D9C8] bg-white p-5">
                <div className="flex items-center gap-2 text-[#3C1E11]">
                  <Snowflake className="h-4 w-4 text-[#8A4F00]" aria-hidden="true" />
                  <h2 className="font-editorial text-lg font-semibold">
                    Conservación y referencia
                  </h2>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#6B5446]">
                  {product.conservationTip}
                </p>
                <p className="mt-3 border-t border-[#EFE7D8] pt-2.5 text-[11px] font-medium text-[#8A6540]">
                  {product.weightReference}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Productos relacionados */}
        <section
          aria-labelledby="relacionados-heading"
          className="mt-20 border-t border-[#E2D9C8] pt-14"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow-label text-[#8A6540]">Mismo origen</p>
              <h2
                id="relacionados-heading"
                className="mt-2 font-editorial text-3xl font-bold text-[#3C1E11]"
              >
                Otros tipos disponibles
              </h2>
            </div>
            <Link
              href="/tienda"
              className="text-sm font-semibold text-[#3C1E11] underline-offset-4 hover:text-[#8A4F00] hover:underline"
            >
              Ver toda la tienda →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
