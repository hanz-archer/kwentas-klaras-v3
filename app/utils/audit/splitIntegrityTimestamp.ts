/** Split a timestamp into its date (for the big KPI number) and time (for the small line). */
export const splitIntegrityTimestamp = (
  value: string | Date | null | undefined
): { date: string; time: string } | null => {
  if (!value) {
    return null
  }

  const date = typeof value === 'string' ? new Date(value) : value
  if (Number.isNaN(date.getTime())) {
    return null
  }

  return {
    date: new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium' }).format(date),
    time: new Intl.DateTimeFormat('en-PH', { timeStyle: 'short' }).format(date),
  }
}
