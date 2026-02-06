/*
  Main JS
  - Responsive hamburger menu
  - Smooth scroll behavior (enhanced)
  - Scroll reveal animations
  - Simple front-end contact form validation
*/

document.addEventListener("DOMContentLoaded", () => {
  setupMobileNav();
  setupSmoothScroll();
  setupScrollReveal();
  setupContactForm();
});

/**
 * Mobile navigation toggle
 */
function setupMobileNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("nav__links--open");
    toggle.classList.toggle("nav__toggle--open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Close menu when a nav link is clicked (mobile)
  links.addEventListener("click", (e) => {
    if (e.target.matches(".nav__link")) {
      links.classList.remove("nav__links--open");
      toggle.classList.remove("nav__toggle--open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/**
 * Smooth scroll for in-page anchor links, compensating for sticky header
 */
function setupSmoothScroll() {
  const navHeight = document.querySelector(".header")?.offsetHeight || 0;

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLAnchorElement)) return;

    const href = target.getAttribute("href");
    if (!href || !href.startsWith("#") || href === "#") return;

    const section = document.querySelector(href);
    if (!section) return;

    e.preventDefault();
    const rect = section.getBoundingClientRect();
    const offsetTop =
      window.scrollY + rect.top - (navHeight + 12); // small padding

    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });
  });
}

/**
 * Scroll reveal using IntersectionObserver
 */
function setupScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || revealElements.length === 0) {
    // Fallback: show all immediately
    revealElements.forEach((el) => el.classList.add("reveal--visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Simple front-end validation and UX for the contact form.
 * NOTE: This does not send data anywhere; integrate with a backend
 * or service (e.g., Formspree) to make it functional.
 */
function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const successEl = document.getElementById("formSuccess");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Clear previous errors
    clearErrors(form);
    if (successEl) successEl.textContent = "";

    const formData = new FormData(form);
    const name = (formData.get("name") || "").toString().trim();
    const email = (formData.get("email") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();

    let hasError = false;

    if (!name) {
      setError(form, "name", "Please enter your name.");
      hasError = true;
    }

    if (!email || !isValidEmail(email)) {
      setError(form, "email", "Please enter a valid email address.");
      hasError = true;
    }

    if (!message) {
      setError(form, "message", "Please enter a brief message.");
      hasError = true;
    }

    if (hasError) return;

    // Simulate successful submission on front-end
    form.reset();
    if (successEl) {
      successEl.textContent =
        "Thanks for reaching out! I will get back to you soon.";
    }
  });
}

/**
 * Helpers for form validation
 */
function setError(form, fieldName, message) {
  const errorEl = form.querySelector(
    `.form__error[data-error-for="${fieldName}"]`
  );
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function clearErrors(form) {
  form
    .querySelectorAll(".form__error")
    .forEach((el) => (el.textContent = ""));
}

function isValidEmail(email) {
  // Simple email regex for basic validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}