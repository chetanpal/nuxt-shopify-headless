import { defineStore } from 'pinia'
import type { Cart } from '~/types/cart'

export const useCartStore = defineStore('cart', () => {
  const cart = ref<Cart | null>(null)
  const loading = ref(false)
  const cartId = useCookie<string | null>('nocte-cart-id', { maxAge: 60 * 60 * 24 * 14 })

  const { fetchCart, createCart, addToCart, updateCartLine, removeCartLine, applyDiscount } = useCartApi()
  const toast = useToast()

  const totalQuantity = computed(() => cart.value?.totalQuantity ?? 0)
  const subtotal = computed(() => cart.value?.subtotal ?? 0)
  const items = computed(() => cart.value?.items ?? [])
  const checkoutUrl = computed(() => cart.value?.checkoutUrl ?? '')
  const isEmpty = computed(() => totalQuantity.value === 0)

  async function init() {
    if (cart.value || !cartId.value) return
    const existing = await fetchCart(cartId.value)
    if (existing) {
      cart.value = existing
    } else {
      // Cart expired or invalid — clear the stale ID
      cartId.value = null
    }
  }

  function syncCart(updated: Cart) {
    cart.value = updated
    cartId.value = updated.id
  }

  async function addItem(variantId: string, quantity = 1) {
    loading.value = true
    try {
      if (!cartId.value) {
        const newCart = await createCart(variantId, quantity)
        syncCart(newCart)
      } else {
        const updated = await addToCart(cartId.value, variantId, quantity)
        syncCart(updated)
      }
      toast.success('Added to bag')
    } catch (err) {
      toast.error('Could not add to bag. Please try again.')
      throw err
    } finally {
      loading.value = false
    }
  }

  async function updateItem(lineId: string, quantity: number) {
    if (!cartId.value) return
    loading.value = true
    try {
      const updated = await updateCartLine(cartId.value, lineId, quantity)
      syncCart(updated)
    } catch (err) {
      toast.error('Could not update item. Please try again.')
      throw err
    } finally {
      loading.value = false
    }
  }

  async function removeItem(lineId: string) {
    if (!cartId.value) return
    loading.value = true
    try {
      const updated = await removeCartLine(cartId.value, lineId)
      syncCart(updated)
    } catch (err) {
      toast.error('Could not remove item. Please try again.')
      throw err
    } finally {
      loading.value = false
    }
  }

  async function applyDiscountCode(code: string) {
    if (!cartId.value) return
    loading.value = true
    try {
      const updated = await applyDiscount(cartId.value, code)
      syncCart(updated)
    } finally {
      loading.value = false
    }
  }

  function goToCheckout() {
    if (checkoutUrl.value) {
      navigateTo(checkoutUrl.value, { external: true })
    }
  }

  return {
    cart,
    loading,
    totalQuantity,
    subtotal,
    items,
    checkoutUrl,
    isEmpty,
    init,
    addItem,
    updateItem,
    removeItem,
    applyDiscountCode,
    goToCheckout,
  }
})
