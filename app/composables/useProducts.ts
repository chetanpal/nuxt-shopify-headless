import type { ShopifyProduct, ShopifyCollection, ShopifyConnection } from '~/types/shopify'
import type { Product } from '~/types/product'
import { PRODUCTS_QUERY, PRODUCT_BY_HANDLE_QUERY, PRODUCT_RECOMMENDATIONS_QUERY } from '~/graphql/queries/products'
import { COLLECTION_WITH_PRODUCTS_QUERY, COLLECTIONS_QUERY } from '~/graphql/queries/collections'

function normalizeProduct(raw: ShopifyProduct): Product {
  const firstVariant = raw.variants.edges[0]?.node
  const compareAtMin = parseFloat(raw.compareAtPriceRange?.minVariantPrice?.amount || '0')
  const createdDate = new Date(raw.createdAt)
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)

  let badge: Product['badge'] = null
  if (compareAtMin > 0) badge = 'SALE'
  else if (createdDate > thirtyDaysAgo) badge = 'NEW'
  else if (raw.tags.includes('limited')) badge = 'LIMITED'

  const tintMeta = raw.metafields?.find(m => m?.key === 'tint')
  const activesMeta = raw.metafields?.find(m => m?.key === 'actives')
  const ingredientsMeta = raw.metafields?.find(m => m?.key === 'ingredients')
  const howToUseMeta = raw.metafields?.find(m => m?.key === 'how_to_use')
  const featuredMeta = raw.metafields?.find(m => m?.key === 'featured')

  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    description: raw.description,
    descriptionHtml: raw.descriptionHtml || '',
    productType: raw.productType,
    tags: raw.tags,
    vendor: raw.vendor || '',
    createdAt: raw.createdAt,
    price: parseFloat(raw.priceRange.minVariantPrice.amount),
    compareAtPrice: compareAtMin > 0 ? compareAtMin : null,
    currencyCode: raw.priceRange.minVariantPrice.currencyCode,
    images: raw.images.edges.map(({ node }) => ({
      url: node.url,
      altText: node.altText || `${raw.title}`,
      width: node.width,
      height: node.height,
    })),
    variants: raw.variants.edges.map(({ node }) => ({
      id: node.id,
      title: node.title,
      available: node.availableForSale,
      quantityAvailable: node.quantityAvailable ?? null,
      price: parseFloat(node.price.amount),
      compareAtPrice: node.compareAtPrice ? parseFloat(node.compareAtPrice.amount) : null,
      currencyCode: node.price.currencyCode,
      options: node.selectedOptions,
      image: node.image
        ? { url: node.image.url, altText: node.image.altText || raw.title, width: node.image.width, height: node.image.height }
        : null,
    })),
    tint: tintMeta?.value || null,
    actives: activesMeta?.value || null,
    ingredients: ingredientsMeta?.value || null,
    howToUse: howToUseMeta?.value || null,
    featured: featuredMeta?.value === 'true',
    badge,
    rating: null,
  }
}

export function useProducts() {
  const { query } = useShopify()

  async function getProducts(options: {
    first?: number
    after?: string | null
    sortKey?: string
    reverse?: boolean
    queryFilter?: string
  } = {}) {
    const { first = 12, after = null, sortKey = 'BEST_SELLING', reverse = false, queryFilter } = options

    const data = await query<{ products: ShopifyConnection<ShopifyProduct> }>(PRODUCTS_QUERY, {
      first,
      after,
      sortKey,
      reverse,
      query: queryFilter,
    })

    return {
      products: data.products.edges.map(({ node }) => normalizeProduct(node)),
      pageInfo: data.products.pageInfo,
      cursors: data.products.edges.map(e => e.cursor),
    }
  }

  async function getProductByHandle(handle: string) {
    const data = await query<{ product: ShopifyProduct | null }>(PRODUCT_BY_HANDLE_QUERY, { handle })
    if (!data.product) return null
    return normalizeProduct(data.product)
  }

  async function getProductRecommendations(productId: string) {
    const data = await query<{ productRecommendations: ShopifyProduct[] }>(PRODUCT_RECOMMENDATIONS_QUERY, { productId })
    return data.productRecommendations.map(normalizeProduct)
  }

  async function getCollectionWithProducts(handle: string, options: {
    first?: number
    after?: string | null
    sortKey?: string
    reverse?: boolean
  } = {}) {
    const { first = 12, after = null, sortKey = 'BEST_SELLING', reverse = false } = options

    const data = await query<{ collection: ShopifyCollection | null }>(COLLECTION_WITH_PRODUCTS_QUERY, {
      handle,
      first,
      after,
      sortKey,
      reverse,
    })

    if (!data.collection) return null

    return {
      collection: {
        id: data.collection.id,
        handle: data.collection.handle,
        title: data.collection.title,
        description: data.collection.description,
        image: data.collection.image,
      },
      products: data.collection.products.edges.map(({ node }) => normalizeProduct(node)),
      pageInfo: data.collection.products.pageInfo,
    }
  }

  async function getCollections(first = 20) {
    interface CollectionWithProducts extends ShopifyCollection {
      products: {
        edges: {
          node: {
            images: {
              edges: { node: { url: string; altText: string | null; width: number; height: number } }[]
            }
          }
        }[]
      }
    }
    const data = await query<{ collections: { edges: { node: CollectionWithProducts }[] } }>(COLLECTIONS_QUERY, { first })
    return data.collections.edges.map(({ node }) => {
      const firstProductImage = node.products?.edges?.[0]?.node?.images?.edges?.[0]?.node ?? null
      return {
        id: node.id,
        handle: node.handle,
        title: node.title,
        description: node.description,
        image: node.image || firstProductImage,
      }
    })
  }

  return { getProducts, getProductByHandle, getProductRecommendations, getCollectionWithProducts, getCollections, normalizeProduct }
}
