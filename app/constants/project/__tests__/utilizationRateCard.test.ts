import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  UTILIZATION_RATE_CARD_SUBTITLE,
  UTILIZATION_RATE_CARD_TITLE,
  UTILIZATION_RATE_LEGEND_REMAINING,
  UTILIZATION_RATE_LEGEND_UTILIZED,
} from '../utilizationRateCard'

describe('utilizationRateCard', () => {
  it('exposes Budget Utilization Rate card copy', () => {
    assert.equal(UTILIZATION_RATE_CARD_TITLE, 'Budget Utilization Rate')
    assert.equal(
      UTILIZATION_RATE_CARD_SUBTITLE,
      'Share of the project budget already spent'
    )
    assert.equal(UTILIZATION_RATE_LEGEND_UTILIZED, 'Utilized')
    assert.equal(UTILIZATION_RATE_LEGEND_REMAINING, 'Remaining')
  })
})
