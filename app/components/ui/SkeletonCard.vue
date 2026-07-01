<script setup lang="ts">
// No props — SkeletonCard mirrors ProductCard layout during loading
</script>

<template>
  <div class="skeleton-card">
    <div class="skeleton-card__image shimmer" />
    <div class="skeleton-card__meta">
      <div class="skeleton-card__title shimmer" />
      <div class="skeleton-card__price shimmer" />
    </div>
  </div>
</template>

<style scoped lang="scss">
@keyframes shimmer-sweep {
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
}

%shimmer-base {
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

.shimmer {
  @extend %shimmer-base;
}

.skeleton-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--line);
}

.skeleton-card__image {
  width: 100%;
  aspect-ratio: 3 / 4;
}

.skeleton-card__meta {
  padding: 12px 0 4px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.skeleton-card__title {
  height: 13px;
  width: 70%;
  border-radius: 2px;
}

.skeleton-card__price {
  height: 13px;
  width: 40%;
  border-radius: 2px;
}
</style>
