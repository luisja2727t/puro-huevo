import { z } from "zod";
import { siteConfig } from "@/config/site.config";
import { securityConfig } from "@/config/security.config";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Indica tu nombre (mínimo 2 caracteres).")
    .max(100, "El nombre es demasiado largo."),
  email: z
    .string()
    .trim()
    .email("Introduce un correo electrónico válido.")
    .max(160, "El correo electrónico es demasiado largo."),
  phone: z
    .string()
    .trim()
    .max(30, "El teléfono es demasiado largo.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(3, "Indica un asunto (mínimo 3 caracteres).")
    .max(140, "El asunto es demasiado largo."),
  message: z
    .string()
    .trim()
    .min(10, "Cuéntanos brevemente tu consulta (mínimo 10 caracteres).")
    .max(2000, "El mensaje no puede superar los 2000 caracteres."),
  acceptPrivacy: z
    .boolean()
    .refine((val) => val === true, {
      message: "Debes aceptar la política de privacidad para enviar tu consulta.",
    }),
  website: z.string().max(100).optional(),
  submittedAt: z.number().int().positive().optional(),
});

export const orderItemInputSchema = z.object({
  productId: z.string().trim().min(1).max(64),
  formatId: z.string().trim().min(1).max(64),
  quantity: z
    .number()
    .int("La cantidad debe ser un número entero.")
    .min(1, "La cantidad mínima es 1.")
    .max(
      siteConfig.commerce.maxQuantityPerLine,
      `La cantidad máxima por línea es ${siteConfig.commerce.maxQuantityPerLine}.`
    ),
});

export const orderRequestSchema = z
  .object({
    customerName: z
      .string()
      .trim()
      .min(2, "Indica tu nombre completo.")
      .max(100, "El nombre es demasiado largo."),
    customerEmail: z
      .string()
      .trim()
      .email("Introduce un correo electrónico válido.")
      .max(160),
    customerPhone: z
      .string()
      .trim()
      .min(6, "Indica un teléfono de contacto válido.")
      .max(30, "El teléfono es demasiado largo."),
    deliveryMethod: z.enum(["entrega-domicilio", "recogida-punto"]),
    deliveryAddress: z.string().trim().max(300).optional().or(z.literal("")),
    notes: z.string().trim().max(800).optional().or(z.literal("")),
    acceptConditions: z.boolean().refine((val) => val === true, {
      message: "Debes aceptar las condiciones de compra y la política de privacidad.",
    }),
    items: z
      .array(orderItemInputSchema)
      .min(1, "Tu carrito está vacío.")
      .max(siteConfig.commerce.maxDistinctLines, "Demasiadas líneas distintas en el carrito."),
    website: z.string().max(100).optional(),
    submittedAt: z.number().int().positive().optional(),
  })
  .superRefine((data, ctx) => {
    if (
      data.deliveryMethod === "entrega-domicilio" &&
      (!data.deliveryAddress || data.deliveryAddress.trim().length < 6)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["deliveryAddress"],
        message: "Indica la dirección o zona de entrega para gestionar el envío.",
      });
    }
  });

export const checkoutPrepareSchema = z.object({
  items: z
    .array(orderItemInputSchema)
    .min(1, "Tu carrito está vacío.")
    .max(siteConfig.commerce.maxDistinctLines),
  customerEmail: z.string().trim().email().max(160).optional().or(z.literal("")),
});

/**
 * Evalúa si un envío presenta señales típicas de spam automatizado:
 * - Campo honeypot rellenado
 * - Envío instantáneo (< minFormFillTimeMs)
 */
export function isLikelySpam(website?: string, submittedAt?: number): boolean {
  if (website && website.trim().length > 0) {
    return true;
  }

  if (typeof submittedAt === "number") {
    const elapsed = Date.now() - submittedAt;
    if (elapsed >= 0 && elapsed < securityConfig.antiSpam.minFormFillTimeMs) {
      return true;
    }
    if (elapsed > securityConfig.antiSpam.maxFormAgeMs) {
      return false;
    }
  }

  return false;
}
