# Huevos de Campo · Producción Orgánica — Web & Tienda Online (Sin Base de Datos)

Aplicación web Full Stack desarrollada con **Next.js (App Router)**, **React**, **TypeScript** y **Tailwind CSS**, diseñada bajo la identidad corporativa de **Huevos de Campo · Producción Orgánica** (*Cuatro tallas. Un mismo origen.*).

Funciona **100 % sin bases de datos SQL ni NoSQL** (sin PostgreSQL, MySQL, MongoDB, Firebase ni Supabase), priorizando el rendimiento, la seguridad informática, el SEO técnico y una experiencia Mobile First coherente en móviles, tablets y escritorio.

---

## 1. Arquitectura y gestión de datos sin base de datos

| Necesidad | Solución implementada | Archivo / Ubicación |
| --- | --- | --- |
| Catálogo de productos (M, L, XL, Jumbo) | Archivo local JSON editable | `src/data/products.json` |
| Preguntas frecuentes | Archivo local JSON editable | `src/data/faq.json` |
| Historia, filosofía y valores | Archivo local JSON editable | `src/data/story.json` |
| Datos de empresa, contacto, WhatsApp y legales | Archivo de configuración + `.env.local` | `src/config/site.config.ts` |
| Carrito de compra | Estado React + `localStorage` (`hdc_cart_v1`) con sincronización entre pestañas | `src/context/CartContext.tsx` |
| Preferencias de cookies | `localStorage` (`hdc_cookie_pref_v1`) sin rastreadores de terceros | `src/components/layout/CookieBanner.tsx` |
| Formularios de contacto y pedidos | Route Handlers de Next.js con validación servidor + reenvío externo (Webhook HTTPS o Resend) | `src/app/api/contact/route.ts`, `src/app/api/orders/route.ts` |
| Preparación de pasarela de pago | Endpoint validado en servidor listo para Stripe Checkout (sin almacenar tarjetas ni simular cobros) | `src/app/api/checkout/route.ts` |

### ¿Qué mecanismo externo se necesita para gestionar pedidos de forma persistente?

Dado que esta arquitectura **no simula persistencia inexistente ni instala una base de datos**, para registrar y gestionar pedidos de manera persistente en producción debes conectar **al menos uno** de los siguientes servicios externos ya contemplados en `src/services/notification.service.ts`:

1. **Webhook HTTPS (`EXTERNAL_ORDERS_WEBHOOK_URL` + `EXTERNAL_WEBHOOK_SECRET`)**:
   - Conecta directamente con **Make**, **Zapier**, **n8n**, **Google Apps Script (Google Sheets)**, **Airtable** o el **ERP/CRM** de la empresa.
   - Incluye firma criptográfica `X-Signature-SHA256` (HMAC-SHA256) cuando se define `EXTERNAL_WEBHOOK_SECRET`.
2. **Correo transaccional mediante API (`RESEND_API_KEY` + `NOTIFICATION_EMAIL_FROM` + `NOTIFICATION_EMAIL_TO`)**:
   - Envía cada solicitud de pedido y consulta de contacto validada directamente al buzón comercial de la empresa.
3. **Pedidos directos por WhatsApp (`NEXT_PUBLIC_WHATSAPP_NUMBER`)**:
   - Habilita los botones de pedido directo con el resumen automático del carrito o de la talla seleccionada.
4. **Pasarela de pago externa (`STRIPE_SECRET_KEY`)**:
   - Cuando definas precios numéricos en `src/data/products.json`, puedes activar **Stripe Checkout** (u otra pasarela alojada externamente) en `src/app/api/checkout/route.ts`. Los pedidos pagados quedan persistidos en el panel de Stripe y pueden disparar webhooks de confirmación sin que la web toque nunca datos de tarjeta.

---

## 2. Estructura del proyecto

```text
├── .env.example
├── next.config.ts               # Optimización de imágenes y cabeceras HTTP de seguridad (CSP, HSTS, etc.)
├── public/
│   ├── brand/                   # Logotipo vectorial fiel a la identidad corporativa
│   └── images/                  # Fotografías editoriales de campo y de las 4 tallas
└── src/
    ├── app/
    │   ├── layout.tsx           # Layout raíz, fuentes optimizadas, JSON-LD global, Header/Footer/Carrito
    │   ├── page.tsx             # Home (SSG)
    │   ├── tienda/              # Catálogo interactivo con filtro por tallas
    │   ├── producto/[slug]/     # Fichas individuales estáticas (SSG) con Schema.org Product
    │   ├── nuestra-historia/    # Presentación, filosofía y valores
    │   ├── contacto/            # Formulario validado + información configurable
    │   ├── preguntas-frecuentes/# Acordeón por categorías + Schema.org FAQPage
    │   ├── carrito/             # Gestión completa del carrito, solicitud de pedido y pasarela externa
    │   ├── legal/               # Aviso legal, Privacidad, Cookies y Condiciones de compra
    │   ├── robots.ts            # robots.txt dinámico
    │   ├── sitemap.ts           # sitemap.xml dinámico
    │   └── api/                 # Route Handlers REST (products, contact, orders, checkout)
    ├── components/              # Componentes reutilizables (brand, layout, shop, forms, faq, ui)
    ├── config/                  # Configuración comercial y parámetros de seguridad
    ├── context/                 # Estado del carrito + localStorage
    ├── data/                    # Datos locales JSON (sin base de datos)
    ├── lib/
    │   ├── security/            # Rate limiting, CSRF same-origin, sanitización y esquemas Zod
    │   └── seo/                 # Helpers de metadatos y datos estructurados JSON-LD
    ├── services/                # Motor de catálogo/cálculo servidor y envío externo
    └── types/                   # Tipos TypeScript estrictos
```

