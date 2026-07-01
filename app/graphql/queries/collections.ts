import { COLLECTION_FRAGMENT } from '../fragments/collection'
import { PRODUCT_CARD_FRAGMENT } from '../fragments/product'

export const COLLECTIONS_QUERY = `
  ${COLLECTION_FRAGMENT}
  query Collections($first: Int!) {
    collections(first: $first) {
      edges {
        node {
          ...CollectionFragment
          products(first: 1) {
            edges {
              node {
                images(first: 1) {
                  edges { node { url altText width height } }
                }
              }
            }
          }
        }
      }
    }
  }
`

export const COLLECTION_WITH_PRODUCTS_QUERY = `
  ${COLLECTION_FRAGMENT}
  ${PRODUCT_CARD_FRAGMENT}
  query CollectionWithProducts($handle: String!, $first: Int!, $after: String, $sortKey: ProductCollectionSortKeys, $reverse: Boolean) {
    collection(handle: $handle) {
      ...CollectionFragment
      products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse) {
        edges {
          cursor
          node { ...ProductCard }
        }
        pageInfo { hasNextPage endCursor }
      }
    }
  }
`
