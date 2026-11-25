document.getElementById("year").textContent = new Date().getFullYear();

// ============================================
// ACTIVE NAVIGATION LINK
// ============================================

const sectionLinks = [
  ...document.querySelectorAll(".header-links a")
];

const sections = sectionLinks
  .map((link) =>
    document.querySelector(link.getAttribute("href"))
  )
  .filter(Boolean);

const setActiveLink = (id) => {
  sectionLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;

    link.classList.toggle("is-active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

const updateActiveLink = () => {
  const profileNav = document.querySelector(".profile-nav");

  if (!profileNav) return;

  const navBottom = profileNav.getBoundingClientRect().bottom;
  const activationPoint = navBottom + 24;

  let activeSection = null;

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= activationPoint) {
      activeSection = section;
    }
  });

  setActiveLink(activeSection ? activeSection.id : null);
};

let activeLinkUpdateScheduled = false;

const scheduleActiveLinkUpdate = () => {
  if (activeLinkUpdateScheduled) return;

  activeLinkUpdateScheduled = true;

  window.requestAnimationFrame(() => {
    activeLinkUpdateScheduled = false;
    updateActiveLink();
  });
};

window.addEventListener("scroll", scheduleActiveLinkUpdate, {
  passive: true
});

window.addEventListener("resize", scheduleActiveLinkUpdate);
window.addEventListener("hashchange", scheduleActiveLinkUpdate);

updateActiveLink();

// ============================================
// MOBILE MENU
// ============================================

const menuToggle = document.getElementById("menu-toggle");
const headerLinks = document.getElementById("header-links");

const setMenuOpen = (isOpen) => {
  if (!menuToggle || !headerLinks) return;

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  headerLinks.classList.toggle("is-open", isOpen);

  const isSpanish = document.documentElement.lang === "es";

  const label = isOpen
    ? (isSpanish ? "Cerrar menú" : "Close menu")
    : (isSpanish ? "Abrir menú" : "Open menu");

  menuToggle.setAttribute("aria-label", label);
  menuToggle.setAttribute("title", label);
};

if (menuToggle && headerLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen =
      menuToggle.getAttribute("aria-expanded") === "true";

    setMenuOpen(!isOpen);
  });

  sectionLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      !event.target.closest(".profile-nav")
    ) {
      setMenuOpen(false);
    }
  });

  window.matchMedia("(min-width: 641px)").addEventListener(
    "change",
    (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    }
  );
}
