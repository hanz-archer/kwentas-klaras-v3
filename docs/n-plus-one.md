# Avoid N+1 database access

Guidance for Kwentas Klaras server code. Cursor enforces the short form in `.cursor/rules/no-n-plus-one.mdc`.

## What N+1 is

You load **N** parent rows, then run **1 query per row** for children or related counts. With MongoDB Atlas latency from Vercel, even ~30 sequential lookups often means **multi-second** TTFB.

Related anti-pattern: **list-for-count** — `findMany` an entire collection then use `.length` for a dashboard tile.

## Incidents fixed (Superadmin)

| Surface | Was | Now |
| --- | --- | --- |
| RBAC bootstrap on roles/permissions/summary/auth | One `findByKey` per catalog permission (~33) | One `findByKeys` + `createMany` / `createLinks`; in-process memo |
| `RoleService.list` | Per role: permission links + user count | One `findPermissionIdsByRoleIds` + one `countUsersBySlugs` (`groupBy`) |
| `/api/superadmin/summary` | Full `list()` of roles (N+1), permissions, barangays, services, units — then `.length` | `SuperadminSummaryRepository.getCounts()` — parallel `count()` only |
| Role detail / auth permissions | `findAll` permissions then filter by id | `findByIds(permissionIds)` |

## Incidents fixed (Admin)

| Surface | Was | Now |
| --- | --- | --- |
| `/admin/graphs` utilization | Per-project `calculateUtilizationRate` (2 queries × N) | `calculateUtilizationRatesMap` once |
| `/admin/reports` + bulk export | Per-project 5 overlapping financial awaits | `ProjectFinancialEnrichmentService` + batched `findByProjectIds` maps |
| `/admin` dashboard | Full user/obligation lists + duplicate stats/utilization loads | `countActive` / `sumAllAmounts` + single `getDashboardData()` |
| `/admin/check-payment` | Per unique project `findById` | `ProjectRepository.findByIds` |
| Computation `*Map(projectIds)` | `projectIds.map(findByProjectId)` | One `findByProjectIds` (`where projectId in`) |
| Project / user soft-delete lists | `findMany` all then filter in JS | Mongo-safe active filter (`null` **or** unset) via `mongoSoftDeleteActiveWhere` |

### Mongo soft-delete gotcha

Prisma Mongo `{ deletedAt: null }` compiles to `$eq: ["$deleted_at", null]`, which **does not** match documents where `deleted_at` is missing. Most legacy projects never set the field, so the public `/` carousel went empty after moving the filter into the query.

Use `server/utils/mongo/softDeleteWhere.ts`:

- Active: `OR [{ deletedAt: null }, { deletedAt: { isSet: false } }]`
- Deleted: field is set and not null

## Related: Vite dep reload “logout” on Add Project

First navigation to `/admin/projects/add` can load `@vuepic/vue-datepicker`. If it is not in `vite.optimizeDeps.include`, Vite logs `optimized dependencies changed. reloading`, wipes in-memory auth, and `auth.global` may send you to `/auth/login` before Firebase restores the session.

Mitigations in this repo:

- Pre-include `@vuepic/vue-datepicker` in `nuxt.config.ts` → `vite.optimizeDeps.include`
- Client middleware awaits `waitForAuthReady()` (`app/composables/auth/useAuthReady.ts`) until `auth.client` finishes the first Firebase callback

## Rules of thumb

1. **Never** `await` a repository/Prisma call inside a loop over rows unless the loop is intentionally bounded to 1–2 and documented.
2. Prefer **`in` / batch helpers** when you already have ids or keys.
3. Prefer **`count` / `groupBy`** when the API only needs numbers.
4. Prefer **`createMany`** over looped `create` for bulk inserts.
5. If a seed/ensure runs on hot paths, **batch + memoize** after success for the warm serverless instance.

## Checklist for new endpoints

- [ ] No per-item awaits in list/detail enrichment loops
- [ ] Overview/summary endpoints use aggregates, not hydrated lists
- [ ] Related rows fetched with `in` / join-style batch helpers
- [ ] Tests cover the batch helper or count service
- [ ] This doc + rule updated if a new anti-pattern appears

## Tests

```bash
npm run test:unit
```

| Area | Path |
| --- | --- |
| Bootstrap plan helpers | `server/utils/rbac/__tests__/rbacBootstrapPlan.test.ts` |
| Bootstrap memo / batch | `server/services/rbac/__tests__/RbacBootstrapService.test.ts` |
| Summary count shape | `server/services/superadmin/__tests__/SuperadminSummaryService.test.ts` |
| Project financial snapshot | `server/utils/project/__tests__/buildProjectFinancialSnapshot.test.ts` |
