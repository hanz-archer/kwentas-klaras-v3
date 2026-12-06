import { INTEGRITY_FINANCIAL_FIELD_LABEL } from './integrityFinancialFieldLabels'
import { INTEGRITY_PROJECT_FIELD_LABEL } from './integrityProjectFieldLabels'

/** Field labels that should render as Philippine peso in What changed. */
export const INTEGRITY_ALTERATION_MONEY_FIELD_LABELS = new Set<string>([
  INTEGRITY_FINANCIAL_FIELD_LABEL.amount,
  INTEGRITY_PROJECT_FIELD_LABEL.appropriation,
])

/** Field keys / path suffixes that should render as Philippine peso. */
export const INTEGRITY_ALTERATION_MONEY_FIELD_KEYS = new Set<string>([
  'amount',
  'appropriation',
])
