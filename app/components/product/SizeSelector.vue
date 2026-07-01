<script setup lang="ts">
import type { ProductVariant } from '~/types/product'

const props = defineProps<{
  variants: ProductVariant[]
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="sizes">
    <button
      v-for="variant in variants"
      :key="variant.id"
      class="sizes__chip"
      :class="{
        'sizes__chip--active': variant.id === modelValue,
        'sizes__chip--disabled': !variant.available,
      }"
      :disabled="!variant.available"
      @click="emit('update:modelValue', variant.id)"
    >
      {{ variant.title }}
    </button>
  </div>
</template>

<style scoped lang="scss">
.sizes {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;

  &__chip {
    padding: 10px 20px;
    background: transparent;
    border: 1px solid var(--line2);
    color: var(--ink);
    font-family: var(--font-body);
    font-size: 12px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    transition: border-color 0.2s ease, background 0.2s ease;

    &:hover:not(:disabled) {
      border-color: var(--gold);
    }

    &--active {
      border-color: var(--gold);
      background: rgba(200, 168, 107, 0.1);
    }

    &--disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }
  }
}
</style>
