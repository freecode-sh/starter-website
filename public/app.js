import { site } from "./content.js";

const ICONS = {
  wheat: '<path d="M12 21V8m0 0c0-3 2-5 4-5 0 3-1 5-4 5Zm0 0C12 5 10 3 8 3c0 3 1 5 4 5Zm0 6c0-3 2-5 4-5 0 3-1 5-4 5Zm0 0c0-3-2-5-4-5 0 3 1 5 4 5Z"/>',
  cup: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h2a2 2 0 0 1 0 5h-2M8 3v3m4-3v3"/>',
  cake: '<path d="M4 20h16v-7H4v7Zm0-3c3 2 5-2 8 0s5-2 8 0M12 6v4M12 3v1"/>',
  leaf: '<path d="M5 19C5 9 10 5 20 4c0 10-4 15-14 15Zm0 0 8-8"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.8 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8L12 3Z"/>',
};

const el = (tag, props = {}, ...kids) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else node.setAttribute(k, v === true ? "" : v);
  }
  node.append(...kids.flat(Infinity).filter((k) => k != null));
  return node;
};

const has = (v) => (Array.isArray(v) ? v.length > 0 : v && typeof v === "object" ? Object.keys(v).length > 0 : Boolean(v));
const icon = (name) => el("span", { class: "icon", html: `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.star}</svg>` });
const link = (l, cls) => el("a", { class: cls, href: l.href }, l.label);

function heading(title, intro) {
  return [el("h2", {}, title), intro && el("p", { class: "lead" }, intro)];
}

function section(id, ...kids) {
  return el("section", { id, class: "section" }, el("div", { class: "wrap" }, kids));
}

const renderers = {
  hero(d) {
    return el("section", { id: "hero", class: "hero" },
      el("div", { class: "wrap hero-inner" },
        d.eyebrow && el("p", { class: "eyebrow" }, d.eyebrow),
        el("h1", {}, d.title),
        d.text && el("p", { class: "lead" }, d.text),
        el("div", { class: "actions" },
          d.primary && link(d.primary, "btn"),
          d.secondary && link(d.secondary, "btn btn-ghost"))));
  },

  features(d) {
    return section("features", heading(d.title, d.intro),
      el("div", { class: "grid" }, d.items.map((i) =>
        el("article", { class: "card" }, icon(i.icon), el("h3", {}, i.title), el("p", {}, i.text)))));
  },

  about(d) {
    return section("about",
      el("div", { class: "split" },
        el("div", {}, el("h2", {}, d.title), (d.paragraphs || []).map((p) => el("p", {}, p))),
        has(d.stats) && el("dl", { class: "stats" }, d.stats.map((s) =>
          el("div", {}, el("dt", {}, s.value), el("dd", {}, s.label))))));
  },

  gallery(d) {
    return section("gallery", heading(d.title, d.intro),
      el("div", { class: "gallery" }, d.items.map((i) => {
        const art = i.image
          ? el("img", { src: i.image, alt: i.caption || "", loading: "lazy" })
          : el("div", { class: "tile", style: `--hue:${i.hue ?? 30}`, role: "img", "aria-label": i.caption || "Placeholder image",
              html: '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="30" cy="35" r="18"/><path d="M0 100 40 55l25 25 15-15 20 20v15Z"/></svg>' });
        return el("figure", {}, art, i.caption && el("figcaption", {}, i.caption));
      })));
  },

  testimonials(d) {
    return section("testimonials", heading(d.title),
      el("div", { class: "grid" }, d.items.map((t) =>
        el("figure", { class: "card quote" },
          el("blockquote", {}, t.quote),
          el("figcaption", {}, el("strong", {}, t.name), t.role && ` - ${t.role}`)))));
  },

  pricing(d) {
    return section("pricing", heading(d.title, d.intro),
      el("div", { class: "tables" }, d.tables.map((t) =>
        el("table", {}, el("caption", {}, t.heading),
          el("tbody", {}, t.rows.map(([a, b]) => el("tr", {}, el("th", { scope: "row" }, a), el("td", {}, b))))))));
  },

  faq(d) {
    return section("faq", heading(d.title, d.intro),
      el("div", { class: "faq" }, d.items.map((i) =>
        el("details", {}, el("summary", {}, i.q), el("p", {}, i.a)))));
  },

  contact(d) {
    return section("contact",
      el("div", { class: "split" },
        el("div", {}, heading(d.title, d.intro),
          has(d.details) && el("ul", { class: "details" }, d.details.map((x) =>
            el("li", {}, el("span", {}, x.label), x.href ? el("a", { href: x.href }, x.value) : x.value)))),
        has(d.form) && contactForm(d.form)));
  },
};

