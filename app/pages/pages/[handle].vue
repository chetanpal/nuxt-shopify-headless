<script setup lang="ts">
import { PAGE_BY_HANDLE_QUERY } from '~/graphql/queries/pages'
import type { ShopifyPage } from '~/types/shopify'

const route = useRoute()
const handle = computed(() => route.params.handle as string)
const { setPageMeta } = useSeo()
const { query } = useShopify()

const { data: page } = await useAsyncData(`page-${handle.value}`, async () => {
  const data = await query<{ page: ShopifyPage | null }>(PAGE_BY_HANDLE_QUERY, { handle: handle.value })
  return data.page
})

if (!page.value) {
  throw createError({ statusCode: 404, message: 'Page not found' })
}

if (page.value) {
  setPageMeta(page.value.title, page.value.bodySummary)
}
</script>

<template>
  <div v-if="page" class="cms-page">
    <div class="cms-page__container">
      <h1 class="cms-page__title">{{ page.title }}</h1>
      <div class="cms-page__content" v-html="sanitizeHtml(page.body)" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.cms-page {
  padding: 48px 0 80px;

  &__container {
    max-width: 720px;
    margin: 0 auto;
    padding: 0 var(--pad);
  }

  &__title {
    font-family: var(--font-display);
    font-size: clamp(36px, 5vw, 52px);
    font-weight: 300;
    color: var(--ink);
    margin-bottom: 32px;
  }

  &__content {
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.8;
    color: var(--muted);

    :deep(h2) { font-family: var(--font-display); font-size: 28px; color: var(--ink); margin: 32px 0 16px; }
    :deep(h3) { font-family: var(--font-display); font-size: 22px; color: var(--ink); margin: 24px 0 12px; }
    :deep(p) { margin-bottom: 16px; }
    :deep(a) { color: var(--gold); text-decoration: underline; }
    :deep(ul), :deep(ol) { padding-left: 24px; margin-bottom: 16px; }
    :deep(li) { margin-bottom: 6px; }
  }
}
</style>
