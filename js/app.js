/* VAYORA storefront app — cart, accounts and orders live in the browser. */
"use strict";
const $ = (s, el) => (el || document).querySelector(s);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
};
const overrides = store.get("vayora_product_overrides", {});
const products = PRODUCTS.map(p => Object.assign({}, p, overrides[p.id] || {}))
  .sort((a, b) => (a.launchingSoon ? 1 : 0) - (b.launchingSoon ? 1 : 0)); // available products first, Launching Soon after
const byId = id => products.find(p => p.id === id);
const money = n => CONFIG.currency + " " + Number(n).toLocaleString("en-PK");
/* Prices are tax-inclusive: 18% sales tax is already inside every price. */
function taxSplit(price) { const base = Math.round(price / 1.18); return { base, tax: price - base }; }
function taxLine(price) { const t = taxSplit(price); return `${money(price)} incl. 18% sales tax — retail price ${money(t.base)} + tax ${money(t.tax)}`; }
function studentSubsidy(subtotal) {
  const st = store.get("vayora_student", null);
  if (!st) return 0;
  return Math.min(Math.round(subtotal * 0.10), 300); // capped student subsidy
}
let cart = store.get("vayora_cart", []); // [{id, qty}]
let wishlist = store.get("vayora_wishlist", []); // [productId]
function toggleWish(id) {
  if (wishlist.includes(id)) { wishlist = wishlist.filter(x => x !== id); toast(byId(id).name + " removed from wishlist"); }
  else { wishlist.push(id); toast(byId(id).name + " saved to wishlist"); }
  store.set("vayora_wishlist", wishlist); render();
}
function bindWishButtons(root) {
  root.querySelectorAll("[data-wish]").forEach(b => b.addEventListener("click", () => toggleWish(b.dataset.wish)));
}

function packSVG(p, h) {
  h = h || 170;
  const t = p.tone, dark = "#57483E";
  const label = `<rect x="-34" y="6" width="68" height="46" rx="3" fill="#F7F3ED"/><text x="0" y="27" text-anchor="middle" font-family="Georgia" font-size="12" letter-spacing="2" fill="${dark}">VAYORA</text><text x="0" y="42" text-anchor="middle" font-family="Arial" font-size="6.5" letter-spacing="1" fill="#806B59">${p.name.toUpperCase().slice(0, 18)}</text>`;
  let body = "";
  if (p.shape === "tube") body = `<path d="M-26 -52 L26 -52 L20 58 Q0 66 -20 58 Z" fill="${t}"/><rect x="-28" y="-64" width="56" height="12" rx="3" fill="${dark}"/>${label}`;
  else if (p.shape === "jar") body = `<rect x="-40" y="-58" width="80" height="14" rx="6" fill="${dark}"/><path d="M-42 -44 L42 -44 L38 52 Q0 62 -38 52 Z" fill="${t}"/>${label}`;
  else if (p.shape === "pump") body = `<rect x="-30" y="-46" width="60" height="106" rx="10" fill="${t}"/><rect x="-6" y="-66" width="12" height="22" fill="${dark}"/><path d="M0 -66 L26 -66 L26 -58 L6 -58" fill="${dark}"/>${label}`;
  else if (p.shape === "stick") body = `<rect x="-20" y="-30" width="40" height="90" rx="8" fill="${t}"/><rect x="-20" y="-52" width="40" height="26" rx="8" fill="${dark}"/><text x="0" y="8" text-anchor="middle" font-family="Georgia" font-size="11" letter-spacing="2" fill="${dark}">VAYORA</text><text x="0" y="24" text-anchor="middle" font-family="Arial" font-size="6" fill="#F7F3ED">LIP BALM</text>`;
  else body = `<rect x="-27" y="-44" width="54" height="108" rx="9" fill="${t}"/><rect x="-11" y="-64" width="22" height="22" rx="3" fill="${dark}"/>${label}`;
  return `<svg class="pack" width="${Math.round(h * 0.62)}" height="${h}" viewBox="-60 -80 120 160" role="img" aria-label="${p.name} packaging illustration">${body}</svg>`;
}
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2400); }
function saveCart() { store.set("vayora_cart", cart); renderCartCount(); }
function renderCartCount() { $("#cartCount").textContent = cart.reduce((a, c) => a + c.qty, 0); }
function addToCart(id, qty) {
  qty = qty || 1;
  const line = cart.find(c => c.id === id);
  if (line) line.qty += qty; else cart.push({ id, qty });
  saveCart(); toast(byId(id).name + " added to cart");
}
function cartTotals(discountPct) {
  const subtotal = cart.reduce((a, c) => a + byId(c.id).price * c.qty, 0);
  const discount = Math.round(subtotal * (discountPct || 0) / 100);
  const delivery = subtotal === 0 || subtotal >= CONFIG.freeDeliveryAbove ? 0 : CONFIG.deliveryFee; // threshold is on the pre-discount subtotal, matching the cart progress bar
  return { subtotal, discount, delivery, total: subtotal - discount + delivery };
}
function starsHTML(n) { return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); }
function productArt(p, h) {
  if (p.img) return `<img class="product-photo" src="${p.img}" alt="VAYORA ${p.name} product photo" loading="lazy">`;
  return packSVG(p, h);
}
function cardHTML(p) {
  return `<article class="card">
    <a class="card-art ${p.img ? "photo" : ""}" href="#/product/${p.id}">${productArt(p)}</a>
    <div class="card-body">
      <span class="size">${p.category.replace("-", " ")} · ${p.size}</span>
      <h3><a href="#/product/${p.id}">${p.name}</a></h3>
      <p>${p.short}</p>
      <span class="price">${p.launchingSoon ? "" : money(p.price)}</span>${p.launchingSoon ? "" : `<span class="tax-note">${taxLine(p.price)}</span>`}
      <div class="card-actions">
        <a class="btn" href="#/product/${p.id}">Details</a>
        ${p.launchingSoon ? `<button class="btn btn-dark" data-add="${p.id}" disabled>Launching Soon</button>` : `<button class="btn btn-dark" data-add="${p.id}">Add to Cart</button>`}
        <button class="btn wish-btn" data-wish="${p.id}" aria-label="Save ${p.name} to wishlist">${wishlist.includes(p.id) ? "♥ Saved" : "♡ Save"}</button>
      </div>
    </div></article>`;
}
function bindAddButtons(root) {
  root.querySelectorAll("[data-add]").forEach(b => b.addEventListener("click", () => addToCart(b.dataset.add)));
}
function newsletterHTML() {
  return `<section class="section"><div class="wrap"><div class="newsletter">
    <div class="section-head"><span class="eyebrow">Stay in touch</span><h2>Join the VAYORA List</h2>
    <p>New launches, skincare notes and member offers — occasionally, never spammy.</p></div>
    <form data-newsletter><input type="email" required placeholder="Your email address" aria-label="Email address"><button class="btn btn-dark" type="submit">Subscribe</button></form>
    </div></div></section>`;
}
function bindNewsletter(root) {
  root.querySelectorAll("[data-newsletter]").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault();
    const list = store.get("vayora_newsletter", []); list.push(f.querySelector("input").value); store.set("vayora_newsletter", list);
    f.reset(); toast("Thank you for subscribing to VAYORA");
  }));
}

