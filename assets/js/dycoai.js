/* DyCoAI: reader-facing display controls. No accounts, bookmarks or publishing UI. */
(() => {
  'use strict';
  const app = document.querySelector('#app');
  if (!app) return;
  const prefs = window.__dycoaiPrefs || {};
  const feeds = () => [...document.querySelectorAll('[data-feed]')];
  const remember = app.dataset.rememberMode === 'true';
  const first = document.querySelector('[data-feed]');
  let mode = remember && ['list','content'].includes(prefs.mode) ? prefs.mode : (first?.dataset.defaultMode || 'list');
  let appearance = ['light','dark'].includes(prefs.appearance) ? prefs.appearance : 'light';
  let compact = prefs.compact === 'true';
  let snippets = prefs.snippets !== 'false';
  let kinds = prefs.kinds !== 'false';
  const save = (k,v) => {try {localStorage.setItem(k,String(v));} catch (_) {}};
  const cardResources = new Map();
  function initializeFeed(feed) {
    const source=feed.querySelector('[data-feed-catalog]');
    if(!source)return;
    const rows=new Map([...feed.querySelectorAll('[data-list-panel] [data-note]')].map(n=>[n.dataset.topic,n]));
    feed._cards=new Map([...feed.querySelectorAll('[data-content-note]')].map(n=>[n.dataset.topic,n]));
    feed._notes=JSON.parse(source.textContent).map(item=>{
      const row=rows.get(item.topic)||document.createElement('article');
      row.className='note-row';row.setAttribute('data-note','');
      Object.assign(row.dataset,{topic:item.topic,subjects:JSON.stringify(item.subjects),variations:JSON.stringify(item.variations),variation:item.variation,search:item.search});
      row._resource=item.resource;
      return row;
    });
  }
  async function prepareCard(feed,row) {
    if(row.children.length&&feed._cards.has(row.dataset.topic))return row;
    if(!cardResources.has(row._resource)){
      const request=fetch(row._resource).then(response=>{
        if(!response.ok)throw Error(`Note card unavailable (${response.status})`);
        return response.json();
      }).catch(error=>{cardResources.delete(row._resource);throw error;});
      cardResources.set(row._resource,request);
    }
    const data=await cardResources.get(row._resource);
    if(!row.children.length){
      const template=document.createElement('template');template.innerHTML=data.row;
      row.replaceChildren(...template.content.firstElementChild.childNodes);
    }
    if(!feed._cards.has(row.dataset.topic)){
      const template=document.createElement('template');template.innerHTML=data.content;
      feed._cards.set(row.dataset.topic,template.content.firstElementChild);
    }
    return row;
  }
  function renderFeedPage(feed,visible,start) {
    const version=feed._renderVersion=(feed._renderVersion||0)+1;
    const list=feed.querySelector('[data-list-panel]'),content=feed.querySelector('[data-content-panel]');
    const previousRows=[...list.children],previousCards=[...content.children];
    feed.setAttribute('aria-busy','true');
    feed.dataset.feedReady='false';
    const mount=async()=>{
      list.replaceChildren(...visible);
      content.replaceChildren(...visible.map(row=>feed._cards.get(row.dataset.topic)));
      visible.forEach((row,i)=>{
        row.hidden=false;
        row.querySelector('.note-index').textContent=String(start+i+1).padStart(2,'0');
        feed._cards.get(row.dataset.topic).hidden=false;
      });
      renderScope(feed);
      // These summaries used to be present during MathJax's initial scan.
      // Typeset newly fetched rows too, without hiding or changing the cards.
      const summaries=visible.map(row=>row.querySelector('.note-summary')).filter(node=>node&&!node.dataset.mathReady);
      try{
        if(summaries.length&&window.MathJax?.startup?.promise){
          await window.MathJax.startup.promise;
          await window.MathJax.typesetPromise(summaries);
          await document.fonts.ready;
          summaries.forEach(node=>node.dataset.mathReady='true');
        }
      }catch(error){console.warn('Could not typeset note summaries.',error);}
      if(feed._renderVersion!==version)return;
      delete feed.dataset.feedError;
      feed.removeAttribute('aria-busy');feed.dataset.feedReady='true';
      feed.dataset.renderedVersion=String(version);
      if(feed.id==='home')document.getElementById('notes-initial-page-style')?.remove();
      document.dispatchEvent(new Event('dycoai:mode'));
    };
    if(visible.every(row=>row.children.length&&feed._cards.has(row.dataset.topic))){feed._renderPromise=mount();return;}
    feed._renderPromise=Promise.all(visible.map(row=>prepareCard(feed,row))).then(()=>{
      if(feed._renderVersion===version)return mount();
    }).catch(error=>{
      if(feed._renderVersion!==version)return;
      list.replaceChildren(...previousRows);content.replaceChildren(...previousCards);
      feed.removeAttribute('aria-busy');feed.dataset.feedError='true';
      if(feed.id==='home')document.getElementById('notes-initial-page-style')?.remove();
      console.warn('Could not load note cards; ordinary page links remain available.',error);
    });
  }
  const pageSizeMin = 4, pageSizeMax = 20;
  const isValidPageSize = v => Number.isInteger(v) && v >= pageSizeMin && v <= pageSizeMax && v % 2 === 0;
  const defaultPageSize = Number(app.dataset.defaultPageSize);
  let pageSizeOverride = null;
  try { const value=Number(localStorage.getItem('dycoai-topics-per-page')); if(isValidPageSize(value))pageSizeOverride=value;else localStorage.removeItem('dycoai-topics-per-page'); } catch (_) {}
  const pageSize = () => pageSizeOverride || defaultPageSize;
  function syncPageSizeSettings() {
    previewPageSize(pageSize());
  }
  function previewPageSize(value) {
    const size=Number(value);
    document.querySelectorAll('[data-topics-per-page]').forEach(slider=>{slider.max=pageSizeMax;slider.value=size;slider.setAttribute('aria-valuetext',`${size} topics per page`);});
    document.querySelectorAll('[data-page-size-value]').forEach(e=>e.textContent=`${size} topics`);
    document.querySelectorAll('[data-page-size-minus]').forEach(b=>b.disabled=size<=pageSizeMin);
    document.querySelectorAll('[data-page-size-plus]').forEach(b=>b.disabled=size>=pageSizeMax);
    document.querySelectorAll('[data-page-size-preset]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.pageSizePreset)===size)));
  }
  function pageURL(feed, page) {
    const base=new URL(feed.dataset.feedUrl,location.href);
    return page===1?base.pathname:`${base.pathname.replace(/\/$/,'')}/${feed.dataset.paginationPath}/${page}/`;
  }
  function updatePageURL(feed) {
    const url=new URL(location.href);
    url.pathname=pageURL(feed,feed._page);
    history.replaceState(null,'',url);
  }
  function renderPagination(feed, total) {
    const nav=feed.querySelector('[data-topic-pagination]');if(!nav)return;
    const pages=Math.max(1,Math.ceil(total/pageSize()));
    nav.replaceChildren();nav.hidden=pages<=1;
    if(pages<=1)return;
    const add=(parent,label,page,step=false)=>{
      const b=document.createElement('a');b.href=pageURL(feed,page);b.textContent=label;
      b.className=step?'page-step':'page-num';b.dataset.topicPage=page;
      if(!step){b.setAttribute('aria-label',`Page ${page}`);if(page===feed._page){b.classList.add('active');b.setAttribute('aria-current','page');}}
      parent.append(b);
    };
    if(feed._page>1)add(nav,'‹ Previous',feed._page-1,true);
    const nums=document.createElement('span');nums.className='page-numbers';nav.append(nums);
    const wanted=[1,2,3,pages-2,pages-1,pages,feed._page-1,feed._page,feed._page+1];
    let prev=0;
    [...new Set(wanted.filter(p=>p>=1&&p<=pages))].sort((a,b)=>a-b).forEach(p=>{
      if(p-prev>1){const gap=document.createElement('span');gap.className='page-gap';gap.textContent='…';nums.append(gap);}
      add(nums,String(p),p);prev=p;
    });
    if(feed._page<pages)add(nav,'Next ›',feed._page+1,true);
  }
  function setPageSize(value) {
    const numeric=Number(value);
    if(value!=='default'&&!isValidPageSize(numeric))return;
    pageSizeOverride=value==='default'||numeric===defaultPageSize?null:numeric;
    try {if(pageSizeOverride)localStorage.setItem('dycoai-topics-per-page',String(pageSizeOverride));else localStorage.removeItem('dycoai-topics-per-page');}catch(_){}
    syncPageSizeSettings();
    feeds().forEach(feed=>{feed._page=1;filterFeed(feed);updatePageURL(feed);});
  }
  document.addEventListener('dycoai:settings-reset',()=>setPageSize('default'));
  document.addEventListener('dycoai:page-size-reset',()=>setPageSize('default'));
  function applyReaderOptions() {
    app.classList.toggle('dark',appearance==='dark');
    app.classList.toggle('compact',compact);
    app.classList.toggle('show-snippets',snippets);
    app.classList.toggle('show-kinds',kinds);
    document.documentElement.dataset.appearance=appearance;
    document.documentElement.dataset.theme=appearance;
    document.querySelectorAll('[data-appearance-toggle]').forEach(button => {
      const dark = appearance === 'dark';
      const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', label);
      button.title = label + ' (Alt + T)';
    });
    document.dispatchEvent(new Event('dycoai:appearance'));
  }
  function applyMode() {
    for (const feed of feeds()) {
      feed.dataset.mode=mode;
      const list=feed.querySelector('[data-list-panel]');
      const content=feed.querySelector('[data-content-panel]');
      if(list)list.hidden=mode!=='list';
      if(content)content.hidden=mode!=='content';
      // Single Preview toggle: ON = content (preview) mode, OFF = list mode.
      feed.querySelectorAll('[data-view-toggle]').forEach(b=> {
        const active=mode==='content';
        b.setAttribute('aria-pressed',String(active));
        const label=active?'Hide all previews':'Show all previews';
        b.setAttribute('aria-label',label);
        b.title=label;
      });
    }
    if(remember)save('dycoai-topic-mode',mode);
    document.dispatchEvent(new Event('dycoai:mode'));
  }
  /* ---------- Subject / Topic faceted filtering (Single & Multiple Selection) ---------- */
  const feedState = feed => {
    if (!feed._state) feed._state = {
      multi: false,          // Single Selection (default) | Multiple Selection
      match: 'loose',        // 'loose' (default) | 'exact' — Multi-select only
      subjects: [],          // selected subject ids; empty = ALL SUBJECTS
      variations: [],         // selected variation ids; empty = ALL TOPICS
    };
    return feed._state;
  };
  const toggleMember = (list, id, multi) => {
    if (multi) return list.includes(id) ? list.filter(x => x !== id) : [...list, id];
    return list[0] === id ? [] : [id];
  };
  const setsEqual = (a, b) => a.length === b.length && a.every(x => b.includes(x));
  function facetMatch(note, facetAttr, selected, exact, feed) {
    if (!selected.length) return true;
    let assigned;
    if (facetAttr === 'subjects') assigned = JSON.parse(note.dataset.subjects || '[]');
    else assigned = JSON.parse(note.dataset.variations || JSON.stringify([note.dataset.variation]));
    if (facetAttr === 'subjects' && exact && feedState(feed).multi) return setsEqual(assigned, selected);
    return assigned.some(x => selected.includes(x));
  }
  function matchingNotes(feed, {ignoreSubjects=false, ignoreVariations=false, subjects=null, variations=null, match=null} = {}) {
    const st = feedState(feed);
    const useSubjects = subjects ?? st.subjects;
    const useVariations = variations ?? st.variations;
    const useMatch = match ?? st.match;
    const exact = useMatch === 'exact' && st.multi;
    const list = feed._notes || [...feed.querySelectorAll('[data-list-panel] [data-note]')];
    return list.filter(n => {
      const okSubj = ignoreSubjects || facetMatch(n, 'subjects', useSubjects, exact, feed);
      const okVar = ignoreVariations || facetMatch(n, 'variations', useVariations, exact, feed);
      return okSubj && okVar;
    });
  }
  function renderScope(feed) {
    const st = feedState(feed);
    const scope = feed.querySelector('[data-topic-scope]');
    if (!scope) return;
    const subjectPills = [...feed.querySelectorAll('.subject-pill')];
    const variationPills = [...feed.querySelectorAll('.variation-pill')];
    const pillName = b => b ? [...b.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE).map(n=>n.textContent).join('').trim() : '';
    const subjectName = id => pillName(subjectPills.find(b => b.dataset.filterSubject === id)) || id;
    const variationName = id => pillName(variationPills.find(b => b.dataset.filterVariation === id)) || id;

    // Exact matches the complete subject set, within the current variation/search scope.
    const query = ''; // Search is handled globally by search.js.
    const exactPool=st.multi
      ? matchingNotes(feed,{subjects:st.subjects,match:'exact'}).filter(n=>!query||query.split(/\s+/).every(term=>(n.dataset.search||'').includes(term)))
      : [];
    const looseCount=matchingNotes(feed,{match:'loose'}).filter(n=>!query||query.split(/\s+/).every(term=>(n.dataset.search||'').includes(term))).length;
    const exactCount=exactPool.length;
    const exactUsable=st.multi&&(exactCount>0||st.match==='exact');

    // Loose counts reflect selected variations; Exact subject counts forecast adding a pill.
    // Selected subjects remain removable, and Exact never silently falls back to Loose.
    const variationScoped = matchingNotes(feed, {ignoreSubjects:true});
    const subjectScoped = matchingNotes(feed, {ignoreVariations:true});

    // Row 1: SUBJECTS pills with live cross-facet counts ("All" shows the subject-facet pool size)
    subjectPills.forEach(b => {
      const id = b.dataset.filterSubject;
      const active = id === 'all' ? st.subjects.length === 0 : st.subjects.includes(id);
      const count = id === 'all'
        ? variationScoped.length
        : st.multi && st.match==='exact'
          ? (active ? exactCount : matchingNotes(feed,{subjects:[...st.subjects,id],match:'exact'}).length)
          : st.variations.length===0 && Number.isFinite(Number(b.dataset.subjectBaselineCount))
            ? Number(b.dataset.subjectBaselineCount)
            : variationScoped.filter(n => JSON.parse(n.dataset.subjects || '[]').includes(id)).length;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
      const c = b.querySelector('[data-count]');
      if (c) c.textContent = count;
      const dead = !active && count === 0;
      b.classList.toggle('is-zero', dead);
      b.disabled = dead;
      b.title = id === 'all'
        ? (active ? 'All subjects selected' : 'Show all subjects (' + count + ' notes)')
        : st.multi && st.match==='exact'
          ? (active ? 'Clear ' + subjectName(id) : 'Adding ' + subjectName(id) + ' gives ' + count + ' exact matching notes')
          : dead ? subjectName(id) + ' has no matching notes'
          : active ? 'Clear ' + subjectName(id) : subjectName(id) + ' (' + count + ' matching notes)';
    });

    // Row 2: TOPICS pills with live cross-facet counts ("All" shows the topic-facet pool size)
    variationPills.forEach(b => {
      const id = b.dataset.filterVariation;
      const active = id === 'all' ? st.variations.length === 0 : st.variations.includes(id);
      const count = id === 'all'
        ? subjectScoped.length
        : subjectScoped.filter(n => {
          const assigned = JSON.parse(n.dataset.variations || JSON.stringify([n.dataset.variation]));
          return assigned.includes(id);
        }).length;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
      const c = b.querySelector('[data-count]');
      if (c) c.textContent = count;
      const dead = !active && count === 0;
      b.classList.toggle('is-zero', dead);
      b.disabled = dead;
      b.title = id === 'all'
        ? (active ? 'All topics selected' : 'Show all topics (' + count + ' notes)')
        : dead ? variationName(id) + ' has no matching notes'
        : active ? 'Clear ' + variationName(id) : variationName(id) + ' (' + count + ' matching notes)';
    });

    const chips = (ids, cls, attr, nameOf) => ids.map(id =>
      `<button type="button" class="scope-chip ${cls}" data-remove-${attr}="${id}" title="Clear ${nameOf(id)}">${nameOf(id)}</button>`).join('');

    let html = st.subjects.length
      ? `<span class="scope-group"><span class="scope-label">${st.subjects.length === 1 ? 'Subject:' : 'Subjects:'}</span>${chips(st.subjects, 'is-subject', 'subject', subjectName)}</span>`
      : '';

    const selectionControls = `<span class="filter-selection-label">Select</span><span class="filter-selection-mode" role="group" aria-label="Selection mode"><button type="button" data-selection-mode="single" aria-pressed="${!st.multi}" title="Select one item">One</button><button type="button" data-selection-mode="multi" aria-pressed="${st.multi}" title="Select multiple items">Multiple</button></span>`;
    let matchControls='';
    if(st.multi){
      const exactTitle=exactUsable
        ? `Show ${exactCount} ${exactCount===1?'topic':'topics'} assigned to exactly the selected subjects`
        : 'No exact matches for the current selection';
      matchControls = `<span class="match-toggle"><span class="filter-selection-label">Match</span><span class="match-switch" role="group" aria-label="Subject match mode">`
        + `<button type="button" class="match-button${st.match==='loose'?' active':''}" data-match-mode="loose" aria-pressed="${st.match==='loose'}" title="Show ${looseCount} topics that include any of the selected subjects" aria-label="Loose match: ${looseCount} ${looseCount===1?'topic':'topics'}">Loose <span class="loose-match-count" data-loose-count>${looseCount}</span></button>`
        + `<button type="button" class="match-button${st.match==='exact'?' active':''}${exactUsable?'':' is-off'}" data-match-mode="exact" aria-pressed="${st.match==='exact'}"${exactUsable?'':' disabled'} title="${exactTitle}" aria-label="Exact match: ${exactCount} ${exactCount===1?'topic':'topics'}">Exact <span class="exact-match-count" data-exact-count>${exactCount}</span></button>`
        + `</span></span>`;
    }

    if(st.subjects.length && st.variations.length) html += `<span class="scope-dot" aria-hidden="true">·</span>`;

    html += st.variations.length
      ? `<span class="scope-group"><span class="scope-label">${st.variations.length === 1 ? 'Topic:' : 'Topics:'}</span>${chips(st.variations, 'is-variation', 'variation', variationName)}</span>`
      : '';

    const count = matchingNotes(feed).length;
    const total=feed._notes?.length ?? feed.querySelectorAll('[data-list-panel] [data-note]').length;
    const filtered=st.subjects.length>0||st.variations.length>0;
    const resultCount=feed.querySelector('[data-filter-result-count]');
    if(resultCount)resultCount.textContent='· '+(filtered?count+'/'+total:total);
    const filterTrigger=feed.querySelector('[data-filter-dropdown]');
    if(filterTrigger){
      const resultLabel=filtered?`${count} of ${total} topics match`:`${total} topics`;
      filterTrigger.setAttribute('aria-label',`Subjects & Topics, ${resultLabel}`);
      filterTrigger.title=resultLabel;
    }
    scope.innerHTML = html;
    const selectedToggle=feed.querySelector('[data-selected-filters-toggle]');
    if(selectedToggle){
      if(!filtered)selectedToggle.setAttribute('aria-expanded','true');
      selectedToggle.hidden=!filtered;
      scope.hidden=!filtered||selectedToggle.getAttribute('aria-expanded')!=='true';
      const selectedLabel=scope.hidden?'Show selected filters':'Hide selected filters';
      selectedToggle.setAttribute('aria-label',selectedLabel);selectedToggle.title=selectedLabel;
      feed.querySelector('.page-filter-pin').classList.toggle('has-selected-filters',filtered);
    }
    const selectionHost=feed.querySelector("[data-filter-selection-controls]");
    if(selectionHost)selectionHost.innerHTML=selectionControls;
    const matchHost=feed.querySelector('[data-filter-match-controls]');
    if(matchHost){matchHost.innerHTML=matchControls;matchHost.hidden=!st.multi;}



    // Keep note subjects synchronized with their filter selections.
    feed.querySelectorAll('.note-learning-label [data-topic-subject]').forEach(button => {
      const active=st.subjects.includes(button.dataset.topicSubject);
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',String(active));
      button.title=(active?'Clear ':'Filter by ')+button.textContent.trim()+(active?' filter':'');
    });

    // Sync the highlighted variation chips on visible cards (List and Content panels).
    feed.querySelectorAll('[data-topic-variation]').forEach(b => {
      const active = st.variations.includes(b.dataset.topicVariation);
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
      const label = b.textContent.trim();
      b.title = active ? `Clear ${label} filter` : `Filter by ${label}`;
    });

    return matchingNotes(feed);
  }
  function filterFeed(feed) {
    const q = ''; // Popup search never changes the underlying feed.
    const st = feedState(feed);
    const matching = renderScope(feed);
    const searched = matching.filter(n => q === '' || q.split(/\s+/).every(term => (n.dataset.search || '').includes(term)));
    const signature=JSON.stringify([st,q]);
    if(feed._filterSignature!==undefined&&feed._filterSignature!==signature){feed._page=1;updatePageURL(feed);}
    feed._filterSignature=signature;
    const initialPage=!feed._page;
    if(initialPage){const requested=Number(feed.dataset.initialPage);feed._page=Number.isInteger(requested)&&requested>0?requested:1;}
    const lastPage=Math.max(1,Math.ceil(searched.length/pageSize()));
    if(feed._page>lastPage){
      feed._page=lastPage;
      if(initialPage){
        // Saved page sizes can have fewer pages than Hugo's generated routes.
        // Replace this visit so Back does not return to the invalid address.
        const url=new URL(location.href);
        url.pathname=pageURL(feed,lastPage);
        location.replace(url.href);
        return searched.length;
      }
      updatePageURL(feed);
    }
    const start=(feed._page-1)*pageSize();
    if(feed._notes){
      renderFeedPage(feed,searched.slice(start,start+pageSize()),start);
    }else{
      const included=new Set(searched.slice(start,start+pageSize()).map(n=>n.dataset.topic));
      feed.querySelectorAll('[data-list-panel] [data-note]').forEach(n=>n.hidden=!included.has(n.dataset.topic));
      feed.querySelectorAll('[data-content-note]').forEach(n=>n.hidden=!included.has(n.dataset.topic));
      searched.forEach((n,i)=>{const index=n.querySelector('.note-index');if(index)index.textContent=String(i+1).padStart(2,'0');});
    }
    const count=feed.querySelector('.scope-count');if(count)count.textContent=`${searched.length} ${searched.length===1?'topic':'topics'}`;
    renderPagination(feed,searched.length);
    if(!feed._notes&&feed.id==='home')document.getElementById('notes-initial-page-style')?.remove();
    const empty=feed.querySelector('[data-empty]');if(empty)empty.hidden=searched.length!==0;
    return searched.length;
  }
  function updateAll(){
    feeds().forEach(filterFeed);
  }
  function collapseToSingle(feed) {
    const st = feedState(feed);
    if (st.subjects.length > 1) st.subjects = [st.subjects[st.subjects.length - 1]];
    if (st.variations.length > 1) st.variations = [st.variations[st.variations.length - 1]];
    if (st.match === 'exact') st.match = 'loose';
  }
  // Reuse the same preloaded preview as All. Inert source preserves original
  // math/diagram markup independently of renderer changes to the visible card.
  function preloadedNotePreview(btn) {
    const row=btn.closest('[data-note]'),feed=row?.closest('[data-feed]');
    if(!row||!feed)return null;
    const card=[...feed.querySelectorAll('[data-content-panel] [data-content-note]')]
      .find(card=>card.dataset.topic===row.dataset.topic);
    return card?.querySelector('template[data-note-preview-source]') ?? null;
  }
  const previewCache = new Map();
  async function loadNotePreview(url) {
    if (previewCache.has(url)) return previewCache.get(url);
    const html = await fetch(url).then(r => r.text());
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const body = doc.querySelector('.reader .content-prose') || doc.querySelector('.content-prose') || doc.querySelector('.prose');
    const content = body ? body.innerHTML : '';
    previewCache.set(url, content);
    return content;
  }
  // Late-injected content bypasses the initial render passes, so re-run them
  // here: MathJax for inline/display math, and the editor-tag/algorithm renderers
  // via their event hooks. Tables and writing blocks are already styled server-side.
  async function renderInjectedPreview(panel) {
    return window.DycoaiMath.render(panel,0);
  }
  async function openPreview(panel, btn) {
    if(!panel.dataset.loaded){
      panel.classList.add('math-render-deferred','math-coordinated');
      panel.dataset.mathState='pending';panel.setAttribute('aria-busy','true');
    }
    panel.hidden = false;
    if (panel.dataset.loaded) {
      await renderInjectedPreview(panel);
      return;
    }
    const preloaded=preloadedNotePreview(btn);
    if(preloaded){
      panel.replaceChildren(preloaded.content.cloneNode(true));
      panel.dataset.loaded='true';
      await renderInjectedPreview(panel);
      return;
    }
    panel.innerHTML = '<span class="note-preview-loading">Loading preview…</span>';
    try {
      const content = await loadNotePreview(btn.dataset.notePreview);
      panel.innerHTML = content || '<span class="note-preview-loading">No preview available.</span>';
      panel.dataset.loaded = 'true';
      await renderInjectedPreview(panel);
    } catch (_) {
      panel.classList.remove('math-coordinated','math-render-deferred');
      panel.removeAttribute('aria-busy');
      panel.innerHTML = '<span class="note-preview-loading">Preview unavailable.</span>';
    }
  }
  document.addEventListener('click', async e => {
    const bottomClose=e.target.closest('[data-note-preview-close]');
    if(bottomClose){
      const row=bottomClose.closest('.note-row'),toggle=row?.querySelector('[data-note-preview]');
      if(!toggle||toggle.getAttribute('aria-expanded')!=='true')return;
      const visibleRows=[...row.parentElement.querySelectorAll(':scope > .note-row:not([hidden])')];
      const next=visibleRows[visibleRows.indexOf(row)+1];
      const anchor=next||row;
      const edge=next?'top':'bottom';
      const before=anchor.getBoundingClientRect()[edge];
      toggle.click();
      const shift=anchor.getBoundingClientRect()[edge]-before;
      window.scrollBy({top:shift,behavior:'instant'});
      (next?.querySelector('[data-note-preview]')||toggle).focus({preventScroll:true});
      return;
    }
    const btn = e.target.closest('[data-note-preview]');
    if (!btn) return;
    const row = btn.closest('.note-row');
    const panel = row?.querySelector('.note-inline-preview');
    if (!panel) return;
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    btn.setAttribute('aria-label', open ? 'Preview this Topic' : 'Close preview');
    if (open) { panel.hidden = true; return; }
    await openPreview(panel, btn);
  });
  // On small screens academic tables scroll instead of shrinking equations or clipping cells.
  document.querySelectorAll('.prose table').forEach(t=> {
    if(t.parentElement?.classList.contains('table-scroll'))return;
    const wrap=document.createElement('div');wrap.className='table-scroll';t.before(wrap);wrap.appendChild(t);
  });
  // Page reset: clear everything selected on THIS page (subject/topic filters,
  // Multi-select, match mode, universal Preview mode, any open single-note
  // preview, search text and pagination) and return to the initial state.
  // Settings preferences (appearance, typography, layout, topics per page,
  // compact/snippets/kinds) are deliberately untouched.
  function resetPage() {
    document.dispatchEvent(new Event('dycoai:search-reset'));
    feeds().forEach(feed => {
      const st = feedState(feed);
      st.multi = false; st.match = 'loose'; st.subjects = []; st.variations = [];
      feed._page = 1;
    });
    // Close every open single-note preview without re-fetching anything.
    document.querySelectorAll('[data-note-preview][aria-expanded="true"]').forEach(btn => {
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Preview this Topic');
      const panel = btn.closest('.note-row')?.querySelector('.note-inline-preview');
      if (panel) panel.hidden = true;
    });
    // Universal Preview mode off = List mode.
    mode = 'list';
    applyMode();
    // Repaint pills, counts, rows and pagination from the cleared state.
    feeds().forEach(feed => { filterFeed(feed); updatePageURL(feed); });
    updateAll();
    document.querySelector('[data-page-reset]')?.blur();
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-page-reset]')) { resetPage(); }
  });
  // Avoid a nested scroller: tall filters stay in normal page flow on small windows.
  feeds().forEach(feed => {
    const pin=feed.querySelector('.page-filter-pin');if(!pin)return;
    const header=document.querySelector('.topbar');
    const update=()=>{
      const available=innerHeight-(header?header.getBoundingClientRect().height:0);
      pin.classList.toggle('filters-too-tall',pin.offsetHeight>available*.4);
    };
    const observer=new ResizeObserver(update);
    observer.observe(pin);if(header)observer.observe(header);
    window.addEventListener('resize',update);
    update();
  });
  feeds().forEach(initializeFeed);
  syncPageSizeSettings();applyReaderOptions();applyMode();updateAll();
  document.addEventListener('click',e=> {
    const btn=e.target.closest('button, a[data-topic-page]');if(!btn)return;
    if(btn.matches('[data-page-size-preset]')){setPageSize(btn.dataset.pageSizePreset);return;}
    if(btn.matches('[data-page-size-minus],[data-page-size-plus]')){const next=pageSize()+(btn.matches('[data-page-size-plus]')?2:-2);setPageSize(next);return;}
    if(btn.matches('[data-topic-page]')){if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const feed=btn.closest('[data-feed]');if(feed.dataset.feedError==='true')return;e.preventDefault();feed._page=Number(btn.dataset.topicPage);filterFeed(feed);updatePageURL(feed);const active=feed.querySelector('[aria-current="page"]');if(active)active.focus({preventScroll:true});feed.querySelector('.topic-paper').scrollIntoView({behavior:'auto',block:'start'});return;}
    if(btn.matches('[data-selection-mode]')){
      const feed=btn.closest('[data-feed]');const st=feedState(feed);
      st.multi=btn.dataset.selectionMode==='multi';
      if(!st.multi)collapseToSingle(feed);
      filterFeed(feed);feed.querySelector(`[data-selection-mode="${st.multi?'multi':'single'}"]`)?.focus({preventScroll:true});return;
    }
    if(btn.matches('[data-match-mode]')){
      const feed=btn.closest('[data-feed]');const st=feedState(feed);
      const match=btn.dataset.matchMode;st.match=match;filterFeed(feed);feed.querySelector(`[data-match-mode="${match}"]`)?.focus({preventScroll:true});return;
    }
    if(btn.matches('[data-remove-subject],[data-remove-variation]')){
      const feed=btn.closest('[data-feed]');const st=feedState(feed);
      if(btn.matches('[data-remove-subject]'))st.subjects=st.subjects.filter(x=>x!==btn.dataset.removeSubject);
      else st.variations=st.variations.filter(x=>x!==btn.dataset.removeVariation);
      filterFeed(feed);return;
    }
    if(btn.matches('[data-topic-subject], [data-topic-variation]')){
      const feed=btn.closest('[data-feed]');if(!feed)return;
      const st=feedState(feed);
      if(btn.matches('[data-topic-subject]'))st.subjects=toggleMember(st.subjects,btn.dataset.topicSubject,st.multi);
      else st.variations=toggleMember(st.variations,btn.dataset.topicVariation,st.multi);
      filterFeed(feed);return;
    }
    if(btn.matches('[data-filter-subject],[data-filter-variation]')){
      if(btn.disabled)return;
      const feed=btn.closest('[data-feed]');const st=feedState(feed);
      if(btn.matches('[data-filter-subject]'))st.subjects=btn.dataset.filterSubject==='all'?[]:toggleMember(st.subjects,btn.dataset.filterSubject,st.multi);
      else st.variations=btn.dataset.filterVariation==='all'?[]:toggleMember(st.variations,btn.dataset.filterVariation,st.multi);
      filterFeed(feed);return;
    }
    if(btn.matches('[data-view-toggle]')){mode=(mode==='content')?'list':'content';applyMode();return;}
    if(btn.matches('[data-focus-subject]')){
      const feed=document.querySelector('#home[data-feed]') || document.querySelector('[data-feed]');
      if(!feed)return;
      const st=feedState(feed);
      const target=btn.dataset.focusSubject;
      const newTarget=st.subjects[0]===target&&st.subjects.length===1?[]:[target];
      st.subjects=newTarget;filterFeed(feed);
      feed.scrollIntoView({behavior:'smooth',block:'start'});
      return;
    }
    if(btn.matches('[data-scope]')){const ctl=btn.closest('[data-scope-controller]');ctl.querySelectorAll('[data-scope]').forEach(x=>x.classList.toggle('active',x===btn));ctl.querySelectorAll('[data-scope-panel]').forEach(p=>{p.hidden=p.dataset.scopePanel!==btn.dataset.scope;});return;}
    if(btn.matches('[data-appearance-toggle]')){appearance=appearance==='dark'?'light':'dark';save('dycoai-appearance',appearance);save('pref-theme',appearance);applyReaderOptions();return;}

  });
  document.addEventListener('input',e=>{if(e.target.matches('[data-topics-per-page]'))previewPageSize(e.target.value);});
  document.addEventListener('change',e=>{
    if(e.target.matches('[data-topics-per-page]')){setPageSize(e.target.value);return;}
    if(e.target.matches('[data-filter-variation]')){const feed=e.target.closest('[data-feed]');const st=feedState(feed);st.variations=e.target.value==='all'?[]:[e.target.value];filterFeed(feed);}
  });

})();

/* accessible compact navigation for narrow headers. */
(()=>{const menu=document.querySelector('[data-header-menu]');if(!menu)return;const trigger=menu.querySelector('[data-header-menu-toggle]'),links=menu.querySelector('nav');
 const close=()=>{menu.classList.remove('is-open');trigger.setAttribute('aria-expanded','false')};
 trigger.addEventListener('click',()=>{const open=menu.classList.toggle('is-open');trigger.setAttribute('aria-expanded',String(open));});
 document.addEventListener('click',e=>{if(!menu.contains(e.target))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('is-open')){close();trigger.focus()}});
 links.addEventListener('click',e=>{if(e.target.closest('a'))close()});
 matchMedia('(max-width:1100px)').addEventListener('change',close);
})();
