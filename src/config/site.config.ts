export interface SiteConfig {
  brand: {
    name: string;
    subtitle: string;
    claim: string;
    heroEyebrow: string;
    heroTitleLead: string;
    heroTitleAccent: string;
    heroSubtitle: string;
    description: string;
    locale: string;
    language: string;
  };
  urls: {
    siteUrl: string;
  };
  contact: {
    /**
     * Configura estos datos mediante variables de entorno (.env.local) o directamente aquí
     * antes de publicar en producción. No se inventan datos comerciales reales.
     */
    phoneDisplay: string;
    whatsappNumber: string;
    whatsappDisplay: string;
    email: string;
    location: string;
    schedule: string;
  };
  social: {
    instagram: string;
    facebook: string;
    whatsappChannelLabel: string;
  };
  legal: {
    companyName: string;
    taxId: string;
    registeredAddress: string;
    registryInfo: string;
    dataProtectionEmail: string;
    lastUpdated: string;
  };
  commerce: {
    currency: string;
    currencySymbol: string;
    maxQuantityPerLine: number;
    maxDistinctLines: number;
    pricesConfiguredNotice: string;
    shippingNotice: string;
  };
  navigation: ReadonlyArray<{
    label: string;
    href: string;
  }>;
}

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
const normalizedSiteUrl = rawSiteUrl.replace(/\/+$/, "");

const envPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "";
const envWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";
const envEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";

export const siteConfig: SiteConfig = {
  brand: {
    name: "Puro Huevo",
    subtitle: "Huevos frescos de Colombia",
    claim: "Del galpón a tu mesa en 24 horas.",
    heroEyebrow: "RECOLECCIÓN DIARIA · ENVÍOS EN COLOMBIA",
    heroTitleLead: "Puro",
    heroTitleAccent: "Huevo",
    heroSubtitle: "Frescura que se nota en la yema.",
    description:
      "Puro Huevo: huevos frescos AA, AAA y Jumbo recogidos cada día, en presentaciones de 6, 12, 24 y 30 para hogares y negocios en Colombia.",
    locale: "es_CO",
    language: "es",
  },
  urls: {
    siteUrl: normalizedSiteUrl,
  },
  contact: {
    phoneDisplay: envPhone || "[TU NÚMERO]",
    whatsappNumber: envWhatsapp,
    whatsappDisplay: envWhatsapp || "[TU WHATSAPP]",
    email: envEmail || "[TU CORREO ELECTRÓNICO]",
    location: "[MUNICIPIO / DEPARTAMENTO DE LA GRANJA]",
    schedule: "Lun a Sáb · 7:00 a. m. – 6:00 p. m.",
  },
  social: {
    instagram: "",
    facebook: "",
    whatsappChannelLabel: "Pedidos y atención por WhatsApp",
  },
  legal: {
    companyName: "[RAZÓN SOCIAL DE LA EMPRESA]",
    taxId: "[NIT]",
    registeredAddress: "[DOMICILIO SOCIAL COMPLETO]",
    registryInfo: "[DATOS DE INSCRIPCIÓN EN EL REGISTRO MERCANTIL, SI PROCEDE]",
    dataProtectionEmail: envEmail || "[EMAIL DE PROTECCIÓN DE DATOS]",
    lastUpdated: "Pendiente de revisión legal definitiva antes de publicación",
  },
  commerce: {
    currency: "COP",
    currencySymbol: "$",
    maxQuantityPerLine: 50,
    maxDistinctLines: 20,
    pricesConfiguredNotice:
      "Los precios y formatos se gestionan directamente desde el archivo local src/data/products.json.",
    shippingNotice:
      "Las condiciones de entrega, zonas de reparto y recogida se confirman al validar cada pedido según la configuración comercial vigente.",
  },
  navigation: [
    { label: "Tienda", href: "/tienda" },
    { label: "Mayoristas y Empresas", href: "/#mayoristas" },
    { label: "Nuestra Granja", href: "/nuestra-historia" },
    { label: "Preguntas Frecuentes", href: "/preguntas-frecuentes" },
  ],
};
