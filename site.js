"use strict";

const header = document.querySelector(".site-header");
const navigation = document.querySelector("#primary-nav");
const menuButton = document.querySelector(".menu-toggle");
const navLinks = Array.from(navigation.querySelectorAll("a"));
const sections = navLinks.map((link) => document.querySelector(link.hash));
const backToTop = document.querySelector("#back-to-top");
const narrowScreen = window.matchMedia("(max-width: 62rem)");

function setMenu(open) {
  navigation.toggleAttribute("data-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

header.setAttribute("data-enhanced", "");
menuButton.hidden = false;
menuButton.addEventListener("click", () => {
  const open = !navigation.hasAttribute("data-open");
  setMenu(open);
  if (open) navLinks[0].focus();
});

header.addEventListener("click", (event) => {
  if (!navigation.hasAttribute("data-open")) return;

  const link = event.target.closest('a[href^="#"]');
  if (link) {
    setMenu(false);
    const section = document.querySelector(link.hash);
    if (!section.hasAttribute("tabindex")) section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }
});

document.addEventListener("pointerdown", (event) => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !navigation.hasAttribute("data-open")) return;
  setMenu(false);
  menuButton.focus();
});
header.addEventListener("focusout", (event) => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
narrowScreen.addEventListener("change", () => setMenu(false));

let updateQueued = false;
let activeSection = 0;

function updateScrollState() {
  updateQueued = false;
  const sectionBoundary = header.getBoundingClientRect().bottom + 30;
  const visibleSection = sections.findLastIndex(
    (section) => section.getBoundingClientRect().top <= sectionBoundary,
  );
  const nextSection = Math.max(0, visibleSection);
  if (activeSection !== nextSection) {
    navLinks[activeSection].removeAttribute("aria-current");
    navLinks[nextSection].setAttribute("aria-current", "location");
    activeSection = nextSection;
  }
  backToTop.hidden = window.scrollY < 650;
}

function queueScrollUpdate() {
  if (updateQueued) return;
  updateQueued = true;
  window.requestAnimationFrame(updateScrollState);
}

window.addEventListener("scroll", queueScrollUpdate, { passive: true });
window.addEventListener("resize", queueScrollUpdate);
queueScrollUpdate();

const contactEmail = window.UMBI_SITE_CONFIG.contactEmail.trim();
if (contactEmail) {
  const address = `mailto:${contactEmail}`;
  document.querySelector("#enquiry-link").href =
    `${address}?subject=${encodeURIComponent("Enquiry about the UMBI FH genetic testing pilot")}`;
  const emailLink = document.createElement("a");
  emailLink.href = address;
  emailLink.textContent = contactEmail;
  document.querySelector("#enquiry-email").replaceChildren(emailLink);
}
