// All text and data for the site. The page is drawn from this one object.
// Delete a key (or take its name out of `order`) to remove that section.
// Placeholder content for a made-up bakery: replace all of it.
export const site = {
  name: "Larkspur Bakery",
  tagline: "Bread, pastries and coffee, baked before sunrise.",
  accent: "", // optional CSS colour that overrides --accent in styles.css, e.g. "#2f6f4f"

  // Overall section style: "editorial" (numbered headings, fine rules, no boxes)
  // or "soft" (centred headings, rounded cards with shadows).
  look: "editorial",

  // Sections render in this order. Each name is a key below.
  // Any section can also set tone: "plain" | "tint" | "contrast" for its background.
  order: ["hero", "features", "about", "gallery", "testimonials", "pricing", "faq", "contact"],

  nav: [
    { label: "Menu", href: "#features" },
    { label: "Our story", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Prices", href: "#pricing" },
    { label: "Questions", href: "#faq" },
  ],
  navCta: { label: "Order ahead", href: "#contact" },

  hero: {
    layout: "split", // "split" (text beside the artwork) or "centered" (text above a row of artwork)
    eyebrow: "Open daily from 7am",
    title: "Baked fresh every morning, *down the street* from you.", // *stars* mark the highlighted words
    text: "Slow-risen sourdough, buttery croissants and strong coffee, made in small batches by a team that knows your name.",
    primary: { label: "See what's baking", href: "#features" },
    secondary: { label: "Find us", href: "#contact" },
    notes: ["Stone oven", "Local flour", "Open 7 days"],
    // Small card floating over the artwork. Delete it if you do not need it.
    card: { label: "Today's bake", title: "Seeded rye and cardamom buns", text: "Out of the oven at 7:30am" },
    // image: "photo.jpg", // a real photo in public/ replaces the generated artwork
  },

  features: {
    eyebrow: "Menu",
    title: "A short menu, *done well*",
    intro: "Everything is mixed, shaped and baked on site, and when it is gone it is gone.",
    // icon: wheat, cup, cake, leaf, star, heart, clock, pin, chat, bag, check
    items: [
      { icon: "wheat", title: "Sourdough", text: "Long-fermented loaves with a crisp crust and a soft, tangy crumb." },
      { icon: "cup", title: "Pastries and coffee", text: "Croissants, morning buns and seasonal fruit tarts, with coffee to match." },
      { icon: "cake", title: "Celebration cakes", text: "Custom cakes for birthdays and weddings. Order a week ahead." },
      { icon: "leaf", title: "Vegan and gluten-free", text: "A daily rotation of treats that everyone at the table can share." },
    ],
  },

  about: {
    tone: "tint",
    eyebrow: "Our story",
    title: "A small bakery with *big ovens*",
    paragraphs: [
      "Larkspur started as a market stall and grew into a corner shop with a stone oven and a line out the door on Saturdays.",
      "We use local flour, real butter and time. No shortcuts, no preservatives.",
    ],
    stats: [
      { value: "15", label: "years baking" },
      { value: "40+", label: "bakes a week" },
      { value: "6am", label: "ovens on" },
    ],
    // image: "team.jpg",
  },

  gallery: {
    eyebrow: "Gallery",
    title: "From the counter",
    intro: "A few things you might find when you walk in.",
    // hue (0-360) colours the generated tile. art picks its drawing: dawn, rings, tiles, waves, bloom, arch.
    // Add image: "file.jpg" to use a real photo from public/ instead.
    items: [
      { caption: "Morning loaves", hue: 45, art: "dawn" },
      { caption: "Cardamom buns", hue: 25, art: "rings" },
      { caption: "Berry tarts", hue: 350, art: "bloom" },
      { caption: "Seeded rye", hue: 75, art: "tiles" },
      { caption: "Flat whites", hue: 55, art: "waves" },
      { caption: "Lemon cake", hue: 95, art: "arch" },
    ],
  },

  testimonials: {
    tone: "contrast",
    eyebrow: "Kind words",
    title: "What the neighbours say",
    items: [
      { quote: "The best sourdough in the neighbourhood. I plan my Saturday around it.", name: "Sample Customer", role: "Regular" },
      { quote: "They made our wedding cake and it vanished in ten minutes.", name: "Another Customer", role: "Wedding client" },
      { quote: "Friendly staff, warm room, perfect croissant.", name: "Third Customer", role: "Neighbour" },
    ],
  },

  // Price lists or opening hours go in `tables` (rows are [label, value]).
  // For product tiers use `plans` instead:
  // plans: [{ name: "Starter", price: "$9", period: "per month", text: "For trying it out.",
  //           features: ["One thing", "Another"], cta: { label: "Choose", href: "#contact" }, featured: true }]
  pricing: {
    eyebrow: "Prices and hours",
    title: "Simple prices, *early hours*",
    tables: [
      { heading: "Favourites", rows: [["Sourdough loaf", "$7"], ["Croissant", "$4"], ["Cardamom bun", "$4.50"], ["Flat white", "$4"], ["Slice of cake", "$6"]] },
      { heading: "Opening hours", rows: [["Monday to Friday", "7am - 5pm"], ["Saturday", "7am - 4pm"], ["Sunday", "8am - 2pm"]] },
    ],
  },

  faq: {
    tone: "tint",
    eyebrow: "Questions",
    title: "Good to know",
    intro: "Not answered here? Send us a message below.",
    items: [
      { q: "Can I order a custom cake?", a: "Yes. Send us a message at least a week ahead with the date, size and flavour." },
      { q: "Do you have gluten-free options?", a: "Every day, though we bake in a kitchen that also uses wheat flour." },
      { q: "Do you take card payments?", a: "We take cards and cash." },
      { q: "Can I reserve a loaf?", a: "Message us before 5pm and we will keep one behind the counter for the next morning." },
    ],
  },

  contact: {
    eyebrow: "Visit",
    title: "Come say *hello*",
    intro: "Message us or drop by. We usually reply the same day.",
    details: [
      { label: "Address", value: "12 Example Street, Sampletown" },
      { label: "Phone", value: "(555) 010-0123", href: "tel:+15550100123" },
      { label: "Email", value: "hello@example.com", href: "mailto:hello@example.com" },
    ],
    // Delete `form` to show only the details.
    form: {
      title: "Send a message",
      submit: "Send message",
      successTitle: "Message ready",
      success: "Thanks! This sample form does not send anywhere yet. Connect it in app.js (see the README).",
    },
  },

  footer: {
    text: "Made with flour and butter.",
    links: [
      { label: "Photo feed", href: "#" },
      { label: "Newsletter", href: "#" },
    ],
  },
};
