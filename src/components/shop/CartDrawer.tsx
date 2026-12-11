"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    totalItems,
    totalEggs,
    subtotal,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2A140B]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compra"
    >
      <button
        type="button"
        aria-label="Cerrar carrito"
        onClick={closeDrawer}
        className="flex-1 cursor-default"
      />

      <div className="flex h-full w-full max-w-md flex-col bg-[#FAF7F2] shadow-2xl">
        {/* Cabecera */}
        <div className="flex items-center justify-between border-b border-[#E2D9C8] px-6 py-5">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#3C1E11]">
              Tu carrito
            </h2>
            <p className="text-xs text-[#6B5446]">
              {totalItems === 0
                ? "Aún no has agregado cubetas"
                : `${totalItems} ${totalItems === 1 ? "envase" : "envases"} · ${totalEggs} huevos`}
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Cerrar panel del carrito"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8CCB7] text-[#3C1E11] transition-colors hover:bg-[#F3EAD8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Lista */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF4D1] text-[#8A4F00]">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="mt-5 font-editorial text-xl font-semibold text-[#3C1E11]">
                Tu cesta está vacía
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#6B5446]">
                Descubre nuestras cuatro tipos —AA, AAA y Jumbo— y elige la que
                mejor encaja con tu cocina.
              </p>
              <Link
                href="/tienda"
                onClick={closeDrawer}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#3C1E11] px-6 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2A140B]"
              >
                Ir a la tienda
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.formatId}`}
                  className="flex gap-4 rounded-2xl border border-[#E2D9C8] bg-white p-3.5"
                >
                  <Link
                    href={`/producto/${item.slug}`}
                    onClick={closeDrawer}
                    className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F3EAD8]"
                  >
                    <Image
                      src={item.image}
                      alt={item.productName}
                      fill
                      sizes="80px"
                      className="object-contain p-1"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/producto/${item.slug}`}
                          onClick={closeDrawer}
                          className="block truncate font-editorial text-base font-semibold text-[#3C1E11] hover:text-[#8A4F00]"
                        >
                          {item.productName}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#6B5446]">
                          {item.formatLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.formatId)}
                        aria-label={`Eliminar ${item.productName} (${item.formatLabel})`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#8A6540] transition-colors hover:bg-[#F3EAD8]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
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
                          className="flex h-8 w-8 items-center justify-center text-[#3C1E11] hover:text-[#8A4F00]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[2rem] text-center text-xs font-semibold text-[#3C1E11]">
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
                          className="flex h-8 w-8 items-center justify-center text-[#3C1E11] hover:text-[#8A4F00]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#3C1E11]">
                        {item.unitPrice !== null
                          ? formatPrice(item.unitPrice * item.quantity)
                          : "Consultar precio"}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Pie del carrito */}
        {items.length > 0 && (
          <div className="border-t border-[#E2D9C8] bg-[#F5F0E4] px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6B5446]">Total estimado</span>
              <span className="font-editorial text-xl font-bold text-[#3C1E11]">
                {subtotal !== null ? formatPrice(subtotal) : "A confirmar según tarifa"}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#6B5446]">
              Tu selección se guarda localmente en tu navegador y se valida siempre en
              servidor antes de tramitar el pedido.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                href="/carrito"
                onClick={closeDrawer}
                className="flex min-h-[46px] items-center justify-center rounded-full bg-[#3C1E11] px-6 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2A140B]"
              >
                Revisar y tramitar pedido
              </Link>
              <button
                type="button"
                onClick={closeDrawer}
                className="min-h-[42px] rounded-full border border-[#3C1E11]/25 px-6 text-sm font-medium text-[#3C1E11] transition-colors hover:bg-[#EBE2CE]"
              >
                Seguir explorando
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
