import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  type?: "website" | "article";
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/hero-campo.jpg",
  noIndex = false,
  type = "website",
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${siteConfig.urls.siteUrl}${normalizedPath === "/" ? "" : normalizedPath}`;
  const fullImageUrl = image.startsWith("http")
    ? image
    : `${siteConfig.urls.siteUrl}${image}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: `${siteConfig.brand.name} · ${siteConfig.brand.subtitle}`,
      locale: siteConfig.brand.locale,
      type,
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [fullImageUrl],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}
