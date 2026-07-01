import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', () => {
  const cartDrawerOpen = ref(false)
  const mobileMenuOpen = ref(false)
  const searchOpen = ref(false)
  const heroIndex = ref(0)

  function openCartDrawer() {
    cartDrawerOpen.value = true
    mobileMenuOpen.value = false
    searchOpen.value = false
  }

  function closeCartDrawer() {
    cartDrawerOpen.value = false
  }

  function toggleCartDrawer() {
    cartDrawerOpen.value ? closeCartDrawer() : openCartDrawer()
  }

  function openMobileMenu() {
    mobileMenuOpen.value = true
    cartDrawerOpen.value = false
    searchOpen.value = false
  }

  function closeMobileMenu() {
    mobileMenuOpen.value = false
  }

  function openSearch() {
    searchOpen.value = true
    mobileMenuOpen.value = false
    cartDrawerOpen.value = false
  }

  function closeSearch() {
    searchOpen.value = false
  }

  function closeAll() {
    cartDrawerOpen.value = false
    mobileMenuOpen.value = false
    searchOpen.value = false
  }

  return {
    cartDrawerOpen,
    mobileMenuOpen,
    searchOpen,
    heroIndex,
    openCartDrawer,
    closeCartDrawer,
    toggleCartDrawer,
    openMobileMenu,
    closeMobileMenu,
    openSearch,
    closeSearch,
    closeAll,
  }
})
