const pluralizeUpdates = (count: number): string => (count === 1 ? 'update' : 'updates')

/** "3 updates on file" with an optional "last updated by …" suffix. */
export const formatTimelineRecordedDetail = (input: {
  activityCount: number
  actorSummary?: string | null
}): string => {
  const base = `${input.activityCount} ${pluralizeUpdates(input.activityCount)} on file`
  return input.actorSummary ? `${base} · last updated by ${input.actorSummary}` : base
}

/** "2 of 3 updates protected". */
export const formatTimelineProtectedDetail = (input: {
  sealedCount: number
  activityCount: number
}): string =>
  `${input.sealedCount} of ${input.activityCount} ${pluralizeUpdates(input.activityCount)} protected`
