<script setup lang="ts">
const { setCollectionMeta } = useSeo()
setCollectionMeta('All Collections', 'Browse our complete range of luxury night skincare.')

const { getCollections } = useProducts()

const { data: collections } = await useAsyncData('collections', () => getCollections())
</script>

<template>
  <div class="collections-page">
    <div class="collections-page__container">
      <h1 class="collections-page__title">Collections</h1>
      <p class="collections-page__subtitle">Browse our complete range of luxury night skincare.</p>
      <div class="collections-page__grid">
        <NuxtLink
          v-for="col in collections"
          :key="col.id"
          :to="`/collections/${col.handle}`"
          class="collections-page__card"
        >
          <div class="collections-page__card-image">
            <img
              v-if="col.image"
              :src="shopifyImageUrl(col.image.url, 600)"
              :alt="col.image.altText || col.title"
            />
            <div v-else class="collections-page__placeholder">
              <BottleRender tint="#C8A86B" />
            </div>
          </div>
          <h2 class="collections-page__card-title">{{ col.title }}</h2>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.collections-page {
  padding: 48px 0 80px;

  &__container {
    max-width: var(--max-w);
    margin: 0 auto;
    padding: 0 var(--pad);
  }

  &__title {
    font-family: var(--font-display);
    font-size: clamp(36px, 5vw, 52px);
    font-weight: 300;
    color: var(--ink);
    text-align: center;
    margin-bottom: 12px;
  }

  &__subtitle {
    font-family: var(--font-body);
    font-size: 15px;
    color: var(--muted);
    text-align: center;
    margin-bottom: 48px;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
  }

  &__card {
    text-decoration: none;
    border: 1px solid var(--line);
    transition: border-color 0.3s ease;

    &:hover {
      border-color: rgba(200, 168, 107, 0.4);
    }
  }

  &__card-image {
    aspect-ratio: 4 / 3;
    background: var(--plate);
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__placeholder {
    width: 100%;
    height: 100%;
  }

  &__card-title {
    font-family: var(--font-display);
    font-size: 24px;
    font-weight: 400;
    color: var(--ink);
    padding: 16px;
    text-align: center;
  }
}
</style>
