/** Presentación: número de huevos por empaque. */
export type EggSizeCode = "6" | "12" | "24" | "30";

export interface ProductFormatOption {
  id: string;
  label: string;
  units: number;
  /**
   * Precio configurable por formato en la divisa definida en `siteConfig.commerce.currency`.
   * Mantener en `null` si prefieres mostrar "Consultar precio" sin publicar tarifas fijas.
   */
  price: number | null;
  sku: string;
}

export interface ProductTheme {
  surfaceBg: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  darkSurface?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  size: EggSizeCode;
  name: string;
  shortName: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  description: string;
  culinaryUses: string[];
  conservationTip: string;
  weightReference: string;
  image: string;
  imageAlt: string;
  available: boolean;
  /** Etiqueta comercial opcional, p. ej. "Más vendido" o "Ahorro familiar". */
  badge?: string;
  featured: boolean;
  sortOrder: number;
  formats: ProductFormatOption[];
  theme: ProductTheme;
  seo: {
    title: string;
    description: string;
  };
}