function field(id, label, props = {}) {
  const input = props.tag === "textarea" ? el("textarea", { id, name: id, rows: 4, required: true })
    : el("input", { id, name: id, type: props.type || "text", required: true, autocomplete: props.auto });
  input.setAttribute("aria-describedby", `${id}-err`);
  return el("div", { class: "field" }, el("label", { for: id }, label), input, el("p", { class: "err", id: `${id}-err` }));
}

function contactForm(cfg) {
  const form = el("form", { class: "form", novalidate: true },
    field("name", "Your name", { auto: "name" }),
    field("email", "Email", { type: "email", auto: "email" }),
    field("message", "Message", { tag: "textarea" }),
    el("button", { class: "btn", type: "submit" }, cfg.submit || "Send"),
    el("p", { class: "ok", role: "status" }));
  form.addEventListener("submit", (e) => onSubmit(e, form, cfg));
  return form;
}

function onSubmit(e, form, cfg) {
  e.preventDefault();
  let firstBad = null;
  for (const input of form.querySelectorAll("input, textarea")) {
    const msg = input.validity.valueMissing || !input.value.trim() ? "This field is required."
      : input.validity.typeMismatch ? "Enter a valid email address." : "";
    form.querySelector(`#${input.id}-err`).textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (msg && !firstBad) firstBad = input;
  }
  const ok = form.querySelector(".ok");
  if (firstBad) { ok.textContent = ""; firstBad.focus(); return; }
  // TODO send: post new FormData(form) to your backend here (see README).
  form.reset();
  ok.textContent = cfg.success || "Thanks! We will be in touch.";
}

function renderHeader() {
  const nav = el("nav", { id: "nav", class: "nav", "aria-label": "Main" },
    (site.nav || []).map((l) => link(l)), site.navCta && link(site.navCta, "btn btn-small"));
  const toggle = el("button", { class: "menu-btn", type: "button", "aria-expanded": "false", "aria-controls": "nav", "aria-label": "Menu" },
    el("span"), el("span"), el("span"));
  const header = document.getElementById("header");
  header.append(el("div", { class: "wrap bar" }, el("a", { class: "brand", href: "#hero" }, site.name), toggle, nav));
  const setOpen = (open) => { toggle.setAttribute("aria-expanded", open); nav.classList.toggle("open", open); };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => e.target.closest("a") && setOpen(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
}

function renderFooter() {
  const f = site.footer || {};
  document.getElementById("footer").append(el("div", { class: "wrap foot" },
    el("p", {}, `© ${new Date().getFullYear()} ${site.name}. `, f.text),
    has(f.links) && el("div", { class: "foot-links" }, f.links.map((l) => link(l)))));
}

function render() {
  document.title = site.tagline ? `${site.name} - ${site.tagline}` : site.name;
  if (site.accent) document.documentElement.style.setProperty("--accent", site.accent);
  renderHeader();
  const main = document.getElementById("main");
  for (const name of site.order || []) {
    const data = site[name];
    if (renderers[name] && has(data) && (name === "hero" || name === "about" || name === "contact" || has(data.items || data.tables))) {
      main.append(renderers[name](data));
    }
  }
  // Hide nav links whose section is not on the page.
  for (const a of document.querySelectorAll("#nav a[href^='#']")) {
    if (!document.querySelector(a.getAttribute("href"))) a.remove();
  }
  renderFooter();
}

render();
