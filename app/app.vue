<script setup lang="ts">
import { siteConfig } from '~/config/site'

useHead({
  titleTemplate: (title) => title ? `${title} — ${siteConfig.name}` : `${siteConfig.name} — ${siteConfig.tagline}`,
  htmlAttrs: { lang: 'en' },
  meta: [
    { name: 'description', content: siteConfig.description },
    { name: 'theme-color', content: '#0C0B0A' },
  ],
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
  ],
})

const uiStore = useUiStore()
const route = useRoute()

watch(() => route.fullPath, () => {
  uiStore.closeAll()
})
</script>

<template>
  <div id="nocte-app">
    <AnnouncementBar />
    <SiteHeader />
    <main>
      <NuxtPage />
    </main>
    <SiteFooter />
    <CartDrawer />
    <MobileMenu />
    <SearchOverlay />
    <ToastContainer />
    <CookieBanner />
  </div>
</template>

<style lang="scss">
@use '~/assets/scss/main';
</style>
