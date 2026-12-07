// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: process.env.NODE_ENV !== 'production' },
  // Note: @nuxt/content / @nuxt/hints / @nuxt/test-utils are intentionally
  // NOT loaded here. They are dev/test-only modules and @nuxt/content pulls
  // in better-sqlite3, whose open handle prevents `nuxt build` from exiting
  // on Vercel (build hangs after [success] [nitro]). See docs/VERCEL_DEPLOYMENT.md.
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/ui',
  ],

  runtimeConfig: {
    databaseUrl: process.env.MONGODB_URI,
    appUrl: process.env.APP_URL,
    brevoApiKey: process.env.BREVO_API_KEY,
    brevoSenderEmail: process.env.BREVO_SENDER_EMAIL,
    brevoSenderName: process.env.BREVO_SENDER_NAME,
    firebasePrivateKeyId: process.env.FIREBASE_PRIVATE_KEY_ID,
    firebasePrivateKey: process.env.FIREBASE_PRIVATE_KEY,
    firebaseClientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    firebaseClientId: process.env.FIREBASE_CLIENT_ID,
    firebaseAuthUri: process.env.FIREBASE_AUTH_URI,
    firebaseTokenUri: process.env.FIREBASE_TOKEN_URI,
    superadminEmail: process.env.SUPERADMIN_EMAIL,
    superadminPassword: process.env.SUPERADMIN_PASSWORD,
    superadminSessionSecret: process.env.SUPERADMIN_SESSION_SECRET,
    turnstileSecret: process.env.TURNSTILE_SECRET,
    turnstileHostnames: process.env.TURNSTILE_HOSTNAMES,
    public: {
      appUrl: process.env.APP_URL,
      firebaseApiKey: process.env.FIREBASE_API_KEY,
      firebaseAuthDomain: process.env.FIREBASE_AUTH_DOMAIN,
      firebaseProjectId: process.env.FIREBASE_PROJECT_ID,
      firebaseStorageBucket: process.env.FIREBASE_STORAGE_BUCKET,
      firebaseMessagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
      firebaseAppId: process.env.FIREBASE_APP_ID,
      firebaseMeasurementId: process.env.FIREBASE_MEASUREMENT_ID,
      turnstileSiteKey: process.env.NUXT_PUBLIC_TURNSTILE_SITE_KEY,
    }
  },

  vite: {
    build: {
      chunkSizeWarningLimit: 600,
    },
    // Pre-bundle at startup so first page hits do not trigger
    // "optimized dependencies changed. reloading" mid-session.
    optimizeDeps: {
      include: [
        'xlsx',
        'leaflet',
        'jspdf',
        'apexcharts',
        'vue3-apexcharts',
        '@casl/ability',
        '@casl/vue',
        'firebase/app',
        'firebase/auth',
        // Used on Add/Edit Project (YearPicker). Missing here causes Vite to
        // optimize mid-session and full-reload, racing auth restore → login.
        '@vuepic/vue-datepicker',
      ],
    },
  },

  nitro: {
    preset: 'vercel',
    // Bundle Excel templates into the serverless function (Vercel has no raw server/templates on disk).
    serverAssets: [
      {
        baseName: 'templates',
        dir: './server/templates',
      },
    ],
    routeRules: {
      '/api/**': {
        headers: {
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'DENY',
          'X-XSS-Protection': '1; mode=block',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
          'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
        },
        cors: false,
      },
      '/**': {
        headers: process.env.NODE_ENV === 'production' ? {
          'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
        } : {},
      },
    },
    experimental: {
      wasm: true,
    },
    compressPublicAssets: true,
    minify: true,
    sourceMap: false,
    prerender: {
      crawlLinks: false,
    },
  },

  css: ['~/assets/css/main.css', 'leaflet/dist/leaflet.css'],

  app: {
    head: {
      link: [
        {
          rel: 'icon',
          type: 'image/jpeg',
          href: '/images/boljoonlogo.jpg',
        },
      ],
    },
  },
})