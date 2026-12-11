import type { EggSizeCode } from "./product";

export interface CartItem {
  productId: string;
  slug: string;
  size: EggSizeCode;
  productName: string;
  formatId: string;
  formatLabel: string;
  unitsPerPack: number;
  quantity: number;
  /**
   * Precio informativo mostrado en cliente. El servidor SIEMPRE ignora este valor
   * y recalcula desde `src/data/products.json`.
   */
  unitPrice: number | null;
  image: string;
}

export interface ValidatedCartLine {
  productId: string;
  slug: string;
  size: EggSizeCode;
  name: string;
  formatId: string;
  formatLabel: string;
  sku: string;
  unitsPerPack: number;
  quantity: number;
  totalEggs: number;
  unitPrice: number | null;
  lineTotal: number | null;
}

export interface ValidatedCartSummary {
  lines: ValidatedCartLine[];
  totalItems: number;
  totalEggs: number;
  hasAllPricesConfigured: boolean;
  subtotal: number | null;
  currency: string;
}
