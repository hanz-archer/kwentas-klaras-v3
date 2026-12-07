import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { existsSync } from 'fs'
import { join } from 'path'
import { REPORT_TEMPLATE_ASSET_NAME } from '../../../../app/constants/excel/reportTemplate'
import { REPORT_TEMPLATE_BASE64 } from '../../../constants/excel/reportTemplateBase64'
import { isLikelyXlsxBuffer, loadReportTemplateBuffer } from '../loadReportTemplate'

describe('loadReportTemplate', () => {
  it('keeps the Excel template file on disk as the editable source of truth', () => {
    const path = join(
      process.cwd(),
      'server',
      'templates',
      REPORT_TEMPLATE_ASSET_NAME
    )
    assert.equal(existsSync(path), true)
  })

  it('inlines a valid xlsx (zip) payload as base64 for Vercel', () => {
    const buffer = Buffer.from(REPORT_TEMPLATE_BASE64, 'base64')
    assert.equal(isLikelyXlsxBuffer(buffer), true)
  })

  it('loads the template buffer from the inlined base64', async () => {
    const buffer = await loadReportTemplateBuffer()
    assert.equal(isLikelyXlsxBuffer(buffer), true)
    assert.ok(buffer.length > 1000)
  })
})
