import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/json-ld";
import { JsonLd } from "@/components/ui/JsonLd";
import { ContactForm } from "@/components/forms/ContactForm";
import { buildWhatsAppUrl } from "@/lib/format";

export const metadata = buildPageMetadata({
  title: "Contacto · Puro Huevo",
  description:
    "Contacta con Puro Huevo para consultas sobre tipos de huevo, disponibilidad, formatos y pedidos.",
  path: "/contacto",
});

export default function ContactoPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hola, escribo desde la web de Puro Huevo para hacer una consulta."
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Contacto", path: "/contacto" },
        ])}
      />

      <section className="border-b border-[#E2D9C8] bg-[#F5F0E4] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Migas de pan" className="text-xs text-[#6B5446]">
            <Link href="/" className="hover:text-[#3C1E11]">
              Inicio
            </Link>{" "}
            <span aria-hidden="true">/</span>{" "}
            <span className="font-semibold text-[#3C1E11]">Contacto</span>
          </nav>

          <p className="eyebrow-label mt-5 text-[#8A6540]">Atención directa</p>
          <h1 className="mt-2 font-editorial text-4xl font-bold text-[#3C1E11] sm:text-5xl">
            Hablemos
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6B5446]">
            Estamos aquí para ayudarte con cualquier consulta sobre nuestros huevos,
            formatos disponibles, entregas o pedidos periódicos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Información configurable */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#E2D9C8] bg-[#FAF7F2] p-6 sm:p-8">
              <h2 className="font-editorial text-2xl font-semibold text-[#3C1E11]">
                Datos de contacto
              </h2>
              <p className="mt-2 text-sm text-[#6B5446]">
                Información editable de forma centralizada desde{" "}
                <code className="rounded bg-[#EFE7D8] px-1.5 py-0.5 text-xs">
                  src/config/site.config.ts
                </code>{" "}
                y variables de entorno.
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF4D1] text-[#8A4F00]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.08em] text-[#8A6540] uppercase">
                      Teléfono
                    </p>
                    <p className="mt-0.5 font-medium text-[#3C1E11]">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF4D1] text-[#8A4F00]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.08em] text-[#8A6540] uppercase">
                      WhatsApp
                    </p>
                    <p className="mt-0.5 font-medium text-[#3C1E11]">
                      {siteConfig.contact.whatsappDisplay}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF4D1] text-[#8A4F00]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.08em] text-[#8A6540] uppercase">
                      Correo electrónico
                    </p>
                    <p className="mt-0.5 break-all font-medium text-[#3C1E11]">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF4D1] text-[#8A4F00]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.08em] text-[#8A6540] uppercase">
                      Ubicación
                    </p>
                    <p className="mt-0.5 font-medium text-[#3C1E11]">
                      {siteConfig.contact.location}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF4D1] text-[#8A4F00]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.08em] text-[#8A6540] uppercase">
                      Horario de atención
                    </p>
                    <p className="mt-0.5 font-medium text-[#3C1E11]">
                      {siteConfig.contact.schedule}
                    </p>
                  </div>
                </li>
              </ul>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#3C1E11] px-6 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2A140B]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Abrir conversación por WhatsApp</span>
                </a>
              )}
            </div>

            {/* Redes sociales configurables */}
            <div className="rounded-3xl border border-[#E2D9C8] bg-white p-6">
              <h2 className="font-editorial text-xl font-semibold text-[#3C1E11]">
                Redes sociales y canales
              </h2>
              <p className="mt-2 text-sm text-[#6B5446]">
                {siteConfig.social.instagram || siteConfig.social.facebook
                  ? "Síguenos para descubrir nuestro día a día en el campo."
                  : "Añade tus enlaces oficiales de Instagram o Facebook en src/config/site.config.ts para mostrarlos aquí."}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {siteConfig.social.instagram && (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center rounded-full border border-[#3C1E11] px-4 text-xs font-semibold text-[#3C1E11] hover:bg-[#FFF4D1]"
                  >
                    Instagram
                  </a>
                )}
                {siteConfig.social.facebook && (
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center rounded-full border border-[#3C1E11] px-4 text-xs font-semibold text-[#3C1E11] hover:bg-[#FFF4D1]"
                  >
                    Facebook
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Formulario conectado a /api/contact */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
