/* ==========================================================
   1. YOUR BUSINESS DETAILS: edit these to make the site yours
   ========================================================== */
const BUSINESS = {
  name: "Pahadi Trails",
  phone: "+91 75087 94756",        // shown on the site
  whatsapp: "+917508794756",         // country code + number, digits only
  email: "hello@pahaditrails.com",
  address: "Mall Road, Shimla, Himachal Pradesh 171001",
};

/* ==========================================================
   2. DESTINATIONS
   Put a photo in the /images folder with the same file name
   (e.g. images/manali.jpg). Until then a colour gradient shows.
   ========================================================== */
const DESTINATIONS = [
  { id: "spiti",       name: "Spiti Valley", img: "spiti.jpg",       grad: "#8d6e63,#d7a86e" },
  { id: "manali",      name: "Manali",       img: "manali.jpg",      grad: "#1e6091,#76c893" },
  { id: "shimla",      name: "Shimla",       img: "shimla.jpg",      grad: "#264653,#2a9d8f" },
  { id: "dharamshala", name: "Dharamshala",  img: "dharamshala.jpg", grad: "#6a4c93,#c77dff" },
  { id: "dalhousie",   name: "Dalhousie",    img: "dalhousie.jpg",   grad: "#386641,#a7c957" },
  { id: "kinnaur",     name: "Kinnaur",      img: "kinnaur.jpg",     grad: "#9d0208,#f48c06" },
  { id: "kasol",       name: "Kasol",        img: "kasol.jpg",       grad: "#005f73,#94d2bd" },
];

/* ==========================================================
   3. TOUR PACKAGES: add, remove or edit freely
   ========================================================== */
const PACKAGES = [
  {
    id: 1, title: "Classic Shimla Manali Getaway", dest: ["shimla", "manali"], from: "Chandigarh",
    nights: 5, price: 13999, mrp: 16500, rating: 4.9, reviews: 214, badge: "Bestseller", img: "manali.jpg",
    itinerary: ["Chandigarh → Shimla, evening Mall Road walk", "Kufri & Shimla local sightseeing", "Shimla → Manali via Kullu, river rafting stop", "Solang Valley & Atal Tunnel excursion", "Manali local: Hadimba Temple, Old Manali, Vashisht", "Manali → Chandigarh drop"],
  },
  {
    id: 2, title: "Spiti Valley Circuit Adventure", dest: ["spiti", "kinnaur"], from: "Shimla",
    nights: 7, price: 21500, mrp: 25000, rating: 4.8, reviews: 132, badge: "Adventure", img: "spiti.jpg",
    itinerary: ["Shimla → Sangla, Kinnaur", "Chitkul, India's last village", "Sangla → Kalpa, Kinnaur Kailash views", "Kalpa → Tabo via Nako Lake", "Tabo → Kaza via Dhankar Monastery", "Key Monastery, Kibber, Langza & Hikkim", "Kaza → Manali via Kunzum Pass & Chandratal", "Manali → departure"],
  },
  {
    id: 3, title: "Dharamshala & Dalhousie Escape", dest: ["dharamshala", "dalhousie"], from: "Delhi",
    nights: 4, price: 10999, mrp: 13500, rating: 4.7, reviews: 98, badge: "Value Pick", img: "dharamshala.jpg",
    itinerary: ["Delhi → Dharamshala overnight Volvo", "McLeodganj: Dalai Lama Temple, Bhagsu Falls", "Dharamshala → Dalhousie", "Khajjiar, the Mini Switzerland of India", "Dalhousie → Pathankot / Delhi"],
  },
  {
    id: 4, title: "Shimla Weekend Break", dest: ["shimla"], from: "Delhi",
    nights: 2, price: 6499, mrp: 7999, rating: 4.6, reviews: 76, img: "shimla.jpg",
    itinerary: ["Delhi → Shimla, evening Mall Road & Ridge", "Kufri, Fagu & Jakhoo Temple", "Shimla → Delhi"],
  },
  {
    id: 5, title: "Manali Honeymoon Special", dest: ["manali"], from: "Delhi",
    nights: 4, price: 17999, mrp: 21000, rating: 4.9, reviews: 167, badge: "Honeymoon", img: "manali.jpg",
    itinerary: ["Delhi → Manali Volvo, candlelight dinner", "Solang Valley & paragliding", "Atal Tunnel & Sissu", "Naggar Castle & Old Manali cafés", "Manali → Delhi"],
  },
  {
    id: 6, title: "Kasol & Parvati Valley Retreat", dest: ["kasol"], from: "Delhi",
    nights: 3, price: 7999, mrp: 9500, rating: 4.7, reviews: 88, img: "kasol.jpg",
    itinerary: ["Delhi → Kasol overnight bus", "Manikaran Sahib & Chalal village walk", "Tosh & Kheerganga trailhead day hike", "Kasol → Delhi"],
  },
  {
    id: 7, title: "Grand Himachal Tour", dest: ["shimla", "manali", "dharamshala", "dalhousie"], from: "Chandigarh",
    nights: 8, price: 24999, mrp: 29500, rating: 4.8, reviews: 121, badge: "Complete Tour", img: "dalhousie.jpg",
    itinerary: ["Chandigarh → Shimla", "Shimla & Kufri sightseeing", "Shimla → Manali", "Solang Valley & Atal Tunnel", "Manali local sightseeing", "Manali → Dharamshala", "McLeodganj sightseeing", "Dharamshala → Dalhousie & Khajjiar", "Dalhousie → Chandigarh"],
  },
  {
    id: 8, title: "Kinnaur Kalpa & Sangla Tour", dest: ["kinnaur"], from: "Shimla",
    nights: 4, price: 14500, mrp: 16999, rating: 4.8, reviews: 54, img: "kinnaur.jpg",
    itinerary: ["Shimla → Sarahan, Bhimakali Temple", "Sarahan → Sangla", "Chitkul village excursion", "Sangla → Kalpa, Suicide Point & Roghi", "Kalpa → Shimla"],
  },
  {
    id: 9, title: "Dalhousie Khajjiar Family Trip", dest: ["dalhousie"], from: "Chandigarh",
    nights: 3, price: 11499, mrp: 14000, rating: 4.6, reviews: 63, img: "dalhousie.jpg",
    itinerary: ["Chandigarh → Dalhousie", "Khajjiar Lake & Kalatop sanctuary", "Dalhousie local: Panchpula, St. John's Church", "Dalhousie → Chandigarh"],
  },
];

