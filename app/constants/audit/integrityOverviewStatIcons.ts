import { INTEGRITY_OVERVIEW_STAT_KEY } from './integrityPanelCopy'
import { INTEGRITY_TIMELINE_ICON_PATH } from './integrityTimelineIcons'
import { INTEGRITY_TIMELINE_STEP } from './integrityTimeline'

export type IntegrityOverviewStatKey =
  (typeof INTEGRITY_OVERVIEW_STAT_KEY)[keyof typeof INTEGRITY_OVERVIEW_STAT_KEY]

const CLOCK_PATH = 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z'

/** Heroicons-outline path data, one icon per Overview KPI tile. */
export const INTEGRITY_OVERVIEW_STAT_ICON_PATH: Record<IntegrityOverviewStatKey, string> = {
  [INTEGRITY_OVERVIEW_STAT_KEY.PROTECTED_ON]:
    INTEGRITY_TIMELINE_ICON_PATH[INTEGRITY_TIMELINE_STEP.SEALED],
  [INTEGRITY_OVERVIEW_STAT_KEY.UPDATES]:
    INTEGRITY_TIMELINE_ICON_PATH[INTEGRITY_TIMELINE_STEP.INTACT],
  [INTEGRITY_OVERVIEW_STAT_KEY.VERSIONS]: CLOCK_PATH,
}
