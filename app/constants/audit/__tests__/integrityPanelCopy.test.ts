import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { INTEGRITY_PANEL_STATUS_PILL } from '../integrityPanelCopy'
import { PUBLIC_INTEGRITY_LABELS, PUBLIC_INTEGRITY_STATUS } from '../integrityStatus'

const JARGON = /seal|merkle|hash|altered|batch/i

describe('integrityPanelCopy', () => {
  it('has a short pill for every status', () => {
    for (const status of Object.values(PUBLIC_INTEGRITY_STATUS)) {
      assert.ok(INTEGRITY_PANEL_STATUS_PILL[status].length > 0)
      assert.ok(INTEGRITY_PANEL_STATUS_PILL[status].length <= 12)
    }
  })

  it('keeps public status wording free of technical jargon', () => {
    for (const status of Object.values(PUBLIC_INTEGRITY_STATUS)) {
      assert.doesNotMatch(PUBLIC_INTEGRITY_LABELS[status], JARGON)
      assert.doesNotMatch(INTEGRITY_PANEL_STATUS_PILL[status], JARGON)
    }
  })
})
