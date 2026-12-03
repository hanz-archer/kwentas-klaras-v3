import { SEAL_HISTORY_VERIFY_LABEL } from '../../constants/audit/sealHistoryCopy'
import { INTEGRITY_TIMELINE_STEP, INTEGRITY_TIMELINE_TONE } from '../../constants/audit/integrityTimeline'
import { INTEGRITY_TIMELINE_ICON_PATH } from '../../constants/audit/integrityTimelineIcons'
import type { SealVerifyBadge } from '../../types/audit/integrityPanel'

/** Plain-language badge (label, tone, icon) for one saved version: matches / changed / not checked. */
export const resolveSealVerifyBadge = (verified: boolean | null): SealVerifyBadge => {
  if (verified === true) {
    return {
      label: SEAL_HISTORY_VERIFY_LABEL.MATCHES,
      tone: INTEGRITY_TIMELINE_TONE.SUCCESS,
      iconPath: INTEGRITY_TIMELINE_ICON_PATH[INTEGRITY_TIMELINE_STEP.SEALED],
    }
  }
  if (verified === false) {
    return {
      label: SEAL_HISTORY_VERIFY_LABEL.CHANGED,
      tone: INTEGRITY_TIMELINE_TONE.DANGER,
      iconPath: INTEGRITY_TIMELINE_ICON_PATH[INTEGRITY_TIMELINE_STEP.ALTERED],
    }
  }
  return {
    label: SEAL_HISTORY_VERIFY_LABEL.NOT_CHECKED,
    tone: INTEGRITY_TIMELINE_TONE.NEUTRAL,
    iconPath: INTEGRITY_TIMELINE_ICON_PATH[INTEGRITY_TIMELINE_STEP.CHECKED],
  }
}
