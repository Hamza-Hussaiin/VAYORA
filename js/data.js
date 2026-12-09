/* VAYORA — site configuration & product catalogue
   PROTOTYPE DATA: prices, sizes and descriptions are placeholders chosen for
   display only. Replace them with the final verified values before launch.
   Edit prices/names here (or in the Admin page) — the whole site updates. */
const CONFIG = {
  brand: "VAYORA",
  tagline: "Confidence Begins with Skincare.",
  currency: "PKR",
  whatsapp: "923000000000", // TODO: replace with the real WhatsApp number
  email: "care@vayora.pk", // placeholder support email
  address: "Pakistan", // placeholder — add full address when finalised
  deliveryFee: 250,
  freeDeliveryAbove: 5000,
  discountCodes: { VAYORA10: 10, WELCOME15: 15 } // code: % off
};

/* shape: bottle | tube | jar | pump | stick  —  tone: palette key for the pack */
const PRODUCTS = [
  { id: "face-wash", img: "assets/products/face-wash.jpg", name: "Face Wash", category: "face-care", price: 850, size: "200 ml", shape: "tube", tone: "#B8A18A",
    short: "A gentle everyday facial cleanser for a fresh, comfortable start to your routine.",
    skin: "All skin types (placeholder — confirm before launch)" },
  { id: "cleansing-milk", img: "assets/products/cleansing-milk.jpg", name: "Cleansing Milk", category: "face-care", price: 950, size: "200 ml", shape: "pump", tone: "#C7BBAA",
    short: "A soft, milky cleanser that lifts away the day while keeping skin feeling calm.",
    skin: "Dry to normal skin (placeholder — confirm before launch)" },
  { id: "makeup-remover", img: "assets/products/makeup-remover.jpg", name: "Makeup Remover", category: "face-care", price: 1100, size: "50 ml", shape: "pump", tone: "#E8DED0",
    short: "An easy first cleanse step that helps dissolve makeup before your regular wash.",
    skin: "All skin types (placeholder — confirm before launch)" },
  { id: "face-moisturiser", img: "assets/products/face-moisturiser.jpg", name: "Face Moisturiser", category: "face-care", price: 1450, size: "50 ml", shape: "jar", tone: "#B8A18A",
    short: "A smooth daily moisturiser that leaves skin soft, supple and well cared for.",
    skin: "All skin types (placeholder — confirm before launch)" },
  { id: "body-lotion", img: "assets/products/body-lotion.jpg", name: "Body Lotion", category: "body-care", price: 1250, size: "200 ml", shape: "pump", tone: "#C7BBAA",
    short: "A silky body lotion for everyday moisture from shoulders to toes.",
    skin: "All skin types (placeholder — confirm before launch)" },
  { id: "hydrating-gel", img: "assets/products/hydrating-gel.jpg", name: "Hydrating Gel", category: "face-care", price: 1350, size: "50 ml", shape: "jar", tone: "#E8DED0",
    short: "A light, refreshing gel texture for days when skin wants moisture without weight.",
    skin: "Normal to combination skin (placeholder — confirm before launch)" },
  { id: "face-serum", img: "assets/products/face-serum.jpg", name: "Face Serum", category: "face-care", price: 1950, size: "50 ml", shape: "bottle", tone: "#806B59",
    short: "A concentrated step in your routine, layered under moisturiser morning or night.",
    skin: "All skin types (placeholder — confirm before launch)" },
  { id: "face-toner", img: "assets/products/face-toner.jpg", name: "Face Toner", category: "face-care", price: 1050, size: "150 ml", shape: "bottle", tone: "#C7BBAA",
    short: "A refreshing toner step after cleansing, before serum and moisturiser.",
    skin: "All skin types (placeholder — confirm before launch)" },
  { id: "sunscreen", img: "assets/products/sunscreen.jpg", name: "Sunscreen", category: "face-care", price: 1550, size: "50 ml", shape: "tube", tone: "#E8DED0",
    short: "Your daily last step for daytime routines. SPF rating: placeholder — add the verified rating only.",
    skin: "All skin types (placeholder — confirm before launch)" },
  { id: "face-scrub", img: "assets/products/face-scrub.jpg", name: "Face Scrub", category: "face-care", price: 950, size: "50 ml", shape: "tube", tone: "#806B59",
    short: "A gentle exfoliating step used a few times a week for smoother-feeling skin.",
    skin: "Normal to combination skin (placeholder — confirm before launch)" },
  { id: "under-eye-cream", img: "assets/products/under-eye-cream.jpg", name: "Under-Eye Cream", category: "face-care", price: 1650, size: "50 ml", shape: "tube", tone: "#B8A18A",
    short: "A small, targeted cream for the delicate under-eye area, morning and night.",
    skin: "All skin types (placeholder — confirm before launch)" },
  { id: "lip-balm", img: "assets/products/lip-balm.jpg", name: "Lip Balm", category: "body-care", price: 550, size: "10 g", shape: "jar", tone: "#C7BBAA",
    short: "An everyday lip balm to keep lips feeling soft and comfortable.",
    skin: "All skin types (placeholder — confirm before launch)" }
];

const PLACEHOLDER_NOTE = "Placeholder — final verified details for this product will be added before launch.";
const TESTIMONIALS = [
  { name: "Sample Review — Ayesha K.", text: "Sample content: The packaging feels premium and the moisturiser sits beautifully under makeup.", stars: 5 },
  { name: "Sample Review — Mahnoor S.", text: "Sample content: Ordering was simple, delivery was on time, and the face wash is gentle for daily use.", stars: 5 },
  { name: "Sample Review — Zainab R.", text: "Sample content: I loved the earthy, elegant look of the whole range on my shelf.", stars: 4 }
];
const FAQS = [
  { q: "Is online payment available?", a: "Not yet. This prototype offers Cash on Delivery. Online payment will be added once a payment provider is connected and tested." },
  { q: "How long does delivery take?", a: "Delivery timelines are placeholders in this prototype and will be confirmed in the final Shipping Policy before launch." },
  { q: "Can I return a product?", a: "Please see the Return and Refund Policy page. Final return terms will be confirmed before launch." },
  { q: "Are the ingredient lists final?", a: "No. Ingredient lists, SPF ratings and product claims are shown as placeholders until the verified formulations are published." },
  { q: "Which discount codes work in this prototype?", a: "Try VAYORA10 for 10% off or WELCOME15 for 15% off — demo codes for the prototype checkout." }
];
