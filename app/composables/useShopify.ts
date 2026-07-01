export function useShopify() {
  const config = useRuntimeConfig()

  const endpoint = `https://${config.public.shopifyDomain}/api/${config.public.shopifyApiVersion}/graphql.json`
  const token = config.public.shopifyToken as string

  async function query<T>(gql: string, variables: Record<string, unknown> = {}): Promise<T> {
    const { data, errors } = await $fetch<{ data: T; errors?: { message: string }[] }>(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': token,
      },
      body: { query: gql, variables },
    })

    if (errors?.length) {
      throw new Error(errors.map(e => e.message).join(', '))
    }

    return data
  }

  return { query }
}
