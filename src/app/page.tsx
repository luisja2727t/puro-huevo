import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ChevronDown, PackageCheck, Sunrise, Truck } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { getAvailableProducts, getFaqItems } from "@/services/catalog.service";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildOrderUrl } from "@/lib/format";
import { Hero } from "@/components/home/Hero";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";
import home from "@/data/home.json";

export const metadata = buildPageMetadata({
  title: `${siteConfig.brand.name} · Huevos frescos en presentaciones de 6, 12, 24 y 30`,
  description: siteConfig.brand.description,
  path: "/",
  image: "/images/huevos-hero.png",
});

const TRUST = [
  { icon: Sunrise, text: "Recolección diaria" },
  { icon: BadgeCheck, text: "Revisados uno por uno" },
  { icon: PackageCheck, text: "Empaque antigolpes" },
  { icon: Truck, text: "Envíos en Colombia" },
];

export default function HomePage() {
  const products = getAvailableProducts();
  const faqs = getFaqItems().slice(0, 4);
  const quote = buildOrderUrl("Hola Puro Huevo, quiero cotizar huevos al por mayor para mi negocio.");

  return (
    <>
      <Hero />

      {/* Garantías: una sola línea */}
      <section aria-label="Nuestras garantías" className="border-b border-[#EBE1D3] bg-white">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-3 px-4 py-5 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2.5 text-sm font-semibold text-[#3C1E11]">
              <Icon className="h-5 w-5 shrink-0 text-[#C98A00]" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </section>

      {/* PRESENTACIONES (mismo lenguaje visual que la pieza de empaques) */}
      <section
        id="presentaciones"
        aria-labelledby="presentaciones-heading"
        className="relative isolate overflow-hidden bg-[#FAF7F2] py-16 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-[340px] bg-[#3C1E11] sm:h-[300px]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-[340px] bg-[#FFBC00] [clip-path:polygon(90%_0,100%_0,100%_100%,74%_100%)] sm:h-[300px] md:[clip-path:polygon(62%_0,100%_0,100%_100%,44%_100%)]"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-[#FAF7F2]">
            <h2 id="presentaciones-heading" className="text-[1.9rem] leading-tight font-black sm:text-5xl">
              Nuevas <span className="text-[#FFBC00]">presentaciones</span>
            </h2>
            <p className="mt-2 text-base font-medium text-[#FAF7F2]/85 sm:text-lg">
              6, 12, 24 y 30 huevos para cada necesidad.
            </p>
          </div>
          <div className="mt-10">
            <ShopCatalogClient products={products} />
          </div>
        </div>
      </section>

      {/* MAYORISTAS: la foto se funde con el fondo por el corte diagonal */}
      <section
        id="mayoristas"
        aria-labelledby="mayoristas-heading"
        className="relative isolate overflow-hidden bg-[#3C1E11] text-[#FAF7F2]"
      >
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[55%] lg:block [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
          <Image
            src="/images/gallinas-pastoreo.webp"
            alt=""
            fill
            sizes="55vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3C1E11]/70 via-transparent to-transparent" />
        </div>

        <div className="relative h-56 sm:h-72 lg:hidden">
          <Image
            src="/images/gallinas-pastoreo.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3C1E11] via-[#3C1E11]/20 to-transparent" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-lg">
            <p className="eyebrow-label text-[#FFBC00]">Mayoristas y empresas</p>
            <h2 id="mayoristas-heading" className="mt-3 text-3xl leading-tight font-black sm:text-4xl">
              Huevo fresco para tu negocio, todas las semanas.
            </h2>
            <p className="mt-4 text-base leading-relaxed font-medium text-[#FAF7F2]/80">
              Restaurantes, panaderías, hoteles y tiendas: suministro programado, precio por
              volumen desde 10 cubetas y factura electrónica.
            </p>
            <a
              href={quote.href}
              {...(quote.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="mt-8 inline-flex min-h-[54px] items-center gap-2 rounded-full bg-[#FFBC00] px-8 text-base font-bold whitespace-nowrap text-[#3C1E11] transition-colors hover:bg-[#FFCC11]"
            >
              Cotizar ahora
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* NUESTRA GRANJA: foto a sangre con corte diagonal + 3 cifras */}
      <section aria-labelledby="granja-heading" className="relative isolate overflow-hidden bg-white">
        <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[44%] lg:[clip-path:polygon(0_0,100%_0,82%_100%,0_100%)]">
          <Image
            src="/images/recoleccion-diaria.webp"
            alt="Manos sosteniendo una cubeta de huevos recién recogidos junto a una gallina"
            fill
            sizes="(max-width: 1024px) 100vw, 44vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <div className="lg:ml-[46%]">
            <p className="eyebrow-label text-[#8A4F00]">Nuestra granja</p>
            <h2 id="granja-heading" className="mt-3 text-3xl leading-tight font-black text-[#3C1E11] sm:text-4xl">
              Se nota en la yema.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed font-medium text-[#6B5446]">
              No compramos huevo a terceros: lo producimos. Gallinas bien alimentadas, galpones
              ventilados y recolección diaria, del campo a tu mesa sin bodegas intermedias.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-4">
              {home.stats.map((stat) => (
                <div key={stat.label} className="border-l-4 border-[#FFBC00] pl-3">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-3xl font-black text-[#3C1E11] sm:text-4xl">{stat.value}</dd>
                  <dd className="mt-1 text-xs leading-snug font-medium text-[#6B5446] sm:text-sm">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES */}
      <section aria-labelledby="faq-heading" className="bg-[#FAF7F2] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 id="faq-heading" className="text-center text-3xl font-black text-[#3C1E11] sm:text-4xl">
            Preguntas frecuentes
          </h2>
          <div className="mt-8 divide-y divide-[#EBE1D3] rounded-3xl bg-white px-6 shadow-[0_20px_44px_-34px_rgba(60,30,17,0.5)]">
            {faqs.map((faq, i) => (
              <details key={faq.id} className="group py-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[#3C1E11] [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[#8A4F00] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-[#6B5446]">{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-center">
            <Link
              href="/preguntas-frecuentes"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3C1E11] underline-offset-4 hover:underline"
            >
              Ver todas las preguntas <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
