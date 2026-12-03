import type { IntegrityPanelTabId } from '~/constants/audit/integrityPanelTabs'
import type { PublicIntegrityStatus } from '~/constants/audit/integrityStatus'
import type { IntegrityTimelineTone } from '~/constants/audit/integrityTimeline'

export interface IntegrityPanelState {
  status: PublicIntegrityStatus
  tone: IntegrityTimelineTone
  isAltered: boolean
  /** Long, plain-language title (or the specific reason when records changed). */
  title: string
  /** Short pill text shown beside the title. */
  pillLabel: string
  /** Heroicons path for the status chip (shield, or warning when records changed). */
  iconPath: string
  helperText: string
  tabs: IntegrityPanelTabId[]
}

export interface IntegrityOverviewStat {
  key: string
  label: string
  value: string
  /** Short plain-language line under the value (Overview KPI tiles). */
  detail?: string
  /** Icon / progress tone for the KPI tile. */
  tone?: IntegrityTimelineTone
  /** 0–100 completion for the KPI progress bar, when the stat is a ratio. */
  ratio?: number
  iconPath?: string
}

export interface IntegrityTabItem {
  id: IntegrityPanelTabId
  label: string
  index: number
}

export interface SealVerifyBadge {
  label: string
  tone: IntegrityTimelineTone
  iconPath: string
}
