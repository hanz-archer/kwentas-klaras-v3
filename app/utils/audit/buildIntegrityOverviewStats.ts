import {
  INTEGRITY_OVERVIEW_STAT_KEY,
  INTEGRITY_PANEL_STAT_DETAIL,
  INTEGRITY_PANEL_STAT_LABEL,
  formatStatUnmatchedVersions,
  formatStatWaitingUpdates,
} from '../../constants/audit/integrityPanelCopy'
import { INTEGRITY_OVERVIEW_STAT_ICON_PATH } from '../../constants/audit/integrityOverviewStatIcons'
import { INTEGRITY_TIMELINE_TONE } from '../../constants/audit/integrityTimeline'
import {
  INTEGRITY_TECHNICAL_FIELD,
  INTEGRITY_TECHNICAL_NOT_PROTECTED,
} from '../../constants/audit/integrityTechnicalDetailsCopy'
import type { IntegrityOverviewStat } from '../../types/audit/integrityPanel'
import type { PublicProjectIntegrity } from '../../types/audit/publicIntegrity'
import { splitIntegrityTimestamp } from './splitIntegrityTimestamp'

const percent = (done: number, total: number): number =>
  total > 0 ? Math.round((done / total) * 100) : 0

/** Three at-a-glance KPI tiles for the Overview tab. */
export const buildIntegrityOverviewStats = (
  integrity: PublicProjectIntegrity | null
): IntegrityOverviewStat[] => {
  if (!integrity) {
    return []
  }

  const protectedAt = splitIntegrityTimestamp(integrity.sealedAt)

  const missingUpdates = Math.max(integrity.activityCount - integrity.sealedCount, 0)
  const updatesTone =
    integrity.activityCount === 0
      ? INTEGRITY_TIMELINE_TONE.NEUTRAL
      : missingUpdates === 0
        ? INTEGRITY_TIMELINE_TONE.SUCCESS
        : INTEGRITY_TIMELINE_TONE.WARNING
  const updatesDetail =
    integrity.activityCount === 0
      ? INTEGRITY_PANEL_STAT_DETAIL.NO_UPDATES
      : missingUpdates === 0
        ? INTEGRITY_PANEL_STAT_DETAIL.ALL_UPDATES
        : formatStatWaitingUpdates(missingUpdates)

  const stats: IntegrityOverviewStat[] = [
    {
      key: INTEGRITY_OVERVIEW_STAT_KEY.PROTECTED_ON,
      label: INTEGRITY_TECHNICAL_FIELD.SEALED_AT.label,
      value: protectedAt ? protectedAt.date : INTEGRITY_TECHNICAL_NOT_PROTECTED,
      detail: protectedAt
        ? `${protectedAt.time} · ${INTEGRITY_PANEL_STAT_DETAIL.LATEST_VERSION}`
        : INTEGRITY_PANEL_STAT_DETAIL.NO_VERSION,
      tone: protectedAt ? INTEGRITY_TIMELINE_TONE.SUCCESS : INTEGRITY_TIMELINE_TONE.NEUTRAL,
      iconPath: INTEGRITY_OVERVIEW_STAT_ICON_PATH[INTEGRITY_OVERVIEW_STAT_KEY.PROTECTED_ON],
    },
    {
      key: INTEGRITY_OVERVIEW_STAT_KEY.UPDATES,
      label: INTEGRITY_PANEL_STAT_LABEL.UPDATES,
      value: `${integrity.sealedCount} of ${integrity.activityCount}`,
      detail: updatesDetail,
      tone: updatesTone,
      ratio: percent(integrity.sealedCount, integrity.activityCount),
      iconPath: INTEGRITY_OVERVIEW_STAT_ICON_PATH[INTEGRITY_OVERVIEW_STAT_KEY.UPDATES],
    },
  ]

  const batchCount = integrity.historyBatchCount ?? 0
  if (batchCount > 0) {
    const verifiedCount = integrity.historyVerifiedCount ?? 0
    const failedCount = Math.max(batchCount - verifiedCount, 0)
    stats.push({
      key: INTEGRITY_OVERVIEW_STAT_KEY.VERSIONS,
      label: INTEGRITY_PANEL_STAT_LABEL.VERSIONS,
      value: `${verifiedCount} of ${batchCount}`,
      detail:
        failedCount === 0
          ? INTEGRITY_PANEL_STAT_DETAIL.ALL_VERSIONS_MATCH
          : formatStatUnmatchedVersions(failedCount),
      tone:
        failedCount === 0
          ? INTEGRITY_TIMELINE_TONE.SUCCESS
          : verifiedCount === 0
            ? INTEGRITY_TIMELINE_TONE.DANGER
            : INTEGRITY_TIMELINE_TONE.WARNING,
      ratio: percent(verifiedCount, batchCount),
      iconPath: INTEGRITY_OVERVIEW_STAT_ICON_PATH[INTEGRITY_OVERVIEW_STAT_KEY.VERSIONS],
    })
  }

  return stats
}
