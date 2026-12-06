import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { buildUtilizationRateChartOptions } from '../buildUtilizationRateChartOptions'
import {
  UTILIZATION_CHART_COLORS,
  UTILIZATION_CHART_LABELS,
  UTILIZATION_RATE_CHART_HEIGHT_PX,
} from '../../../constants/project/budgetChartColors'

describe('buildUtilizationRateChartOptions', () => {
  it('builds a legend-free donut sized for the public card', () => {
    const options = buildUtilizationRateChartOptions()
    const chart = options.chart as { type: string; height: number }
    const legend = options.legend as { show: boolean }

    assert.equal(chart.type, 'donut')
    assert.equal(chart.height, UTILIZATION_RATE_CHART_HEIGHT_PX)
    assert.equal(legend.show, false)
    assert.deepEqual(options.labels, [...UTILIZATION_CHART_LABELS])
    assert.deepEqual(options.colors, [...UTILIZATION_CHART_COLORS])
  })
})
