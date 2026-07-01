export const PRODUCT_CARD_FRAGMENT = `
  fragment ProductCard on Product {
    id
    handle
    title
    description
    productType
    tags
    createdAt
    priceRange {
      minVariantPrice { amount currencyCode }
      maxVariantPrice { amount currencyCode }
    }
    compareAtPriceRange {
      minVariantPrice { amount currencyCode }
      maxVariantPrice { amount currencyCode }
    }
    images(first: 1) {
      edges { node { url altText width height } }
    }
    variants(first: 10) {
      edges {
        node {
          id
          title
          availableForSale
          price { amount currencyCode }
          compareAtPrice { amount currencyCode }
          selectedOptions { name value }
        }
      }
    }
    metafields(identifiers: [
      { namespace: "custom", key: "tint" },
      { namespace: "custom", key: "actives" },
      { namespace: "custom", key: "featured" }
    ]) {
      key
      value
      type
    }
  }
`

export const PRODUCT_FULL_FRAGMENT = `
  fragment ProductFull on Product {
    id
    handle
    title
    description
    descriptionHtml
    productType
    tags
    vendor
    createdAt
    priceRange {
      minVariantPrice { amount currencyCode }
      maxVariantPrice { amount currencyCode }
    }
    compareAtPriceRange {
      minVariantPrice { amount currencyCode }
      maxVariantPrice { amount currencyCode }
    }
    images(first: 10) {
      edges { node { url altText width height } }
    }
    variants(first: 30) {
      edges {
        node {
          id
          title
          availableForSale
          price { amount currencyCode }
          compareAtPrice { amount currencyCode }
          selectedOptions { name value }
          image { url altText width height }
        }
      }
    }
    metafields(identifiers: [
      { namespace: "custom", key: "tint" },
      { namespace: "custom", key: "actives" },
      { namespace: "custom", key: "ingredients" },
      { namespace: "custom", key: "how_to_use" },
      { namespace: "custom", key: "featured" }
    ]) {
      key
      value
      type
    }
  }
`
