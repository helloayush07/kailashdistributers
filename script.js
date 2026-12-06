
const phone = "919439953866";
const whatsappUrl = (message) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

// Add or change the exact filenames in these lists when adding brand artwork.
const logoCatalog = {
  products: [
    ["IndianOil", "9.png"], ["Motorol", "4.png"], ["Arkos", "7.png"],
    ["Velvex", "3.png"], ["Adrol", "8.png"], ["Finmax", "8.png"],
    ["PACFIL", "12.png"], ["Tuffbull", "1.png"], ["Allied Nippon", "6.png"]
  ],
  services: [
    ["Cummins", "2.png"], ["Holset", "10.png"], ["Eaton", "5.png"], ["Roosblu", "13.png"]
  ]
};

// Add approved client logos here. Example: ["ABC Transport", "client-01.png"]
const trustedClients = [];
// Add official social URLs here when the business provides them.
const socialProfiles = [
  // ["Instagram", "https://www.instagram.com/your-account/"],
  // ["Facebook", "https://www.facebook.com/your-page/"],
  // ["LinkedIn", "https://www.linkedin.com/company/your-company/"]
];

document.querySelectorAll("[data-company-logo]").forEach(img => {
  const updateLogo = () => {
    const wrapper = img.closest(".brand-logo");
    if (!wrapper) return;

    wrapper.classList.toggle("has-logo", img.naturalWidth > 0);
  };

  img.addEventListener("load", updateLogo);
  img.addEventListener("error", updateLogo);

  if (img.complete) {
    updateLogo();
  }
});

document.querySelectorAll("[data-logo-group]").forEach(container => {
  const group = container.dataset.logoGroup;
  (logoCatalog[group] || []).forEach(([name, file]) => {
    const card = document.createElement("div");
    card.className = "dynamic-logo-card";
    const img = document.createElement("img");
    img.src = `images/${group}/${file}`;
    img.alt = `${name} logo`;
    img.loading = "lazy";
    const word = document.createElement("span");
    word.className = "logo-wordmark";
    word.textContent = name;
    img.addEventListener("load", () => word.hidden = true);
    img.addEventListener("error", () => img.remove());
    card.append(img, word);
    container.append(card);
  });
});

document.querySelectorAll("[data-social-links]").forEach(container => {
  if (!socialProfiles.length) return;
  container.innerHTML = "";
  socialProfiles.forEach(([label, url]) => {
    const a = document.createElement("a");
    a.href = url; a.textContent = label; a.target = "_blank"; a.rel = "noopener";
    container.append(a);
  });
});

document.querySelectorAll("[data-client-track]").forEach(track => {
  if (!trustedClients.length) return;
  track.innerHTML = "";
  trustedClients.forEach(([name, file]) => {
    const card = document.createElement("div");
    card.className = "client-logo-card";
    const img = document.createElement("img");
    img.src = `images/clients/${file}`;
    img.alt = `${name} logo`;
    img.loading = "lazy";
    img.onerror = () => card.remove();
    card.append(img);
    track.append(card);
  });
});

// Homepage hero slider — stable auto-play and manual navigation.
const heroCarousel = document.querySelector(".hero-carousel");
if (heroCarousel) {
  const slides = [...heroCarousel.querySelectorAll(".hero-slide")];
  const dots = [...heroCarousel.querySelectorAll("[data-go]")];
  const nextButton = heroCarousel.querySelector("[data-next]");
  const prevButton = heroCarousel.querySelector("[data-prev]");
  let activeSlide = Math.max(0, slides.findIndex(slide => slide.classList.contains("active")));
  let slideTimer = null;
  const intervalMs = 5500;

  function showSlide(index) {
    if (!slides.length) return;
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === activeSlide;
      slide.classList.toggle("active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === activeSlide;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-current", active ? "true" : "false");
    });
  }

  function stopAutoPlay() {
    if (slideTimer !== null) {
      window.clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  function startAutoPlay() {
    stopAutoPlay();
    if (slides.length < 2 || document.hidden) return;
    slideTimer = window.setInterval(() => showSlide(activeSlide + 1), intervalMs);
  }

  function goTo(index) {
    showSlide(index);
    startAutoPlay();
  }

  nextButton?.addEventListener("click", () => goTo(activeSlide + 1));
  prevButton?.addEventListener("click", () => goTo(activeSlide - 1));
  dots.forEach(dot => dot.addEventListener("click", () => goTo(Number(dot.dataset.go))));

  // Pause while the visitor is on another browser tab; resume when they return.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoPlay();
    else startAutoPlay();
  });

  // Respect reduced-motion preferences by leaving manual controls available.
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    stopAutoPlay();
  } else {
    startAutoPlay();
  }
  showSlide(activeSlide);
}

document.querySelectorAll("[data-whatsapp]").forEach((el) => {
  el.addEventListener("click", () => {
    const message = el.getAttribute("data-message") || "Hello Kailash Distributors, I would like to enquire about your products and services.";
    el.href = whatsappUrl(message);
    el.target = "_blank";
    el.rel = "noopener";
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));
}

document.querySelectorAll("form[data-whatsapp-form]").forEach(form => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [];
    for (const [key, value] of data.entries()) if (String(value).trim()) lines.push(`${key}: ${value}`);
    const msg = `Hello Kailash Distributors, I would like to submit an inquiry.\n\n${lines.join("\n")}\n\nPlease contact me.`;
    window.open(whatsappUrl(msg), "_blank", "noopener");
    const status = form.querySelector(".form-status");
    if (status) status.textContent = "Your inquiry has been prepared in WhatsApp. Please press Send there to complete it.";
  });
});
document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
