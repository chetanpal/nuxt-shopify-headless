<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{
  products: Product[]
}>()
</script>

<template>
  <section class="featured">
    <div class="featured__container">
      <header class="featured__header">
        <h2 class="featured__title">Bestsellers</h2>
        <p class="featured__subtitle">Discover our most-loved formulas</p>
      </header>

      <div class="featured__grid">
        <ProductCard
          v-for="p in products"
          :key="p.id"
          :product="p"
        />
      </div>

      <div class="featured__footer">
        <NuxtLink to="/collections/all" class="featured__view-all">
          View All
          <span class="featured__arrow" aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.featured {
  padding: 80px 0;

  &__container {
    max-width: var(--max-w, 1520px);
    margin: 0 auto;
    padding: 0 var(--pad, clamp(16px, 4vw, 48px));
  }

  &__header {
    text-align: center;
    margin-bottom: 48px;
  }

  &__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(32px, 4vw, 44px);
    font-weight: 300;
    color: var(--ink);
    margin: 0 0 12px;
  }

  &__subtitle {
    font-family: 'Jost', sans-serif;
    font-size: 14px;
    font-weight: 300;
    color: var(--muted);
    margin: 0;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(244px, 1fr));
    gap: 20px;
  }

  &__footer {
    margin-top: 48px;
    text-align: center;
  }

  &__view-all {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: var(--gold);
    text-decoration: none;
    transition: gap 0.2s ease, color 0.2s ease;

    &:hover {
      color: var(--gold-soft);
      gap: 14px;
    }
  }

  &__arrow {
    transition: transform 0.2s ease;
  }

  &__view-all:hover &__arrow {
    transform: translateX(4px);
  }
}
</style>
