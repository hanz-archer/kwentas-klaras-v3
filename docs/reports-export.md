# Project Reports export feedback

`/admin/reports` **Export Selected** downloads FDP Form 7 via `POST /api/projects/bulk-export`.

## UX flow

1. Confirm modal (`ConfirmModal`)
2. Full-screen **LoadingModal** (spinner + progress bar) while the Excel file is generated
3. Button shows spinner + “Exporting…” and stays disabled during the request
4. **SuccessModal** after a successful download

Copy lives in `app/constants/report/reportExportCopy.ts`. Logic is in `useReportsPage`.

## Excel template on Vercel

Vercel serverless does **not** ship `server/templates/*.xlsx` for `fs.readFileSync` (`ENOENT` under `/var/task/...`).

`loadReportTemplateBuffer` loads the template in this order:

1. **Inlined base64** — `server/constants/excel/reportTemplateBase64.ts` (reliable on Vercel)
2. Nitro `assets:server` (optional)
3. Local filesystem (dev)

Editable source of truth: `server/templates/template_report.xlsx`.

After changing the xlsx, regenerate the inline constant:

```bash
node scripts/generate-report-template-base64.mjs
```


## Tests

```bash
node --import tsx --test \
  app/constants/report/__tests__/reportExportCopy.test.ts \
  app/constants/excel/__tests__/reportTemplate.test.ts \
  server/utils/excel/__tests__/loadReportTemplate.test.ts
```

