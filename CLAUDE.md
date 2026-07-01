# NOCTE — Headless Shopify Storefront

## Project Overview

**NOCTE** is a headless e-commerce storefront for a luxury skincare brand. The front end is fully decoupled from Shopify, which serves as the backend for products, collections, cart, checkout, and customer accounts.

- **Live design prototype:** `shopify-html/` folder (`.dc.html` files + screenshots) — treat these as the visual spec
- **Deployment target:** Vercel
- **Backend:** Shopify (Storefront API via GraphQL)
- **Brand aesthetic:** Dark luxury — black/deep brown backgrounds, gold/brass accents, serif typography

---

## Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| **Framework** | Nuxt 3 (Vue 3) | SSR by default for SEO; file-based routing |
| **Language** | TypeScript (strict mode) | All `.vue`, composables, stores, utils, and API layers |
| **State** | Pinia | Cart, auth, wishlist, UI state |
| **Styling** | SCSS + CSS custom properties | Dark luxury design tokens from prototype; no utility-first framework |
| **Data — Catalog** | Shopify Storefront API (GraphQL) | Products, collections, metafields, pages, blog posts |
| **Data — Cart** | Shopify Storefront API (GraphQL) | Cart create, add, update, remove via mutations |
| **Data — Checkout** | Shopify Checkout (redirect) | Redirect to Shopify-hosted checkout for PCI compliance |
| **Data — Customer** | Shopify Customer Account API | Login, register, orders, addresses |
| **API Version** | `2025-04` | Latest stable Storefront API version |
| **GraphQL Client** | `graphql-request` or custom `$fetch` | Lightweight, typed queries — no Apollo overhead |
| **Images** | Nuxt Image (`@nuxt/image`) with Shopify CDN | Automatic optimization via Shopify's image transforms |
| **SEO** | `@nuxtjs/sitemap`, `useHead()`, `useSeoMeta()`, JSON-LD | Full server-rendered meta, structured data |
| **Analytics** | Google Tag Manager (GTM) + GA4 | Consent-gated; e-commerce event tracking |
| **Cookie Consent** | Cookie banner component + `useCookieConsent` composable | GDPR/CCPA compliant |
| **Testing** | Vitest (unit/component) + Playwright (e2e) | CI-ready test pipeline |
| **Linting** | ESLint + Prettier + `@nuxt/eslint-config` | Auto-format on save |
| **Deployment** | Vercel | Zero-config Nuxt 3 preset |

---

## Project Structure

