import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const src = join(root, 'server', 'templates', 'template_report.xlsx')
const dest = join(root, 'server', 'constants', 'excel', 'reportTemplateBase64.ts')
const b64 = readFileSync(src).toString('base64')

const contents = `/**
 * Inlined FDP Form 7 Excel template (base64).
 * Source of truth: server/templates/template_report.xlsx
 * Regenerate: node scripts/generate-report-template-base64.mjs
 */
export const REPORT_TEMPLATE_BASE64 = '${b64}'
`

writeFileSync(dest, contents)
console.log(`[generate-report-template-base64] wrote ${dest} (${b64.length} chars)`)
