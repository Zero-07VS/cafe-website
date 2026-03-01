/* ============================================================
   main.js — App Entry Point
   Bootstraps all modules when the DOM is ready.
   ============================================================ */

import { initHeader }           from './header.js';
import { prepareRevealElements, initScrollAnimations } from './animations.js';

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  prepareRevealElements();
  initScrollAnimations();

  console.info('[Artisan Coffee] App initialized ✓');
});