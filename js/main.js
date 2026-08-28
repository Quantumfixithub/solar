/* ==========================================================================
   VOLTA SOLAR — main.js
   Vanilla JS only. No frameworks, no dependencies.
   ========================================================================== */

/* --------------------------------------------------------------------------
   0. Configuration
   -------------------------------------------------------------------------- */

const WHATSAPP_NUMBER = "234XXXXXXXXXX"; // Replace with real business number

/**
 * Builds a wa.me link with a pre-filled message.
 * @param {string} message
 * @returns {string}
 */
function buildWhatsAppLink(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

function genericWhatsAppMessage() {
  return "Hello, I would like to know more about your solar solutions.";
}

function productWhatsAppMessage(productName) {
  return `Hello, I am interested in ${productName}. Please send me more information.`;
}

/* --------------------------------------------------------------------------
   1. Product data (temporary — will be replaced by PHP/MySQL in Phase 2)
   -------------------------------------------------------------------------- */

const PRODUCTS = [
  {
    id: "p1",
    name: "PowerCell 600 Portable Station",
    category: "power-stations",
    categoryLabel: "Power Stations",
    price: 249000,
    oldPrice: 289000,
    image: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=800&q=80",
    description: "600Wh portable power station with pure sine wave output, ideal for outages and outdoor use.",
    badge: "Sale",
    featured: true
  },
  {
    id: "p2",
    name: "MonoMax 450W Solar Panel",
    category: "solar-panels",
    categoryLabel: "Solar Panels",
    price: 132000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    description: "High-efficiency monocrystalline panel built for tropical climates and long-term durability.",
    badge: "New",
    featured: true
  },
  {
    id: "p3",
    name: "PureWave 3kVA Hybrid Inverter",
    category: "inverters",
    categoryLabel: "Inverters",
    price: 385000,
    oldPrice: 430000,
    image: "https://images.unsplash.com/photo-1592833167665-ebf29d399d9e?auto=format&fit=crop&w=800&q=80",
    description: "Hybrid inverter with fast solar charging and seamless grid-to-battery switching.",
    badge: "Sale",
    featured: true
  },
  {
    id: "p4",
    name: "LithiumCore 200Ah Battery",
    category: "batteries",
    categoryLabel: "Lithium Batteries",
    price: 610000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1620714223029-6058c72e9b6b?auto=format&fit=crop&w=800&q=80",
    description: "Deep-cycle LiFePO4 battery rated for 6000+ cycles with built-in smart BMS protection.",
    badge: null,
    featured: true
  },
  {
    id: "p5",
    name: "HomeGrid 5kW Complete System",
    category: "solar-systems",
    categoryLabel: "Solar Systems",
    price: 2450000,
    oldPrice: 2750000,
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80",
    description: "Panels, inverter, battery and mounting kit sized for a standard 3-bedroom home.",
    badge: "Sale",
    featured: true
  },
  {
    id: "p6",
    name: "MC4 Cable & Connector Kit",
    category: "accessories",
    categoryLabel: "Accessories",
    price: 18500,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80",
    description: "Weatherproof MC4 connectors and 10m twin cable for safe panel-to-inverter wiring.",
    badge: null,
    featured: true
  },
  {
    id: "p7",
    name: "PowerCell 1200 Portable Station",
    category: "power-stations",
    categoryLabel: "Power Stations",
    price: 415000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1624397640148-949b1732bb0a?auto=format&fit=crop&w=800&q=80",
    description: "1200Wh capacity with dual AC outlets, wireless charging pad and rapid solar input.",
    badge: "New",
    featured: false
  },
  {
    id: "p8",
    name: "MonoMax 550W Solar Panel",
    category: "solar-panels",
    categoryLabel: "Solar Panels",
    price: 158000,
    oldPrice: 172000,
    image: "https://images.unsplash.com/photo-1548611716-9e6bfd936cdb?auto=format&fit=crop&w=800&q=80",
    description: "Half-cut cell design for improved shade tolerance and higher yield per square metre.",
    badge: "Sale",
    featured: false
  },
  {
    id: "p9",
    name: "PureWave 5kVA Hybrid Inverter",
    category: "inverters",
    categoryLabel: "Inverters",
    price: 520000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1497440001374-f658d8b40371?auto=format&fit=crop&w=800&q=80",
    description: "Whole-home hybrid inverter with WiFi monitoring app and generator auto-start support.",
    badge: null,
    featured: false
  },
  {
    id: "p10",
    name: "LithiumCore 100Ah Battery",
    category: "batteries",
    categoryLabel: "Lithium Batteries",
    price: 340000,
    oldPrice: 365000,
    image: "https://images.unsplash.com/photo-1624969862644-791f3dc98927?auto=format&fit=crop&w=800&q=80",
    description: "Compact lightweight battery module, stackable for expandable home energy storage.",
    badge: "Sale",
    featured: false
  },
  {
    id: "p11",
    name: "OfficeGrid 10kW Complete System",
    category: "solar-systems",
    categoryLabel: "Solar Systems",
    price: 4850000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1592833167618-ce70e50b0d92?auto=format&fit=crop&w=800&q=80",
    description: "Commercial-grade system for offices and small businesses with 3-phase output.",
    badge: "New",
    featured: false
  },
  {
    id: "p12",
    name: "Solar Mounting Rail Kit",
    category: "accessories",
    categoryLabel: "Accessories",
    price: 42000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1591964006776-90a49b3c5e04?auto=format&fit=crop&w=800&q=80",
    description: "Corrosion-resistant aluminium rail system for pitched and flat roof installations.",
    badge: null,
    featured: false
  }
];

/* --------------------------------------------------------------------------
   2. Project data
   -------------------------------------------------------------------------- */

const PROJECTS = [
  {
    id: "pr1",
    title: "Lakeview Family Residence",
    location: "Lekki, Lagos",
    category: "residential",
    categoryLabel: "Residential",
    description: "6kW rooftop solar system with battery backup for a 4-bedroom home.",
    image: "https://images.unsplash.com/photo-1592833167617-e9b4c8b9e0f5?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pr2",
    title: "Northgate Retail Plaza",
    location: "Abuja",
    category: "commercial",
    categoryLabel: "Commercial",
    description: "40kW ground-mount array offsetting daytime grid consumption for a retail plaza.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pr3",
    title: "Sunridge Estate Cluster",
    location: "Ibadan",
    category: "residential",
    categoryLabel: "Residential",
    description: "Twelve homes fitted with matching 4kW hybrid solar and battery systems.",
    image: "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pr4",
    title: "Delta Foods Processing Plant",
    location: "Port Harcourt",
    category: "industrial",
    categoryLabel: "Industrial",
    description: "150kW industrial solar array with backup generator integration for continuous line uptime.",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pr5",
    title: "Harborview Office Tower",
    location: "Victoria Island, Lagos",
    category: "commercial",
    categoryLabel: "Commercial",
    description: "Rooftop and facade-integrated panels supplying common-area power for a 9-floor tower.",
    image: "https://images.unsplash.com/photo-1497440001374-f658d8b40371?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pr6",
    title: "Greenfield Cold Storage",
    location: "Kano",
    category: "industrial",
    categoryLabel: "Industrial",
    description: "80kW system dedicated to refrigeration loads, cutting diesel usage by 65%.",
    image: "https://images.unsplash.com/photo-1591964006776-90a49b3c5e04?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pr7",
    title: "Palm Court Duplex",
    location: "Enugu",
    category: "residential",
    categoryLabel: "Residential",
    description: "8kW off-grid system with 3 days of autonomous battery storage.",
    image: "https://images.unsplash.com/photo-1624714223029-6058c72e9b6b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pr8",
    title: "Riverside Hotel & Suites",
    location: "Calabar",
    category: "commercial",
    categoryLabel: "Commercial",
    description: "60kW hybrid installation reducing generator run-time across guest and event floors.",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pr9",
    title: "Ashgrove Manufacturing",
    location: "Ogun State",
    category: "industrial",
    categoryLabel: "Industrial",
    description: "220kW rooftop system covering a large share of daytime factory floor demand.",
    image: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=1000&q=80"
  }
];

/* --------------------------------------------------------------------------
   3. Helpers
   -------------------------------------------------------------------------- */

function formatNaira(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

function whatsappIconSvg() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.01 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.36 5.07L2 22l5.06-1.33A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.53 2 12.01 2zm5.72 14.24c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.13.11-1.83-.12-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.15-4.94-4.35-.14-.2-1.19-1.58-1.19-3.02 0-1.44.75-2.14 1.02-2.43.27-.29.58-.36.78-.36l.56.01c.18.01.42-.07.65.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.44.53-.15.15-.3.31-.13.61.17.3.76 1.26 1.63 2.04 1.12 1 2.06 1.31 2.36 1.46.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.55.35.07.13.07.72-.17 1.4z"/></svg>`;
}

/* --------------------------------------------------------------------------
   4. Header: sticky nav active state, WhatsApp buttons, theme toggle
   -------------------------------------------------------------------------- */

function wireGenericWhatsAppButtons() {
  document.querySelectorAll("[data-whatsapp='generic']").forEach((el) => {
    el.setAttribute("href", buildWhatsAppLink(genericWhatsAppMessage()));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
}

function initThemeToggle() {
  const STORAGE_KEY = "volta-theme";
  const root = document.documentElement;
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved === "dark" || saved === "light") {
    root.setAttribute("data-theme", saved);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
    document.querySelectorAll("[data-theme-switch]").forEach((sw) => {
      sw.setAttribute("aria-checked", theme === "dark" ? "true" : "false");
    });
  }

  function toggleTheme() {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
  }

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", toggleTheme);
  });

  document.querySelectorAll("[data-theme-switch]").forEach((sw) => {
    sw.setAttribute("aria-checked", currentTheme() === "dark" ? "true" : "false");
    sw.addEventListener("click", toggleTheme);
  });
}

