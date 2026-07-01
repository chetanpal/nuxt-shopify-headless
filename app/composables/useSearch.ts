import type { ShopifyProduct } from '~/types/shopify'
import type { Product } from '~/types/product'
import { SEARCH_QUERY } from '~/graphql/queries/search'

export function useSearch() {
  const { query } = useShopify()
  const { normalizeProduct } = useProducts()

  const searchQuery = ref('')
  const results = ref<Product[]>([])
  const totalCount = ref(0)
  const loading = ref(false)

  let debounceTimer: ReturnType<typeof setTimeout> | null = null

  async function search(term: string, first = 12) {
    if (!term.trim()) {
      results.value = []
      totalCount.value = 0
      return
    }

    loading.value = true
    try {
      const data = await query<{
        search: {
          edges: { node: ShopifyProduct }[]
          totalCount: number
        }
      }>(SEARCH_QUERY, { query: term, first })

      results.value = data.search.edges.map(({ node }) => normalizeProduct(node))
      totalCount.value = data.search.totalCount
    } catch {
      results.value = []
      totalCount.value = 0
    } finally {
      loading.value = false
    }
  }

  function debouncedSearch(term: string, delay = 300) {
    searchQuery.value = term
    if (debounceTimer) clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => search(term), delay)
  }

  function clearSearch() {
    searchQuery.value = ''
    results.value = []
    totalCount.value = 0
    if (debounceTimer) clearTimeout(debounceTimer)
  }

  return { searchQuery, results, totalCount, loading, search, debouncedSearch, clearSearch }
}