```
nocte/
├── nuxt.config.ts                # Nuxt config, modules, runtime config (Shopify API)
├── app.vue                       # Root app shell (layout wrapper)
├── error.vue                     # Global error page
│
├── assets/
│   └── scss/
│       ├── _tokens.scss          # Design tokens (dark palette, type scale, spacing)
│       ├── _typography.scss      # Cormorant Garamond + Jost font rules
│       ├── _animations.scss      # nc-fade, nc-up, nc-marquee, scroll-reveal, reduced-motion
│       ├── _base.scss            # Reset, box-sizing, selection color, global defaults
│       └── main.scss             # Imports all partials
│
├── components/
│   ├── layout/
│   │   ├── AnnouncementBar.vue   # Top banner (gold gradient, marquee option)
│   │   ├── SiteHeader.vue        # Sticky header, logo, nav, search/account/bag icons
│   │   ├── MobileMenu.vue        # Slide-out mobile nav
│   │   ├── SiteFooter.vue        # Footer with link columns, social, legal
│   │   └── CartDrawer.vue        # Slide-out cart with free-shipping progress
│   │
│   ├── home/
│   │   ├── HeroSlideshow.vue     # Full-bleed hero slider with bottle renders + CTAs
│   │   ├── TrustMarquee.vue      # Scrolling trust badges ("Dermatologist Tested", etc.)
│   │   ├── FeaturedGrid.vue      # Bestsellers product grid
│   │   ├── CategoryTiles.vue     # Shop-by-ritual-step tiles (6 categories with bottles)
│   │   ├── PromoBanner.vue       # Featured product promo with pricing
│   │   ├── StorySection.vue      # Brand story with stats (98% saw smoother skin)
│   │   ├── SpotlightProduct.vue  # Hero product spotlight with details
│   │   ├── Testimonials.vue      # Customer testimonial cards (3-column)
│   │   ├── FaqAccordion.vue      # Expandable FAQ section
│   │   ├── UgcGallery.vue        # #NocteRitual social gallery
│   │   └── Newsletter.vue        # Email subscription (10% off first ritual)
│   │
│   ├── shop/
│   │   ├── CategoryChips.vue     # Filter chips (All, Serums, Moisturisers, etc.)
│   │   ├── SortDropdown.vue      # Sort select (Featured, Price asc/desc, Newest)
│   │   └── ShopPagination.vue    # Cursor-based pagination
│   │
│   ├── product/
│   │   ├── ProductCard.vue       # Reusable product card — hover lift, quick add, wishlist
│   │   ├── ProductGallery.vue    # Main image + thumbnail strip
│   │   ├── SizeSelector.vue      # Size chips (30 ML / 50 ML)
│   │   ├── ActiveChips.vue       # Ingredient/active chips (e.g., "0.2% Retinal · Peptides")
│   │   ├── QuantityControl.vue   # +/- quantity input
│   │   ├── ProductAccordion.vue  # Details/ingredients/shipping accordion
│   │   ├── ReviewList.vue        # Product reviews grid
│   │   └── RelatedProducts.vue   # "Pairs well with" grid
│   │
│   ├── cart/
│   │   ├── CartItem.vue          # Single cart line item (bottle, name, size, qty, remove)
│   │   ├── CartSummary.vue       # Subtotal, shipping, total + CTA
│   │   └── FreeShippingBar.vue   # Visual progress bar toward $120 threshold
│   │
│   ├── account/
│   │   ├── AccountSidebar.vue    # Tab nav (Orders, Addresses, Wishlist, Settings)
│   │   ├── OrderList.vue         # Orders with status badges
│   │   └── WishlistGrid.vue      # Saved wishlist items as product grid
│   │
│   ├── ui/
│   │   ├── Toast.vue             # Toast notification
│   │   ├── ToastContainer.vue    # Stacks multiple toasts
│   │   ├── SkeletonCard.vue      # Product card loading skeleton
│   │   ├── SkeletonText.vue      # Text line loading skeleton
│   │   ├── LoadingSpinner.vue    # Generic spinner
│   │   ├── CookieBanner.vue      # GDPR cookie consent banner
│   │   └── BottleRender.vue      # CSS bottle component (reproduces prototype's Bottle.dc.html)
│   │
│   └── shared/
│       ├── Breadcrumb.vue        # Breadcrumb navigation
│       ├── SearchInput.vue       # Search input with popular terms
│       ├── Badge.vue             # NEW / SALE / LIMITED badges
│       └── SeoHead.vue           # Reusable SEO head injection component
│
├── composables/
│   ├── useShopify.ts             # Base Shopify Storefront API GraphQL client
│   ├── useProducts.ts            # Fetch products, collections, filter, sort, paginate
│   ├── useProduct.ts             # Fetch single product with variants, metafields
│   ├── useCart.ts                 # Shopify Cart API (create, add, update, remove)
│   ├── useCustomer.ts            # Customer Account API (login, register, orders)
│   ├── useSearch.ts              # Predictive search via Storefront API
│   ├── useSeo.ts                 # Shared SEO meta generation
│   ├── useToast.ts               # Toast notification system
│   ├── useCookieConsent.ts       # GDPR consent state
│   ├── useWishlistSync.ts        # Wishlist (localStorage + customer metafields when logged in)
│   └── useTracking.ts            # GA4 e-commerce event tracking (consent-gated)
│
├── stores/
│   ├── cart.ts                   # Pinia cart store (synced with Shopify Cart API)
│   ├── auth.ts                   # Pinia auth store (customer session)
│   ├── wishlist.ts               # Pinia wishlist store (persisted to localStorage)
│   └── ui.ts                     # Pinia UI store (cart drawer, mobile menu, hero index)
│
├── pages/
│   ├── index.vue                 # Home page
│   ├── collections/
│   │   ├── index.vue             # All collections listing
│   │   └── [handle].vue          # Collection page (filtered products)
│   ├── products/
│   │   └── [handle].vue          # Product detail page
│   ├── cart.vue                  # Full cart page
│   ├── account/
│   │   ├── index.vue             # Account dashboard
│   │   ├── login.vue             # Login / register page
│   │   ├── orders.vue            # Orders list
│   │   └── wishlist.vue          # Wishlist page
│   ├── search.vue                # Search results page
│   ├── pages/
│   │   └── [handle].vue          # Shopify CMS pages (About, Ingredients, etc.)
│   └── journal/
│       ├── index.vue             # Blog listing
│       └── [handle].vue          # Single blog article
│
├── graphql/
│   ├── fragments/
│   │   ├── product.ts            # Product fragment (shared fields)
│   │   ├── variant.ts            # Variant fragment
│   │   ├── collection.ts         # Collection fragment
│   │   ├── cart.ts               # Cart fragment
│   │   └── customer.ts           # Customer fragment
│   ├── queries/
│   │   ├── products.ts           # Products by collection, all products, single product
│   │   ├── collections.ts        # All collections, single collection
│   │   ├── search.ts             # Predictive search query
│   │   ├── pages.ts              # CMS pages
│   │   ├── blog.ts               # Blog articles
│   │   └── shop.ts               # Shop info (name, description, currencies)
│   └── mutations/
│       ├── cart.ts               # cartCreate, cartLinesAdd, cartLinesUpdate, cartLinesRemove
│       ├── customer.ts           # customerCreate, customerAccessTokenCreate
│       └── newsletter.ts         # customerCreate with marketing consent
│
├── plugins/
│   ├── shopify.ts                # Initialize Shopify GraphQL client
│   └── gtm.client.ts             # Google Tag Manager loader (consent-gated)
│
├── middleware/
│   ├── auth.ts                   # Protect account routes
│   └── checkout-guard.ts         # Redirect to cart if cart is empty
│
├── server/
│   ├── api/
│   │   ├── newsletter.post.ts    # Server-side newsletter (rate-limited)
│   │   └── revalidate.post.ts    # On-demand ISR via Shopify webhook
│   └── utils/
│       └── shopify-admin.ts      # Admin API helper (server-side only, for webhooks)
│
├── utils/
│   ├── formatCurrency.ts         # Price formatting via Intl.NumberFormat
│   ├── sanitizeHtml.ts           # Sanitize Shopify HTML content
│   ├── shopifyImageUrl.ts        # Transform Shopify CDN URLs for responsive images
│   └── truncateText.ts           # Truncate excerpt/description
│
├── types/
│   ├── shopify.ts                # Shopify Storefront API response types
│   ├── product.ts                # Normalized product types
│   ├── cart.ts                   # Cart types
│   └── customer.ts               # Customer types
│
├── config/
│   └── site.ts                   # Centralized brand/content config (nav, footer, copy)
│
└── public/
    ├── favicon.ico
    └── fonts/                    # Self-hosted fallback fonts (optional)
```

