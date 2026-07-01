import { CUSTOMER_FRAGMENT } from '../fragments/customer'

export const CUSTOMER_CREATE_MUTATION = `
  ${CUSTOMER_FRAGMENT}
  mutation CustomerCreate($input: CustomerCreateInput!) {
    customerCreate(input: $input) {
      customer { ...CustomerFragment }
      customerUserErrors { code field message }
    }
  }
`

export const CUSTOMER_ACCESS_TOKEN_CREATE_MUTATION = `
  mutation CustomerAccessTokenCreate($input: CustomerAccessTokenCreateInput!) {
    customerAccessTokenCreate(input: $input) {
      customerAccessToken {
        accessToken
        expiresAt
      }
      customerUserErrors { code field message }
    }
  }
`

export const CUSTOMER_ACCESS_TOKEN_DELETE_MUTATION = `
  mutation CustomerAccessTokenDelete($customerAccessToken: String!) {
    customerAccessTokenDelete(customerAccessToken: $customerAccessToken) {
      deletedAccessToken
      userErrors { field message }
    }
  }
`

export const CUSTOMER_QUERY = `
  ${CUSTOMER_FRAGMENT}
  query Customer($token: String!) {
    customer(customerAccessToken: $token) {
      ...CustomerFragment
      orders(first: 20, sortKey: PROCESSED_AT, reverse: true) {
        edges {
          node {
            id
            orderNumber
            processedAt
            financialStatus
            fulfillmentStatus
            totalPrice { amount currencyCode }
            lineItems(first: 20) {
              edges { node { title quantity variant { image { url } } } }
            }
          }
        }
      }
    }
  }
`
