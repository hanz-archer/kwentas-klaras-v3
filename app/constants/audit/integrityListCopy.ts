/** Shared by every Record check event list (Follow the money, History). */
export const INTEGRITY_LIST_VISIBLE_LIMIT = 4

export const INTEGRITY_LIST_SHOW_FEWER = 'Show fewer events'

export const formatIntegrityListShowMore = (count: number): string =>
  `Show ${count} more ${count === 1 ? 'event' : 'events'}`

/** Heroicons arrow-right path (Before → Now). */
export const INTEGRITY_ARROW_RIGHT_PATH = 'M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3'

/** Heroicons chevron-down path for the show more / fewer toggle. */
export const INTEGRITY_LIST_CHEVRON_PATH = 'M19.5 8.25l-7.5 7.5-7.5-7.5'
