/* ------------------------------------------------------------------
   SAJAWAT HOUSE: EVERYTHING YOU WILL WANT TO EDIT LIVES IN THIS FILE.
   Leave a value as "" and the site shows a clear placeholder instead.
------------------------------------------------------------------- */
window.SAJAWAT = {
  contact: {
    whatsapp: "",   // Country code + number, digits only. Example format: "91XXXXXXXXXX"
    phone: "",      // As it should be displayed
    email: "",
    address: "",    // Studio / office address
    hours: "",      // Example format: "Mon to Sat, 10am to 7pm"
  },

  // Optional: paste a form endpoint (Formspree, Apps Script, etc.) to also
  // receive enquiries there. When empty, the form opens WhatsApp.
  formEndpoint: "",

  social: {
    instagram: "https://www.instagram.com/sajawat.house/",
    facebook: "",   // Hidden on the site until filled in
    youtube: "",
    pinterest: "",
  },

  /* COLLECTION
     price: "" shows "Price on enquiry". Otherwise type it exactly as it
     should appear, for example "From ₹XX,XXX".
     category must match one of the ids in `categories`.                */
  categories: [
    { id: "welcome",    name: "Floral welcomes" },
    { id: "weddings",   name: "Weddings" },
    { id: "sangeet",    name: "Sangeet and stage" },
    { id: "social",     name: "Carnivals and social" },
    { id: "devotional", name: "Devotional" },
  ],

  products: [
    {
      id: "petal-path", name: "Petal Path Welcome", category: "welcome", price: "",
      image: "assets/petal-path.webp", alt: "Walkway of white petals edged with deep pink rose petals",
      short: "A white petal walkway bordered in rose.",
      detail: "A walkway of white petals edged with rose petals, with fresh flower arrangements along the way. Made for a bride's first steps into her new home.",
      post: "https://www.instagram.com/reel/Dg7eO3puVXb/",
    },
    {
      id: "urli", name: "Urli and Diya Setting", category: "welcome", price: "",
      image: "assets/urli.webp", alt: "Brass bowl of rose petals ringed by golden diyas and white chrysanthemums",
      short: "Rose petals ringed with diyas and white blooms.",
      detail: "A bowl of rose petals surrounded by golden diyas and white chrysanthemums. A finishing detail for entrances and rituals.",
      post: "https://www.instagram.com/reel/Dg7eO3puVXb/",
    },
    {
      id: "doorway", name: "Fresh Flower Doorway", category: "welcome", price: "",
      image: "assets/door.webp", alt: "Doorway framed with white and red fresh flowers and striped leaves",
      short: "A doorway framed in white and red blooms.",
      detail: "White chrysanthemums, red flowers and variegated leaves worked into a full frame around the entrance.",
      post: "https://www.instagram.com/reel/Dg7eO3puVXb/",
    },
    {
      id: "royal-reception", name: "Royal Entry", category: "weddings", price: "",
      image: "assets/royal-entry.webp", alt: "Groom revealed between red and gold drapes held by attendants", pos: "50% 60%",
      short: "Red drapes and a staged reveal for the couple.",
      detail: "A Maharaja-themed reception entry: red and gold drapes, attendants in costume and a staged reveal for the couple.",
      post: "https://www.instagram.com/reel/DhdPEznum6Y/",
    },
    {
      id: "baraat", name: "Baraat on Wheels", category: "weddings", price: "",
      image: "assets/baraat.webp", alt: "Baraat dancing with the groom under a woven bamboo tunnel", pos: "50% 100%",
      short: "A grand entry for the groom and his baraat.",
      detail: "A moving baraat celebration for the groom's entry, with concept, production and execution by Sajawat.",
      post: "https://www.instagram.com/reel/DhewXZxOoqS/",
    },
    {
      id: "sangeet", name: "Sangeet Stage and Lights", category: "sangeet", price: "",
      image: "assets/stage.webp", alt: "Guests in front of a stage lit with blue beams at night", pos: "50% 100%",
      short: "Decor, sound and lighting for the big night.",
      detail: "Concept, decor, sound, lights and production for a sangeet night, handled together.",
      post: "https://www.instagram.com/reel/DhPWAw6ufVU/",
    },
    {
      id: "fireworks", name: "Fireworks Finale", category: "sangeet", price: "",
      image: "assets/fireworks.webp", alt: "Green fireworks bursting above a lit outdoor stage", pos: "50% 100%",
      short: "A timed display above the stage.",
      detail: "A fireworks display for sangeets, receptions and celebrations. Subject to venue rules and local permissions.",
      post: "https://www.instagram.com/reel/Dg1dCNWuVL_/",
    },
    {
      id: "carnival", name: "Carnival by Sajawat", category: "social", price: "",
      image: "assets/carnival.webp", alt: "Purple draped archway with lilac flowers leading to a carnival party",
      short: "Draped arches, florals and a full day of fun.",
      detail: "A complete carnival, from concept and decor to production and management. This one was staged at Kayo Resort, Pench.",
      post: "https://www.instagram.com/reel/DhNqqSmOLP1/",
    },
    {
      id: "shringar", name: "Shyam Baba Shringar", category: "devotional", price: "",
      image: "assets/shringar.webp", alt: "Circular floral shringar with marigold strings and banana leaves", pos: "50% 40%",
      short: "A floral darbar made with devotion.",
      detail: "Flower shringar with marigold strings and fresh leaves, created at Agrasen Bhawan, Ravi Nagar, Nagpur.",
      post: "https://www.instagram.com/reel/DhccAqVujaz/",
    },
  ],

  /* REVIEWS: these are samples. Replace the text and name with a real
     client's words, then set sample: false to remove the "Sample" label. */
  reviews: [
    { sample: true, text: "This space is for a bride or groom to describe how their wedding decor looked and felt on the day.", name: "Client name", event: "Wedding, venue" },
    { sample: true, text: "This space is for a family to share what it was like to walk into their bride welcome or sangeet setup.", name: "Client name", event: "Bride welcome, city" },
    { sample: true, text: "This space is for a company to say how planning and production were handled at their event.", name: "Client name, company", event: "Corporate event" },
  ],

  gallery: [
    { code: "Dg7eO3puVXb", alt: "Petal pathway for a bride welcome", label: "Bride welcome" },
    { code: "DhdPEznum6Y", alt: "Couple on stage under fireworks", label: "Royal reception" },
    { code: "DhccAqVujaz", alt: "Floral shringar for Shyam Baba", label: "Shyam Baba shringar" },
    { code: "DhewXZxOoqS", alt: "Baraat dancing under a bamboo tunnel", label: "Baraat on Wheels" },
    { code: "DhNqqSmOLP1", alt: "Purple floral carnival archway", label: "Carnival, Pench" },
    { code: "Dg1dCNWuVL_", alt: "Green fireworks above a stage", label: "Sangeet fireworks" },
    { code: "Dg5__zCOYQi", alt: "Welcome written in white flowers on rose petals", label: "Floral welcome" },
    { code: "DhPWAw6ufVU", alt: "Family dancing at a sangeet", label: "Sangeet night" },
    { code: "DhP8pY4OwNz", alt: "Fireworks above a wedding stage", label: "Fireworks, Pench" },
    { code: "DhfHElCunah", alt: "Groom in an ivory sherwani and turban", label: "Baraat to varmala" },
    { code: "Dg1d0RWoCEp", alt: "Outdoor stage with pink lights and smoke", label: "Stage setup", type: "p" },
    { code: "DgtzN3MpUA9", alt: "Sajawat team on site during setup", label: "Behind the scenes" },
  ],
};
