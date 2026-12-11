import { createHmac } from "node:crypto";

export type DeliveryChannel = "webhook" | "resend" | "unconfigured";

export interface ExternalDispatchResult {
  delivered: boolean;
  channel: DeliveryChannel;
  referenceId: string;
}

interface DispatchPayload {
  type: "contact" | "order";
  referenceId: string;
  createdAt: string;
  subject: string;
  textSummary: string;
  payload: Record<string, unknown>;
}

function generateReferenceId(prefix: "CNT" | "PED"): string {
  const now = new Date();
  const datePart = [
    now.getUTCFullYear(),
    String(now.getUTCMonth() + 1).padStart(2, "0"),
    String(now.getUTCDate()).padStart(2, "0"),
  ].join("");
  const randomPart = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${prefix}-${datePart}-${randomPart}`;
}

function isAllowedExternalUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

async function sendToWebhook(
  webhookUrl: string,
  body: DispatchPayload
): Promise<boolean> {
  if (!isAllowedExternalUrl(webhookUrl)) {
    return false;
  }

  const serialized = JSON.stringify(body);
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "User-Agent": "HuevosDeCampo-Web/1.0",
  };

  const secret = process.env.EXTERNAL_WEBHOOK_SECRET?.trim();
  if (secret) {
    const signature = createHmac("sha256", secret).update(serialized).digest("hex");
    headers["X-Signature-SHA256"] = signature;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: serialized,
      signal: controller.signal,
    });
    return response.ok;
  } finally {
    clearTimeout(timeout);
  }
}

async function sendViaResend(body: DispatchPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.NOTIFICATION_EMAIL_FROM?.trim();
  const to = process.env.NOTIFICATION_EMAIL_TO?.trim();

  if (!apiKey || !from || !to) {
    return false;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `[${body.referenceId}] ${body.subject}`,
        text: body.textSummary,
      }),
      signal: controller.signal,
    });
    return response.ok;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Envía formularios de contacto o solicitudes de pedido a un servicio externo configurable
 * (Webhook HTTPS o correo transaccional Resend).
 *
 * IMPORTANTE (arquitectura sin base de datos):
 * Este servicio NO simula almacenamiento local ni finge persistencia inexistente.
 * Si no hay proveedor externo configurado en `.env.local`, informa explícitamente
 * `channel: "unconfigured"` para que la interfaz sea transparente con el usuario.
 */
export async function dispatchExternalNotification(
  type: "contact" | "order",
  subject: string,
  textSummary: string,
  payload: Record<string, unknown>
): Promise<ExternalDispatchResult> {
  const referenceId = generateReferenceId(type === "contact" ? "CNT" : "PED");
  const dispatchBody: DispatchPayload = {
    type,
    referenceId,
    createdAt: new Date().toISOString(),
    subject,
    textSummary,
    payload,
  };

  const webhookUrl =
    type === "contact"
      ? process.env.EXTERNAL_CONTACT_WEBHOOK_URL?.trim()
      : process.env.EXTERNAL_ORDERS_WEBHOOK_URL?.trim();

  if (webhookUrl) {
    try {
      const ok = await sendToWebhook(webhookUrl, dispatchBody);
      if (ok) {
        return { delivered: true, channel: "webhook", referenceId };
      }
    } catch {
      // Continúa al siguiente proveedor configurado si existiera
    }
  }

  const hasResend = Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.NOTIFICATION_EMAIL_FROM?.trim() &&
      process.env.NOTIFICATION_EMAIL_TO?.trim()
  );

  if (hasResend) {
    try {
      const ok = await sendViaResend(dispatchBody);
      if (ok) {
        return { delivered: true, channel: "resend", referenceId };
      }
    } catch {
      return { delivered: false, channel: "resend", referenceId };
    }
  }

  return {
    delivered: false,
    channel: "unconfigured",
    referenceId,
  };
}
