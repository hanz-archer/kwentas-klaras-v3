import {
  TURNSTILE_ACTION_LOGIN,
  TURNSTILE_SITEVERIFY_URL,
  TURNSTILE_TOKEN_MAX_LENGTH,
} from '../../../app/constants/auth/turnstile'

export type TurnstileSiteverifyResult = {
  success: boolean
  action?: string
  hostname?: string
  'error-codes'?: string[]
}

export type VerifyTurnstileTokenInput = {
  token: unknown
  secret: string
  expectedAction: string
  expectedHostnames: Set<string>
  remoteIp?: string | null
}

export const parseTurnstileHostnames = (raw: unknown): Set<string> => {
  if (typeof raw !== 'string' || !raw.trim()) {
    return new Set()
  }
  return new Set(
    raw
      .split(',')
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean)
  )
}

export const isValidTurnstileTokenShape = (token: unknown): token is string =>
  typeof token === 'string' &&
  token.length > 0 &&
  token.length <= TURNSTILE_TOKEN_MAX_LENGTH

/**
 * Canonical Cloudflare siteverify. Call from the server only.
 * Requires success, matching action, and an allowlisted hostname.
 */
export const verifyTurnstileToken = async (
  input: VerifyTurnstileTokenInput
): Promise<{ ok: true } | { ok: false; reason: string }> => {
  if (!input.secret) {
    return { ok: false, reason: 'missing_secret' }
  }
  if (!isValidTurnstileTokenShape(input.token)) {
    return { ok: false, reason: 'invalid_token' }
  }
  if (input.expectedHostnames.size === 0) {
    return { ok: false, reason: 'missing_hostnames' }
  }

  const body = new URLSearchParams({
    secret: input.secret,
    response: input.token,
  })
  if (input.remoteIp) {
    body.set('remoteip', input.remoteIp)
  }

  let result: TurnstileSiteverifyResult
  try {
    const response = await fetch(TURNSTILE_SITEVERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(10_000),
      body,
    })
    if (!response.ok) {
      return { ok: false, reason: `siteverify_http_${response.status}` }
    }
    result = (await response.json()) as TurnstileSiteverifyResult
  } catch (error) {
    console.error('[verifyTurnstileToken] siteverify request failed', {
      error: error instanceof Error ? error.message : 'unknown',
      expectedAction: input.expectedAction || TURNSTILE_ACTION_LOGIN,
    })
    return { ok: false, reason: 'siteverify_error' }
  }

  if (!result.success) {
    return { ok: false, reason: 'success_false' }
  }
  if (result.action !== input.expectedAction) {
    return { ok: false, reason: 'action_mismatch' }
  }
  const hostname = (result.hostname || '').toLowerCase()
  if (!hostname || !input.expectedHostnames.has(hostname)) {
    return { ok: false, reason: 'hostname_mismatch' }
  }

  return { ok: true }
}
