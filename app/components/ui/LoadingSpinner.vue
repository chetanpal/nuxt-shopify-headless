<script setup lang="ts">
const props = withDefaults(defineProps<{
  size?: number
}>(), {
  size: 24,
})

const style = computed(() => ({
  width:  `${props.size}px`,
  height: `${props.size}px`,
}))
</script>

<template>
  <span class="loading-spinner" :style="style" aria-label="Loading" role="status" />
</template>

<style scoped lang="scss">
@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-spinner {
  display: inline-block;
  flex-shrink: 0;
  border-radius: 50%;
  border: 2px solid var(--line);
  border-top-color: var(--gold);
  animation: spin 0.7s linear infinite;
}
</style>
