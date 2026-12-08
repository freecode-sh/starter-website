// All text and data for the site. Delete a key to remove its section.
// Placeholder content for a made-up bakery.
export const site = {
  name: "Larkspur Bakery",
  tagline: "Bread, pastries and coffee since 2009",
  accent: "", // optional CSS color overriding --accent, e.g. "#c2410c"

  // Sections render in this order. Names match the keys below.
  order: ["hero", "features", "about", "gallery", "testimonials", "pricing", "faq", "contact"],

  nav: [
    { label: "Menu", href: "#features" },
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Prices", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  navCta: { label: "Order ahead", href: "#contact" },

  hero: {
    eyebrow: "Open daily from 7am",
    title: "Baked fresh every morning, down the street from you.",
    text: "Slow-risen sourdough, buttery croissants and strong coffee, made in small batches by a team that knows your name.",
    primary: { label: "See what's baking", href: "#features" },
    secondary: { label: "Find us", href: "#contact" },
  },

  features: {
    title: "What we bake",
    intro: "A short menu, done well. Everything is made on site before sunrise.",
    items: [
      { icon: "wheat", title: "Sourdough", text: "Long-fermented loaves with a crisp crust and a soft, tangy crumb." },
      { icon: "cup", title: "Pastries", text: "Croissants, morning buns and seasonal fruit tarts, baked in batches." },
      { icon: "cake", title: "Celebration cakes", text: "Custom cakes for birthdays and weddings. Order a week ahead." },
      { icon: "leaf", title: "Vegan and gluten-free", text: "A daily rotation of treats that everyone at the table can share." },
    ],
  },

  about: {
    title: "A small bakery with big ovens",
    paragraphs: [
      "Larkspur started as a market stall and grew into a corner shop with a stone oven and a line out the door on Saturdays.",
      "We use local flour, real butter and time. No shortcuts, no preservatives.",
    ],
    stats: [
      { value: "15", label: "years baking" },
      { value: "40+", label: "items a week" },
      { value: "6am", label: "ovens on" },
    ],
  },

  gallery: {
    title: "From the counter",
    // hue (0-360) colors the placeholder tile. Add image: "file.jpg" to use a real photo.
    items: [
      { caption: "Morning loaves", hue: 32 },
      { caption: "Cardamom buns", hue: 18 },
      { caption: "Berry tarts", hue: 340 },
      { caption: "Seeded rye", hue: 48 },
      { caption: "Flat whites", hue: 24 },
      { caption: "Lemon cake", hue: 56 },
    ],
  },

  testimonials: {
    title: "Kind words",
    items: [
      { quote: "The best sourdough in the neighbourhood. I plan my Saturday around it.", name: "Sample Customer", role: "Regular" },
      { quote: "They made our wedding cake and it vanished in ten minutes.", name: "Another Customer", role: "Wedding client" },
      { quote: "Friendly staff, warm room, perfect croissant.", name: "Third Customer", role: "Neighbour" },
    ],
  },

  // A table of prices or opening hours. Rows are [label, value].
  pricing: {
    title: "Prices and hours",
    tables: [
      { heading: "Favourites", rows: [["Sourdough loaf", "$7"], ["Croissant", "$4"], ["Cardamom bun", "$4.50"], ["Flat white", "$4"], ["Slice of cake", "$6"]] },
      { heading: "Opening hours", rows: [["Monday - Friday", "7am - 5pm"], ["Saturday", "7am - 4pm"], ["Sunday", "8am - 2pm"]] },
    ],
  },

  faq: {
    title: "Questions",
    items: [
      { q: "Can I order a custom cake?", a: "Yes. Send us a message at least a week ahead with the date, size and flavour." },
      { q: "Do you have gluten-free options?", a: "Every day, though we bake in a kitchen that also uses wheat flour." },
      { q: "Do you take card payments?", a: "We take cards and cash." },
    ],
  },

  contact: {
    title: "Come say hello",
    intro: "Message us or drop by. We usually reply the same day.",
    details: [
      { label: "Address", value: "12 Example Street, Sampletown" },
      { label: "Phone", value: "(555) 010-0123", href: "tel:+15550100123" },
      { label: "Email", value: "hello@example.com", href: "mailto:hello@example.com" },
    ],
    form: {
      submit: "Send message",
      success: "Thanks! Your message is ready to send once the form is connected.",
    },
  },

  footer: {
    text: "Made with flour and butter.",
    links: [
      { label: "Instagram", href: "#" },
      { label: "Facebook", href: "#" },
    ],
  },
};
