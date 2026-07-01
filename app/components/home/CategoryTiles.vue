<script setup lang="ts">
const { getCollections } = useProducts()

const { data: collections } = await useAsyncData('home-collections', () => getCollections())

const tiles = computed(() =>
  (collections.value ?? [])
    .filter(c => c.handle !== 'frontpage')
    .map(c => ({
      handle: c.handle,
      label: c.title,
      image: c.image,
    }))
)
</script>

<template>
  <section v-if="tiles.length" class="categories">
    <div class="categories__container">
      <header class="categories__header">
        <h2 class="categories__title">Shop by Category</h2>
      </header>

      <div class="categories__grid">
        <NuxtLink
          v-for="tile in tiles"
          :key="tile.handle"
          :to="`/collections/${tile.handle}`"
          class="categories__tile"
          :aria-label="`Shop ${tile.label}`"
        >
          <div class="categories__visual">
            <img
              v-if="tile.image"
              :src="tile.image.url"
              :alt="tile.image.altText || tile.label"
              class="categories__img"
              loading="lazy"
            />
            <div v-else class="categories__bottle-wrap">
              <BottleRender tint="#C8A86B" vol="30 ML" />
            </div>
          </div>
          <span class="categories__label">{{ tile.label }}</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.categories {
  padding: 80px 0;

  &__container {
    max-width: var(--max-w, 1520px);
    margin: 0 auto;
    padding: 0 var(--pad, clamp(16px, 4vw, 48px));
  }

  &__header {
    text-align: center;
    margin-bottom: 48px;
  }

  &__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(32px, 4vw, 44px);
    font-weight: 300;
    color: var(--ink);
    margin: 0;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;

    @media (max-width: 900px) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 480px) {
      grid-template-columns: 1fr;
    }
  }

  &__tile {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0;
    aspect-ratio: 4 / 3;
    background: var(--bg3, #131210);
    border: 1px solid var(--line, rgba(242, 237, 227, 0.1));
    text-decoration: none;
    transition: border-color 0.25s ease;
    overflow: hidden;
    position: relative;

    &:hover {
      border-color: color-mix(in srgb, var(--gold) 30%, transparent);
    }
  }

  &__visual {
    flex: 1;
    width: 100%;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  &__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s cubic-bezier(0.2, 0.65, 0.2, 1);
  }

  &__tile:hover &__img {
    transform: scale(1.06);
  }

  &__bottle-wrap {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 0;
    padding: 24px;
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  &__tile:hover &__bottle-wrap {
    transform: translateY(-6px) scale(1.05);
  }

  &__label {
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: var(--muted);
    text-align: center;
    flex-shrink: 0;
    padding: 14px 24px;
    width: 100%;
    background: var(--bg3, #131210);
  }
}

@media (prefers-reduced-motion: reduce) {
  .categories__tile:hover .categories__img,
  .categories__tile:hover .categories__bottle-wrap {
    transform: none;
  }
}
</style>
