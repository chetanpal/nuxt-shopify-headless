<script setup lang="ts">
const { showBanner, accept, decline } = useCookieConsent()
</script>

<template>
  <Transition name="cookie-slide">
    <div v-if="showBanner" class="cookie-banner" role="dialog" aria-label="Cookie consent">
      <div class="cookie-banner__inner">
        <p class="cookie-banner__text">
          We use cookies to enhance your experience. By continuing, you agree to our
          <NuxtLink to="/cookie-policy" class="cookie-banner__link">cookie policy</NuxtLink>.
        </p>
        <div class="cookie-banner__actions">
          <button class="cookie-banner__btn cookie-banner__btn--accept" @click="accept">
            Accept
          </button>
          <button class="cookie-banner__btn cookie-banner__btn--decline" @click="decline">
            Decline
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.cookie-banner {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 9998;
  background: var(--bg3);
  border-top: 1px solid var(--line);
  padding: 16px var(--pad);
}

.cookie-banner__inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.cookie-banner__text {
  font-family: 'Jost', sans-serif;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.55);
  margin: 0;
  flex: 1;
  min-width: 220px;
}

.cookie-banner__link {
  color: var(--gold-soft);
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    color: var(--gold);
  }
}

.cookie-banner__actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.cookie-banner__btn {
  font-family: 'Jost', sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  padding: 9px 20px;
  border-radius: 2px;
  transition:
    background 0.15s ease,
    color 0.15s ease,
    opacity 0.15s ease;

  &--accept {
    background: var(--gold);
    color: #0d0d0b;
    border: 1px solid var(--gold);

    &:hover {
      opacity: 0.88;
    }
  }

  &--decline {
    background: transparent;
    color: rgba(255, 255, 255, 0.5);
    border: 1px solid var(--line);

    &:hover {
      color: var(--ink);
      border-color: rgba(255, 255, 255, 0.25);
    }
  }
}

// Slide-up transition
.cookie-slide-enter-active,
.cookie-slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
}

.cookie-slide-enter-from,
.cookie-slide-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
