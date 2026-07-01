<script setup lang="ts">
defineProps<{
  hasNextPage: boolean
  loading?: boolean
}>()

const emit = defineEmits<{
  loadMore: []
}>()
</script>

<template>
  <div v-if="hasNextPage" class="pagination">
    <button class="pagination__btn" :disabled="loading" @click="emit('loadMore')">
      <template v-if="loading">Loading...</template>
      <template v-else>Load More</template>
    </button>
  </div>
</template>

<style scoped lang="scss">
.pagination {
  display: flex;
  justify-content: center;
  padding: 48px 0 16px;

  &__btn {
    padding: 14px 48px;
    background: transparent;
    border: 1px solid var(--line2);
    color: var(--ink);
    font-family: var(--font-body);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    cursor: pointer;
    transition: border-color 0.2s ease, background 0.2s ease;

    &:hover:not(:disabled) {
      border-color: var(--gold);
      background: rgba(200, 168, 107, 0.06);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
}
</style>
