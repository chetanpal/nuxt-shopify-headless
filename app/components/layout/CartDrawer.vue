<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="uiStore.cartDrawerOpen"
        class="cart-drawer-wrapper"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
      >
        <!-- Overlay -->
        <div
          class="cart-drawer__overlay"
          aria-hidden="true"
          @click="uiStore.closeCartDrawer()"
        />

        <!-- Panel -->
        <div class="cart-drawer__panel">

          <!-- Header -->
          <div class="cart-drawer__header">
            <h2 class="cart-drawer__title">
              Your Bag
              <span
                v-if="cartStore.totalQuantity > 0"
                class="cart-drawer__count"
              >({{ cartStore.totalQuantity }})</span>
            </h2>
            <button
              class="cart-drawer__close"
              type="button"
              aria-label="Close shopping bag"
              @click="uiStore.closeCartDrawer()"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <line x1="1" y1="1" x2="13" y2="13" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                <line x1="13" y1="1" x2="1" y2="13" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
              </svg>
            </button>
          </div>

          <!-- Empty state -->
          <div
            v-if="cartStore.totalQuantity === 0"
            class="cart-drawer__empty"
          >
            <p class="cart-drawer__empty-text">Your bag is empty.</p>
            <NuxtLink
              to="/collections/all"
              class="cart-drawer__empty-cta"
              @click="uiStore.closeCartDrawer()"
            >
              Continue Shopping
            </NuxtLink>
          </div>

          <!-- Cart has items -->
          <template v-else>

            <!-- Free shipping progress bar -->
            <div v-if="siteConfig.freeShippingThreshold > 0" class="cart-drawer__shipping" aria-label="Free shipping progress">
              <div class="cart-drawer__shipping-text">
                <span v-if="remainingForFreeShipping > 0">
                  Spend
                  <strong>{{ formatCurrency(remainingForFreeShipping) }}</strong>
                  more for free shipping
                </span>
                <span v-else class="cart-drawer__shipping-achieved">
                  You have free shipping!
                </span>
              </div>
              <div
                class="cart-drawer__shipping-bar"
                role="progressbar"
                :aria-valuenow="shippingProgressPercent"
                aria-valuemin="0"
                aria-valuemax="100"
                :aria-label="`${shippingProgressPercent}% toward free shipping`"
              >
                <div
                  class="cart-drawer__shipping-fill"
                  :style="{ width: `${shippingProgressPercent}%` }"
                />
              </div>
            </div>

            <!-- Cart items -->
            <ul class="cart-drawer__items" role="list">
              <li
                v-for="item in cartStore.items"
                :key="item.id"
                class="cart-drawer__item"
              >

                <!-- Product image -->
                <div class="cart-drawer__item-image">
                  <img
                    v-if="item.image"
                    :src="item.image.url"
                    :alt="item.image.altText || item.productTitle"
                    class="cart-drawer__item-img"
                  />
                  <div v-else class="cart-drawer__item-bottle" />
                </div>

                <!-- Item details -->
                <div class="cart-drawer__item-details">
                  <p class="cart-drawer__item-title">
                    {{ item.productTitle }}
                  </p>
                  <p class="cart-drawer__item-variant">
                    {{ item.variantTitle }}
                  </p>

                  <div class="cart-drawer__item-row">
                    <!-- Quantity controls -->
                    <div class="cart-drawer__qty" role="group" :aria-label="`Quantity for ${item.productTitle}`">
                      <button
                        class="cart-drawer__qty-btn"
                        type="button"
                        :aria-label="`Decrease quantity of ${item.productTitle}`"
                        :disabled="item.quantity <= 1 || cartStore.loading"
                        @click="decreaseQty(item)"
                      >
                        <svg width="10" height="2" viewBox="0 0 10 2" fill="none" aria-hidden="true">
                          <line x1="0" y1="1" x2="10" y2="1" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                        </svg>
                      </button>
                      <span class="cart-drawer__qty-value" aria-live="polite">
                        {{ item.quantity }}
                      </span>
                      <button
                        class="cart-drawer__qty-btn"
                        type="button"
                        :aria-label="`Increase quantity of ${item.productTitle}`"
                        :disabled="cartStore.loading"
                        @click="increaseQty(item)"
                      >
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                          <line x1="5" y1="0" x2="5" y2="10" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                          <line x1="0" y1="5" x2="10" y2="5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                        </svg>
                      </button>
                    </div>

                    <!-- Line price -->
                    <span class="cart-drawer__item-price">
                      {{ formatCurrency(item.totalPrice, item.currencyCode) }}
                    </span>

                    <!-- Remove -->
                    <button
                      class="cart-drawer__item-remove"
                      type="button"
                      :aria-label="`Remove ${item.productTitle} from bag`"
                      :disabled="cartStore.loading"
                      @click="cartStore.removeItem(item.id)"
                    >
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
                        <line x1="1" y1="1" x2="10" y2="10" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                        <line x1="10" y1="1" x2="1" y2="10" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                      </svg>
                    </button>
                  </div>
                </div>

              </li>
            </ul>

            <!-- Footer: subtotal + checkout -->
            <div class="cart-drawer__footer">
              <div class="cart-drawer__subtotal">
                <span class="cart-drawer__subtotal-label">Subtotal</span>
                <span class="cart-drawer__subtotal-value">
                  {{ formatCurrency(cartStore.subtotal) }}
                </span>
              </div>
              <p class="cart-drawer__tax-note">Taxes and shipping calculated at checkout</p>
              <button
                class="cart-drawer__checkout-btn"
                type="button"
                :disabled="cartStore.loading"
                @click="cartStore.goToCheckout()"
              >
                <span v-if="!cartStore.loading">Checkout</span>
                <span v-else aria-live="polite">Processing…</span>
              </button>
            </div>

          </template>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { useUiStore } from '~/stores/ui'
