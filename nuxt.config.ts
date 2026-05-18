// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  vue: {
    runtimeCompiler: true
  },
  compatibilityDate: '2025-07-15',
  future: {
    compatibilityVersion: 4,
  },
  devtools: { enabled: false },

  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n', '@pinia/nuxt', '@nuxtjs/sitemap'], // '@vite-pwa/nuxt'],
  
  css: ['~/assets/css/reveal.css'],

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://c.menuo.net', // استبدل النطاق بنطاقك الفعلي
  },

  imports: {
    dirs: ['composables']
  },

  // pwa: {
  //   registerType: 'autoUpdate',
  //   manifest: {
  //     name: 'DZQR - Digital Menus',
  //     short_name: 'DZQR',
  //     theme_color: '#ea580c',
  //     icons: [
  //       {
  //         src: 'pwa-192x192.png',
  //         sizes: '192x192',
  //         type: 'image/png'
  //       },
  //       {
  //         src: 'pwa-512x512.png',
  //         sizes: '512x512',
  //         type: 'image/png'
  //       }
  //     ]
  //   },
  //   workbox: {
  //     navigateFallback: '/',
  //     globPatterns: ['**/*.{js,css,html,png,svg,ico}'],
  //   },
  //   client: {
  //     installPrompt: true,
  //   },
  //   devOptions: {
  //     enabled: false,
  //     suppressWarnings: true,
  //     navigateFallbackAllowlist: [/^\/$/],
  //     type: 'module'
  //   }
  // },

  i18n: {
    locales: [
      { code: 'en', iso: 'en-US', file: 'en.json', dir: 'ltr' },
      { code: 'ar', iso: 'ar-SA', file: 'ar.json', dir: 'rtl' },
      { code: 'fr', iso: 'fr-FR', file: 'fr.json', dir: 'ltr' }
    ],
    defaultLocale: 'ar',
    langDir: 'lang',
    strategy: 'no_prefix',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    }
  },

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.ts',
  },

  app: {
    head: {
      title: 'DZQR - منصة المطاعم الرقمية',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'منصة رقمية متكاملة للمطاعم — قوائم طعام رقمية، بطاقات QR، وإدارة ذكية للمطاعم.' },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'DZQR - منصة المطاعم الرقمية' },
        { property: 'og:description', content: 'قوائم طعام رقمية وبطاقات QR للمطاعم.' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lora:wght@400;500;600&family=Montserrat:wght@300;400;500;600;700&family=Raleway:wght@300;400;500;600&family=Bebas+Neue&family=Barlow:wght@400;500;600;700&family=Merriweather:wght@300;400;700&family=Open+Sans:wght@300;400;500;600&family=Poppins:wght@300;400;500;600;700&family=DM+Sans:wght@400;500;600&family=Courier+Prime:wght@400;700&family=IBM+Plex+Mono:wght@300;400;500&family=Inter:wght@300;400;500;600;700&display=swap',
        },
      ],
    },
  },

  routeRules: {
    '/api/**': { cors: true },
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'https://be.menuo.net/api',
    },
  },
})
