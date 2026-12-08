# Website

A multi-section, responsive website (sample: a made-up neighbourhood bakery) drawn from one content file.
No build step and no dependencies: plain HTML, CSS and JavaScript, light and dark.

## Run locally

`npx wrangler dev`

## Where to change things

- **All text and data:** `public/content.js` (one object, `site`). Wrap words in `*stars*` in a title to highlight them.
- **Remove a section:** delete its key in `content.js` (or its name from `order`). Empty or missing data hides it, and its nav link disappears too.
- **Reorder sections:** edit the `order` array in `content.js`.
- **Hero layout:** `hero.layout` is `"split"` (text beside a collage) or `"centered"` (text above a row of shapes). `hero.card` and `hero.notes` are optional. `hero.image: "photo.jpg"` swaps the artwork for a photo.
- **Section style:** `look` is `"editorial"` (numbered headings, fine rules) or `"soft"` (centred headings, rounded cards).
- **Section background:** add `tone: "tint"` or `tone: "contrast"` (a dark band) to any section in `content.js`.
- **Brand colour:** `--accent` at the top of `public/styles.css` (or `accent` in `content.js`). Backgrounds, text, buttons, artwork and dark mode all derive from it.
- **Fonts, corner roundness, spacing, widths:** the other tokens in the first `:root` block of `public/styles.css`. Each has a comment.
- **A whole different feel:** copy one of the ready-made theme blocks (warm, serious, fresh) from the comment under the tokens in `styles.css`.
- **Force light or dark:** change `color-scheme: light dark` in `styles.css` to `light` or `dark`.
- **Nav links:** `nav` in `content.js`; each `href` is `#` plus a section name from `order`. The header switches to a menu button by itself when the links do not fit.
- **Icons:** `features.items[].icon` is a name from `ICONS` in `public/app.js`. Add a 24x24 path there for a new one.
- **Gallery and artwork:** each `gallery` item takes a `hue` (0-360) and an `art` drawing (`dawn`, `rings`, `tiles`, `waves`, `bloom`, `arch`), drawn by `ART` in `app.js`. Real photos: add files to `public/` and set `image: "photo.jpg"` on the item (also works on `about` and `hero`).
- **Prices:** `pricing.tables` for price lists and opening hours, `pricing.plans` for product tiers (example in `content.js`).
- **Contact form:** `contact.form` in `content.js` sets the title, button, field `labels` and success text. Delete it to show details only.
- **Footer:** `footer` in `content.js`; its columns reuse `nav` and `contact.details`.
- **Add a section type:** add a function to `renderers` in `app.js`, a name in `order`, and data under that name in `content.js`. To repeat an existing type, use a new key with `type`, for example `services: { type: "features", title: "...", items: [...] }`.
- **Page title and description:** set from `name` and `tagline` in `content.js`; the fallback `<title>` and meta description are in `public/index.html`.

## Connecting the contact form

The form validates and shows a success state but sends nothing. In `contactForm` in `public/app.js`, replace the
"TODO send" line with `await fetch("/api/contact", { method: "POST", body: new FormData(form) })` to a Worker
route or a form service, and show the success state only when it succeeds.
