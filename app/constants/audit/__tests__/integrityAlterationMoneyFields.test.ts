import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  INTEGRITY_ALTERATION_MONEY_FIELD_KEYS,
  INTEGRITY_ALTERATION_MONEY_FIELD_LABELS,
} from '../integrityAlterationMoneyFields'
import { INTEGRITY_FINANCIAL_FIELD_LABEL } from '../integrityFinancialFieldLabels'
import { INTEGRITY_PROJECT_FIELD_LABEL } from '../integrityProjectFieldLabels'

describe('integrityAlterationMoneyFields', () => {
  it('marks Amount and appropriation as money fields', () => {
    assert.equal(
      INTEGRITY_ALTERATION_MONEY_FIELD_LABELS.has(INTEGRITY_FINANCIAL_FIELD_LABEL.amount),
      true
    )
    assert.equal(
      INTEGRITY_ALTERATION_MONEY_FIELD_LABELS.has(INTEGRITY_PROJECT_FIELD_LABEL.appropriation),
      true
    )
    assert.equal(INTEGRITY_ALTERATION_MONEY_FIELD_KEYS.has('amount'), true)
    assert.equal(INTEGRITY_ALTERATION_MONEY_FIELD_KEYS.has('appropriation'), true)
  })
})
