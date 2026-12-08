// Draws the whole page from content.js. Text lives there, looks live in styles.css.
import { site } from "./content.js";

/* ---------- Small helpers ---------- */

// el("a", { class: "btn", href: "#x" }, "Label") builds one HTML element.
function el(tag, props = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (key === "html") node.innerHTML = value;
    else node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...kids.flat(Infinity).filter((kid) => kid != null && kid !== false && kid !== ""));
  return node;
}

const has = (v) => (Array.isArray(v) ? v.length > 0 : v && typeof v === "object" ? Object.keys(v).length > 0 : Boolean(v));
const link = (l, cls) => el("a", { class: cls, href: l.href || "#" }, l.label);
const pad = (n) => String(n).padStart(2, "0");

// "Plain and *highlighted* words" becomes text with <em> around the starred part.
const rich = (text) => String(text ?? "").split(/\*(.+?)\*/g).map((part, i) => (i % 2 ? el("em", {}, part) : part));

/* ---------- Icons (24x24 line drawings) ---------- */

const ICONS = {
  wheat: "M12 21V8m0 0c0-3 2-5 4-5 0 3-1 5-4 5Zm0 0C12 5 10 3 8 3c0 3 1 5 4 5Zm0 6c0-3 2-5 4-5 0 3-1 5-4 5Zm0 0c0-3-2-5-4-5 0 3 1 5 4 5Z",
  cup: "M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h2a2 2 0 0 1 0 5h-2M8 3v3m4-3v3",
  cake: "M4 20h16v-7H4v7Zm0-3c3 2 5-2 8 0s5-2 8 0M12 6v4m0-7v1",
  leaf: "M5 19C5 9 10 5 20 4c0 10-4 15-14 15Zm0 0 8-8",
  star: "m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.8l-5.4 3 1.1-6.1L3.2 9.4l6.1-.8L12 3Z",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2",
  pin: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Zm0-8.500a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  chat: "M4 5h16v11H10l-5 4v-4H4V5Z",
  bag: "M5 8h14l-1 12H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2",
  check: "m5 12.5 4.5 4.500L19 7.5",
  arrow: "M5 12h14m-5-5 5 5-5 5",
};

function icon(name, cls = "icon") {
  return el("span", { class: cls, "aria-hidden": "true", html: `<svg viewBox="0 0 24 24"><path d="${ICONS[name] || ICONS.star}"/></svg>` });
}

/* ---------- Generated artwork ----------
   Each drawing is a 100x125 SVG that only uses the classes a1..a5.
   styles.css gives those five classes a palette built from one colour,
   so the same drawing works for any hue and in light or dark. */

const shapes = (list) => list.join("");
const BG = '<rect class="a1" width="100" height="125"/>';

