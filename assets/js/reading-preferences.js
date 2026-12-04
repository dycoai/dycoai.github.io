/* Local reading preferences. Font files are never downloaded or redistributed. */
(() => {
  'use strict';
  const root = document.documentElement;
  const panel = document.querySelector('#reading-preferences');
  const settingsTrigger = document.querySelector('[data-settings-open]');
  const settings = document.querySelector('#site-settings');
  if (!panel || !settingsTrigger || !settings) return;
  const defaults = {theme:'white',background:'white',font:'georgia',layout:'slim',header:'static'};
  const choices = {theme:['white','grey','warm'],background:['white','warm','sepia'],font:['georgia','sans','cambria'],layout:['slim','columns'],header:['sticky','static']};
  const state = Object.fromEntries(Object.keys(defaults).map(key => [key, root.getAttribute(`data-reading-${key}`) || defaults[key]]));
  const clampSize = value => Number.isFinite(Number(value)) ? Math.max(14, Math.min(24, Math.round(Number(value)))) : 17;
  state.size = clampSize(root.dataset.readingSize || 17);
  const clampInterfaceSize = value => Number.isFinite(Number(value)) ? Math.max(90,Math.min(120,Math.round(Number(value)))) : 100;
  state.interfaceSize=clampInterfaceSize(root.dataset.interfaceSize || 100);
  let settingsCategory = 'appearance';
  const settingNames = {theme:{white:'White',grey:'Light Grey',warm:'Warm'},background:{white:'White',warm:'Warm',sepia:'Sepia'},font:{georgia:'Georgia',sans:'Sans-serif',cambria:'Cambria Math'},layout:{slim:'Slim stack',columns:'Side-by-side'},header:{sticky:'Sticky header',static:'Static header'}};
  function syncSettingsCategories() {
    settings.querySelector('.settings-category-tabs').hidden = false;
    settings.querySelectorAll('[data-settings-tab]').forEach(button => {
      const active = button.dataset.settingsTab === settingsCategory;
      button.setAttribute('aria-selected', String(active));button.tabIndex = active ? 0 : -1;
    });
    settings.querySelectorAll('[data-settings-category]').forEach(group => {
      group.hidden = group.dataset.settingsCategory !== settingsCategory;
      group.setAttribute('role','tabpanel');group.setAttribute('aria-labelledby','settings-tab-' + group.dataset.settingsCategory);
    });
    settings.querySelectorAll('[data-disclosure]').forEach(button => {
      button.disabled = true;button.setAttribute('aria-expanded','true');
      settings.querySelector('#' + button.getAttribute('aria-controls')).hidden = false;
    });
  }
  function syncInterfaceSize() {
    state.interfaceSize=clampInterfaceSize(state.interfaceSize);
    root.style.setProperty('--interface-scale',String(state.interfaceSize*11/1000));
    root.dataset.interfaceSize=String(state.interfaceSize);
    settings.querySelector('[data-interface-size-slider]').value=state.interfaceSize;
    settings.querySelector('[data-interface-size-value]').textContent=state.interfaceSize+'%';
    settings.querySelector('[data-interface-size-minus]').disabled=state.interfaceSize<=90;
    settings.querySelector('[data-interface-size-plus]').disabled=state.interfaceSize>=120;
    settings.querySelectorAll('[data-interface-size-preset]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.interfaceSizePreset)===state.interfaceSize)));
  }
  function changeInterfaceSize(value){state.interfaceSize=clampInterfaceSize(value);syncInterfaceSize();save();}
  settings.querySelector('[data-interface-size-slider]').addEventListener('input',e=>changeInterfaceSize(e.target.value));
  settings.querySelector('[data-interface-size-minus]').addEventListener('click',()=>changeInterfaceSize(state.interfaceSize-1));
  settings.querySelector('[data-interface-size-plus]').addEventListener('click',()=>changeInterfaceSize(state.interfaceSize+1));
  settings.querySelectorAll('[data-interface-size-preset]').forEach(b=>b.addEventListener('click',()=>changeInterfaceSize(b.dataset.interfaceSizePreset)));
  function syncSize() {
    state.size = clampSize(state.size);
    root.style.setProperty('--note-font-size',state.size + 'px');root.dataset.readingSize = String(state.size);
    settings.querySelector('[data-size-slider]').value = state.size;
    settings.querySelector('[data-size-value]').textContent = state.size + 'px';
    settings.querySelector('[data-size-minus]').disabled = state.size <= 14;
    settings.querySelector('[data-size-plus]').disabled = state.size >= 24;
    settings.querySelectorAll('[data-size-preset]').forEach(button => button.setAttribute('aria-pressed',String(Number(button.dataset.sizePreset) === state.size)));
  }
  function changeSize(value) {state.size = clampSize(value);syncSize();save();}
  settings.querySelector('[data-size-slider]').addEventListener('input',event => changeSize(event.target.value));
  settings.querySelector('[data-size-minus]').addEventListener('click',()=>changeSize(state.size-1));
  settings.querySelector('[data-size-plus]').addEventListener('click',()=>changeSize(state.size+1));
  settings.querySelectorAll('[data-size-preset]').forEach(button => button.addEventListener('click',()=>changeSize(button.dataset.sizePreset)));
  settings.querySelectorAll('[data-setting-choice]').forEach(button => button.addEventListener('click',()=>{state[button.dataset.settingChoice]=button.dataset.value;apply();save();}));
  const categoryTabs = [...settings.querySelectorAll('[data-settings-tab]')];
  categoryTabs.forEach((button,index)=>{
    button.addEventListener('click',()=>{settingsCategory=button.dataset.settingsTab;syncSettingsCategories();});
    button.addEventListener('keydown',event=>{let next;if(['ArrowLeft','ArrowRight'].includes(event.key))next=(index+(event.key==='ArrowRight'?1:-1)+categoryTabs.length)%categoryTabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=categoryTabs.length-1;else return;event.preventDefault();settingsCategory=categoryTabs[next].dataset.settingsTab;syncSettingsCategories();categoryTabs[next].focus();});
  });
  const slider = panel.querySelector('[data-width-slider]');
  const widthValue = panel.querySelector('[data-width-value]');
  const noteWidthAvailable = panel.dataset.noteWidthAvailable === 'true';
  const minus = panel.querySelector('[data-width-minus]');
  const plus = panel.querySelector('[data-width-plus]');
  const tabButtons = [...panel.querySelectorAll('[data-width-tab]')];
  let activeWidth = 'note';
  function syncLayout() {
    const tabbed = false;
    panel.querySelector('[data-width-tabs]').hidden = !tabbed;
    tabButtons.forEach(button => {
      const active = button.dataset.widthTab === activeWidth;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    panel.querySelectorAll('[data-width-section]').forEach(section => {
      section.hidden = tabbed && section.dataset.widthSection !== activeWidth;
      if (tabbed) {section.setAttribute('role', 'tabpanel');section.setAttribute('aria-labelledby', 'width-tab-' + section.dataset.widthSection);}
      else {section.removeAttribute('role');section.removeAttribute('aria-labelledby');}
    });
  }
  tabButtons.forEach((button, index) => {
    button.addEventListener('click', () => {activeWidth = button.dataset.widthTab;syncLayout();});
    button.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') next = 1 - index;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = 1;
      else return;
      event.preventDefault();activeWidth = tabButtons[next].dataset.widthTab;syncLayout();tabButtons[next].focus();
    });
  });
  const header = document.querySelector('.topbar');
  function measureHeader() {
    if (header) root.style.setProperty('--header-height', header.getBoundingClientRect().height + 'px');
  }
  if (header) new ResizeObserver(measureHeader).observe(header);
  measureHeader();
  const main = document.querySelector('#main-content');
  const clampWidth = value => Number.isFinite(Number(value)) ? Math.max(60, Math.min(100, Math.round(Number(value)))) : 100;
  state.width = clampWidth(root.dataset.readingWidth || 100);
  const pageSlider = panel.querySelector('[data-page-width-slider]');
  const pageMinus = panel.querySelector('[data-page-width-minus]');
  const pagePlus = panel.querySelector('[data-page-width-plus]');
  const clampPageWidth = value => Number.isFinite(Number(value)) && Number(value) >= 60 && Number(value) <= 100 ? Math.round(Number(value)) : 100;
  state.pageWidth = clampPageWidth(root.dataset.pageWidth);
  function applyPageWidth() {
    root.style.setProperty('--page-width', state.pageWidth + '%');
    root.dataset.pageWidth = String(state.pageWidth);
    pageSlider.value = String(state.pageWidth);
    panel.querySelector('[data-page-width-value]').textContent = state.pageWidth + '%';
    const full = matchMedia('(max-width:700px)').matches;
    pageSlider.disabled = full;
    panel.querySelector('[data-page-width-value]').textContent = (full ? 100 : state.pageWidth) + '%';
    pageSlider.setAttribute('aria-valuetext', (full ? 100 : state.pageWidth) + ' percent of available space');
    pageMinus.disabled = full || state.pageWidth <= 60;
    panel.querySelector('[data-page-tab-value]').textContent = (full ? 100 : state.pageWidth) + '%';
    pagePlus.disabled = full || state.pageWidth >= 100;
    panel.querySelectorAll('[data-page-preset]').forEach(button => {
      button.disabled = full;
      button.setAttribute('aria-pressed', String(Number(button.dataset.pagePreset) === (full ? 100 : state.pageWidth)));
    });
  }
  function changePageWidth(value) {state.pageWidth = clampPageWidth(value);applyPageWidth();save();}
  pageMinus.addEventListener('click', () => changePageWidth(state.pageWidth - 1));
  pagePlus.addEventListener('click', () => changePageWidth(state.pageWidth + 1));
  pageSlider.addEventListener('input', () => changePageWidth(pageSlider.value));
  panel.querySelectorAll('[data-page-preset]').forEach(button => button.addEventListener('click', () => changePageWidth(button.dataset.pagePreset)));
  window.addEventListener('resize', applyPageWidth);
  applyPageWidth();
  let narrow = false;
  function applyWidth() {
    state.width = clampWidth(state.width);
    root.style.setProperty('--reading-width', state.width + '%');
    root.dataset.readingWidth = String(state.width);
    root.dataset.readingNarrow = String(narrow);
    slider.value = String(state.width);
    const unavailable = !noteWidthAvailable || narrow;
    const displayedWidth = noteWidthAvailable && narrow ? 100 : state.width;
    slider.disabled = unavailable;
    minus.disabled = unavailable || state.width <= 60;
    plus.disabled = unavailable || state.width >= 100;
    widthValue.textContent = displayedWidth + '%';
    panel.querySelector('[data-note-tab-value]').textContent = widthValue.textContent;
    panel.querySelectorAll('[data-note-preset]').forEach(button => {
      button.disabled = unavailable;
      button.setAttribute('aria-pressed', String(Number(button.dataset.notePreset) === displayedWidth));
    });
    slider.setAttribute('aria-valuetext', displayedWidth + ' percent of available space');
  }
  function changeWidth(value) {if (!noteWidthAvailable || narrow) return;state.width = clampWidth(value);applyWidth();save();}
  minus.addEventListener('click', () => changeWidth(state.width - 1));
  plus.addEventListener('click', () => changeWidth(state.width + 1));
  slider.addEventListener('input', () => changeWidth(slider.value));
  panel.querySelectorAll('[data-note-preset]').forEach(button => button.addEventListener('click', () => changeWidth(button.dataset.notePreset)));
  function updateAvailableWidth() {
    if (!main) return;
    const styles = getComputedStyle(main);
    narrow = main.clientWidth - parseFloat(styles.paddingLeft || 0) - parseFloat(styles.paddingRight || 0) < 560;
    applyWidth();
  }
  if (main) new ResizeObserver(updateAvailableWidth).observe(main);
  updateAvailableWidth();
  // FontFaceSet.check() can return true for missing local faces. Compare a named
  // face against several generic fallbacks instead; no font files are fetched.
  function updateFontNotice() {
    const notice = settings.querySelector('[data-font-notice]');
    const family = {georgia:'Georgia',cambria:'Cambria Math'}[state.font];
    const context = document.createElement('canvas').getContext('2d');
    if (!family || !context) {notice.hidden = true;notice.textContent = '';return;}
    const sample = 'mmmmmmmmmmlliWW0123456789 The quick brown fox';
    const available = ['monospace','serif','sans-serif'].some(fallback => {
      context.font = '72px ' + fallback;
      const baseline = context.measureText(sample).width;
      context.font = '72px "' + family + '", ' + fallback;
      return Math.abs(context.measureText(sample).width - baseline) > 0.01;
    });
    notice.hidden = available;
    notice.textContent = available ? '' : family + ' is unavailable on this device. A fallback font is being used.';
  }
  function apply() {
    state.layout='slim';
    root.setAttribute('data-reading-scope', 'content');
    Object.keys(defaults).forEach(key => {
      if (!choices[key].includes(state[key])) state[key] = defaults[key];
      root.setAttribute(`data-reading-${key}`, state[key]);
      const select = settings.querySelector(`[data-reading-option="${key}"]`);
      if (select) select.value = state[key];
      settings.querySelectorAll(`[data-setting-choice="${key}"]`).forEach(button => button.setAttribute('aria-pressed',String(button.dataset.value===state[key])));
      const summary = settings.querySelector(`[data-setting-summary="${key}"]`);
      if (summary) summary.textContent = settingNames[key][state[key]];
    });
    applyWidth();
    applyPageWidth();
    updateFontNotice();
    syncLayout();
    syncSettingsCategories();
    syncSize();
    syncInterfaceSize();
    document.dispatchEvent(new Event('dycoai:surface'));
  }
  function save() {try {localStorage.setItem('dycoai-reading', JSON.stringify(state));} catch (_) {}}
  function setPanel(target, button, visible, restoreFocus = false) {
    target.hidden = !visible;
    button.setAttribute('aria-expanded', String(visible));
    if (visible) {
      target.scrollTop = 0;
      const focus = settings.querySelector('[data-settings-close]');
      focus.focus({preventScroll:true});
    } else if (restoreFocus) button.focus();
  }
  settingsTrigger.addEventListener('click', () => setPanel(settings,settingsTrigger,settings.hidden));
  settings.querySelector('[data-settings-close]').addEventListener('click', () => setPanel(settings,settingsTrigger,false,true));
  settings.addEventListener('change', event => {
    const key = event.target.dataset.readingOption;
    if (!Object.hasOwn(defaults, key)) return;
    state[key] = event.target.value;
    apply(); save();
  });
  settings.querySelectorAll('[data-category-reset]').forEach(button => button.addEventListener('click', () => {
    switch (button.dataset.categoryReset) {
      case 'appearance': Object.assign(state, {theme:defaults.theme,background:defaults.background,header:defaults.header});break;
      case 'typography': Object.assign(state, {font:defaults.font,size:17,interfaceSize:100});break;
      case 'layout': Object.assign(state, {width:100,pageWidth:100});break;
      case 'information': document.dispatchEvent(new Event('dycoai:page-size-reset'));return;
      default: return;
    }
    apply();save();
  }));
  settings.querySelector('[data-settings-reset]').addEventListener('click', () => {
    Object.assign(state, defaults, {size:17,interfaceSize:100,width:100,pageWidth:100});
    apply();save();
    document.dispatchEvent(new Event('dycoai:settings-reset'));
  });
  document.addEventListener('click',event=>{
    if(!settings.hidden&&!settings.contains(event.target)&&!settingsTrigger.contains(event.target))setPanel(settings,settingsTrigger,false);
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!settings.hidden)setPanel(settings,settingsTrigger,false,true);
  });
  apply();
  document.fonts.ready.then(updateFontNotice);
})();
