export interface Customer {
  id: string
  email: string
  firstName: string | null
  lastName: string | null
  displayName: string
}

export interface Order {
  id: string
  orderNumber: number
  processedAt: string
  financialStatus: string
  fulfillmentStatus: string
  total: number
  currencyCode: string
  lineItems: OrderLineItem[]
}

export interface OrderLineItem {
  title: string
  quantity: number
  imageUrl: string | null
}
