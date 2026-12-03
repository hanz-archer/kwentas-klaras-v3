import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { FOLLOW_THE_MONEY_KIND_APPROPRIATION } from '../../../constants/audit/followTheMoneyCopy'
import { INTEGRITY_LEAF_KIND } from '../../../constants/audit/integrityLeafKinds'
import { resolveLeafPackKind } from '../resolveLeafPackKind'

describe('resolveLeafPackKind', () => {
  it('maps the appropriation step to the project leaf', () => {
    assert.equal(
      resolveLeafPackKind(FOLLOW_THE_MONEY_KIND_APPROPRIATION),
      INTEGRITY_LEAF_KIND.PROJECT
    )
  })

  it('passes other kinds through unchanged', () => {
    assert.equal(
      resolveLeafPackKind(INTEGRITY_LEAF_KIND.OBLIGATION),
      INTEGRITY_LEAF_KIND.OBLIGATION
    )
    assert.equal(
      resolveLeafPackKind(INTEGRITY_LEAF_KIND.DISBURSEMENT),
      INTEGRITY_LEAF_KIND.DISBURSEMENT
    )
  })
})
