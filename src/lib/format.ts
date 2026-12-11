import { siteConfig } from "@/config/site.config";

export function formatPrice(price: number | null): string {
  if (price === null || !Number.isFinite(price)) {
    return "Consultar precio";
  }

  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: siteConfig.commerce.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function buildWhatsAppUrl(message: string): string | null {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  if (!digits) return null;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

/**
 * Enlace de pedido directo: WhatsApp si está configurado
 * (NEXT_PUBLIC_WHATSAPP_NUMBER) y, si no, el formulario de contacto.
 */
export function buildOrderUrl(message: string): { href: string; external: boolean } {
  const wa = buildWhatsAppUrl(message);
  return wa ? { href: wa, external: true } : { href: "/contacto", external: false };
}
