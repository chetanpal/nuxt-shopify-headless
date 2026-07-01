<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{
  product: Product
}>()

const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const uiStore = useUiStore()

const isWishlisted = computed(() => wishlistStore.isWishlisted(props.product.id))
const firstVariant = computed(() => props.product.variants[0])
const tint = computed(() => props.product.tint || '#C8A86B')
const primaryImage = computed(() => props.product.images[0] ?? null)

async function handleAddToBag() {
  if (!firstVariant.value) return
  await cartStore.addItem(firstVariant.value.id)
  uiStore.openCartDrawer()
}

function toggleWishlist() {
  wishlistStore.toggle(props.product.id)
}
</script>

<template>
  <div class="nc-card">
    <NuxtLink :to="`/products/${product.handle}`" class="nc-card__image">
      <Badge v-if="product.badge" :text="product.badge" class="nc-card__badge" />
      <ClientOnly>
        <button
          class="nc-card__wish"
          :aria-label="isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'"
          @click.prevent="toggleWishlist"
        >
          {{ isWishlisted ? '♥' : '♡' }}
        </button>
      </ClientOnly>
      <!-- Show actual product image if available, otherwise bottle render -->
      <img
        v-if="primaryImage"
        :src="primaryImage.url"
        :alt="primaryImage.altText || product.title"
        class="nc-card__img"
        loading="lazy"
      />
      <div v-else class="nc-card__bottle">
        <BottleRender :tint="tint" :vol="firstVariant?.options?.[0]?.value || ''" />
      </div>
      <button class="nc-card__add" @click.prevent="handleAddToBag">
        Add to bag
      </button>
    </NuxtLink>
    <div class="nc-card__info">
      <div class="nc-card__meta">
        <span class="nc-card__cat">{{ product.productType }}</span>
        <span v-if="product.rating" class="nc-card__rating">★ {{ product.rating }}</span>
      </div>
      <NuxtLink :to="`/products/${product.handle}`" class="nc-card__name">
        {{ product.title }}
      </NuxtLink>
      <div class="nc-card__prices">
        <span class="nc-card__price">{{ formatCurrency(product.price, product.currencyCode) }}</span>
        <span v-if="product.compareAtPrice" class="nc-card__compare">
          {{ formatCurrency(product.compareAtPrice, product.currencyCode) }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.nc-card {
  display: flex;
  flex-direction: column;
  background: var(--bg3);
  border: 1px solid var(--line);
  transition: border-color 0.3s ease, transform 0.5s cubic-bezier(0.2, 0.65, 0.2, 1);

  &:hover {
    border-color: rgba(200, 168, 107, 0.5);
    transform: translateY(-4px);
  }

  &__image {
    position: relative;
    aspect-ratio: 3 / 4;
    overflow: hidden;
    cursor: pointer;
    background: radial-gradient(120% 92% at 50% 16%, rgba(255, 255, 255, 0.05), transparent 56%), var(--plate);
    display: block;
  }

  &__badge {
    position: absolute;
    top: 12px;
    left: 12px;
    z-index: 3;
  }

  &__wish {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 3;
    background: rgba(12, 11, 10, 0.42);
    border: 1px solid rgba(242, 237, 227, 0.14);
    color: var(--ink);
    width: 34px;
    height: 34px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 15px;
    line-height: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s ease;

    &:hover {
      background: rgba(200, 168, 107, 0.2);
    }
  }

  &__img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.9s cubic-bezier(0.2, 0.65, 0.2, 1);
  }

  &:hover &__img {
    transform: scale(1.05);
  }

  &__bottle {
    position: absolute;
    inset: 0;
    display: grid;
    transition: transform 0.9s cubic-bezier(0.2, 0.65, 0.2, 1);
  }

  &:hover &__bottle {
    transform: translateY(-7px) scale(1.05);
  }

  &__add {
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 12px;
    z-index: 3;
    background: var(--gold);
    color: #15120c;
    border: none;
    padding: 13px;
    font-family: var(--font-body);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    cursor: pointer;
    transform: translateY(135%);
    opacity: 0;
    transition:
      transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1),
      opacity 0.3s ease,
      background 0.2s ease;

    &:hover {
      background: var(--gold-soft);
    }
  }

  &:hover &__add {
    transform: none;
    opacity: 1;
  }

  &__info {
    padding: 16px 16px 18px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  &__meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__cat {
    font-family: var(--font-body);
    font-size: 10px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
  }

  &__rating {
    font-family: var(--font-body);
    font-size: 11px;
    color: var(--muted);
  }

  &__name {
    font-family: var(--font-display);
    font-size: 22px;
    line-height: 1.08;
    color: var(--ink);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  &:hover &__name {
    color: var(--gold-soft);
  }

  &__prices {
    display: flex;
    align-items: baseline;
    gap: 9px;
    margin-top: 3px;
  }

  &__price {
    font-family: var(--font-body);
    font-size: 15px;
    color: var(--ink);
  }

  &__compare {
    font-family: var(--font-body);
    font-size: 12px;
    color: var(--muted);
    text-decoration: line-through;
  }
}
</style>