---

## 3. Cómo editar productos, precios y datos de la empresa

### Editar productos, tallas, formatos y precios
Abre `src/data/products.json`. Cada talla (`M`, `L`, `XL`, `JUMBO`) contiene un array `formats`:

```json
{
  "id": "l-12",
  "label": "Docena · 12 unidades",
  "units": 12,
  "price": 4.80,
  "sku": "HDC-L-12"
}
```

- Si `price` es `null`, la web muestra **"Consultar precio"** sin inventar tarifas.
- En cuanto asignes precios numéricos (`number`), el carrito y los endpoints backend calculan automáticamente los importes exactos en servidor y habilitan la preparación del pago online externo.

### Editar datos de contacto, WhatsApp, redes sociales y textos legales
1. Copia `.env.example` a `.env.local` y configura tus variables públicas y privadas.
2. Edita los campos de razón social, dirección, NIF/CIF, horario y redes sociales en `src/config/site.config.ts`.

---

## 4. Medidas de seguridad implementadas

- **Validación estricta en servidor (Zod)**: todas las entradas de `/api/contact`, `/api/orders` y `/api/checkout` se validan con esquemas tipados.
- **Cero confianza en el cliente**: `/api/orders` y `/api/checkout` ignoran cualquier precio, nombre o subtotal enviado por el navegador y recalculan todo directamente desde `src/data/products.json`.
- **Sanitización y prevención de XSS**: limpieza de caracteres de control y etiquetas HTML en entradas; serialización segura de bloques JSON-LD evitando cierre prematuro de `<script>`.
- **Protección CSRF**: validación de `Content-Type: application/json`, `Sec-Fetch-Site` y coincidencia estricta de `Origin` frente a `Host` / `NEXT_PUBLIC_SITE_URL`.
- **Rate limiting por IP**: límite deslizante configurable en todos los endpoints de escritura (`429 Too Many Requests` con cabecera `Retry-After`).
- **Protección anti-spam en formularios**: campo trampa (*honeypot*) + control de tiempo mínimo de cumplimentación.
- **Cabeceras HTTP de seguridad** en `next.config.ts`: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` y `poweredByHeader: false`.
- **Manejo seguro de errores**: nunca se exponen trazas internas ni secretos en el cliente.

---

## 5. SEO técnico y rendimiento

- **SSG / SSR nativo** en todas las páginas públicas y fichas de producto (`generateStaticParams`).
- **HTML5 semántico** con jerarquía estricta `H1 > H2 > H3`, enlace «Saltar al contenido principal» y etiquetas ARIA.
- **Metadatos únicos por página**, `canonical` URLs y etiquetas Open Graph / Twitter Card.
- **Datos estructurados Schema.org (JSON-LD)**: `Organization`, `WebSite`, `Product`, `BreadcrumbList` y `FAQPage`.
- **`sitemap.xml` y `robots.txt`** generados automáticamente.
- **Imágenes optimizadas** con `next/image` (AVIF/WebP, carga prioritaria solo en hero y lazy loading en el resto) y **fuentes autoalojadas** (`@fontsource-variable/playfair-display` y `@fontsource-variable/plus-jakarta-sans`) sin peticiones externas a Google Fonts (mayor velocidad y privacidad RGPD).

---

## 6. Ejecución local

Requisitos previos: **Node.js 20+** y **npm 10+**.

```bash
# 1. Instalar dependencias
npm install

# 2. (Opcional) Crear archivo de entorno local a partir de la plantilla
cp .env.example .env.local

# 3. Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Comandos útiles de verificación

```bash
npm run typecheck   # Comprobación estricta de tipos TypeScript
npm run lint        # Análisis estático con ESLint + Next.js
npm run build       # Compilación optimizada de producción
npm run start       # Ejecutar build de producción localmente
```

---

## 7. Despliegue en producción

### Opción recomendada: Vercel
1. Sube el repositorio a GitHub, GitLab o Bitbucket (comprueba que `.env.local` **no** se suba).
2. Importa el proyecto en [Vercel](https://vercel.com) (detecta Next.js automáticamente).
3. Configura en *Project Settings → Environment Variables*:
   - `NEXT_PUBLIC_SITE_URL` con tu dominio HTTPS definitivo (ej.: `https://tudominio.com`).
   - Datos públicos de contacto/WhatsApp si los gestionas por entorno.
   - Credenciales de servidor (`EXTERNAL_ORDERS_WEBHOOK_URL` / `EXTERNAL_CONTACT_WEBHOOK_URL` o `RESEND_API_KEY`, y `STRIPE_SECRET_KEY` cuando actives cobros reales).
4. Despliega con HTTPS automático y verifica `/sitemap.xml`, `/robots.txt` y las cabeceras de seguridad.

### Opción alternativa: Servidor propio (Node.js / VPS) o Cloudflare / Netlify
1. Ejecuta `npm ci && npm run build`.
2. Sirve detrás de un proxy inverso HTTPS (Nginx / Caddy) apuntando a `npm run start` (puerto `3000`) con variables de entorno cargadas en el servidor.
3. Si despliegas en múltiples instancias con balanceo de carga, considera añadir rate limiting perimetral en Cloudflare / WAF además del rate limiting interno de los Route Handlers.
