/* ========================================
   MIROSA CAFE & KITCHEN — Application Logic
   Premium Restaurant Website JavaScript
   ======================================== */

// ==========================================
// DATA CONFIG (SaaS-Ready — swap data for any restaurant)
// ==========================================

const SITE_CONFIG = {
  name: "Mirosa Cafe & Kitchen",
  phone: "+914012345678",
  whatsapp: "914012345678",
};

const MENU_DATA = [
  { id: 1, category: "pizza", title: "Truffle Mushroom Pizza", desc: "Wild mushrooms, truffle oil, mozzarella on sourdough crust", price: "₹549", badge: "Bestseller", image: "images/hero-food.png" },
  { id: 2, category: "pizza", title: "Classic Margherita", desc: "San Marzano tomatoes, fresh basil, buffalo mozzarella", price: "₹399", badge: "", image: "images/hero-food.png" },
  { id: 3, category: "pasta", title: "Creamy Alfredo Pasta", desc: "Fettuccine in parmesan cream with roasted garlic and herbs", price: "₹449", badge: "Chef's Pick", image: "images/pasta-dish.png" },
  { id: 4, category: "pasta", title: "Pesto Penne Bowl", desc: "Fresh basil pesto, cherry tomatoes, pine nuts, aged parmesan", price: "₹429", badge: "", image: "images/pasta-dish.png" },
  { id: 5, category: "breakfast", title: "Eggs Benedict Royale", desc: "Poached eggs, hollandaise, smoked salmon on toasted brioche", price: "₹499", badge: "Popular", image: "images/breakfast-plate.png" },
  { id: 6, category: "breakfast", title: "Avocado Smash Toast", desc: "Sourdough, smashed avocado, poached egg, chili flakes", price: "₹349", badge: "", image: "images/breakfast-plate.png" },
  { id: 7, category: "coffee", title: "Signature Hazelnut Latte", desc: "Double espresso, steamed milk, hazelnut syrup, latte art", price: "₹249", badge: "Signature", image: "images/coffee-latte.png" },
  { id: 8, category: "coffee", title: "Cold Brew Tonic", desc: "Slow-steeped cold brew, premium tonic water, citrus peel", price: "₹279", badge: "", image: "images/coffee-latte.png" },
  { id: 9, category: "dessert", title: "Classic Tiramisu", desc: "Mascarpone, espresso-soaked ladyfingers, cocoa dust", price: "₹349", badge: "Must Try", image: "images/dessert-plate.png" },
  { id: 10, category: "dessert", title: "Molten Chocolate Cake", desc: "Warm chocolate fondant with vanilla bean ice cream", price: "₹399", badge: "", image: "images/dessert-plate.png" },
];

const FEATURES_DATA = [
  { image: "images/villaimage.jpg", title: "Cozy Villa Ambience", text: "A beautifully restored villa where every corner feels warm, inviting, and comfortable." },
  { image: "images/unnamed.jpg", title: "Premium Ingredients", text: "Carefully crafted dishes made with fresh ingredients and thoughtful preparation." },
  { image: "images/unnamed (5).jpg", title: "Signature Beverages", text: "Refreshing handcrafted drinks that perfectly complement the café experience." },
  { image: "images/inside.jpg", title: "Instagrammable Interiors", text: "Every corner of Mirosa is designed to create beautiful moments worth capturing." },
  { image: "images/2023-07-10.jpg", title: "Indoor & Outdoor Seating", text: "Choose between cozy indoor seating or relaxing outdoor spaces." },
  { image: "images/unnamed (4).jpg", title: "Valet Parking", text: "Hassle-free arrival with convenient valet parking available for guests." },
];

const TESTIMONIALS_DATA = [
  [
    { name: "Priya Sharma", initial: "P", text: "\"One of the best cafes in Hyderabad! The ambiance is so warm and cozy, and the truffle pizza is to die for. Perfect date night spot.\"", badge: "Local Guide" },
    { name: "Rahul Mehta", initial: "R", text: "\"Visited with family on a Sunday brunch. The eggs benedict was perfect, and kids loved the pasta. Will definitely come back!\"", badge: "Local Guide" },
    { name: "Ananya Reddy", initial: "A", text: "\"The interiors are straight out of a European magazine. Coffee was exceptional and the tiramisu was authentic. My new favorite spot!\"", badge: "5 Reviews" },
  ],
  [
    { name: "Karthik Iyer", initial: "K", text: "\"Mirosa feels like a hidden gem. The outdoor seating with fairy lights is magical. Food quality is consistently great.\"", badge: "Local Guide" },
    { name: "Sneha Patel", initial: "S", text: "\"Best cold brew in the city, hands down. The staff remembers my order which makes me feel so welcome every time.\"", badge: "12 Reviews" },
    { name: "Arjun Nair", initial: "A", text: "\"Celebrated our anniversary here. The team arranged a special setup for us. Food, service, ambiance — all 10/10!\"", badge: "Local Guide" },
  ],
];

