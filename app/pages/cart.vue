<script setup lang="ts">
import { siteConfig } from '~/config/site'

const { setPageMeta } = useSeo()
setPageMeta('Cart')

const cartStore = useCartStore()

const freeShippingRemaining = computed(() => {
  const threshold = siteConfig.freeShippingThreshold
  const remaining = threshold - cartStore.subtotal
  return remaining > 0 ? remaining : 0
})

const freeShippingPercent = computed(() => {
  const threshold = siteConfig.freeShippingThreshold
  return Math.min((cartStore.subtotal / threshold) * 100, 100)
})
</script>

<template>
  <div class="cart-page">
    <div class="cart-page__container">
      <h1 class="cart-page__title">Your Bag</h1>

      <template v-if="cartStore.isEmpty">
        <div class="cart-page__empty">
          <p>Your bag is empty.</p>
          <NuxtLink to="/collections/all" class="cart-page__continue">Continue Shopping</NuxtLink>
        </div>
      </template>

      <template v-else>
        <div v-if="siteConfig.freeShippingThreshold > 0" class="cart-page__shipping">
          <p v-if="freeShippingRemaining > 0" class="cart-page__shipping-text">
            {{ formatCurrency(freeShippingRemaining) }} away from free shipping
          </p>
          <p v-else class="cart-page__shipping-text cart-page__shipping-text--done">
            You qualify for free shipping!
          </p>
          <div class="cart-page__shipping-bar">
            <div class="cart-page__shipping-fill" :style="{ width: `${freeShippingPercent}%` }" />
          </div>
        </div>

        <div class="cart-page__layout">
          <div class="cart-page__items">
            <div v-for="item in cartStore.items" :key="item.id" class="cart-page__item">
              <div class="cart-page__item-image">
                <img
                  v-if="item.image"
                  :src="item.image.url"
                  :alt="item.image.altText || item.productTitle"
                  class="cart-page__item-img"
                />
                <div v-else class="cart-page__item-bottle">
                  <BottleRender tint="#C8A86B" :vol="item.options?.[0]?.value || ''" />
                </div>
              </div>
              <div class="cart-page__item-info">
                <NuxtLink :to="`/products/${item.productHandle}`" class="cart-page__item-title">
                  {{ item.productTitle }}
                </NuxtLink>
                <span class="cart-page__item-variant">{{ item.variantTitle }}</span>
                <span class="cart-page__item-price">{{ formatCurrency(item.price, item.currencyCode) }}</span>
                <div class="cart-page__item-actions">
                  <QuantityControl
                    :model-value="item.quantity"
                    @update:model-value="cartStore.updateItem(item.id, $event)"
                  />
                  <button class="cart-page__item-remove" @click="cartStore.removeItem(item.id)">Remove</button>
                </div>
              </div>
              <div class="cart-page__item-total">
                {{ formatCurrency(item.totalPrice, item.currencyCode) }}
              </div>
            </div>
          </div>

          <div class="cart-page__summary">
            <div class="cart-page__summary-row">
              <span>Subtotal</span>
              <span>{{ formatCurrency(cartStore.subtotal) }}</span>
            </div>
            <div class="cart-page__summary-row cart-page__summary-row--muted">
              <span>Shipping</span>
              <span>{{ siteConfig.freeShippingThreshold > 0 && freeShippingRemaining <= 0 ? 'Free' : 'Calculated at checkout' }}</span>
            </div>
            <div class="cart-page__summary-row cart-page__summary-row--total">
              <span>Total</span>
              <span>{{ formatCurrency(cartStore.subtotal) }}</span>
            </div>
            <button class="cart-page__checkout" @click="cartStore.goToCheckout()">
              Checkout
            </button>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
.cart-page {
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

  &__empty {
    text-align: center;
    padding: 80px 0;

    p {
      color: var(--muted);
      font-size: 16px;
      margin-bottom: 24px;
    }
  }

  &__continue {
    display: inline-block;
    padding: 14px 36px;
    border: 1px solid var(--gold);
    color: var(--gold);
    text-decoration: none;
    font-family: var(--font-body);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    transition: background 0.2s ease, color 0.2s ease;

    &:hover {
      background: var(--gold);
      color: #15120c;
    }
  }

  &__shipping {
    margin-bottom: 32px;
    padding-bottom: 24px;
    border-bottom: 1px solid var(--line);
  }

  &__shipping-text {
    font-family: var(--font-body);
    font-size: 13px;
    color: var(--muted);
    margin-bottom: 10px;

    &--done { color: var(--gold); }
  }

  &__shipping-bar {
    height: 3px;
    background: var(--line2);
    border-radius: 2px;
    overflow: hidden;
  }

  &__shipping-fill {
    height: 100%;
    background: var(--gold);
    transition: width 0.4s ease;
    border-radius: 2px;
  }

  &__layout {
    display: grid;
    grid-template-columns: 1fr 360px;
    gap: 48px;
    align-items: start;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  &__item {
    display: grid;
    grid-template-columns: 100px 1fr auto;
    gap: 20px;
    padding: 24px 0;
    border-bottom: 1px solid var(--line);
  }

  &__item-image {
    aspect-ratio: 3 / 4;
    background: var(--plate);
    border: 1px solid var(--line);
  }

  &__item-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__item-bottle { width: 100%; height: 100%; }

  &__item-info { display: flex; flex-direction: column; gap: 4px; }

  &__item-title {
    font-family: var(--font-display);
    font-size: 18px;
    color: var(--ink);
    text-decoration: none;

    &:hover { color: var(--gold-soft); }
  }

  &__item-variant {
    font-family: var(--font-body);
    font-size: 12px;
    color: var(--muted);
  }

  &__item-price {
    font-family: var(--font-body);
    font-size: 14px;
    color: var(--ink);
  }

  &__item-actions {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 8px;
  }

  &__item-remove {
    background: none;
    border: none;
    color: var(--muted);
    font-family: var(--font-body);
    font-size: 12px;
    text-decoration: underline;
    cursor: pointer;

    &:hover { color: var(--ink); }
  }

  &__item-total {
    font-family: var(--font-body);
    font-size: 15px;
    color: var(--ink);
    text-align: right;
  }

  &__summary {
    background: var(--bg3);
    border: 1px solid var(--line);
    padding: 28px;
  }

  &__summary-row {
    display: flex;
    justify-content: space-between;
    font-family: var(--font-body);
    font-size: 14px;
    color: var(--ink);
    padding: 10px 0;

    &--muted { color: var(--muted); font-size: 13px; }
    &--total {
      font-size: 16px;
      font-weight: 500;
      border-top: 1px solid var(--line);
      margin-top: 8px;
      padding-top: 16px;
    }
  }

  &__checkout {
    width: 100%;
    margin-top: 20px;
    padding: 16px;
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

    &:hover { background: var(--gold-soft); }
  }
}
</style>
