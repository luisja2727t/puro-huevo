"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import type { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { buildOrderUrl, formatPrice } from "@/lib/format";
import { siteConfig } from "@/config/site.config";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, openDrawer } = useCart();
  // Por defecto AAA, el tipo más pedido
  const [selectedFormatId, setSelectedFormatId] = useState(
    product.formats[1]?.id ?? product.formats[0]?.id ?? ""
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const activeFormat =
    product.formats.find((fmt) => fmt.id === selectedFormatId) ?? product.formats[0];
  const total = activeFormat?.price != null ? activeFormat.price * quantity : null;
  const perEgg =
    activeFormat?.price != null ? Math.round(activeFormat.price / activeFormat.units) : null;

  const order = buildOrderUrl(
    `Hola Puro Huevo, quiero pedir ${quantity} × ${product.name} ${activeFormat?.label}.`
  );

  function handleAddToCart() {
    if (!activeFormat || !product.available) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      size: product.size,
      productName: product.name,
      formatId: activeFormat.id,
      formatLabel: `Huevo ${activeFormat.label}`,
      unitsPerPack: activeFormat.units,
      quantity,
      unitPrice: activeFormat.price,
      image: product.image,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
    openDrawer();
  }

  return (
    <article className="group flex flex-col rounded-[1.75rem] bg-white p-5 shadow-[0_20px_44px_-30px_rgba(60,30,17,0.55)]">
      {/* Empaque flotando sobre un fondo cálido, con la cifra como insignia */}
      <Link
        href={`/producto/${product.slug}`}
        className="relative -mx-1 -mt-1 block aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-[radial-gradient(85%_75%_at_50%_55%,#5A2F1A_0%,#3C1E11_75%)]"
      >
        {/* La imagen ya trae la insignia "N huevos" del empaque */}
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 22vw"
          className="object-contain p-4 drop-shadow-[0_18px_16px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.03]"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-[#FFBC00] px-3 py-1 text-[11px] font-bold text-[#3C1E11]">
            {product.badge}
          </span>
        )}
      </Link>

      <h3 className="mt-4 text-lg font-extrabold text-[#3C1E11]">
        <Link href={`/producto/${product.slug}`} className="hover:text-[#8A4F00]">
          {product.name}
        </Link>
      </h3>
      <p className="mt-0.5 text-sm text-[#6B5446]">{product.tagline}</p>

      {/* Tipo de huevo */}
      <div
        className="mt-4 grid grid-cols-3 gap-1 rounded-full bg-[#F5EFE4] p-1"
        role="group"
        aria-label="Tipo de huevo"
      >
        {product.formats.map((fmt) => {
          const active = fmt.id === activeFormat?.id;
          return (
            <button
              key={fmt.id}
              type="button"
              onClick={() => setSelectedFormatId(fmt.id)}
              aria-pressed={active}
              className={`min-h-[36px] rounded-full text-sm font-bold transition-colors ${
                active ? "bg-[#3C1E11] text-[#FFBC00]" : "text-[#3C1E11] hover:bg-white"
              }`}
            >
              {fmt.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-2xl leading-none font-black text-[#3C1E11]">{formatPrice(total)}</p>
          {perEgg != null && (
            <p className="mt-1 text-xs text-[#6B5446]">{formatPrice(perEgg)} c/u</p>
          )}
        </div>
        <div className="inline-flex items-center rounded-full border border-[#EBE1D3]" role="group" aria-label="Cantidad">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Disminuir cantidad"
            className="flex h-9 w-8 items-center justify-center text-[#3C1E11]"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[1.25rem] text-center text-sm font-bold" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(siteConfig.commerce.maxQuantityPerLine, q + 1))}
            aria-label="Aumentar cantidad"
            className="flex h-9 w-8 items-center justify-center text-[#3C1E11]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!product.available}
        className={`mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full text-sm font-bold transition-colors ${
          justAdded ? "bg-[#3C1E11] text-[#FFBC00]" : "bg-[#FFBC00] text-[#3C1E11] hover:bg-[#FFCC11]"
        }`}
      >
        {justAdded ? (
          <>
            <Check className="h-4 w-4" aria-hidden="true" /> Agregado
          </>
        ) : (
          "Comprar ahora →"
        )}
      </button>
      <a
        href={order.href}
        {...(order.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="mt-2 text-center text-sm font-semibold text-[#6B5446] underline-offset-4 hover:text-[#3C1E11] hover:underline"
      >
        o pídelo por WhatsApp
      </a>
    </article>
  );
}
