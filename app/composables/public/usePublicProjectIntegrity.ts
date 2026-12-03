import type { PublicProjectIntegrity } from '~/types/audit/publicIntegrity'
import { integrityClientCache } from '~/utils/audit/integrityClientCache'

export const usePublicProjectIntegrity = () => {
  const integrity = ref<PublicProjectIntegrity | null>(null)
  const checking = ref(false)
  const errorMessage = ref('')

  const fetchIntegrity = async (projectId: string, verify = false) => {
    if (!projectId) {
      integrity.value = null
      return null
    }

    // Never show another project's result; show this project's last result right away
    // (when we have one) and refresh it in the background.
    if (integrity.value?.projectId !== projectId) {
      integrity.value = import.meta.client ? (integrityClientCache.get(projectId) ?? null) : null
    }

    checking.value = true
    errorMessage.value = ''
    try {
      const query = verify ? '?verify=1' : ''
      const response = await $fetch<{ success: boolean; integrity: PublicProjectIntegrity }>(
        `/api/public/projects/${projectId}/integrity${query}`
      )
      integrity.value = response.integrity
      if (import.meta.client) {
        integrityClientCache.set(projectId, response.integrity)
      }
      return response.integrity
    } catch (error: unknown) {
      const err = error as { data?: { message?: string }; message?: string }
      errorMessage.value = err.data?.message || err.message || 'Could not check records'
      console.error('[usePublicProjectIntegrity] fetch failed', { error: errorMessage.value })
      return null
    } finally {
      checking.value = false
    }
  }

  const verifyProject = async (projectId: string) => {
    return fetchIntegrity(projectId, true)
  }

  return {
    integrity,
    checking,
    errorMessage,
    fetchIntegrity,
    verifyProject,
  }
}
