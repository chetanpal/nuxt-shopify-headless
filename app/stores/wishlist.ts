import { defineStore } from 'pinia'

const STORAGE_KEY = 'nocte-wishlist'

function loadFromStorage(): string[] {
  if (import.meta.server) return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveToStorage(items: string[]) {
  if (import.meta.server) return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch { /* quota exceeded — silently fail */ }
}

export const useWishlistStore = defineStore('wishlist', () => {
  const items = ref<string[]>(loadFromStorage())

  watch(items, (val) => saveToStorage(val), { deep: true })

  function isWishlisted(productId: string) {
    return items.value.includes(productId)
  }

  function toggle(productId: string) {
    const index = items.value.indexOf(productId)
    if (index > -1) {
      items.value.splice(index, 1)
    } else {
      items.value.push(productId)
    }
  }

  function add(productId: string) {
    if (!items.value.includes(productId)) {
      items.value.push(productId)
    }
  }

  function remove(productId: string) {
    const index = items.value.indexOf(productId)
    if (index > -1) items.value.splice(index, 1)
  }

  function clear() {
    items.value = []
  }

  const count = computed(() => items.value.length)

  return { items, count, isWishlisted, toggle, add, remove, clear }
})
