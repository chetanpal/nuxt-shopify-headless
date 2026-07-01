// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@pinia/nuxt',
    '@vueuse/nuxt',
    '@nuxt/image',
    '@nuxtjs/sitemap',
    'nuxt-schema-org',
  ],

  components: [
    { path: '~/components', pathPrefix: false },
  ],

  css: ['~/assets/scss/main.scss'],

  runtimeConfig: {
    revalidationSecret: '',
    shopifyAdminToken: '',
    public: {
      shopifyDomain: '',
      shopifyToken: '',
      shopifyApiVersion: '2025-04',
      siteUrl: '',
      siteName: 'NOCTE',
      gtmId: '',
    },
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
    },
  },

  image: {
    domains: ['cdn.shopify.com'],
  },

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://nuxt-shopify-headless.vercel.app',
    name: 'NOCTE',
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'NOCTE',
      url: process.env.NUXT_PUBLIC_SITE_URL || 'https://nuxt-shopify-headless.vercel.app',
    },
  },

  routeRules: {
    '/': { isr: 3600 },
    '/collections/**': { isr: 3600 },
    '/products/**': { isr: 3600 },
    '/journal/**': { isr: 3600 },
    '/pages/**': { isr: 3600 },
    '/account/**': { ssr: false },
    '/cart': { ssr: false },
  },

  nitro: {
    preset: 'vercel',
  },

  typescript: {
    strict: true,
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
        },
      },
    },
  },
})
