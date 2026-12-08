# Website

A multi-section, responsive website (sample: a made-up neighbourhood bakery) rendered from one content file.

## Run locally

`npx wrangler dev`

## Where to change things

- All text and data: `public/content.js` (one object, `site`).
- Remove a section: delete its key in `content.js` (or its name from `order`). Empty or missing data hides it.
- Reorder sections: edit the `order` array in `content.js`.
- Add a section type: add a renderer to `renderers` in `public/app.js`, a name in `order`, data in `content.js`.
- Colors, fonts, radius, spacing: the `:root` tokens at the top of `public/styles.css` (dark values in the `prefers-color-scheme` block).
- Page title and description: `<title>` and meta in `public/index.html` (the title is also set from `content.js`).
- Nav links: `nav` in `content.js`; each `href` is `#` plus a section name from `order`.
- Gallery visuals: `gallery` items in `content.js` use a `hue` (0-360) for a CSS/SVG placeholder. Real photos: add files to `public/` and set `image: "photo.jpg"` on an item.
- Contact form: `contact.form` in `content.js` sets labels and the success message.

## Connecting the contact form

The form validates and shows a success message but sends nothing. In `onSubmit` in `public/app.js`, replace the
"TODO send" line with a `fetch("/api/contact", { method: "POST", body: new FormData(form) })` to a Worker route, or
point to a form service, and show the success message only when it succeeds.
