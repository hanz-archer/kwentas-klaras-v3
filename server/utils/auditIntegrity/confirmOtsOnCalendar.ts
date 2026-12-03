import OpenTimestamps from 'opentimestamps'
import {
  OTS_CALENDAR_CACHE_MAX_ENTRIES,
  OTS_CALENDAR_CACHE_TTL_MS,
  OTS_CALENDAR_TIMEOUT_MS,
} from '../../../app/constants/audit/integrityVerifySpeed'
import { createTtlCache } from '../../../app/utils/audit/createTtlCache'

type VerifyArgs = Parameters<typeof OpenTimestamps.verify>

const calendarCache = createTtlCache<boolean>({
  ttlMs: OTS_CALENDAR_CACHE_TTL_MS,
  maxEntries: OTS_CALENDAR_CACHE_MAX_ENTRIES,
})

/**
 * Ask the OpenTimestamps calendar whether a stamp is confirmed.
 * Bounded by a timeout and cached per stamp so repeat page loads stay fast.
 * Any failure or timeout counts as "not confirmed yet" (never as tampering).
 */
export const confirmOtsOnCalendar = async (input: {
  cacheKey: string
  stamped: VerifyArgs[0]
  original: VerifyArgs[1]
}): Promise<boolean> => {
  const cached = calendarCache.get(input.cacheKey)
  if (cached !== undefined) {
    return cached
  }

  let timer: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new Error('calendar confirmation timed out')),
      OTS_CALENDAR_TIMEOUT_MS
    )
  })

  try {
    const results = await Promise.race([
      OpenTimestamps.verify(input.stamped, input.original, { ignoreBitcoinNode: true }),
      timeout,
    ])
    const confirmed = Boolean(results && Object.keys(results).length > 0)
    calendarCache.set(input.cacheKey, confirmed)
    return confirmed
  } catch (error: unknown) {
    // Fresh stamps often lack a Bitcoin attestation yet; a digest match is still valid.
    const message = error instanceof Error ? error.message : 'unknown'
    console.warn('[confirmOtsOnCalendar] calendar confirmation pending', { error: message })
    calendarCache.set(input.cacheKey, false)
    return false
  } finally {
    if (timer) {
      clearTimeout(timer)
    }
  }
}
