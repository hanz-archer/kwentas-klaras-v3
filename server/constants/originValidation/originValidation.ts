export const ORIGIN_VALIDATION_SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS'] as const

export const ORIGIN_VALIDATION_WILDCARD = '*'

export const ORIGIN_VALIDATION_MESSAGE = {
  ORIGIN_REQUIRED: 'Origin header required',
  ORIGIN_NOT_ALLOWED: 'Origin not allowed',
} as const
