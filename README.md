# The Diamond

Diamond jewelry shop for [diamond.joshfreeman.org](https://diamond.joshfreeman.org). The collection is coming soon: rings, pendants, earrings, and bracelets.

## Live site

[https://diamond.joshfreeman.org](https://diamond.joshfreeman.org)

GitHub Pages publishes the plain static files from the root of `main`. There is no framework or bundler.

## What’s here

- `index.html` — diamond jewelry shop
- `shop/index.html` — redirects `/shop/` to `/`
- `shop/catalog.json` — categories and an empty product list ready to fill later
- `CNAME` — `diamond.joshfreeman.org`
- `.nojekyll` — serve the files as-is on GitHub Pages

## Adding shop pieces later

When real jewelry is ready, add each piece to the `products` list in `shop/catalog.json`. Give it a name, category, description, photograph path, and price. Set `published` to `true` only for a real piece. Leave `price` as `null` until a price is set. Keep `products` empty until then. Do not publish the category drawings as pieces for sale. The shop page does not take orders.

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.
