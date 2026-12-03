/** Max wait for the OpenTimestamps calendar before treating confirmation as pending. */
export const OTS_CALENDAR_TIMEOUT_MS = 3_000

/** How long a calendar answer for one stamp is reused on the server. */
export const OTS_CALENDAR_CACHE_TTL_MS = 10 * 60 * 1_000
export const OTS_CALENDAR_CACHE_MAX_ENTRIES = 200

/** How long a loaded Record check is shown instantly while it refreshes in the background. */
export const INTEGRITY_CLIENT_CACHE_TTL_MS = 5 * 60 * 1_000
export const INTEGRITY_CLIENT_CACHE_MAX_ENTRIES = 50
