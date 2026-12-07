import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  REPORT_EXPORT_LOADING_TITLE,
  REPORT_EXPORT_SUCCESS_TITLE,
} from '../reportExportCopy'

describe('reportExportCopy', () => {
  it('exposes loading and success titles for export feedback', () => {
    assert.equal(REPORT_EXPORT_LOADING_TITLE, 'Generating FDP Form 7')
    assert.equal(REPORT_EXPORT_SUCCESS_TITLE, 'Export successful')
  })
})
