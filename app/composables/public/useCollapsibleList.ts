import type { Ref } from 'vue'
import { INTEGRITY_LIST_VISIBLE_LIMIT } from '~/constants/audit/integrityListCopy'
import { selectVisibleItems } from '~/utils/audit/selectVisibleItems'

/** First few items with a "Show N more events" toggle (Follow the money, History). */
export const useCollapsibleList = <T>(items: Ref<T[]>) => {
  const expanded = ref(false)

  const selection = computed(() =>
    selectVisibleItems(items.value, expanded.value, INTEGRITY_LIST_VISIBLE_LIMIT)
  )
  const visible = computed(() => selection.value.visible)
  const hiddenCount = computed(() => selection.value.hiddenCount)
  // Stays true after expanding so the list can be collapsed again.
  const canToggle = computed(() => items.value.length > INTEGRITY_LIST_VISIBLE_LIMIT)

  const toggle = () => {
    expanded.value = !expanded.value
  }

  return { expanded, visible, hiddenCount, canToggle, toggle }
}
