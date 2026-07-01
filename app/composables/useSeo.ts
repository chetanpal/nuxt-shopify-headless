import type { Product } from '~/types/product'
import { siteConfig } from '~/config/site'

export function useSeo() {
  function setProductMeta(product: Product) {
    const title = `${product.title} — ${siteConfig.name}`
    const description = product.description?.slice(0, 160) || siteConfig.description
    const image = product.images[0]?.url

    useHead({ title })
    useSeoMeta({
      title,
      ogTitle: title,
      description,
      ogDescription: description,
      ogImage: image,
      ogType: 'product',
      twitterCard: 'summary_large_image',
    })
  }

  function setCollectionMeta(title: string, description?: string) {
    const pageTitle = `${title} — ${siteConfig.name}`
    useHead({ title: pageTitle })
    useSeoMeta({
      title: pageTitle,
      ogTitle: pageTitle,
      description: description || siteConfig.description,
      ogDescription: description || siteConfig.description,
    })
  }

  function setPageMeta(title: string, description?: string) {
    const pageTitle = `${title} — ${siteConfig.name}`
    useHead({ title: pageTitle })
    useSeoMeta({
      title: pageTitle,
      ogTitle: pageTitle,
      description: description || siteConfig.description,
      ogDescription: description || siteConfig.description,
    })
  }

  return { setProductMeta, setCollectionMeta, setPageMeta }
}
