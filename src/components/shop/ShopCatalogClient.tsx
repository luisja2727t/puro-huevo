"use client";

import type { Product } from "@/types/product";
import { ProductCard } from "@/components/shop/ProductCard";

interface ShopCatalogClientProps {
  products: Product[];
}

/** Cuatro presentaciones: no hace falta filtro, todo se ve de un vistazo. */
export function ShopCatalogClient({ products }: ShopCatalogClientProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