---

## Design System (from prototype)

### Palette (CSS custom properties)

```scss
:root {
  --bg: #0C0B0A;          // primary background (near-black)
  --bg2: #100E0B;         // secondary background (slightly lighter)
  --bg3: #131210;         // tertiary background (cards, inputs)
  --ink: #F2EDE3;         // primary text (warm white)
  --muted: #9C948A;       // secondary text
  --gold: #C8A86B;        // primary accent — CTAs, badges, highlights
  --gold-soft: #E4CE9C;   // secondary accent — hover states, italic emphasis
  --line: rgba(242, 237, 227, 0.1);   // subtle borders
  --line2: rgba(242, 237, 227, 0.18); // stronger borders
  --plate: #0E0D0B;       // product card / image background
}
```

### Typography

- **Display/Headlines/Product names/Logo:** `Cormorant Garamond` (serif) — Google Fonts, weights 300–600, italic for emphasis
- **Body/UI/Labels:** `Jost` (sans-serif) — Google Fonts, weights 300–600
- **Logo:** `Cormorant Garamond`, weight 500, `letter-spacing: 0.34em`, uppercase: `NOCTÉ`
- **Uppercase labels:** `letter-spacing: 0.16em–0.26em; text-transform: uppercase; font-size: 10px–11px`
- **Responsive type:** use `clamp()` for all heading sizes