const GALLERY_DATA = [
  { src: "images/cafe-interior.png", caption: "The Villa Experience" },
  { src: "images/hero-food.png", caption: "Artisan Pizzas" },
  { src: "images/pasta-dish.png", caption: "Fresh Pasta" },
  { src: "images/coffee-latte.png", caption: "Crafted Coffee" },
  { src: "images/breakfast-plate.png", caption: "All-Day Breakfast" },
  { src: "images/dessert-plate.png", caption: "Sweet Endings" },
];

// ==========================================
// PRELOADER
// ==========================================
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").classList.add("hidden");
  }, 1800);
});

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================
const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  navbar.classList.toggle("scrolled", scrollY > 60);
  backToTop.classList.toggle("visible", scrollY > 500);
});

// Active link highlighting
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY + 200;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.navbar__links a[href="#${id}"]`);
    if (link) {
      link.classList.toggle("active", scrollY >= top && scrollY < top + height);
    }
  });
});

// ==========================================
// HAMBURGER MENU
// ==========================================
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
  document.body.style.overflow = mobileMenu.classList.contains("active") ? "hidden" : "";
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    mobileMenu.classList.remove("active");
    document.body.style.overflow = "";
  });
});

// ==========================================
// BACK TO TOP
// ==========================================
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ==========================================
// MENU RENDERING & FILTERING
// ==========================================
const menuGrid = document.getElementById("menuGrid");
const menuTabs = document.getElementById("menuTabs");

function renderMenu(category = "all") {
  const filtered = category === "all" ? MENU_DATA : MENU_DATA.filter((item) => item.category === category);
  menuGrid.innerHTML = filtered
    .map(
      (item) => `
    <div class="menu__card reveal" data-category="${item.category}">
      <div class="menu__card-image-wrap">
        <img src="${item.image}" alt="${item.title}" class="menu__card-image" loading="lazy">
        ${item.badge ? `<span class="menu__card-badge">${item.badge}</span>` : ""}
        <div class="menu__card-overlay"><span class="btn btn--sm" style="background:rgba(255,255,255,0.9);color:var(--espresso);">View Details</span></div>
      </div>
      <div class="menu__card-body">
        <h3 class="menu__card-title">${item.title}</h3>
        <p class="menu__card-desc">${item.desc}</p>
        <div class="menu__card-footer">
          <div class="menu__card-price">${item.price} <span>onwards</span></div>
        </div>
      </div>
    </div>
  `
    )
    .join("");

  // Re-observe for scroll reveals
  document.querySelectorAll(".menu__card.reveal").forEach((el) => scrollObserver.observe(el));
}

menuTabs.addEventListener("click", (e) => {
  if (e.target.classList.contains("menu__tab")) {
    menuTabs.querySelectorAll(".menu__tab").forEach((t) => t.classList.remove("active"));
    e.target.classList.add("active");
    renderMenu(e.target.dataset.category);
  }
});

// ==========================================
// FEATURES RENDERING
// ==========================================
const featuresGrid = document.getElementById("featuresGrid");

function renderFeatures() {
  featuresGrid.innerHTML = FEATURES_DATA.map(
    (f) => `
    <div class="features__card reveal">
      <div class="features__card-img-wrap">
        <img src="${f.image}" alt="${f.title}" class="features__card-img" loading="lazy">
      </div>
      <div class="features__card-body">
        <h3 class="features__card-title">${f.title}</h3>
        <p class="features__card-text">${f.text}</p>
      </div>
    </div>
  `
  ).join("");
}

// ==========================================
// TESTIMONIALS CAROUSEL
// ==========================================
const testimonialsTrack = document.getElementById("testimonialsTrack");
const testimonialsDots = document.getElementById("testimonialsDots");
let currentSlide = 0;

function starsSVG() {
  return Array(5).fill(`<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`).join("");
}

function renderTestimonials() {
  testimonialsTrack.innerHTML = TESTIMONIALS_DATA.map(
    (slide) => `
    <div class="testimonials__grid">
      ${slide.map(
        (t) => `
        <div class="testimonial__card">
          <div class="testimonial__stars">${starsSVG()}</div>
          <p class="testimonial__text">${t.text}</p>
          <div class="testimonial__author">
            <div class="testimonial__avatar">${t.initial}</div>
            <div>
              <div class="testimonial__name">${t.name}</div>
              <div class="testimonial__badge">
                <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                ${t.badge}
              </div>
            </div>
          </div>
        </div>
      `).join("")}
    </div>
  `
  ).join("");

  // Render dots
  testimonialsDots.innerHTML = TESTIMONIALS_DATA.map(
    (_, i) => `<button class="testimonials__dot ${i === 0 ? "active" : ""}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`
  ).join("");

  testimonialsDots.addEventListener("click", (e) => {
    if (e.target.classList.contains("testimonials__dot")) {
      goToSlide(parseInt(e.target.dataset.slide));
    }
  });
}

