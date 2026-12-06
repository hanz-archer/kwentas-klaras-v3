import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { buildProjectFinancialSnapshot } from '../buildProjectFinancialSnapshot'

describe('buildProjectFinancialSnapshot', () => {
  it('computes budget, remaining balance, and utilization from maps', () => {
    const snapshot = buildProjectFinancialSnapshot(
      { id: 'p1', appropriation: 1000 },
      {
        budgetsMap: new Map([['p1', 200]]),
        obligationsMap: new Map([['p1', 500]]),
        disbursementsMap: new Map([['p1', 300]]),
        approvedDisbursementsMap: new Map([['p1', 240]]),
      }
    )

    assert.equal(snapshot.totalAddedBudget, 200)
    assert.equal(snapshot.totalBudget, 1200)
    assert.equal(snapshot.totalObligations, 500)
    assert.equal(snapshot.totalDisbursements, 300)
    assert.equal(snapshot.remainingBalance, 900)
    assert.equal(snapshot.utilizationRate, 20)
  })

  it('returns zero utilization when total budget is zero', () => {
    const snapshot = buildProjectFinancialSnapshot(
      { id: 'p2', appropriation: 0 },
      {
        budgetsMap: new Map(),
        obligationsMap: new Map(),
        disbursementsMap: new Map(),
        approvedDisbursementsMap: new Map([['p2', 10]]),
      }
    )

    assert.equal(snapshot.utilizationRate, 0)
    assert.equal(snapshot.totalBudget, 0)
  })
})