const ART = {
  // A sun over rolling hills.
  dawn: () => BG + '<circle class="a5" cx="66" cy="46" r="19"/>'
    + '<path class="a2" d="M0 78c18-16 34-16 52-4s32 10 48-6v57H0Z"/>'
    + '<path class="a3" d="M0 96c20-14 38-10 56 0s30 8 44-2v31H0Z"/>'
    + '<path class="a4" d="M0 113c22-10 44-6 62 2s26 4 38-2v12H0Z"/>',
  // Ripples growing from a corner.
  rings: () => BG + shapes([118, 96, 74, 52, 30, 12].map((r, i) => `<circle class="a${[2, 3, 5, 2, 4, 1][i]}" cx="16" cy="109" r="${r}"/>`)),
  // A quilt of quarter circles.
  tiles: () => {
    const cells = [];
    for (let y = 0; y < 5; y++) for (let x = 0; x < 4; x++) {
      const turn = (x * 3 + y * 5 + x * y) % 4;
      const dx = turn % 2 ? -25 : 25, dy = turn > 1 ? -25 : 25;
      const cx = x * 25 + (dx < 0 ? 25 : 0), cy = y * 25 + (dy < 0 ? 25 : 0);
      cells.push(`<path class="a${[3, 5, 2, 4][(x + y * 3) % 4]}" d="M${cx} ${cy}h${dx}a25 25 0 0 ${dx * dy > 0 ? 1 : 0} ${-dx} ${dy}Z"/>`);
    }
    return BG + shapes(cells);
  },
  // Layered waves.
  waves: () => BG + shapes([0, 1, 2, 3, 4].map((i) =>
    `<path class="a${[2, 5, 3, 2, 4][i]}" d="M0 ${30 + i * 21}q12.5-${11 - i} 25 0t25 0 25 0 25 0V125H0Z"/>`)),
  // A flower of eight petals.
  bloom: () => '<rect class="a2" width="100" height="125"/>'
    + shapes([0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<ellipse class="a${i % 2 ? 1 : 5}" cx="50" cy="35" rx="11" ry="25" transform="rotate(${i * 45} 50 62.5)"/>`))
    + '<circle class="a4" cx="50" cy="62.5" r="10"/>',
  // Doorways inside doorways.
  arch: () => BG + shapes([0, 1, 2, 3].map((i) => {
    const w = 84 - i * 21, x = (100 - w) / 2, top = 24 + i * 17 + w / 2;
    return `<path class="a${[2, 3, 5, 4][i]}" d="M${x} 125V${top}a${w / 2} ${w / 2} 0 0 1 ${w} 0V125Z"/>`;
  })),
};
const ART_NAMES = Object.keys(ART);

// One art tile. `hue` (0-360) picks its colour; without it the tile follows the accent colour, turned by `shift` degrees.
function art(kind, index = 0, { hue, shift = 0, cls = "" } = {}) {
  const draw = ART[kind] || ART[ART_NAMES[index % ART_NAMES.length]];
  const base = hue == null ? `oklch(from var(--accent) .7 clamp(.03, c, .14) calc(h + ${shift}))` : `oklch(.7 .13 ${hue})`;
  return el("div", { class: `art ${cls}`, style: `--art:${base}`,
    html: `<svg viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${draw()}</svg>` });
}

// A real photo if `image` is set, otherwise generated art.
function picture(item, index, options) {
  if (!item.image) return art(item.art, index, { hue: item.hue, ...options });
  return el("div", { class: `art ${options?.cls || ""}` }, el("img", { src: item.image, alt: item.caption || item.alt || "", loading: "lazy" }));
}

/* ---------- Section building blocks ---------- */

function head(d) {
  return el("header", { class: "head" },
    el("p", { class: "eyebrow" }, d.eyebrow),
    d.title && el("h2", {}, rich(d.title)),
    d.intro && el("p", { class: "lead" }, d.intro));
}

function section(id, d, ...kids) {
  return el("section", { id, class: `section s-${d.type || id}`, "data-tone": d.tone }, el("div", { class: "wrap" }, kids));
}

function heroArt(d) {
  const card = has(d.card) && el("div", { class: "hero-card" },
    d.card.label && el("p", { class: "tag" }, d.card.label),
    d.card.title && el("p", { class: "hero-card-title" }, d.card.title),
    d.card.text && el("p", {}, d.card.text));
  if (d.image) return el("div", { class: "hero-art photo" }, picture(d, 0), card);
  const piece = (kind, shift, cls) => art(kind, 0, { shift, cls });
  if (d.layout === "centered") {
    return el("div", { class: "hero-art parade" },
      piece("tiles", -30, "p1"), piece("bloom", 20, "p2"), piece("dawn", 0, "p3"), piece("rings", -15, "p4"), piece("arch", 30, "p5"), card);
  }
  return el("div", { class: "hero-art collage" },
    piece("dawn", 0, "c-main"), piece("tiles", -25, "c-chip"), piece("bloom", 20, "c-coin"), card);
}

/* ---------- Sections: one function per section type ----------
   Each gets its data from content.js and returns an element, or null to show nothing. */

const renderers = {
  hero(d) {
    const title = String(d.title || site.name);
    return el("section", { id: "hero", class: `hero hero-${d.layout === "centered" ? "centered" : "split"}` },
      el("div", { class: "wrap hero-inner" },
        el("div", { class: "hero-copy" },
          d.eyebrow && el("p", { class: "pill" }, d.eyebrow),
          el("h1", { class: title.length > 70 ? "long" : null }, rich(title)),
          d.text && el("p", { class: "lead" }, d.text),
          el("div", { class: "actions" },
            d.primary && el("a", { class: "btn", href: d.primary.href }, d.primary.label, icon("arrow", "btn-arrow")),
            d.secondary && link(d.secondary, "btn btn-ghost")),
          has(d.notes) && el("ul", { class: "notes" }, d.notes.map((n) => el("li", {}, n)))),
        heroArt(d)));
  },

  features(d, id) {
    if (!has(d.items)) return null;
    return section(id, d, head(d),
      el("div", { class: "grid" }, d.items.map((item, i) =>
        el("article", { class: "cell feature" },
          el("div", { class: "feature-top" }, icon(item.icon), el("span", { class: "num" }, pad(i + 1))),
          el("h3", {}, item.title), item.text && el("p", {}, item.text)))));
  },

  about(d, id) {
    return section(id, d,
      el("div", { class: "duo duo-even" },
        el("div", { class: "about-art" }, picture(d, 5, { shift: 10 })),
        el("div", { class: "about-copy" }, head(d),
          (d.paragraphs || []).map((p) => el("p", {}, p)),
          has(d.stats) && el("dl", { class: "stats" }, d.stats.map((s) =>
            el("div", {}, el("dt", {}, s.value), el("dd", {}, s.label)))))));
  },

  gallery(d, id) {
    if (!has(d.items)) return null;
    return section(id, d, head(d),
      el("div", { class: "gallery" }, d.items.map((item, i) =>
        el("figure", {}, picture(item, i),
          el("figcaption", {}, el("span", { class: "num" }, pad(i + 1)), item.caption)))));
  },

  testimonials(d, id) {
    if (!has(d.items)) return null;
    return section(id, d, head(d),
      el("div", { class: "grid grid-wide" }, d.items.map((t) =>
        el("figure", { class: "cell quote" },
          el("blockquote", {}, t.quote),
          el("figcaption", {},
            el("span", { class: "avatar", "aria-hidden": "true" }, String(t.name || "?").trim()[0]),
            el("span", {}, el("strong", {}, t.name), t.role && el("small", {}, t.role)))))));
  },

  pricing(d, id) {
    if (!has(d.tables) && !has(d.plans)) return null;
    const table = (t) => el("div", { class: "cell menu" },
      t.heading && el("h3", {}, t.heading),
      el("dl", {}, (t.rows || []).map(([label, value]) =>
        el("div", {}, el("dt", {}, label), el("span", { class: "dots" }), el("dd", {}, value)))));
    const plan = (p) => el("article", { class: `cell plan${p.featured ? " featured" : ""}` },
      el("h3", {}, p.name),
      el("p", { class: "price" }, p.price, p.period && el("small", {}, p.period)),
      p.text && el("p", {}, p.text),
      has(p.features) && el("ul", {}, p.features.map((f) => el("li", {}, icon("check", "tick"), f))),
      p.cta && link(p.cta, p.featured ? "btn" : "btn btn-ghost"));
    return section(id, d, head(d),
      has(d.plans) && el("div", { class: "grid plans" }, d.plans.map(plan)),
      has(d.tables) && el("div", { class: "grid grid-wide" }, d.tables.map(table)));
  },

  faq(d, id) {
    if (!has(d.items)) return null;
    return section(id, d,
      el("div", { class: "duo" }, head(d),
        el("div", { class: "faq" }, d.items.map((item) =>
          el("details", { name: id }, el("summary", {}, el("span", {}, item.q)), el("p", {}, item.a))))));
  },

  contact(d, id) {
    return section(id, d,
      el("div", { class: "duo duo-even" },
        el("div", {}, head(d),
          has(d.details) && el("dl", { class: "details" }, d.details.map((x) =>
            el("div", {}, el("dt", {}, x.label), el("dd", {}, x.href ? el("a", { href: x.href }, x.value) : x.value))))),
        has(d.form) && contactForm(d.form)));
  },
};

/* ---------- Contact form ---------- */

function field(id, label, props = {}) {
  const shared = { id, name: id, required: true, "aria-describedby": `${id}-err` };
  const input = props.rows ? el("textarea", { ...shared, rows: props.rows })
    : el("input", { ...shared, type: props.type || "text", autocomplete: props.autocomplete });
  return el("div", { class: "field" }, el("label", { for: id }, label), input, el("p", { class: "err", id: `${id}-err` }));
}

function contactForm(cfg) {
  const labels = cfg.labels || {};
  const form = el("form", { class: "form", novalidate: true },
    cfg.title && el("h3", {}, cfg.title),
    field("name", labels.name || "Your name", { autocomplete: "name" }),
    field("email", labels.email || "Email", { type: "email", autocomplete: "email" }),
    field("message", labels.message || "Message", { rows: 4 }),
    el("button", { class: "btn", type: "submit" }, cfg.submit || "Send", icon("arrow", "btn-arrow")));
  const again = el("button", { class: "btn btn-ghost", type: "button" }, cfg.again || "Write another");
  const sent = el("div", { class: "sent", role: "status", tabindex: "-1", hidden: true },
    icon("check", "sent-mark"),
    el("h3", {}, cfg.successTitle || "Thank you"),
    el("p", {}, cfg.success || "We will be in touch soon."), again);
  const showSent = (on) => { form.hidden = on; sent.hidden = !on; (on ? sent : form.elements[0]).focus(); };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const bad = [...form.querySelectorAll("input, textarea")].filter((input) => !checkField(input));
    if (bad.length) return bad[0].focus();
    // TODO send: post new FormData(form) to your backend here (see README), then show the success state.
    form.reset();
    showSent(true);
  });
  // Once a field has shown an error, re-check it as the visitor types.
  form.addEventListener("input", (event) => event.target.hasAttribute("aria-invalid") && checkField(event.target));
  again.addEventListener("click", () => showSent(false));
  return el("div", { class: "form-card" }, form, sent);
}

// Shows or clears the error under one field. Returns true when the field is fine.
function checkField(input) {
  const message = !input.value.trim() ? "Please fill this in."
    : input.validity.typeMismatch ? "That does not look like an email address." : "";
  document.getElementById(`${input.id}-err`).textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
  return !message;
}

/* ---------- Header, mobile menu, footer ---------- */

function renderHeader() {
  const header = document.getElementById("header");
  const nav = el("nav", { id: "nav", class: "nav", "aria-label": "Main" },
    el("div", { class: "nav-links" }, (site.nav || []).map((l) => link(l))),
    site.navCta && link(site.navCta, "btn btn-small"));
  const toggle = el("button", { class: "menu-btn", type: "button", "aria-expanded": "false", "aria-controls": "nav" },
    el("span", { class: "sr" }, "Menu"), el("i"), el("i"));
  header.append(el("div", { class: "wrap bar" },
    el("a", { class: "brand", href: "#top" }, el("span", { class: "brand-mark", "aria-hidden": "true" }), el("span", {}, site.name)),
    toggle, nav));

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", open);
    header.toggleAttribute("data-open", open);
    document.documentElement.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => setOpen(!header.hasAttribute("data-open")));
  nav.addEventListener("click", (event) => event.target.closest("a") && setOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.hasAttribute("data-open")) { setOpen(false); toggle.focus(); }
  });

  // Switch to the menu button whenever the links do not fit on one line (any screen, any number of links).
  const fit = () => {
    header.removeAttribute("data-compact");
    const compact = nav.scrollWidth > nav.clientWidth + 1;
    header.toggleAttribute("data-compact", compact);
    if (!compact) setOpen(false);
  };
  new ResizeObserver(fit).observe(header);
  fit();

  const onScroll = () => header.toggleAttribute("data-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// Marks the nav link of the section currently on screen.
function watchSections() {
  const links = [...document.querySelectorAll("#nav .nav-links a")];
  const spy = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const a of links) a.toggleAttribute("aria-current", a.getAttribute("href") === `#${entry.target.id}`);
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  for (const part of document.querySelectorAll("main > section")) spy.observe(part);
}

function renderFooter() {
  const f = site.footer || {};
  const column = (title, items) => has(items) && el("div", {}, el("h3", {}, title), el("ul", {}, items.map((item) => el("li", {}, item))));
  const details = (site.order || []).includes("contact") ? site.contact?.details || [] : [];
  document.getElementById("footer").append(el("div", { class: "wrap" },
    el("div", { class: "foot-top" },
      el("div", { class: "foot-brand" }, el("p", { class: "foot-name" }, site.name), site.tagline && el("p", {}, site.tagline)),
      el("div", { class: "foot-cols" },
        column("Explore", [...document.querySelectorAll("#nav .nav-links a")].map((a) => el("a", { href: a.getAttribute("href") }, a.textContent))),
        column("Contact", details.map((x) => (x.href ? el("a", { href: x.href }, x.value) : x.value))),
        column("Follow", (f.links || []).map((l) => link(l))))),
    el("div", { class: "foot-base" },
      el("p", {}, `© ${new Date().getFullYear()} ${site.name}. `, f.text),
      el("a", { href: "#top" }, "Back to top"))));
}

/* ---------- Put the page together ---------- */

function render() {
  document.title = site.tagline ? `${site.name} - ${site.tagline}` : site.name;
  if (site.accent) document.documentElement.style.setProperty("--accent", site.accent);
  document.body.dataset.look = site.look === "soft" ? "soft" : "editorial";

  const main = document.getElementById("main");
  for (const name of site.order || []) {
    const data = site[name];
    const draw = renderers[data?.type || name]; // a key like `services: { type: "features", ... }` reuses a renderer
    const part = has(data) && draw ? draw(data, name) : null;
    if (part) main.append(part);
  }

  // Drop nav links that point at sections which are not on the page.
  site.nav = (site.nav || []).filter((l) => !l.href?.startsWith("#") || document.getElementById(l.href.slice(1)));
  renderHeader();
  renderFooter();
  watchSections();
}

render();
