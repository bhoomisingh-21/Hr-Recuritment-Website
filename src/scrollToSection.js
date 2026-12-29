// Smooth-scrolls to a section, leaving room for the fixed header.
export function scrollToSection(e, href) {
  e.preventDefault();
  const target = document.querySelector(href);
  if (!target) return;
  const header = document.querySelector("header");
  const offset = header ? header.getBoundingClientRect().bottom + 8 : 0;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - offset,
    behavior: still ? "auto" : "smooth",
  });
}
