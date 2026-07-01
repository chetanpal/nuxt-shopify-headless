// Money type
export interface ShopifyMoney {
  amount: string
  currencyCode: string
}

// Image
export interface ShopifyImage {
  url: string
  altText: string | null
  width: number
  height: number
}

// Selected option
export interface ShopifySelectedOption {
  name: string
  value: string
}

// Metafield
export interface ShopifyMetafield {
  key: string
  value: string
  type: string
}

// Product variant
export interface ShopifyVariant {
  id: string
  title: string
  availableForSale: boolean
  quantityAvailable: number | null
  price: ShopifyMoney
  compareAtPrice: ShopifyMoney | null
  selectedOptions: ShopifySelectedOption[]
  image: ShopifyImage | null
}

// Product
export interface ShopifyProduct {
  id: string
  handle: string
  title: string
  description: string
  descriptionHtml: string
  productType: string
  tags: string[]
  vendor: string
  createdAt: string
  priceRange: {
    minVariantPrice: ShopifyMoney
    maxVariantPrice: ShopifyMoney
  }
  compareAtPriceRange: {
    minVariantPrice: ShopifyMoney
    maxVariantPrice: ShopifyMoney
  }
  images: { edges: { node: ShopifyImage }[] }
  variants: { edges: { node: ShopifyVariant }[] }
  metafields: (ShopifyMetafield | null)[]
}

// Collection
export interface ShopifyCollection {
  id: string
  handle: string
  title: string
  description: string
  image: ShopifyImage | null
  products: ShopifyConnection<ShopifyProduct>
}

// Connection (cursor pagination)
export interface ShopifyConnection<T> {
  edges: { cursor: string; node: T }[]
  pageInfo: { hasNextPage: boolean; endCursor: string | null }
}

// Cart line item
export interface ShopifyCartLine {
  id: string
  quantity: number
  cost: {
    totalAmount: ShopifyMoney
    amountPerQuantity: ShopifyMoney
    compareAtAmountPerQuantity: ShopifyMoney | null
  }
  merchandise: {
    id: string
    title: string
    product: { title: string; handle: string }
    image: ShopifyImage | null
    selectedOptions: ShopifySelectedOption[]
  }
}

// Cart
export interface ShopifyCart {
  id: string
  checkoutUrl: string
  totalQuantity: number
  cost: {
    subtotalAmount: ShopifyMoney
    totalAmount: ShopifyMoney
    totalTaxAmount: ShopifyMoney | null
  }
  lines: { edges: { node: ShopifyCartLine }[] }
}

// Customer
export interface ShopifyCustomer {
  id: string
  email: string
  firstName: string | null
  lastName: string | null
}

// Customer access token
export interface ShopifyCustomerAccessToken {
  accessToken: string
  expiresAt: string
}

// Order
export interface ShopifyOrder {
  id: string
  orderNumber: number
  processedAt: string
  financialStatus: string
  fulfillmentStatus: string
  totalPrice: ShopifyMoney
  lineItems: { edges: { node: { title: string; quantity: number; variant: { image: { url: string } } | null } }[] }
}

// User error
export interface ShopifyUserError {
  field: string[] | null
  message: string
}

// Blog article
export interface ShopifyArticle {
  id: string
  handle: string
  title: string
  content: string
  contentHtml: string
  excerpt: string
  excerptHtml: string
  publishedAt: string
  image: ShopifyImage | null
  authorV2: { name: string }
  blog: { handle: string }
}

// Page
export interface ShopifyPage {
  id: string
  handle: string
  title: string
  body: string
  bodySummary: string
}
