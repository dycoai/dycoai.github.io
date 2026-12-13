/**
 * DyCoAI's independent integration layer for the public pseudocode.js API.
 * Scientific algorithm blocks retain their LaTeX source in the DOM until
 * pseudocode.js and KaTeX are available, then become semantic algorithm layout.
 */
(() => {
  'use strict';
  const transformInput = original => original
    .replace(/\\\(/g, '$')
    .replace(/\\\)/g, '$')
    .replace(/\\begin\{(algorithm|algorithmic)\}\s*\[[^\]]*\]/g, String.raw`\begin{$1}`)
    .replace(/\\(?:footnotesize|small|normalsize)\b/g, '')
    .replace(/\\label\{[^}]+\}/g, '')
    .replace(/\\hspace\{[^}]+\}/g, String.raw`$\hspace{1em}$`)
    .trim();

  function renderAlgorithm(container) {
    const source = container.querySelector('.dycoai-algorithm-input');
    if (!source) return;
    if (!window.pseudocode || typeof window.pseudocode.renderToString !== 'function') {
      source.hidden = false;
      container.querySelector('.dycoai-algorithm-error').hidden = false;
      return;
    }
    try {
      const html = window.pseudocode.renderToString(transformInput(source.textContent), {
        lineNumber: true
      });
      const rendered = document.createElement('div');
      rendered.className = 'dycoai-algorithm-result';
      rendered.innerHTML = html;
      container.replaceChildren(rendered);
    } catch (error) {
      source.hidden = false;
      container.querySelector('.dycoai-algorithm-error').hidden = false;
      console.warn('Could not typeset algorithm:', error);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-algorithm]').forEach(renderAlgorithm);
  });
  // Re-run algorithm rendering on late-injected content (e.g. inline note previews).
  document.addEventListener('dycoai:preview-content', event => {
    const panel = event.detail;
    if (!panel || typeof panel.querySelectorAll !== 'function') return;
    const render = () => panel.querySelectorAll('[data-algorithm]').forEach(renderAlgorithm);
    if (window.pseudocode && typeof window.pseudocode.renderToString === 'function') {
      render();
      return;
    }
    // pseudocode.js/KaTeX may still be loading; retry briefly, then show source.
    let tries = 0;
    const timer = setInterval(() => {
      tries++;
      if ((window.pseudocode && typeof window.pseudocode.renderToString === 'function') || tries > 40) {
        clearInterval(timer); render();
      }
    }, 250);
  });
})();
