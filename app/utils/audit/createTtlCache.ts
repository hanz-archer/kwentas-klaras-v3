export interface TtlCache<T> {
  get: (key: string) => T | undefined
  set: (key: string, value: T) => void
  clear: () => void
  size: () => number
}

interface TtlCacheEntry<T> {
  value: T
  expiresAt: number
}

/** Small in-memory cache: entries expire after `ttlMs`; oldest entries drop past `maxEntries`. */
export const createTtlCache = <T>(input: {
  ttlMs: number
  maxEntries: number
  now?: () => number
}): TtlCache<T> => {
  const store = new Map<string, TtlCacheEntry<T>>()
  const now = input.now ?? Date.now

  return {
    get: (key) => {
      const entry = store.get(key)
      if (!entry) {
        return undefined
      }
      if (entry.expiresAt <= now()) {
        store.delete(key)
        return undefined
      }
      return entry.value
    },
    set: (key, value) => {
      // Re-insert so the key becomes the newest entry.
      store.delete(key)
      store.set(key, { value, expiresAt: now() + input.ttlMs })
      while (store.size > input.maxEntries) {
        const oldest = store.keys().next().value
        if (oldest === undefined) {
          break
        }
        store.delete(oldest)
      }
    },
    clear: () => store.clear(),
    size: () => store.size,
  }
}
