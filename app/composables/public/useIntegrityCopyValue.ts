const COPIED_RESET_MS = 1500

/** Copy a value to the clipboard and flash a "Copied" state for that key. */
export const useIntegrityCopyValue = () => {
  const copiedKey = ref<string | null>(null)
  let resetTimer: ReturnType<typeof setTimeout> | null = null

  const clearResetTimer = () => {
    if (resetTimer) {
      clearTimeout(resetTimer)
      resetTimer = null
    }
  }

  const copyValue = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value)
      copiedKey.value = key
      clearResetTimer()
      resetTimer = setTimeout(() => {
        copiedKey.value = null
      }, COPIED_RESET_MS)
    } catch (error: unknown) {
      console.error('[useIntegrityCopyValue] copy failed', {
        error: error instanceof Error ? error.message : 'unknown',
      })
    }
  }

  onBeforeUnmount(clearResetTimer)

  return { copiedKey, copyValue }
}
