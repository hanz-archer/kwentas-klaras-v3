import { useAuthStore } from '~/stores/authStore'
import { waitForAuthReady } from '~/composables/auth/useAuthReady'
import { canAbilityAccessPath, findFirstAllowedAdminPath } from '~/utils/adminNavAccess'

export default defineNuxtRouteMiddleware(async (to) => {
  if (to.path === '/auth/login') {
    return
  }

  if (!to.path.startsWith('/admin')) {
    return
  }

  if (process.server) {
    const sessionToken = useCookie('session_token')
    if (!sessionToken.value) {
      return navigateTo('/auth/login', { replace: true })
    }
    return
  }

  await waitForAuthReady()

  const authStore = useAuthStore()

  if (!authStore.isAuthenticated.value) {
    return navigateTo('/auth/login', { replace: true })
  }

  if (!canAbilityAccessPath(authStore.ability.value, to.path)) {
    const fallback = findFirstAllowedAdminPath(authStore.ability.value)
    if (!fallback || fallback === to.path) {
      return navigateTo('/auth/login', { replace: true })
    }
    return navigateTo(fallback, { replace: true })
  }
})
