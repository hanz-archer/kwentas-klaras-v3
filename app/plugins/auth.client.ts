import { useAuthStore } from '~/stores/authStore'
import { useFirebase } from '~/composables/firebase/useFirebase'
import { markAuthReady } from '~/composables/auth/useAuthReady'
import { onAuthStateChanged } from 'firebase/auth'
import type { User } from '~/types/user/user'

const isSuperadminPath = () => {
  if (!process.client) {
    return false
  }
  return window.location.pathname.startsWith('/superadmin')
}

export default defineNuxtPlugin(() => {
  const authStore = useAuthStore()

  if (process.client) {
    const { auth } = useFirebase()
    const firebaseAuth = auth.value

    onAuthStateChanged(firebaseAuth, async (firebaseUser) => {
      try {
        // Superadmin uses env-cookie auth; do not hit municipal /api/auth/me here.
        if (isSuperadminPath()) {
          return
        }

        if (firebaseUser) {
          try {
            const idToken = await firebaseUser.getIdToken()
            const response = await $fetch<{ success: boolean; user: User }>('/api/auth/me', {
              method: 'GET',
              headers: {
                Authorization: `Bearer ${idToken}`,
              },
            })

            if (response.success && response.user) {
              authStore.setUser(response.user)
              return
            }

            authStore.clearUser()
          } catch (error) {
            console.error('[auth.client] Failed to restore user session:', {
              error: error instanceof Error ? error.message : 'unknown',
            })
            authStore.clearUser()
          }
        } else {
          authStore.clearUser()
        }
      } finally {
        markAuthReady()
      }
    })
  }
})
