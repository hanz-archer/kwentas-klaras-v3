import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { INTEGRITY_MONEY_TOTAL_LABEL } from '../../../constants/audit/integrityPanelCopy'
import { buildIntegrityMoneyTotals } from '../buildIntegrityMoneyTotals'
import { formatIntegrityMoney } from '../formatIntegrityMoney'

describe('buildIntegrityMoneyTotals', () => {
  it('returns nothing without a trail', () => {
    assert.deepEqual(buildIntegrityMoneyTotals(null), [])
    assert.deepEqual(buildIntegrityMoneyTotals(undefined), [])
  })

  it('lists budget, committed, and paid out in order', () => {
    const totals = buildIntegrityMoneyTotals({
      steps: [],
      appropriationTotal: 1000,
      obligationTotal: 600,
      disbursementTotal: 250.5,
    })
    assert.deepEqual(
      totals.map((item) => item.label),
      [
        INTEGRITY_MONEY_TOTAL_LABEL.BUDGET,
        INTEGRITY_MONEY_TOTAL_LABEL.COMMITTED,
        INTEGRITY_MONEY_TOTAL_LABEL.PAID,
      ]
    )
    assert.equal(totals[2]?.value, formatIntegrityMoney(250.5))
  })

  it('shows each money total as a share of the total budget', () => {
    const totals = buildIntegrityMoneyTotals({
      steps: [],
      appropriationTotal: 1000,
      obligationTotal: 600,
      disbursementTotal: 250.5,
    })
    assert.equal(totals[0]?.ratio, undefined)
    assert.equal(totals[1]?.ratio, 60)
    assert.equal(totals[1]?.detail, '60% of the total budget')
    assert.equal(totals[2]?.ratio, 25)
    assert.ok(totals.every((item) => Boolean(item.iconPath)))
  })

  it('says nothing paid out yet when there are no disbursements', () => {
    const totals = buildIntegrityMoneyTotals({
      steps: [],
      appropriationTotal: 1000,
      obligationTotal: 0,
      disbursementTotal: 0,
    })
    assert.equal(totals[1]?.detail, 'Nothing committed yet')
    assert.equal(totals[2]?.detail, 'Nothing paid out yet')
  })
})
