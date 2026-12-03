/** Short badge / timeline copy returned from integrity verify (plain language). */
export const INTEGRITY_VERIFY_DETAIL = {
  PROJECT_DATA_MISMATCH: 'Project details were changed',
  FINANCIAL_DATA_MISMATCH: 'Budget or payment records were changed',
  ACTIVITY_HASH_MISMATCH: 'Update history was changed',
  MERKLE_MISMATCH: 'Protection code does not match',
  NO_OTS_PROOF: 'Timestamp proof is not ready yet',
  DIGEST_FALLBACK: 'Protected records no longer match current records',
  HISTORY_INCOMPLETE: 'Some protected history is missing',
  HISTORY_UNAVAILABLE: 'Could not finish checking earlier records',
} as const

export type IntegrityVerifyDetail =
  (typeof INTEGRITY_VERIFY_DETAIL)[keyof typeof INTEGRITY_VERIFY_DETAIL]

const VERSION_NOUN_SINGULAR = 'version'
const VERSION_NOUN_PLURAL = 'versions'

const versionNoun = (count: number): string =>
  count === 1 ? VERSION_NOUN_SINGULAR : VERSION_NOUN_PLURAL

/** Build a short verify line that includes how many saved versions were checked. */
export const formatHistoricalVerifyDetail = (input: {
  checkedCount: number
  failedCount: number
  primaryDetail: string | null
}): string => {
  const scope =
    input.checkedCount <= 0
      ? 'No saved versions'
      : `${input.checkedCount} saved ${versionNoun(input.checkedCount)} checked`

  if (input.failedCount > 0) {
    const failBit = `${input.failedCount} ${versionNoun(input.failedCount)} did not match`
    return input.primaryDetail
      ? `${scope} · ${failBit} · ${input.primaryDetail}`
      : `${scope} · ${failBit}`
  }

  return input.primaryDetail ? `${scope} · ${input.primaryDetail}` : scope
}
