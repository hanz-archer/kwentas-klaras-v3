import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { INTEGRITY_DIFF_COPY } from '../../../constants/audit/integrityDiffCopy'
import { INTEGRITY_FINANCIAL_FIELD_LABEL } from '../../../constants/audit/integrityFinancialFieldLabels'
import {
  formatIntegrityAlterationValue,
  isIntegrityMoneyAlteration,
} from '../formatIntegrityAlterationValue'

describe('formatIntegrityAlterationValue', () => {
  it('formats amount fields as Philippine peso', () => {
    assert.equal(
      formatIntegrityAlterationValue('12', { fieldLabel: INTEGRITY_FINANCIAL_FIELD_LABEL.amount }),
      '₱12.00'
    )
    assert.equal(
      formatIntegrityAlterationValue('10,011.99', {
        fieldLabel: INTEGRITY_FINANCIAL_FIELD_LABEL.amount,
      }),
      '₱10,011.99'
    )
  })

  it('formats money path keys such as budget.<id>.amount', () => {
    assert.equal(
      formatIntegrityAlterationValue('2500', { fieldKey: 'budget.abc.amount' }),
      '₱2,500.00'
    )
  })

  it('leaves sentinel and non-money values unchanged', () => {
    assert.equal(
      formatIntegrityAlterationValue(INTEGRITY_DIFF_COPY.VALUE_REMOVED, {
        fieldLabel: INTEGRITY_FINANCIAL_FIELD_LABEL.amount,
      }),
      INTEGRITY_DIFF_COPY.VALUE_REMOVED
    )
    assert.equal(
      formatIntegrityAlterationValue('Environmental', { fieldLabel: 'Services' }),
      'Environmental'
    )
  })

  it('detects money alterations from field label or numeric value', () => {
    assert.equal(
      isIntegrityMoneyAlteration({ fieldLabel: INTEGRITY_FINANCIAL_FIELD_LABEL.amount }),
      true
    )
    assert.equal(isIntegrityMoneyAlteration({ value: '10,011.99' }), true)
    assert.equal(isIntegrityMoneyAlteration({ value: 'Barangay Lower Becerril' }), false)
  })
})
