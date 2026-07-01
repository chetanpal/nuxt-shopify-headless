<script setup lang="ts">
import type { Product } from '~/types/product'

definePageMeta({ middleware: 'auth' })

const { setPageMeta } = useSeo()
setPageMeta('Wishlist')

const wishlistStore = useWishlistStore()
const { getProducts } = useProducts()

const wishlistProducts = ref<Product[]>([])
const loading = ref(false)

async function fetchWishlistProducts() {
  if (!wishlistStore.items.length) {
    wishlistProducts.value = []
    return
  }

  loading.value = true
  try {
    const queryFilter = wishlistStore.items.map(id => `id:${id.split('/').pop()}`).join(' OR ')
    const { products } = await getProducts({ first: 50, queryFilter })
    wishlistProducts.value = products
  } catch {
    wishlistProducts.value = []
  } finally {
    loading.value = false
  }
}

watch(() => wishlistStore.items.length, () => {
  fetchWishlistProducts()
})

onMounted(() => {
  fetchWishlistProducts()
})
</script>

<template>
  <div class="wishlist-page">
    <div class="wishlist-page__container">
      <Breadcrumb :items="[{ label: 'Home', path: '/' }, { label: 'Account', path: '/account' }, { label: 'Wishlist' }]" />
      <h1 class="wishlist-page__title">Wishlist</h1>
      <AccountTabs />

      <div v-if="loading" class="wishlist-page__loading">
        <LoadingSpinner />
      </div>
      <div v-else-if="wishlistProducts.length" class="wishlist-page__grid">
        <ProductCard v-for="product in wishlistProducts" :key="product.id" :product="product" />
      </div>
      <div v-else class="wishlist-page__empty">
        <p>Your wishlist is empty.</p>
        <NuxtLink to="/collections/all" class="wishlist-page__shop">Browse Products</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wishlist-page {
  padding: 32px 0 80px;

  &__container { max-width: var(--max-w); margin: 0 auto; padding: 0 var(--pad); }
  &__title { font-family: var(--font-display); font-size: clamp(32px, 4vw, 44px); font-weight: 300; color: var(--ink); margin: 20px 0 0; }
  &__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(244px, 1fr)); gap: 20px; }
  &__loading { display: flex; justify-content: center; padding: 60px 0; }
  &__empty { text-align: center; padding: 60px 0; color: var(--muted); }
  &__shop {
    display: inline-block;
    margin-top: 16px;
    padding: 12px 32px;
    border: 1px solid var(--gold);
    color: var(--gold);
    text-decoration: none;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    &:hover { background: var(--gold); color: #15120c; }
  }
}
</style>
