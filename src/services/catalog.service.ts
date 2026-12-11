import productsRaw from "@/data/products.json";
import faqRaw from "@/data/faq.json";
import storyRaw from "@/data/story.json";
import { siteConfig } from "@/config/site.config";
import type { EggSizeCode, Product } from "@/types/product";
import type { ValidatedCartLine, ValidatedCartSummary } from "@/types/cart";
import type { OrderRequestItemInput } from "@/types/forms";

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface StoryData {
  eyebrow: string;
  title: string;
  lead: string;
  sections: Array<{
    id: string;
    eyebrow: string;
    title: string;
    paragraphs: string[];
  }>;
  values: Array<{
    title: string;
    description: string;
  }>;
}

const catalog: Product[] = (productsRaw as Product[]).sort(
  (a, b) => a.sortOrder - b.sortOrder
);

export function getAllProducts(): Product[] {
  return catalog;
}

export function getAvailableProducts(): Product[] {
  return catalog.filter((product) => product.available);
}

export function getProductBySlug(slug: string): Product | undefined {
  return catalog.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return catalog.find((product) => product.id === id);
}

export function getProductBySize(size: EggSizeCode): Product | undefined {
  return catalog.find((product) => product.size === size);
}

export function getRelatedProducts(currentSlug: string): Product[] {
  return catalog.filter((product) => product.slug !== currentSlug && product.available);
}

export function getFaqItems(): FaqItem[] {
  return faqRaw as FaqItem[];
}

export function getStoryContent(): StoryData {
  return storyRaw as StoryData;
}

export interface CartValidationOutcome {
  ok: true;
  summary: ValidatedCartSummary;
}

export interface CartValidationFailure {
  ok: false;
  error: string;
}

/**
 * Recalcula SIEMPRE productos, formatos, unidades y precios directamente desde
 * `src/data/products.json`. Nunca confía en precios, nombres o subtotales enviados por el cliente.
 */
export function validateAndCalculateCart(
  items: OrderRequestItemInput[]
): CartValidationOutcome | CartValidationFailure {
  if (!Array.isArray(items) || items.length === 0) {
    return { ok: false, error: "El carrito no contiene productos válidos." };
  }

  // Agrupar líneas duplicadas del mismo producto + formato para evitar bypass de límites
  const aggregated = new Map<string, { productId: string; formatId: string; quantity: number }>();

  for (const rawItem of items) {
    const key = `${rawItem.productId}::${rawItem.formatId}`;
    const existing = aggregated.get(key);
    const nextQty = (existing?.quantity ?? 0) + rawItem.quantity;

    if (nextQty > siteConfig.commerce.maxQuantityPerLine) {
      return {
        ok: false,
        error: `La cantidad máxima permitida por producto y formato es de ${siteConfig.commerce.maxQuantityPerLine} unidades.`,
      };
    }

    aggregated.set(key, {
      productId: rawItem.productId,
      formatId: rawItem.formatId,
      quantity: nextQty,
    });
  }

  const lines: ValidatedCartLine[] = [];
  let totalItems = 0;
  let totalEggs = 0;
  let hasAllPricesConfigured = true;
  let subtotalAccumulator = 0;

  for (const entry of aggregated.values()) {
    const product = getProductById(entry.productId);
    if (!product || !product.available) {
      return {
        ok: false,
        error: "Alguno de los productos seleccionados ya no está disponible en el catálogo.",
      };
    }

    const format = product.formats.find((fmt) => fmt.id === entry.formatId);
    if (!format) {
      return {
        ok: false,
        error: `El formato seleccionado para ${product.name} no es válido.`,
      };
    }

    const unitPrice =
      typeof format.price === "number" && Number.isFinite(format.price) && format.price >= 0
        ? Math.round(format.price * 100) / 100
        : null;

    let lineTotal: number | null = null;
    if (unitPrice !== null) {
      lineTotal = Math.round(unitPrice * entry.quantity * 100) / 100;
      subtotalAccumulator = Math.round((subtotalAccumulator + lineTotal) * 100) / 100;
    } else {
      hasAllPricesConfigured = false;
    }

    const eggsForLine = format.units * entry.quantity;
    totalItems += entry.quantity;
    totalEggs += eggsForLine;

    lines.push({
      productId: product.id,
      slug: product.slug,
      size: product.size,
      name: product.name,
      formatId: format.id,
      formatLabel: format.label,
      sku: format.sku,
      unitsPerPack: format.units,
      quantity: entry.quantity,
      totalEggs: eggsForLine,
      unitPrice,
      lineTotal,
    });
  }

  return {
    ok: true,
    summary: {
      lines,
      totalItems,
      totalEggs,
      hasAllPricesConfigured,
      subtotal: hasAllPricesConfigured ? subtotalAccumulator : null,
      currency: siteConfig.commerce.currency,
    },
  };
}
