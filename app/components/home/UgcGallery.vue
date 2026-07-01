<script setup lang="ts">
const TILE_COUNT = 6

const tiles = Array.from({ length: TILE_COUNT }, (_, i) => ({ id: i + 1 }))
</script>

<template>
  <section class="ugc">
    <div class="ugc__header">
      <h2 class="ugc__title">#NocteRitual</h2>
      <p class="ugc__subtitle">Share your night-time ritual</p>
    </div>

    <div class="ugc__grid" aria-label="User gallery">
      <div
        v-for="tile in tiles"
        :key="tile.id"
        class="ugc__tile"
        :aria-label="`Gallery image ${tile.id}`"
      >
        <svg
          class="ugc__icon"
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" stroke-width="1.5" />
          <circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="1.5" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      </div>
    </div>

    <div class="ugc__cta-wrap">
      <a
        href="https://instagram.com/nocte"
        target="_blank"
        rel="noopener noreferrer"
        class="ugc__cta"
        aria-label="Follow NOCTE on Instagram"
      >
        Follow @nocte
        <span aria-hidden="true">→</span>
      </a>
    </div>
  </section>
</template>

<style scoped lang="scss">
.ugc {
  padding: 80px 0;

  &__header {
    max-width: var(--max-w, 1520px);
    margin: 0 auto;
    padding: 0 var(--pad, clamp(16px, 4vw, 48px));
    text-align: center;
    margin-bottom: 36px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(32px, 4vw, 44px);
    font-weight: 300;
    color: var(--ink);
    margin: 0;
  }

  &__subtitle {
    font-family: 'Jost', sans-serif;
    font-size: 14px;
    font-weight: 300;
    color: var(--muted);
    margin: 0;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 4px;

    @media (max-width: 900px) {
      grid-template-columns: repeat(3, 1fr);
    }

    @media (max-width: 480px) {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  &__tile {
    aspect-ratio: 1 / 1;
    background: var(--bg3, #131210);
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid transparent;
    transition: border-color 0.25s ease;
    cursor: pointer;

    &:hover {
      border-color: color-mix(in srgb, var(--gold) 35%, transparent);

      .ugc__icon {
        color: var(--gold-soft, #E4CE9C);
      }
    }
  }

  &__icon {
    color: var(--line2, rgba(242, 237, 227, 0.18));
    transition: color 0.25s ease;
  }

  &__cta-wrap {
    max-width: var(--max-w, 1520px);
    margin: 0 auto;
    padding: 0 var(--pad, clamp(16px, 4vw, 48px));
    text-align: center;
    margin-top: 32px;
  }

  &__cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: var(--gold);
    text-decoration: none;
    transition: color 0.2s ease, gap 0.2s ease;

    &:hover {
      color: var(--gold-soft);
      gap: 14px;
    }
  }
}
</style>
