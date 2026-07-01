export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const query = getQuery(event)

  if (!config.revalidationSecret || query.secret !== config.revalidationSecret) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }

  return { revalidated: true, timestamp: Date.now() }
})
