# Cloudflare Turnstile (login bot protection)

Protects interactive login on:

| Surface | Page | Action | Handler |
| --- | --- | --- | --- |
| Municipal staff | `/auth/login` | `login` | `POST /api/auth/login` |
| Superadmin | `/superadmin/login` | `superadmin-login` | `POST /api/superadmin/auth/login` |

## Flow

1. Frontend renders an explicit Turnstile widget (`TurnstileWidget` + `useTurnstile`) with `size: flexible` so it matches the login input width
2. On submit, the form reads the live token via `turnstile.getResponse` (`getToken()`) and sends `cf-turnstile-response` with the existing login body (no client-only “complete the security check” gate)
3. Backend calls Cloudflare **siteverify** (`verifyTurnstileToken` / `requireTurnstile`) and requires:
   - `success === true`
   - `action` matches the surface action
   - `hostname` is in `TURNSTILE_HOSTNAMES`
4. Existing login logic runs only after siteverify passes

Tokens are single-use. After a failed login the widget is reset so the user can retry.

## Content Security Policy

Production CSP (`CONTENT_SECURITY_POLICY` in `app/constants/security/contentSecurityPolicy.ts`, applied by `server/middleware/security-headers.ts`) must allow Turnstile or the widget never loads and login returns **403** with an empty token:

| Directive | Allowed |
| --- | --- |
| `script-src` | `https://challenges.cloudflare.com` |
| `frame-src` | `https://challenges.cloudflare.com` |
| `connect-src` | `https://challenges.cloudflare.com` |

Origin constant: `TURNSTILE_CHALLENGES_ORIGIN` (`app/constants/auth/turnstileOrigins.ts`).

Session restore for municipal users uses `GET /api/auth/me` (Firebase Bearer) and refreshes the CSRF `session_token` cookie there — it does **not** call `/api/auth/login`, so restore is not Turnstile-gated.

## Env

| Variable | Where | Purpose |
| --- | --- | --- |
| `NUXT_PUBLIC_TURNSTILE_SITE_KEY` | public runtime | Widget sitekey |
| `TURNSTILE_SECRET` | server only | Siteverify secret |
| `TURNSTILE_HOSTNAMES` | server only | Comma-separated allowlist (`localhost,127.0.0.1,your.domain`) |

Production `TURNSTILE_HOSTNAMES` must **not** include localhost when that deploy is public-only; local `.env` may include both for dual use. Widget domains in the Cloudflare dashboard must include every hostname you allowlist.

## Files

| Layer | Path |
| --- | --- |
| Constants | `app/constants/auth/turnstile.ts` |
| CSP origin | `app/constants/auth/turnstileOrigins.ts` |
| Production CSP | `app/constants/security/contentSecurityPolicy.ts` |
| Security headers | `server/middleware/security-headers.ts` |
| Widget | `app/components/auth/TurnstileWidget.vue` |
| Width CSS | `app/assets/css/turnstile.css` |
| FE composable | `app/composables/auth/useTurnstile.ts` |
| Siteverify | `server/utils/turnstile/verifyTurnstileToken.ts` |
| Route gate | `server/utils/turnstile/requireTurnstile.ts` |

## Tests

```bash
node --import tsx --test \
  app/constants/auth/__tests__/turnstile.test.ts \
  app/constants/auth/__tests__/turnstileOrigins.test.ts \
  app/constants/security/__tests__/contentSecurityPolicy.test.ts \
  server/utils/turnstile/__tests__/verifyTurnstileToken.test.ts
```

| Area | Path |
| --- | --- |
| Actions / field name | `app/constants/auth/__tests__/turnstile.test.ts` |
| Challenges origin | `app/constants/auth/__tests__/turnstileOrigins.test.ts` |
| CSP allows Turnstile | `app/constants/security/__tests__/contentSecurityPolicy.test.ts` |
| Hostname / token shape | `server/utils/turnstile/__tests__/verifyTurnstileToken.test.ts` |
