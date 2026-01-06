console.log("JS geladen!");
console.log("Made by Jos Velema - info@codette.net");

const nav = document.querySelector("nav");
const menu = document.getElementById("site-menu");
const openBtn = document.querySelector(".nav-open");
const closeBtn = document.querySelector(".nav-close");

function openMenu() {
  nav.classList.add("open");
  menu.hidden = false;
  closeBtn.hidden = false;
  openBtn.setAttribute("aria-expanded", "true");
  // optionally: eerste link focussen zonder scroll
  const first = menu.querySelector("a");
  try {
    first?.focus({ preventScroll: true });
  } catch {
    first?.focus();
  }
}

function closeMenu() {
  nav.classList.remove("open");

  menu.hidden = true;
  closeBtn.hidden = true;
  openBtn.setAttribute("aria-expanded", "false");
  try {
    openBtn.focus({ preventScroll: true });
  } catch {
    openBtn.focus();
  }
}

openBtn.addEventListener("click", openMenu);
closeBtn.addEventListener("click", closeMenu);

// Sluit op Esc
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !menu.hidden) closeMenu();
});

// Klik op een menu-link sluit ook
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) closeMenu();
});

// Scroll to top button functionality
const scrollToTopBtn = document.getElementById("scroll-to-top");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollToTopBtn.classList.add("show");
  } else {
    scrollToTopBtn.classList.remove("show");
  }
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
