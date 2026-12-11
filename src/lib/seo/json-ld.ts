import { siteConfig } from "@/config/site.config";
import type { Product } from "@/types/product";
import type { FaqItem } from "@/services/catalog.service";

export function buildOrganizationJsonLd() {
  const sameAs = [siteConfig.social.instagram, siteConfig.social.facebook].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: `${siteConfig.brand.name} · ${siteConfig.brand.subtitle}`,
    url: siteConfig.urls.siteUrl,
    logo: `${siteConfig.urls.siteUrl}/brand/logo-puro-huevo.svg`,
    description: siteConfig.brand.description,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteConfig.brand.name} · ${siteConfig.brand.subtitle}`,
    url: siteConfig.urls.siteUrl,
    inLanguage: siteConfig.brand.language,
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.urls.siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildProductJsonLd(product: Product) {
  const productUrl = `${siteConfig.urls.siteUrl}/producto/${product.slug}`;
  const pricedFormats = product.formats.filter(
    (fmt): fmt is typeof fmt & { price: number } =>
      typeof fmt.price === "number" && Number.isFinite(fmt.price)
  );

  const offers =
    pricedFormats.length > 0
      ? pricedFormats.map((fmt) => ({
          "@type": "Offer",
          sku: fmt.sku,
          name: fmt.label,
          priceCurrency: siteConfig.commerce.currency,
          price: fmt.price.toFixed(2),
          availability: product.available
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          url: productUrl,
        }))
      : {
          "@type": "Offer",
          priceCurrency: siteConfig.commerce.currency,
          availability: product.available
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          url: productUrl,
        };

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [`${siteConfig.urls.siteUrl}${product.image}`],
    sku: product.formats[0]?.sku ?? product.id,
    brand: {
      "@type": "Brand",
      name: siteConfig.brand.name,
    },
    category: "Huevos frescos",
    size: product.shortName,
    url: productUrl,
    offers,
  };
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
