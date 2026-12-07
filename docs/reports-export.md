# Project Reports export feedback

`/admin/reports` **Export Selected** downloads FDP Form 7 via `POST /api/projects/bulk-export`.

## UX flow

1. Confirm modal (`ConfirmModal`)
2. Full-screen **LoadingModal** (spinner + progress bar) while the Excel file is generated
3. Button shows spinner + “Exporting…” and stays disabled during the request
4. **SuccessModal** after a successful download

Copy lives in `app/constants/report/reportExportCopy.ts`. Logic is in `useReportsPage`.

## Excel template on Vercel

The handler loads `server/templates/template_report.xlsx` through Nitro **`serverAssets`** (`assets:templates` → `loadReportTemplateBuffer`).

Do **not** rely on `fs.readFileSync` against `server/templates/...` in production — that path is not present on the Vercel serverless filesystem (`ENOENT` under `/var/task/server/templates/...`).

Configured in `nuxt.config.ts` → `nitro.serverAssets`. Local filesystem is only a fallback for non-bundled runs.

## Tests

```bash
node --import tsx --test \
  app/constants/report/__tests__/reportExportCopy.test.ts \
  app/constants/excel/__tests__/reportTemplate.test.ts \
  server/utils/excel/__tests__/loadReportTemplate.test.ts
```