### Motion & Interactions

- **Entrance animations:** `nc-fade` (simple fade), `nc-up` (fade + 26px rise, 0.9s cubic-bezier)
- **Scroll reveal:** `nc-reveal` using `animation-timeline: view()` with `@supports` guard
- **Marquee:** `nc-marquee` (30s linear infinite translateX) for trust badges
- **Reduced motion:** always respect `@media (prefers-reduced-motion: reduce)` — disable all animations
- **Card hover:** translateY(-4px) + border gold glow, bottle lift (translateY(-7px) scale(1.05)), name color to `--gold-soft`, "Add to bag" button slide-up reveal
- **Category tile hover:** bottle lift (translateY(-6px) scale(1.05))
- **Arrow buttons hover:** background change to `--gold`, color to dark
- **Link underline:** pseudo-element `scaleX(0)` → `scaleX(1)` on hover
- **Selection color:** `background: var(--gold); color: #15120C`

### Layout Constants

- **Max content width:** `1520px`
- **Horizontal padding:** `clamp(16px, 4vw, 48px)`
- **Grid columns:** `repeat(auto-fill, minmax(244px, 1fr))` for product grids
- **Product card aspect ratio:** `3:4`
- **Header height:** `70px`, sticky with `backdrop-filter: blur(14px)`, semi-transparent `rgba(12,11,10,.74)`
- **Cart drawer width:** `min(92vw, 440px)`
- **Mobile menu width:** `min(82vw, 360px)`
- **Hero height:** `clamp(560px, 88vh, 900px)`

---

## Shopify Storefront API — GraphQL

### API Configuration

```
Endpoint:   https://{shop-domain}.myshopify.com/api/2025-04/graphql.json
Auth:       X-Shopify-Storefront-Access-Token: {storefront_access_token}
Method:     POST
```

The Storefront API access token is **public** (safe for client-side use). Unlike WooCommerce, no server-side proxy is needed for catalog/cart queries.

### Key Queries

#### Products

```graphql
query Products($first: Int!, $after: String, $sortKey: ProductSortKeys, $reverse: Boolean, $query: String) {
  products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse, query: $query) {
    edges {
      cursor
      node {
        id
        handle
        title
        description
        descriptionHtml
        productType
        tags
        vendor
        createdAt
        priceRange {
          minVariantPrice { amount currencyCode }
          maxVariantPrice { amount currencyCode }
        }
        compareAtPriceRange {
          minVariantPrice { amount currencyCode }
          maxVariantPrice { amount currencyCode }
        }
        images(first: 10) {
          edges { node { url altText width height } }
        }
        variants(first: 30) {
          edges {
            node {
              id
              title
              availableForSale
              quantityAvailable
              price { amount currencyCode }
              compareAtPrice { amount currencyCode }
              selectedOptions { name value }
              image { url altText width height }
            }
          }
        }
        metafields(identifiers: [
          { namespace: "custom", key: "actives" },
          { namespace: "custom", key: "featured" }
        ]) {
          key
          value
          type
        }
      }
    }
    pageInfo { hasNextPage endCursor }
  }
}
```

#### Collection with Products

```graphql
query Collection($handle: String!, $first: Int!, $after: String, $sortKey: ProductCollectionSortKeys, $reverse: Boolean) {
  collection(handle: $handle) {
    id
    handle
    title
    description
    image { url altText }
    products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse) {
      edges {
        cursor
        node { ...ProductCard }
      }
      pageInfo { hasNextPage endCursor }
    }
  }
}
```

#### Single Product

