# Ball Knowledge 🏐

A sleek affiliate storefront for volleyball gear — built for **beach and indoor** players alike.
Hand-picked balls, nets, recovery, hydration and accessories, each linking straight to Amazon.

**Live site:** _deployed on Vercel_

## Features

- **Big action hero** with a bold call-to-action
- **Featured product grid** — every item as a minimal card: photo carousel, name, and a **Shop Now** button
- **Image carousels** on each card — arrows, dots, a photo counter, swipe, and keyboard support
- **Light theme by default** with a **dark (sunset/dusk) mode** toggle that remembers your choice
- Beach-volleyball palette: **sandy tones, ocean blue, sunset orange** with rounded, friendly type (Fredoka + Nunito)
- Fully responsive, accessible, and dependency-free (vanilla HTML/CSS/JS — no build step)

## Structure

```
index.html               # markup: hero, products, surfaces, about, CTA, footer
assets/
  css/styles.css         # design system + light/dark themes
  js/products.js         # product data (name, category, affiliate URL, image gallery)
  js/app.js              # theme toggle, card rendering, carousels, scroll reveal
  img/                   # hero + decorative action photos, favicon
```

## Product data

`assets/js/products.js` holds each product's rewritten name, category, tagline, affiliate
URL, and gallery images (hot-linked from Amazon's CDN). Product photos and galleries were
sourced from the live Amazon listings. Affiliate links are preserved exactly as provided.

## Affiliate disclosure

As an Amazon Associate, the site owner earns from qualifying purchases. All product links
are affiliate links. Prices and availability are shown live on Amazon and may change.

## Credits

Action photography via [Pexels](https://www.pexels.com) (free to use). Not affiliated with
or endorsed by any brand featured.
