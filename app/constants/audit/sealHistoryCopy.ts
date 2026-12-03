export const SEAL_HISTORY_TITLE = 'Protection history'

export const SEAL_HISTORY_INTRO =
  'Each time this project’s records were saved and protected. Download a proof file to check one of them on your own.'

export const SEAL_HISTORY_EMPTY = 'Nothing has been protected for this project yet.'

export const SEAL_HISTORY_DOWNLOAD_PACK = 'Download proof file'

export const SEAL_HISTORY_LATEST_BADGE = 'Latest'

/** Status row: "Saved → Matches". */
export const SEAL_HISTORY_SAVED_LABEL = 'Saved'

export const SEAL_HISTORY_DATE_UNKNOWN = 'Date not available'

export const SEAL_HISTORY_VERIFY_LABEL = {
  MATCHES: 'Matches',
  CHANGED: 'Changed',
  NOT_CHECKED: 'Not checked yet',
} as const

/** "12 records covered". */
export const formatSealHistoryCoverage = (leafCount: number): string =>
  `${leafCount} ${leafCount === 1 ? 'record' : 'records'} covered`
