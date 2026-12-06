import type { H3Event } from 'h3'
import { IS_PRODUCTION } from '../../constants/environment'

/** Issues the municipal `session_token` cookie used by CSRF and app APIs. */
export const setMunicipalSessionCookie = (event: H3Event): string => {
  const sessionToken = crypto.randomUUID()
  setCookie(event, 'session_token', sessionToken, {
    httpOnly: true,
    secure: IS_PRODUCTION,
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7,
  })
  return sessionToken
}
