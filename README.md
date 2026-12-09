# VAYORA SKINCARE

**Confidence Begins with Skincare.**

A complete luxury e-commerce **frontend prototype** for VAYORA, a Pakistani skincare
brand (accessible luxury / affordable premium). Earthy palette: Warm Taupe `#B8A18A`,
Soft Sand `#E8DED0`, Ivory Cream `#F7F3ED`, Muted Mocha `#806B59`, Deep Espresso
`#57483E`, Stone Beige `#C7BBAA`. Headings in Playfair Display, body in Jost.

> **Prototype notice:** there is no backend, no live payment processing and no real
> delivery. Cart, accounts, orders and admin changes are stored only in the visitor's
> browser (`localStorage`). Prices, sizes, ingredient lists, SPF ratings and claims
> are **placeholders** until verified formulation details are available — they are
> marked as such on the site itself.

## Run it

No build step. Any static server works:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then open the local address it prints. It also deploys as-is on Vercel, Netlify or
GitHub Pages (root folder = the site).

## What's inside

- **Home** — hero, featured collection, brand philosophy, Why VAYORA, clearly
  labelled sample testimonials, newsletter
- **Shop** — all 12 products with category filters (Face Care / Body Care), live
  search and price/name sorting
- **Product pages** — one per product: description, ingredients / skin type /
  directions / precautions (placeholder-marked), quantity selector, Add to Cart,
  related products
- **Cart & Checkout** — quantity adjust, remove, subtotal/delivery/total,
  discount codes (`VAYORA10` = 10%, `WELCOME15` = 15%), validated delivery form,
  Cash on Delivery, online payment shown as "coming soon" (integration-ready,
  disabled until a provider is connected and tested), order confirmation
- **Accounts** — register / login (browser-only), order history, order tracking
  interface with progress steps
- **Pages** — About Us, Ingredients & Quality, Contact (form + WhatsApp),
  FAQs, Privacy, Terms, Shipping & Delivery, Return and Refund policies
- **Wishlist** — save products from any card or product page, kept in the browser
- **Extras** — Shop-by-Routine steps, Recently Viewed, free-delivery progress bar,
  gift-wrap option at checkout (PKR 150), product pack-tone preview swatches,
  share button, back-to-top, proper 404 page, skip-to-content link, SEO meta +
  JSON-LD, `sitemap.xml` and `robots.txt`
- **Admin** (`#/admin`) — prototype dashboard: product count, orders, subscribers,
  messages, and live price editing that updates the whole shop

## Editing products

All products live in one place: `js/data.js`. Change a name, price, size or
description there and every page updates. Site-wide settings (WhatsApp number,
support email, delivery fee, free-delivery threshold, discount codes) are in the
`CONFIG` object at the top of the same file.

## Files

```
index.html        app shell, header, search bar, footer mount
css/styles.css    the full earthy-luxury theme, responsive + reduced-motion safe
assets/           hero collection photo + one photo per product (cropped from the
                  brand collection image supplied by the owner)
js/data.js        CONFIG + 12-product catalogue + FAQs + sample testimonials
js/app.js         router, cart, checkout, accounts, orders, tracking, admin
```
