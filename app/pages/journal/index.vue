<script setup lang="ts">
import { BLOG_ARTICLES_QUERY } from '~/graphql/queries/blog'
import type { ShopifyArticle } from '~/types/shopify'

const { setPageMeta } = useSeo()
setPageMeta('Journal', 'Insights on night skincare, ingredients, and rituals.')

const { query } = useShopify()

const { data: articles } = await useAsyncData('journal', async () => {
  const data = await query<{
    blog: { articles: { edges: { node: ShopifyArticle }[] } } | null
  }>(BLOG_ARTICLES_QUERY, { first: 12 })
  return data.blog?.articles.edges.map(({ node }) => node) ?? []
})
</script>

<template>
  <div class="journal-page">
    <div class="journal-page__container">
      <h1 class="journal-page__title">Journal</h1>
      <p class="journal-page__subtitle">Insights on night skincare, ingredients, and rituals.</p>

      <div v-if="articles?.length" class="journal-page__grid">
        <NuxtLink
          v-for="article in articles"
          :key="article.id"
          :to="`/journal/${article.handle}`"
          class="journal-page__card"
        >
          <div class="journal-page__card-image">
            <img v-if="article.image" :src="shopifyImageUrl(article.image.url, 600)" :alt="article.image.altText || article.title" />
            <div v-else class="journal-page__card-placeholder" />
          </div>
          <div class="journal-page__card-body">
            <span class="journal-page__card-date">{{ new Date(article.publishedAt).toLocaleDateString() }}</span>
            <h2 class="journal-page__card-title">{{ article.title }}</h2>
            <p class="journal-page__card-excerpt">{{ article.excerpt || truncateText(article.content, 120) }}</p>
          </div>
        </NuxtLink>
      </div>
      <div v-else class="journal-page__empty">
        <p>No articles yet. Check back soon.</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.journal-page {
  padding: 48px 0 80px;

  &__container { max-width: var(--max-w); margin: 0 auto; padding: 0 var(--pad); }
  &__title { font-family: var(--font-display); font-size: clamp(36px, 5vw, 52px); font-weight: 300; color: var(--ink); text-align: center; margin-bottom: 12px; }
  &__subtitle { font-family: var(--font-body); font-size: 15px; color: var(--muted); text-align: center; margin-bottom: 48px; }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 24px;
  }

  &__card {
    text-decoration: none;
    border: 1px solid var(--line);
    transition: border-color 0.3s ease;
    &:hover { border-color: rgba(200, 168, 107, 0.4); }
  }

  &__card-image {
    aspect-ratio: 16 / 10;
    background: var(--plate);
    overflow: hidden;
    img { width: 100%; height: 100%; object-fit: cover; }
  }

  &__card-placeholder { width: 100%; height: 100%; background: var(--bg3); }

  &__card-body { padding: 20px; }
  &__card-date { font-family: var(--font-body); font-size: 11px; color: var(--muted); letter-spacing: 0.1em; text-transform: uppercase; }
  &__card-title { font-family: var(--font-display); font-size: 22px; color: var(--ink); margin: 8px 0; line-height: 1.2; }
  &__card-excerpt { font-family: var(--font-body); font-size: 13px; color: var(--muted); line-height: 1.6; }

  &__empty { text-align: center; padding: 60px 0; color: var(--muted); }
}
</style>
