import { PUBLIC_INTEGRITY_STATUS, type PublicIntegrityStatus } from './integrityStatus'

export const PUBLIC_INTEGRITY_HELPER_DEFAULT =
  'These records are protected, so any later change to them would be detected.'

export const PUBLIC_INTEGRITY_HELPER: Record<PublicIntegrityStatus, string> = {
  [PUBLIC_INTEGRITY_STATUS.NONE]: 'No updates have been recorded for this project yet.',
  [PUBLIC_INTEGRITY_STATUS.PENDING]:
    'A new update was just saved and is being protected. This takes a few seconds and refreshes by itself. It is normal after an edit and is not a sign of tampering.',
  [PUBLIC_INTEGRITY_STATUS.SEALED]: PUBLIC_INTEGRITY_HELPER_DEFAULT,
  [PUBLIC_INTEGRITY_STATUS.VERIFIED]:
    'We re-checked every saved version of this project’s records and none of them have been changed.',
  [PUBLIC_INTEGRITY_STATUS.FAILED]:
    'Something no longer matches what was saved: project details, budget or payment records, or the update history.',
}
