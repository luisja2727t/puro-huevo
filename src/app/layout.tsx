import type { Metadata, Viewport } from "next";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "./globals.css";
import { siteConfig } from "@/config/site.config";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo/json-ld";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.urls.siteUrl),
  title: {
    default: `${siteConfig.brand.name} · ${siteConfig.brand.subtitle}`,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description: siteConfig.brand.description,
  openGraph: {
    type: "website",
    locale: siteConfig.brand.locale,
    siteName: `${siteConfig.brand.name} · ${siteConfig.brand.subtitle}`,
    url: siteConfig.urls.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#3C1E11",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={siteConfig.brand.language}>
      <body className="flex min-h-screen flex-col bg-crema text-ink">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#3C1E11] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#FAF7F2]"
        >
          Saltar al contenido principal
        </a>

        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd()} />

        <CartProvider>
          <Header />
          <main id="contenido-principal" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <WhatsAppFloat />
          <CookieBanner />
        </CartProvider>
      </body>
    </html>
  );
}
