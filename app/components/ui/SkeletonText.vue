<script setup lang="ts">
const props = withDefaults(defineProps<{
  width?: string
  height?: string
}>(), {
  width: '100%',
  height: '14px',
})

const style = computed(() => ({
  width: props.width,
  height: props.height,
}))
</script>

<template>
  <span class="skeleton-text" :style="style" />
</template>

<style scoped lang="scss">
@keyframes shimmer-sweep {
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
}

.skeleton-text {
  display: inline-block;
  border-radius: 2px;
  background-color: var(--bg3);
  background-image: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.04) 40%,
    rgba(255, 255, 255, 0.08) 50%,
    rgba(255, 255, 255, 0.04) 60%,
    transparent 100%
  );
  background-size: 200% 100%;
  animation: shimmer-sweep 1.6s ease-in-out infinite;
}
</style>
