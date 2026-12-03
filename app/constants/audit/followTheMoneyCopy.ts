export const FOLLOW_THE_MONEY_TITLE = 'Follow the money'

export const FOLLOW_THE_MONEY_INTRO =
  'How this project’s budget was set, committed, and paid out.'

export const FOLLOW_THE_MONEY_STEP_LABEL = {
  APPROPRIATION: 'Original budget',
  ADDITIONAL_BUDGET: 'Additional budget',
  OBLIGATION: 'Money committed',
  DISBURSEMENT: 'Money paid out',
} as const

export const FOLLOW_THE_MONEY_APPROPRIATION_DETAIL = 'Budget set when the project started'

/** Label above the original budget note, so it is not mistaken for a protected record. */
export const FOLLOW_THE_MONEY_BACKGROUND_LABEL = 'Background note'

/** Step kind for the original budget row (no record id of its own). */
export const FOLLOW_THE_MONEY_KIND_APPROPRIATION = 'appropriation'

export const FOLLOW_THE_MONEY_SEALED = 'Protected'
export const FOLLOW_THE_MONEY_UNSEALED = 'Not protected yet'

/** Status row: "Recorded → Protected". */
export const FOLLOW_THE_MONEY_RECORDED = 'Recorded'

/** Short line under each money total KPI tile. */
export const FOLLOW_THE_MONEY_TOTAL_DETAIL = {
  BUDGET: 'Original + additional budgets',
  COMMITTED: 'Money committed so far',
  PAID: 'Money paid out so far',
  NOTHING_COMMITTED: 'Nothing committed yet',
  NOTHING_PAID: 'Nothing paid out yet',
} as const

export const formatMoneyShareOfBudget = (percent: number): string =>
  `${percent}% of the total budget`
