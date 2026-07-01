<script setup lang="ts">
import { siteConfig } from '~/config/site'

const testimonials = siteConfig.testimonials
</script>

<template>
  <section class="testimonials">
    <div class="testimonials__container">
      <header class="testimonials__header">
        <h2 class="testimonials__title">What Our Clients Say</h2>
      </header>

      <div class="testimonials__grid">
        <article
          v-for="(t, i) in testimonials"
          :key="i"
          class="testimonials__card"
        >
          <div class="testimonials__stars" aria-label="5 out of 5 stars">
            <span v-for="n in t.rating" :key="n" aria-hidden="true">★</span>
          </div>
          <blockquote class="testimonials__quote">
            "{{ t.text }}"
          </blockquote>
          <footer class="testimonials__meta">
            <span class="testimonials__author">{{ t.name }}</span>
            <span class="testimonials__product">{{ t.product }}</span>
          </footer>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.testimonials {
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
    gap: 20px;

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
    }
  }

  &__card {
    background: var(--bg3, #131210);
    border: 1px solid var(--line, rgba(242, 237, 227, 0.1));
    padding: 32px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    transition: border-color 0.25s ease;

    &:hover {
      border-color: var(--line2, rgba(242, 237, 227, 0.18));
    }
  }

  &__stars {
    display: flex;
    gap: 3px;
    font-size: 14px;
    color: var(--gold);
    letter-spacing: 0.05em;
  }

  &__quote {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 18px;
    font-weight: 300;
    color: var(--ink);
    line-height: 1.55;
    margin: 0;
    flex: 1;
  }

  &__meta {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: auto;
  }

  &__author {
    font-family: 'Jost', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: var(--gold);
    text-transform: uppercase;
  }

  &__product {
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 300;
    color: var(--muted);
  }
}
</style>