```graphql
query Product($handle: String!) {
  product(handle: $handle) {
    ...ProductFull
    metafields(identifiers: [
      { namespace: "custom", key: "actives" },
      { namespace: "custom", key: "ingredients" },
      { namespace: "custom", key: "how_to_use" }
    ]) { key value type }
  }
}
```

### Cart Mutations

```graphql
mutation CartCreate($input: CartInput!) {
  cartCreate(input: $input) {
    cart { ...CartFragment }
    userErrors { field message }
  }
}

mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
  cartLinesAdd(cartId: $cartId, lines: $lines) {
    cart { ...CartFragment }
    userErrors { field message }
  }
}

mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
  cartLinesUpdate(cartId: $cartId, lines: $lines) {
    cart { ...CartFragment }
    userErrors { field message }
  }
}

mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
  cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
    cart { ...CartFragment }
    userErrors { field message }
  }
}
```

#### Cart Fragment

```graphql
fragment CartFragment on Cart {
  id
  checkoutUrl
  totalQuantity
  cost {
    subtotalAmount { amount currencyCode }
    totalAmount { amount currencyCode }
    totalTaxAmount { amount currencyCode }
  }
  lines(first: 50) {
    edges {
      node {
        id
        quantity
        cost {
          totalAmount { amount currencyCode }
          amountPerQuantity { amount currencyCode }
          compareAtAmountPerQuantity { amount currencyCode }
        }
        merchandise {
          ... on ProductVariant {
            id
            title
            product { title handle }
            image { url altText }
            selectedOptions { name value }
          }
        }
      }
    }
  }
}
```

### Search

```graphql
query PredictiveSearch($query: String!, $first: Int!) {
  search(query: $query, first: $first, types: [PRODUCT]) {
    edges {
      node {
        ... on Product { ...ProductCard }
      }
    }
    totalCount
  }
}
```

### Customer Account

```graphql
mutation CustomerCreate($input: CustomerCreateInput!) {
  customerCreate(input: $input) {
    customer { id email firstName lastName }
    customerUserErrors { code field message }
  }
}

mutation CustomerAccessTokenCreate($input: CustomerAccessTokenCreateInput!) {
  customerAccessTokenCreate(input: $input) {
    customerAccessToken { accessToken expiresAt }
    customerUserErrors { code field message }
  }
}

query Customer($token: String!) {
  customer(customerAccessToken: $token) {
    id
    email
    firstName
    lastName
    orders(first: 20) {
      edges {
        node {
          id
          orderNumber
          processedAt
          financialStatus
          fulfillmentStatus
          totalPrice { amount currencyCode }
          lineItems(first: 20) {
            edges { node { title quantity variant { image { url } } } }
          }
        }
      }
    }
  }
}
```

---

## Shopify Data Mapping (Prototype → Storefront API)

| Prototype field | Shopify field | Notes |
|---|---|---|
| `name` | `product.title` | |
| `price` | `variant.price.amount` | |
| `compareAt` | `variant.compareAtPrice.amount` | Show struck-through when present |
| `cat` | `product.productType` or collection | Serums, Moisturisers, Cleansers, etc. |
| `tint` | `metafield(namespace:"custom", key:"tint")` | Hex color for bottle render |
| `actives` | `metafield(namespace:"custom", key:"actives")` | Active ingredients display |
| `badge` (NEW/SALE/LIMITED) | Computed: `compareAtPrice` → SALE, `createdAt` → NEW, tag → LIMITED | |
| `rating` | Shopify Product Reviews app or Judge.me metafield | |
| `reviews` | Same source as rating | |
| `stock` | `variant.availableForSale` + `variant.quantityAvailable` | |
| Size (30 ML / 50 ML) | Product variants via `selectedOptions` | |
| `vol` | Variant title or option value | For bottle render label |

### Shopify Custom Metafields (create in Shopify Admin)

