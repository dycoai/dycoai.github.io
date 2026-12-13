/* Corner-only search sizing. This module never changes query/filter state. */
(() => {
  'use strict';
  const dialog = document.querySelector('#topic-search');
  const handle = dialog?.querySelector('[data-search-resize]');
  const reset = dialog?.querySelector('[data-search-size-reset]');
  const output = dialog?.querySelector('[data-search-size]');
  if (!dialog || !handle || !reset || !output) return;
  const margin = 16, coarse = matchMedia('(pointer:coarse)');
  const properties = ['left', 'top', 'width', 'height'];
  let customSize = null, drag = null, justResized = false;
  const mobile = () => innerWidth <= 700 || coarse.matches;
  const clamp = (value, minimum, maximum) => Math.min(maximum, Math.max(minimum, value));
  function reportSize() {
    if (!dialog.open) return;
    const box = dialog.getBoundingClientRect();
    const label = Math.round(box.width) + ' × ' + Math.round(box.height);
    if (output.textContent !== label) output.textContent = label;
  }
  function clearSizing() {
    properties.forEach(property => dialog.style.removeProperty(property));
    dialog.classList.remove('search-custom-size');
  }
  function fit(width, height, top) {
    const maximumWidth = Math.max(1, innerWidth - margin * 2);
    const maximumHeight = Math.max(1, innerHeight - margin * 2);
    width = clamp(width, Math.min(560, maximumWidth), maximumWidth);
    height = clamp(height, Math.min(360, maximumHeight), maximumHeight);
    top = clamp(top, margin, Math.max(margin, innerHeight - margin - height));
    customSize = {width, height, top};
    dialog.classList.add('search-custom-size');
    dialog.style.left = (innerWidth - width) / 2 + 'px';
    dialog.style.top = top + 'px';
    dialog.style.width = width + 'px';
    dialog.style.height = height + 'px';
    reportSize();
  }
  function finishDrag() {
    if (!drag) return;
    const id = drag.id;
    drag = null;
    dialog.classList.remove('search-is-resizing');
    justResized = true;
    setTimeout(() => {justResized = false;}, 0);
    if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id);
  }
  function adapt() {
    const small = mobile();
    dialog.classList.toggle('search-resize-mobile', small);
    handle.disabled = small;
    if (small) {finishDrag();clearSizing();}
    else if (customSize) fit(customSize.width, customSize.height, customSize.top);
    if (dialog.open) requestAnimationFrame(reportSize);
  }
  reset.addEventListener('click', () => {
    finishDrag();customSize = null;clearSizing();adapt();
  });
  handle.addEventListener('pointerdown', event => {
    if (mobile() || event.button !== 0) return;
    event.preventDefault();
    const box = dialog.getBoundingClientRect();
    drag = {id:event.pointerId, x:event.clientX, y:event.clientY, width:box.width, height:box.height, top:box.top};
    handle.setPointerCapture(event.pointerId);
    dialog.classList.add('search-is-resizing');
  });
  handle.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    event.preventDefault();
    // Keep the popup centered horizontally while the grabbed right corner follows the pointer.
    fit(drag.width + 2 * (event.clientX - drag.x), drag.height + event.clientY - drag.y, drag.top);
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    handle.addEventListener(name, event => {if (drag?.id === event.pointerId) finishDrag();});
  }
  handle.addEventListener('keydown', event => {
    if (mobile() || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();event.stopPropagation();
    const box = dialog.getBoundingClientRect(), step = event.shiftKey ? 50 : 20;
    const dx = event.key === 'ArrowRight' ? step : event.key === 'ArrowLeft' ? -step : 0;
    const dy = event.key === 'ArrowDown' ? step : event.key === 'ArrowUp' ? -step : 0;
    fit(box.width + dx, box.height + dy, box.top);
  });
  // Do not turn the release of a resize gesture outside the bounds into a backdrop click.
  dialog.addEventListener('click', event => {
    if (justResized && event.target === dialog) {event.preventDefault();event.stopImmediatePropagation();}
  }, true);
  dialog.addEventListener('close', finishDrag);
  new MutationObserver(() => {if (dialog.open) adapt();}).observe(dialog, {attributes:true, attributeFilter:['open']});
  new ResizeObserver(() => requestAnimationFrame(reportSize)).observe(dialog);
  addEventListener('resize', adapt);
  coarse.addEventListener('change', adapt);
  window.visualViewport?.addEventListener('resize', adapt);
  dialog.classList.add('search-resizable');
  adapt();
})();
