"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import type { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppUrl, formatPrice } from "@/lib/format";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addItem, openDrawer } = useCart();
  const [selectedFormatId, setSelectedFormatId] = useState(
    product.formats[0]?.id ?? ""
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const activeFormat =
    product.formats.find((fmt) => fmt.id === selectedFormatId) ?? product.formats[0];

  const totalEggs = activeFormat ? activeFormat.units * quantity : 0;

  const whatsappHref = activeFormat
    ? buildWhatsAppUrl(
        `Hola, me gustaría solicitar ${quantity} x ${product.name} (${activeFormat.label}).`
      )
    : null;

  function handleAdd() {
    if (!activeFormat || !product.available) return;

    addItem({
      productId: product.id,
      slug: product.slug,
      size: product.size,
      productName: product.name,
      formatId: activeFormat.id,
      formatLabel: activeFormat.label,
      unitsPerPack: activeFormat.units,
      quantity,
      unitPrice: activeFormat.price,
      image: product.image,
    });

    setAdded(true);
    openDrawer();
    setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E2D9C8] bg-[#F5F0E4] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold tracking-[0.12em] text-[#6B5446] uppercase">
              Precio
            </span>
            <p className="mt-1 font-editorial text-3xl font-bold text-[#3C1E11]">
              {formatPrice(activeFormat?.price ?? null)}
            </p>
          </div>
        </div>
        {activeFormat?.price === null && (
          <p className="mt-3 text-xs leading-relaxed text-[#6B5446]">
            Tarifa configurable según temporada. Puedes añadir este producto al carrito
            para solicitar presupuesto y disponibilidad sin compromiso.
          </p>
        )}
      </div>

      {/* Formatos de venta */}
      <div>
        <span className="block text-xs font-semibold tracking-[0.14em] text-[#6B5446] uppercase">
          Elige el tipo de huevo
        </span>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {product.formats.map((format) => {
            const isSelected = format.id === activeFormat?.id;
            return (
              <button
                key={format.id}
                type="button"
                onClick={() => setSelectedFormatId(format.id)}
                aria-pressed={isSelected}
                className={`flex min-h-[58px] flex-col items-start justify-center rounded-2xl border px-4 py-3 text-left transition-colors ${
                  isSelected
                    ? "border-[#3C1E11] bg-[#FFF4D1] text-[#3C1E11]"
                    : "border-[#D8CCB7] bg-white text-[#2A1A10] hover:border-[#8A4F00]"
                }`}
              >
                <span className="text-sm font-semibold">{format.label}</span>
                <span className="mt-0.5 text-xs text-[#6B5446]">
                  {format.price !== null
                    ? formatPrice(format.price)
                    : `SKU: ${format.sku} · Precio configurable`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selector de cantidad + botón principal */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="inline-flex h-[52px] items-center justify-between rounded-full border border-[#D8CCB7] bg-white px-2 sm:w-40">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Disminuir cantidad"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#3C1E11] hover:bg-[#F3EAD8]"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="text-base font-bold text-[#3C1E11]">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(50, q + 1))}
            aria-label="Aumentar cantidad"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#3C1E11] hover:bg-[#F3EAD8]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={!product.available}
          className={`inline-flex min-h-[52px] flex-1 items-center justify-center gap-2.5 rounded-full px-7 text-sm font-semibold transition-colors ${
            added
              ? "bg-[#8A4F00] text-[#FAF7F2]"
              : "bg-[#3C1E11] text-[#FAF7F2] hover:bg-[#2A140B]"
          }`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Añadido ({totalEggs} huevos)</span>
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Añadir al carrito · {totalEggs} huevos</span>
            </>
          )}
        </button>
      </div>

      {/* Acción secundaria WhatsApp o Contacto */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#3C1E11] px-5 text-sm font-semibold text-[#3C1E11] transition-colors hover:bg-[#FFF4D1]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Pedir este huevo por WhatsApp</span>
          </a>
        ) : (
          <Link
            href="/contacto"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#3C1E11] px-5 text-sm font-semibold text-[#3C1E11] transition-colors hover:bg-[#FFF4D1]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Consultar disponibilidad o tarifa</span>
          </Link>
        )}
      </div>
    </div>
  );
}
