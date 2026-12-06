# Public projects carousel settings

The home page (`/`) cycles through filtered projects with:

- **Manual controls** — previous / next buttons
- **Auto-advance** — moves to the next project on a timer (default **5 seconds**)

## Superadmin configuration

Path: **Superadmin → Public display** (`/superadmin/public-display`)

Set **Auto-advance interval (seconds)** (clamped **3–120**). Stored in Mongo `app_settings` under key `public_carousel_interval_seconds`.

## Project map

Each carousel slide shows a **read-only** project map (`PublicProjectMap`) under the two-column summary/utilization layout.

- Uses Leaflet + OpenStreetMap tiles
- Pins `latitude` / `longitude` from the project list payload when set
- Falls back to the Boljoon default center with an empty-state message when no pin exists
- Remounts per project (`key=map-{id}`) so carousel advances do not leave a stale map

Admin geotag editor (`GeotagMap`) stays separate — public map has no save/clear/click-to-edit.

## Utilization card (desktop sticky)

On `lg+`, the **Budget Utilization Rate** card (`ProjectUtilizationRateCard`) uses `lg:sticky lg:top-6` so it stays visible while the left column scrolls. Content is centered: title, large %, short subtitle, donut, then Utilized / Remaining tiles with **₱** amounts.

### Why the page shell matters

Sticky only works inside a real scrollport. The home shell is:

- `h-dvh` + flex column (viewport-bounded — not `min-h-screen` growth)
- `overflow-x-clip` on the shell (not `overflow-x-hidden`, which creates a scroll container and breaks sticky)
- **One** page scroller: `flex-1 min-h-0 overflow-y-auto` wraps title, carousel controls, filters, **and** project content
- Title / welcome / filters are **not** sticky — they scroll away with the page
- Only the Budget Utilization Rate card uses `lg:sticky lg:top-6`

The two-column grid uses `lg:items-stretch` so the right column matches left height; sticky is on the **inner** card so it has travel room when the left column is taller than the chart.

MortDash Form 1003 needs JS `position: fixed` (`useScrollPin`) because scroll lives on `.main-content` outside the sidebar. Once this page’s carousel pane is the scroll root, CSS sticky is enough.

## APIs

| Method | Path | Auth |
| --- | --- | --- |
| `GET` | `/api/public/settings/carousel` | Public |
| `GET` | `/api/superadmin/settings/carousel` | Superadmin |
| `PUT` | `/api/superadmin/settings/carousel` | Superadmin + CSRF |

Public response:

```json
{ "success": true, "carousel": { "intervalSeconds": 5 } }
```

## Tests

```bash
npm run test:unit
```

| Area | Path |
| --- | --- |
| Interval normalize | `server/utils/settings/__tests__/normalizeCarouselIntervalSeconds.test.ts` |
| Utilization card copy | `app/constants/project/__tests__/utilizationRateCard.test.ts` |
| Utilization chart options | `app/utils/project/__tests__/buildUtilizationRateChartOptions.test.ts` |
