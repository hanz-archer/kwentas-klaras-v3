import {
  PUBLIC_INTEGRITY_HELPER_DEFAULT,
} from '../../constants/audit/integrityCopy'
import { INTEGRITY_PANEL_STATUS_PILL } from '../../constants/audit/integrityPanelCopy'
import {
  INTEGRITY_PANEL_TAB,
  INTEGRITY_PANEL_TAB_ORDER,
  type IntegrityPanelTabId,
} from '../../constants/audit/integrityPanelTabs'
import {
  PUBLIC_INTEGRITY_LABELS,
  PUBLIC_INTEGRITY_STATUS,
  type PublicIntegrityStatus,
} from '../../constants/audit/integrityStatus'
import {
  INTEGRITY_TIMELINE_STEP,
  INTEGRITY_TIMELINE_TONE,
  type IntegrityTimelineTone,
} from '../../constants/audit/integrityTimeline'
import { INTEGRITY_TIMELINE_ICON_PATH } from '../../constants/audit/integrityTimelineIcons'
import type { IntegrityPanelState } from '../../types/audit/integrityPanel'
import type { PublicProjectIntegrity } from '../../types/audit/publicIntegrity'

const STATUS_TONE: Record<PublicIntegrityStatus, IntegrityTimelineTone> = {
  [PUBLIC_INTEGRITY_STATUS.NONE]: INTEGRITY_TIMELINE_TONE.NEUTRAL,
  [PUBLIC_INTEGRITY_STATUS.PENDING]: INTEGRITY_TIMELINE_TONE.WARNING,
  [PUBLIC_INTEGRITY_STATUS.SEALED]: INTEGRITY_TIMELINE_TONE.SUCCESS,
  [PUBLIC_INTEGRITY_STATUS.VERIFIED]: INTEGRITY_TIMELINE_TONE.SUCCESS,
  [PUBLIC_INTEGRITY_STATUS.FAILED]: INTEGRITY_TIMELINE_TONE.DANGER,
}

const isTabAvailable = (
  tab: IntegrityPanelTabId,
  integrity: PublicProjectIntegrity | null
): boolean => {
  if (tab === INTEGRITY_PANEL_TAB.OVERVIEW) {
    return true
  }
  if (!integrity) {
    return false
  }
  if (tab === INTEGRITY_PANEL_TAB.TIMELINE) {
    return integrity.timeline.length > 0
  }
  if (tab === INTEGRITY_PANEL_TAB.MONEY) {
    return (integrity.moneyTrail?.steps.length ?? 0) > 0
  }
  if (tab === INTEGRITY_PANEL_TAB.HISTORY) {
    return (integrity.sealHistory?.length ?? 0) > 0
  }
  return Boolean(integrity.merkleRoot)
}

/** Decide title, tone, and which tabs to show for the public Record check card. */
export const resolveIntegrityPanelState = (
  integrity: PublicProjectIntegrity | null
): IntegrityPanelState => {
  const status = integrity?.status ?? PUBLIC_INTEGRITY_STATUS.NONE
  const isAltered = status === PUBLIC_INTEGRITY_STATUS.FAILED

  // When records changed, the specific reason is more useful than the generic label.
  const title =
    isAltered && integrity?.verifyDetail
      ? integrity.verifyDetail
      : integrity?.label || PUBLIC_INTEGRITY_LABELS[status]

  return {
    status,
    tone: STATUS_TONE[status],
    isAltered,
    title,
    pillLabel: INTEGRITY_PANEL_STATUS_PILL[status],
    iconPath:
      INTEGRITY_TIMELINE_ICON_PATH[
        isAltered ? INTEGRITY_TIMELINE_STEP.ALTERED : INTEGRITY_TIMELINE_STEP.SEALED
      ],
    helperText: integrity?.helperText || PUBLIC_INTEGRITY_HELPER_DEFAULT,
    tabs: INTEGRITY_PANEL_TAB_ORDER.filter((tab) => isTabAvailable(tab, integrity)),
  }
}
