<template>
  <footer class="site-footer" role="contentinfo">
    <div class="site-footer__inner">

      <!-- Top section: 4 columns -->
      <div class="site-footer__columns">

        <!-- Brand column -->
        <div class="site-footer__brand">
          <NuxtLink to="/" class="site-footer__logo" aria-label="NOCTÉ — Home">
            NOCTÉ
          </NuxtLink>
          <p class="site-footer__tagline">{{ siteConfig.tagline }}</p>
        </div>

        <!-- Shop column -->
        <div class="site-footer__column">
          <h3 class="site-footer__column-heading">Shop</h3>
          <ul class="site-footer__link-list" role="list">
            <li v-for="link in siteConfig.footer.shop" :key="link.path" class="site-footer__link-item">
              <NuxtLink :to="link.path" class="site-footer__link">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Info column -->
        <div class="site-footer__column">
          <h3 class="site-footer__column-heading">About</h3>
          <ul class="site-footer__link-list" role="list">
            <li v-for="link in siteConfig.footer.info" :key="link.path" class="site-footer__link-item">
              <NuxtLink :to="link.path" class="site-footer__link">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Support column -->
        <div class="site-footer__column">
          <h3 class="site-footer__column-heading">Support</h3>
          <ul class="site-footer__link-list" role="list">
            <li v-for="link in siteConfig.footer.support" :key="link.path" class="site-footer__link-item">
              <NuxtLink :to="link.path" class="site-footer__link">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>

      </div>

      <!-- Bottom bar -->
      <div class="site-footer__bottom">
        <p class="site-footer__copyright">
          &copy; {{ currentYear }} {{ siteConfig.name }}. All rights reserved.
        </p>

        <!-- Social icons -->
        <div class="site-footer__social" role="list" aria-label="Social media links">
          <a
            v-for="social in siteConfig.footer.social"
            :key="social.label"
            :href="social.url"
            :aria-label="social.label"
            class="site-footer__social-link"
            target="_blank"
            rel="noopener noreferrer"
            role="listitem"
          >
            <span class="site-footer__social-icon" aria-hidden="true">
              {{ social.icon.slice(0, 2).toUpperCase() }}
            </span>
          </a>
        </div>
      </div>

    </div>
  </footer>
</template>

<script setup lang="ts">
import { siteConfig } from '~/config/site'

const currentYear = new Date().getFullYear()
</script>

<style scoped lang="scss">
.site-footer {
  background: var(--bg2);
  border-top: 1px solid var(--line);

  &__inner {
    max-width: var(--max-w, 1520px);
    margin: 0 auto;
    padding: 64px var(--pad, clamp(16px, 4vw, 48px)) 32px;
  }

  // --- Columns ---
  &__columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px 24px;

    @media (min-width: 640px) {
      grid-template-columns: 1fr 1fr;
    }

    @media (min-width: 900px) {
      grid-template-columns: 1.5fr 1fr 1fr 1fr;
      gap: 0 48px;
    }
  }

  // --- Brand ---
  &__brand {
    grid-column: 1 / -1;

    @media (min-width: 900px) {
      grid-column: auto;
    }
  }

  &__logo {
    display: inline-block;
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px;
    font-weight: 500;
    letter-spacing: 0.34em;
    text-transform: uppercase;
    color: var(--ink);
    text-decoration: none;
    margin-bottom: 14px;
    transition: color 0.2s ease;

    &:hover {
      color: var(--gold-soft);
    }

    &:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 4px;
    }
  }

  &__tagline {
    font-family: 'Jost', sans-serif;
    font-size: 12px;
    font-weight: 300;
    line-height: 1.6;
    color: var(--muted);
    margin: 0;
    max-width: 220px;
  }

  // --- Link column ---
  &__column {
    // default
  }

  &__column-heading {
    font-family: 'Jost', sans-serif;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
    margin: 0 0 16px;
  }

  &__link-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 11px;
  }

  &__link-item {
    // default
  }

  &__link {
    font-family: 'Jost', sans-serif;
    font-size: 13px;
    font-weight: 300;
    color: var(--muted);
    text-decoration: none;
    transition: color 0.2s ease;
    line-height: 1.4;

    &:hover {
      color: var(--ink);
    }

    &:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 2px;
      border-radius: 2px;
    }
  }

  // --- Bottom bar ---
  &__bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 48px;
    padding-top: 24px;
    border-top: 1px solid var(--line);
  }

  &__copyright {
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 300;
    color: var(--muted);
    margin: 0;
    letter-spacing: 0.04em;
  }

  // --- Social ---
  &__social {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__social-link {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1px solid var(--line2);
    text-decoration: none;
    color: var(--muted);
    transition: border-color 0.2s ease, color 0.2s ease;

    &:hover {
      border-color: var(--gold);
      color: var(--gold);
    }

    &:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 3px;
    }
  }

  &__social-icon {
    font-family: 'Jost', sans-serif;
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    line-height: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-footer__logo,
  .site-footer__link,
  .site-footer__social-link {
    transition: none;
  }
}
</style>
