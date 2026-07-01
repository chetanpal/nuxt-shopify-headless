<script setup lang="ts">
const { setPageMeta } = useSeo()
setPageMeta('Search')

const route = useRoute()
const { search, results, totalCount, loading } = useSearch()
const { search: trackSearch } = useTracking()

const query = ref((route.query.q as string) || '')

if (query.value) {
  await search(query.value)
  trackSearch(query.value)
}

async function handleSearch() {
  if (!query.value.trim()) return
  navigateTo({ path: '/search', query: { q: query.value } })
  await search(query.value)
  trackSearch(query.value)
}
</script>

<template>
  <div class="search-page">
    <div class="search-page__container">
      <h1 class="search-page__title">Search</h1>

      <form class="search-page__form" @submit.prevent="handleSearch">
        <input
          v-model="query"
          type="search"
          placeholder="Search products..."
          class="search-page__input"
          aria-label="Search products"
        />
        <button type="submit" class="search-page__btn" :disabled="loading">Search</button>
      </form>

      <div v-if="loading" class="search-page__loading">
        <LoadingSpinner />
      </div>

      <template v-else-if="results.length">
        <p class="search-page__count">{{ totalCount }} result{{ totalCount !== 1 ? 's' : '' }} for "{{ route.query.q }}"</p>
        <div class="search-page__grid">
          <ProductCard v-for="product in results" :key="product.id" :product="product" />
        </div>
      </template>

      <div v-else-if="route.query.q" class="search-page__empty">
        <p>No results found for "{{ route.query.q }}"</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.search-page {
  padding: 48px 0 80px;

  &__container {
    max-width: var(--max-w);
    margin: 0 auto;
    padding: 0 var(--pad);
  }

  &__title {
    font-family: var(--font-display);
    font-size: clamp(36px, 5vw, 48px);
    font-weight: 300;
    color: var(--ink);
    margin-bottom: 32px;
  }

  &__form {
    display: flex;
    gap: 12px;
    margin-bottom: 40px;
    max-width: 600px;
  }

  &__input {
    flex: 1;
    padding: 14px 20px;
    background: var(--bg3);
    border: 1px solid var(--line2);
    color: var(--ink);
    font-family: var(--font-body);
    font-size: 14px;

    &::placeholder { color: var(--muted); }
    &:focus { outline: none; border-color: var(--gold); }
  }

  &__btn {
    padding: 14px 32px;
    background: var(--gold);
    color: #15120c;
    border: none;
    font-family: var(--font-body);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    cursor: pointer;

    &:hover { background: var(--gold-soft); }
    &:disabled { opacity: 0.6; }
  }

  &__count {
    font-family: var(--font-body);
    font-size: 14px;
    color: var(--muted);
    margin-bottom: 24px;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(244px, 1fr));
    gap: 20px;
  }

  &__loading {
    display: flex;
    justify-content: center;
    padding: 60px 0;
  }

  &__empty {
    text-align: center;
    padding: 60px 0;
    color: var(--muted);
    font-size: 15px;
  }
}
</style>
