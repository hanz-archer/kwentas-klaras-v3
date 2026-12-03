import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  INTEGRITY_HISTORY_SCOPE,
  INTEGRITY_HISTORY_SCOPE_LABEL,
} from '../integrityHistoryScope'
import { INTEGRITY_VERIFY_DETAIL, formatHistoricalVerifyDetail } from '../integrityVerifyDetail'
import { PUBLIC_INTEGRITY_LABELS, PUBLIC_INTEGRITY_STATUS } from '../integrityStatus'

describe('integrityHistoryScope', () => {
  it('labels all-history verified status in plain language', () => {
    assert.equal(
      PUBLIC_INTEGRITY_LABELS[PUBLIC_INTEGRITY_STATUS.VERIFIED],
      'Nothing has been changed'
    )
    assert.equal(
      INTEGRITY_HISTORY_SCOPE_LABEL[INTEGRITY_HISTORY_SCOPE.ALL_BATCHES],
      'All saved versions'
    )
  })

  it('formats historical verify detail with saved-version counts', () => {
    assert.equal(
      formatHistoricalVerifyDetail({
        checkedCount: 3,
        failedCount: 1,
        primaryDetail: INTEGRITY_VERIFY_DETAIL.ACTIVITY_HASH_MISMATCH,
      }),
      `3 saved versions checked · 1 version did not match · ${INTEGRITY_VERIFY_DETAIL.ACTIVITY_HASH_MISMATCH}`
    )
  })

  it('uses singular wording and a no-versions fallback', () => {
    assert.equal(
      formatHistoricalVerifyDetail({ checkedCount: 1, failedCount: 0, primaryDetail: null }),
      '1 saved version checked'
    )
    assert.equal(
      formatHistoricalVerifyDetail({ checkedCount: 0, failedCount: 0, primaryDetail: null }),
      'No saved versions'
    )
  })
})
