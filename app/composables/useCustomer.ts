import type { ShopifyCustomer, ShopifyCustomerAccessToken, ShopifyOrder, ShopifyUserError } from '~/types/shopify'
import type { Customer, Order } from '~/types/customer'
import {
  CUSTOMER_CREATE_MUTATION,
  CUSTOMER_ACCESS_TOKEN_CREATE_MUTATION,
  CUSTOMER_ACCESS_TOKEN_DELETE_MUTATION,
  CUSTOMER_QUERY,
} from '~/graphql/mutations/customer'

function normalizeCustomer(raw: ShopifyCustomer): Customer {
  return {
    id: raw.id,
    email: raw.email,
    firstName: raw.firstName,
    lastName: raw.lastName,
    displayName: [raw.firstName, raw.lastName].filter(Boolean).join(' ') || raw.email,
  }
}

function normalizeOrder(raw: ShopifyOrder): Order {
  return {
    id: raw.id,
    orderNumber: raw.orderNumber,
    processedAt: raw.processedAt,
    financialStatus: raw.financialStatus,
    fulfillmentStatus: raw.fulfillmentStatus,
    total: parseFloat(raw.totalPrice.amount),
    currencyCode: raw.totalPrice.currencyCode,
    lineItems: raw.lineItems.edges.map(({ node }) => ({
      title: node.title,
      quantity: node.quantity,
      imageUrl: node.variant?.image?.url || null,
    })),
  }
}

export function useCustomer() {
  const { query } = useShopify()

  async function register(email: string, password: string, firstName?: string, lastName?: string) {
    const data = await query<{
      customerCreate: {
        customer: ShopifyCustomer | null
        customerUserErrors: ShopifyUserError[]
      }
    }>(CUSTOMER_CREATE_MUTATION, {
      input: { email, password, firstName, lastName },
    })

    if (data.customerCreate.customerUserErrors.length) {
      throw new Error(data.customerCreate.customerUserErrors.map(e => e.message).join(', '))
    }

    return data.customerCreate.customer ? normalizeCustomer(data.customerCreate.customer) : null
  }

  async function login(email: string, password: string): Promise<ShopifyCustomerAccessToken> {
    const data = await query<{
      customerAccessTokenCreate: {
        customerAccessToken: ShopifyCustomerAccessToken | null
        customerUserErrors: ShopifyUserError[]
      }
    }>(CUSTOMER_ACCESS_TOKEN_CREATE_MUTATION, {
      input: { email, password },
    })

    if (data.customerAccessTokenCreate.customerUserErrors.length) {
      throw new Error(data.customerAccessTokenCreate.customerUserErrors.map(e => e.message).join(', '))
    }

    if (!data.customerAccessTokenCreate.customerAccessToken) {
      throw new Error('Login failed')
    }

    return data.customerAccessTokenCreate.customerAccessToken
  }

  async function logout(accessToken: string) {
    await query(CUSTOMER_ACCESS_TOKEN_DELETE_MUTATION, { customerAccessToken: accessToken })
  }

  async function getCustomer(accessToken: string): Promise<{ customer: Customer; orders: Order[] } | null> {
    const data = await query<{
      customer: (ShopifyCustomer & { orders: { edges: { node: ShopifyOrder }[] } }) | null
    }>(CUSTOMER_QUERY, { token: accessToken })

    if (!data.customer) return null

    return {
      customer: normalizeCustomer(data.customer),
      orders: data.customer.orders.edges.map(({ node }) => normalizeOrder(node)),
    }
  }

  return { register, login, logout, getCustomer }
}