/* --------------------------------------------------------------------------
   5. Mobile slide-out menu
   -------------------------------------------------------------------------- */

function initMobileMenu() {
  const menu = document.querySelector("[data-mobile-menu]");
  const overlay = document.querySelector("[data-mobile-overlay]");
  const openBtn = document.querySelector("[data-menu-open]");
  const closeBtn = document.querySelector("[data-menu-close]");
  if (!menu || !overlay || !openBtn) return;

  let lastFocused = null;

  function openMenu() {
    lastFocused = document.activeElement;
    menu.classList.add("is-open");
    overlay.classList.add("is-visible");
    document.body.classList.add("no-scroll");
    openBtn.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-hidden", "false");
    const firstLink = menu.querySelector("a, button");
    if (firstLink) firstLink.focus();
    document.addEventListener("keydown", onKeydown);
  }

  function closeMenu() {
    menu.classList.remove("is-open");
    overlay.classList.remove("is-visible");
    document.body.classList.remove("no-scroll");
    openBtn.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-hidden", "true");
    document.removeEventListener("keydown", onKeydown);
    if (lastFocused) lastFocused.focus();
  }

  function onKeydown(e) {
    if (e.key === "Escape") {
      closeMenu();
      return;
    }
    if (e.key === "Tab") {
      const focusable = menu.querySelectorAll('a, button, input, [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  openBtn.addEventListener("click", openMenu);
  closeBtn?.addEventListener("click", closeMenu);
  overlay.addEventListener("click", closeMenu);
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
}

/* --------------------------------------------------------------------------
   6. Scroll reveal animations
   -------------------------------------------------------------------------- */

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   7. Animated readout counters (hero)
   -------------------------------------------------------------------------- */

function initReadoutCounters() {
  const counters = document.querySelectorAll("[data-count-to]");
  if (!counters.length) return;

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute("data-count-to"));
    const decimals = el.getAttribute("data-decimals") ? parseInt(el.getAttribute("data-decimals"), 10) : 0;
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   8. Product card rendering (home + services)
   -------------------------------------------------------------------------- */

function productCardHTML(product) {
  const badge = product.badge
    ? `<span class="product-badge ${product.badge === "New" ? "badge-new" : ""}">${product.badge}</span>`
    : "";
  const oldPrice = product.oldPrice
    ? `<span class="price-old">${formatNaira(product.oldPrice)}</span>`
    : "";

  return `
    <article class="product-card" data-category="${product.category}" data-name="${product.name.toLowerCase()}" data-price="${product.price}">
      <div class="product-media">
        ${badge}
        <img src="${product.image}" alt="${product.name}" loading="lazy" width="400" height="300">
      </div>
      <div class="product-body">
        <span class="product-category">${product.categoryLabel}</span>
        <h3>${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-price-row">
          <span class="price-current">${formatNaira(product.price)}</span>
          ${oldPrice}
        </div>
        <div class="product-actions">
          <a class="btn btn-outline btn-sm" href="services.html#${product.id}">View Details</a>
          <a class="btn btn-whatsapp btn-sm" href="${buildWhatsAppLink(productWhatsAppMessage(product.name))}" target="_blank" rel="noopener noreferrer">
            ${whatsappIconSvg()} Order
          </a>
        </div>
      </div>
    </article>`;
}

function renderFeaturedProducts() {
  const mount = document.querySelector("[data-featured-products]");
  if (!mount) return;
  const featured = PRODUCTS.filter((p) => p.featured);
  mount.innerHTML = featured.map(productCardHTML).join("");
}

/* --------------------------------------------------------------------------
   9. Services page: catalogue filter / search / sort
   -------------------------------------------------------------------------- */

function initCatalogue() {
  const mount = document.querySelector("[data-catalogue]");
  if (!mount) return;

  const tabs = document.querySelectorAll("[data-filter-tab]");
  const searchInput = document.querySelector("[data-catalogue-search]");
  const sortSelect = document.querySelector("[data-catalogue-sort]");
  const emptyState = document.querySelector("[data-catalogue-empty]");

  let activeCategory = "all";
  let searchTerm = "";
  let sortMode = "featured";

  function getFiltered() {
    let list = PRODUCTS.slice();

    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)
      );
    }
    if (sortMode === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortMode === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => (b.featured === true) - (a.featured === true));
    }
    return list;
  }

  function render() {
    const list = getFiltered();
    mount.innerHTML = list.map(productCardHTML).join("");
    if (emptyState) {
      emptyState.style.display = list.length ? "none" : "block";
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      tab.setAttribute("aria-pressed", "true");
      tabs.forEach((t) => {
        if (t !== tab) t.setAttribute("aria-pressed", "false");
      });
      activeCategory = tab.getAttribute("data-filter-tab");
      render();
    });
  });

  searchInput?.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    render();
  });

  sortSelect?.addEventListener("change", (e) => {
    sortMode = e.target.value;
    render();
  });

  render();
}

