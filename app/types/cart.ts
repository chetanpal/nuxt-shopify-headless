export interface CartItem {
  id: string
  variantId: string
  productHandle: string
  productTitle: string
  variantTitle: string
  price: number
  compareAtPrice: number | null
  currencyCode: string
  quantity: number
  totalPrice: number
  image: { url: string; altText: string } | null
  options: { name: string; value: string }[]
}

export interface Cart {
  id: string
  checkoutUrl: string
  totalQuantity: number
  subtotal: number
  total: number
  tax: number | null
  currencyCode: string
  items: CartItem[]
}
