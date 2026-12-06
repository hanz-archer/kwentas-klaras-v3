import type { H3Event } from 'h3'
import { getRequestIP } from 'h3'
import {
  TURNSTILE_ERROR_FAILED,
  TURNSTILE_TOKEN_FIELD,
} from '../../../app/constants/auth/turnstile'
import {
  parseTurnstileHostnames,
  verifyTurnstileToken,
} from './verifyTurnstileToken'

export const requireTurnstile = async (
  event: H3Event,
  body: Record<string, unknown> | null | undefined,
  expectedAction: string
): Promise<void> => {
  const config = useRuntimeConfig(event)
  const secret =
    typeof config.turnstileSecret === 'string' ? config.turnstileSecret : ''
  const hostnames = parseTurnstileHostnames(config.turnstileHostnames)
  const token = body?.[TURNSTILE_TOKEN_FIELD] ?? body?.turnstileToken
  const remoteIp = getRequestIP(event, { xForwardedFor: true })

  const result = await verifyTurnstileToken({
    token,
    secret,
    expectedAction,
    expectedHostnames: hostnames,
    remoteIp,
  })

  if (!result.ok) {
    console.warn('[requireTurnstile] rejected', {
      reason: result.reason,
      expectedAction,
    })
    throw createError({
      statusCode: 403,
      message: TURNSTILE_ERROR_FAILED,
    })
  }
}
