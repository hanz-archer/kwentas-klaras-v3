import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  BUDGET_CHART_COLOR_REMAINING,
  BUDGET_CHART_COLOR_UTILIZED,
  BUDGET_DISTRIBUTION_COLORS,
  BUDGET_DISTRIBUTION_LABELS,
  UTILIZATION_CHART_COLORS,
  UTILIZATION_CHART_LABELS,
  UTILIZATION_RATE_CHART_HEIGHT_PX,
} from '../budgetChartColors'

describe('budgetChartColors', () => {
  it('uses brand green for disbursed/utilized and brand blue for remaining', () => {
    assert.equal(BUDGET_CHART_COLOR_UTILIZED, '#10B981')
    assert.equal(BUDGET_CHART_COLOR_REMAINING, '#3B82F6')
    assert.deepEqual([...BUDGET_DISTRIBUTION_COLORS], ['#10B981', '#3B82F6'])
    assert.deepEqual([...UTILIZATION_CHART_COLORS], ['#10B981', '#3B82F6'])
  })

  it('keeps two distribution labels for the legend', () => {
    assert.equal(BUDGET_DISTRIBUTION_LABELS.length, 2)
    assert.equal(BUDGET_DISTRIBUTION_LABELS[1], 'Remaining Budget')
  })

  it('exposes utilization chart labels and height', () => {
    assert.deepEqual([...UTILIZATION_CHART_LABELS], ['Utilized Budget', 'Remaining Budget'])
    assert.equal(UTILIZATION_RATE_CHART_HEIGHT_PX, 260)
  })
})
