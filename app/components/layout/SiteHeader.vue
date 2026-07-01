<template>
  <header class="site-header" role="banner">
    <div class="site-header__inner">

      <!-- Hamburger (mobile only) -->
      <button
        class="site-header__hamburger"
        type="button"
        aria-label="Open navigation menu"
        aria-expanded="false"
        @click="uiStore.openMobileMenu()"
      >
        <span class="site-header__hamburger-line" aria-hidden="true" />
        <span class="site-header__hamburger-line" aria-hidden="true" />
        <span class="site-header__hamburger-line" aria-hidden="true" />
      </button>

      <!-- Logo -->
      <NuxtLink to="/" class="site-header__logo" aria-label="NOCTÉ — Home">
        NOCTÉ
      </NuxtLink>

      <!-- Desktop nav -->
      <nav class="site-header__nav" aria-label="Main navigation">
        <ul class="site-header__nav-list" role="list">
          <li
            v-for="item in navItems"
            :key="item.path"
            class="site-header__nav-item"
          >
            <NuxtLink
              :to="item.path"
              class="site-header__nav-link"
              :aria-current="isActive(item.path) ? 'page' : undefined"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Right icons -->
      <div class="site-header__icons" role="group" aria-label="Site actions">

        <!-- Search -->
        <button
          class="site-header__icon-btn"
          type="button"
          aria-label="Open search"
          @click="uiStore.openSearch()"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" stroke-width="1.25" />
            <line x1="11.5" y1="11.5" x2="16" y2="16" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
          </svg>
        </button>

        <!-- Account -->
        <NuxtLink
          to="/account"
          class="site-header__icon-btn"
          aria-label="Account"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="9" cy="6" r="3.25" stroke="currentColor" stroke-width="1.25" />
            <path
              d="M2 16c0-3.314 3.134-6 7-6s7 2.686 7 6"
              stroke="currentColor"
              stroke-width="1.25"
              stroke-linecap="round"
            />
          </svg>
        </NuxtLink>

        <!-- Bag -->
        <button
          class="site-header__icon-btn site-header__bag-btn"
          type="button"
          :aria-label="`Shopping bag — ${cartStore.totalQuantity} item${cartStore.totalQuantity === 1 ? '' : 's'}`"
          @click="uiStore.openCartDrawer()"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M5.5 6V5a3.5 3.5 0 0 1 7 0v1"
              stroke="currentColor"
              stroke-width="1.25"
              stroke-linecap="round"
            />
            <rect
              x="2"
              y="6"
              width="14"
              height="10"
              rx="1.5"
              stroke="currentColor"
              stroke-width="1.25"
            />
          </svg>
          <ClientOnly>
            <span
              v-if="cartStore.totalQuantity > 0"
              class="site-header__bag-count"
              aria-hidden="true"
            >
              {{ cartStore.totalQuantity }}
            </span>
          </ClientOnly>
        </button>

      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useUiStore } from '~/stores/ui'
import { useCartStore } from '~/stores/cart'

const uiStore = useUiStore()
const cartStore = useCartStore()
const route = useRoute()

const { getCollections } = useProducts()
const { data: shopCollections } = await useAsyncData('header-nav', () => getCollections())

const navItems = computed(() => {
  const cols = (shopCollections.value ?? [])
    .filter(c => c.handle !== 'frontpage')
    .slice(0, 5)
    .map(c => ({ label: c.title, path: `/collections/${c.handle}` }))
  return [{ label: 'Shop All', path: '/collections/all' }, ...cols]
})

function isActive(path: string): boolean {
  return route.path === path
}
</script>

<style scoped lang="scss">
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  height: var(--header-h, 70px);
  background: rgba(12, 11, 10, 0.74);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--line);

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
    max-width: var(--max-w, 1520px);
    margin: 0 auto;
    padding: 0 var(--pad, clamp(16px, 4vw, 48px));
    gap: 24px;
  }

  // --- Logo ---
  &__logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 18px;
    font-weight: 500;
    letter-spacing: 0.34em;
    text-transform: uppercase;
    color: var(--ink);
    text-decoration: none;
    white-space: nowrap;
    flex-shrink: 0;
    transition: color 0.2s ease;

    &:hover {
      color: var(--gold-soft);
    }

    &:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 4px;
    }
  }

  // --- Desktop nav ---
  &__nav {
    display: none;
    flex: 1;

    @media (min-width: 768px) {
      display: flex;
      align-items: center;
    }
  }

  &__nav-list {
    display: flex;
    align-items: center;
    gap: 32px;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  &__nav-link {
    position: relative;
    font-family: 'Jost', sans-serif;
    font-size: 10.5px;
    font-weight: 400;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
    text-decoration: none;
    padding-bottom: 2px;
    transition: color 0.2s ease;

    // Underline animation
    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -1px;
      width: 100%;
      height: 1px;
      background: var(--gold);
      transform: scaleX(0);
      transform-origin: left center;
      transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    }

    &:hover,
    &.router-link-active {
      color: var(--ink);

      &::after {
        transform: scaleX(1);
      }
    }

    &[aria-current='page'] {
      color: var(--ink);

      &::after {
        transform: scaleX(1);
      }
    }

    &:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 4px;
    }
  }

  // --- Icons ---
  &__icons {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
  }

  &__icon-btn {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    background: none;
    border: none;
    cursor: pointer;
    color: var(--muted);
    text-decoration: none;
    transition: color 0.2s ease;
    border-radius: 4px;

    &:hover {
      color: var(--ink);
    }

    &:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 2px;
    }
  }

  &__bag-btn {
    // extends __icon-btn
  }

  &__bag-count {
    position: absolute;
    top: 5px;
    right: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    background: var(--gold);
    color: #0c0b0a;
    border-radius: 50%;
    font-family: 'Jost', sans-serif;
    font-size: 8px;
    font-weight: 600;
    line-height: 1;
    letter-spacing: 0;
  }

  // --- Hamburger (mobile only) ---
  &__hamburger {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 38px;
    height: 38px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px 0;
    flex-shrink: 0;

    @media (min-width: 768px) {
      display: none;
    }

    &:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 2px;
      border-radius: 4px;
    }
  }

  &__hamburger-line {
    display: block;
    width: 22px;
    height: 1px;
    background: var(--ink);
    transition: background 0.2s ease;
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-header__nav-link::after {
    transition: none;
  }

  .site-header__logo,
  .site-header__nav-link,
  .site-header__icon-btn,
  .site-header__hamburger-line {
    transition: none;
  }
}
</style>
