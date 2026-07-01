<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{
  products: Product[]
}>()
</script>

<template>
  <section v-if="products.length" class="related">
    <h2 class="related__title">Pairs Well With</h2>
    <div class="related__grid">
      <ProductCard v-for="product in products.slice(0, 4)" :key="product.id" :product="product" />
    </div>
  </section>
</template>

<style scoped lang="scss">
.related {
  padding: 80px 0;
  border-top: 1px solid var(--line);

  &__title {
    font-family: var(--font-display);
    font-size: clamp(28px, 3.5vw, 38px);
    font-weight: 300;
    color: var(--ink);
    text-align: center;
    margin-bottom: 40px;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(244px, 1fr));
    gap: 20px;
  }
}
</style>
