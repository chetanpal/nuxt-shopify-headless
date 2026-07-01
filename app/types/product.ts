export interface Product {
  id: string
  handle: string
  title: string
  description: string
  descriptionHtml: string
  productType: string
  tags: string[]
  vendor: string
  createdAt: string
  price: number
  compareAtPrice: number | null
  currencyCode: string
  images: ProductImage[]
  variants: ProductVariant[]
  tint: string | null
  actives: string | null
  ingredients: string | null
  howToUse: string | null
  featured: boolean
  badge: 'NEW' | 'SALE' | 'LIMITED' | null
  rating: number | null
}

export interface ProductImage {
  url: string
  altText: string
  width: number
  height: number
}

export interface ProductVariant {
  id: string
  title: string
  available: boolean
  quantityAvailable: number | null
  price: number
  compareAtPrice: number | null
  currencyCode: string
  options: { name: string; value: string }[]
  image: ProductImage | null
}
