<script setup lang="ts">
defineProps<{
  items: Array<{ label: string; path?: string }>
}>()
</script>

<template>
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <ol class="breadcrumb__list">
      <li
        v-for="(item, index) in items"
        :key="index"
        class="breadcrumb__item"
      >
        <NuxtLink
          v-if="item.path && index < items.length - 1"
          :to="item.path"
          class="breadcrumb__link"
        >
          {{ item.label }}
        </NuxtLink>
        <span
          v-else
          class="breadcrumb__current"
          :aria-current="index === items.length - 1 ? 'page' : undefined"
        >
          {{ item.label }}
        </span>
        <span
          v-if="index < items.length - 1"
          class="breadcrumb__sep"
          aria-hidden="true"
        >
          &gt;
        </span>
      </li>
    </ol>
  </nav>
</template>

<style scoped lang="scss">
.breadcrumb__list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0;
  list-style: none;
  margin: 0;
  padding: 0;
}

.breadcrumb__item {
  display: flex;
  align-items: center;
}

%breadcrumb-base {
  font-family: 'Jost', sans-serif;
  font-size: 11px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  line-height: 1;
}

.breadcrumb__link {
  @extend %breadcrumb-base;
  color: rgba(255, 255, 255, 0.35);
  text-decoration: none;
  transition: color 0.15s ease;

  &:hover {
    color: rgba(255, 255, 255, 0.7);
  }
}

.breadcrumb__current {
  @extend %breadcrumb-base;
  color: var(--ink);
}

.breadcrumb__sep {
  @extend %breadcrumb-base;
  color: rgba(255, 255, 255, 0.2);
  margin: 0 8px;
  font-size: 9px;
}
</style>
