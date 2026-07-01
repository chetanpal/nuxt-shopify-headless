<script setup lang="ts">
import { siteConfig } from '~/config/site'

const badges = siteConfig.trustBadges
</script>

<template>
  <div class="marquee" aria-label="Trust badges">
    <div class="marquee__track">
      <ul class="marquee__list" aria-hidden="false">
        <li
          v-for="(badge, i) in badges"
          :key="`a-${i}`"
          class="marquee__item"
        >
          <span class="marquee__sep" aria-hidden="true">◆</span>
          {{ badge }}
        </li>
      </ul>
      <!-- Duplicate for seamless loop -->
      <ul class="marquee__list" aria-hidden="true">
        <li
          v-for="(badge, i) in badges"
          :key="`b-${i}`"
          class="marquee__item"
        >
          <span class="marquee__sep" aria-hidden="true">◆</span>
          {{ badge }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
.marquee {
  overflow: hidden;
  border-top: 1px solid var(--line, rgba(242, 237, 227, 0.1));
  border-bottom: 1px solid var(--line, rgba(242, 237, 227, 0.1));
  padding: 14px 0;
  background: transparent;

  &:hover .marquee__track {
    animation-play-state: paused;
  }

  &__track {
    display: flex;
    width: max-content;
    animation: nc-marquee 30s linear infinite;
  }

  &__list {
    display: flex;
    align-items: center;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 14px;
    font-family: 'Jost', sans-serif;
    font-size: 10px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.22em;
    color: var(--muted, #9C948A);
    white-space: nowrap;
    padding-right: 14px;
  }

  &__sep {
    font-size: 6px;
    color: var(--gold, #C8A86B);
    flex-shrink: 0;
  }
}

@keyframes nc-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
  .marquee__track {
    animation: none;
  }
}
</style>
