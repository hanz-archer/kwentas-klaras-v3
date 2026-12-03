export const INTEGRITY_TECHNICAL_DETAILS_TITLE = 'How this protection works'

export const INTEGRITY_TECHNICAL_DETAILS_INTRO =
  'When a project is saved, we stamp a protected copy of its details and update history. If anyone changes them later, the check will fail.'

export const INTEGRITY_TECHNICAL_FIELD = {
  SEALED_AT: {
    label: 'Protected on',
    help: 'When these records were last protected.',
  },
  COVERAGE: {
    label: 'What is protected',
    help: 'Project details plus every recorded update.',
  },
  HISTORY: {
    label: 'Earlier versions checked',
    help: 'Every past saved version of this project, not only the latest.',
  },
  BATCH: {
    label: 'Latest snapshot ID',
    help: 'Reference code for staff and auditors.',
  },
  ROOT: {
    label: 'Protection code',
    help: 'If the data changes, this code no longer matches.',
  },
  VERIFY: {
    label: 'Check result',
    help: 'Note from the latest automatic check.',
  },
} as const

export const INTEGRITY_TECHNICAL_FOOTER =
  'Think of it like a stamped receipt for this government project.'

export const INTEGRITY_TECHNICAL_CODES_TITLE = 'Codes for auditors'

export const INTEGRITY_TECHNICAL_CODES_INTRO = 'Copy these codes to check the records on your own.'

/** Heroicons code-bracket path for the auditor codes card. */
export const INTEGRITY_TECHNICAL_CODES_ICON_PATH =
  'M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5'

export const INTEGRITY_TECHNICAL_NOT_PROTECTED = 'Not protected yet'

export const INTEGRITY_TECHNICAL_COPY_LABEL = 'Copy'
export const INTEGRITY_TECHNICAL_COPIED_LABEL = 'Copied'
export const INTEGRITY_TECHNICAL_LOADING_LABEL = 'Loading…'
export const INTEGRITY_TECHNICAL_EMPTY_VALUE = '—'

/** "2 of 3 updates". */
export const formatTechnicalCoverage = (input: {
  sealedCount: number
  activityCount: number
}): string =>
  `${input.sealedCount} of ${input.activityCount} ${
    input.activityCount === 1 ? 'update' : 'updates'
  }`

/** "2 of 3 saved versions still match". */
export const formatTechnicalHistory = (input: {
  verifiedCount: number
  batchCount: number
}): string =>
  `${input.verifiedCount} of ${input.batchCount} saved ${
    input.batchCount === 1 ? 'version' : 'versions'
  } still match`

/** Public OpenTimestamps verifier (independent of this site). */
export const OPENTIMESTAMPS_VERIFY_URL = 'https://opentimestamps.org/'

export const INTEGRITY_INDEPENDENT_VERIFY_TITLE = 'Check on your own (optional)'

export const INTEGRITY_INDEPENDENT_VERIFY_INTRO =
  'You can also confirm this protection on the official OpenTimestamps website.'

export const INTEGRITY_INDEPENDENT_VERIFY_STEPS = [
  'Download the stamp file.',
  'Copy the protection code.',
  'Open OpenTimestamps and use Verify with the protection code + stamp file.',
] as const

export const INTEGRITY_INDEPENDENT_VERIFY_LINK_LABEL = 'Open OpenTimestamps'

export const INTEGRITY_INDEPENDENT_VERIFY_DOWNLOAD_LABEL = 'Download stamp file'

export const INTEGRITY_INDEPENDENT_VERIFY_MISSING_PROOF =
  'Stamp file is not ready yet.'

export const INTEGRITY_INDEPENDENT_VERIFY_MISSING_PROOF_HOW = [
  'Wait a few seconds, then click Check again or Load stamp file.',
  'If it still says saving, wait a bit more after a project update.',
] as const

export const INTEGRITY_INDEPENDENT_VERIFY_RELOAD_LABEL = 'Load stamp file'
