// Formulaire : préparation d'un message WhatsApp (aucune donnée n'est enregistrée sur le site).
const contactForm = document.getElementById("contactForm");
const projectField = document.getElementById("projet");
const projectLabels = {
  "site-ecole": "Site web pour école ou établissement scolaire",
  "site-restaurant": "Site web pour restaurant ou café",
  "site-hotel": "Site web pour hôtel ou hébergement",
  "site-boutique": "Site web pour boutique ou commerce",
  "site-entreprise": "Site web pour entreprise ou services",
  "site-salon-beaute": "Site web pour salon de beauté",
  "site-coiffure": "Site web pour salon de coiffure ou barber shop",
  "site-mode-couture": "Site web pour mode, couture ou prêt-à-porter",
  "site-decoration": "Site web pour décoration ou architecture intérieure",
  "site-btp-artisanat": "Site web pour BTP, construction ou artisanat",
  "site-evenementiel": "Site web pour événementiel",
  "site-immobilier": "Site web pour agence immobilière",
  "site-spa-bien-etre": "Site web pour spa ou bien-être",
  "site-bijouterie-accessoires": "Site web pour bijouterie ou accessoires",
  "site-tourisme-transport": "Site web pour tourisme ou transport",
  "site-sante": "Site web pour cabinet, clinique ou pharmacie",
  "site-agriculture": "Site web pour agriculture ou agroalimentaire",
  "site-electronique": "Site web pour boutique de téléphones et high-tech"
};
const requestedProject = new URLSearchParams(window.location.search).get("projet");
if (projectField && requestedProject && projectLabels[requestedProject]) {
  projectField.value = projectLabels[requestedProject];
}
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nom = document.getElementById("nom")?.value.trim() || "";
    const projet = document.getElementById("projet")?.value.trim() || "";
    const message = document.getElementById("message")?.value.trim() || "";

    if (!nom || !projet || !message) {
      contactForm.reportValidity();
      return;
    }

    const texte = [
      "Bonjour KEB'S Design !",
      "",
      "Nom : " + nom,
      "Mon projet : " + projet,
      "Description : " + message,
      "",
      "Je souhaite obtenir des informations sur vos services."
    ].join("\n");

    const whatsappUrl = "https://wa.me/224624460422?text=" + encodeURIComponent(texte);
    // Navigation directe : évite le blocage des fenêtres surgissantes sur mobile.
    window.location.assign(whatsappUrl);
  });
}

document.documentElement.classList.add("js-enabled");

// Images distantes : afficher un visuel de secours si un hébergeur ne répond pas.
document.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || image.dataset.fallbackApplied === "true") return;
  image.dataset.fallbackApplied = "true";
  image.src = "/kebs-design/image-fallback.svg";
  image.alt = "Visuel temporairement indisponible — KEB'S Design";
}, true);


// Animations d'apparition, avec solution de repli si IntersectionObserver n'est pas disponible.
const revealItems = document.querySelectorAll(".services .grid article,.about > *, .contact > *, .agency-gallery > *");
revealItems.forEach((item) => item.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Menu mobile : ouverture, fermeture au clic sur un lien et touche Échap.
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
if (toggle && nav) {
  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Ouvrir le menu");
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  });

  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggle.focus();
    }
  });
}

// Bouton retour en haut et accès WhatsApp.
const backTop = document.createElement("button");
backTop.className = "back-top";
backTop.type = "button";
backTop.setAttribute("aria-label", "Retour en haut");
backTop.textContent = "↑";
document.body.appendChild(backTop);

const updateBackTop = () => backTop.classList.toggle("visible", window.scrollY > 500);
window.addEventListener("scroll", updateBackTop, { passive: true });
updateBackTop();
backTop.addEventListener("click", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});

const wa = document.createElement("a");
wa.className = "floating-whatsapp";
wa.href = "https://wa.me/224624460422";
wa.target = "_blank";
wa.rel = "noopener noreferrer";
wa.textContent = "WhatsApp ↗";
wa.setAttribute("aria-label", "Contacter KEB'S Design sur WhatsApp");
document.body.appendChild(wa);

// Marque la page courante dans la navigation, y compris la racine du site.
const currentPath = window.location.pathname.endsWith("/")
  ? "index.html"
  : window.location.pathname.split("/").pop();
document.querySelectorAll(".site-nav a").forEach((link) => {
  const linkPath = new URL(link.href, window.location.href).pathname.split("/").pop() || "index.html";
  if (linkPath === currentPath) link.setAttribute("aria-current", "page");
});

// Filtres du portfolio : chaque groupe contrôle uniquement les cartes de sa page.
document.querySelectorAll(".portfolio-filters").forEach((group) => {
  const buttons = group.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".portfolio-card[data-category]");
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.classList.contains("active")));
    button.addEventListener("click", () => {
      buttons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      const filter = button.dataset.filter;
      cards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });
});


// Recherche et filtres de la galerie de démonstrations.
const demoGrid = document.getElementById("demoGrid");
if (demoGrid) {
  const search = document.getElementById("demoSearch");
  const category = document.getElementById("demoCategory");
  const count = document.getElementById("demoCount");
  const cards = [...demoGrid.querySelectorAll(".demo-card")];
  const updateDemos = () => {
    const term = (search?.value || "").trim().toLocaleLowerCase("fr");
    const selected = category?.value || "all";
    let visible = 0;
    cards.forEach((card) => {
      const matchesText = card.textContent.toLocaleLowerCase("fr").includes(term);
      const matchesCategory = selected === "all" || card.dataset.category === selected;
      const show = matchesText && matchesCategory;
      card.hidden = !show;
      if (show) visible++;
    });
    if (count) count.textContent = visible + (visible > 1 ? " univers affichés" : " univers affiché");
  };
  search?.addEventListener("input", updateDemos);
  category?.addEventListener("change", updateDemos);
  updateDemos();
}

// Diaporama publicitaire de la page d'accueil — navigation, autoplay, pause et clavier.
const promo = document.querySelector(".promo-carousel");
if (promo) {
  const slides = [...promo.querySelectorAll(".promo-slide")];
  const dots = [...promo.querySelectorAll(".promo-dots button")];
  const counter = promo.querySelector(".promo-counter");
  const prev = promo.querySelector(".promo-prev");
  const next = promo.querySelector(".promo-next");
  const pause = promo.querySelector(".promo-pause");
  let active = 0;
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = null;
  const render = (index) => {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const shown = i === active;
      slide.classList.toggle("is-active", shown);
      slide.setAttribute("aria-hidden", String(!shown));
    });
    dots.forEach((dot, i) => dot.setAttribute("aria-pressed", String(i === active)));
    if (counter) counter.textContent = String(active + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
  };
  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  const start = () => { stop(); if (!paused) timer = setInterval(() => render(active + 1), 6500); };
  prev?.addEventListener("click", () => { render(active - 1); start(); });
  next?.addEventListener("click", () => { render(active + 1); start(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { render(i); start(); }));
  pause?.addEventListener("click", () => {
    paused = !paused;
    pause.textContent = paused ? "▶" : "Ⅱ";
    pause.setAttribute("aria-label", paused ? "Reprendre le diaporama" : "Mettre en pause le diaporama");
    if (paused) stop(); else start();
  });
  promo.addEventListener("mouseenter", stop);
  promo.addEventListener("mouseleave", start);
  promo.addEventListener("focusin", stop);
  promo.addEventListener("focusout", start);
  render(0);
  start();
}
