/**
 * main.js
 * -------
 * Shared behaviour used on every page:
 *   1. "Book a call" buttons -> Google Calendar booking page (see BOOKING_URL).
 *   2. Mobile navigation toggle (the hamburger menu).
 *   3. Setting the footer's copyright year automatically, so we never have
 *      to remember to update "© 2024" by hand every January.
 *   4. Reveal-on-scroll for elements with the .reveal class.
 *
 * This file is loaded with `defer` on every page, which means the browser
 * downloads it in the background but only runs it once the whole HTML
 * document has been parsed - so document.getElementById() calls below are
 * guaranteed to find the elements they're looking for.
 */

/* --- Booking (Google Calendar appointment schedule) ------------------------
 * This is the ONE place to set the booking page URL. Every "Book a call"
 * button on the site (any element with a data-book-call attribute) and the
 * inline booking embed on Pages/contact.html read it from here.
 *
 * The link comes from Google Calendar > Appointment schedule > Share.
 * If BOOKING_URL is ever set back to a value containing REPLACE_ME, the
 * buttons keep their mailto fallback href from the HTML
 * (mailto:...?subject=Book%20a%20call) and the embed stays hidden.
 */
const BOOKING_URL = "https://calendar.app.google/N51t591p4YiT4uPQA";

/* Optional: Google's "Website embed" option gives a slightly different URL
 * (https://calendar.google.com/calendar/appointments/schedules/...?gv=true)
 * that's designed to sit inside an <iframe>. Paste it here if the short link
 * above won't display inline; leave it empty to embed BOOKING_URL itself. */
// The short link redirects to a page Google won't show inside an iframe, so
// the Contact page embed uses the ?gv=true version of the same schedule.
const BOOKING_EMBED_URL = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1B7LbB8YYxh7XLon11AaP5ga7RkpTc6cSdlDGhA3qfVAWaGVl5CzzyIUiaKjKNRrBg94Ui8TQo?gv=true";

const hasBookingUrl = !BOOKING_URL.includes("REPLACE_ME");

/**
 * Points every Book a call button at the booking page (opening in a new
 * tab) and reveals the inline booking embed, but only once a real URL has
 * been set above.
 */
function setupBookingLinks() {
  if (!hasBookingUrl) {
    return;
  }

  document.querySelectorAll("[data-book-call]").forEach((link) => {
    link.href = BOOKING_URL;
    link.target = "_blank";
    link.rel = "noopener";
  });

  document.querySelectorAll("[data-booking-embed]").forEach((wrapper) => {
    const iframe = wrapper.querySelector("iframe");
    if (iframe) {
      iframe.src = BOOKING_EMBED_URL || BOOKING_URL;
    }
    wrapper.hidden = false;
  });

  document.querySelectorAll("[data-booking-fallback]").forEach((element) => {
    element.hidden = true;
  });
}

/**
 * Wires up the hamburger button to show/hide the mobile navigation menu.
 * We toggle a CSS class ("is-open") rather than writing inline styles, so
 * all the actual visual behaviour (max-height, animation) stays in CSS.
 */
function setupMobileNav() {
  const toggleButton = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  if (!toggleButton || !nav) {
    return;
  }

  toggleButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");

    // aria-expanded tells screen readers whether the menu is currently
    // open or closed - important because the menu is visually hidden via
    // CSS (max-height: 0), not the `hidden` attribute.
    toggleButton.setAttribute("aria-expanded", String(isOpen));
  });
}

/**
 * Finds every element with the class "current-year" and fills it in with
 * today's year. Used in the footer copyright line, e.g.
 * "&copy; <span class="current-year"></span> Galatico Studios".
 */
function setFooterYear() {
  const yearElements = document.querySelectorAll(".current-year");
  const currentYear = new Date().getFullYear();

  yearElements.forEach((element) => {
    element.textContent = currentYear;
  });
}

/**
 * Adds .is-visible to .reveal elements as they scroll into view (used for
 * fade-ins and the "How we work" step line). Pages that use this add the
 * `js` class to <html> in their <head> so the content is only hidden when
 * this script will run.
 */
function setupReveal() {
  const elements = document.querySelectorAll(".reveal");

  if (!elements.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach((element) => observer.observe(element));
}

setupBookingLinks();
setupMobileNav();
setFooterYear();
setupReveal();
