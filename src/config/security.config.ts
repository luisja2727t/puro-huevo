export const securityConfig = {
  rateLimit: {
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60_000,
    maxRequestsContact: Number(process.env.RATE_LIMIT_MAX_REQUESTS) || 8,
    maxRequestsOrders: Number(process.env.RATE_LIMIT_MAX_REQUESTS) || 10,
    maxRequestsCheckout: Number(process.env.RATE_LIMIT_MAX_REQUESTS) || 10,
  },
  antiSpam: {
    /**
     * Tiempo mínimo razonable (en ms) entre la apertura del formulario y su envío.
     * Ayuda a frenar bots automatizados sin molestar a personas reales.
     */
    minFormFillTimeMs: 1_500,
    maxFormAgeMs: 1000 * 60 * 60 * 12,
  },
  bodyLimits: {
    maxJsonBytes: 32_768,
  },
} as const;
