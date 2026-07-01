import type { Product } from '~/types/product'

export function useTracking() {
  const { hasConsent } = useCookieConsent()

  function pushEvent(event: string, data: Record<string, unknown> = {}) {
    if (!hasConsent.value) return
    if (import.meta.server) return
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event, ...data })
  }

  function viewProduct(product: Product) {
    pushEvent('view_item', {
      ecommerce: {
        items: [{
          item_id: product.id,
          item_name: product.title,
          item_category: product.productType,
          price: product.price,
          currency: product.currencyCode,
        }],
      },
    })
  }

  function addToCart(product: Product, variantTitle: string, quantity: number) {
    pushEvent('add_to_cart', {
      ecommerce: {
        items: [{
          item_id: product.id,
          item_name: product.title,
          item_variant: variantTitle,
          item_category: product.productType,
          price: product.price,
          quantity,
          currency: product.currencyCode,
        }],
      },
    })
  }

  function viewCollection(name: string) {
    pushEvent('view_item_list', {
      ecommerce: { item_list_name: name },
    })
  }

  function search(term: string) {
    pushEvent('search', { search_term: term })
  }

  return { pushEvent, viewProduct, addToCart, viewCollection, search }
}

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}
