/* ============================================================
   animations.js — Scroll-triggered Reveal Animations
   Uses IntersectionObserver for performance.
   ============================================================ */

import { $$ } from './utils.js';

/**
 * Observes elements with .reveal or .reveal-stagger
 * and adds .is-visible when they enter the viewport.
 */
export function initScrollAnimations() {
  /* Respect user's motion preference */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targets = $$('.reveal, .reveal-stagger');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); /* animate once */
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach(el => observer.observe(el));
}

/**
 * Add reveal classes programmatically to key elements
 * so the HTML stays semantic (no manual class pollution).
 */
export function prepareRevealElements() {
  const sections = [
    '#nosotros .about-grid',
    '#menu .products-grid',
    '#galeria .masonry-grid',
    '.testimonials-grid',
  ];

  sections.forEach(selector => {
    const el = document.querySelector(selector);
    if (el) el.classList.add('reveal-stagger');
  });

  document.querySelectorAll('.section-header').forEach(el => {
    el.classList.add('reveal');
  });
}