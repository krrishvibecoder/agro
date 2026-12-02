// ===== SETTINGS — apna WhatsApp number yahan daalo (country code ke saath, bina + ke) =====
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

// ===== PRODUCT DATA — 3 pages: pomegranate, spices, onion =====
const pages = {
  pomegranate: {
    title: "Pomegranate", color: "c-pom",
    intro: "Deep-red, sweet and juicy pomegranates, graded for premium export markets.",
    items: [{
      name: "Pomegranate", icon: "fa-apple-whole", tag: "Fresh Fruit",
      specs: [["Variety", "Bhagwa (red arils, thick red skin)"], ["Grades", "Sorted by size and skin colour"], ["Packing", "Corrugated cartons, net-wrapped"], ["Availability", "Contact us for current season"]]
    }]
  },
  spices: {
    title: "Spices", color: "c-spi",
    intro: "Turmeric, Red Chilli and Ginger — aromatic, vibrant and packed for export.",
    items: [
      { name: "Turmeric", icon: "fa-mortar-pestle", tag: "Whole & Powder",
        specs: [["Forms", "Dry finger, bulb, powder"], ["Colour", "Bright golden-yellow"], ["Packing", "PP / Jute bags"], ["Use", "Food, health & cosmetic industries"]] },
      { name: "Red Chilli", icon: "fa-pepper-hot", tag: "Whole, Stemless & Powder",
        specs: [["Forms", "Whole (with / without stem), flakes, powder"], ["Heat & Colour", "Available in different heat and colour levels"], ["Packing", "PP / Jute bags"], ["Use", "Retail, food processing, seasoning"]] },
      { name: "Ginger", icon: "fa-seedling", tag: "Fresh & Dry",
        specs: [["Forms", "Fresh ginger, dry ginger, powder"], ["Quality", "Clean, firm, free from damage"], ["Packing", "Mesh bags / cartons / PP bags"], ["Use", "Culinary, tea, wellness products"]] }
    ]
  },
  onion: {
    title: "Onion", color: "c-oni",
    intro: "Red and White Onions in export grades, sourced in bulk from Indian farms.",
    items: [
      { name: "Red Onion", icon: "fa-circle-dot", tag: "Export Quality",
        specs: [["Colour", "Dark / light red"], ["Size", "Graded (small to large)"], ["Packing", "Mesh / PP / Jute bags"], ["Order", "Container & bulk loads"]] },
      { name: "White Onion", icon: "fa-circle", tag: "Export Quality",
        specs: [["Colour", "White skin, mild flavour"], ["Size", "Graded (small to large)"], ["Packing", "Mesh / PP / Jute bags"], ["Order", "Container & bulk loads"]] }
    ]
  }
};

// ===== WhatsApp helper =====
function waLink(text) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

function bindWhatsApp() {
  document.querySelectorAll("[data-wa]").forEach(el => { el.href = waLink(el.dataset.wa); el.target = "_blank"; el.rel = "noopener"; });
  document.querySelectorAll("[data-wa-text]").forEach(el => { el.textContent = "+" + WHATSAPP_NUMBER; });
}

// ===== Product page renderer =====
function renderProductPage(key) {
  const p = pages[key];
  const others = Object.keys(pages).filter(k => k !== key)
    .map(k => `<a href="#${k}">${pages[k].title}</a>`).join("");

  const items = p.items.map(it => `
    <div class="card item">
      <div class="pimg ${p.color}"><i class="fa-solid ${it.icon}"></i></div>
      <div>
        <h2>${it.name}</h2>
        <div class="tag">${it.tag}</div>
        <table class="spec">${it.specs.map(s => `<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`).join("")}</table>
        <a class="btn btn-wa" data-wa="Hello Parees Exim, I want to enquire about ${it.name}. Please share price and availability." href="#"><i class="fa-brands fa-whatsapp"></i> Enquire about ${it.name}</a>
      </div>
    </div>`).join("");

  document.getElementById("product-view").innerHTML = `
    <header class="phero ${p.color}">
      <div class="wrap">
        <div class="crumb"><a href="#home">Home</a> / <a href="#products">Products</a> / ${p.title}</div>
        <h1>${p.title}</h1><p>${p.intro}</p>
      </div>
    </header>
    <section><div class="wrap">${items}
      <h3 class="title" style="font-size:17px;margin-top:30px">Explore other products</h3>
      <div class="more-nav">${others}</div>
    </div></section>`;
  document.title = p.title + " | Parees Exim";
  bindWhatsApp();
}

// ===== Router (hash based) =====
function route() {
  const hash = location.hash.replace("#", "") || "home";
  const home = document.getElementById("home-view");
  const prod = document.getElementById("product-view");

  if (pages[hash]) {
    renderProductPage(hash);
    home.style.display = "none";
    prod.style.display = "block";
    window.scrollTo(0, 0);
  } else {
    prod.style.display = "none";
    home.style.display = "block";
    document.title = "Parees Exim | Indian Agri Exporter – Pomegranate, Spices & Onion";
    const target = document.getElementById(hash);
    if (target) setTimeout(() => target.scrollIntoView(), 0); else window.scrollTo(0, 0);
  }
  document.getElementById("menu").classList.remove("open");
}

// ===== Enquiry form -> WhatsApp =====
function initForm() {
  const sel = document.getElementById("product-select");
  ["Pomegranate", "Turmeric", "Red Chilli", "Ginger", "Red Onion", "White Onion"].forEach(n => {
    const o = document.createElement("option"); o.value = o.textContent = n; sel.appendChild(o);
  });

  document.getElementById("enquiry-form").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const msg = `Hello Parees Exim,\nName: ${f.get("name")}\nCountry: ${f.get("country")}\nProduct: ${f.get("product")}\nQuantity: ${f.get("qty") || "-"}\nPhone: ${f.get("phone") || "-"}\nRequirement: ${f.get("message") || "-"}`;
    window.open(waLink(msg), "_blank");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("yr").textContent = new Date().getFullYear();
  document.getElementById("burger").addEventListener("click", () => document.getElementById("menu").classList.toggle("open"));
  initForm();
  bindWhatsApp();
  route();
});
window.addEventListener("hashchange", route);
