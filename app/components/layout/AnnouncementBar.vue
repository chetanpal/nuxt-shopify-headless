<template>
  <div
    v-if="visible"
    class="announcement-bar"
    role="region"
    aria-label="Announcement"
  >
    <p class="announcement-bar__text">{{ siteConfig.announcement }}</p>
    <button
      class="announcement-bar__close"
      type="button"
      aria-label="Close announcement"
      @click="visible = false"
    >
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <line x1="1" y1="1" x2="9" y2="9" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
        <line x1="9" y1="1" x2="1" y2="9" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { siteConfig } from '~/config/site'

const visible = ref(true)
</script>

<style scoped lang="scss">
.announcement-bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 38px;
  padding: 0 48px;
  background: linear-gradient(90deg, rgba(200, 168, 107, 0.12), rgba(200, 168, 107, 0.06));
  border-bottom: 1px solid rgba(200, 168, 107, 0.15);

  &__text {
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 400;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--gold-soft);
    margin: 0;
    text-align: center;
    line-height: 1;
  }

  &__close {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    background: none;
    border: none;
    cursor: pointer;
    color: var(--gold-soft);
    padding: 0;
    opacity: 0.7;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 1;
    }

    &:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 2px;
      border-radius: 2px;
    }
  }
}
</style>
