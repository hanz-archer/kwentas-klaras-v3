import { TURNSTILE_SCRIPT_SRC } from '~/constants/auth/turnstile'

type TurnstileRenderOptions = {
  sitekey: string
  action?: string
  callback?: (token: string) => void
  'expired-callback'?: () => void
  'error-callback'?: () => void
  theme?: 'light' | 'dark' | 'auto'
  size?: 'normal' | 'compact' | 'flexible'
}

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string
  reset: (widgetId?: string) => void
  remove: (widgetId?: string) => void
  getResponse: (widgetId?: string) => string
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

let scriptLoadPromise: Promise<void> | null = null

const loadTurnstileScript = (): Promise<void> => {
  if (!process.client) {
    return Promise.resolve()
  }
  if (window.turnstile) {
    return Promise.resolve()
  }
  if (scriptLoadPromise) {
    return scriptLoadPromise
  }

  scriptLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-turnstile-script="true"]'
    )
    if (existing) {
      if (window.turnstile) {
        resolve()
        return
      }
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener(
        'error',
        () => reject(new Error('Turnstile script failed')),
        { once: true }
      )
      return
    }

    const script = document.createElement('script')
    script.src = TURNSTILE_SCRIPT_SRC
    script.async = true
    script.defer = true
    script.dataset.turnstileScript = 'true'
    script.onload = () => resolve()
    script.onerror = () => {
      scriptLoadPromise = null
      reject(new Error('Turnstile script failed to load'))
    }
    document.head.appendChild(script)
  })

  return scriptLoadPromise
}

export const useTurnstile = (action: string) => {
  const config = useRuntimeConfig()
  const siteKey =
    typeof config.public.turnstileSiteKey === 'string'
      ? config.public.turnstileSiteKey
      : ''

  const containerRef = ref<HTMLElement | null>(null)
  const token = ref('')
  const ready = ref(false)
  const widgetId = ref<string | null>(null)
  const error = ref('')

  const clearToken = () => {
    token.value = ''
  }

  const getToken = (): string => {
    if (process.client && widgetId.value && window.turnstile?.getResponse) {
      const live = window.turnstile.getResponse(widgetId.value)
      if (live) {
        token.value = live
        return live
      }
    }
    return token.value
  }

  const reset = () => {
    clearToken()
    if (process.client && widgetId.value && window.turnstile) {
      window.turnstile.reset(widgetId.value)
    }
  }

  const renderWidget = async () => {
    if (!process.client || !containerRef.value || !siteKey) {
      error.value = siteKey ? '' : 'Turnstile site key is not configured'
      return
    }

    await loadTurnstileScript()
    if (!window.turnstile || !containerRef.value) {
      error.value = 'Turnstile failed to initialize'
      return
    }

    if (widgetId.value) {
      window.turnstile.remove(widgetId.value)
      widgetId.value = null
    }

    containerRef.value.innerHTML = ''
    widgetId.value = window.turnstile.render(containerRef.value, {
      sitekey: siteKey,
      action,
      theme: 'light',
      size: 'flexible',
      callback: (value: string) => {
        token.value = value
        error.value = ''
      },
      'expired-callback': () => {
        clearToken()
      },
      'error-callback': () => {
        clearToken()
        error.value = 'Security check failed to load'
      },
    })
    ready.value = true
  }

  onMounted(() => {
    nextTick(() => {
      renderWidget().catch((err) => {
        console.error('[useTurnstile] render failed', {
          error: err instanceof Error ? err.message : 'unknown',
        })
        error.value = 'Security check failed to load'
      })
    })
  })

  onBeforeUnmount(() => {
    if (process.client && widgetId.value && window.turnstile) {
      window.turnstile.remove(widgetId.value)
      widgetId.value = null
    }
  })

  return {
    siteKey,
    containerRef,
    token,
    ready,
    error,
    reset,
    clearToken,
    getToken,
  }
}
