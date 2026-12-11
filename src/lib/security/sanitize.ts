/**
 * Limpia cadenas de texto recibidas desde formularios para prevenir
 * caracteres de control, etiquetas HTML inesperadas y espacios superfluos.
 */
export function sanitizePlainText(input: string, maxLength = 2000): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeSingleLine(input: string, maxLength = 200): string {
  return sanitizePlainText(input, maxLength).replace(/\s+/g, " ").trim();
}

export function sanitizePhone(input: string): string {
  return input.replace(/[^0-9+\-\s()]/g, "").trim().slice(0, 30);
}

export function sanitizeEmail(input: string): string {
  return input.trim().toLowerCase().slice(0, 160);
}

/**
 * Serialización segura de JSON-LD evitando el cierre prematuro de etiqueta </script> (XSS).
 */
export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