/* ---------- Pages ---------- */
function homePage() {
  const featured = products.slice(0, 8);
  return `
  <section class="hero"><div class="hero-inner">
    <div><span class="eyebrow" style="letter-spacing:.35em;text-transform:uppercase;color:var(--mocha);font-weight:500">VAYORA Skincare · Pakistan</span>
    <h1>Confidence Begins with <em>Skincare.</em></h1>
    <p>VAYORA brings everyday luxury to your daily routine — thoughtfully developed skincare, elegant packaging and honest quality, made to be accessible.</p>
    <a class="btn btn-dark" href="#/shop">Shop Now</a> <a class="btn" href="#/about">Our Story</a></div>
    <div class="hero-art"><img class="hero-photo" src="assets/hero-collection.jpg" alt="The complete VAYORA skincare collection in earthy tones"></div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="section-head"><span class="eyebrow">The Collection</span><h2>Featured Products</h2><p>Twelve everyday essentials, one calm and consistent routine.</p></div>
    <div class="grid">${featured.map(cardHTML).join("")}</div>
    <div style="text-align:center;margin-top:2rem"><a class="btn" href="#/shop">View All Products</a></div>
  </div></section>
  <section class="section band"><div class="wrap"><div class="split">
    <div><span class="eyebrow" style="letter-spacing:.3em;text-transform:uppercase;color:var(--mocha);font-weight:500">Our Philosophy</span>
    <h2 style="font-size:2rem;margin:.6rem 0 1rem">Everyday luxury, honestly made</h2>
    <p>We believe good skincare should feel like a quiet ritual, not a complicated project. VAYORA products are developed with carefully selected ingredients, consistent quality standards and packaging that earns its place on your shelf.</p>
    <p style="margin-top:.8rem">Premium, but approachable — that is the balance we formulate for.</p>
    <a class="btn btn-dark" href="#/quality" style="margin-top:1.2rem">Ingredients &amp; Quality</a></div>
    <div class="hero-art"><img class="hero-photo tall" src="assets/products/body-lotion.jpg" alt="VAYORA Body Lotion"></div>
  </div></div></section>
  <section class="section"><div class="wrap">
    <div class="section-head"><span class="eyebrow">Why VAYORA</span><h2>Why Choose VAYORA</h2></div>
    <div class="features">
      <div class="feature"><div class="f-icon">✦</div><h3>Accessible Luxury</h3><p>Premium look, feel and care — priced for everyday Pakistan.</p></div>
      <div class="feature"><div class="f-icon">❧</div><h3>Thoughtful Formulation</h3><p>Carefully selected ingredients and consistent quality checks on every batch.</p></div>
      <div class="feature"><div class="f-icon">⬡</div><h3>Simple Routines</h3><p>A complete, easy-to-follow range — cleanse, treat, moisturise, protect.</p></div>
      <div class="feature"><div class="f-icon">✆</div><h3>Local Support</h3><p>Real help on WhatsApp and email, from a Pakistani brand that listens.</p></div>
    </div></div></section>
  <section class="section"><div class="wrap">
    <div class="section-head"><span class="eyebrow">The Ritual</span><h2>Shop by Routine</h2><p>Four simple steps, morning and evening.</p></div>
    <div class="features">
      <div class="feature"><div class="f-icon">1</div><h3>Cleanse</h3><p>Start fresh with a gentle wash.</p><a class="btn btn-small" href="#/product/face-wash" style="margin-top:.7rem">Start Here</a></div>
      <div class="feature"><div class="f-icon">2</div><h3>Treat</h3><p>Layer your serum under everything else.</p><a class="btn btn-small" href="#/product/face-serum" style="margin-top:.7rem">Add Serum</a></div>
      <div class="feature"><div class="f-icon">3</div><h3>Moisturise</h3><p>Seal in comfort, face and body.</p><a class="btn btn-small" href="#/product/face-moisturiser" style="margin-top:.7rem">Moisturise</a></div>
      <div class="feature"><div class="f-icon">4</div><h3>Protect</h3><p>Finish the daytime routine with sunscreen.</p><a class="btn btn-small" href="#/product/sunscreen" style="margin-top:.7rem">Protect</a></div>
    </div></div></section>
  ${recentSection()}
  <section class="section band"><div class="wrap">
    <div class="section-head"><span class="eyebrow">Kind Words</span><h2>What Customers Say</h2><p class="note">Genuine customer reviews will be published here as they come in.</p></div>
    <div class="testimonials">${TESTIMONIALS.map(t => `<div class="testi"><span class="stars">${starsHTML(t.stars)}</span><p>“${t.text}”</p><small>${t.name}</small></div>`).join("")}</div>
  </div></section>
  ${newsletterHTML()}`;
}
function recentSection() {
  const list = store.get("vayora_recent", []).map(byId).filter(Boolean);
  if (!list.length) return "";
  return `<section class="section" style="padding-top:0"><div class="wrap">
    <div class="section-head"><span class="eyebrow">Pick up where you left off</span><h2>Recently Viewed</h2></div>
    <div class="grid">${list.map(cardHTML).join("")}</div></div></section>`;
}
function shopPage(params) {
  const cat = params.category || "all";
  const q = (params.q || "").toLowerCase();
  let list = products.filter(p => (cat === "all" || p.category === cat) && (!q || (p.name + " " + p.short).toLowerCase().includes(q)));
  if (params.sort === "low") list = list.slice().sort((a, b) => a.price - b.price);
  if (params.sort === "high") list = list.slice().sort((a, b) => b.price - a.price);
  if (params.sort === "name") list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
  const title = cat === "face-care" ? "Face Care" : cat === "body-care" ? "Body Care" : "Shop All Products";
  return `<div class="page-head"><h1>${q ? "Search: " + params.q : title}</h1><p>${list.length} product${list.length === 1 ? "" : "s"} · Prices in PKR</p></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap">
    <div class="toolbar"><div class="chips">
      <a class="chip ${cat === "all" ? "active" : ""}" href="#/shop">All</a>
      <a class="chip ${cat === "face-care" ? "active" : ""}" href="#/category/face-care">Face Care</a>
      <a class="chip ${cat === "body-care" ? "active" : ""}" href="#/category/body-care">Body Care</a></div>
      <span style="flex:1"></span>
      <label style="margin:0">Sort <select id="sortSel">
        <option value="">Featured</option><option value="low" ${params.sort === "low" ? "selected" : ""}>Price: Low to High</option>
        <option value="high" ${params.sort === "high" ? "selected" : ""}>Price: High to Low</option>
        <option value="name" ${params.sort === "name" ? "selected" : ""}>Name A–Z</option></select></label></div>
    ${list.length ? `<div class="grid">${list.map(cardHTML).join("")}</div>` : `<div class="empty">No products match your search. <a href="#/shop" style="text-decoration:underline">Browse all products</a></div>`}
  </div></section>`;
}
function productPage(id) {
  const p = byId(id); if (!p) return `<div class="empty">Product not found. <a href="#/shop">Back to shop</a></div>`;
  const recent = store.get("vayora_recent", []).filter(x => x !== id); recent.unshift(id);
  store.set("vayora_recent", recent.slice(0, 4));
  const related = products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  return `<section class="section"><div class="wrap">
    <p style="margin-bottom:1.4rem"><a href="#/shop">Shop</a> / <a href="#/category/${p.category}">${p.category.replace("-", " ")}</a> / ${p.name}</p>
    <div class="product-layout">
      <div><div class="product-art ${p.img ? "photo" : ""}" id="productArt">${productArt(p, 300)}</div>
      <div class="swatches" role="group" aria-label="Product gallery">
        <span>View:</span>
        <button class="chip active" data-photo="${p.img || ""}">Product</button>
        <button class="chip" data-photo="assets/hero-collection.jpg">Full Collection</button>
      </div></div>
      <div><span class="size">${p.category.replace("-", " ")} · ${p.size}</span>
        <h1 style="font-size:2.4rem;margin:.4rem 0">${p.name}</h1>
        <span class="stars">☆☆☆☆☆</span> <small class="note">Not rated yet — genuine reviews coming soon</small>
        ${p.launchingSoon ? "" : `<p class="price" style="font-size:1.5rem;margin:.8rem 0 .2rem">${money(p.price)}</p><p class="tax-note" style="margin-bottom:.8rem">${taxLine(p.price)}</p>`}
        <p>${p.short}</p>
        <div class="qty-row"><div class="qty"><button id="qMinus" aria-label="Decrease quantity">−</button><span id="qVal">1</span><button id="qPlus" aria-label="Increase quantity">+</button></div>
        ${p.launchingSoon ? `<button class="btn btn-dark" id="addBtn" disabled>Launching Soon</button>` : `<button class="btn btn-dark" id="addBtn">Add to Cart</button>`}
        <button class="btn" id="wishBtn">${wishlist.includes(p.id) ? "♥ Saved" : "♡ Wishlist"}</button>
        <button class="btn" id="shareBtn">Share</button></div>
        <p class="note">Cash on Delivery and digital payment available · Delivery across Pakistan</p>
        <div class="detail-block"><h3>Description</h3><p>${p.short} Part of the VAYORA everyday skincare range, presented in signature earthy packaging.</p></div>
        <div class="detail-block"><h3>Ingredients (Full INCI List)</h3><p>${(PRODUCT_DETAILS[p.id] || {}).inci || INGREDIENTS_NOTE}</p></div>
        ${PRODUCT_DETAILS[p.id] ? `<div class="detail-block"><h3>Batch &amp; Expiry</h3><p>Current batch: <strong>${PRODUCT_DETAILS[p.id].batch}</strong> · Manufactured: ${PRODUCT_DETAILS[p.id].mfg} · Expiry: ${PRODUCT_DETAILS[p.id].expiry}. Check any pack on our <a href="#/batch" style="text-decoration:underline">Batch Lookup</a> page.</p></div>
        <div class="detail-block"><h3>Safety-Testing Summary — Batch ${PRODUCT_DETAILS[p.id].batch}</h3><p>${SAFETY_SUMMARY}</p></div>` : ""}
        <div class="detail-block"><h3>Skin Type</h3><p>${p.skin}</p></div>
        <div class="detail-block"><h3>Directions for Use</h3><p>${DIRECTIONS_NOTE}</p></div>
        <div class="detail-block"><h3>Precautions</h3><p>For external use only. Discontinue use if irritation occurs. Keep out of reach of children.</p></div>
        <div class="detail-block"><h3>Customer Reviews</h3><p class="note">No reviews yet — genuine customer reviews will appear here.</p></div>
      </div></div>
    <div class="section-head" style="margin-top:4rem"><span class="eyebrow">Complete the routine</span><h2>Related Products</h2></div>
    <div class="grid">${related.map(cardHTML).join("")}</div>
  </div></section>`;
}
function textPage(title, sub, body) {
  return `<div class="page-head"><h1>${title}</h1><p>${sub}</p></div><section class="section" style="padding-top:2.5rem"><div class="wrap" style="max-width:820px">${body}</div></section>`;
}
function aboutPage() {
  const block = (h, t) => `<div class="detail-block"><h3 style="font-size:1.4rem">${h}</h3><p>${t}</p></div>`;
  return textPage("About VAYORA", "Confidence Begins with Skincare.",
    `<img class="page-photo" src="assets/hero-collection.jpg" alt="The complete VAYORA skincare collection">` +
    block("Our Story", "VAYORA is a Pakistani skincare and personal care brand created to make quality skincare accessible. We saw a gap between expensive imported products and everyday local options — so we set out to build a range that feels international in quality and design, while staying honest in price.") +
    block("Our Mission", "To help men and women across Pakistan care for their skin with confidence, through thoughtfully developed formulations and consistent quality standards.") +
    block("Our Vision", "To become a trusted household skincare name — a brand people recognise for elegance, honesty and everyday luxury.") +
    block("Our Values", "Quality without compromise · Honesty in every claim · Elegance in design · Accessibility in price · Respect for our customers' trust.") +
    block("Our Commitment to Quality", "Every VAYORA product goes through careful ingredient selection, formulation review and quality control before it reaches your shelf. We only publish claims we can stand behind — where details are still being finalised, we say so plainly."));
}
function qualityPage() {
  const block = (h, t) => `<div class="detail-block"><h3 style="font-size:1.4rem">${h}</h3><p>${t}</p></div>`;
  return textPage("Ingredients & Quality", "How we choose, test and check what goes into every VAYORA product.",
    block("Ingredient Selection", "Ingredients are selected for their role in the formulation, their compatibility with the other components, and their suitability for everyday use. Final ingredient lists (INCI) will be published on each product page once formulations are locked.") +
    block("Formulation Approach", "We develop products as complete routines — cleansers, treatments, moisturisers and protection that work together without unnecessary steps or exaggerated promises.") +
    block("Product Testing", "Products undergo internal quality and stability checks during development. We do not claim clinical testing, laboratory approval or certifications unless they have actually been obtained — any such credential will be named specifically when it exists.") +
    block("Packaging Compatibility", "Packaging is chosen and checked for compatibility with each formulation, and for protecting the product through storage and delivery in Pakistani conditions.") +
    block("Quality Control", "Each production batch is checked against the approved standard before release. If a batch does not meet the standard, it does not ship — simple as that."));
}
const POLICIES = {
  privacy: ["Privacy Policy", "VAYORA collects the information you provide when you place an order or create an account — such as your name, phone number, email and delivery address — and uses it only to process your orders, arrange delivery and provide customer support. We do not sell your personal information. To view, correct or delete your information, please contact us by email or WhatsApp."],
  terms: ["Terms and Conditions", "All prices are listed in Pakistani Rupees (PKR); delivery charges are shown at checkout. Payment is collected as Cash on Delivery. By placing an order you agree to provide accurate delivery details. If an item becomes unavailable after you order, we will inform you promptly and cancel that item from your order."],
  shipping: ["Shipping and Delivery Policy", "We deliver across Pakistan. The delivery fee is PKR 250, and delivery is free on orders over PKR 5,000. Payment is Cash on Delivery — please keep the amount ready when your order arrives. If a delivery attempt fails, our team will contact you to rearrange."],
  refund: ["Return and Refund Policy", "Unopened products in their original packaging may be returned within 7 days of delivery. If you receive a damaged or incorrect item, contact us on WhatsApp or email within 48 hours and we will arrange a replacement or refund. For hygiene reasons, opened skincare products cannot be returned unless they are damaged or faulty."]
};
function contactPage() {
  return `<div class="page-head"><h1>Contact Us</h1><p>We reply within one working day.</p></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap"><div class="two-col">
    <form class="form-card" id="contactForm"><h3>Send a message</h3>
      <div class="form-grid"><div><label>Your name</label><input required name="name"></div>
      <div><label>Email</label><input required type="email" name="email"></div>
      <div class="full"><label>Subject</label><input required name="subject"></div>
      <div class="full"><label>Message</label><textarea required rows="5" name="message"></textarea></div></div>
      <button class="btn btn-dark" style="margin-top:1rem">Send Message</button>
      </form>
    <div class="form-card"><h3>Reach us directly</h3>
      <p>WhatsApp: <a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener" style="text-decoration:underline">Chat now</a></p>
      <p style="margin-top:.6rem">Email: ${CONFIG.email}</p>
      <p style="margin-top:.6rem">Location: ${CONFIG.address}</p>
      <p style="margin-top:1rem">Follow VAYORA: Instagram · Facebook · TikTok <span class="note">(links to be added)</span></p>
      <a class="btn" href="#/faq" style="margin-top:1.2rem">Read FAQs</a></div>
  </div></div></section>`;
}
function faqPage() {
  return textPage("Frequently Asked Questions", "Quick answers about ordering, delivery and products.",
    FAQS.map(f => `<div class="detail-block"><h3 style="font-size:1.2rem">${f.q}</h3><p>${f.a}</p></div>`).join(""));
}
function cartPage() {
  if (!cart.length) return `<section class="section"><div class="wrap"><div class="empty"><h2>Your cart is empty</h2><p style="margin:.8rem 0">Beautiful skin starts with a first step.</p><a class="btn btn-dark" href="#/shop">Start Shopping</a></div></div></section>`;
  const t = cartTotals(0);
  const rows = cart.map(c => { const p = byId(c.id); return `<tr>
    <td><span class="cart-thumb">${productArt(p, 64)}</span> <strong>${p.name}</strong><br><span class="size">${p.size}</span></td>
    <td>${money(p.price)}</td><td><div class="qty"><button data-dec="${p.id}">−</button><span>${c.qty}</span><button data-inc="${p.id}">+</button></div></td>
    <td><strong>${money(p.price * c.qty)}</strong></td>
    <td><button class="icon-btn" data-remove="${p.id}" aria-label="Remove ${p.name}">✕</button></td></tr>`; }).join("");
  return `<div class="page-head"><h1>Your Cart</h1></div><section class="section" style="padding-top:2.5rem"><div class="wrap"><div class="two-col">
    <div style="overflow-x:auto"><table class="cart-table"><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Total</th><th></th></tr>${rows}</table></div>
    <div class="summary"><h3 style="margin-bottom:.8rem">Order Summary</h3>
      ${t.subtotal >= CONFIG.freeDeliveryAbove
        ? `<p class="note" style="margin-bottom:.6rem">You have unlocked FREE delivery</p>`
        : `<p class="note" style="margin-bottom:.4rem">Add ${money(CONFIG.freeDeliveryAbove - t.subtotal)} more for FREE delivery</p>
           <div class="progress"><div style="width:${Math.min(100, Math.round(t.subtotal / CONFIG.freeDeliveryAbove * 100))}%"></div></div>`}
      <div class="row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
      <div class="row"><span>Delivery</span><span>${t.delivery === 0 ? "FREE" : money(t.delivery)}</span></div>
      <div class="row total"><span>Total</span><span>${money(t.total)}</span></div>
      <p class="note">All prices include 18% sales tax. Add a discount code at checkout. Free delivery over ${money(CONFIG.freeDeliveryAbove)}.</p>
      <a class="btn btn-dark" href="#/checkout" style="display:block;margin-top:1rem">Proceed to Checkout</a>
      <a class="btn" href="#/shop" style="display:block;margin-top:.6rem">Continue Shopping</a></div>
  </div></div></section>`;
}
function checkoutPage() {
  if (!cart.length) return `<div class="empty"><h2>Your cart is empty</h2><p><a class="btn btn-dark" href="#/shop" style="margin-top:1rem">Shop Products</a></p></div>`;
  const user = store.get("vayora_user", null);
  return `<div class="page-head"><h1>Checkout</h1><p>Cash on Delivery and digital payment · Delivery across Pakistan · Prices include 18% sales tax</p></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap"><form id="checkoutForm"><div class="two-col"><div>
    <div class="form-card"><h3>Delivery Address</h3><div class="form-grid">
      <div><label>Full name</label><input required name="name" value="${user ? user.name : ""}"></div>
      <div><label>Phone (WhatsApp)</label><input required name="phone" pattern="[0-9+ -]{10,16}" title="Enter a valid phone number"></div>
      <div class="full"><label>Email</label><input required type="email" name="email" value="${user ? user.email : ""}"></div>
      <div class="full"><label>Street address</label><input required name="address"></div>
      <div><label>City</label><input required name="city"></div>
      <div><label>Postal code (optional)</label><input name="postal"></div>
      <div class="full"><label>Order notes (optional)</label><textarea rows="2" name="notes"></textarea></div>
    </div></div>
    <div class="form-card"><h3>Payment Method</h3>
      <label class="radio-row"><input type="radio" name="pay" value="cod" checked><span><strong>Cash on Delivery</strong><br><small>Pay when your order arrives at your door.</small></span></label>
      <label class="radio-row"><input type="radio" name="pay" value="digital"><span><strong>Digital Payment</strong><br><small>Pay online by card or mobile wallet.</small></span></label>
    </div>
    <div class="form-card"><h3>Gift Options</h3>
      <label class="radio-row"><input type="checkbox" id="giftWrap"><span><strong>Gift wrap — ${money(150)}</strong><br><small>Signature VAYORA sand-toned wrapping with a blank gift card.</small></span></label>
    </div>
    <div class="form-card"><h3>Discount Code</h3><div style="display:flex;gap:.6rem"><input id="discountInput" placeholder="Try VAYORA10" style="flex:1"><button type="button" class="btn" id="applyDiscount">Apply</button></div><p id="discountMsg" class="note" style="margin-top:.5rem"></p></div>
  </div>
  <div class="summary"><h3 style="margin-bottom:.8rem">Your Order</h3>
    ${cart.map(c => { const p = byId(c.id); return `<div class="row"><span>${p.name} × ${c.qty}</span><span>${money(p.price * c.qty)}</span></div>`; }).join("")}
    <div id="summaryTotals"></div>
    <button class="btn btn-dark" type="submit" style="display:block;width:100%;margin-top:1rem">Place Order</button>
    <p class="note" style="margin-top:.8rem">Prices include 18% sales tax. E-commerce withholding applies as per FBR rules (1% digital / 2% COD).</p>
    
  </div></div></form></div></section>`;
}
let appliedDiscount = 0;
let giftWrapFee = 0;
function renderSummaryTotals() {
  const el = $("#summaryTotals"); if (!el) return;
  const t = cartTotals(appliedDiscount);
  const subsidy = studentSubsidy(t.subtotal - t.discount);
  t.total += giftWrapFee - subsidy;
  const tax = taxSplit(t.subtotal);
  el.innerHTML = `<div class="row"><span>Subtotal (incl. 18% sales tax)</span><span>${money(t.subtotal)}</span></div>
    <div class="row"><span class="note">Retail price ${money(tax.base)} + tax ${money(tax.tax)}</span><span></span></div>
    ${t.discount ? `<div class="row"><span>Discount</span><span>− ${money(t.discount)}</span></div>` : ""}
    ${subsidy ? `<div class="row"><span>Student subsidy (capped)</span><span>− ${money(subsidy)}</span></div>` : ""}
    <div class="row"><span>Delivery</span><span>${t.delivery === 0 ? "FREE" : money(t.delivery)}</span></div>
    ${giftWrapFee ? `<div class="row"><span>Gift wrap</span><span>${money(giftWrapFee)}</span></div>` : ""}
    <div class="row total"><span>Total</span><span>${money(t.total)}</span></div>`;
}
function accountPage() {
  const user = store.get("vayora_user", null);
  if (user) return `<div class="page-head"><h1>Welcome, ${user.name.split(" ")[0]}</h1><p>${user.email}</p></div>
    <section class="section" style="padding-top:2.5rem"><div class="wrap" style="max-width:640px;text-align:center">
    <a class="btn btn-dark" href="#/orders">My Orders</a> <a class="btn" href="#/track">Track an Order</a> <button class="btn" id="logoutBtn">Log Out</button>
    </div></section>`;
  return `<div class="page-head"><h1>My Account</h1><p>Log in or create an account</p></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap"><div class="split" style="align-items:start">
    <form class="form-card" id="loginForm"><h3>Log In</h3><label>Email</label><input required type="email" name="email">
      <label style="margin-top:.8rem">Password</label><input required type="password" name="password" minlength="6">
      <p class="error" id="loginError"></p><button class="btn btn-dark" style="margin-top:1rem">Log In</button></form>
    <form class="form-card" id="registerForm"><h3>Create Account</h3><label>Full name</label><input required name="name">
      <label style="margin-top:.8rem">Email</label><input required type="email" name="email">
      <label style="margin-top:.8rem">Password</label><input required type="password" name="password" minlength="6">
      <p class="error" id="regError"></p><button class="btn btn-dark" style="margin-top:1rem">Register</button>
      </form>
  </div></div></section>`;
}
function wishlistPage() {
  const list = wishlist.map(byId).filter(Boolean);
  if (!list.length) return `<section class="section"><div class="wrap"><div class="empty"><h2>Your wishlist is empty</h2><p style="margin:.8rem 0">Tap “♡ Save” on any product to keep it here.</p><a class="btn btn-dark" href="#/shop">Browse Products</a></div></div></section>`;
  return `<div class="page-head"><h1>My Wishlist</h1><p>${list.length} saved product${list.length === 1 ? "" : "s"}</p></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap"><div class="grid">${list.map(cardHTML).join("")}</div></div></section>`;
}
function ordersPage() {
  const orders = store.get("vayora_orders", []);
  if (!orders.length) return `<div class="empty"><h2>No orders yet</h2><p style="margin:.8rem 0">Your placed orders will appear here.</p><a class="btn btn-dark" href="#/shop">Shop Now</a></div>`;
  return `<div class="page-head"><h1>Order History</h1></div><section class="section" style="padding-top:2.5rem"><div class="wrap">
    ${orders.map(o => `<div class="form-card"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem"><strong>Order ${o.id}</strong><span>${o.date}</span><span class="price">${money(o.total)}</span><span>Status: ${o.status}</span></div>
    <p style="margin-top:.5rem">${o.items.map(i => i.name + " × " + i.qty).join(" · ")}</p>
    <a class="btn btn-small" href="#/track?id=${o.id}" style="margin-top:.6rem">Track Order</a></div>`).join("")}
  </div></section>`;
}
function trackPage(params) {
  const orders = store.get("vayora_orders", []);
  const o = orders.find(x => x.id === (params.id || "").toUpperCase());
  const steps = ["Order Placed", "Confirmed", "Packed", "Shipped", "Delivered"];
  const idx = o ? Math.max(0, steps.indexOf(o.status)) : -1;
  return `<div class="page-head"><h1>Track Your Order</h1><p>Enter the order number from your confirmation</p></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap" style="max-width:760px">
    <form id="trackForm" style="display:flex;gap:.6rem"><input id="trackInput" placeholder="e.g. VYR-1001" value="${params.id || ""}" style="flex:1"><button class="btn btn-dark">Track</button></form>
    ${params.id ? (o ? `<div class="track-steps">${steps.map((s, i) => `<div class="${i <= idx ? "done" : ""}">${s}</div>`).join("")}</div><p>Order ${o.id} · ${o.date} · ${money(o.total)} · Payment: Cash on Delivery</p>`
      : `<p class="error" style="margin-top:1rem">No order found with that number. Please check the order number on your confirmation and try again.</p>`) : ""}
  </div></section>`;
}
function adminPage() {
  const rows = products.map(p => `<tr><td>${p.name}</td><td>${p.category}</td><td><input type="number" min="0" value="${p.price}" data-price="${p.id}"></td><td>${p.size}</td></tr>`).join("");
  return `<div class="page-head"><h1>Admin — Product Management</h1><p>Manage product prices and availability</p></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap">
    <div class="features" style="margin-bottom:2rem">
      <div class="feature"><h3>${products.length}</h3><p>Products</p></div>
      <div class="feature"><h3>${store.get("vayora_orders", []).length}</h3><p>Orders placed</p></div>
      <div class="feature"><h3>${store.get("vayora_newsletter", []).length}</h3><p>Newsletter subscribers</p></div>
      <div class="feature"><h3>${store.get("vayora_messages", []).length}</h3><p>Contact messages</p></div></div>
    <div style="overflow-x:auto"><table class="admin-table"><tr><th>Product</th><th>Category</th><th>Price (PKR)</th><th>Size</th></tr>${rows}</table></div>
    <button class="btn btn-dark" id="savePrices" style="margin-top:1.2rem">Save Prices</button>
    <button class="btn" id="resetPrices" style="margin-top:1.2rem">Reset to Defaults</button>
    <p class="note" style="margin-top:.8rem">For the live store this page will sit behind a secure login with a real database. Product names, descriptions and images are edited in js/data.js — one place updates the whole site.</p>
  </div></section>`;
}

