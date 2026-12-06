import { CONTENT_SECURITY_POLICY } from '../../app/constants/security/contentSecurityPolicy'
import { IS_PRODUCTION } from '../constants/environment'

export default defineEventHandler((event) => {
  setHeader(event, 'X-Content-Type-Options', 'nosniff')
  setHeader(event, 'X-Frame-Options', 'DENY')
  setHeader(event, 'X-XSS-Protection', '1; mode=block')
  setHeader(event, 'Referrer-Policy', 'strict-origin-when-cross-origin')
  setHeader(event, 'Permissions-Policy', 'geolocation=(), microphone=(), camera=()')

  if (IS_PRODUCTION) {
    setHeader(event, 'Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload')
    setHeader(event, 'Content-Security-Policy', CONTENT_SECURITY_POLICY)
    setHeader(event, 'X-Download-Options', 'noopen')
  }
})
