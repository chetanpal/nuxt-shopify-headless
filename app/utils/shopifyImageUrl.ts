export function shopifyImageUrl(url: string, width?: number, height?: number): string {
  if (!url) return ''
  const u = new URL(url)
  if (width) u.searchParams.set('width', String(width))
  if (height) u.searchParams.set('height', String(height))
  return u.toString()
}