/* ---------- Transparency & education pages ---------- */
function batchPage() {
  return `<div class="page-head"><h1>Batch Lookup</h1><p>Enter the batch code printed on your pack to see its manufacturing date, expiry date and safety-testing summary.</p></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap" style="max-width:680px">
    <form class="form-card" id="batchForm"><h3>Check your batch</h3>
      <label>Batch code</label>
      <div style="display:flex;gap:.6rem"><input required id="batchInput" placeholder="e.g. VYR-FW-2601" style="flex:1;text-transform:uppercase"><button class="btn btn-dark" type="submit">Look Up</button></div>
      <p class="note" style="margin-top:.6rem">The batch code is printed on the base or crimp of every VAYORA pack, next to the expiry date.</p>
    </form>
    <div id="batchResult" style="margin-top:1.4rem"></div>
  </div></section>`;
}
function learnPage() {
  const card = post => `<article class="card"><div class="card-body">
      <span class="size">${post.topic}${post.lang === "ur" ? " · اردو" : " · English"}</span>
      <h3 ${post.lang === "ur" ? 'dir="rtl" lang="ur"' : ""}><a href="#/learn/${post.slug}">${post.title}</a></h3>
      <p ${post.lang === "ur" ? 'dir="rtl" lang="ur"' : ""}>${post.body[0].slice(0, 140)}…</p>
      <div class="card-actions"><a class="btn" href="#/learn/${post.slug}">${post.lang === "ur" ? "مزید پڑھیں" : "Read More"}</a></div>
    </div></article>`;
  return `<div class="page-head"><h1>Learn</h1><p>Free skincare education from VAYORA — honest information in English and Urdu, no medical claims.</p></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap"><div class="grid">${POSTS.map(card).join("")}</div></div></section>`;
}
function postPage(slug) {
  const post = POSTS.find(x => x.slug === slug);
  if (!post) return `<div class="empty">Article not found. <a href="#/learn">Back to Learn</a></div>`;
  const urdu = post.lang === "ur";
  return `<div class="page-head"><p class="eyebrow">${post.topic}</p><h1 ${urdu ? 'dir="rtl" lang="ur"' : ""}>${post.title}</h1></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap" style="max-width:760px">
    ${post.body.map(par => `<p ${urdu ? 'dir="rtl" lang="ur"' : ""} style="margin-bottom:1.2rem;font-size:1.08rem">${par}</p>`).join("")}
    <p style="margin-top:2rem"><a class="btn" href="#/learn">${urdu ? "تمام مضامین" : "All Articles"}</a></p>
  </div></section>`;
}
function containerReturnPage() {
  const bookings = store.get("vayora_returns", []);
  const totalCredit = bookings.reduce((a, b) => a + b.credit, 0);
  return `<div class="page-head"><h1>Container Return Pilot</h1><p>Return your empty VAYORA containers and earn PKR 50 credit for every container returned.</p></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap"><div class="two-col">
    <div>
      <div class="detail-block"><h3>How it works</h3><p>Keep your empty VAYORA bottles, jars and tubes. Book a return below, hand the containers to our rider with your next delivery (or drop them at an authorised seller), and we add <strong>PKR 50 credit per container</strong> to your record. Returned containers are cleaned and refilled or recycled — never resold as new.</p></div>
      <div class="detail-block"><h3>Why we do this</h3><p>Packaging is the biggest waste in skincare. Our container-return and refill pilot is one of VAYORA's three social commitments: less packaging waste, without asking you to pay more for it.</p></div>
      <div class="detail-block"><h3>Your credit record</h3>
        ${bookings.length ? bookings.map(b => `<div class="row" style="display:flex;justify-content:space-between;padding:.45rem 0;border-bottom:1px solid var(--line)"><span>${b.date} · ${b.containers} container${b.containers === 1 ? "" : "s"} · ${b.city}</span><strong>${money(b.credit)}</strong></div>`).join("") + `<div class="row total" style="display:flex;justify-content:space-between;padding:.6rem 0"><span>Total credit earned</span><span>${money(totalCredit)}</span></div>`
        : `<p class="note">No returns booked yet on this device. Your earned credit will appear here.</p>`}
      </div>
    </div>
    <form class="form-card" id="returnForm"><h3>Book a container return</h3><div class="form-grid">
      <div><label>Your name</label><input required name="name"></div>
      <div><label>Phone (WhatsApp)</label><input required name="phone" pattern="[0-9+ -]{10,16}" title="Enter a valid phone number"></div>
      <div><label>City</label><input required name="city"></div>
      <div><label>Number of containers</label><input required type="number" name="containers" min="1" max="50" value="1"></div>
      <div class="full"><p class="note">Credit: PKR 50 per returned empty container, added to your record once the containers are received.</p></div>
      <div class="full"><button class="btn btn-dark" type="submit" style="width:100%">Book Return</button></div>
    </div></form>
  </div></div></section>`;
}
function studentPage() {
  const st = store.get("vayora_student", null);
  return `<div class="page-head"><h1>Student Discount</h1><p>Verified students receive a capped subsidy at checkout — 10% off, up to PKR 300 per order.</p></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap" style="max-width:680px">
    ${st ? `<div class="success-box"><h2>Student status verified</h2><p style="margin:.8rem 0">${st.name} · ${st.university}</p><p class="note">Your capped student subsidy (10%, up to PKR 300) will be applied automatically at checkout. The subsidy fund is limited each month and is offered while it lasts.</p><p style="margin-top:1rem"><a class="btn btn-dark" href="#/shop">Shop Now</a></p></div>`
    : `<form class="form-card" id="studentForm"><h3>Verify your student status</h3><div class="form-grid">
      <div class="full"><label>Student name</label><input required name="name"></div>
      <div class="full"><label>University / institute</label><input required name="university"></div>
      <div class="full"><label>Student ID</label><input required name="studentId"></div>
      <div class="full"><p class="note">The student subsidy is capped at PKR 300 per order and the total subsidy fund is limited per month. Verification may be checked against your student ID on delivery.</p></div>
      <div class="full"><button class="btn btn-dark" type="submit" style="width:100%">Verify &amp; Activate Subsidy</button></div>
    </div></form>`}
  </div></section>`;
}
function transparencyPage() {
  return `<div class="page-head"><h1>About &amp; Transparency</h1><p>${CONFIG.company} — accessible premium skincare from Pakistan, with honest claims and published test results.</p></div>
  <section class="section" style="padding-top:2.5rem"><div class="wrap">
    <div class="features">
      <div class="feature"><h3>Dignified Work for Women</h3><p>Women make up 60% or more of our workforce, with paid training for every team member — skills first, so the work leads somewhere.</p></div>
      <div class="feature"><h3>Affordable, Safe Skincare</h3><p>Tax-inclusive prices held for 12 months at a time, full ingredient lists on every pack, and safety-testing summaries published for every batch.</p></div>
      <div class="feature"><h3>Less Packaging Waste</h3><p>Our container-return pilot pays PKR 50 credit per returned empty, moving towards refillable packaging instead of single-use waste.</p></div>
    </div>
    <div class="section-head" style="margin-top:3.5rem"><span class="eyebrow">Buy Genuine</span><h2>Authorised Sellers</h2><p class="note">Counterfeit cosmetics are a real risk. VAYORA products are genuine only when bought from the sellers below, with the batch code and expiry date printed on the pack.</p></div>
    <div class="two-col">${AUTHORISED_SELLERS.map(sell => `<div class="detail-block"><h3>${sell.name}</h3><p>${sell.detail}</p></div>`).join("")}</div>
    <p style="text-align:center;margin-top:2.5rem"><a class="btn" href="#/batch">Check a Batch Code</a> <a class="btn" href="#/learn">Read Our Education Posts</a></p>
  </div></section>`;
}

