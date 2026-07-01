<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{
  product: Product | null
}>()

const cartStore = useCartStore()

const displayTitle = computed(() => props.product?.title ?? 'Featured Product')
const displayPrice = computed(() => props.product?.price ?? 0)
const displayCurrency = computed(() => props.product?.currencyCode ?? 'USD')
const displayTint = computed(() => props.product?.tint ?? '#C8A86B')
const displayActives = computed(() => props.product?.actives ?? null)
const displayDescription = computed(() =>
  props.product?.description ?? 'Discover our featured product.'
)

const activesArray = computed(() =>
  displayActives.value?.split('·').map((a: string) => a.trim()).filter(Boolean) ?? []
)

const formattedPrice = computed(() =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: displayCurrency.value,
    minimumFractionDigits: 0,
  }).format(displayPrice.value)
)

const firstVariantId = computed(() =>
  props.product?.variants?.[0]?.id ?? null
)

const adding = ref(false)

async function addToBag() {
  if (!firstVariantId.value || adding.value) return
  adding.value = true
  try {
    await cartStore.addItem(firstVariantId.value, 1)
  } finally {
    adding.value = false
  }
}
</script>

<template>
  <section class="spotlight">
    <div class="spotlight__container">
      <div class="spotlight__visual">
        <img
          v-if="product?.images?.length"
          :src="product.images[0].url"
          :alt="product.images[0].altText || displayTitle"
          :width="product.images[0].width"
          :height="product.images[0].height"
          class="spotlight__img"
          loading="lazy"
        />
        <BottleRender v-else :tint="displayTint" vol="50 ML" />
      </div>

      <div class="spotlight__content">
        <p class="spotlight__eyebrow">Night Formula</p>
        <h2 class="spotlight__title">{{ displayTitle }}</h2>

        <div class="spotlight__actives">
          <span
            v-for="active in activesArray"
            :key="active"
            class="spotlight__chip"
          >{{ active }}</span>
        </div>

        <p class="spotlight__description">{{ displayDescription }}</p>

        <div class="spotlight__price-row">
          <span class="spotlight__price">{{ formattedPrice }}</span>
          <span
            v-if="product?.compareAtPrice"
            class="spotlight__compare-at"
          >
            {{
              new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: displayCurrency,
                minimumFractionDigits: 0,
              }).format(product.compareAtPrice)
            }}
          </span>
        </div>

        <div class="spotlight__actions">
          <button
            class="spotlight__add-btn"
            :disabled="adding || !firstVariantId"
            :aria-busy="adding"
            @click="addToBag"
          >
            <span v-if="adding">Adding…</span>
            <span v-else>Add to Bag</span>
          </button>

          <NuxtLink
            v-if="product?.handle"
            :to="`/products/${product.handle}`"
            class="spotlight__details-link"
          >
            Full Details →
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.spotlight {
  background: var(--bg2, #100E0B);
  padding: 100px var(--pad, clamp(16px, 4vw, 48px));

  &__container {
    max-width: var(--max-w, 1520px);
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 80px;
  }

  &__visual {
    flex: 0 0 auto;
    width: clamp(240px, 30vw, 420px);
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

  &__content {
    flex: 1;
    max-width: 520px;
    display: flex;
    flex-direction: column;
    gap: 24px;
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
    font-size: clamp(40px, 5.5vw, 64px);
    font-weight: 300;
    color: var(--ink);
    line-height: 1.05;
    margin: 0;
  }

  &__actives {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  &__chip {
    display: inline-flex;
    align-items: center;
    padding: 5px 12px;
    border: 1px solid var(--line2, rgba(242, 237, 227, 0.18));
    font-family: 'Jost', sans-serif;
    font-size: 10px;
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted);
  }

  &__description {
    font-family: 'Jost', sans-serif;
    font-size: 15px;
    font-weight: 300;
    color: var(--muted);
    line-height: 1.7;
    margin: 0;
  }

  &__price-row {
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

  &__actions {
    display: flex;
    align-items: center;
    gap: 28px;
    flex-wrap: wrap;
  }

  &__add-btn {
    padding: 16px 40px;
    background: var(--gold);
    color: #0C0B0A;
    border: none;
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    cursor: pointer;
    transition: background 0.25s ease;

    &:hover:not(:disabled) {
      background: var(--gold-soft, #E4CE9C);
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  &__details-link {
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: var(--gold);
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: var(--gold-soft);
    }
  }
}

@media (max-width: 900px) {
  .spotlight {
    padding: 60px var(--pad, clamp(16px, 4vw, 48px));

    &__container {
      flex-direction: column;
      gap: 48px;
      text-align: center;
    }

    &__content {
      max-width: 100%;
      align-items: center;
    }

    &__visual {
      width: clamp(180px, 50vw, 280px);
    }
  }
}
</style>
