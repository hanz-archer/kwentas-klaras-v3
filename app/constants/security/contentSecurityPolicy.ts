import { TURNSTILE_CHALLENGES_ORIGIN } from '../auth/turnstileOrigins'

/**
 * Production CSP for HTML responses.
 * Allows Cloudflare Turnstile widget (script + iframe + challenge XHR).
 */
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'unsafe-eval' ${TURNSTILE_CHALLENGES_ORIGIN}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  `connect-src 'self' https://*.firebaseio.com https://*.googleapis.com ${TURNSTILE_CHALLENGES_ORIGIN}`,
  `frame-src ${TURNSTILE_CHALLENGES_ORIGIN}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')