const INCLUSIONS = ["Hotel stay (3★ or homestay)", "Daily breakfast & dinner", "Private cab for all transfers", "Sightseeing as per itinerary", "Driver allowance, tolls & parking", "24×7 on-trip support"];

const REVIEWS = [
  { name: "Ananya Mehra",  trip: "Shimla Manali Tour", text: "Everything was perfectly arranged. Our driver knew every hidden viewpoint, and the hotels were better than the photos. Would book again!" },
  { name: "Rohit & Priya", trip: "Manali Honeymoon",    text: "The candlelight dinner surprise was so sweet. Super responsive on WhatsApp the whole time. Best decision for our honeymoon." },
  { name: "Vikram Singh",  trip: "Spiti Circuit",       text: "Spiti is tough terrain but the team planned the acclimatisation perfectly. Homestays in Langza were the highlight of my life." },
];

/* Photo credits: required by the photo licences (Wikimedia Commons).
   If you replace a photo with your own, remove its line here. */
const PHOTO_CREDITS = [
  { place: "Hero: Baspa Valley, Sangla", author: "UnpetitproleX",            license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Baspa_Valley_at_Sangla,_Himachal_Pradesh,_India.jpg" },
  { place: "Spiti: Key Monastery",       author: "Prasad Gaude",             license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Key_Monastery_-_Spiti_-Himachal_Pradesh_MG_6796.jpg" },
  { place: "Manali: Solang Valley",      author: "Bleezebub",                license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Solang_valley_under_snow,_2015.jpg" },
  { place: "Shimla",                     author: "Ryan from Toronto, Canada", license: "CC BY 2.0",    url: "https://commons.wikimedia.org/wiki/File:Shimla_town_(5726333362).jpg" },
  { place: "Dharamshala: Dhauladhar",    author: "UnpetitproleX",            license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Dhauladhar_alpenglow_above_Dharamshala,_India.jpg" },
  { place: "Dalhousie: Khajjiar",        author: "Wittystef",                license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Khajjiar_lake.jpg" },
  { place: "Kinnaur: Kalpa",             author: "Gerd Eichmann",            license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Kalpa-14-Kinnaur_Kailash-gje.jpg" },
  { place: "Kasol: Parvati River",       author: "Alok Kumar",               license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Parvati_Valley_river_kasol.jpg" },
];

/* ==========================================================
   Below this line is site logic. No need to edit.
   ========================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rupee = (n) => "₹" + n.toLocaleString("en-IN");
const destById = (id) => DESTINATIONS.find((d) => d.id === id);
const bg = (img, grad) => `background-image:url('images/${img}'),linear-gradient(135deg,${grad})`;
const waLink = (msg) => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`;

// Fill business details everywhere
function applyBusinessInfo() {
  $$(".brand-name").forEach((el) => (el.textContent = BUSINESS.name));
  $$(".js-phone").forEach((el) => (el.textContent = BUSINESS.phone));
  $$(".js-call").forEach((el) => (el.href = "tel:" + BUSINESS.phone.replace(/\s/g, "")));
  $$(".js-email").forEach((el) => (el.href = "mailto:" + BUSINESS.email));
  $$(".js-email-text").forEach((el) => (el.textContent = BUSINESS.email));
  $$(".js-address").forEach((el) => (el.textContent = BUSINESS.address));
  $$(".js-whatsapp").forEach((el) => {
    el.href = waLink(`Hi ${BUSINESS.name}, I'd like help planning a Himachal trip.`);
    el.target = "_blank";
    el.rel = "noopener";
  });
  $("#year").textContent = new Date().getFullYear();
  document.title = document.title.replace("Pahadi Trails", BUSINESS.name);
}

// Destinations
function renderDestinations() {
  $("#destGrid").innerHTML = DESTINATIONS.map((d) => {
    const count = PACKAGES.filter((p) => p.dest.includes(d.id)).length;
    return `<div class="dest-card" data-dest="${d.id}" style="${bg(d.img, d.grad)}">
      <div class="dest-info"><h3>${d.name}</h3><span>${count} tour${count !== 1 ? "s" : ""}</span></div>
    </div>`;
  }).join("");
  $$(".dest-card").forEach((c) => c.addEventListener("click", () => {
    setFilter(c.dataset.dest);
    $("#packages").scrollIntoView();
  }));
}

// Filters
let activeFilter = "all";
function renderFilters() {
  const items = [{ id: "all", name: "All Tours" }, ...DESTINATIONS];
  $("#filters").innerHTML = items.map((d) => `<button class="filter-btn" data-f="${d.id}">${d.name}</button>`).join("");
  $$(".filter-btn").forEach((b) => b.addEventListener("click", () => setFilter(b.dataset.f)));
}
function setFilter(f) {
  activeFilter = f || "all";
  $$(".filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.f === activeFilter));
  renderPackages();
}

// Packages
function renderPackages() {
  const list = activeFilter === "all" ? PACKAGES : PACKAGES.filter((p) => p.dest.includes(activeFilter));
  $("#noResults").classList.toggle("hidden", list.length > 0);
  $("#pkgGrid").innerHTML = list.map((p) => {
    const grad = destById(p.dest[0]).grad;
    const off = Math.round((1 - p.price / p.mrp) * 100);
    return `<article class="pkg-card">
      <div class="pkg-img" style="${bg(p.img, grad)}">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
        <span class="duration">🕒 ${p.nights}N / ${p.nights + 1}D</span>
      </div>
      <div class="pkg-body">
        <span class="pkg-loc">📍 ${p.dest.map((d) => destById(d).name).join(" · ")}</span>
        <h3>${p.title}</h3>
        <div class="rating">★ ${p.rating} <span>(${p.reviews} reviews)</span></div>
        <div class="inclusions"><span>🏨 Hotel</span><span>🚗 Cab</span><span>🍳 Meals</span><span>📸 Sightseeing</span></div>
        <div class="pkg-foot">
          <div class="price"><small>From ${p.from} · ${off}% off</small><del>${rupee(p.mrp)}</del><strong>${rupee(p.price)}</strong><small>per person</small></div>
          <button class="btn btn-outline" data-id="${p.id}">View</button>
        </div>
      </div>
    </article>`;
  }).join("");
  $$("#pkgGrid [data-id]").forEach((b) => b.addEventListener("click", () => openPackage(+b.dataset.id)));
}

// Package modal
function openPackage(id) {
  const p = PACKAGES.find((x) => x.id === id);
  const grad = destById(p.dest[0]).grad;
  $("#modalBody").innerHTML = `
    <div class="modal-img" style="${bg(p.img, grad)}"></div>
    <div class="modal-content">
      <span class="pkg-loc">📍 ${p.dest.map((d) => destById(d).name).join(" · ")} · Starts from ${p.from}</span>
      <h3>${p.title}</h3>
      <div class="rating">★ ${p.rating} <span>(${p.reviews} reviews) · ${p.nights} Nights / ${p.nights + 1} Days</span></div>
      <h4>Day-wise Itinerary</h4>
      <ul class="itinerary">${p.itinerary.map((d, i) => `<li><b>Day ${i + 1}:</b> ${d}</li>`).join("")}</ul>
      <h4>What's Included</h4>
      <ul class="incl-list">${INCLUSIONS.map((i) => `<li>${i}</li>`).join("")}</ul>
      <div class="modal-actions">
        <div class="price"><del>${rupee(p.mrp)}</del><strong>${rupee(p.price)}</strong><small>per person, twin sharing</small></div>
        <a class="btn btn-primary" target="_blank" rel="noopener"
           href="${waLink(`Hi! I'm interested in the "${p.title}" (${p.nights}N/${p.nights + 1}D) package. Please share availability and details.`)}">💬 Book on WhatsApp</a>
      </div>
    </div>`;
  $("#modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  $("#modal").classList.add("hidden");
  document.body.style.overflow = "";
}

// Reviews
function renderReviews() {
  $("#reviewGrid").innerHTML = REVIEWS.map((r) => `
    <div class="review">
      <div class="stars">★★★★★</div>
      <p>"${r.text}"</p>
      <div class="reviewer"><div class="avatar">${r.name[0]}</div><div><strong>${r.name}</strong><small>${r.trip}</small></div></div>
    </div>`).join("");
}

// Dropdowns
function fillSelects() {
  $("#searchDest").innerHTML += DESTINATIONS.map((d) => `<option value="${d.id}">${d.name}</option>`).join("");
  $("#enquiryPackage").innerHTML += PACKAGES.map((p) => `<option>${p.title}</option>`).join("") + `<option>Custom trip</option>`;
  const today = new Date().toISOString().split("T")[0];
  $$('input[type="date"]').forEach((i) => (i.min = today));
}

// Forms
function setupForms() {
  $("#searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    setFilter($("#searchDest").value);
    $("#packages").scrollIntoView();
  });

  // Enquiry is sent to your WhatsApp, so no server is needed.
  $("#enquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const msg = [
      `New trip enquiry from ${f.name}`,
      `Phone: ${f.phone}`,
      f.package && `Package: ${f.package}`,
      f.date && `Travel date: ${f.date}`,
      (f.adults || f.children) && `Travellers: ${f.adults || 0} adults, ${f.children || 0} children`,
      f.message && `Note: ${f.message}`,
    ].filter(Boolean).join("\n");
    window.open(waLink(msg), "_blank");
    e.target.reset();
  });
}

// Animated counters
function setupCounters() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.target, dec = +(el.dataset.decimal || 0);
      const start = performance.now();
      const tick = (t) => {
        const k = Math.min((t - start) / 1500, 1);
        const v = target * (1 - Math.pow(1 - k, 3));
        el.textContent = dec ? v.toFixed(dec) : Math.floor(v).toLocaleString("en-IN");
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$(".count").forEach((c) => obs.observe(c));
}

// Header / menu / modal events
function setupUI() {
  const header = $("#header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 50);
  window.addEventListener("scroll", onScroll);
  onScroll();

  $("#menuToggle").addEventListener("click", () => $("#nav").classList.toggle("open"));
  $$("#nav a").forEach((a) => a.addEventListener("click", () => $("#nav").classList.remove("open")));

  $("#modalClose").addEventListener("click", closeModal);
  $("#modal").addEventListener("click", (e) => e.target.id === "modal" && closeModal());
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeModal());

  $("#termsLink").addEventListener("click", (e) => {
    e.preventDefault();
    $("#modalBody").innerHTML = `<div class="modal-content"><h3>Terms & Cancellation</h3>
      <p>Replace this with your own policy. A common format:</p>
      <ul class="itinerary" style="margin-top:1rem">
        <li>30+ days before travel: 90% refund</li>
        <li>15 to 29 days: 50% refund</li>
        <li>Under 15 days: no refund</li>
      </ul></div>`;
    $("#modal").classList.remove("hidden");
  });

  $("#creditsLink").addEventListener("click", (e) => {
    e.preventDefault();
    $("#modalBody").innerHTML = `<div class="modal-content"><h3>Photo Credits</h3>
      <p>Photos from Wikimedia Commons, used under their Creative Commons licences.</p>
      <ul class="itinerary" style="margin-top:1rem">
        ${PHOTO_CREDITS.map((c) => `<li><b>${c.place}</b>: <a href="${c.url}" target="_blank" rel="noopener">${c.author}</a>, ${c.license}</li>`).join("")}
      </ul></div>`;
    $("#modal").classList.remove("hidden");
  });
}

// Init
applyBusinessInfo();
fillSelects();
renderDestinations();
renderFilters();
setFilter("all");
renderReviews();
setupForms();
setupCounters();
setupUI();