import { useCartStore } from '~/stores/cart'
import { formatCurrency } from '~/utils/formatCurrency'

const uiStore = useUiStore()
const cartStore = useCartStore()
const route = useRoute()

const shippingProgressPercent = computed<number>(() => {
  const threshold = siteConfig.freeShippingThreshold
  return Math.min(Math.round((cartStore.subtotal / threshold) * 100), 100)
})

const remainingForFreeShipping = computed<number>(() => {
  return Math.max(siteConfig.freeShippingThreshold - cartStore.subtotal, 0)
})

function increaseQty(line: { id: string; quantity: number }): void {
  cartStore.updateItem(line.id, line.quantity + 1)
}

function decreaseQty(line: { id: string; quantity: number }): void {
  if (line.quantity <= 1) return
  cartStore.updateItem(line.id, line.quantity - 1)
}

// Close on route change
watch(() => route.path, () => {
  uiStore.closeCartDrawer()
})

// Lock body scroll when open
watch(() => uiStore.cartDrawerOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

// Close on Escape
onMounted(() => {
  if (import.meta.client) {
    document.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  if (import.meta.client) {
    document.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
  }
})

function handleKeydown(e: KeyboardEvent): void {
  if (e.key === 'Escape' && uiStore.cartDrawerOpen) {
    uiStore.closeCartDrawer()
  }
}
</script>

<style scoped lang="scss">
.cart-drawer-wrapper {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  justify-content: flex-end;
}

// Overlay
.cart-drawer__overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
}

// Panel
.cart-drawer__panel {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: min(92vw, 440px);
  height: 100%;
  background: var(--bg2);
  border-left: 1px solid var(--line);
  overflow: hidden;
}

// Header
.cart-drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 68px;
  padding: 0 24px;
  border-bottom: 1px solid var(--line);
  flex-shrink: 0;
}

.cart-drawer__title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink);
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.cart-drawer__count {
  font-family: 'Jost', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: var(--muted);
  letter-spacing: 0.04em;
}

.cart-drawer__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--muted);
  transition: color 0.2s ease;

  &:hover {
    color: var(--ink);
  }

  &:focus-visible {
    outline: 1px solid var(--gold);
    outline-offset: 2px;
    border-radius: 4px;
  }
}

// Empty state
.cart-drawer__empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 40px 24px;
}

.cart-drawer__empty-text {
  font-family: 'Jost', sans-serif;
  font-size: 14px;
  font-weight: 300;
  color: var(--muted);
  margin: 0;
  letter-spacing: 0.04em;
}

.cart-drawer__empty-cta {
  font-family: 'Jost', sans-serif;
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold);
  text-decoration: none;
  border-bottom: 1px solid rgba(200, 168, 107, 0.4);
  padding-bottom: 2px;
  transition: color 0.2s ease, border-color 0.2s ease;

  &:hover {
    color: var(--gold-soft);
    border-color: var(--gold-soft);
  }

  &:focus-visible {
    outline: 1px solid var(--gold);
    outline-offset: 4px;
  }
}

// Free shipping bar
.cart-drawer__shipping {
  padding: 14px 24px;
  border-bottom: 1px solid var(--line);
  flex-shrink: 0;
}

.cart-drawer__shipping-text {
  font-family: 'Jost', sans-serif;
  font-size: 11px;
  font-weight: 300;
  color: var(--muted);
  letter-spacing: 0.04em;
  margin-bottom: 8px;

  strong {
    color: var(--gold-soft);
    font-weight: 500;
  }
}

