export const INTEGRITY_PANEL_TAB = {
  OVERVIEW: 'overview',
  TIMELINE: 'timeline',
  MONEY: 'money',
  HISTORY: 'history',
  DETAILS: 'details',
} as const

export type IntegrityPanelTabId =
  (typeof INTEGRITY_PANEL_TAB)[keyof typeof INTEGRITY_PANEL_TAB]

export const INTEGRITY_PANEL_TAB_LABEL: Record<IntegrityPanelTabId, string> = {
  [INTEGRITY_PANEL_TAB.OVERVIEW]: 'Overview',
  [INTEGRITY_PANEL_TAB.TIMELINE]: 'Timeline',
  [INTEGRITY_PANEL_TAB.MONEY]: 'Follow the money',
  [INTEGRITY_PANEL_TAB.HISTORY]: 'History',
  [INTEGRITY_PANEL_TAB.DETAILS]: 'How it works',
}

/** Display order of the numbered pills. */
export const INTEGRITY_PANEL_TAB_ORDER: IntegrityPanelTabId[] = [
  INTEGRITY_PANEL_TAB.OVERVIEW,
  INTEGRITY_PANEL_TAB.TIMELINE,
  INTEGRITY_PANEL_TAB.MONEY,
  INTEGRITY_PANEL_TAB.HISTORY,
  INTEGRITY_PANEL_TAB.DETAILS,
]
