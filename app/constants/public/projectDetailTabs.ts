export const PUBLIC_PROJECT_DETAIL_TAB = {
  OVERVIEW: 'overview',
  TIMELINE: 'timeline',
  ACTIVITY: 'activity',
  MAP: 'map',
  INTEGRITY: 'integrity',
} as const

export type PublicProjectDetailTabId =
  (typeof PUBLIC_PROJECT_DETAIL_TAB)[keyof typeof PUBLIC_PROJECT_DETAIL_TAB]

export const PUBLIC_PROJECT_DETAIL_TABS = [
  { id: PUBLIC_PROJECT_DETAIL_TAB.OVERVIEW, label: 'Overview' },
  { id: PUBLIC_PROJECT_DETAIL_TAB.TIMELINE, label: 'Timeline' },
  { id: PUBLIC_PROJECT_DETAIL_TAB.ACTIVITY, label: 'Activity log' },
  { id: PUBLIC_PROJECT_DETAIL_TAB.MAP, label: 'Project map' },
  { id: PUBLIC_PROJECT_DETAIL_TAB.INTEGRITY, label: 'Record check' },
] as const
