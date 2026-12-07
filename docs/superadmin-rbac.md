# Superadmin RBAC

Dynamic roles and permissions for Kwentas Klaras, managed from a separate Superadmin portal.

## Decisions

- Superadmin credentials come from **env only** (`SUPERADMIN_EMAIL`, `SUPERADMIN_PASSWORD`, `SUPERADMIN_SESSION_SECRET`)
- Superadmin is **not** a Firebase user and **not** in the `users` collection
- Municipal users keep Firebase login; their `User.role` is a **role slug** (`admin`, `staffs`, or custom)
- Permissions are a seeded catalog of `action` + `subject` keys (view/assign in Superadmin; not created from the UI)
- Roles are many-to-many with permissions via `role_permissions`

## Models

| Collection | Purpose |
| --- | --- |
| `roles` | Role definitions (`slug`, `name`, `isSystem`) |
| `permissions` | Permission catalog (`key`, `action`, `subject`, `label`, `isSystem`) |
| `role_permissions` | Links roles to permissions |

System seed (first-time only via Superadmin/API bootstrap):

- Role `admin` → all seeded permissions including `manage:all` **only when the role has zero permission links**
- Role `staffs` → default staff pack **only when that role has zero permission links**

After Superadmin customizes a role and saves, bootstrap **does not** re-grant removed permissions (including `manage:all` / nav reads). New catalog permissions are **not** auto-added to already-seeded roles — assign them in Superadmin (or a one-shot migration).

`manage:all` still overrides every granular check while it remains checked. Role edit shows a warning when it is selected.

### Bootstrap / overview performance

`RbacBootstrapService.ensureDefaults()` runs on Superadmin roles/permissions list, overview summary, and municipal `/api/auth/me`.

- **Batched**: one `findByKeys` for the catalog (not one query per permission), `createMany` for missing permission rows
- **Default role packs**: `createLinks` only when a system role has **no** links yet (`shouldSeedDefaultRolePermissions`) — never continuous “heal missing” after edits
- **Memoized** in-process after a successful run so warm serverless instances skip repeat work
- Municipal Firebase `auth.client` **skips** `/api/auth/me` on `/superadmin/*` so Superadmin pages are not blocked by municipal session restore
- **Overview** (`GET /api/superadmin/summary`) uses `SuperadminSummaryService` → parallel `count()` queries only (no full role list / N+1 enrichment)
- **Roles list** batches permission links + user counts (`findPermissionIdsByRoleIds`, `countUsersBySlugs`)

See `docs/n-plus-one.md` and `.cursor/rules/no-n-plus-one.mdc`.

First request after a cold Vercel start can still pay Nitro/Prisma cold-start TTFB; subsequent Superadmin calls on a warm instance should be much faster.

### Admin sidebar nav permissions

| Nav item | Permission |
| --- | --- |
| Dashboard | `read:Dashboard` |
| Projects | `read:Project` |
| Reports | `read:Report` |
| Graphs | `read:Graph` |
| Check Payment | `read:CheckPayment` |
| Users | `read:User` |
| Settings | `read:Settings` |

FE filters `ADMIN_MENU` via `useAdminNavPermissions`; `auth.global` redirects away from routes the user cannot access.

### Project Details tab permissions

| Tab | View | Actions |
| --- | --- | --- |
| Project Summary | `read:ProjectSummary` | — |
| Timeline | `read:ProjectTimeline` | — |
| Details | `read:ProjectDetails` | — |
| Budget | `read:Budget` | `create:Budget` (Add Additional Budget) |
| Obligations | `read:Obligation` | `create:Obligation` (Add Obligation) |
| Disbursements | `read:Disbursement` | `create:Disbursement` (Add Disbursement) |
| Logs | `read:ProjectLog` | `export:ProjectLog` (Export to Excel) |
| Integrity | `read:ProjectIntegrity` | Check sealed activity history (same public verify) |
| Documents | `read:Document` | `create:Document` (Add Document) |
| Project Map | `read:ProjectMap` | `update:ProjectMap` (Save), `delete:ProjectMap` (Clear Location) |

FE gates tabs/buttons via `useProjectDetailPermissions`. BE enforces create/export/map mutations with `requirePermission`.

Seed CLI:

