import type { Ref } from 'vue'
import { usePublicProjectIntegrity } from '~/composables/public/usePublicProjectIntegrity'
import { INTEGRITY_PANEL_TAB, type IntegrityPanelTabId } from '~/constants/audit/integrityPanelTabs'
import { buildIntegrityOverviewStats } from '~/utils/audit/buildIntegrityOverviewStats'
import { buildIntegrityTabItems } from '~/utils/audit/buildIntegrityTabItems'
import { resolveIntegrityPanelState } from '~/utils/audit/resolveIntegrityPanelState'

/**
 * State for the public "Record check" card: loads + verifies on mount,
 * tracks expanded/collapsed and the active tab.
 */
export const useProjectIntegrityPanel = (input: {
  projectId: Ref<string>
  /** Start collapsed as a summary bar (public carousel). */
  startCollapsed: boolean
}) => {
  const { integrity, checking, errorMessage, verifyProject } = usePublicProjectIntegrity()

  const expanded = ref(!input.startCollapsed)
  const activeTab = ref<IntegrityPanelTabId>(INTEGRITY_PANEL_TAB.OVERVIEW)

  const state = computed(() => resolveIntegrityPanelState(integrity.value))
  const tabItems = computed(() => buildIntegrityTabItems(state.value.tabs))
  const stats = computed(() => buildIntegrityOverviewStats(integrity.value))

  // A tab can disappear after a re-check (e.g. no history yet); fall back to Overview.
  const currentTab = computed<IntegrityPanelTabId>(() =>
    state.value.tabs.includes(activeTab.value) ? activeTab.value : INTEGRITY_PANEL_TAB.OVERVIEW
  )

  const selectTab = (tab: IntegrityPanelTabId) => {
    activeTab.value = tab
  }

  const expand = () => {
    expanded.value = true
  }

  const collapse = () => {
    expanded.value = false
  }

  const recheck = async () => {
    await verifyProject(input.projectId.value)
  }

  watch(
    input.projectId,
    async (id) => {
      if (id) {
        activeTab.value = INTEGRITY_PANEL_TAB.OVERVIEW
        await verifyProject(id)
      }
    },
    { immediate: true }
  )

  return {
    integrity,
    checking,
    errorMessage,
    state,
    tabItems,
    stats,
    expanded,
    currentTab,
    selectTab,
    expand,
    collapse,
    recheck,
  }
}