/* --------------------------------------------------------------------------
   10. Projects page: filter + lightbox
   -------------------------------------------------------------------------- */

function projectCardHTML(project, index) {
  return `
    <article class="project-card reveal" data-category="${project.category}" data-index="${index}" tabindex="0" role="button" aria-label="Open ${project.title} in gallery view">
      <div class="project-media">
        <img src="${project.image}" alt="${project.title}" loading="lazy" width="500" height="375">
        <span class="zoom-hint" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>
        </span>
      </div>
      <div class="project-info">
        <span class="product-category">${project.categoryLabel}</span>
        <h3>${project.title}</h3>
        <span class="project-location">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.4-7-11a7 7 0 1 1 14 0c0 4.6-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
          ${project.location}
        </span>
        <p class="product-desc">${project.description}</p>
      </div>
    </article>`;
}

function initProjectsGallery() {
  const mount = document.querySelector("[data-projects-grid]");
  if (!mount) return;

  const tabs = document.querySelectorAll("[data-project-filter]");
  let activeCategory = "all";
  let currentList = PROJECTS.slice();

  function render() {
    currentList =
      activeCategory === "all" ? PROJECTS.slice() : PROJECTS.filter((p) => p.category === activeCategory);
    mount.innerHTML = currentList.map(projectCardHTML).join("");
    initScrollReveal();
    attachCardEvents();
  }

  function attachCardEvents() {
    mount.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", () => openLightbox(parseInt(card.getAttribute("data-index"), 10)));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(parseInt(card.getAttribute("data-index"), 10));
        }
      });
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      activeCategory = tab.getAttribute("data-project-filter");
      render();
    });
  });

  /* Lightbox */
  const lightbox = document.querySelector("[data-lightbox]");
  const lbImage = lightbox?.querySelector("[data-lightbox-image]");
  const lbTitle = lightbox?.querySelector("[data-lightbox-title]");
  const lbMeta = lightbox?.querySelector("[data-lightbox-meta]");
  const lbClose = lightbox?.querySelector("[data-lightbox-close]");
  const lbPrev = lightbox?.querySelector("[data-lightbox-prev]");
  const lbNext = lightbox?.querySelector("[data-lightbox-next]");
  let currentIndex = 0;
  let lastFocused = null;

  function openLightbox(index) {
    if (!lightbox) return;
    currentIndex = index;
    updateLightbox();
    lastFocused = document.activeElement;
    lightbox.classList.add("is-open");
    document.body.classList.add("no-scroll");
    lbClose?.focus();
    document.addEventListener("keydown", onLightboxKeydown);
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    document.removeEventListener("keydown", onLightboxKeydown);
    if (lastFocused) lastFocused.focus();
  }

  function updateLightbox() {
    const project = currentList[currentIndex];
    if (!project || !lbImage) return;
    lbImage.src = project.image;
    lbImage.alt = project.title;
    if (lbTitle) lbTitle.textContent = project.title;
    if (lbMeta) lbMeta.textContent = `${project.location} — ${project.categoryLabel}`;
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + currentList.length) % currentList.length;
    updateLightbox();
  }
  function showNext() {
    currentIndex = (currentIndex + 1) % currentList.length;
    updateLightbox();
  }

  function onLightboxKeydown(e) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "ArrowRight") showNext();
  }

  lbClose?.addEventListener("click", closeLightbox);
  lbPrev?.addEventListener("click", showPrev);
  lbNext?.addEventListener("click", showNext);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  render();
}

