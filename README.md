# NOCTE — Headless Shopify Storefront

A headless Shopify storefront built with **Nuxt 3**, **Vue 3**, **TypeScript**, and **Pinia**. Uses the **Shopify Storefront API (GraphQL)** for products, collections, cart, and checkout.

Designed for a luxury skincare brand with a dark, editorial aesthetic — gold accents, serif typography, and CSS-rendered bottle visuals.

## Tech Stack

- **Framework:** Nuxt 3 (SSR + ISR)
- **Language:** TypeScript (strict)
- **State:** Pinia
- **Styling:** SCSS + CSS custom properties
- **Data:** Shopify Storefront API (GraphQL, `2025-04`)
- **Cart:** Shopify Cart API (GraphQL mutations)
- **Checkout:** Shopify-hosted checkout (redirect)
- **Images:** @nuxt/image + Shopify CDN
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- A Shopify store with Storefront API access
- Storefront API access token (from Shopify Admin → Sales Channels → Headless)

### Setup

```bash
# Clone the repository
git clone https://github.com/chetanpal/nuxt-shopify-headless.git
cd nuxt-shopify-headless

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env with your Shopify credentials

# Start dev server
npm run dev
```

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NUXT_PUBLIC_SHOPIFY_DOMAIN` | Yes | Your `.myshopify.com` domain |
| `NUXT_PUBLIC_SHOPIFY_TOKEN` | Yes | Storefront API access token |
| `NUXT_PUBLIC_SHOPIFY_API_VERSION` | Yes | API version (default: `2025-04`) |
| `NUXT_SHOPIFY_ADMIN_TOKEN` | No | Admin API token (server-side, for webhooks) |
| `NUXT_PUBLIC_SITE_URL` | Yes | Your production domain |
| `NUXT_PUBLIC_SITE_NAME` | Yes | Brand name |
| `NUXT_PUBLIC_GTM_ID` | No | Google Tag Manager container ID |
| `NUXT_REVALIDATION_SECRET` | No | Secret for ISR webhook |

## Shopify Admin Setup

### 1. Create a Headless Sales Channel

Go to **Shopify Admin → Sales Channels → Headless** (install from App Store if needed).

Click **Create storefront** to get your public access token.

Enable these Storefront API scopes:
- `unauthenticated_read_products`
- `unauthenticated_read_collections`
- `unauthenticated_read_content`
- `unauthenticated_write_checkouts`
- `unauthenticated_read_customers`
- `unauthenticated_write_customers`

### 2. Create Collections

Create collections matching the navigation: Serums, Moisturisers, Cleansers, Eye Care, Oils, Masks, Sets, Bestsellers.

### 3. Add Product Metafields

In **Settings → Custom data → Products**, add:

| Key | Type | Purpose |
|---|---|---|
| `custom.tint` | Color | Bottle render accent color |
| `custom.actives` | Single line text | Active ingredients display |
| `custom.ingredients` | Multi-line text | Full ingredients (PDP) |
| `custom.how_to_use` | Multi-line text | Usage instructions (PDP) |
| `custom.featured` | True/false | Show on homepage |

### 4. Set Up Webhooks (for ISR)

In **Settings → Notifications → Webhooks**, add:
- `products/create` → `POST https://your-domain.com/api/revalidate`
- `products/update` → `POST https://your-domain.com/api/revalidate`

## Scripts

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # ESLint check
npm run test:unit    # Vitest unit tests
npm run test:e2e     # Playwright e2e tests
npx nuxi typecheck   # TypeScript check
npx nuxi analyze     # Bundle size analysis
```

## Project Structure

```
├── app/
│   ├── assets/scss/       # Design tokens, typography, animations, base reset
│   ├── components/        # Vue components (layout, home, shop, product, cart, ui)
│   ├── composables/       # Shopify API, cart, search, SEO, tracking
│   ├── config/            # Centralized brand/content config
│   ├── graphql/           # GraphQL queries, mutations, fragments
│   ├── middleware/         # Auth route guard
│   ├── pages/             # File-based routing
│   ├── plugins/           # Shopify client, GTM
│   ├── stores/            # Pinia stores (cart, auth, wishlist, ui)
│   ├── types/             # TypeScript types
│   └── utils/             # Formatting, sanitization, image helpers
├── server/                # Server routes (newsletter, webhooks)
└── public/                # Static assets
```

## Configuration

All brand content, navigation, and commerce settings are centralized:

| What to change | Where |
|---|---|
| API credentials | `.env` |
| Brand name, tagline, nav, footer | `app/config/site.ts` |
| Colors, fonts, spacing | `app/assets/scss/_tokens.scss` |
| Free shipping threshold | `app/config/site.ts` |

## Key Features

- **SSR + ISR** — Server-rendered for SEO, revalidated on-demand via Shopify webhooks
- **GraphQL** — Efficient data fetching, request only what you need
- **Cart drawer** — Slide-out cart with free shipping progress bar
- **Predictive search** — Real-time product search via Storefront API
- **Customer accounts** — Login, register, order history
- **Wishlist** — localStorage-persisted with Pinia
- **Dark luxury design** — Gold accents, serif typography, CSS bottle renders
- **GDPR compliant** — Cookie consent banner, analytics consent-gated
- **SEO optimized** — JSON-LD, Open Graph, sitemap, canonical URLs
- **Accessible** — WCAG AA contrast, keyboard navigation, ARIA labels
- **Mobile-first** — Responsive design, touch interactions

## Design

The design follows a dark luxury aesthetic inspired by high-end skincare brands:

- **Background:** Near-black (`#0C0B0A`)
- **Text:** Warm white (`#F2EDE3`)
- **Accent:** Gold (`#C8A86B`)
- **Display font:** Cormorant Garamond (serif)
- **Body font:** Jost (sans-serif)

## License

This project is available for reference and learning purposes.