.cart-drawer__shipping-achieved {
  color: var(--gold-soft);
  font-weight: 400;
}

.cart-drawer__shipping-bar {
  height: 2px;
  background: var(--line2);
  border-radius: 2px;
  overflow: hidden;
}

.cart-drawer__shipping-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--gold), var(--gold-soft));
  border-radius: 2px;
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

// Items list
.cart-drawer__items {
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
  list-style: none;
  margin: 0;
  padding: 0;
}

.cart-drawer__item {
  display: flex;
  gap: 14px;
  padding: 18px 24px;
  border-bottom: 1px solid var(--line);
}

// Bottle image placeholder
.cart-drawer__item-image {
  flex-shrink: 0;
  width: 60px;
  height: 80px;
  background: var(--plate, #0e0d0b);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cart-drawer__item-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 4px;
}

.cart-drawer__item-bottle {
  width: 22px;
  height: 52px;
  background: linear-gradient(180deg, rgba(200, 168, 107, 0.35), rgba(200, 168, 107, 0.12));
  border-radius: 3px 3px 4px 4px;
}

// Item details
.cart-drawer__item-details {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.cart-drawer__item-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 14px;
  font-weight: 400;
  color: var(--ink);
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cart-drawer__item-variant {
  font-family: 'Jost', sans-serif;
  font-size: 10.5px;
  font-weight: 300;
  letter-spacing: 0.08em;
  color: var(--muted);
  margin: 0;
  text-transform: uppercase;
}

.cart-drawer__item-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
}

// Quantity controls
.cart-drawer__qty {
  display: flex;
  align-items: center;
  gap: 0;
  border: 1px solid var(--line2);
  border-radius: 3px;
  height: 28px;
  overflow: hidden;
}

.cart-drawer__qty-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--muted);
  transition: color 0.2s ease, background 0.2s ease;
  flex-shrink: 0;

  &:hover:not(:disabled) {
    color: var(--ink);
    background: rgba(200, 168, 107, 0.06);
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 1px solid var(--gold);
    outline-offset: -1px;
  }
}

.cart-drawer__qty-value {
  font-family: 'Jost', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: var(--ink);
  min-width: 24px;
  text-align: center;
  line-height: 28px;
}

.cart-drawer__item-price {
  font-family: 'Jost', sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: var(--ink);
  margin-left: auto;
  white-space: nowrap;
}

.cart-drawer__item-remove {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--muted);
  opacity: 0.5;
  transition: opacity 0.2s ease, color 0.2s ease;
  flex-shrink: 0;

  &:hover:not(:disabled) {
    opacity: 1;
    color: var(--ink);
  }

  &:disabled {
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 1px solid var(--gold);
    outline-offset: 2px;
    border-radius: 3px;
    opacity: 1;
  }
}

// Footer
.cart-drawer__footer {
  padding: 20px 24px 28px;
  border-top: 1px solid var(--line);
  flex-shrink: 0;
}

.cart-drawer__subtotal {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.cart-drawer__subtotal-label {
  font-family: 'Jost', sans-serif;
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
}

.cart-drawer__subtotal-value {
  font-family: 'Cormorant Garamond', serif;
  font-size: 18px;
  font-weight: 400;
  color: var(--ink);
  letter-spacing: 0.04em;
}

.cart-drawer__tax-note {
  font-family: 'Jost', sans-serif;
  font-size: 10.5px;
  font-weight: 300;
  color: var(--muted);
  margin: 0 0 18px;
  letter-spacing: 0.03em;
}

.cart-drawer__checkout-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 50px;
  background: var(--gold);
  color: #0c0b0a;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  font-family: 'Jost', sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  transition: background 0.2s ease, opacity 0.2s ease;

  &:hover:not(:disabled) {
    background: var(--gold-soft);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid var(--gold-soft);
    outline-offset: 3px;
  }
}

// Transition
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.3s ease;

  .cart-drawer__panel {
    transition: transform 0.4s cubic-bezier(0.2, 0.65, 0.2, 1);
  }
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;

  .cart-drawer__panel {
    transform: translateX(100%);
  }
}

.drawer-enter-to,
.drawer-leave-from {
  opacity: 1;

  .cart-drawer__panel {
    transform: translateX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .drawer-enter-active,
  .drawer-leave-active {
    transition: opacity 0.15s ease;

    .cart-drawer__panel {
      transition: none;
    }
  }

  .cart-drawer__shipping-fill {
    transition: none;
  }

  .cart-drawer__close,
  .cart-drawer__qty-btn,
  .cart-drawer__item-remove,
  .cart-drawer__checkout-btn,
  .cart-drawer__empty-cta {
    transition: none;
  }
}
</style>
