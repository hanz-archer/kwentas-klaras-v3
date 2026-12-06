# Public project detail page

One public URL per project for constituents: **`/projects/:id`**.

## Tabs

| Tab | Contents |
| --- | --- |
| Overview | Project summary (PPA, code, year, status, implementing unit, barangay, services, remarks) + budget vs spending + utilization card |
| Timeline | Same milestone + activity rail as admin Timeline (start / today / end + recorded updates), duration stats, **schedule elapsed** bar (date-based, not delivery progress) |
| Activity log | Newest-first public activity entries (HTML stripped; no `userId` / `metadata`) |
| Project map | Read-only Leaflet map (`PublicProjectMap`) using summary `latitude` / `longitude` |
| Record check | Existing integrity panel (expanded) |

## Budget vs spending UI

- Featured **Total budget** hero tile (original + additional breakdown)
- Secondary tiles: original, additional, committed, paid out, remaining

## API

`GET /api/public/projects/:id/summary` → `{ success, project }`

`project` includes `financials` and `activities[]` (public-safe via `PublicProjectActivitySerializer`, max 100).

Built by `PublicProjectSummaryService` using soft-delete-active projects, financial enrichment, and `ProjectActivityRepository.findByProjectId`.

## Entry points

- Home carousel: **View full project** → `/projects/:id` (carousel also shows a read-only **Project map**; see `docs/public-carousel-settings.md`)
- Tab deep-link: `/projects/:id?tab=map` (`overview` \| `timeline` \| `activity` \| `map` \| `integrity`)

## Files

| Layer | Path |
| --- | --- |
| Page | `app/pages/projects/[id].vue` |
| Tabs | `app/constants/public/projectDetailTabs.ts`, `ProjectDetailTabs.vue` |
| Timeline / log | `ProjectDetailTimeline.vue`, `ProjectDetailActivityLog.vue` |
| Composables | `usePublicProjectDetail`, `usePublicProjectDetailView`, `usePublicProjectDetailTabs`, `usePublicProjectTimelineBridge`, `usePublicProjectAuditLogs` |
| API | `server/api/public/projects/[id]/summary.get.ts` |
| Activity serialize | `server/serializers/PublicProjectActivitySerializer.ts` |

## Tests

```bash
node --import tsx --test \
  app/constants/public/__tests__/projectDetailTabs.test.ts \
  app/utils/project/__tests__/mapPublicActivitiesToAuditLogs.test.ts \
  app/utils/project/__tests__/formatProjectDuration.test.ts \
  server/serializers/__tests__/PublicProjectActivitySerializer.test.ts \
  server/serializers/__tests__/PublicProjectSummarySerializer.test.ts
```

Also included in `npm run test:unit`.
