import {
  ORIGIN_VALIDATION_MESSAGE,
  ORIGIN_VALIDATION_SAFE_METHODS,
  ORIGIN_VALIDATION_WILDCARD,
} from '../../constants/originValidation/originValidation'

export type OriginValidationResult =
  | { allowed: true, corsOrigin: string | null }
  | { allowed: false, message: string }

export function parseAllowedOrigins(raw: string | undefined): string[] {
  return (raw ?? '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean)
}

export function isSafeHttpMethod(method: string): boolean {
  return (ORIGIN_VALIDATION_SAFE_METHODS as readonly string[]).includes(method.toUpperCase())
}

function escapeRegExp(value: string): string {
  return value.replace(/[.+?^${}()|[\]\\]/g, '\\$&')
}

export function isOriginAllowed(origin: string, allowedOrigins: string[]): boolean {
  return allowedOrigins.some((allowed) => {
    if (!allowed.includes(ORIGIN_VALIDATION_WILDCARD)) {
      return allowed === origin
    }
    const pattern = allowed
      .split(ORIGIN_VALIDATION_WILDCARD)
      .map(escapeRegExp)
      .join('.*')
    return new RegExp(`^${pattern}$`).test(origin)
  })
}

/**
 * Only the `Origin` header is trusted. `Referer` is ignored because every
 * inbound link (Facebook, URL shorteners) sends one on normal navigation.
 * Safe methods are never blocked; they only receive CORS headers when allowed.
 */
export function resolveOriginValidation(input: {
  method: string
  origin: string | undefined
  allowedOrigins: string[]
}): OriginValidationResult {
  const { method, origin, allowedOrigins } = input
  const originAllowed = Boolean(origin) && isOriginAllowed(origin as string, allowedOrigins)

  if (isSafeHttpMethod(method)) {
    return { allowed: true, corsOrigin: originAllowed ? (origin as string) : null }
  }

  if (!origin) {
    return { allowed: false, message: ORIGIN_VALIDATION_MESSAGE.ORIGIN_REQUIRED }
  }

  if (!originAllowed) {
    return { allowed: false, message: ORIGIN_VALIDATION_MESSAGE.ORIGIN_NOT_ALLOWED }
  }

  return { allowed: true, corsOrigin: origin }
}