/* --------------------------------------------------------------------------
   11. Contact form validation
   -------------------------------------------------------------------------- */

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  const successBox = document.querySelector("[data-form-success]");

  const validators = {
    name: (v) => v.trim().length >= 2 || "Please enter your full name.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Please enter a valid email address.",
    phone: (v) => /^[0-9+()\s-]{7,}$/.test(v.trim()) || "Please enter a valid phone number.",
    subject: (v) => v.trim().length >= 3 || "Please enter a subject.",
    message: (v) => v.trim().length >= 10 || "Message should be at least 10 characters."
  };

  function validateField(field) {
    const name = field.name;
    const validate = validators[name];
    if (!validate) return true;
    const result = validate(field.value);
    const group = field.closest(".form-group");
    if (result === true) {
      group?.classList.remove("has-error");
      return true;
    } else {
      group?.classList.add("has-error");
      const errorEl = group?.querySelector(".form-error");
      if (errorEl) errorEl.textContent = result;
      return false;
    }
  }

  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.closest(".form-group")?.classList.contains("has-error")) {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    successBox?.classList.remove("is-visible");

    let isValid = true;
    form.querySelectorAll("input, textarea").forEach((field) => {
      if (!validateField(field)) isValid = false;
    });

    if (!isValid) {
      const firstError = form.querySelector(".has-error input, .has-error textarea");
      firstError?.focus();
      return;
    }

    /* No backend yet — simulate submission */
    successBox?.classList.add("is-visible");
    successBox?.setAttribute("role", "status");
    form.reset();
    form.querySelectorAll(".form-group").forEach((g) => g.classList.remove("has-error"));
    successBox?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/* --------------------------------------------------------------------------
   12. Init
   -------------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  wireGenericWhatsAppButtons();
  initThemeToggle();
  initMobileMenu();
  initScrollReveal();
  initReadoutCounters();
  renderFeaturedProducts();
  initCatalogue();
  initProjectsGallery();
  initContactForm();
});