| Namespace | Key | Type | Purpose |
|---|---|---|---|
| `custom` | `tint` | `color` | Bottle render tint color |
| `custom` | `actives` | `single_line_text` | Active ingredients (e.g., "0.2% Retinal · Peptides") |
| `custom` | `ingredients` | `multi_line_text` | Full ingredient list (for accordion) |
| `custom` | `how_to_use` | `multi_line_text` | Usage instructions (for accordion) |
| `custom` | `featured` | `boolean` | Featured on homepage |

---

## Checkout Flow

Shopify headless uses **Shopify-hosted checkout** (redirect):

1. Customer fills cart on NOCTE storefront
2. Click "Checkout" → redirect to `cart.checkoutUrl` (Shopify-hosted)
3. Shopify handles payment, address, shipping — PCI-compliant
4. After purchase → redirect back to NOCTE confirmation page (via `checkout.completedAt` webhook)

**Why redirect checkout?** Shopify requires Checkout Extensions (Plus plan) for custom checkout UI. The redirect approach works on all Shopify plans and is fully PCI-compliant without any extra work.

### Discount Codes

Apply via cart mutation:
```graphql
mutation CartDiscountCodesUpdate($cartId: ID!, $discountCodes: [String!]) {
  cartDiscountCodesUpdate(cartId: $cartId, discountCodes: $discountCodes) {
    cart { ...CartFragment }
    userErrors { field message }
  }
}
```

---

## URL Structure

| Page | URL pattern | Example |
|---|---|---|
| Home | `/` | `/` |
| All collections | `/collections` | `/collections` |
| Collection | `/collections/{handle}` | `/collections/serums` |
| Product | `/products/{handle}` | `/products/midnight-repair-serum` |
| Cart | `/cart` | `/cart` |
| Account | `/account` | `/account` |
| Login | `/account/login` | `/account/login` |
| Orders | `/account/orders` | `/account/orders` |
| Wishlist | `/account/wishlist` | `/account/wishlist` |
| Search | `/search` | `/search?q=serum` |
| Blog | `/journal` | `/journal` |
| Blog post | `/journal/{handle}` | `/journal/night-skincare-routine` |
| CMS page | `/pages/{handle}` | `/pages/about`, `/pages/ingredients` |

---

## Performance & Rendering Strategy

| Page type | Strategy | Revalidation |
|---|---|---|
| Home | SSR + ISR | On-demand via Shopify webhook |
| Collection | SSR + ISR | On-demand via webhook |
| Product detail | SSR + ISR | On-demand via webhook |
| Blog listing/post | SSR + ISR | On-demand via webhook |
| Cart | Client-side only | Real-time |
| Account | Client-side only (auth-gated) | Real-time |
| Search | SSR initial + client-side updates | Real-time |

### Optimization Techniques

- **GraphQL efficiency:** request only needed fields — no over-fetching
- **Image optimization:** Shopify CDN transforms (`_200x200.jpg`, `_width=800`) + `@nuxt/image`
- **Font loading:** `font-display: swap`, preconnect to Google Fonts
- **Component lazy loading:** `<LazyComponent>` prefix for below-fold sections
- **Prefetching:** Nuxt auto-prefetches route links in viewport
- **Bundle:** code-split aggressively, monitor with `nuxt analyze`
- **Lighthouse target:** 90+ on all categories

---

## Security

- **Storefront API token is public** — safe for client-side GraphQL queries
- **Admin API keys must NEVER be in client code** — only in `server/` routes
- **Sanitize all Shopify HTML content** (product descriptions, blog posts, pages)
- **Customer tokens** stored in `httpOnly` cookies
- **CSRF protection** via Nuxt's built-in mechanisms
- **CSP headers** via Vercel config
- **No `v-html` without sanitization** — every instance must use `sanitizeHtml()`

---

## Environment Variables

