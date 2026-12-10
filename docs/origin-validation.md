# Origin validation

`server/middleware/origin-validation.ts` blocks cross-site **state-changing** requests in production when `ALLOWED_ORIGINS` is set.

## Rules

| Request | Result |
| --- | --- |
| `GET` / `HEAD` / `OPTIONS` (any or no `Origin`) | Allowed |
| Safe method with allowed `Origin` | Allowed + CORS headers |
| Unsafe method (`POST`, `PUT`, `PATCH`, `DELETE`) without `Origin` | 403 `Origin header required` |
| Unsafe method with disallowed `Origin` | 403 `Origin not allowed` |
| Unsafe method with allowed `Origin` | Allowed + CORS headers |

Only the `Origin` header is checked. `Referer` is ignored: links opened from Facebook, Messenger, or URL shorteners send an external `Referer` on normal navigation, which previously caused a 403 on the public page.

## Configuration

`ALLOWED_ORIGINS` — comma-separated origins, `*` wildcard supported (e.g. `https://kwentas-klaras-v3.vercel.app,https://*.example.com`). Unset or empty disables the check. The check only runs when `NODE_ENV=production`.

## Files

| Concern | File |
| --- | --- |
| Middleware (thin) | `server/middleware/origin-validation.ts` |
| Decision logic | `server/utils/originValidation/originValidation.ts` |
| Constants | `server/constants/originValidation/originValidation.ts` |

## Tests

| Test | Command |
| --- | --- |
| `server/utils/originValidation/__tests__/originValidation.test.ts` | `node --import tsx --test server/utils/originValidation/__tests__/originValidation.test.ts` (also in `npm run test:unit`) |