function goToSlide(index) {
  currentSlide = index;
  testimonialsTrack.style.transform = `translateX(-${index * 100}%)`;
  testimonialsDots.querySelectorAll(".testimonials__dot").forEach((d, i) => {
    d.classList.toggle("active", i === index);
  });
}

// Auto-slide
setInterval(() => {
  currentSlide = (currentSlide + 1) % TESTIMONIALS_DATA.length;
  goToSlide(currentSlide);
}, 5000);

// ==========================================
// GALLERY RENDERING
// ==========================================
const galleryGrid = document.getElementById("galleryGrid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

function renderGallery() {
  galleryGrid.innerHTML = GALLERY_DATA.map(
    (g) => `
    <div class="gallery__item reveal" data-src="${g.src}">
      <img src="${g.src}" alt="${g.caption}" loading="lazy">
      <div class="gallery__item-overlay">
        <span class="gallery__item-caption">${g.caption}</span>
      </div>
    </div>
  `
  ).join("");

  galleryGrid.querySelectorAll(".gallery__item").forEach((item) => {
    item.addEventListener("click", () => {
      lightboxImg.src = item.dataset.src;
      lightbox.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

// ==========================================
// RESERVATION FORM
// ==========================================
document.getElementById("reservationForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const date = document.getElementById("date").value;
  const guests = document.getElementById("guests").value;
  const message = document.getElementById("message").value;

  // Build WhatsApp message
  const waText = encodeURIComponent(
    `Hi Mirosa! I'd like to reserve a table.\n\nName: ${name}\nPhone: ${phone}\nDate: ${date}\nGuests: ${guests}\n${message ? "Note: " + message : ""}`
  );

  // Show success state
  const btn = e.target.querySelector(".form__submit");
  const original = btn.innerHTML;
  btn.innerHTML = "✓ Reservation Sent!";
  btn.style.background = "var(--olive)";

  setTimeout(() => {
    btn.innerHTML = original;
    btn.style.background = "";
    e.target.reset();
  }, 3000);

  // Open WhatsApp
  window.open(`https://wa.me/${SITE_CONFIG.whatsapp}?text=${waText}`, "_blank");
});

// ==========================================
// SCROLL REVEAL OBSERVER
// ==========================================
const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        scrollObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);

function initScrollReveal() {
  document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => {
    scrollObserver.observe(el);
  });
}

// ==========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      const offset = navbar.offsetHeight + 20;
      window.scrollTo({
        top: target.offsetTop - offset,
        behavior: "smooth",
      });
    }
  });
});

// ==========================================
// PARALLAX EFFECT (light, performance-safe)
// ==========================================
const heroImage = document.querySelector(".hero__image");
window.addEventListener("scroll", () => {
  if (window.innerWidth > 768) {
    const scrollY = window.scrollY;
    if (heroImage && scrollY < 800) {
      heroImage.style.transform = `translateY(${scrollY * 0.06}px)`;
    }
  }
});

// ==========================================
// INITIALIZE
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  renderFeatures();
  renderTestimonials();
  renderGallery();
  initScrollReveal();

  // Set min date for reservation to today
  const dateInput = document.getElementById("date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }
});
