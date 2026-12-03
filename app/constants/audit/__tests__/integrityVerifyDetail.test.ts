import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { INTEGRITY_VERIFY_DETAIL } from '../integrityVerifyDetail'
import { PUBLIC_INTEGRITY_LABELS, PUBLIC_INTEGRITY_STATUS } from '../integrityStatus'

describe('integrityVerifyDetail', () => {
  it('uses short, plain-language verify messages', () => {
    assert.equal(INTEGRITY_VERIFY_DETAIL.PROJECT_DATA_MISMATCH, 'Project details were changed')
    assert.equal(
      INTEGRITY_VERIFY_DETAIL.FINANCIAL_DATA_MISMATCH,
      'Budget or payment records were changed'
    )
    assert.equal(INTEGRITY_VERIFY_DETAIL.ACTIVITY_HASH_MISMATCH, 'Update history was changed')
  })

  it('labels failed status as records changed', () => {
    assert.equal(PUBLIC_INTEGRITY_LABELS[PUBLIC_INTEGRITY_STATUS.FAILED], 'Records were changed')
  })
})
