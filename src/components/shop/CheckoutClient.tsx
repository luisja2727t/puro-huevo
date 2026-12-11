"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppUrl, formatPrice } from "@/lib/format";
import type { ApiActionResponse } from "@/types/forms";
import type { ValidatedCartSummary } from "@/types/cart";

interface OrderResponseData {
  referenceId: string;
  deliveredExternally: boolean;
  summary: ValidatedCartSummary;
}

export function CheckoutClient() {
  const {
    items,
    isHydrated,
    totalItems,
    totalEggs,
    subtotal,
    hasAllPricesConfigured,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [formLoadedAt, setFormLoadedAt] = useState<number>(0);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<
    "entrega-domicilio" | "recogida-punto"
  >("entrega-domicilio");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [acceptConditions, setAcceptConditions] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [preparingPayment, setPreparingPayment] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "info" | "error";
    title: string;
    message: string;
    referenceId?: string;
  } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  useEffect(() => {
    setFormLoadedAt(Date.now());
  }, []);

  const whatsappSummaryMessage = items
    .map((item) => `- ${item.productName} (${item.formatLabel}) x ${item.quantity}`)
    .join("\n");

  const whatsappOrderUrl = buildWhatsAppUrl(
    `Hola, me gustaría realizar el siguiente pedido de Puro Huevo:\n${whatsappSummaryMessage}\nTotal huevos: ${totalEggs}`
  );

  async function handleSubmitOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0) return;

    setSubmitting(true);
    setFeedback(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          deliveryMethod,
          deliveryAddress,
          notes,
          acceptConditions,
          website,
          submittedAt: formLoadedAt,
          items: items.map((item) => ({
            productId: item.productId,
            formatId: item.formatId,
            quantity: item.quantity,
          })),
        }),
      });

      const result = (await response.json()) as ApiActionResponse<OrderResponseData>;

      if (!response.ok || !result.ok) {
        setFieldErrors(result.fieldErrors ?? {});
        setFeedback({
          type: "error",
          title: "No pudimos tramitar tu solicitud",
          message: result.message || "Revisa los campos del formulario.",
        });
        return;
      }

      if (result.code === "VALIDATED_NO_EXTERNAL_PROVIDER") {
        setFeedback({
          type: "info",
          title: "Pedido validado en servidor (sin proveedor externo activo)",
          message: result.message,
          referenceId: result.data?.referenceId,
        });
      } else {
        setFeedback({
          type: "success",
          title: "Solicitud de pedido enviada",
          message: result.message,
          referenceId: result.data?.referenceId,
        });
        clearCart();
      }
    } catch {
      setFeedback({
        type: "error",
        title: "Error de conexión",
        message: "No pudimos conectar con el servidor. Inténtalo nuevamente.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePrepareExternalPayment() {
    if (items.length === 0) return;
    setPreparingPayment(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerEmail: customerEmail || undefined,
          items: items.map((item) => ({
            productId: item.productId,
            formatId: item.formatId,
            quantity: item.quantity,
          })),
        }),
      });

      const result = (await response.json()) as ApiActionResponse;
      setFeedback({
        type: response.ok ? "success" : "info",
        title: "Pasarela de pago externa",
        message: result.message,
      });
    } catch {
      setFeedback({
        type: "error",
        title: "Error de conexión",
        message: "No se pudo consultar el estado de la pasarela externa.",
      });
    } finally {
      setPreparingPayment(false);
    }
  }

  if (!isHydrated) {
    return (
      <div className="rounded-3xl border border-[#E2D9C8] bg-white p-10 text-center text-sm text-[#6B5446]">
        Cargando tu carrito guardado en el navegador...
      </div>
    );
  }

  if (items.length === 0 && feedback?.type !== "success") {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-[#E2D9C8] bg-white p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF4D1] text-[#8A4F00]">
          <ShoppingBag className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="mt-5 font-editorial text-3xl font-semibold text-[#3C1E11]">
          Tu carrito está vacío
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#6B5446]">
          Explora nuestra tienda y agrega los huevos que mejor se adapten a tu cocina:
          AA, AAA o Jumbo.
        </p>
        <Link
          href="/tienda"
          className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#3C1E11] px-8 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2A140B]"
        >
          Ir a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Columna izquierda: resumen de artículos */}
      <div className="space-y-6 lg:col-span-7">
        {feedback && (
          <div
            role="status"
            className={`rounded-2xl border p-5 ${
              feedback.type === "success"
                ? "border-[#8A4F00]/40 bg-[#FFF4D1] text-[#3C1E11]"
                : feedback.type === "info"
                  ? "border-[#8A6540]/40 bg-[#F3EAD8] text-[#2A1A10]"
                  : "border-red-300 bg-red-50 text-red-900"
            }`}
          >
            <div className="flex items-start gap-3">
              {feedback.type === "error" ? (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              )}
              <div className="text-sm leading-relaxed">
                <p className="font-semibold">{feedback.title}</p>
                <p className="mt-1">{feedback.message}</p>
                {feedback.referenceId && (
                  <p className="mt-2 font-mono text-xs font-semibold">
                    Referencia: {feedback.referenceId}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {items.length > 0 && (
          <section
            aria-labelledby="cart-items-heading"
            className="rounded-3xl border border-[#E2D9C8] bg-white p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE7D8] pb-4">
              <div>
                <h2
                  id="cart-items-heading"
                  className="font-editorial text-2xl font-semibold text-[#3C1E11]"
                >
                  Resumen de tu selección
                </h2>
                <p className="text-xs text-[#6B5446]">
                  {totalItems} {totalItems === 1 ? "envase" : "envases"} · {totalEggs}{" "}
                  huevos en total
                </p>
              </div>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-semibold text-[#8A6540] underline-offset-4 hover:underline"
              >
                Vaciar carrito
              </button>
            </div>

            <ul className="divide-y divide-[#EFE7D8]">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.formatId}`}
                  className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center"
                >
                  <div className="flex flex-1 items-center gap-4">
                    <Link
                      href={`/producto/${item.slug}`}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#F3EAD8]"
                    >
                      <Image
                        src={item.image}
                        alt={item.productName}
                        fill
                        sizes="80px"
                        className="object-contain p-1"
                      />
                    </Link>

                    <div className="min-w-0">
                      <Link
                        href={`/producto/${item.slug}`}
                        className="font-editorial text-lg font-semibold text-[#3C1E11] hover:text-[#8A4F00]"
                      >
                        {item.productName}
                      </Link>
                      <p className="text-xs text-[#6B5446]">{item.formatLabel}</p>
                      <p className="mt-1 text-xs font-medium text-[#8A6540]">
                        {item.unitsPerPack * item.quantity} huevos
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="inline-flex items-center rounded-full border border-[#D8CCB7] bg-[#FAF7F2]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.formatId,
                            item.quantity - 1
                          )
                        }
                        aria-label="Reducir cantidad"
                        className="flex h-9 w-9 items-center justify-center text-[#3C1E11]"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[2rem] text-center text-sm font-semibold text-[#3C1E11]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.formatId,
                            item.quantity + 1
                          )
                        }
                        aria-label="Aumentar cantidad"
                        className="flex h-9 w-9 items-center justify-center text-[#3C1E11]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <span className="min-w-[6.5rem] text-right text-sm font-bold text-[#3C1E11]">
                      {item.unitPrice !== null
                        ? formatPrice(item.unitPrice * item.quantity)
                        : "Consultar"}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeItem(item.productId, item.formatId)}
                      aria-label={`Eliminar ${item.productName}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-[#8A6540] hover:bg-[#F3EAD8]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-[#E2D9C8] pt-5">
              <span className="text-sm font-medium text-[#6B5446]">
                Total calculado
              </span>
              <span className="font-editorial text-2xl font-bold text-[#3C1E11]">
                {subtotal !== null
                  ? formatPrice(subtotal)
                  : "Pendiente de confirmación"}
              </span>
            </div>
          </section>
        )}

        {/* Transparencia sobre arquitectura sin BD y pasarela externa */}
        <section className="rounded-3xl border border-[#E2D9C8] bg-[#F5F0E4] p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-[#8A4F00]"
              aria-hidden="true"
            />
            <div className="space-y-2 text-xs leading-relaxed text-[#6B5446] sm:text-sm">
              <p className="font-semibold text-[#3C1E11]">
                Validación segura en servidor y sin cobros simulados
              </p>
              <p>
                Esta aplicación funciona sin base de datos propia: el carrito se guarda
                únicamente en tu navegador y el servidor vuelve a validar todos los
                productos, formatos y tarifas contra el catálogo oficial antes de
                remitir tu pedido.
              </p>
              <p>
                Nunca solicitamos ni almacenamos datos bancarios en esta web. Si se
                activa el pago online, el cobro se delega íntegramente a una pasarela
                externa certificada (como Stripe Checkout).
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Columna derecha: formulario de solicitud de pedido */}
      {items.length > 0 && (
        <div className="lg:col-span-5">
          <section
            aria-labelledby="order-form-heading"
            className="rounded-3xl border border-[#E2D9C8] bg-white p-6 sm:p-8"
          >
            <h2
              id="order-form-heading"
              className="font-editorial text-2xl font-semibold text-[#3C1E11]"
            >
              Tramitar solicitud de pedido
            </h2>
            <p className="mt-1.5 text-sm text-[#6B5446]">
              Indícanos tus datos de contacto y modalidad preferida para confirmar
              disponibilidad y entrega.
            </p>

            <form onSubmit={handleSubmitOrder} className="mt-6 space-y-4" noValidate>
              {/* Campo honeypot invisible para frenar bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="order-website">No rellenar</label>
                <input
                  id="order-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="customerName"
                  className="block text-xs font-semibold tracking-[0.08em] text-[#3C1E11] uppercase"
                >
                  Nombre y apellidos *
                </label>
                <input
                  id="customerName"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8CCB7] bg-[#FAF7F2] px-3.5 text-sm text-[#2A1A10]"
                />
                {fieldErrors.customerName?.[0] && (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors.customerName[0]}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="customerEmail"
                    className="block text-xs font-semibold tracking-[0.08em] text-[#3C1E11] uppercase"
                  >
                    Correo electrónico *
                  </label>
                  <input
                    id="customerEmail"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8CCB7] bg-[#FAF7F2] px-3.5 text-sm text-[#2A1A10]"
                  />
                  {fieldErrors.customerEmail?.[0] && (
                    <p className="mt-1 text-xs text-red-700">
                      {fieldErrors.customerEmail[0]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="customerPhone"
                    className="block text-xs font-semibold tracking-[0.08em] text-[#3C1E11] uppercase"
                  >
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    id="customerPhone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8CCB7] bg-[#FAF7F2] px-3.5 text-sm text-[#2A1A10]"
                  />
                  {fieldErrors.customerPhone?.[0] && (
                    <p className="mt-1 text-xs text-red-700">
                      {fieldErrors.customerPhone[0]}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold tracking-[0.08em] text-[#3C1E11] uppercase">
                  Modalidad de entrega *
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("entrega-domicilio")}
                    aria-pressed={deliveryMethod === "entrega-domicilio"}
                    className={`min-h-[44px] rounded-xl border px-3 text-xs font-semibold transition-colors ${
                      deliveryMethod === "entrega-domicilio"
                        ? "border-[#3C1E11] bg-[#FFF4D1] text-[#3C1E11]"
                        : "border-[#D8CCB7] bg-[#FAF7F2] text-[#6B5446]"
                    }`}
                  >
                    Entrega a domicilio
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("recogida-punto")}
                    aria-pressed={deliveryMethod === "recogida-punto"}
                    className={`min-h-[44px] rounded-xl border px-3 text-xs font-semibold transition-colors ${
                      deliveryMethod === "recogida-punto"
                        ? "border-[#3C1E11] bg-[#FFF4D1] text-[#3C1E11]"
                        : "border-[#D8CCB7] bg-[#FAF7F2] text-[#6B5446]"
                    }`}
                  >
                    Recogida en punto
                  </button>
                </div>
              </div>

              {deliveryMethod === "entrega-domicilio" && (
                <div>
                  <label
                    htmlFor="deliveryAddress"
                    className="block text-xs font-semibold tracking-[0.08em] text-[#3C1E11] uppercase"
                  >
                    Dirección o localidad de entrega *
                  </label>
                  <input
                    id="deliveryAddress"
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Calle, número, código postal y localidad"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8CCB7] bg-[#FAF7F2] px-3.5 text-sm text-[#2A1A10]"
                  />
                  {fieldErrors.deliveryAddress?.[0] && (
                    <p className="mt-1 text-xs text-red-700">
                      {fieldErrors.deliveryAddress[0]}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="orderNotes"
                  className="block text-xs font-semibold tracking-[0.08em] text-[#3C1E11] uppercase"
                >
                  Observaciones (opcional)
                </label>
                <textarea
                  id="orderNotes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Franja horaria preferida o notas de entrega"
                  className="mt-1.5 w-full rounded-xl border border-[#D8CCB7] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2A1A10]"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#6B5446]">
                <input
                  type="checkbox"
                  checked={acceptConditions}
                  onChange={(e) => setAcceptConditions(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[#D8CCB7] accent-[#3C1E11]"
                />
                <span>
                  Acepto las{" "}
                  <Link
                    href="/legal/condiciones-compra"
                    className="font-semibold text-[#3C1E11] underline"
                  >
                    Condiciones de compra
                  </Link>{" "}
                  y la{" "}
                  <Link
                    href="/legal/politica-privacidad"
                    className="font-semibold text-[#3C1E11] underline"
                  >
                    Política de privacidad
                  </Link>
                  .
                </span>
              </label>
              {fieldErrors.acceptConditions?.[0] && (
                <p className="text-xs text-red-700">
                  {fieldErrors.acceptConditions[0]}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#3C1E11] px-6 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2A140B] disabled:opacity-60"
              >
                {submitting ? "Validando pedido..." : "Enviar solicitud de pedido"}
              </button>

              {hasAllPricesConfigured && (
                <button
                  type="button"
                  onClick={handlePrepareExternalPayment}
                  disabled={preparingPayment}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#3C1E11] px-6 text-sm font-semibold text-[#3C1E11] transition-colors hover:bg-[#FFF4D1] disabled:opacity-60"
                >
                  <CreditCard className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {preparingPayment
                      ? "Verificando pasarela..."
                      : "Pago online externo (Stripe)"}
                  </span>
                </button>
              )}

              {whatsappOrderUrl && (
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#8A4F00] bg-[#FFF4D1] px-6 text-sm font-semibold text-[#3C1E11] transition-colors hover:bg-[#e1ead2]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enviar este carrito por WhatsApp</span>
                </a>
              )}
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
