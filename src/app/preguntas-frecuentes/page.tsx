import Link from "next/link";
import { getFaqItems } from "@/services/catalog.service";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo/json-ld";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export const metadata = buildPageMetadata({
  title: "Preguntas Frecuentes · Entregas, Pagos y Calidad",
  description:
    "Resuelve tus dudas sobre diferencias entre tipos AA, AAA y Jumbo, conservación adecuada de los huevos de campo, formatos de venta y gestión de pedidos.",
  path: "/preguntas-frecuentes",
});

export default function PreguntasFrecuentesPage() {
  const faqItems = getFaqItems();

  return (
    <>
      <JsonLd data={buildFaqJsonLd(faqItems)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Preguntas Frecuentes", path: "/preguntas-frecuentes" },
        ])}
      />

      <section className="border-b border-[#E2D9C8] bg-[#F5F0E4] py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Migas de pan" className="text-xs text-[#6B5446]">
            <Link href="/" className="hover:text-[#3C1E11]">
              Inicio
            </Link>{" "}
            <span aria-hidden="true">/</span>{" "}
            <span className="font-semibold text-[#3C1E11]">
              Preguntas Frecuentes
            </span>
          </nav>

          <p className="eyebrow-label mt-5 text-[#8A6540]">Ayuda y guía</p>
          <h1 className="mt-2 font-editorial text-4xl font-bold text-[#3C1E11] sm:text-5xl">
            Preguntas frecuentes
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6B5446]">
            Todo lo que necesitas saber sobre nuestros cuatro tipos de huevo, cómo conservar
            los huevos de campo en casa, formatos disponibles y cómo tramitar tus
            pedidos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <FaqAccordion items={faqItems} />

        <div className="mt-14 rounded-3xl border border-[#E2D9C8] bg-[#FFF4D1] p-7 text-center sm:p-10">
          <h2 className="font-editorial text-2xl font-bold text-[#3C1E11]">
            ¿Tienes alguna otra pregunta?
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-[#6B5446]">
            Si necesitas asesoramiento sobre formatos o entregas en tu zona, escríbenos
            y te atenderemos directamente.
          </p>
          <Link
            href="/contacto"
            className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#3C1E11] px-7 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2A140B]"
          >
            Ir a Contacto
          </Link>
        </div>
      </section>
    </>
  );
}
