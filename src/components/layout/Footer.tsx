import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { buildOrderUrl } from "@/lib/format";
import { getAvailableProducts } from "@/services/catalog.service";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const order = buildOrderUrl("Hola Puro Huevo, quiero hacer un pedido.");
  const products = getAvailableProducts();

  return (
    <footer className="relative isolate overflow-hidden bg-[#2A140B] text-[#FAF7F2]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,#FFBC00_0_60%,#FFCC11_60%_100%)]"
      />
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 lg:px-8 lg:pb-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo inverted />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FAF7F2]/75">
              {siteConfig.brand.description}
            </p>
            <a
              href={order.href}
              {...(order.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FFBC00] px-6 text-sm font-extrabold text-[#3C1E11] transition-colors hover:bg-[#FFCC11]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Pedir por WhatsApp →
            </a>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow-label text-[#FFBC00]">Comprar</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {products.map((p) => (
                <li key={p.id}>
                  <Link href={`/producto/${p.slug}`} className="text-[#FAF7F2]/80 hover:text-[#FFBC00]">
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/carrito" className="text-[#FAF7F2]/80 hover:text-[#FFBC00]">
                  Mi carrito
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow-label text-[#FFBC00]">Puro Huevo</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[#FAF7F2]/80 hover:text-[#FFBC00]">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contacto" className="text-[#FAF7F2]/80 hover:text-[#FFBC00]">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="eyebrow-label text-[#FFBC00]">Contacto directo</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF7F2]/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FFBC00]" aria-hidden="true" />
                {siteConfig.contact.phoneDisplay}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFBC00]" aria-hidden="true" />
                <span className="break-all">{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFBC00]" aria-hidden="true" />
                {siteConfig.contact.location}
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FFBC00]" aria-hidden="true" />
                {siteConfig.contact.schedule}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF7F2]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {siteConfig.brand.name}. Todos los derechos reservados.</p>
          <nav aria-label="Enlaces legales" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/legal/aviso-legal" className="hover:text-[#FFBC00]">Aviso legal</Link>
            <Link href="/legal/politica-privacidad" className="hover:text-[#FFBC00]">Privacidad</Link>
            <Link href="/legal/politica-cookies" className="hover:text-[#FFBC00]">Cookies</Link>
            <Link href="/legal/condiciones-compra" className="hover:text-[#FFBC00]">Condiciones de compra</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
