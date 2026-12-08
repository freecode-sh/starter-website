// The whole site: words, sections, look and pictures. Sample content for a made-up bike
// workshop: replace all of it. README.md lists every option, drawing and icon.
export const site = {
  name: "Kestrel Cycle Works",
  tagline: "Bike repairs, servicing and custom builds.", // also the tab title and search description
  look: "bold", // editorial | bold | soft | clean | mono | elegant
  accent: "", // any CSS colour, e.g. "#2f6f4f". Empty keeps the look's own colour.
  mode: "auto", // auto | light | dark
  cta: { label: "Book a service", href: "#contact" }, // button in the header

  // Sections appear in this order. Delete a name to hide that section.
  order: ["hero", "services", "about", "gallery", "team", "testimonials", "pricing", "hours", "faq", "banner", "contact"],

  hero: {
    layout: "split", // split (words beside the picture) | poster (huge centred words, pictures below)
    eyebrow: "Open today until 6pm",
    title: "Fixed by *Friday*, or it's free.", // *stars* highlight words
    text: "Drop your bike in on the way to work. We fix everything from school bikes to race machines.",
    primary: { label: "Book a service", href: "#contact" },
    secondary: { label: "See prices", href: "#pricing" },
    facts: [
      { value: "8 to 6", label: "Monday to Saturday" },
      { value: "$45", label: "Basic tune-up" },
      { value: "(555) 010-0123", label: "Call the workshop", href: "tel:+15550100123" },
    ],
    art: ["bike", "wrench", "gear"], // 1 to 3 drawings, or image: "photo.jpg"
  },

  services: {
    eyebrow: "Services",
    title: "Whatever it needs, *we do it*",
    intro: "Every job starts with a free check and a fixed quote.",
    items: [
      { icon: "wrench", title: "Tune-up", text: "Gears, brakes, bearings and a full safety check.", price: "$45" },
      { icon: "bolt", title: "E-bike care", text: "Battery health, motor diagnostics and firmware.", price: "$80" },
      { icon: "sparkle", title: "Full rebuild", text: "Stripped to the frame, cleaned and rebuilt.", price: "$190", per: "plus parts" },
    ],
  },

  about: {
    eyebrow: "About",
    title: "A workshop, *not a showroom*",
    paragraphs: ["Kestrel began in a garage with one stand and a borrowed pump. Today three mechanics fix what you ride."],
    stats: [{ value: "12", label: "years open" }, { value: "40", label: "bikes a week" }, { value: "4.9", label: "average review" }],
    art: "gear", // or image: "team.jpg"
  },

  gallery: {
    eyebrow: "Work",
    title: "On the stand this week",
    items: [ // art or image, plus optional note, hue (0-360), shape: "wide" | "square"
      { caption: "Steel tourer rebuild", art: "bike", note: "3 days" },
      { caption: "Brake bleed", art: "drop", note: "1 hour" },
      { caption: "Custom wheel build", art: "ripples", note: "2 days" },
    ],
  },

  team: {
    eyebrow: "Team",
    title: "Who has your bike",
    items: [ // add image: "name.jpg" for a photo
      { name: "Sam Example", role: "Head mechanic" },
      { name: "Alex Sample", role: "E-bike specialist" },
      { name: "Jo Placeholder", role: "Front desk" },
    ],
  },

  testimonials: {
    eyebrow: "Reviews",
    title: "Riders say",
    items: [
      { quote: "Dropped it off at eight, rode it home at five. Shifts better than new.", name: "Sample Rider", role: "Commuter" },
      { quote: "Honest advice. They talked me out of a repair I did not need.", name: "Another Rider", role: "Weekend rider" },
    ],
  },

  pricing: {
    eyebrow: "Prices",
    title: "Fixed prices, *no surprises*",
    tables: [ // rows are [label, value, optional small note]
      { heading: "Servicing", rows: [["Basic tune-up", "$45"], ["Full service", "$95", "Includes cables"], ["Complete rebuild", "$190"]] },
      { heading: "Repairs", rows: [["Puncture", "$12"], ["Brake pads, per wheel", "$18"]] },
    ],
  },

  hours: {
    eyebrow: "Hours",
    title: "Open early, *six days*",
    rows: [["Monday to Friday", "8am to 6pm"], ["Saturday", "9am to 4pm"], ["Sunday", "Closed"]],
    note: "Late pick-up until 7pm on Thursdays.",
  },

  faq: {
    eyebrow: "Questions",
    title: "Good to know",
    items: [
      { q: "Do I need to book?", a: "Booking guarantees a slot. Walk-ins are welcome when a stand is free." },
      { q: "Can I borrow a bike?", a: "Yes, loan bikes are free during any full service." },
    ],
  },

  banner: { title: "Squeaky brakes? *Call (555) 010-0123*", primary: { label: "Call now", href: "tel:+15550100123" } },

  contact: {
    eyebrow: "Contact",
    title: "Book your bike *in*",
    intro: "We reply the same day with a quote.",
    details: [
      { label: "Address", value: "12 Example Street, Sampletown" },
      { label: "Phone", value: "(555) 010-0123", href: "tel:+15550100123" },
      { label: "Email", value: "hello@example.com", href: "mailto:hello@example.com" },
    ],
    // sendTo opens the visitor's email app with the message. Delete `form` to show details only.
    form: { title: "Book a service", fields: ["name", "email", "phone", "message"], submit: "Send booking", sendTo: "hello@example.com" },
  },

  footer: { text: "Ride safe.", links: [{ label: "Photo feed", href: "#" }] },
};
