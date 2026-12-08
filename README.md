# Website starter

A complete one-page site drawn from one content file. It already runs. No build step, no dependencies.

## Make it yours

1. **`public/content.js`** is the only file most requests need. Replace the sample words with the real
   business, pick `look`, pick drawings by name. Rewriting this one file is fine.
2. **`public/theme.css`** only if the request asks for custom fonts, corners or spacing. For a colour,
   set `accent` in `content.js` instead.

Then stop. The tab title, description, tab icon, menu and footer all build themselves from `content.js`.

## Leave alone

`public/app.js`, `public/art.js`, `public/styles.css`, `public/index.html`, `wrangler.jsonc`,
`freecode.jsonc`, `LICENSE`. Do not open them for an ordinary site: every option is listed below.

## Looks (`look` in content.js)

| look | feels like | good for |
| --- | --- | --- |
| `editorial` | bookish serif, fine rules, arched pictures | bakery, cafe, restaurant, shop, writer |
| `bold` | heavy capitals, black outlines, hard shadows | trades, repairs, gym, street food, event |
| `soft` | round, pastel, friendly cards | kids, pets, wellness, community, florist |
| `clean` | crisp sans, tidy cards, calm | dentist, clinic, lawyer, finance, software |
| `mono` | typewriter type, grid paper, crop marks | studio, developer, maker, zine |
| `elegant` | centred italic serif, framed pictures, airy | wedding, photographer, salon, hotel |

Also: `accent: "#2f6f4f"` (one colour re-colours everything), `mode: "auto" | "light" | "dark"`.
Try a look without editing: open `/?look=mono`.

## Sections (keys in content.js, shown in `order`)

Every section takes `eyebrow` (small label, also its menu link), `title` (`*stars*` highlight words),
`intro`, and optional `tone: "plain" | "tint" | "contrast"`, `nav: false` (no menu link).
Delete a section's name from `order` to hide it.

- `hero`: `layout: "split" | "poster"`, `eyebrow`, `title`, `text`, `primary`/`secondary` `{ label, href }`,
  `facts: [{ value, label, href? }]` (big numbers: hours, a price, a phone number),
  `art: ["bread", "cup"]` (1 to 3 drawings; up to 5 in poster) or `image: "photo.jpg"`.
- `services`: `items: [{ icon, title, text, price?, per? }]`, optional `note`.
- `about`: `paragraphs: [...]`, `stats: [{ value, label }]`, `art` or `image`.
- `gallery`: `items: [{ caption, art or image, note?, hue?, shape?: "wide" | "square" }]`. Without photos
  each item is a framed drawing, so a portfolio looks finished from the start.
- `team`: `items: [{ name, role, text?, image? }]`.
- `testimonials`: `items: [{ quote, name, role }]`.
- `pricing`: `tables: [{ heading, rows: [[label, value, note?]] }]` for price lists and menus, and/or
  `plans: [{ name, price, per, text, features: [...], cta: { label, href }, featured: true }]` for tiers.
- `hours`: `rows: [["Monday to Friday", "8am to 6pm"]]`, `note`. Today's row is marked by itself.
- `faq`: `items: [{ q, a }]`.
- `banner`: `title`, `text`, `primary`. One loud coloured line, good for a phone number.
- `contact`: `details: [{ label, value, href? }]`, `form: { title, fields, submit, sendTo }`.
  `fields` can be `name`, `email`, `phone`, `date`, `message` or any other word (a text box).
- Top level: `name`, `tagline`, `cta` (header button), `footer: { text, links }`,
  optional `title` and `description` (tab title and search text; default is name and tagline).

Need a section twice? Add a new key with `type`, for example
`classes: { type: "services", eyebrow: "Classes", items: [...] }`, and put `"classes"` in `order`.

## Drawings (`art`)

Food: `bread` `croissant` `cup` `cake` `wheat` `bowl` `glass`.
Health: `tooth` `heart` `cross` `drop` `paw` `dumbbell`.
Photo and occasions: `camera` `frame` `portrait` `rings` `flower`.
Trades: `wrench` `house` `bike` `gear` `scissors` `key` `truck`.
Studio and learning: `pencil` `screen` `book` `bulb` `note` `star`.
Outdoors: `leaf` `plant` `mountain` `wave`.
Patterns (fill the whole tile): `dawn` `ripples` `tiles` `waves` `bloom` `arch` `dots` `stripes`.

Any icon name below also works as a drawing. Each drawing takes its colour from `accent`; add `hue: 0-360` to an item for its own colour.
Real photos: put the file in `public/` and write `image: "file.jpg"` in place of `art`.

## Icons (`icon` in services)

`arrow` `bag` `bolt` `brush` `cake` `calendar` `camera` `chat` `check` `clock` `cup` `heart` `home`
`leaf` `mail` `phone` `pin` `scissors` `shield` `smile` `sparkle` `star` `tooth` `truck` `users`
`wheat` `wrench`. Leave `icon` out to show only the number.

## Recipes

- **Local business (bakery, cafe, salon):** put the opening hours or best price in `hero.title` or
  `hero.facts`, list products in `services` with `price`, keep `hours` and `contact`.
- **Clinic or service with booking:** `look: "clean"`, phone number as a `hero.facts` item with
  `href: "tel:..."`, the same number in `cta` and `banner`, prices in `services` or `pricing.tables`.
- **Portfolio:** `look: "elegant"` or `"mono"`, `hero.layout: "poster"`, a long `gallery` with mixed
  `shape`, then `about`, `testimonials`, `contact`. Trim `order` to just those.
- **Product or app landing page:** `services` for features, `pricing.plans` for tiers, `faq`.
- **Dark site:** `mode: "dark"`.
- **Different fonts or rounder corners:** edit the block for your look in `public/theme.css`
  (system fonts only: the site makes no requests to other hosts).
- **Form that really sends:** `sendTo: "you@example.com"` opens the visitor's email app. With your own
  backend, use `action: "/api/contact"` instead: the form posts its fields there as JSON.
- **More pages:** keep one page and add sections. Visitors scroll, and the menu links jump to them.

## Run locally

`npx wrangler dev`, or any static server pointed at `public/`.
