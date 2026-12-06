import {
  PUBLIC_PROJECT_DETAIL_TAB,
  PUBLIC_PROJECT_DETAIL_TABS,
  type PublicProjectDetailTabId,
} from '~/constants/public/projectDetailTabs'

const isTabId = (value: string): value is PublicProjectDetailTabId =>
  PUBLIC_PROJECT_DETAIL_TABS.some((tab) => tab.id === value)

export const usePublicProjectDetailTabs = () => {
  const route = useRoute()
  const router = useRouter()

  const activeTab = ref<PublicProjectDetailTabId>(
    PUBLIC_PROJECT_DETAIL_TAB.OVERVIEW
  )

  watch(
    () => route.query.tab,
    (tab) => {
      if (typeof tab === 'string' && isTabId(tab)) {
        activeTab.value = tab
      }
    },
    { immediate: true }
  )

  const setActiveTab = async (tabId: PublicProjectDetailTabId) => {
    activeTab.value = tabId
    await router.replace({
      query: {
        ...route.query,
        tab: tabId,
      },
    })
  }

  return {
    tabs: PUBLIC_PROJECT_DETAIL_TABS,
    activeTab,
    setActiveTab,
    TAB: PUBLIC_PROJECT_DETAIL_TAB,
  }
}
