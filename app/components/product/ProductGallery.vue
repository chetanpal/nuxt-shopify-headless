<script setup lang="ts">
import type { ProductImage } from '~/types/product'

const props = defineProps<{
  images: ProductImage[]
  tint?: string | null
  title: string
}>()

const activeIndex = ref(0)
const activeImage = computed(() => props.images[activeIndex.value])
const hasThumbnails = computed(() => props.images.length > 1)
</script>

<template>
  <div class="gallery">
    <div class="gallery__main">
      <template v-if="images.length">
        <img
          :src="shopifyImageUrl(activeImage.url, 800)"
          :alt="activeImage.altText || title"
          :width="activeImage.width"
          :height="activeImage.height"
          class="gallery__image"
        />
      </template>
      <template v-else>
        <div class="gallery__bottle">
          <BottleRender :tint="tint || '#C8A86B'" vol="50 ML" />
        </div>
      </template>
    </div>
    <div v-if="hasThumbnails" class="gallery__thumbs">
      <button
        v-for="(img, i) in images"
        :key="img.url"
        class="gallery__thumb"
        :class="{ 'gallery__thumb--active': i === activeIndex }"
        :aria-label="`View image ${i + 1}`"
        @click="activeIndex = i"
      >
        <img :src="shopifyImageUrl(img.url, 120)" :alt="img.altText || `${title} ${i + 1}`" />
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.gallery {
  display: flex;
  flex-direction: column;
  gap: 12px;

  &__main {
    aspect-ratio: 4 / 5;
    background: var(--plate);
    border: 1px solid var(--line);
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__bottle {
    width: 100%;
    height: 100%;
  }

  &__thumbs {
    display: flex;
    gap: 8px;
    overflow-x: auto;
  }

  &__thumb {
    width: 64px;
    height: 64px;
    border: 1px solid var(--line);
    background: var(--plate);
    cursor: pointer;
    padding: 0;
    flex-shrink: 0;
    transition: border-color 0.2s ease;

    &--active,
    &:hover {
      border-color: var(--gold);
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
}
</style>
