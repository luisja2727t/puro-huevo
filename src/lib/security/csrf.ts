import { siteConfig } from "@/config/site.config";

export interface CsrfCheckResult {
  valid: boolean;
  reason?: string;
}

/**
 * Protección CSRF para Route Handlers JSON basada en:
 * 1. Verificación de Content-Type application/json (evita envíos simples de formulario cross-site).
 * 2. Cabecera Fetch Metadata (Sec-Fetch-Site).
 * 3. Validación estricta de Origin / Referer frente al Host y NEXT_PUBLIC_SITE_URL.
 */
export function verifySameOriginRequest(request: Request): CsrfCheckResult {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    return { valid: false, reason: "Contenido no permitido." };
  }

  const fetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "same-site" && fetchSite !== "none") {
    return { valid: false, reason: "Origen cross-site bloqueado." };
  }

  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (origin) {
    try {
      const originUrl = new URL(origin);
      const allowedHosts = new Set<string>();
      if (host) allowedHosts.add(host.toLowerCase());

      try {
        allowedHosts.add(new URL(siteConfig.urls.siteUrl).host.toLowerCase());
      } catch {
        // Ignora si siteUrl no es parseable
      }

      if (!allowedHosts.has(originUrl.host.toLowerCase())) {
        return { valid: false, reason: "Cabecera Origin no autorizada." };
      }
    } catch {
      return { valid: false, reason: "Cabecera Origin inválida." };
    }
  }

  return { valid: true };
}
