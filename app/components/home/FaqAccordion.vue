<script setup lang="ts">
import { siteConfig } from '~/config/site'

const faqs = siteConfig.faq
const openIndex = ref<number | null>(null)

function toggle(i: number) {
  openIndex.value = openIndex.value === i ? null : i
}
</script>

<template>
  <section class="faq">
    <div class="faq__container">
      <header class="faq__header">
        <h2 class="faq__title">Frequently Asked Questions</h2>
      </header>

      <dl class="faq__list">
        <div
          v-for="(item, i) in faqs"
          :key="i"
          class="faq__item"
          :class="{ 'faq__item--open': openIndex === i }"
        >
          <dt>
            <button
              class="faq__question"
              :aria-expanded="openIndex === i"
              :aria-controls="`faq-answer-${i}`"
              @click="toggle(i)"
            >
              <span>{{ item.question }}</span>
              <span class="faq__icon" aria-hidden="true">
                {{ openIndex === i ? '−' : '+' }}
              </span>
            </button>
          </dt>
          <dd
            :id="`faq-answer-${i}`"
            class="faq__answer"
            :class="{ 'faq__answer--open': openIndex === i }"
          >
            <div class="faq__answer-inner">
              {{ item.answer }}
            </div>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped lang="scss">
.faq {
  padding: 80px 0;

  &__container {
    max-width: var(--max-w, 1520px);
    margin: 0 auto;
    padding: 0 var(--pad, clamp(16px, 4vw, 48px));
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__header {
    text-align: center;
    margin-bottom: 48px;
    width: 100%;
  }

  &__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(32px, 4vw, 44px);
    font-weight: 300;
    color: var(--ink);
    margin: 0;
  }

  &__list {
    width: 100%;
    max-width: 720px;
    margin: 0;
    padding: 0;
  }

  &__item {
    border-bottom: 1px solid var(--line, rgba(242, 237, 227, 0.1));

    &:first-child {
      border-top: 1px solid var(--line, rgba(242, 237, 227, 0.1));
    }
  }

  &__question {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 22px 0;
    background: none;
    border: none;
    cursor: pointer;
    text-align: left;
    gap: 16px;
    color: var(--ink);
    font-family: 'Jost', sans-serif;
    font-size: 15px;
    font-weight: 400;
    line-height: 1.5;
    transition: color 0.2s ease;

    &:hover {
      color: var(--gold-soft);
    }
  }

  &__icon {
    flex-shrink: 0;
    font-size: 20px;
    font-weight: 300;
    color: var(--gold);
    line-height: 1;
    width: 20px;
    text-align: center;
    transition: transform 0.3s ease;
  }

  &__item--open &__icon {
    transform: rotate(0deg);
  }

  &__answer {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1);
    margin: 0;
    padding: 0;

    &--open {
      max-height: 400px;
    }
  }

  &__answer-inner {
    padding-bottom: 22px;
    font-family: 'Jost', sans-serif;
    font-size: 14px;
    font-weight: 300;
    color: var(--muted);
    line-height: 1.7;
  }
}

@media (prefers-reduced-motion: reduce) {
  .faq__answer {
    transition: none;
  }
}
</style>
