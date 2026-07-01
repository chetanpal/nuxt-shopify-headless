import type { ShopifyCart, ShopifyUserError } from '~/types/shopify'
import type { Cart, CartItem } from '~/types/cart'
import {
  CART_CREATE_MUTATION,
  CART_LINES_ADD_MUTATION,
  CART_LINES_UPDATE_MUTATION,
  CART_LINES_REMOVE_MUTATION,
  CART_DISCOUNT_CODES_UPDATE_MUTATION,
} from '~/graphql/mutations/cart'
import { CART_QUERY } from '~/graphql/queries/cart'

function normalizeCart(raw: ShopifyCart): Cart {
  return {
    id: raw.id,
    checkoutUrl: raw.checkoutUrl,
    totalQuantity: raw.totalQuantity,
    subtotal: parseFloat(raw.cost.subtotalAmount.amount),
    total: parseFloat(raw.cost.totalAmount.amount),
    tax: raw.cost.totalTaxAmount ? parseFloat(raw.cost.totalTaxAmount.amount) : null,
    currencyCode: raw.cost.subtotalAmount.currencyCode,
    items: raw.lines.edges.map(({ node }): CartItem => ({
      id: node.id,
      variantId: node.merchandise.id,
      productHandle: node.merchandise.product.handle,
      productTitle: node.merchandise.product.title,
      variantTitle: node.merchandise.title,
      price: parseFloat(node.cost.amountPerQuantity.amount),
      compareAtPrice: node.cost.compareAtAmountPerQuantity
        ? parseFloat(node.cost.compareAtAmountPerQuantity.amount)
        : null,
      currencyCode: node.cost.amountPerQuantity.currencyCode,
      quantity: node.quantity,
      totalPrice: parseFloat(node.cost.totalAmount.amount),
      image: node.merchandise.image
        ? { url: node.merchandise.image.url, altText: node.merchandise.image.altText || '' }
        : null,
      options: node.merchandise.selectedOptions,
    })),
  }
}

function handleErrors(errors: ShopifyUserError[] | undefined) {
  if (errors?.length) {
    throw new Error(errors.map(e => e.message).join(', '))
  }
}

export function useCartApi() {
  const { query } = useShopify()

  async function fetchCart(cartId: string): Promise<Cart | null> {
    try {
      const data = await query<{ cart: ShopifyCart | null }>(CART_QUERY, { cartId })
      if (!data.cart) return null
      return normalizeCart(data.cart)
    } catch {
      return null
    }
  }

  async function createCart(variantId: string, quantity = 1): Promise<Cart> {
    const data = await query<{
      cartCreate: { cart: ShopifyCart; userErrors: ShopifyUserError[] }
    }>(CART_CREATE_MUTATION, {
      input: { lines: [{ merchandiseId: variantId, quantity }] },
    })
    handleErrors(data.cartCreate.userErrors)
    return normalizeCart(data.cartCreate.cart)
  }

  async function addToCart(cartId: string, variantId: string, quantity = 1): Promise<Cart> {
    const data = await query<{
      cartLinesAdd: { cart: ShopifyCart; userErrors: ShopifyUserError[] }
    }>(CART_LINES_ADD_MUTATION, {
      cartId,
      lines: [{ merchandiseId: variantId, quantity }],
    })
    handleErrors(data.cartLinesAdd.userErrors)
    return normalizeCart(data.cartLinesAdd.cart)
  }

  async function updateCartLine(cartId: string, lineId: string, quantity: number): Promise<Cart> {
    const data = await query<{
      cartLinesUpdate: { cart: ShopifyCart; userErrors: ShopifyUserError[] }
    }>(CART_LINES_UPDATE_MUTATION, {
      cartId,
      lines: [{ id: lineId, quantity }],
    })
    handleErrors(data.cartLinesUpdate.userErrors)
    return normalizeCart(data.cartLinesUpdate.cart)
  }

  async function removeCartLine(cartId: string, lineId: string): Promise<Cart> {
    const data = await query<{
      cartLinesRemove: { cart: ShopifyCart; userErrors: ShopifyUserError[] }
    }>(CART_LINES_REMOVE_MUTATION, {
      cartId,
      lineIds: [lineId],
    })
    handleErrors(data.cartLinesRemove.userErrors)
    return normalizeCart(data.cartLinesRemove.cart)
  }

  async function applyDiscount(cartId: string, code: string): Promise<Cart> {
    const data = await query<{
      cartDiscountCodesUpdate: { cart: ShopifyCart; userErrors: ShopifyUserError[] }
    }>(CART_DISCOUNT_CODES_UPDATE_MUTATION, {
      cartId,
      discountCodes: [code],
    })
    handleErrors(data.cartDiscountCodesUpdate.userErrors)
    return normalizeCart(data.cartDiscountCodesUpdate.cart)
  }

  return { fetchCart, createCart, addToCart, updateCartLine, removeCartLine, applyDiscount }
}
