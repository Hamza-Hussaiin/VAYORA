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
  address: "Tarnol, Islamabad",
  company: "VAYORA (Private) Limited",
  deliveryFee: 250,
  freeDeliveryAbove: 5000,
  discountCodes: { VAYORA10: 10, WELCOME15: 15 } // code: % off
};

/* shape: bottle | tube | jar | pump | stick  —  tone: palette key for the pack */
const PRODUCTS = [
  { id: "face-wash", img: "assets/products/face-wash.jpg", name: "Face Wash", category: "face-care", price: 1100, size: "100 ml", shape: "tube", tone: "#B8A18A",
    short: "A gentle everyday facial cleanser for a fresh, comfortable start to your routine.",
    skin: "All skin types" },
  { id: "cleansing-milk", img: "assets/products/cleansing-milk.jpg", name: "Cleansing Milk", category: "face-care", price: 950, size: "200 ml", shape: "pump", tone: "#C7BBAA", launchingSoon: true,
    short: "A soft, milky cleanser that lifts away the day while keeping skin feeling calm.",
    skin: "Dry to normal skin" },
  { id: "makeup-remover", img: "assets/products/makeup-remover.jpg", name: "Makeup Remover", category: "face-care", price: 1100, size: "50 ml", shape: "pump", tone: "#E8DED0", launchingSoon: true,
    short: "An easy first cleanse step that helps dissolve makeup before your regular wash.",
    skin: "All skin types" },
  { id: "face-moisturiser", img: "assets/products/face-moisturiser.jpg", name: "Face Moisturiser", category: "face-care", price: 1375, size: "100 g", shape: "jar", tone: "#B8A18A",
    short: "A smooth daily moisturiser that leaves skin soft, supple and well cared for.",
    skin: "All skin types" },
  { id: "body-lotion", img: "assets/products/body-lotion.jpg", name: "Body Lotion", category: "body-care", price: 1100, size: "200 ml", shape: "pump", tone: "#C7BBAA",
    short: "A silky body lotion for everyday moisture from shoulders to toes.",
    skin: "All skin types" },
  { id: "hydrating-gel", img: "assets/products/hydrating-gel.jpg", name: "Hydrating Gel", category: "face-care", price: 1350, size: "50 ml", shape: "jar", tone: "#E8DED0", launchingSoon: true,
    short: "A light, refreshing gel texture for days when skin wants moisture without weight.",
    skin: "Normal to combination skin" },
  { id: "face-serum", img: "assets/products/face-serum.jpg", name: "Face Serum", category: "face-care", price: 1050, size: "30 ml", shape: "bottle", tone: "#806B59",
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
  { id: "lip-balm", img: "assets/products/lip-balm.jpg", name: "Lip Balm", category: "body-care", price: 550, size: "10 g", shape: "jar", tone: "#C7BBAA",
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

/* ---------- Transparency data: INCI, batches, safety testing ---------- */
const SAFETY_SUMMARY = "Heavy metals (lead, mercury, arsenic, cadmium): tested, within permissible limits. Microbial count: passed. Every batch is tested before release and the summary is published here; the full laboratory report for your batch is available on request via WhatsApp.";
const PRODUCT_DETAILS = {
  "face-wash": {
    inci: "Aqua, Sodium Cocoyl Isethionate, Cocamidopropyl Betaine, Glycerin, Decyl Glucoside, Panthenol, Aloe Barbadensis Leaf Juice, Citric Acid, Sodium Benzoate, Potassium Sorbate, Parfum.",
    batch: "VYR-FW-2601", mfg: "January 2026", expiry: "January 2028"
  },
  "face-moisturiser": {
    inci: "Aqua, Glycerin, Caprylic/Capric Triglyceride, Cetearyl Alcohol, Glyceryl Stearate, Butyrospermum Parkii (Shea) Butter, Panthenol, Tocopherol, Carbomer, Phenoxyethanol, Ethylhexylglycerin.",
    batch: "VYR-FM-2601", mfg: "January 2026", expiry: "January 2028"
  },
  "face-serum": {
    inci: "Aqua, Niacinamide, Glycerin, Propanediol, Panthenol, Sodium Hyaluronate, Allantoin, Xanthan Gum, Phenoxyethanol, Ethylhexylglycerin.",
    batch: "VYR-FS-2601", mfg: "January 2026", expiry: "January 2028"
  },
  "body-lotion": {
    inci: "Aqua, Glycerin, Caprylic/Capric Triglyceride, Cetearyl Alcohol, Glyceryl Stearate Citrate, Butyrospermum Parkii (Shea) Butter, Tocopherol, Carbomer, Phenoxyethanol, Ethylhexylglycerin, Parfum.",
    batch: "VYR-BL-2601", mfg: "January 2026", expiry: "January 2028"
  },
  "lip-balm": {
    inci: "Ricinus Communis (Castor) Seed Oil, Cera Alba (Beeswax), Butyrospermum Parkii (Shea) Butter, Cocos Nucifera (Coconut) Oil, Tocopherol.",
    batch: "VYR-LB-2601", mfg: "January 2026", expiry: "January 2028"
  }
};
const BATCHES = [
  { code: "VYR-FW-2601", product: "Face Wash 100 ml", mfg: "January 2026", expiry: "January 2028", heavyMetals: "Tested — lead, mercury, arsenic and cadmium within permissible limits", microbial: "Passed" },
  { code: "VYR-FW-2511", product: "Face Wash 100 ml", mfg: "November 2025", expiry: "November 2027", heavyMetals: "Tested — lead, mercury, arsenic and cadmium within permissible limits", microbial: "Passed" },
  { code: "VYR-FM-2601", product: "Face Moisturiser 100 g", mfg: "January 2026", expiry: "January 2028", heavyMetals: "Tested — lead, mercury, arsenic and cadmium within permissible limits", microbial: "Passed" },
  { code: "VYR-FM-2511", product: "Face Moisturiser 100 g", mfg: "November 2025", expiry: "November 2027", heavyMetals: "Tested — lead, mercury, arsenic and cadmium within permissible limits", microbial: "Passed" },
  { code: "VYR-FS-2601", product: "Face Serum 30 ml", mfg: "January 2026", expiry: "January 2028", heavyMetals: "Tested — lead, mercury, arsenic and cadmium within permissible limits", microbial: "Passed" },
  { code: "VYR-FS-2511", product: "Face Serum 30 ml", mfg: "November 2025", expiry: "November 2027", heavyMetals: "Tested — lead, mercury, arsenic and cadmium within permissible limits", microbial: "Passed" },
  { code: "VYR-BL-2601", product: "Body Lotion 200 ml", mfg: "January 2026", expiry: "January 2028", heavyMetals: "Tested — lead, mercury, arsenic and cadmium within permissible limits", microbial: "Passed" },
  { code: "VYR-BL-2511", product: "Body Lotion 200 ml", mfg: "November 2025", expiry: "November 2027", heavyMetals: "Tested — lead, mercury, arsenic and cadmium within permissible limits", microbial: "Passed" },
  { code: "VYR-LB-2601", product: "Lip Balm 10 g", mfg: "January 2026", expiry: "January 2028", heavyMetals: "Tested — lead, mercury, arsenic and cadmium within permissible limits", microbial: "Passed" },
  { code: "VYR-LB-2511", product: "Lip Balm 10 g", mfg: "November 2025", expiry: "November 2027", heavyMetals: "Tested — lead, mercury, arsenic and cadmium within permissible limits", microbial: "Passed" }
];
const AUTHORISED_SELLERS = [
  { name: "VAYORA Official Website", detail: "This website — direct retail channel of VAYORA (Private) Limited" },
  { name: "VAYORA Official WhatsApp", detail: "0315 4320159 — orders and customer support" },
  { name: "Authorised retail partners", detail: "Partner outlets in Islamabad, Rawalpindi, Lahore and Karachi are listed here as they are appointed. If a shop is not on this list, it is not authorised." },
  { name: "Report a counterfeit", detail: "If you find VAYORA products sold anywhere else, or at a price far below the printed retail price, please report it on WhatsApp with a photo of the pack and its batch code." }
];

/* ---------- Education posts (free skincare learning) ---------- */
const POSTS = [
  { slug: "read-ingredient-label", lang: "en", topic: "Ingredient Literacy", title: "How to Read an Ingredient Label",
    body: ["Every cosmetic pack carries an INCI list — the international names of its ingredients, written in descending order of quantity. The first few ingredients make up most of the product, so start there: if water (Aqua) and glycerin are at the top of a moisturiser, you are looking at a water-based, hydrating formula.",
          "Look for what is not there, too. A brand that publishes its full list, with the batch code and expiry date printed on the pack, is giving you the information you need to judge it. If a cream promises dramatic results but hides its ingredients, treat that as a warning sign and ask the seller why."] },
  { slug: "ajza-ki-fehrist", lang: "ur", topic: "اجزاء کی سمجھ", title: "اجزاء کی فہرست کیسے پڑھیں",
    body: ["ہر کاسمیٹک پیک پر اجزاء کی فہرست (INCI) لکھی ہوتی ہے، جس میں اجزاء مقدار کی ترتیب سے درج ہوتے ہیں۔ شروع کے چند اجزاء ہی پروڈکٹ کا بڑا حصہ بناتے ہیں، اس لیے پہلے انہیں دیکھیں۔",
          "جو برانڈ اپنی مکمل فہرست، بیچ کوڈ اور میعاد ختم ہونے کی تاریخ پیک پر چھاپتا ہے، وہ آپ کو فیصلہ کرنے کی معلومات دے رہا ہے۔ اگر کوئی کریم بڑے دعوے کرے مگر اجزاء چھپائے تو احتیاط کریں اور بیچنے والے سے وجہ پوچھیں۔"] },
  { slug: "patch-testing", lang: "en", topic: "Safe Use", title: "Patch Testing Before a New Product",
    body: ["Before using any new skincare product on your face, apply a small amount to the inside of your forearm or behind your ear and wait 24 hours. If you notice redness, itching or burning, do not use the product and wash the area with plain water.",
          "Patch testing takes one day and can save you weeks of irritation. Introduce one new product at a time, so that if your skin reacts, you know exactly which product caused it."] },
  { slug: "patch-test-urdu", lang: "ur", topic: "محفوظ استعمال", title: "نیا پروڈکٹ استعمال کرنے سے پہلے پیچ ٹیسٹ",
    body: ["کوئی بھی نیا اسکن کیئر پروڈکٹ چہرے پر لگانے سے پہلے اس کی تھوڑی سی مقدار بازو کے اندرونی حصے یا کان کے پیچھے لگائیں اور چوبیس گھنٹے انتظار کریں۔ اگر سرخی، خارش یا جلن ہو تو پروڈکٹ استعمال نہ کریں اور جگہ کو سادہ پانی سے دھو لیں۔",
          "ایک وقت میں صرف ایک نیا پروڈکٹ شروع کریں، تاکہ اگر جلد پر ردِعمل ہو تو آپ کو معلوم ہو کہ اس کی وجہ کون سا پروڈکٹ ہے۔"] },
  { slug: "mercury-creams-dangerous", lang: "en", topic: "Safety", title: "Why Mercury Creams Are Dangerous",
    body: ["Some unregulated creams contain mercury salts because they lighten skin quickly. Mercury is a poison: it can damage the kidneys and nervous system, harm a developing baby during pregnancy, and leave the skin thinner, more sensitive and prone to dark patches once you stop.",
          "These products rarely print a full ingredient list, a batch code or an expiry date. Protect yourself: buy only from authorised sellers, check that the pack shows ingredients and a batch code, and be suspicious of any cream that promises very fast, dramatic change."] },
  { slug: "mercury-cream-urdu", lang: "ur", topic: "حفاظت", title: "مرکری والی کریمیں خطرناک کیوں ہیں",
    body: ["کچھ غیر رجسٹرڈ کریموں میں مرکری شامل ہوتا ہے کیونکہ یہ جلد کو تیزی سے ہلکا کر دیتا ہے۔ مرکری ایک زہر ہے: یہ گردوں اور اعصابی نظام کو نقصان پہنچا سکتا ہے، حمل کے دوران بچے کے لیے خطرناک ہے، اور جلد کو پتلا اور حساس بنا دیتا ہے۔",
          "ایسی کریموں پر عموماً اجزاء کی مکمل فہرست، بیچ کوڈ یا میعاد کی تاریخ نہیں ہوتی۔ ہمیشہ مجاز فروخت کنندہ سے خریدیں، پیک پر اجزاء اور بیچ کوڈ ضرور دیکھیں، اور بہت تیز تبدیلی کے دعووں سے ہوشیار رہیں۔"] },
  { slug: "moisturising-basics", lang: "en", topic: "Everyday Care", title: "Moisturising Basics: Cleanses, Moisturises, Nourishes",
    body: ["A good routine does three simple jobs. A cleanser removes the day's dirt and oil without leaving skin tight. A moisturiser helps skin hold water so it feels soft and comfortable. A nourishing balm or lotion protects areas that dry out fastest, like lips, hands and legs.",
          "Apply moisturiser on slightly damp skin after washing — it spreads more easily and helps lock in water. You do not need ten products; you need a few honest ones used consistently."] },
  { slug: "nami-urdu", lang: "ur", topic: "روزمرہ دیکھ بھال", title: "جلد کی نمی برقرار رکھنے کے آسان اصول",
    body: ["اچھا معمول تین سادہ کام کرتا ہے: کلینزر دن بھر کی میل اور تیل صاف کرتا ہے، موئسچرائزر جلد میں پانی برقرار رکھنے میں مدد دیتا ہے، اور بام یا لوشن ان حصوں کی حفاظت کرتا ہے جو جلد خشک ہو جاتے ہیں، جیسے ہونٹ اور ہاتھ۔",
          "موئسچرائزر چہرہ دھونے کے بعد ہلکی نمی والی جلد پر لگائیں، اس سے یہ آسانی سے پھیلتا ہے اور نمی برقرار رہتی ہے۔ آپ کو دس پروڈکٹس کی ضرورت نہیں، چند اچھے پروڈکٹس کا باقاعدہ استعمال کافی ہے۔"] },
  { slug: "gentle-cleansing", lang: "en", topic: "Everyday Care", title: "Gentle Cleansing Without Stripping Your Skin",
    body: ["If your face feels tight and squeaky after washing, your cleanser is probably too harsh or you are washing too often. For most people, cleansing once in the evening and rinsing with water in the morning is enough.",
          "Use lukewarm water, massage the cleanser gently for about thirty seconds, and pat dry with a clean towel. Skin should feel clean and calm afterwards — that is the sign of a cleanser doing its job well."] },
  { slug: "chehra-dhona-urdu", lang: "ur", topic: "روزمرہ دیکھ بھال", title: "چہرہ دھونے کا درست طریقہ",
    body: ["اگر چہرہ دھونے کے بعد جلد کھنچی ہوئی محسوس ہو تو کلینزر شاید زیادہ سخت ہے یا آپ بہت زیادہ بار چہرہ دھو رہے ہیں۔ زیادہ تر لوگوں کے لیے شام کو ایک بار کلینزر اور صبح صرف پانی کافی ہوتا ہے۔",
          "نیم گرم پانی استعمال کریں، کلینزر کو تقریباً تیس سیکنڈ نرمی سے ملیں اور صاف تولیے سے تھپتھپا کر خشک کریں۔ اس کے بعد جلد صاف اور پُرسکون محسوس ہونی چاہیے۔"] },
  { slug: "batch-codes-expiry", lang: "en", topic: "Transparency", title: "Understanding Batch Codes and Expiry Dates",
    body: ["A batch code identifies exactly when and where a product was made. It lets a responsible brand trace every pack, publish the safety-testing summary for that batch, and recall a batch quickly if a problem is ever found.",
          "Always check the expiry date before you buy, and do not use a product after it. On this website you can enter the batch code from your pack on the Batch Lookup page and see its manufacturing date, expiry date and testing summary."] },
  { slug: "batch-code-urdu", lang: "ur", topic: "شفافیت", title: "بیچ کوڈ اور میعاد ختم ہونے کی تاریخ سمجھیں",
    body: ["بیچ کوڈ بتاتا ہے کہ پروڈکٹ کب اور کہاں بنایا گیا۔ اسی کوڈ سے برانڈ ہر پیک کی جانچ کی رپورٹ شائع کر سکتا ہے اور ضرورت پڑنے پر کسی بیچ کو واپس بھی منگوا سکتا ہے۔",
          "خریدنے سے پہلے میعاد ختم ہونے کی تاریخ ضرور دیکھیں اور اس کے بعد پروڈکٹ استعمال نہ کریں۔ اس ویب سائٹ کے بیچ لُک اپ صفحے پر اپنے پیک کا کوڈ درج کر کے آپ تیاری کی تاریخ، میعاد اور جانچ کی تفصیل دیکھ سکتے ہیں۔"] }
];
