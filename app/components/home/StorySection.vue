<script setup lang="ts">
const stats = [
  { value: '98%', label: 'saw smoother skin after 4 weeks' },
  { value: '12', label: 'active ingredients per formula' },
  { value: '8wk', label: 'clinical trial proven results' },
]
</script>

<template>
  <section class="story">
    <div class="story__container">
      <header class="story__header">
        <h2 class="story__title">The Science of Night</h2>
        <p class="story__body">
          While you sleep, your skin enters its peak repair cycle — cellular turnover accelerates,
          collagen synthesis increases, and absorption of actives reaches its highest potential.
          NOCTE formulas are engineered to work in harmony with this biological rhythm, delivering
          potent concentrations exactly when your skin is most receptive.
        </p>
      </header>

      <div class="story__stats">
        <div
          v-for="stat in stats"
          :key="stat.value"
          class="story__stat"
        >
          <span class="story__stat-value">{{ stat.value }}</span>
          <span class="story__stat-label">{{ stat.label }}</span>
        </div>
      </div>

      <div class="story__footer">
        <NuxtLink to="/pages/about" class="story__link">
          Our Story
          <span class="story__link-arrow" aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.story {
  padding: 80px 0;

  &__container {
    max-width: var(--max-w, 1520px);
    margin: 0 auto;
    padding: 0 var(--pad, clamp(16px, 4vw, 48px));
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 56px;
  }

  &__header {
    max-width: 640px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    align-items: center;
  }

  &__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(36px, 5vw, 52px);
    font-weight: 300;
    color: var(--ink);
    margin: 0;
    line-height: 1.1;
  }

  &__body {
    font-family: 'Jost', sans-serif;
    font-size: 15px;
    font-weight: 300;
    color: var(--muted);
    line-height: 1.7;
    margin: 0;
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 40px;
    width: 100%;
    max-width: 800px;

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
      gap: 28px;
    }
  }

  &__stat {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  &__stat-value {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(40px, 5vw, 56px);
    font-weight: 300;
    color: var(--gold);
    line-height: 1;
  }

  &__stat-label {
    font-family: 'Jost', sans-serif;
    font-size: 13px;
    font-weight: 300;
    color: var(--muted);
    line-height: 1.5;
    max-width: 160px;
  }

  &__footer {
    display: flex;
    justify-content: center;
  }

  &__link {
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

  &__link-arrow {
    transition: transform 0.2s ease;
  }

  &__link:hover &__link-arrow {
    transform: translateX(4px);
  }
}
</style>
