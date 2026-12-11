import { NextResponse } from "next/server";
import { securityConfig } from "@/config/security.config";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { verifySameOriginRequest } from "@/lib/security/csrf";
import { isLikelySpam, orderRequestSchema } from "@/lib/security/validation";
import {
  sanitizeEmail,
  sanitizePhone,
  sanitizePlainText,
  sanitizeSingleLine,
} from "@/lib/security/sanitize";
import { validateAndCalculateCart } from "@/services/catalog.service";
import { dispatchExternalNotification } from "@/services/notification.service";
import { formatPrice } from "@/lib/format";

export async function POST(request: Request) {
  try {
    const csrf = verifySameOriginRequest(request);
    if (!csrf.valid) {
      return NextResponse.json(
        { ok: false, message: "Solicitud no autorizada." },
        { status: 403 }
      );
    }

    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (contentLength > securityConfig.bodyLimits.maxJsonBytes) {
      return NextResponse.json(
        { ok: false, message: "La solicitud excede el tamaño permitido." },
        { status: 413 }
      );
    }

    const clientIp = getClientIp(request);
    const rateLimit = checkRateLimit(
      `orders:${clientIp}`,
      securityConfig.rateLimit.maxRequestsOrders,
      securityConfig.rateLimit.windowMs
    );

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Demasiadas solicitudes de pedido en poco tiempo. Espera unos segundos e inténtalo nuevamente.",
        },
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
        { ok: false, message: "Formato JSON inválido." },
        { status: 400 }
      );
    }

    const parsed = orderRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Por favor, revisa los datos del pedido antes de enviarlo.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (isLikelySpam(parsed.data.website, parsed.data.submittedAt)) {
      return NextResponse.json(
        {
          ok: true,
          message: "Solicitud procesada.",
        },
        { status: 200 }
      );
    }

    // Validación y recálculo estricto en servidor desde src/data/products.json
    const cartCheck = validateAndCalculateCart(parsed.data.items);
    if (!cartCheck.ok) {
      return NextResponse.json(
        { ok: false, message: cartCheck.error },
        { status: 400 }
      );
    }

    const customer = {
      name: sanitizeSingleLine(parsed.data.customerName, 100),
      email: sanitizeEmail(parsed.data.customerEmail),
      phone: sanitizePhone(parsed.data.customerPhone),
      deliveryMethod: parsed.data.deliveryMethod,
      deliveryAddress: parsed.data.deliveryAddress
        ? sanitizeSingleLine(parsed.data.deliveryAddress, 300)
        : "",
      notes: parsed.data.notes ? sanitizePlainText(parsed.data.notes, 800) : "",
    };

    const linesText = cartCheck.summary.lines
      .map(
        (line) =>
          `- ${line.name} | ${line.formatLabel} (SKU: ${line.sku}) x ${line.quantity} (${line.totalEggs} huevos) · ${
            line.lineTotal !== null ? formatPrice(line.lineTotal) : "Precio a confirmar"
          }`
      )
      .join("\n");

    const textSummary = [
      `Nueva solicitud de pedido — Puro Huevo`,
      `Cliente: ${customer.name}`,
      `Email: ${customer.email}`,
      `Teléfono: ${customer.phone}`,
      `Modalidad: ${
        customer.deliveryMethod === "entrega-domicilio"
          ? "Entrega a domicilio"
          : "Recogida en punto acordado"
      }`,
      customer.deliveryAddress ? `Dirección / Zona: ${customer.deliveryAddress}` : null,
      customer.notes ? `Observaciones: ${customer.notes}` : null,
      ``,
      `Detalle validado en servidor:`,
      linesText,
      ``,
      `Total envases: ${cartCheck.summary.totalItems}`,
      `Total unidades de huevo: ${cartCheck.summary.totalEggs}`,
      `Subtotal: ${
        cartCheck.summary.subtotal !== null
          ? formatPrice(cartCheck.summary.subtotal)
          : "Pendiente de confirmación según tarifa vigente"
      }`,
    ]
      .filter(Boolean)
      .join("\n");

    const dispatch = await dispatchExternalNotification(
      "order",
      `Solicitud de pedido (${cartCheck.summary.totalEggs} huevos) — ${customer.name}`,
      textSummary,
      {
        customer,
        summary: cartCheck.summary,
      }
    );

    if (dispatch.channel === "unconfigured") {
      return NextResponse.json(
        {
          ok: true,
          code: "VALIDATED_NO_EXTERNAL_PROVIDER",
          message:
            "Pedido validado en servidor sin almacenar datos en base de datos. Para persistir y recibir pedidos automáticamente en producción, configura EXTERNAL_ORDERS_WEBHOOK_URL o RESEND_API_KEY en .env.local (o utiliza el botón de WhatsApp si está configurado).",
          data: {
            referenceId: dispatch.referenceId,
            deliveredExternally: false,
            summary: cartCheck.summary,
          },
        },
        { status: 200 }
      );
    }

    if (!dispatch.delivered) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "No pudimos remitir la solicitud al sistema externo de pedidos. Inténtalo de nuevo o contáctanos directamente.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        code: "DELIVERED",
        message:
          "Hemos recibido tu solicitud de pedido. Nos pondremos en contacto contigo para confirmar disponibilidad y entrega.",
        data: {
          referenceId: dispatch.referenceId,
          deliveredExternally: true,
          summary: cartCheck.summary,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "No se pudo procesar la solicitud de pedido en este momento.",
      },
      { status: 500 }
    );
  }
}
