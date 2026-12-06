/** ApexCharts palette for project budget / utilization pies (brand green + blue). */
export const BUDGET_CHART_COLOR_UTILIZED = '#10B981'
export const BUDGET_CHART_COLOR_REMAINING = '#3B82F6'
export const BUDGET_CHART_COLOR_EMPTY = '#94A3B8'

export const BUDGET_DISTRIBUTION_COLORS = [
  BUDGET_CHART_COLOR_UTILIZED,
  BUDGET_CHART_COLOR_REMAINING,
] as const

export const BUDGET_DISTRIBUTION_LABELS = [
  'Approved Disbursements',
  'Remaining Budget',
] as const

export const UTILIZATION_CHART_COLORS = [
  BUDGET_CHART_COLOR_UTILIZED,
  BUDGET_CHART_COLOR_REMAINING,
] as const

export const UTILIZATION_CHART_LABELS = ['Utilized Budget', 'Remaining Budget'] as const

/** Public home utilization card chart height (px). */
export const UTILIZATION_RATE_CHART_HEIGHT_PX = 260
export const UTILIZATION_RATE_CHART_HEIGHT_LG_PX = 280
export const UTILIZATION_RATE_CHART_HEIGHT_SM_PX = 220