```bash
npm run seed:roles-permissions
```

## Superadmin auth

1. `POST /api/superadmin/auth/login` — Cloudflare Turnstile siteverify (`action=superadmin-login`), then timing-safe compare against env; sets httpOnly `superadmin_session` (see `docs/turnstile.md`)
2. `GET /api/superadmin/auth/me` — session check
3. `POST /api/superadmin/auth/logout` — clears cookie
4. All `/api/superadmin/**` mutating routes use `requireSuperadmin` + CSRF (CSRF accepts municipal `session_token` or `superadmin_session`)

## Public display

Superadmin menu **Public display** configures the home-page carousel auto-advance interval. See `docs/public-carousel-settings.md`.

UI:

- `/superadmin/login`
- `/superadmin` overview
- `/superadmin/roles` + `/superadmin/roles/:id`
- `/superadmin/permissions`
- `/superadmin/barangays`, `/superadmin/services`, `/superadmin/implementing-units` (see `docs/superadmin-catalogs.md`)

### Role edit save

`/superadmin/roles/:id` edits name, description, and assigned permission IDs.

- **Save Role** appears in three places so it stays reachable on long permission lists:
  1. Sticky page header (stays at top while scrolling)
  2. End of the permissions card (in document flow)
  3. Fixed chrome bar under the scroll pane (always visible — not CSS `sticky bottom`, which only appears near the end of the list)
- Button styling matches other Superadmin saves (`bg-blue-600` / `hover:bg-blue-700`) — not `bg-brand-blue`, which may not emit a visible background in this Tailwind setup
- Save calls `PUT /api/superadmin/roles/:id` with `{ name, description, permissionIds }`
- Logic lives in `useRoleDetail` + `useRoles.updateRole`; copy in `constants/rbac/roleDetailMessages.ts`
- Success shows “Role saved.”; failures surface the API/error message inline

Async first paint uses skeleton placeholders under `app/components/skeletons/superadmin/` (no “Loading…” copy).

## Municipal app wiring

- Login / `/api/auth/me` return `user.permissions[]` for the user’s role slug
- FE `createAbility(user)` builds CASL rules from that list
- FE helpers (`useUserPermissions`) use ability checks, not hard-coded admin-only for projects/users
- User create/edit role picker loads `/api/roles` (all role slugs, including custom)
- Create and update user APIs validate `role` against the roles catalog and **persist** the slug on the user
- Mutating user/project APIs use `requirePermission(action, subject)`

## Tests

```bash
npm run test:unit
```

| Area | Path |
| --- | --- |
| Permission catalog | `app/constants/rbac/__tests__/permissionCatalog.test.ts` |
| Role detail messages | `app/constants/rbac/__tests__/roleDetailMessages.test.ts` |
| Permission grouping | `app/utils/rbac/__tests__/groupPermissionsBySubject.test.ts` |
| RBAC bootstrap plan | `server/utils/rbac/__tests__/rbacBootstrapPlan.test.ts` |
| RBAC bootstrap service | `server/services/rbac/__tests__/RbacBootstrapService.test.ts` |
| Superadmin summary counts | `server/services/superadmin/__tests__/SuperadminSummaryService.test.ts` |
| N+1 guidance | `docs/n-plus-one.md` |
| Admin nav permissions | `app/constants/admin/__tests__/adminNavPermissions.test.ts` |
| Admin nav access helpers | `app/utils/__tests__/adminNavAccess.test.ts` |
| Project detail tab permissions | `app/constants/project/__tests__/detailTabPermissions.test.ts` |
| Permission key validation | `server/utils/__tests__/permissionKey.test.ts` |
| Role slug validation | `server/utils/__tests__/roleSlug.test.ts` |
| Superadmin session crypto | `server/utils/__tests__/superadminSessionCrypto.test.ts` |
| CASL ability builder | `app/abilities/__tests__/createAbility.test.ts` |
| Role department rule | `app/utils/user/__tests__/roleRequiresDepartment.test.ts` |
| Role label formatting | `app/utils/user/__tests__/formatRoleLabel.test.ts` |

Covers permission key validation, role slug validation, role edit save copy/grouping, admin nav + project-detail permission maps, user role assignment helpers, and ability building from permission grants.
