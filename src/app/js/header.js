/* ============================================================
   header.js — Sticky Header & Mobile Navigation
   ============================================================ */

import { $, on, debounce } from './utils.js';

/**
 * Initializes sticky header scroll behavior and mobile nav toggle.
 */
export function initHeader() {
  const header    = $('#site-header');
  const hamburger = $('#hamburger-btn');
  const nav       = $('.main-nav');

  if (!header || !hamburger || !nav) return;

  /* --- Scroll: add shadow when user scrolls down --- */
  const handleScroll = debounce(() => {
    if (window.scrollY > 20) {
      header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  }, 50);

  on(window, 'scroll', handleScroll, { passive: true });

  /* --- Mobile nav toggle --- */
  on(hamburger, 'click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';

    hamburger.setAttribute('aria-expanded', String(!isOpen));
    nav.classList.toggle('main-nav--open', !isOpen);
  });

  /* --- Close nav when a link is clicked (SPA-style) --- */
  nav.querySelectorAll('.nav-link').forEach(link => {
    on(link, 'click', () => {
      hamburger.setAttribute('aria-expanded', 'false');
      nav.classList.remove('main-nav--open');
    });
  });

  /* --- Close nav on outside click --- */
  on(document, 'click', (e) => {
    if (!header.contains(e.target)) {
      hamburger.setAttribute('aria-expanded', 'false');
      nav.classList.remove('main-nav--open');
    }
  });
}