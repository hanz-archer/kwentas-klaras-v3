import {
  INTEGRITY_OVERVIEW_STAT_KEY,
  INTEGRITY_PANEL_STAT_DETAIL,
  formatStatUnmatchedVersions,
  formatStatWaitingUpdates,
} from '../../constants/audit/integrityPanelCopy'
import { INTEGRITY_OVERVIEW_STAT_ICON_PATH } from '../../constants/audit/integrityOverviewStatIcons'
import { INTEGRITY_TIMELINE_TONE } from '../../constants/audit/integrityTimeline'
import {
  INTEGRITY_TECHNICAL_FIELD,
  INTEGRITY_TECHNICAL_NOT_PROTECTED,
  formatTechnicalCoverage,
  formatTechnicalHistory,
} from '../../constants/audit/integrityTechnicalDetailsCopy'
import type { IntegrityOverviewStat } from '../../types/audit/integrityPanel'
import { splitIntegrityTimestamp } from './splitIntegrityTimestamp'

const percent = (done: number, total: number): number =>
  total > 0 ? Math.round((done / total) * 100) : 0

/** KPI tiles for the "How this protection works" tab (same look as Overview). */
export const buildIntegrityTechnicalStats = (input: {
  sealedAt: string | Date | null
  sealedCount: number
  activityCount: number
  historyBatchCount?: number | null
  historyVerifiedCount?: number | null
}): IntegrityOverviewStat[] => {
  const protectedAt = splitIntegrityTimestamp(input.sealedAt)
  const missingUpdates = Math.max(input.activityCount - input.sealedCount, 0)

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
      label: INTEGRITY_TECHNICAL_FIELD.COVERAGE.label,
      value: formatTechnicalCoverage({
        sealedCount: input.sealedCount,
        activityCount: input.activityCount,
      }),
      detail:
        input.activityCount === 0
          ? INTEGRITY_PANEL_STAT_DETAIL.NO_UPDATES
          : missingUpdates === 0
            ? INTEGRITY_PANEL_STAT_DETAIL.ALL_UPDATES
            : formatStatWaitingUpdates(missingUpdates),
      tone:
        input.activityCount === 0
          ? INTEGRITY_TIMELINE_TONE.NEUTRAL
          : missingUpdates === 0
            ? INTEGRITY_TIMELINE_TONE.SUCCESS
            : INTEGRITY_TIMELINE_TONE.WARNING,
      ratio: percent(input.sealedCount, input.activityCount),
      iconPath: INTEGRITY_OVERVIEW_STAT_ICON_PATH[INTEGRITY_OVERVIEW_STAT_KEY.UPDATES],
    },
  ]

  const batchCount = input.historyBatchCount ?? 0
  if (batchCount > 0) {
    const verifiedCount = input.historyVerifiedCount ?? 0
    const failedCount = Math.max(batchCount - verifiedCount, 0)
    stats.push({
      key: INTEGRITY_OVERVIEW_STAT_KEY.VERSIONS,
      label: INTEGRITY_TECHNICAL_FIELD.HISTORY.label,
      value: formatTechnicalHistory({ verifiedCount, batchCount }),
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
