const rateLimitMap = new Map<string, number>()
const RATE_LIMIT_MS = 60_000 // 1 request per minute per IP

export default defineEventHandler(async (event) => {
  // Rate limiting
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const lastRequest = rateLimitMap.get(ip) || 0
  if (Date.now() - lastRequest < RATE_LIMIT_MS) {
    throw createError({ statusCode: 429, message: 'Too many requests. Please try again later.' })
  }
  rateLimitMap.set(ip, Date.now())

  const body = await readBody<{ email: string }>(event)

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!body.email || !emailRegex.test(body.email)) {
    throw createError({ statusCode: 400, message: 'Valid email required' })
  }

  const config = useRuntimeConfig()
  const endpoint = `https://${config.public.shopifyDomain}/api/${config.public.shopifyApiVersion}/graphql.json`

  const mutation = `
    mutation CustomerCreate($input: CustomerCreateInput!) {
      customerCreate(input: $input) {
        customer { id email }
        customerUserErrors { code field message }
      }
    }
  `

  const response = await $fetch<{ data: { customerCreate: { customerUserErrors: { message: string }[] } } }>(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': config.public.shopifyToken as string,
    },
    body: {
      query: mutation,
      variables: {
        input: {
          email: body.email,
          password: crypto.randomUUID(),
          acceptsMarketing: true,
        },
      },
    },
  })

  const errors = response.data?.customerCreate?.customerUserErrors
  if (errors?.length) {
    if (errors.some(e => e.message.includes('taken'))) {
      return { success: true, message: 'You are already subscribed!' }
    }
    throw createError({ statusCode: 400, message: errors[0].message })
  }

  return { success: true, message: 'Thank you for subscribing!' }
})
