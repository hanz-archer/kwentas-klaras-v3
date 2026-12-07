import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { existsSync } from 'fs'
import { join } from 'path'
import { REPORT_TEMPLATE_ASSET_NAME } from '../../../../app/constants/excel/reportTemplate'

describe('report template asset', () => {
  it('keeps the Excel template file in server/templates for Nitro serverAssets', () => {
    const path = join(
      process.cwd(),
      'server',
      'templates',
      REPORT_TEMPLATE_ASSET_NAME
    )
    assert.equal(existsSync(path), true)
  })
})
