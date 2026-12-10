import { IS_PRODUCTION } from '../constants/environment'
import {
  parseAllowedOrigins,
  resolveOriginValidation,
} from '../utils/originValidation/originValidation'

export default defineEventHandler((event) => {
  if (!IS_PRODUCTION) {
    return
  }

  const allowedOrigins = parseAllowedOrigins(process.env.ALLOWED_ORIGINS)
  if (allowedOrigins.length === 0) {
    return
  }

  const result = resolveOriginValidation({
    method: getMethod(event),
    origin: getHeader(event, 'origin'),
    allowedOrigins,
  })

  if (!result.allowed) {
    throw createError({ statusCode: 403, message: result.message })
  }

  if (result.corsOrigin) {
    setHeader(event, 'Access-Control-Allow-Origin', result.corsOrigin)
    setHeader(event, 'Access-Control-Allow-Credentials', 'true')
    setHeader(event, 'Vary', 'Origin')
  }
})
