export const PROJECT_LIFECYCLE_STATUS = {
  CURRENT: 'Current',
  CONTINUING: 'Continuing',
  COMPLETED: 'Completed',
  UNKNOWN: 'Unknown',
} as const

export type ProjectLifecycleStatus =
  (typeof PROJECT_LIFECYCLE_STATUS)[keyof typeof PROJECT_LIFECYCLE_STATUS]

const startOfDay = (value: Date): Date => {
  const next = new Date(value)
  next.setHours(0, 0, 0, 0)
  return next
}

/**
 * Public/admin-shared lifecycle label from project start/end dates.
 */
export const deriveProjectStatus = (
  startDate: Date | string | null | undefined,
  endDate: Date | string | null | undefined,
  now: Date = new Date()
): ProjectLifecycleStatus => {
  if (!startDate || !endDate) {
    return PROJECT_LIFECYCLE_STATUS.UNKNOWN
  }

  const today = startOfDay(now)
  const start = startOfDay(new Date(startDate))
  const end = startOfDay(new Date(endDate))

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return PROJECT_LIFECYCLE_STATUS.UNKNOWN
  }

  if (start <= today && end >= today) {
    return PROJECT_LIFECYCLE_STATUS.CURRENT
  }
  if (end > today) {
    return PROJECT_LIFECYCLE_STATUS.CONTINUING
  }
  return PROJECT_LIFECYCLE_STATUS.COMPLETED
}
