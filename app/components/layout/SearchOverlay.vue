<template>
  <Teleport to="body">
    <Transition name="search">
      <div
        v-if="uiStore.searchOpen"
        class="search-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Search products"
      >
        <!-- Overlay -->
        <div
          class="search-overlay__backdrop"
          aria-hidden="true"
          @click="close"
        />

        <!-- Panel -->
        <div class="search-overlay__panel">

          <!-- Search input -->
          <div class="search-overlay__header">
            <div class="search-overlay__input-wrap">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                class="search-overlay__icon"
              >
                <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" stroke-width="1.25" />
                <line x1="11.5" y1="11.5" x2="16" y2="16" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
              </svg>
              <input
                ref="inputRef"
                v-model="inputValue"
                type="search"
                placeholder="Search products..."
                class="search-overlay__input"
                aria-label="Search products"
                autocomplete="off"
                @input="onInput"
                @keydown.enter.prevent="goToSearch"
                @keydown.escape="close"
              />
              <button
                v-if="inputValue"
                class="search-overlay__clear"
                type="button"
                aria-label="Clear search"
                @click="clearInput"
              >
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <line x1="1" y1="1" x2="13" y2="13" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                  <line x1="13" y1="1" x2="1" y2="13" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
                </svg>
              </button>
            </div>
            <button
              class="search-overlay__close"
              type="button"
              aria-label="Close search"
              @click="close"
            >
              Close
            </button>
          </div>

          <!-- Results -->
          <div class="search-overlay__body">

            <!-- Loading -->
            <div v-if="loading" class="search-overlay__loading">
              <LoadingSpinner />
            </div>

            <!-- Results list -->
            <template v-else-if="results.length">
              <p class="search-overlay__count">
                {{ totalCount }} result{{ totalCount !== 1 ? 's' : '' }}
              </p>
              <ul class="search-overlay__results" role="list">
                <li
                  v-for="product in results"
                  :key="product.id"
                  class="search-overlay__result"
                >
                  <NuxtLink
                    :to="`/products/${product.handle}`"
                    class="search-overlay__result-link"
                    @click="close"
                  >
                    <img
                      v-if="product.images[0]"
                      :src="product.images[0].url"
                      :alt="product.images[0].altText || product.title"
                      class="search-overlay__result-img"
                      width="60"
                      height="80"
                      loading="lazy"
                    />
                    <div v-else class="search-overlay__result-img search-overlay__result-img--placeholder" />
                    <div class="search-overlay__result-info">
                      <span class="search-overlay__result-type">{{ product.productType || 'Product' }}</span>
                      <span class="search-overlay__result-title">{{ product.title }}</span>
                      <span class="search-overlay__result-price">
                        {{ formatCurrency(product.price, product.currencyCode) }}
                      </span>
                    </div>
                  </NuxtLink>
                </li>
              </ul>
              <NuxtLink
                v-if="totalCount > results.length"
                :to="`/search?q=${encodeURIComponent(inputValue)}`"
                class="search-overlay__view-all"
                @click="close"
              >
                View all {{ totalCount }} results →
              </NuxtLink>
            </template>

            <!-- No results -->
            <div v-else-if="inputValue && !loading && searched" class="search-overlay__empty">
              <p>No results for "{{ inputValue }}"</p>
              <p class="search-overlay__empty-hint">Try a different search term</p>
            </div>

            <!-- Initial state -->
            <div v-else class="search-overlay__initial">
              <p>Start typing to search products</p>
            </div>
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { formatCurrency } from '~/utils/formatCurrency'

const uiStore = useUiStore()
const { results, totalCount, loading, debouncedSearch, clearSearch } = useSearch()

const inputRef = ref<HTMLInputElement | null>(null)
const inputValue = ref('')
const searched = ref(false)

function onInput() {
  searched.value = false
  if (inputValue.value.trim()) {
    debouncedSearch(inputValue.value)
    searched.value = true
  } else {
    clearSearch()
    searched.value = false
  }
}

function clearInput() {
  inputValue.value = ''
  clearSearch()
  searched.value = false
  inputRef.value?.focus()
}

function goToSearch() {
  if (!inputValue.value.trim()) return
  navigateTo({ path: '/search', query: { q: inputValue.value } })
  close()
}

function close() {
  uiStore.closeSearch()
  inputValue.value = ''
  clearSearch()
  searched.value = false
}

// Focus input when opened
watch(() => uiStore.searchOpen, (open) => {
  if (open) {
    nextTick(() => inputRef.value?.focus())
  }
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

// Close on Escape
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && uiStore.searchOpen) {
    close()
  }
}
</script>

