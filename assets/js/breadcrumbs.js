/* Reveal existing ancestors on narrow screens without navigating away. */
(() => {
  'use strict';
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-crumb-expand]');
    if (!button) return;
    const nav = button.closest('[data-breadcrumb]');
    const expanded = nav.classList.toggle('crumb-expanded');
    const label = expanded ? 'Collapse collapsed category levels' : 'Show collapsed category levels';
    button.setAttribute('aria-expanded', String(expanded));
    button.setAttribute('aria-label', label);
    button.title = label;
  });
})();
