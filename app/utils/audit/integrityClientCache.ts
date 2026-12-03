import {
  INTEGRITY_CLIENT_CACHE_MAX_ENTRIES,
  INTEGRITY_CLIENT_CACHE_TTL_MS,
} from '../../constants/audit/integrityVerifySpeed'
import type { PublicProjectIntegrity } from '../../types/audit/publicIntegrity'
import { createTtlCache } from './createTtlCache'

/** Last Record check per project, so revisiting a project shows instantly while it refreshes. */
export const integrityClientCache = createTtlCache<PublicProjectIntegrity>({
  ttlMs: INTEGRITY_CLIENT_CACHE_TTL_MS,
  maxEntries: INTEGRITY_CLIENT_CACHE_MAX_ENTRIES,
})
