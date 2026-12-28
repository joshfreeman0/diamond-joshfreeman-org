# The Diamond

Independent site for **The Diamond**, Josh Freeman’s name for the original ten-mile-square federal district on the Potomac. The Residence Act of July 16, 1790 authorized that district. Its south corner is at Jones Point in Alexandria, Virginia.

The core of the site is the United States government headquarters: the capital district, its founding, its layout, and labeled governance proposals. A coming-soon jewelry shop lives at `/shop/` and is secondary.

This site is not affiliated with the United States government.

## Live site

[https://diamond.joshfreeman.org](https://diamond.joshfreeman.org)

GitHub Pages publishes the plain static files from the root of `main`. There is no framework or bundler.

## What’s here

- `index.html` — headquarters site, interactive district map, founding history, seat of government, proposals
- `shop/` — coming-soon jewelry storefront
- `shop/catalog.json` — categories and an empty product list ready to fill later
- `photos/` — Jones Point photographs by Josh Freeman, July 5, 2025
- `CNAME` — `diamond.joshfreeman.org`
- `.nojekyll` — serve the files as-is on GitHub Pages

## Adding shop pieces later

When real jewelry is ready, add each piece to the `products` list in `shop/catalog.json`. Give it a name, category, description, photograph path, and price. Set `published` to `true` only for a real piece. Leave `price` as `null` until a price is set. Keep `products` empty until then. Do not publish the category drawings as pieces for sale. The shop page does not take orders.

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.
