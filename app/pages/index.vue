<script setup lang="ts">
import { siteConfig } from '~/config/site'

const { setPageMeta } = useSeo()
setPageMeta('Home', siteConfig.description)

const { getCollectionWithProducts, getProducts } = useProducts()

const { data: featured } = await useAsyncData('featured-products', async () => {
  // Try "bestsellers" collection first, fall back to all products
  const result = await getCollectionWithProducts('bestsellers', { first: 8 })
  if (result?.products.length) return result.products
  // Fallback: fetch all products
  const allResult = await getProducts({ first: 8 })
  return allResult.products
})

const spotlight = computed(() => featured.value?.[0] ?? null)

useHead({
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
})
</script>

<template>
  <div>
    <HeroSlideshow />
    <TrustMarquee />
    <FeaturedGrid :products="featured ?? []" />
    <CategoryTiles />
    <PromoBanner :product="spotlight" />
    <StorySection />
    <LazySpotlightProduct :product="featured?.[1] ?? null" />
    <LazyTestimonials />
    <LazyFaqAccordion />
    <LazyUgcGallery />
    <LazyNewsletter />
  </div>
</template>
