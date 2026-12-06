/**
 * Client auth bootstrap gate.
 * Firebase `onAuthStateChanged` is async; route middleware must wait so a Vite
 * full reload (e.g. first visit to Add Project / datepicker) does not race and
 * redirect to login before the session is restored.
 */

let authReady = false
let resolveAuthReady: (() => void) | null = null
let authReadyPromise = createAuthReadyPromise()

function createAuthReadyPromise() {
  return new Promise<void>((resolve) => {
    resolveAuthReady = resolve
  })
}

export const markAuthReady = () => {
  if (authReady) {
    return
  }
  authReady = true
  resolveAuthReady?.()
}

export const waitForAuthReady = async (): Promise<void> => {
  if (authReady) {
    return
  }
  await authReadyPromise
}

/** Test helper — resets the in-process ready gate. */
export const resetAuthReadyForTests = () => {
  authReady = false
  authReadyPromise = createAuthReadyPromise()
}
