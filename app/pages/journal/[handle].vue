<script setup lang="ts">
import { ARTICLE_BY_HANDLE_QUERY } from '~/graphql/queries/blog'
import type { ShopifyArticle } from '~/types/shopify'

const route = useRoute()
const handle = computed(() => route.params.handle as string)
const { setPageMeta } = useSeo()
const { query } = useShopify()

const { data: article } = await useAsyncData(`article-${handle.value}`, async () => {
  const data = await query<{
    blog: { articleByHandle: ShopifyArticle | null } | null
  }>(ARTICLE_BY_HANDLE_QUERY, { blogHandle: 'journal', articleHandle: handle.value })
  return data.blog?.articleByHandle ?? null
})

if (!article.value) {
  throw createError({ statusCode: 404, message: 'Article not found' })
}

if (article.value) {
  setPageMeta(article.value.title, article.value.excerpt)
}
</script>

<template>
  <div v-if="article" class="article-page">
    <div class="article-page__container">
      <Breadcrumb :items="[{ label: 'Home', path: '/' }, { label: 'Journal', path: '/journal' }, { label: article.title }]" />

      <div v-if="article.image" class="article-page__hero">
        <img :src="shopifyImageUrl(article.image.url, 1200)" :alt="article.image.altText || article.title" />
      </div>

      <div class="article-page__meta">
        <span>{{ new Date(article.publishedAt).toLocaleDateString() }}</span>
        <span v-if="article.authorV2">by {{ article.authorV2.name }}</span>
      </div>

      <h1 class="article-page__title">{{ article.title }}</h1>
      <div class="article-page__content" v-html="sanitizeHtml(article.contentHtml)" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.article-page {
  padding: 32px 0 80px;

  &__container { max-width: 720px; margin: 0 auto; padding: 0 var(--pad); }

  &__hero {
    aspect-ratio: 16 / 8;
    overflow: hidden;
    margin: 24px 0 32px;
    img { width: 100%; height: 100%; object-fit: cover; }
  }

  &__meta {
    display: flex;
    gap: 12px;
    font-family: var(--font-body);
    font-size: 12px;
    color: var(--muted);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 16px;
  }

  &__title {
    font-family: var(--font-display);
    font-size: clamp(32px, 5vw, 48px);
    font-weight: 300;
    color: var(--ink);
    line-height: 1.1;
    margin-bottom: 32px;
  }

  &__content {
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.8;
    color: var(--muted);

    :deep(h2) { font-family: var(--font-display); font-size: 28px; color: var(--ink); margin: 32px 0 16px; }
    :deep(p) { margin-bottom: 16px; }
    :deep(a) { color: var(--gold); }
    :deep(img) { max-width: 100%; margin: 24px 0; }
  }
}
</style>
