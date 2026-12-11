import { NextResponse } from "next/server";
import { securityConfig } from "@/config/security.config";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { verifySameOriginRequest } from "@/lib/security/csrf";
import { contactFormSchema, isLikelySpam } from "@/lib/security/validation";
import {
  sanitizeEmail,
  sanitizePhone,
  sanitizePlainText,
  sanitizeSingleLine,
} from "@/lib/security/sanitize";
import { dispatchExternalNotification } from "@/services/notification.service";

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
        { ok: false, message: "El tamaño de la solicitud supera el límite permitido." },
        { status: 413 }
      );
    }

    const clientIp = getClientIp(request);
    const rateLimit = checkRateLimit(
      `contact:${clientIp}`,
      securityConfig.rateLimit.maxRequestsContact,
      securityConfig.rateLimit.windowMs
    );

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Has realizado demasiadas consultas en poco tiempo. Espera unos segundos e inténtalo de nuevo.",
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
        { ok: false, message: "Formato de solicitud inválido." },
        { status: 400 }
      );
    }

    const parsed = contactFormSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Revisa los campos marcados antes de enviar tu mensaje.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (isLikelySpam(parsed.data.website, parsed.data.submittedAt)) {
      return NextResponse.json(
        {
          ok: true,
          message: "Hemos recibido tu consulta correctamente.",
        },
        { status: 200 }
      );
    }

    const cleanData = {
      name: sanitizeSingleLine(parsed.data.name, 100),
      email: sanitizeEmail(parsed.data.email),
      phone: parsed.data.phone ? sanitizePhone(parsed.data.phone) : "",
      subject: sanitizeSingleLine(parsed.data.subject, 140),
      message: sanitizePlainText(parsed.data.message, 2000),
    };

    const textSummary = [
      `Nueva consulta desde la web Puro Huevo`,
      `Nombre: ${cleanData.name}`,
      `Email: ${cleanData.email}`,
      `Teléfono: ${cleanData.phone || "No indicado"}`,
      `Asunto: ${cleanData.subject}`,
      ``,
      `Mensaje:`,
      cleanData.message,
    ].join("\n");

    const dispatch = await dispatchExternalNotification(
      "contact",
      `Contacto web: ${cleanData.subject}`,
      textSummary,
      cleanData
    );

    if (dispatch.channel === "unconfigured") {
      return NextResponse.json(
        {
          ok: true,
          code: "VALIDATED_NO_EXTERNAL_PROVIDER",
          message:
            "Tu consulta ha sido validada correctamente en el servidor. Nota técnica: configura EXTERNAL_CONTACT_WEBHOOK_URL o RESEND_API_KEY en .env.local para reenviarla automáticamente al buzón de la empresa.",
          data: {
            referenceId: dispatch.referenceId,
            deliveredExternally: false,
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
            "No ha sido posible conectar con el servicio externo de mensajería. Inténtalo de nuevo o contáctanos directamente.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        code: "DELIVERED",
        message:
          "Hemos recibido tu mensaje correctamente. Te responderemos lo antes posible.",
        data: {
          referenceId: dispatch.referenceId,
          deliveredExternally: true,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Ha ocurrido un error inesperado al procesar tu consulta.",
      },
      { status: 500 }
    );
  }
}
