<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{
  product: Product | null
}>()

const displayTitle = computed(() => props.product?.title ?? 'Featured Product')
const displayPrice = computed(() => props.product?.price ?? 0)
const displayCurrency = computed(() => props.product?.currencyCode ?? 'USD')
const displayTint = computed(() => props.product?.tint ?? '#C8A86B')
const displayActives = computed(() => props.product?.actives ?? null)
const displayHandle = computed(() => props.product?.handle ?? '')

const formattedPrice = computed(() =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: displayCurrency.value,
    minimumFractionDigits: 0,
  }).format(displayPrice.value)
)

const formattedCompareAt = computed(() => {
  if (!props.product?.compareAtPrice) return null
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: displayCurrency.value,
    minimumFractionDigits: 0,
  }).format(props.product.compareAtPrice)
})
</script>

<template>
  <section class="promo">
    <div class="promo__container">
      <div class="promo__text">
        <p class="promo__eyebrow">Featured Formula</p>
        <h2 class="promo__title">{{ displayTitle }}</h2>

        <p v-if="displayActives" class="promo__actives">{{ displayActives }}</p>

        <div class="promo__pricing">
          <span class="promo__price">{{ formattedPrice }}</span>
          <span v-if="formattedCompareAt" class="promo__compare-at">{{ formattedCompareAt }}</span>
        </div>

        <NuxtLink :to="`/products/${displayHandle}`" class="promo__cta">
          Shop Now
        </NuxtLink>
      </div>

      <div class="promo__visual">
        <img
          v-if="product?.images?.length"
          :src="product.images[0].url"
          :alt="product.images[0].altText || displayTitle"
          :width="product.images[0].width"
          :height="product.images[0].height"
          class="promo__img"
          loading="lazy"
        />
        <BottleRender v-else :tint="displayTint" vol="50 ML" />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.promo {
  border-top: 1px solid var(--line, rgba(242, 237, 227, 0.1));
  border-bottom: 1px solid var(--line, rgba(242, 237, 227, 0.1));
  background: var(--bg2, #100E0B);
  padding: 80px var(--pad, clamp(16px, 4vw, 48px));

  &__container {
    max-width: var(--max-w, 1520px);
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 60px;
  }

  &__text {
    flex: 1;
    max-width: 520px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__eyebrow {
    font-family: 'Jost', sans-serif;
    font-size: 10px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.22em;
    color: var(--gold);
    margin: 0;
  }

  &__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(36px, 5vw, 56px);
    font-weight: 300;
    color: var(--ink);
    line-height: 1.05;
    margin: 0;
  }

  &__actives {
    font-family: 'Jost', sans-serif;
    font-size: 13px;
    font-weight: 300;
    color: var(--muted);
    margin: 0;
    letter-spacing: 0.04em;
  }

  &__pricing {
    display: flex;
    align-items: baseline;
    gap: 12px;
  }

  &__price {
    font-family: 'Jost', sans-serif;
    font-size: 22px;
    font-weight: 400;
    color: var(--ink);
  }

  &__compare-at {
    font-family: 'Jost', sans-serif;
    font-size: 15px;
    font-weight: 300;
    color: var(--muted);
    text-decoration: line-through;
  }

  &__cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    align-self: flex-start;
    padding: 14px 36px;
    background: var(--gold);
    color: #0C0B0A;
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    text-decoration: none;
    transition: background 0.25s ease, color 0.25s ease;

    &:hover {
      background: var(--gold-soft, #E4CE9C);
    }
  }

  &__visual {
    flex: 0 0 auto;
    width: clamp(220px, 28vw, 400px);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__img {
    width: 100%;
    height: auto;
    object-fit: contain;
    max-height: 480px;
  }
}

@media (max-width: 768px) {
  .promo {
    &__container {
      flex-direction: column-reverse;
      gap: 40px;
      text-align: center;
    }

    &__text {
      max-width: 100%;
      align-items: center;
    }

    &__cta {
      align-self: center;
    }

    &__visual {
      width: clamp(160px, 50vw, 260px);
    }
  }
}
</style>
