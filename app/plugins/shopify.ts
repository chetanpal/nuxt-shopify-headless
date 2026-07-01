export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  if (!config.public.shopifyDomain || !config.public.shopifyToken) {
    console.warn('[NOCTE] Missing Shopify configuration. Set NUXT_PUBLIC_SHOPIFY_DOMAIN and NUXT_PUBLIC_SHOPIFY_TOKEN.')
  }
})
