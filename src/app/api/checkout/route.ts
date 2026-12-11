import { NextResponse } from "next/server";
import { securityConfig } from "@/config/security.config";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { verifySameOriginRequest } from "@/lib/security/csrf";
import { checkoutPrepareSchema } from "@/lib/security/validation";
import { validateAndCalculateCart } from "@/services/catalog.service";

/**
 * Endpoint preparado para integración con pasarela de pago externa (ej. Stripe Checkout).
 * - Valida SIEMPRE el carrito y los precios en servidor contra `src/data/products.json`.
 * - NUNCA recibe, procesa ni almacena datos bancarios o de tarjetas.
 * - NUNCA simula un cobro real.
 */
export async function POST(request: Request) {
  try {
    const csrf = verifySameOriginRequest(request);
    if (!csrf.valid) {
      return NextResponse.json(
        { ok: false, message: "Solicitud no autorizada." },
        { status: 403 }
      );
    }

    const clientIp = getClientIp(request);
    const rateLimit = checkRateLimit(
      `checkout:${clientIp}`,
      securityConfig.rateLimit.maxRequestsCheckout,
      securityConfig.rateLimit.windowMs
    );

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { ok: false, message: "Demasiadas peticiones. Inténtalo en unos segundos." },
        {
          status: 429,
          headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
        }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, message: "Cuerpo JSON inválido." },
        { status: 400 }
      );
    }

    const parsed = checkoutPrepareSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: "Los artículos del carrito no son válidos." },
        { status: 400 }
      );
    }

    const cartCheck = validateAndCalculateCart(parsed.data.items);
    if (!cartCheck.ok) {
      return NextResponse.json(
        { ok: false, message: cartCheck.error },
        { status: 400 }
      );
    }

    if (!cartCheck.summary.hasAllPricesConfigured || cartCheck.summary.subtotal === null) {
      return NextResponse.json(
        {
          ok: false,
          code: "PRICES_NOT_CONFIGURED",
          message:
            "El pago online requiere definir precios numéricos en src/data/products.json. Mientras tanto, puedes enviar una solicitud de pedido sin coste.",
          data: { summary: cartCheck.summary },
        },
        { status: 422 }
      );
    }

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY?.trim();
    if (!stripeSecretKey) {
      return NextResponse.json(
        {
          ok: false,
          code: "PAYMENT_GATEWAY_NOT_CONFIGURED",
          message:
            "Pasarela de pago externa pendiente de activación. Configura STRIPE_SECRET_KEY en el servidor para redirigir a Stripe Checkout de forma segura sin almacenar datos bancarios.",
          data: {
            provider: "stripe-checkout",
            summary: cartCheck.summary,
          },
        },
        { status: 503 }
      );
    }

    // Punto de integración limpio con la API HTTPS de Stripe Checkout (sin almacenar tarjetas):
    // En producción basta con activar la llamada a https://api.stripe.com/v1/checkout/sessions
    // con los `line_items` ya verificados en `cartCheck.summary.lines`.
    return NextResponse.json(
      {
        ok: false,
        code: "PAYMENT_GATEWAY_READY_TO_CONNECT",
        message:
          "Clave de pasarela detectada y carrito validado en servidor. Completa la creación de sesión Stripe Checkout en producción antes de aceptar cobros reales.",
        data: {
          provider: "stripe-checkout",
          summary: cartCheck.summary,
        },
      },
      { status: 501 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Error al preparar el proceso de pago externo." },
      { status: 500 }
    );
  }
}
