<template>
  <Teleport to="body">
    <Transition name="menu">
      <div
        v-if="uiStore.mobileMenuOpen"
        class="mobile-menu-wrapper"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <!-- Overlay -->
        <div
          class="mobile-menu__overlay"
          aria-hidden="true"
          @click="uiStore.closeMobileMenu()"
        />

        <!-- Panel -->
        <div class="mobile-menu__panel">

          <!-- Header -->
          <div class="mobile-menu__header">
            <NuxtLink
              to="/"
              class="mobile-menu__logo"
              aria-label="NOCTÉ — Home"
              @click="uiStore.closeMobileMenu()"
            >
              NOCTÉ
            </NuxtLink>
            <button
              class="mobile-menu__close"
              type="button"
              aria-label="Close navigation menu"
              @click="uiStore.closeMobileMenu()"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <line x1="1" y1="1" x2="13" y2="13" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                <line x1="13" y1="1" x2="1" y2="13" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
              </svg>
            </button>
          </div>

          <!-- Nav links -->
          <nav class="mobile-menu__nav" aria-label="Mobile navigation">
            <ul class="mobile-menu__list" role="list">
              <li
                v-for="item in navItems"
                :key="item.path"
                class="mobile-menu__item"
              >
                <NuxtLink
                  :to="item.path"
                  class="mobile-menu__link"
                  :aria-current="isActive(item.path) ? 'page' : undefined"
                  @click="uiStore.closeMobileMenu()"
                >
                  {{ item.label }}
                </NuxtLink>
              </li>
            </ul>
          </nav>

          <!-- Account link at bottom -->
          <div class="mobile-menu__footer">
            <NuxtLink
              to="/account"
              class="mobile-menu__account-link"
              @click="uiStore.closeMobileMenu()"
            >
              <svg
                width="14"
                height="14"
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
              My Account
            </NuxtLink>
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const uiStore = useUiStore()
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

// Close on route change
watch(() => route.path, () => {
  uiStore.closeMobileMenu()
})

// Lock body scroll when open
watch(() => uiStore.mobileMenuOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

// Close on Escape
onMounted(() => {
  if (import.meta.client) {
    document.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  if (import.meta.client) {
    document.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
  }
})

function handleKeydown(e: KeyboardEvent): void {
  if (e.key === 'Escape' && uiStore.mobileMenuOpen) {
    uiStore.closeMobileMenu()
  }
}
</script>

<style scoped lang="scss">
.mobile-menu-wrapper {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
}

// Overlay
.mobile-menu__overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
}

// Panel
.mobile-menu__panel {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: min(82vw, 360px);
  height: 100%;
  background: var(--bg2);
  border-right: 1px solid var(--line);
  overflow-y: auto;
  overscroll-behavior: contain;
}

// Header
.mobile-menu__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
  padding: 0 24px;
  border-bottom: 1px solid var(--line);
  flex-shrink: 0;
}

.mobile-menu__logo {
  font-family: 'Cormorant Garamond', serif;
  font-size: 17px;
  font-weight: 500;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--ink);
  text-decoration: none;

  &:focus-visible {
    outline: 1px solid var(--gold);
    outline-offset: 4px;
  }
}

.mobile-menu__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--muted);
  transition: color 0.2s ease;

  &:hover {
    color: var(--ink);
  }

  &:focus-visible {
    outline: 1px solid var(--gold);
    outline-offset: 2px;
    border-radius: 4px;
  }
}

// Nav list
.mobile-menu__nav {
  flex: 1;
  padding: 8px 0;
}

.mobile-menu__list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.mobile-menu__item {
  border-bottom: 1px solid var(--line);
}

.mobile-menu__link {
  display: block;
  padding: 16px 24px;
  font-family: 'Jost', sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
  text-decoration: none;
  transition: color 0.2s ease, background 0.2s ease;

  &:hover {
    color: var(--ink);
    background: rgba(200, 168, 107, 0.04);
  }

  &.router-link-active,
  &[aria-current='page'] {
    color: var(--gold-soft);
  }

  &:focus-visible {
    outline: 1px solid var(--gold);
    outline-offset: -2px;
  }
}

// Account footer
.mobile-menu__footer {
  padding: 24px;
  border-top: 1px solid var(--line);
  flex-shrink: 0;
}

.mobile-menu__account-link {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Jost', sans-serif;
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: var(--ink);
  }

  &:focus-visible {
    outline: 1px solid var(--gold);
    outline-offset: 4px;
    border-radius: 2px;
  }
}

// Transition
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.3s ease;

  .mobile-menu__panel {
    transition: transform 0.4s cubic-bezier(0.2, 0.65, 0.2, 1);
  }
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;

  .mobile-menu__panel {
    transform: translateX(-100%);
  }
}

.menu-enter-to,
.menu-leave-from {
  opacity: 1;

  .mobile-menu__panel {
    transform: translateX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .menu-enter-active,
  .menu-leave-active {
    transition: opacity 0.15s ease;

    .mobile-menu__panel {
      transition: none;
    }
  }
}
</style>
