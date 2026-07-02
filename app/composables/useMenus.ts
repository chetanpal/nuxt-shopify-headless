import { MENU_QUERY } from '~/graphql/queries/menu'

interface ShopifyMenuItem {
  id: string
  title: string
  url: string
  items: ShopifyMenuItem[]
}

interface ShopifyMenu {
  handle: string
  title: string
  items: ShopifyMenuItem[]
}

export interface MenuItem {
  id: string
  label: string
  path: string
  children: MenuItem[]
}

function toRelativePath(url: string): string {
  try {
    const parsed = new URL(url)
    return parsed.pathname
  } catch {
    return url
  }
}

function normalizeItems(items: ShopifyMenuItem[]): MenuItem[] {
  return items.map(item => ({
    id: item.id,
    label: item.title,
    path: toRelativePath(item.url),
    children: item.items?.length ? normalizeItems(item.items) : [],
  }))
}

export function useMenus() {
  const { query } = useShopify()

  async function getMenu(handle: string): Promise<MenuItem[]> {
    const data = await query<{ menu: ShopifyMenu | null }>(MENU_QUERY, { handle })
    if (!data.menu) return []
    return normalizeItems(data.menu.items)
  }

  return { getMenu }
}
