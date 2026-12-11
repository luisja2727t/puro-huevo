import { buildOrderUrl } from "@/lib/format";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";

export function WhatsAppFloat() {
  const order = buildOrderUrl("Hola Puro Huevo, quiero hacer un pedido.");
  return (
    <a
      href={order.href}
      {...(order.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label="Pedir por WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
