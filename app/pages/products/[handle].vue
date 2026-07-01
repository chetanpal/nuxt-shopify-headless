<script setup lang="ts">
const route = useRoute()
const handle = computed(() => route.params.handle as string)

const { setProductMeta } = useSeo()
const { getProductByHandle, getProductRecommendations } = useProducts()
const cartStore = useCartStore()
const uiStore = useUiStore()
const { viewProduct, addToCart: trackAddToCart } = useTracking()

const { data: product } = await useAsyncData(`product-${handle.value}`, () => getProductByHandle(handle.value))

if (!product.value) {
  throw createError({ statusCode: 404, message: 'Product not found' })
}

if (product.value) {
  setProductMeta(product.value)
  viewProduct(product.value)
}

const selectedVariantId = ref(product.value?.variants[0]?.id ?? '')
const quantity = ref(1)
const adding = ref(false)

const selectedVariant = computed(() =>
  product.value?.variants.find(v => v.id === selectedVariantId.value) ?? product.value?.variants[0]
)

const { data: related } = await useAsyncData(`related-${product.value?.id}`, () => {
  if (!product.value?.id) return Promise.resolve([])
  return getProductRecommendations(product.value.id)
})

const accordionItems = computed(() => {
  if (!product.value) return []
  const items = []
  if (product.value.descriptionHtml) {
    items.push({ title: 'Description', content: product.value.descriptionHtml })
  }
  if (product.value.ingredients) {
    items.push({ title: 'Ingredients', content: product.value.ingredients })
  }
  if (product.value.howToUse) {
    items.push({ title: 'How to Use', content: product.value.howToUse })
  }
  items.push({
    title: 'Shipping & Returns',
    content: 'Free shipping on orders over $120. 30-day satisfaction guarantee on all products.',
  })
  return items
})

async function handleAddToBag() {
  if (!selectedVariant.value) return
  adding.value = true
  try {
    await cartStore.addItem(selectedVariant.value.id, quantity.value)
    if (product.value) trackAddToCart(product.value, selectedVariant.value.title, quantity.value)
    uiStore.openCartDrawer()
  } finally {
    adding.value = false
  }
}
</script>

<template>
  <div v-if="product" class="pdp">
    <div class="pdp__container">
      <Breadcrumb :items="[
        { label: 'Home', path: '/' },
        { label: product.productType || 'Shop', path: '/collections/all' },
        { label: product.title },
      ]" />

      <div class="pdp__layout">
        <div class="pdp__gallery">
          <ProductGallery :images="product.images" :tint="product.tint" :title="product.title" />
        </div>

        <div class="pdp__details">
          <span class="pdp__cat">{{ product.productType }}</span>
          <h1 class="pdp__title">{{ product.title }}</h1>

          <ActiveChips v-if="product.actives" :actives="product.actives" />

          <div class="pdp__price">
            <span class="pdp__current">{{ formatCurrency(selectedVariant?.price ?? product.price, product.currencyCode) }}</span>
            <span v-if="selectedVariant?.compareAtPrice" class="pdp__compare">
              {{ formatCurrency(selectedVariant.compareAtPrice, product.currencyCode) }}
            </span>
            <Badge v-if="product.badge" :text="product.badge" />
          </div>

          <p class="pdp__desc">{{ product.description }}</p>

          <SizeSelector
            v-if="product.variants.length > 1"
            :variants="product.variants"
            :model-value="selectedVariantId"
            @update:model-value="selectedVariantId = $event"
          />

          <div class="pdp__actions">
            <QuantityControl v-model="quantity" />
            <button class="pdp__add" :disabled="adding || !selectedVariant?.available" @click="handleAddToBag">
              <template v-if="adding">Adding...</template>
              <template v-else-if="!selectedVariant?.available">Sold Out</template>
              <template v-else>Add to Bag</template>
            </button>
          </div>

          <ProductAccordion :items="accordionItems" />
        </div>
      </div>

      <RelatedProducts :products="related ?? []" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.pdp {
  padding: 32px 0;

  &__container {
    max-width: var(--max-w);
    margin: 0 auto;
    padding: 0 var(--pad);
  }

  &__layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    margin-top: 24px;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }

  &__cat {
    font-family: var(--font-body);
    font-size: 10px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
  }

  &__title {
    font-family: var(--font-display);
    font-size: clamp(32px, 4vw, 44px);
    font-weight: 300;
    color: var(--ink);
    line-height: 1.1;
    margin: 8px 0 16px;
  }

  &__price {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 20px 0;
  }

  &__current {
    font-family: var(--font-body);
    font-size: 22px;
    color: var(--ink);
  }

  &__compare {
    font-family: var(--font-body);
    font-size: 16px;
    color: var(--muted);
    text-decoration: line-through;
  }

  &__desc {
    font-family: var(--font-body);
    font-size: 14px;
    line-height: 1.7;
    color: var(--muted);
    margin: 16px 0 24px;
  }

  &__actions {
    display: flex;
    gap: 16px;
    align-items: center;
    margin: 28px 0 36px;
  }

  &__add {
    flex: 1;
    padding: 14px 32px;
    background: var(--gold);
    color: #15120c;
    border: none;
    font-family: var(--font-body);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover:not(:disabled) {
      background: var(--gold-soft);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
}
</style>
