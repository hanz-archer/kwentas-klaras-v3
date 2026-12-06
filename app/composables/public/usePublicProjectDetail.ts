import {
  PUBLIC_PROJECT_DETAIL_LOAD_FAILED,
  PUBLIC_PROJECT_DETAIL_NOT_FOUND,
} from '~/constants/public/projectDetailCopy'
import type { PublicProjectSummary } from '~/types/public/projectSummary'

type SummaryResponse = {
  success: boolean
  project: PublicProjectSummary
}

export const usePublicProjectDetail = (projectId: string) => {
  const project = ref<PublicProjectSummary | null>(null)
  const loading = ref(true)
  const errorMessage = ref('')

  const fetchSummary = async () => {
    loading.value = true
    errorMessage.value = ''
    project.value = null

    try {
      const response = await $fetch<SummaryResponse>(
        `/api/public/projects/${projectId}/summary`
      )
      if (!response?.success || !response.project) {
        errorMessage.value = PUBLIC_PROJECT_DETAIL_NOT_FOUND
        return
      }
      project.value = response.project
    } catch (error: unknown) {
      const err = error as { statusCode?: number; data?: { message?: string }; message?: string }
      if (err.statusCode === 404) {
        errorMessage.value = PUBLIC_PROJECT_DETAIL_NOT_FOUND
      } else {
        errorMessage.value =
          err.data?.message || err.message || PUBLIC_PROJECT_DETAIL_LOAD_FAILED
      }
      console.error('[usePublicProjectDetail] fetch failed', {
        projectId,
        error: errorMessage.value,
      })
    } finally {
      loading.value = false
    }
  }

  return {
    project,
    loading,
    errorMessage,
    fetchSummary,
  }
}
