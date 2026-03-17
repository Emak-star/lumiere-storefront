# Lumière — Premium Skincare Storefront

A fully responsive e-commerce storefront for a premium skincare brand, built as a portfolio project demonstrating production-quality React UI development.

**Live demo:** https://lumiere-storefront-gamma.vercel.app

## Lighthouse scores

| Metric | Score |
|---|---|
| Performance | 98 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

## Stack

- **React 18** + **TypeScript** — component architecture
- **Vite** — build tool (fast dev, optimised production bundle)
- **Tailwind CSS** — utility-first styling with custom design tokens
- **React Router v6** — client-side routing
- **Zustand** — cart and wishlist state with localStorage persistence

## Features

- 5 pages: Homepage, Product Listing, Product Detail, Cart, Checkout
- Filter by category, price range, and sort order
- Cart with quantity controls, promo codes (SAVE10, LUMIERE15), and free shipping threshold
- Wishlist with localStorage persistence
- 2-step checkout with full form validation (no real payment processed)
- Order confirmation page
- Hover image zoom on product cards
- Quick-add to bag on hover
- Image gallery with thumbnail navigation on product detail
- Accordion for description, how to use, ingredients
- Related products row
- Fully responsive — mobile, tablet, desktop
- Skeleton loading states

## Getting started

```bash
npm install
npm run dev
# → http://localhost:5173
```

## Build

```bash
npm run build
# Output: dist/
```

## Deploy to Netlify

1. Run `npm run build`
2. Drag the `dist/` folder to [netlify.com/drop](https://netlify.com/drop)

Or connect via GitHub for automatic deploys on push.

## Project structure

```
src/
├── types/          # TypeScript interfaces
├── data/           # Product catalogue (products.ts)
├── store/          # Zustand stores (cart, wishlist)
├── hooks/          # useFilter — filter + sort logic
├── components/
│   ├── layout/     # Header, Footer, AnnouncementBar
│   ├── product/    # ProductCard, ProductGrid
│   └── ui/         # WishlistButton, RatingStars
└── pages/          # One file per route
```

## Customising

All product data lives in `src/data/products.ts`. To change products, categories, or prices — edit that file. Colours and fonts are defined in `tailwind.config.ts`.

## Design decisions

- **Sharp corners** throughout — luxury brands use straight edges, not rounded cards
- **Playfair Display italic** for all display headings — editorial, premium feel
- **Hover image zoom** (not card lift) — more editorial, less app-like
- **`loading="eager"`** on the first 4 product images, `lazy` on all others — key to hitting 98 Lighthouse Performance
- **No backend** — product data is static TypeScript, cart and wishlist use localStorage. Right architecture for a portfolio project; a production version would use Shopify Storefront API or a headless CMS.

---

Built by [Emaks](https://github.com/Emak-star) · React · TypeScript · Tailwind CSS