<style scoped lang="scss">
.search-overlay {
  position: fixed;
  inset: 0;
  z-index: 250;
  display: flex;
  flex-direction: column;
}

.search-overlay__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.search-overlay__panel {
  position: relative;
  z-index: 1;
  width: 100%;
  max-height: 80vh;
  background: var(--bg2);
  border-bottom: 1px solid var(--line);
  display: flex;
  flex-direction: column;
}

.search-overlay__header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px var(--pad, clamp(16px, 4vw, 48px));
  max-width: var(--max-w, 1520px);
  margin: 0 auto;
  width: 100%;
  border-bottom: 1px solid var(--line);
}

.search-overlay__input-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--bg3);
  border: 1px solid var(--line2);
  padding: 0 16px;
  transition: border-color 0.2s ease;

  &:focus-within {
    border-color: var(--gold);
  }
}

.search-overlay__icon {
  flex-shrink: 0;
  color: var(--muted);
}

.search-overlay__input {
  flex: 1;
  padding: 14px 0;
  background: none;
  border: none;
  color: var(--ink);
  font-family: 'Jost', sans-serif;
  font-size: 15px;
  outline: none;

  &::placeholder {
    color: var(--muted);
  }

  // Remove default search cancel button
  &::-webkit-search-cancel-button {
    display: none;
  }
}

.search-overlay__clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--muted);
  flex-shrink: 0;

  &:hover {
    color: var(--ink);
  }
}

.search-overlay__close {
  background: none;
  border: none;
  cursor: pointer;
  font-family: 'Jost', sans-serif;
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  white-space: nowrap;
  padding: 8px;
  transition: color 0.2s ease;

  &:hover {
    color: var(--ink);
  }

  &:focus-visible {
    outline: 1px solid var(--gold);
    outline-offset: 2px;
  }
}

.search-overlay__body {
  flex: 1;
  overflow-y: auto;
  padding: 24px var(--pad, clamp(16px, 4vw, 48px));
  max-width: var(--max-w, 1520px);
  margin: 0 auto;
  width: 100%;
}

.search-overlay__count {
  font-family: 'Jost', sans-serif;
  font-size: 12px;
  color: var(--muted);
  margin: 0 0 16px;
  letter-spacing: 0.04em;
}

.search-overlay__results {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.search-overlay__result {
  border-bottom: 1px solid var(--line);
}

.search-overlay__result-link {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  text-decoration: none;
  transition: background 0.15s ease;

  &:hover {
    .search-overlay__result-title {
      color: var(--gold-soft);
    }
  }

  &:focus-visible {
    outline: 1px solid var(--gold);
    outline-offset: 2px;
  }
}

.search-overlay__result-img {
  width: 60px;
  height: 80px;
  object-fit: cover;
  background: var(--plate);
  flex-shrink: 0;

  &--placeholder {
    display: block;
  }
}

.search-overlay__result-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.search-overlay__result-type {
  font-family: 'Jost', sans-serif;
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}

.search-overlay__result-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 18px;
  font-weight: 400;
  color: var(--ink);
  transition: color 0.2s ease;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.search-overlay__result-price {
  font-family: 'Jost', sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: var(--gold);
}

.search-overlay__view-all {
  display: inline-block;
  margin-top: 16px;
  font-family: 'Jost', sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold);
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: var(--gold-soft);
  }
}

.search-overlay__loading {
  display: flex;
  justify-content: center;
  padding: 40px 0;
}

.search-overlay__empty,
.search-overlay__initial {
  text-align: center;
  padding: 40px 0;
  font-family: 'Jost', sans-serif;
  font-size: 14px;
  color: var(--muted);
}

.search-overlay__empty-hint {
  font-size: 12px;
  margin-top: 8px;
  opacity: 0.7;
}

// Transition
.search-enter-active,
.search-leave-active {
  transition: opacity 0.25s ease;

  .search-overlay__panel {
    transition: transform 0.3s cubic-bezier(0.2, 0.65, 0.2, 1);
  }
}

.search-enter-from,
.search-leave-to {
  opacity: 0;

  .search-overlay__panel {
    transform: translateY(-100%);
  }
}

.search-enter-to,
.search-leave-from {
  opacity: 1;

  .search-overlay__panel {
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .search-enter-active,
  .search-leave-active {
    transition: opacity 0.15s ease;

    .search-overlay__panel {
      transition: none;
    }
  }
}
</style>