```env
# .env (never commit this file)
NUXT_PUBLIC_SHOPIFY_DOMAIN=your-store.myshopify.com     # Shopify store domain (public)
NUXT_PUBLIC_SHOPIFY_TOKEN=your-storefront-access-token   # Storefront API token (public, safe for client)
NUXT_PUBLIC_SHOPIFY_API_VERSION=2025-04                  # Storefront API version
NUXT_SHOPIFY_ADMIN_TOKEN=shpat_xxxxx                     # Admin API token (server-side ONLY)
NUXT_PUBLIC_SITE_URL=https://nocte.com                   # Canonical site URL
NUXT_PUBLIC_SITE_NAME=NOCTE                              # Brand name
NUXT_PUBLIC_GTM_ID=GTM-XXXXXXX                           # Google Tag Manager (client-side)
NUXT_REVALIDATION_SECRET=your-webhook-secret             # ISR webhook secret
```

**Important:** Only `NUXT_PUBLIC_*` variables are exposed to the client. `NUXT_SHOPIFY_ADMIN_TOKEN` must be server-only.

---

## Nuxt Modules

```
@nuxt/image          # Image optimization, Shopify CDN provider
@nuxtjs/sitemap      # Auto-generated sitemap.xml
@pinia/nuxt          # Pinia state management
@vueuse/nuxt         # VueUse composables
nuxt-schema-org      # JSON-LD structured data
@nuxt/eslint         # ESLint integration
pinia-plugin-persistedstate  # Persist wishlist/consent to localStorage
```

### Dev Dependencies

```
vitest               # Unit + component testing
@vue/test-utils      # Vue component test utilities
playwright           # End-to-end browser testing
@nuxt/test-utils     # Nuxt-specific test helpers
sass-embedded        # SCSS compiler
```

---

## Key Differences from WooCommerce Project