function footerHTML() {
  return `<div class="footer-grid">
    <div><div class="footer-logo">VAYORA</div><p style="margin-top:.7rem;font-size:.93rem">Accessible luxury skincare from Pakistan. Confidence begins with skincare.</p>
      <div class="socials"><a href="#/contact" aria-label="Instagram (link coming soon — contact page)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg></a><a href="#/contact" aria-label="Facebook (link coming soon — contact page)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21.9v-7.4h2.5l.4-2.9h-2.9V9.7c0-.8.2-1.4 1.5-1.4h1.5V5.7c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.2H8.1v2.9h2.5v7.4a10 10 0 0 0 2.9 0z"/></svg></a><a href="#/contact" aria-label="TikTok (link coming soon — contact page)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.3V2h-3.4v13.7a2.9 2.9 0 0 1-5.2 1.7 2.9 2.9 0 0 1 2.3-4.6c.3 0 .6 0 .9.1V9.4a6.8 6.8 0 0 0-1 0A6.3 6.3 0 0 0 5 20.1a6.3 6.3 0 0 0 10.9-4.4v-7a8.2 8.2 0 0 0 4.8 1.5V6.8a4.8 4.8 0 0 1-1.1-.1z"/></svg></a><a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.5.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/></svg></a></div></div>
    <div><h4>Quick Links</h4><a href="#/">Home</a><a href="#/shop">Shop</a><a href="#/category/face-care">Face Care</a><a href="#/category/body-care">Body Care</a><a href="#/learn">Learn</a><a href="#/about">About Us</a><a href="#/transparency">Transparency</a><a href="#/quality">Ingredients &amp; Quality</a></div>
    <div><h4>Customer Support</h4><a href="#/contact">Contact Us</a><a href="#/faq">FAQs</a><a href="#/batch">Batch Lookup</a><a href="#/container-return">Container Return</a><a href="#/student">Student Discount</a><a href="#/track">Track Order</a><a href="#/orders">Order History</a><a href="#/policy/shipping">Shipping &amp; Delivery</a><a href="#/policy/refund">Return &amp; Refund</a></div>
    <div><h4>Newsletter</h4><p style="font-size:.93rem">Skincare notes and launch news, occasionally.</p>
      <form class="footer-news" data-newsletter><input type="email" required placeholder="Email address" aria-label="Email address"><button class="btn btn-light btn-small" type="submit">Join</button></form>
      <h4 style="margin-top:1.4rem">Policies</h4><a href="#/policy/privacy">Privacy Policy</a><a href="#/policy/terms">Terms &amp; Conditions</a></div>
  </div><div class="footer-bottom">© ${new Date().getFullYear()} ${CONFIG.company}, ${CONFIG.address} · ${CONFIG.email} · WhatsApp 0315 4320159 · Prices in PKR, inclusive of 18% sales tax</div>`;
}

