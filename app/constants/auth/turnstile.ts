export const TURNSTILE_SITEVERIFY_URL =
  'https://challenges.cloudflare.com/turnstile/v0/siteverify'

export const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

export const TURNSTILE_TOKEN_FIELD = 'cf-turnstile-response'
export const TURNSTILE_TOKEN_MAX_LENGTH = 2048

/** Widget `data-action` / siteverify `action` for municipal login. */
export const TURNSTILE_ACTION_LOGIN = 'login'

/** Widget `data-action` / siteverify `action` for Superadmin login. */
export const TURNSTILE_ACTION_SUPERADMIN_LOGIN = 'superadmin-login'

export const TURNSTILE_ERROR_FAILED = 'Security check failed. Please try again.'
