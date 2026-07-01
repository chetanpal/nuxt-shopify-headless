<script setup lang="ts">
import type { Product } from '~/types/product'

const route = useRoute()
const handle = computed(() => route.params.handle as string)
const isAllProducts = computed(() => handle.value === 'all')

const { setCollectionMeta } = useSeo()
const { getCollectionWithProducts, getProducts, getCollections } = useProducts()

const sortKey = ref('BEST_SELLING')
const loadingMore = ref(false)

const sortParams = computed(() => {
  switch (sortKey.value) {
    case 'PRICE_ASC': return { sortKey: 'PRICE', reverse: false }
    case 'PRICE_DESC': return { sortKey: 'PRICE', reverse: true }
    case 'CREATED_AT': return { sortKey: 'CREATED', reverse: true }
    case 'TITLE': return { sortKey: 'TITLE', reverse: false }
    default: return { sortKey: 'BEST_SELLING', reverse: false }
  }
})

const { data: pageData } = await useAsyncData(`collection-${handle.value}`, async () => {
  if (isAllProducts.value) {
    const result = await getProducts({ first: 12, ...sortParams.value })
    return {
      collection: { title: 'Shop All', description: 'Browse our complete collection.', handle: 'all' },
      products: result.products,
      pageInfo: result.pageInfo,
    }
  }

  const result = await getCollectionWithProducts(handle.value, {
    first: 12,
    ...sortParams.value,
  })
  if (result) {
    return {
      collection: result.collection,
      products: result.products,
      pageInfo: result.pageInfo,
    }
  }
  return null
})

const products = ref<Product[]>(pageData.value?.products ?? [])
const endCursor = ref<string | null>(pageData.value?.pageInfo?.endCursor ?? null)
const hasNextPage = ref(pageData.value?.pageInfo?.hasNextPage ?? false)

const collection = computed(() => pageData.value?.collection ?? null)
const pageTitle = computed(() => collection.value?.title || handle.value)
setCollectionMeta(pageTitle.value, collection.value?.description)

// Fetch collections dynamically from Shopify
const { data: shopifyCollections } = await useAsyncData('shop-collections', () => getCollections())

const categories = computed(() => {
  const cols = shopifyCollections.value ?? []
  return [
    { label: 'All', handle: 'all' },
    ...cols
      .filter(c => c.handle !== 'frontpage') // exclude Shopify's internal "Home page" collection
      .map(c => ({ label: c.title, handle: c.handle })),
  ]
})

async function loadMore() {
  if (!endCursor.value || loadingMore.value) return
  loadingMore.value = true
  try {
    if (isAllProducts.value) {
      const result = await getProducts({ first: 12, after: endCursor.value, ...sortParams.value })
      products.value.push(...result.products)
      endCursor.value = result.pageInfo.endCursor ?? null
      hasNextPage.value = result.pageInfo.hasNextPage
    } else {
      const result = await getCollectionWithProducts(handle.value, {
        first: 12,
        after: endCursor.value,
        ...sortParams.value,
      })
      if (result) {
        products.value.push(...result.products)
        endCursor.value = result.pageInfo.endCursor ?? null
        hasNextPage.value = result.pageInfo.hasNextPage
      }
    }
  } finally {
    loadingMore.value = false
  }
}

async function onSortChange(newSort: string) {
  sortKey.value = newSort
  if (isAllProducts.value) {
    const result = await getProducts({ first: 12, ...sortParams.value })
    products.value = result.products
    endCursor.value = result.pageInfo.endCursor ?? null
    hasNextPage.value = result.pageInfo.hasNextPage
  } else {
    const result = await getCollectionWithProducts(handle.value, {
      first: 12,
      ...sortParams.value,
    })
    if (result) {
      products.value = result.products
      endCursor.value = result.pageInfo.endCursor ?? null
      hasNextPage.value = result.pageInfo.hasNextPage
    }
  }
}
</script>

<template>
  <div class="collection-page">
    <div class="collection-page__container">
      <Breadcrumb :items="[{ label: 'Home', path: '/' }, { label: 'Collections', path: '/collections' }, { label: pageTitle }]" />

      <h1 class="collection-page__title">{{ pageTitle }}</h1>
      <p v-if="collection?.description" class="collection-page__desc">{{ collection.description }}</p>

      <div class="collection-page__toolbar">
        <CategoryChips :categories="categories" :active="handle" />
        <SortDropdown :model-value="sortKey" @update:model-value="onSortChange" />
      </div>

      <div v-if="products.length" class="collection-page__grid">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>
      <div v-else class="collection-page__empty">
        <p>No products found in this collection.</p>
      </div>

      <ShopPagination :has-next-page="hasNextPage" :loading="loadingMore" @load-more="loadMore" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.collection-page {
  padding: 32px 0 80px;

  &__container {
    max-width: var(--max-w);
    margin: 0 auto;
    padding: 0 var(--pad);
  }

  &__title {
    font-family: var(--font-display);
    font-size: clamp(36px, 5vw, 52px);
    font-weight: 300;
    color: var(--ink);
    margin: 20px 0 12px;
  }

  &__desc {
    font-family: var(--font-body);
    font-size: 15px;
    color: var(--muted);
    max-width: 600px;
    margin-bottom: 32px;
  }

  &__toolbar {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 20px;
    flex-wrap: wrap;
    margin-bottom: 32px;
    padding-bottom: 24px;
    border-bottom: 1px solid var(--line);
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(244px, 1fr));
    gap: 20px;
  }

  &__empty {
    text-align: center;
    padding: 80px 0;
    color: var(--muted);
    font-family: var(--font-body);
    font-size: 15px;
  }
}
</style>
