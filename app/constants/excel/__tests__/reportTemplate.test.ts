import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  REPORT_TEMPLATE_ASSET_NAME,
  REPORT_TEMPLATE_STORAGE_BASE,
} from '../reportTemplate'

describe('reportTemplate constants', () => {
  it('points Nitro storage at the bundled template asset', () => {
    assert.equal(REPORT_TEMPLATE_ASSET_NAME, 'template_report.xlsx')
    assert.equal(REPORT_TEMPLATE_STORAGE_BASE, 'assets:templates')
  })
})
