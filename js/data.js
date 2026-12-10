/* VAYORA — site configuration & product catalogue
   PRODUCT DATA: edit prices, sizes and descriptions here (or in the Admin
   page) — the whole site updates from this catalogue.
   Edit prices/names here (or in the Admin page) — the whole site updates. */
const CONFIG = {
  brand: "VAYORA",
  tagline: "Confidence Begins with Skincare.",
  currency: "PKR",
  whatsapp: "923154320159",
  email: "care@vayora.pk",
  address: "Pakistan",
  deliveryFee: 250,
  freeDeliveryAbove: 5000,
  discountCodes: { VAYORA10: 10, WELCOME15: 15 } // code: % off
};

/* shape: bottle | tube | jar | pump | stick  —  tone: palette key for the pack */
const PRODUCTS = [
  { id: "face-wash", img: "assets/products/face-wash.jpg", name: "Face Wash", category: "face-care", price: 1000, size: "100 ml", shape: "tube", tone: "#B8A18A",
    short: "A gentle everyday facial cleanser for a fresh, comfortable start to your routine.",
    skin: "All skin types" },
  { id: "cleansing-milk", img: "assets/products/cleansing-milk.jpg", name: "Cleansing Milk", category: "face-care", price: 950, size: "200 ml", shape: "pump", tone: "#C7BBAA", launchingSoon: true,
    short: "A soft, milky cleanser that lifts away the day while keeping skin feeling calm.",
    skin: "Dry to normal skin" },
  { id: "makeup-remover", img: "assets/products/makeup-remover.jpg", name: "Makeup Remover", category: "face-care", price: 1100, size: "50 ml", shape: "pump", tone: "#E8DED0", launchingSoon: true,
    short: "An easy first cleanse step that helps dissolve makeup before your regular wash.",
    skin: "All skin types" },
  { id: "face-moisturiser", img: "assets/products/face-moisturiser.jpg", name: "Face Moisturiser", category: "face-care", price: 1250, size: "50 g", shape: "jar", tone: "#B8A18A",
    short: "A smooth daily moisturiser that leaves skin soft, supple and well cared for.",
    skin: "All skin types" },
  { id: "body-lotion", img: "assets/products/body-lotion.jpg", name: "Body Lotion", category: "body-care", price: 1000, size: "200 ml", shape: "pump", tone: "#C7BBAA",
    short: "A silky body lotion for everyday moisture from shoulders to toes.",
    skin: "All skin types" },
  { id: "hydrating-gel", img: "assets/products/hydrating-gel.jpg", name: "Hydrating Gel", category: "face-care", price: 1350, size: "50 ml", shape: "jar", tone: "#E8DED0", launchingSoon: true,
    short: "A light, refreshing gel texture for days when skin wants moisture without weight.",
    skin: "Normal to combination skin" },
  { id: "face-serum", img: "assets/products/face-serum.jpg", name: "Face Serum", category: "face-care", price: 750, size: "30 ml", shape: "bottle", tone: "#806B59",
    short: "A concentrated step in your routine, layered under moisturiser morning or night.",
    skin: "All skin types" },
  { id: "face-toner", img: "assets/products/face-toner.jpg", name: "Face Toner", category: "face-care", price: 1050, size: "50 ml", shape: "bottle", tone: "#C7BBAA", launchingSoon: true,
    short: "A refreshing toner step after cleansing, before serum and moisturiser.",
    skin: "All skin types" },
  { id: "sunscreen", img: "assets/products/sunscreen.jpg", name: "Sunscreen", category: "face-care", price: 1550, size: "50 ml", shape: "tube", tone: "#E8DED0", launchingSoon: true,
    short: "Your daily last step for daytime routines.",
    skin: "All skin types" },
  { id: "face-scrub", img: "assets/products/face-scrub.jpg", name: "Face Scrub", category: "face-care", price: 950, size: "50 ml", shape: "tube", tone: "#806B59", launchingSoon: true,
    short: "A gentle exfoliating step used a few times a week for smoother-feeling skin.",
    skin: "Normal to combination skin" },
  { id: "under-eye-cream", img: "assets/products/under-eye-cream.jpg", name: "Under-Eye Cream", category: "face-care", price: 1650, size: "50 ml", shape: "tube", tone: "#B8A18A", launchingSoon: true,
    short: "A small, targeted cream for the delicate under-eye area, morning and night.",
    skin: "All skin types" },
  { id: "lip-balm", img: "assets/products/lip-balm.jpg", name: "Lip Balm", category: "body-care", price: 500, size: "4.5 g", shape: "jar", tone: "#C7BBAA",
    short: "An everyday lip balm to keep lips feeling soft and comfortable.",
    skin: "All skin types" }
];

const INGREDIENTS_NOTE = "The full ingredient list (INCI) is printed on each product's packaging.";
const DIRECTIONS_NOTE = "Use as part of your daily skincare routine, following the directions printed on the packaging.";
const TESTIMONIALS = [
  { name: "Customer Review — Coming Soon", text: "This space is reserved for a genuine customer review.", stars: 0 },
  { name: "Customer Review — Coming Soon", text: "This space is reserved for a genuine customer review.", stars: 0 },
  { name: "Customer Review — Coming Soon", text: "This space is reserved for a genuine customer review.", stars: 0 }
];
const FAQS = [
  { q: "Is online payment available?", a: "We currently offer Cash on Delivery across Pakistan. Online payment options will be announced as soon as they are available." },
  { q: "How long does delivery take?", a: "We deliver across Pakistan. The delivery fee is PKR 250, and delivery is free on orders over PKR 5,000. Please see the Shipping and Delivery Policy page for details." },
  { q: "Can I return a product?", a: "Yes — unopened products can be returned within 7 days of delivery. Please see the Return and Refund Policy page for the full terms." },
  { q: "Are the ingredient lists final?", a: "The full ingredient list (INCI) is printed on each product's packaging." },
  { q: "Which discount codes can I use?", a: "Use VAYORA10 for 10% off or WELCOME15 for 15% off at checkout." }
];
