import { PRODUCT_CARD_FRAGMENT } from '../fragments/product'

export const SEARCH_QUERY = `
  ${PRODUCT_CARD_FRAGMENT}
  query Search($query: String!, $first: Int!) {
    search(query: $query, first: $first, types: [PRODUCT]) {
      edges {
        node {
          ... on Product { ...ProductCard }
        }
      }
      totalCount
    }
  }
`