/* ---------- Router & wiring ---------- */
function render() {
  const rawHash = location.hash.replace(/^#\/?/, "");
  const qIdx = rawHash.indexOf("?");
  const parts = (qIdx >= 0 ? rawHash.slice(0, qIdx) : rawHash).split("/").filter(Boolean);
  const query = new URLSearchParams(qIdx >= 0 ? rawHash.slice(qIdx + 1) : "");
  const app = $("#app");
  let html = "", params = {};
  if (!parts.length) html = homePage();
  else if (parts[0] === "shop") { params.q = query.get("q") || ""; html = shopPage(params); }
  else if (parts[0] === "category") html = shopPage({ category: parts[1] });
  else if (parts[0] === "product") html = productPage(parts[1]);
  else if (parts[0] === "about") html = aboutPage();
  else if (parts[0] === "quality") html = qualityPage();
  else if (parts[0] === "contact") html = contactPage();
  else if (parts[0] === "faq") html = faqPage();
  else if (parts[0] === "cart") html = cartPage();
  else if (parts[0] === "checkout") { appliedDiscount = 0; html = checkoutPage(); }
  else if (parts[0] === "account") html = accountPage();
  else if (parts[0] === "wishlist") html = wishlistPage();
  else if (parts[0] === "orders") html = ordersPage();
  else if (parts[0] === "track") { params.id = query.get("id") || ""; html = trackPage(params); }
  else if (parts[0] === "admin") html = adminPage();
  else if (parts[0] === "batch") html = batchPage();
  else if (parts[0] === "learn") html = parts[1] ? postPage(parts[1]) : learnPage();
  else if (parts[0] === "container-return") html = containerReturnPage();
  else if (parts[0] === "student") html = studentPage();
  else if (parts[0] === "transparency") html = transparencyPage();
  else if (parts[0] === "policy") { const pol = POLICIES[parts[1]] || POLICIES.privacy; html = textPage(pol[0], "VAYORA Skincare", `<p>${pol[1]}</p>`); }
  else html = `<section class="section"><div class="wrap"><div class="empty"><h2>Page not found</h2><p style="margin:.8rem 0">That page does not exist.</p><a class="btn btn-dark" href="#/">Go Home</a> <a class="btn" href="#/shop">Shop Products</a></div></div></section>`;
  app.innerHTML = html;
  $("#siteFooter").innerHTML = footerHTML();
  $("#whatsappFloat").href = "https://wa.me/" + CONFIG.whatsapp;
  bindAddButtons(app); bindWishButtons(app); bindNewsletter(app); bindNewsletter($("#siteFooter"));
  wire(parts);
  window.scrollTo(0, 0);
}
function wire(parts) {
  const app = $("#app");
  const sortSel = $("#sortSel");
  if (sortSel) sortSel.addEventListener("change", () => {
    const base = parts[0] === "category" ? "#/category/" + parts[1] : "#/shop";
    location.hash = base; sessionStorage.setItem("vayora_sort", sortSel.value); applySort(sortSel.value);
  });
  if (parts[0] === "product") {
    let qty = 1;
    $("#qPlus").addEventListener("click", () => { qty++; $("#qVal").textContent = qty; });
    $("#qMinus").addEventListener("click", () => { if (qty > 1) qty--; $("#qVal").textContent = qty; });
    $("#addBtn").addEventListener("click", () => addToCart(parts[1], qty));
    const wb = $("#wishBtn"); if (wb) wb.addEventListener("click", () => toggleWish(parts[1]));
    const sb = $("#shareBtn");
    if (sb) sb.addEventListener("click", async () => {
      const url = location.href;
      if (navigator.share) { try { await navigator.share({ title: document.title, url }); return; } catch (e) { /* fall through */ } }
      if (navigator.clipboard) { try { await navigator.clipboard.writeText(url); toast("Product link copied"); return; } catch (e) { /* fall through */ } }
      toast("Copy this page link from the address bar to share");
    });
    document.querySelectorAll("[data-photo]").forEach(b => b.addEventListener("click", () => {
      if (!b.dataset.photo) return;
      document.querySelectorAll("[data-photo]").forEach(x => x.classList.remove("active")); b.classList.add("active");
      $("#productArt").innerHTML = `<img class="product-photo large" src="${b.dataset.photo}" alt="VAYORA ${byId(parts[1]).name} photo">`;
    }));
    document.querySelectorAll("[data-tone]").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll("[data-tone]").forEach(x => x.classList.remove("active")); b.classList.add("active");
      const prod = byId(parts[1]); $("#productArt").innerHTML = packSVG(Object.assign({}, prod, { tone: b.dataset.tone }), 300);
    }));
  }
  app.querySelectorAll("[data-inc]").forEach(b => b.addEventListener("click", () => { cart.find(c => c.id === b.dataset.inc).qty++; saveCart(); render(); }));
  app.querySelectorAll("[data-dec]").forEach(b => b.addEventListener("click", () => { const l = cart.find(c => c.id === b.dataset.dec); l.qty = Math.max(1, l.qty - 1); saveCart(); render(); }));
  app.querySelectorAll("[data-remove]").forEach(b => b.addEventListener("click", () => { cart = cart.filter(c => c.id !== b.dataset.remove); saveCart(); render(); }));
  const cf = $("#contactForm");
  if (cf) cf.addEventListener("submit", e => { e.preventDefault(); const m = store.get("vayora_messages", []); m.push(Object.fromEntries(new FormData(cf))); store.set("vayora_messages", m); cf.reset(); toast("Message sent — we will reply soon"); });
  if (parts[0] === "checkout" && cart.length) {
    giftWrapFee = 0; renderSummaryTotals();
    const gw = $("#giftWrap");
    if (gw) gw.addEventListener("change", () => { giftWrapFee = gw.checked ? 150 : 0; renderSummaryTotals(); });
    $("#applyDiscount").addEventListener("click", () => {
      const code = $("#discountInput").value.trim().toUpperCase();
      if (CONFIG.discountCodes[code]) { appliedDiscount = CONFIG.discountCodes[code]; $("#discountMsg").textContent = code + " applied — " + appliedDiscount + "% off."; }
      else { appliedDiscount = 0; $("#discountMsg").textContent = "Code not recognised. Try VAYORA10."; }
      renderSummaryTotals();
    });
    $("#checkoutForm").addEventListener("submit", e => {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(e.target));
      const t = cartTotals(appliedDiscount); t.total += giftWrapFee - studentSubsidy(t.subtotal - t.discount);
      const orders = store.get("vayora_orders", []);
      const order = { id: "VYR-" + (1001 + orders.length), date: new Date().toLocaleDateString("en-GB"), status: "Confirmed",
        items: cart.map(c => ({ name: byId(c.id).name, qty: c.qty, price: byId(c.id).price })), total: t.total, customer: fd };
      orders.unshift(order); store.set("vayora_orders", orders);
      cart = []; saveCart();
      $("#app").innerHTML = `<section class="section"><div class="wrap" style="max-width:680px"><div class="success-box">
        <h2>Thank you — order confirmed</h2><p style="margin:.8rem 0">Order number: <strong>${order.id}</strong></p>
        <p>Total: <strong>${money(order.total)}</strong> (${fd.pay === "digital" ? "Digital Payment" : "Cash on Delivery"})</p>
        
        <a class="btn btn-dark" href="#/track?id=${order.id}">Track Your Order</a> <a class="btn" href="#/shop">Continue Shopping</a></div></div></section>`;
      window.scrollTo(0, 0);
    });
  }

  const bf = $("#batchForm");
  if (bf) bf.addEventListener("submit", e => {
    e.preventDefault();
    const code = $("#batchInput").value.trim().toUpperCase();
    const b = BATCHES.find(x => x.code === code);
    $("#batchResult").innerHTML = b
      ? `<div class="form-card"><h3>${b.product}</h3>
         <div class="row" style="display:flex;justify-content:space-between;padding:.45rem 0;border-bottom:1px solid var(--line)"><span>Batch code</span><strong>${b.code}</strong></div>
         <div class="row" style="display:flex;justify-content:space-between;padding:.45rem 0;border-bottom:1px solid var(--line)"><span>Manufacturing date</span><strong>${b.mfg}</strong></div>
         <div class="row" style="display:flex;justify-content:space-between;padding:.45rem 0;border-bottom:1px solid var(--line)"><span>Expiry date</span><strong>${b.expiry}</strong></div>
         <div class="row" style="display:flex;justify-content:space-between;padding:.45rem 0;border-bottom:1px solid var(--line)"><span>Heavy-metals test</span><strong>${b.heavyMetals}</strong></div>
         <div class="row" style="display:flex;justify-content:space-between;padding:.45rem 0"><span>Microbial test</span><strong>${b.microbial}</strong></div>
         <p class="note" style="margin-top:.8rem">${SAFETY_SUMMARY}</p></div>`
      : `<div class="form-card"><h3>Batch not found</h3><p>We could not find batch code <strong>${code}</strong>. Please check the code printed on your pack and try again. If the code is not recognised, the product may not be genuine — please contact us on WhatsApp before using it.</p></div>`;
  });
  const rtf = $("#returnForm");
  if (rtf) rtf.addEventListener("submit", e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(rtf));
    const containers = Math.max(1, parseInt(fd.containers, 10) || 1);
    const bookings = store.get("vayora_returns", []);
    bookings.unshift({ name: fd.name, phone: fd.phone, city: fd.city, containers, credit: containers * 50, date: new Date().toLocaleDateString("en-GB") });
    store.set("vayora_returns", bookings);
    toast("Return booked — " + money(containers * 50) + " credit reserved");
    render();
  });
  const stf = $("#studentForm");
  if (stf) stf.addEventListener("submit", e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(stf));
    store.set("vayora_student", fd);
    toast("Student subsidy activated");
    render();
  });
  const lf = $("#loginForm"), rf = $("#registerForm");
  if (rf) rf.addEventListener("submit", e => {
    e.preventDefault(); const fd = Object.fromEntries(new FormData(rf));
    const users = store.get("vayora_users", []);
    if (users.some(u => u.email === fd.email)) { $("#regError").textContent = "An account with this email already exists. Please log in."; return; }
    users.push(fd); store.set("vayora_users", users); store.set("vayora_user", { name: fd.name, email: fd.email });
    toast("Account created — welcome to VAYORA"); render();
  });
  if (lf) lf.addEventListener("submit", e => {
    e.preventDefault(); const fd = Object.fromEntries(new FormData(lf));
    const u = store.get("vayora_users", []).find(x => x.email === fd.email && x.password === fd.password);
    if (!u) { $("#loginError").textContent = "Email or password not recognised on this device."; return; }
    store.set("vayora_user", { name: u.name, email: u.email }); toast("Welcome back, " + u.name.split(" ")[0]); render();
  });
  const lo = $("#logoutBtn");
  if (lo) lo.addEventListener("click", () => { localStorage.removeItem("vayora_user"); render(); });
  const tf = $("#trackForm");
  if (tf) tf.addEventListener("submit", e => { e.preventDefault(); location.hash = "#/track?id=" + encodeURIComponent($("#trackInput").value.trim().toUpperCase()); });
  const sp = $("#savePrices");
  if (sp) sp.addEventListener("click", () => {
    const o = {}; document.querySelectorAll("[data-price]").forEach(i => { o[i.dataset.price] = { price: Number(i.value) || 0 }; });
    store.set("vayora_product_overrides", o); toast("Prices saved — reload the shop to see them everywhere"); location.reload();
  });
  const rp = $("#resetPrices");
  if (rp) rp.addEventListener("click", () => { localStorage.removeItem("vayora_product_overrides"); location.reload(); });
}
function applySort(v) { /* re-render shop with sort kept in a data attribute */ const s = $("#sortSel"); if (s) { const cur = location.hash; history.replaceState(null, "", cur); renderShopSort(v); } }
function renderShopSort(v) {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const params = { sort: v };
  if (parts[0] === "category") params.category = parts[1];
  $("#app").innerHTML = shopPage(params); bindAddButtons($("#app"));
  const s = $("#sortSel"); if (s) s.addEventListener("change", () => renderShopSort(s.value));
}
$("#burger").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
$("#mainNav").addEventListener("click", () => $("#mainNav").classList.remove("open"));
$("#searchToggle").addEventListener("click", () => { const b = $("#searchBar"); b.hidden = !b.hidden; if (!b.hidden) $("#searchInput").focus(); });
function doSearch() { const q = $("#searchInput").value.trim(); if (q) location.hash = "#/shop/?q=" + encodeURIComponent(q); }
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { $("#mainNav").classList.remove("open"); $("#searchBar").hidden = true; }
});
$("#searchGo").addEventListener("click", doSearch);
$("#searchInput").addEventListener("keydown", e => { if (e.key === "Enter") doSearch(); });
window.addEventListener("hashchange", render);
renderCartCount();
render();

const toTopBtn = document.querySelector("#toTop");
if (toTopBtn) {
  window.addEventListener("scroll", () => toTopBtn.classList.toggle("show", window.scrollY > 500));
  toTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}
