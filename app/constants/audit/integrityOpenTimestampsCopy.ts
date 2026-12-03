/** Verify-result text for the timestamp proof (plain language; shown to the public). */
export const INTEGRITY_OTS_DETAIL = {
  DIGEST_MISMATCH: 'Timestamp proof does not match the protection code',
  CONFIRMED: 'Timestamp independently confirmed',
  DIGEST_MATCHES: 'Stamp file matches the protection code',
  CONFIRMATION_PENDING: 'Timestamp saved. Final confirmation may still be pending',
  VERIFY_FAILED: 'Could not read the timestamp proof',
} as const
