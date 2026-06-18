/**
 * ============================================================
 * Portfolio – script.js
 * Author : Ragini Yadav
 * Desc   : All interactive behaviour for the portfolio site.
 *
 * Sections:
 *  1. Theme (Dark / Light Mode)
 *  2. Hamburger Navigation
 *  3. About Tabs
 *  4. Contact Form
 *  5. Dynamic Copyright Year
 *  6. Scroll Behaviour (active nav link)
 *  7. Init
 * ============================================================
 */

'use strict';

/* ============================================================
   1. THEME – DARK / LIGHT MODE
   ============================================================ */

const THEME_KEY = 'portfolioTheme'; // localStorage key

/**
 * Apply a theme to the document.
 * @param {'light'|'dark'} theme
 */
function applyTheme(theme) {
  const body      = document.body;
  const icon      = document.getElementById('theme-icon');
  const toggleBtn = document.getElementById('theme-toggle');

  if (theme === 'light') {
    body.classList.add('light-mode');
    if (icon) {
      icon.classList.remove('fa-moon');
      icon.classList.add('fa-sun');
    }
    if (toggleBtn) toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
  } else {
    body.classList.remove('light-mode');
    if (icon) {
      icon.classList.remove('fa-sun');
      icon.classList.add('fa-moon');
    }
    if (toggleBtn) toggleBtn.setAttribute('aria-label', 'Switch to light mode');
  }
}

/**
 * Toggle between dark and light mode and persist the choice.
 */
function toggleTheme() {
  const current = localStorage.getItem(THEME_KEY) || 'dark';
  const next    = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

/**
 * Restore the previously selected theme on page load.
 */
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(saved);

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }
}


/* ============================================================
   2. HAMBURGER NAVIGATION
   ============================================================ */

/**
 * Wire up hamburger button to toggle the mobile nav menu.
 */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('nav-menu');

  if (!hamburger || !navMenu) return;

  // Toggle open/close
  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen.toString());
  });

  // Close menu when a nav link is clicked (smooth scroll UX)
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu when clicking outside of it
  document.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.focus();
    }
  });
}


/* ============================================================
   3. ABOUT TABS
   ============================================================ */

/**
 * Open an about tab panel and mark the clicked link as active.
 * Called from HTML via onclick / onkeydown handlers.
 *
 * @param {string}    tabName  - The id of the tab content to show.
 * @param {HTMLElement} el     - The tab-link element that was activated.
 */
function openTab(tabName, el) {
  // Deactivate all tab links
  document.querySelectorAll('.tab-links').forEach((link) => {
    link.classList.remove('active-link');
    link.setAttribute('aria-selected', 'false');
  });

  // Hide all tab panels
  document.querySelectorAll('.tab-contents').forEach((content) => {
    content.classList.remove('active-tab');
  });

  // Activate the clicked link
  if (el) {
    el.classList.add('active-link');
    el.setAttribute('aria-selected', 'true');
  }

  // Show the target panel
  const target = document.getElementById(tabName);
  if (target) {
    target.classList.add('active-tab');
  }
}

/**
 * Allow keyboard activation of tabs (Enter / Space).
 * Exposed globally so the inline onkeydown handler can call it.
 *
 * @param {KeyboardEvent} e
 * @param {string}        tabName
 * @param {HTMLElement}   el
 */
function handleTabKey(e, tabName, el) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openTab(tabName, el);
  }
}


/* ============================================================
   4. CONTACT FORM
   ============================================================ */

/**
 * Basic client-side validation and submission feedback.
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = form.querySelector('#contact-name');
    const email   = form.querySelector('#contact-email');
    const message = form.querySelector('#contact-message');

    // Simple validation
    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      showFormFeedback(form, 'Please fill in all fields.', 'error');
      return;
    }

    if (!isValidEmail(email.value.trim())) {
      showFormFeedback(form, 'Please enter a valid email address.', 'error');
      return;
    }

    // Simulate successful submission (replace with real API call if needed)
    showFormFeedback(form, 'Message sent! I will get back to you soon.', 'success');
    form.reset();
  });
}

/**
 * Validate email format.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Display a brief inline feedback message below the form.
 * @param {HTMLElement}  form
 * @param {string}       message
 * @param {'success'|'error'} type
 */
function showFormFeedback(form, message, type) {
  // Remove any existing feedback
  const existing = form.querySelector('.form-feedback');
  if (existing) existing.remove();

  const feedback = document.createElement('p');
  feedback.className = 'form-feedback';
  feedback.textContent = message;
  feedback.style.cssText = `
    margin-top: 10px;
    padding: 10px 14px;
    border-radius: 6px;
    font-size: 14px;
    background-color: ${type === 'success' ? 'rgba(0,200,80,0.15)' : 'rgba(255,0,79,0.15)'};
    color: ${type === 'success' ? '#00c850' : '#ff004f'};
    border: 1px solid ${type === 'success' ? '#00c850' : '#ff004f'};
  `;

  form.appendChild(feedback);

  // Auto-remove after 5 seconds
  setTimeout(() => feedback.remove(), 5000);
}


/* ============================================================
   5. DYNAMIC COPYRIGHT YEAR
   ============================================================ */

/**
 * Keep the copyright year always up to date.
 */
function initYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}


/* ============================================================
   6. SCROLL BEHAVIOUR – active nav link highlight
   ============================================================ */

/**
 * Highlight the nav link whose section is currently in view.
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('nav ul li a');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              'active-nav',
              link.getAttribute('href') === `#${entry.target.id}`
            );
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}


/* ============================================================
   7. INIT – run everything after DOM is ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHamburger();
  initContactForm();
  initYear();
  initScrollSpy();
});

// Expose tab functions globally (called by inline HTML handlers)
window.openTab      = openTab;
window.handleTabKey = handleTabKey;
