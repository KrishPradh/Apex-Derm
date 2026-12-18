# Apex Derm

A simple, static informational website introducing Apex Derm and its focus on skincare and dermatology-related products. The site includes Home, About, Products, and Contact pages; it has no shopping cart, checkout, or online ordering.

## Requirements

- Node.js 20.9 or newer
- npm

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js.

## Checks and production export

```bash
npm run typecheck
npm run lint
npm run build
```

The production build uses `output: "export"` and writes the static site to `out/`. Deploy that directory to a static host. Product photos are stored locally in `public/images/products/`.

## Content and configuration

- Edit the product showcase names, descriptions, and image paths in `src/data/product-showcase.ts`.
- Update the site description and public contact links in `src/data/site-config.ts`.
- The site uses `public/images/brand/Logo.png` in its header, footer, and browser icon.
- Replace product photos in `public/images/products/` when approved updated imagery is available.
- Keep product-specific claims, ingredients, usage instructions, and other factual details aligned with verified packaging or manufacturer information.

The current public contact channel is Apex Derm's Instagram account. Add further contact details to the site configuration when they are confirmed.