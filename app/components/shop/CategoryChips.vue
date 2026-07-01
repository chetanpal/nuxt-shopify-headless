<script setup lang="ts">
defineProps<{
  categories: { label: string; handle: string }[]
  active: string
}>()
</script>

<template>
  <div class="chips">
    <NuxtLink
      v-for="cat in categories"
      :key="cat.handle"
      :to="`/collections/${cat.handle}`"
      class="chips__item"
      :class="{ 'chips__item--active': cat.handle === active }"
    >
      {{ cat.label }}
    </NuxtLink>
  </div>
</template>

<style scoped lang="scss">
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  &__item {
    padding: 8px 18px;
    border: 1px solid var(--line2);
    font-family: var(--font-body);
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
    text-decoration: none;
    transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;

    &:hover {
      border-color: var(--gold);
      color: var(--ink);
    }

    &--active {
      border-color: var(--gold);
      color: var(--gold);
      background: rgba(200, 168, 107, 0.08);
    }
  }
}
</style>
