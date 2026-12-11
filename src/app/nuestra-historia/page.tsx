import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Sprout, Sun } from "lucide-react";
import { getStoryContent } from "@/services/catalog.service";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/json-ld";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata = buildPageMetadata({
  title: "Nuestra Historia · Filosofía y Valores de Campo",
  description:
    "Conoce la historia, filosofía y valores de Puro Huevo: campo, naturaleza, tradición y confianza.",
  path: "/nuestra-historia",
  image: "/images/historia-campo.jpg",
});

const VALUE_ICONS = [Sprout, Leaf, Sun, ShieldCheck];

export default function NuestraHistoriaPage() {
  const story = getStoryContent();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Nuestra Historia", path: "/nuestra-historia" },
        ])}
      />

      {/* Cabecera */}
      <section className="border-b border-[#E2D9C8] bg-[#F5F0E4] py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="eyebrow-label text-[#8A6540]">{story.eyebrow}</p>
          <h1 className="mt-3 font-editorial text-4xl font-bold text-[#3C1E11] sm:text-5xl">
            {story.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#6B5446] sm:text-lg">
            {story.lead}
          </p>
        </div>
      </section>

      {/* Imagen editorial principal */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-[#E2D9C8] bg-[#E4D5B7]">
          <Image
            src="/images/historia-campo.jpg"
            alt="Huevos de campo en cesta de fibra natural rodeados de trigo y ramas de olivo"
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover"
          />
        </div>
      </section>

      {/* Secciones narrativas */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {story.sections.map((sec) => (
            <article
              key={sec.id}
              className="rounded-3xl border border-[#E2D9C8] bg-white p-7 sm:p-8"
            >
              <p className="eyebrow-label text-[#8A4F00]">{sec.eyebrow}</p>
              <h2 className="mt-2 font-editorial text-2xl font-bold text-[#3C1E11] sm:text-3xl">
                {sec.title}
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#6B5446] sm:text-base">
                {sec.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Valores */}
      <section className="border-y border-[#E2D9C8] bg-[#FFF4D1] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="eyebrow-label text-[#8A4F00]">Nuestros pilares</p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-[#3C1E11] sm:text-4xl">
              Valores que guían cada día
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {story.values.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <div
                  key={val.title}
                  className="rounded-3xl border border-[#F3E3B5] bg-[#FAF7F2] p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF4D1] text-[#8A4F00]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-editorial text-xl font-semibold text-[#3C1E11]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B5446]">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-editorial text-3xl font-bold text-[#3C1E11]">
          Descubre nuestros cuatro tipos de huevo
        </h2>
        <p className="mt-3 text-base text-[#6B5446]">
          Elige entre AA, AAA y Jumbo según tu receta o tu ritmo diario.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/tienda"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#3C1E11] px-8 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2A140B]"
          >
            <span>Ir a la tienda</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contacto"
            className="inline-flex min-h-[48px] items-center rounded-full border border-[#3C1E11] px-7 text-sm font-semibold text-[#3C1E11] transition-colors hover:bg-[#F3EAD8]"
          >
            Hablar con nosotros
          </Link>
        </div>
      </section>
    </>
  );
}