| Aspect | WooCommerce (Maison Rue) | Shopify (NOCTE) |
|---|---|---|
| **Data API** | REST API (proxied server-side) | GraphQL (client-side safe) |
| **Server routes** | Many (proxy WC keys) | Minimal (newsletter, webhooks) |
| **Cart** | WC Store API (nonce-based) | Shopify Cart API (GraphQL mutations) |
| **Checkout** | Custom (Stripe Elements) | Redirect to Shopify-hosted checkout |
| **Auth** | JWT tokens | Shopify Customer Access Tokens |
| **Images** | WordPress media library | Shopify CDN with built-in transforms |
| **Blog** | WordPress REST API | Shopify Blog/Article objects |
| **Pagination** | Offset-based (`?page=2`) | Cursor-based (`after: cursor`) |
| **Theme** | Light/warm (--paper #F2EFE6) | Dark/luxury (--bg #0C0B0A) |
| **Product type** | Fashion (clothing) | Skincare (bottles) |
| **Free shipping** | $250 threshold | $120 threshold |

---

## Coding Standards

### Vue / Nuxt Conventions

- **Composition API only** — `<script setup lang="ts">` in all components
- **Auto-imports** — use Nuxt auto-imports (no manual imports for `ref`, `computed`, etc.)
- **Component naming:** PascalCase filenames, multi-word names
- **Props:** `defineProps<>()` with TypeScript interfaces
- **Emits:** `defineEmits<>()` with TypeScript
- **Scoped styles:** `<style scoped lang="scss">`
- **No `any` types** — properly type all API responses

### GraphQL Conventions

- **Fragments** for reusable field sets (ProductCard, ProductFull, CartFragment)
- **Typed responses** — generate or manually type all query/mutation responses
- **Variables** — always use GraphQL variables, never string interpolation
- **Error handling** — check `userErrors` array on all mutations

### Git Conventions

- **Commits:** conventional commits (`feat:`, `fix:`, `chore:`, `docs:`)
- **Branches:** `feature/`, `fix/`, `chore/` prefixes

---

## Commerce Configuration (via `config/site.ts`)

All brand-specific content, navigation, and commerce settings in one file:

```typescript
export const siteConfig = {
  // Brand
  name: 'NOCTE',
  tagline: 'Formulated for the hours you sleep.',
  description: 'Luxury night skincare backed by science.',

  // Commerce
  currency: 'USD',
  locale: 'en-US',
  freeShippingThreshold: 120,

  // Navigation
  nav: [
    { label: 'Shop All', handle: 'all' },
    { label: 'Serums', handle: 'serums' },
    { label: 'Moisturisers', handle: 'moisturisers' },
    { label: 'Sets', handle: 'sets' },
  ],

  // Footer, announcement bar, social links, etc.
}
```

---

## Shopify Admin Setup Requirements

### Collections to Create

| Collection | Handle | Purpose |
|---|---|---|
| All Products | `all` | Default shop page |
| Serums | `serums` | Serum category |
| Moisturisers | `moisturisers` | Moisturiser category |
| Cleansers | `cleansers` | Cleanser category |
| Eye Care | `eye-care` | Eye care category |
| Oils | `oils` | Face oils category |
| Masks | `masks` | Face masks category |
| Sets | `sets` | Gift/ritual sets |
| Bestsellers | `bestsellers` | Featured on homepage |

### Metafield Definitions

Create in Shopify Admin → Settings → Custom data → Products:

1. **Tint color** — `custom.tint` (Color) — bottle render accent
2. **Active ingredients** — `custom.actives` (Single line text) — display on cards
3. **Full ingredients** — `custom.ingredients` (Multi-line text) — PDP accordion
4. **How to use** — `custom.how_to_use` (Multi-line text) — PDP accordion
5. **Featured** — `custom.featured` (True/false) — homepage grid

### Webhooks (for ISR)

Set up in Shopify Admin → Settings → Notifications → Webhooks:

- `products/create` → `POST {VERCEL_URL}/api/revalidate`
- `products/update` → `POST {VERCEL_URL}/api/revalidate`
- `collections/update` → `POST {VERCEL_URL}/api/revalidate`

---

## Bottle Render Component

The prototype uses a CSS-only bottle render (no product photos). The `BottleRender.vue` component reproduces the `Bottle.dc.html` design:

- Props: `tint` (hex color), `vol` (size label like "30 ML")
- Renders a styled bottle using CSS gradients, box-shadows, and the brand "N" mark
- Background glow uses `radial-gradient` with the tint color
- Responsive sizing via parent container

This is the key visual differentiator — every product is shown as a rendered bottle, not a photo.

---

## Key Implementation Notes

1. **The design prototype in `shopify-html/` is the visual spec** — match it exactly.

2. **Dark theme throughout** — all backgrounds are near-black, text is warm white, accents are gold.

3. **Shopify Storefront API is client-safe** — the access token is public by design. No server proxy needed for catalog/cart queries.

4. **Cart state syncs with Shopify Cart API** — Pinia cart store is the client cache; all mutations call GraphQL and reconcile.

5. **Checkout is a redirect** — clicking "Checkout" redirects to `cart.checkoutUrl` (Shopify-hosted). No custom checkout UI.

6. **Free shipping threshold is $120** — show progress in cart drawer when subtotal < $120.

7. **Products use bottle renders, not photos** — the `BottleRender.vue` component creates CSS bottles with a `tint` color from product metafields.

8. **Cursor-based pagination** — Shopify uses `first`/`after` cursors, not page numbers. SEO pagination uses `?cursor=` params.

9. **Hero is a slideshow** — auto-advances every 6 seconds with prev/next arrows and dot indicators.

10. **Trust marquee** — scrolling banner below hero with trust badges ("Dermatologist Tested", "Cruelty Free", etc.).

11. **Category tiles** — "Shop by ritual step" with 6 tiles, each showing a bottle in the matching tint color.

12. **Testimonials** — 5-star review cards in a 3-column grid.

13. **FAQ accordion** — expandable questions on the homepage.

14. **UGC gallery** — `#NocteRitual` social proof grid.

15. **Newsletter** — "10% off your first ritual" signup with email input.

16. **Accessibility** — keyboard navigation, ARIA labels, focus management for drawers/modals, WCAG AA contrast.

17. **Mobile-first** — build mobile layout first, enhance for desktop.

18. **No hardcoded brand content** — all copy, nav, and commerce settings via `config/site.ts` and `.env`.

19. **Sanitize all HTML** — product descriptions, blog content, CMS pages must pass through `sanitizeHtml()`.

20. **Image alt text** — product images use `{product title} - {variant title}`. Never leave alt text empty.
