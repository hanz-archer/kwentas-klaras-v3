import {
  PUBLIC_INTEGRITY_STATUS,
  type PublicIntegrityStatus,
} from './integrityStatus'

export const INTEGRITY_PANEL_EYEBROW = 'Record check'

export const INTEGRITY_PANEL_REGION_LABEL = 'Record check for this project'

export const INTEGRITY_PANEL_TABS_LABEL = 'Record check sections'

export const INTEGRITY_PANEL_LOADING_TITLE = 'Checking records…'
export const INTEGRITY_PANEL_LOADING_HINT = 'Making sure nothing has been changed.'

/** Short pill beside the title; the long wording lives in `PUBLIC_INTEGRITY_LABELS`. */
export const INTEGRITY_PANEL_STATUS_PILL: Record<PublicIntegrityStatus, string> = {
  [PUBLIC_INTEGRITY_STATUS.NONE]: 'No updates',
  [PUBLIC_INTEGRITY_STATUS.PENDING]: 'Saving',
  [PUBLIC_INTEGRITY_STATUS.SEALED]: 'Protected',
  [PUBLIC_INTEGRITY_STATUS.VERIFIED]: 'Verified',
  [PUBLIC_INTEGRITY_STATUS.FAILED]: 'Changed',
}

export const INTEGRITY_PANEL_STAT_LABEL = {
  UPDATES: 'Updates protected',
  VERSIONS: 'Saved versions that match',
} as const

/** Stable keys for the Overview KPI tiles (also used for their icons). */
export const INTEGRITY_OVERVIEW_STAT_KEY = {
  PROTECTED_ON: 'protectedOn',
  UPDATES: 'updates',
  VERSIONS: 'versions',
} as const

/** Short plain-language line under each KPI value. */
export const INTEGRITY_PANEL_STAT_DETAIL = {
  LATEST_VERSION: 'Latest saved version',
  NO_VERSION: 'No saved version yet',
  ALL_UPDATES: 'All updates on file are protected',
  NO_UPDATES: 'No updates recorded yet',
  ALL_VERSIONS_MATCH: 'Every saved version matches',
} as const

export const formatStatWaitingUpdates = (missing: number): string =>
  `${missing} ${missing === 1 ? 'update' : 'updates'} still waiting to be saved`

export const formatStatUnmatchedVersions = (failed: number): string =>
  `${failed} ${failed === 1 ? 'version' : 'versions'} did not match`

export const INTEGRITY_TIMELINE_TITLE = 'Record timeline'
export const INTEGRITY_TIMELINE_INTRO =
  'The steps these records went through, from saving to checking.'

export const INTEGRITY_TIMELINE_TITLE_ALTERED = 'What happened'
export const INTEGRITY_TIMELINE_INTRO_ALTERED =
  'The steps these records went through, including where something stopped matching.'

export const INTEGRITY_MONEY_TOTAL_LABEL = {
  BUDGET: 'Total budget',
  COMMITTED: 'Committed',
  PAID: 'Paid out',
} as const

export const INTEGRITY_CURRENCY_SYMBOL = '₱'

export const INTEGRITY_STAMP_FILE_PREFIX = 'kwentas-klaras-integrity'

export const INTEGRITY_DOWNLOAD_ERROR_FALLBACK = 'Could not download the proof file'
