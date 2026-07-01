<script setup lang="ts">
import { siteConfig } from '~/config/site'

const uiStore = useUiStore()
const { getProducts } = useProducts()

const { data: heroProducts } = await useAsyncData('hero-products', () =>
  getProducts({ first: 5, sortKey: 'BEST_SELLING' })
)

const slides = computed(() => {
  const products = heroProducts.value?.products ?? []
  if (products.length === 0) return siteConfig.hero

  return products.slice(0, 3).map((p, i) => ({
    title: p.title,
    subtitle: p.description ? p.description.slice(0, 80) + (p.description.length > 80 ? '…' : '') : 'Discover this product.',
    cta: { label: 'Shop Now', path: `/products/${p.handle}` },
    tint: p.tint || siteConfig.hero[i]?.tint || '#C8A86B',
    image: p.images[0]?.url || null,
  }))
})

const slideCount = computed(() => slides.value.length)
const current = computed(() => uiStore.heroIndex % slideCount.value)

let interval: ReturnType<typeof setInterval> | null = null

function next() {
  uiStore.heroIndex = (uiStore.heroIndex + 1) % slideCount.value
}

function prev() {
  uiStore.heroIndex = (uiStore.heroIndex - 1 + slideCount.value) % slideCount.value
}

function goTo(i: number) {
  uiStore.heroIndex = i
}

onMounted(() => {
  interval = setInterval(next, 6000)
})

onUnmounted(() => {
  if (interval) clearInterval(interval)
})

const currentSlide = computed(() => slides.value[current.value])
</script>

<template>
  <section class="hero" :style="{ '--slide-tint': currentSlide.tint }">
    <div class="hero__glow" aria-hidden="true" />

    <div class="hero__inner">
      <div class="hero__content">
        <Transition name="fade" mode="out-in">
          <div :key="current" class="hero__text">
            <p class="hero__subtitle">{{ currentSlide.subtitle }}</p>
            <h1 class="hero__title">{{ currentSlide.title }}</h1>
            <NuxtLink :to="currentSlide.cta.path" class="hero__cta">
              {{ currentSlide.cta.label }}
            </NuxtLink>
          </div>
        </Transition>
      </div>

      <div class="hero__visual">
        <Transition name="fade" mode="out-in">
          <div :key="current" class="hero__image-wrap">
            <img
              v-if="currentSlide.image"
              :src="currentSlide.image"
              :alt="currentSlide.title"
              class="hero__img"
            />
            <BottleRender v-else :tint="currentSlide.tint" vol="50 ML" />
          </div>
        </Transition>
      </div>
    </div>

    <button class="hero__arrow hero__arrow--prev" aria-label="Previous slide" @click="prev">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M10 3L5 8L10 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
    <button class="hero__arrow hero__arrow--next" aria-label="Next slide" @click="next">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <div class="hero__dots" role="tablist" aria-label="Slide indicators">
      <button
        v-for="(_, i) in slides"
        :key="i"
        class="hero__dot"
        :class="{ 'hero__dot--active': i === current }"
        :aria-label="`Go to slide ${i + 1}`"
        :aria-selected="i === current"
        role="tab"
        @click="goTo(i)"
      />
    </div>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  height: clamp(560px, 88vh, 900px);
  background: var(--bg);
  overflow: hidden;
  display: flex;
  align-items: center;

  &__glow {
    position: absolute;
    inset: 0;
    background: radial-gradient(
      ellipse 60% 80% at 70% 50%,
      color-mix(in srgb, var(--slide-tint, var(--gold)) 12%, transparent),
      transparent 70%
    );
    transition: background 0.8s ease;
    pointer-events: none;
  }

  &__inner {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: var(--max-w, 1520px);
    margin: 0 auto;
    padding: 0 var(--pad, clamp(16px, 4vw, 48px));
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
  }

  &__content {
    flex: 1;
    min-width: 0;
    max-width: 540px;
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  &__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(48px, 7vw, 80px);
    font-weight: 300;
    line-height: 0.95;
    color: var(--ink);
    white-space: pre-line;
    margin: 0;
  }

  &__subtitle {
    font-family: 'Jost', sans-serif;
    font-size: 15px;
    font-weight: 300;
    color: var(--muted);
    max-width: 320px;
    line-height: 1.6;
    margin: 0;
    order: -1;
  }

  &__cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 14px 36px;
    border: 1px solid var(--gold);
    color: var(--ink);
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    text-decoration: none;
    transition: background 0.25s ease, color 0.25s ease;
    align-self: flex-start;

    &:hover {
      background: var(--gold);
      color: #0C0B0A;
    }
  }

  &__visual {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    width: clamp(260px, 35vw, 480px);
  }

  &__image-wrap {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__img {
    max-width: 100%;
    max-height: 420px;
    object-fit: contain;
    filter: drop-shadow(0 8px 40px rgba(0, 0, 0, 0.5));
  }

  &__arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 2;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid var(--line2, rgba(242, 237, 227, 0.18));
    background: transparent;
    color: var(--ink);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;

    &:hover {
      background: var(--gold);
      border-color: var(--gold);
      color: #0C0B0A;
    }

    &--prev {
      left: clamp(12px, 2vw, 24px);
    }

    &--next {
      right: clamp(12px, 2vw, 24px);
    }
  }

  &__dots {
    position: absolute;
    bottom: 32px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2;
    display: flex;
    gap: 10px;
    align-items: center;
  }

  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    border: none;
    background: var(--line2, rgba(242, 237, 227, 0.18));
    cursor: pointer;
    padding: 0;
    transition: background 0.25s ease, transform 0.25s ease;

    &--active {
      background: var(--gold);
      transform: scale(1.25);
    }
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.8s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .hero {
    &__inner {
      flex-direction: column-reverse;
      justify-content: center;
      gap: 24px;
      padding-top: 60px;
    }

    &__content {
      max-width: 100%;
      text-align: center;
    }

    &__subtitle {
      max-width: 100%;
    }

    &__cta {
      align-self: center;
    }

    &__visual {
      width: clamp(180px, 50vw, 280px);
    }

    &__arrow {
      display: none;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .fade-enter-active,
  .fade-leave-active {
    transition: none;
  }
}
</style>
