/* Global full-content search. The index contains trusted, Hugo-rendered notes;
   query text is always inserted with textContent, never interpreted as HTML. */
(() => {
  'use strict';
  const normalize = value => String(value).normalize('NFC').toLocaleLowerCase();
  const wordsFor = query => [...new Set(normalize(query).trim().split(/\s+/).filter(Boolean))];
  const matches = (note, words, scope) => {
    const text = scope === 'title' ? note.titleText : note.titleText + ' ' + note.contentText;
    return words.every(word => text.includes(word));
  };
  function mathRanges(text) {
    const ranges = [];
    const escaped = index => {
      let slashes = 0;
      while (index > 0 && text[--index] === '\\') slashes++;
      return slashes % 2 === 1;
    };
    for (let i = 0; i < text.length; i++) {
      if (escaped(i)) continue;
      const open = ['\\(', '\\[', '$$', '$'].find(token => text.startsWith(token, i));
      if (!open) continue;
      const close = open === '\\(' ? '\\)' : open === '\\[' ? '\\]' : open;
      let end = i + open.length;
      while ((end = text.indexOf(close, end)) >= 0) {
        if (!escaped(end) && !(close === '$' && (text[end + 1] === '$' || text[end - 1] === '$'))) break;
        end += close.length;
      }
      if (end < 0) continue;
      ranges.push({start:i, end:end + close.length});
      i = end + close.length - 1;
    }
    return ranges;
  }
  function firstMatchExcerpt(text, words) {
    const lower = normalize(text);
    const offsets = words.map(word => lower.indexOf(word)).filter(offset => offset >= 0);
    if (!offsets.length) return '';
    const first = Math.min(...offsets);
    let start = Math.max(0, first - 65), end = Math.min(text.length, first + 170);
    // Expand either boundary rather than cutting through a TeX expression.
    for (const range of mathRanges(text)) {
      if (start > range.start && start < range.end) start = range.start;
      if (end > range.start && end < range.end) end = range.end;
    }
    return (start ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
  }
  // Pure matching helpers are shared by the separate development tests.
  if (typeof module !== 'undefined' && module.exports) { module.exports = {normalize, wordsFor, matches, firstMatchExcerpt, mathRanges}; return; }
  const dialog = document.querySelector('#topic-search');
  if (!dialog) return;
  const input = dialog.querySelector('input');
  const toolbar = dialog.querySelector('.topic-search-toolbar');
  function syncQueryControls() {toolbar.hidden = wordsFor(input.value).length === 0;}
  const results = dialog.querySelector('[data-search-results]');
  const count = dialog.querySelector('[data-search-count]');
  const more = dialog.querySelector('[data-search-more]');
  const scroll = dialog.querySelector('.topic-search-scroll');
  const batch = 10, snippets = 2;
  let includeTasks = false;
  let previewMode = false, renderedQuery = '';
  let scope = 'all', indexPromise, found = [], shown = 0, revision = 0, active = -1, timer, opener;
  let renderQueue = Promise.resolve();
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  function safeURL(value) {
    try { const url = new URL(value, location.href); return url.origin === location.origin && /^https?:$/.test(url.protocol) ? url.href : null; } catch (_) { return null; }
  }
  function cleanHTML(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    template.content.querySelectorAll('script,style,iframe,object,embed,form,input,button,base,link,meta,[data-dycoai-preview-boundary]').forEach(node => node.remove());
    template.content.querySelectorAll('*').forEach(node => {
      for (const attr of [...node.attributes]) {
        if (/^on/i.test(attr.name) || ['srcdoc','autofocus','id','name'].includes(attr.name)) node.removeAttribute(attr.name);
        if (['href','src','xlink:href'].includes(attr.name) && !/^(?:https?:|\/|\.\.?\/|#)/i.test(attr.value)) node.removeAttribute(attr.name);
      }
    });
    return template;
  }
  function prepare(record, withTasks = false) {
    const template = cleanHTML(record.html);
    if (!withTasks) template.content.querySelectorAll('[data-writing-block="task-instruction"],.writing-task-instruction').forEach(node => node.remove());
    const blocks = [];
    function visit(parent) {
      for (const node of parent.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
          if (node.textContent.trim()) {const p = make('p', '', node.textContent); add(p);}
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          if (node.matches('div,section,article') && !node.matches('[data-algorithm],.writing-block,.highlight,.table-scroll,.dycoai-references')) visit(node);
          else add(node);
        }
      }
    }
    function add(node) {
      const copy = node.cloneNode(true);
      copy.querySelectorAll('.dycoai-algorithm-error').forEach(e => e.remove());
      const text = copy.textContent.trim();
      if (!text && !copy.querySelector('img,svg,math')) return;
      const kind = copy.matches('[data-algorithm]') ? 'Algorithm' : copy.matches('[data-mermaid],.mermaid') || copy.querySelector('[data-mermaid]') ? 'Diagram' : copy.matches('table,.table-scroll') || copy.querySelector('table') ? 'Table' : copy.matches('pre,.highlight') ? 'Code' : /\\[([]|\$/.test(text) || copy.querySelector('math') ? 'Equation' : copy.matches('.writing-block') ? 'Writing block' : 'Text';
      blocks.push({html:node.outerHTML,text,search:normalize(text),kind});
    }
    visit(template.content);
    const titleBox = document.createElement('textarea');titleBox.innerHTML = record.title;
    const title = titleBox.value;
    return {publishDate:record.publishDate,readingTime:record.readingTime ?? 0,fullHTML:template.innerHTML,subjects:record.subjects || [],variations:record.variations || (record.variation ? [record.variation] : []),title,titleText:normalize(title),url:safeURL(record.url),variation:record.variation || 'Topic',blocks,contentText:blocks.map(b=>b.search).join(' ')};
  }
  async function loadIndex() {
    if (!indexPromise) indexPromise = fetch(dialog.dataset.indexUrl, {credentials:'same-origin'})
      .then(response => {if (!response.ok) throw new Error('Search index unavailable');return response.json();})
      .then(data => {if (!Array.isArray(data.notes)) throw new Error('Invalid search index');return data.notes.map(record => ({included:prepare(record,true),excluded:prepare(record,false)}));})
      .catch(error => {indexPromise = undefined;throw error;});
    const records = await indexPromise;
    return records.map(record => includeTasks ? record.included : record.excluded).filter(note => note.url);
  }
  function highlight(root, words) {
    if (!words.length) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];while(walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent || parent.closest('mark,script,style,annotation,.MJX_Assistive_MathML,.katex-mathml,.dycoai-algorithm-input,.search-list-math,pre[data-mermaid]:not([data-processed])')) continue;
      const text=node.textContent, lower=normalize(text);
      if (!words.some(word=>lower.includes(word))) continue;
      if (parent.closest('mjx-container,math,.katex')) {parent.classList.add('search-math-match');continue;}
      if (parent.namespaceURI === 'http://www.w3.org/2000/svg') {parent.classList.add('search-svg-match');continue;}
      const fragment=document.createDocumentFragment();let pos=0;
      while(pos<text.length) {
        let at=-1, term='';
        for(const word of words) {const i=lower.indexOf(word,pos);if(i>=0&&(at<0||i<at||i===at&&word.length>term.length)){at=i;term=word;}}
        if(at<0){fragment.append(text.slice(pos));break;}
        fragment.append(text.slice(pos,at));fragment.append(make('mark','search-match',text.slice(at,at+term.length)));pos=at+term.length;
      }
      node.replaceWith(fragment);
    }
    // MathJax's CHTML glyphs often carry their character in data-c, not text.
    root.querySelectorAll('mjx-c[data-c]').forEach(node => {
      const char=normalize(String.fromCodePoint(parseInt(node.dataset.c,16)));
      if(words.some(word=>word===char)) node.classList.add('search-math-match');
    });
  }
  function excerpt(block, words) {
    // Rich entities remain intact. Only ordinary prose is shortened.
    if(block.kind!=='Text' || block.text.length<=360) return block.html;
    const positions=words.map(w=>block.search.indexOf(w)).filter(i=>i>=0);
    const start=Math.max(0,(positions.length?Math.min(...positions):0)-100);
    const p=make('p','',(start?'…':'')+block.text.slice(start,start+360)+(start+360<block.text.length?'…':''));return p.outerHTML;
  }
  async function typeset(root, words) {
    document.dispatchEvent(new CustomEvent('dycoai:preview-content',{detail:root}));
    if(root.querySelector('[data-algorithm]')) {
      for(let n=0;n<40&&root.isConnected&&root.querySelector('.dycoai-algorithm-input[hidden]');n++) await new Promise(r=>setTimeout(r,250));
    }
    if(root.querySelector('[data-mermaid]')) {
      // The module may still be loading when a fast first query arrives.
      for(let n=0;n<40&&root.isConnected&&!window.DycoaiRenderMermaid;n++) await new Promise(r=>setTimeout(r,100));
      if(window.DycoaiRenderMermaid) await window.DycoaiRenderMermaid(root);
    }
    if(root.classList.contains('search-blocks') || /\\[([]|\$/.test(root.textContent)) {
      for(let n=0;n<60&&root.isConnected&&window.MathJax&&!window.MathJax.typesetPromise;n++) await new Promise(r=>setTimeout(r,100));
      if(root.isConnected) await window.MathJax?.startup?.promise;
      if(root.isConnected&&window.MathJax?.typesetPromise) {
        await window.MathJax.typesetPromise([root]);
      }
    }
    if(root.isConnected) {
      root.querySelectorAll('.search-list-math[data-search-math-match="true"]').forEach(math => {
        if (math.querySelector('mjx-container')) math.classList.add('search-math-match');
      });
      highlight(root,words);
    }
  }
  function enqueue(root, words) {
    renderQueue=renderQueue.catch(()=>{}).then(async()=>{if(root.isConnected) await typeset(root,words);})
      .catch(error=>{if(root.isConnected){root.append(make('p','search-render-warning','Some formatting could not load. The complete source remains available.'));highlight(root,words);}console.warn('Search formatting:',error);});
  }
  function addBlocks(article, blocks, words, start, end) {
    let container=article.querySelector('.search-blocks');
    if (!container) {
      container=make('div','search-blocks content-prose prose');
      article.classList.add('note-card');article.append(container);
    }
    blocks.slice(start,end).forEach(block=>{
      const original=document.createElement('template');
      original.innerHTML=excerpt(block,words);container.append(original.content);
    });enqueue(container,words);
  }
  function appendBatch() {
    const words=wordsFor(input.value);
    const next=found.slice(shown,shown+batch);
    next.forEach(note=>{
      const article=make('article','search-result'+(!words.length?' search-recent-note':''));
      const title=make('a','search-result-title',note.title);title.href=note.url;
      title.replaceChildren();
      if (note.subjects.length) {
        const prefix=make('span','search-subject-prefix');
        prefix.append(make('span','search-subject-label',note.subjects[0]+': '));title.append(prefix);
      }
      const titleText=make('span','search-note-title-text',note.title);title.append(titleText);
      const line=make('div','search-recent-titleline');line.append(title);
      const variations=make('span','search-recent-variations');
      note.variations.forEach(label=>variations.append(make('span','search-recent-variation',label)));
      line.append(variations);article.append(line);
      if (note.subjects.length > 1) {
        const additional=make('div','search-additional-subjects','Also in: ');
        const labels=make('span','search-subject-prefix');
        labels.append(make('span','search-subject-label',note.subjects.slice(1).join(' · ')));
        additional.append(labels);article.append(additional);
      }
      enqueue(titleText,words);
      if (previewMode && words.length) {
        const metadata=make('div','preview-note-metadata search-preview-metadata');
        if(note.subjects.length)metadata.append(make('span','search-subject-prefix',note.subjects.join(' · ')));
        metadata.append(variations);
        const details=[note.publishDate,note.readingTime+' min read'].filter(Boolean).join(' · ');
        metadata.append(make('span','search-preview-date',details));
        article.insertBefore(metadata,line);
        title.querySelector('.search-subject-prefix')?.remove();
        article.querySelector('.search-additional-subjects')?.remove();
      }

      // Scope selects matching notes; Preview independently controls body display.
      if (scope === 'title') {
        if (previewMode && words.length) {
          article.classList.add('note-card');
          const body=make('div','search-blocks content-prose prose search-full-note');
          body.innerHTML=note.fullHTML;article.append(body);enqueue(body,words);
        }
        results.append(article);return;
      }
      // List mode adds only a short excerpt around the first body match.
      // The existing rich Preview path below is intentionally unchanged.
      if (!previewMode && words.length) {
        const text = firstMatchExcerpt(note.blocks.map(block => block.text).join(' '), words);
        if (text) {
          const snippet = make('p', 'search-list-excerpt');
          let cursor = 0;
          for (const range of mathRanges(text)) {
            snippet.append(text.slice(cursor, range.start));
            const source = text.slice(range.start, range.end);
            const math = make('span', 'search-list-math', source);
            if (words.some(word => normalize(source).includes(word))) math.dataset.searchMathMatch = 'true';
            snippet.append(math);cursor = range.end;
          }
          snippet.append(text.slice(cursor));article.append(snippet);
          enqueue(snippet, words);
        }
        results.append(article);return;
      }
      const blocks=!words.length?[]:scope!=='title'?note.blocks.filter(b=>words.some(w=>b.search.includes(w))):note.blocks.slice(0,1);
      if(blocks.length) addBlocks(article,blocks,words,0,snippets);
      if(blocks.length>snippets) {
        const expand=make('button','search-more-matches',`Show ${blocks.length-snippets} more matching blocks`);expand.type='button';expand.setAttribute('aria-expanded','false');
        expand.onclick=()=>{expand.setAttribute('aria-expanded','true');addBlocks(article,blocks,words,snippets,blocks.length);expand.remove();};article.append(expand);
      }
      results.append(article);
    });shown+=next.length;more.hidden=shown>=found.length;more.textContent=`Load ${Math.min(batch,found.length-shown)} more`;
    count.textContent=words.length?`${found.length} matching ${found.length===1?'note':'notes'} · ${shown} shown`:`${shown} of ${found.length} recently published notes`;
  }
  function renderFound(limit = batch) {
    active = -1;
    window.MathJax?.typesetClear?.([results]);results.replaceChildren();shown = 0;
    const recent = !wordsFor(input.value).length;
    dialog.classList.toggle('showing-recent-notes', recent);
    do { appendBatch(); } while (shown < limit && shown < found.length);
    if (!found.length) results.append(make('p','search-message','No matching Topics. Try another word or search scope.'));
  }
  let queryFound=[], selectedSubject='', selectedVariation='', facetSignature='';
  const facets=dialog.querySelector('[data-search-facets]');
  function facetMatch(note) {
    return (!selectedSubject || note.subjects.includes(selectedSubject)) && (!selectedVariation || note.variations.includes(selectedVariation));
  }
  function renderFacets() {
    facets.replaceChildren();facets.hidden=!queryFound.length;
    const groups=[{key:'subject',label:'Subjects',field:'subjects',selected:selectedSubject,other:note=>!selectedVariation||note.variations.includes(selectedVariation),className:'subject-pill'},
      {key:'variation',label:'Topics',field:'variations',selected:selectedVariation,other:note=>!selectedSubject||note.subjects.includes(selectedSubject),className:'variation-pill'}];
    for(const group of groups) {
      const baselineCounts=new Map();
      queryFound.forEach(note=>new Set(note[group.field]).forEach(label=>baselineCounts.set(label,(baselineCounts.get(label)||0)+1)));
      const labels=[...baselineCounts.keys()].sort((a,b)=>baselineCounts.get(b)-baselineCounts.get(a)||a.localeCompare(b));
      if(!labels.length)continue;
      const row=make('div','filter-row');row.setAttribute('role','group');row.setAttribute('aria-label',group.key==='subject'?'Filter search results by Subject':'Filter search results by Topic variation');
      row.append(make('span','filter-row-label',group.label));
      const pills=make('div','filter-pills'),pool=queryFound.filter(group.other);
      for(const label of ['',...labels]) {
        const total=label?pool.filter(note=>note[group.field].includes(label)).length:pool.length;
        const active=group.selected===label;
        const button=make('button',group.className+(active?' active':'')+(total===0?' is-zero':''),label||'All');button.type='button';
        button.dataset.searchFacet=group.key;button.dataset.searchFacetValue=label;
        button.setAttribute('aria-pressed',String(active));button.setAttribute('aria-label',(label||'All')+', '+total+' matching notes');
        button.disabled=total===0&&!active;
        button.append(make('span','pill-count',String(total)));pills.append(button);
      }
      row.append(pills);facets.append(row);
    }
  }
  function applyFacets() {
    found=queryFound.filter(facetMatch);renderFacets();scroll.scrollTop=0;renderFound();
  }
  facets.addEventListener('click',event=>{
    const button=event.target.closest('[data-search-facet]');if(!button||button.disabled)return;
    if(renderedQuery!==input.value){clearTimeout(timer);void search();return;}
    const key=button.dataset.searchFacet,value=button.dataset.searchFacetValue;
    if(key==='subject')selectedSubject=selectedSubject===value?'':value;
    else selectedVariation=selectedVariation===value?'':value;
    applyFacets();
    [...facets.querySelectorAll('button')].find(b=>b.dataset.searchFacet===key&&b.dataset.searchFacetValue===value)?.focus();
  });
  async function search() {
    syncQueryControls();
    const version=++revision;active=-1;shown=0;more.hidden=true;facets.hidden=true;
    // Release MathJax's references before replacing previously typeset results.
    window.MathJax?.typesetClear?.([results]);results.replaceChildren(make('p','search-message','Loading Topics…'));
    try {
      const notes=await loadIndex();if(version!==revision||!dialog.open)return;
      queryFound=notes.filter(note=>matches(note,wordsFor(input.value),scope));renderedQuery=input.value;
      const signature=JSON.stringify([input.value,scope,includeTasks]);
      if(signature!==facetSignature){selectedSubject='';selectedVariation='';facetSignature=signature;}
      applyFacets();
    } catch(_) {if(version!==revision)return;count.textContent='Search unavailable';results.replaceChildren(make('p','search-message','The search index could not load.'));
      const retry=make('button','search-retry','Retry');retry.type='button';retry.onclick=search;results.append(retry);}
  }
  function open(trigger) {if(dialog.open)return;opener=trigger || (document.activeElement===document.body?document.querySelector('[data-search-open]'):document.activeElement);dialog.showModal();document.documentElement.classList.add('topic-search-open');input.focus();void search();}
  document.querySelectorAll('[data-search-open]').forEach(button=>button.addEventListener('click',()=>open(button)));
  dialog.querySelector('[data-search-close]').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{revision++;document.documentElement.classList.remove('topic-search-open');opener?.focus();});
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();});
  input.addEventListener('input',()=>{syncQueryControls();clearTimeout(timer);revision++;timer=setTimeout(search,100);});
  const scopeToggle = dialog.querySelector('[data-search-scope-toggle]');
  scopeToggle.onclick = () => {
    scope = scope === 'all' ? 'title' : 'all';
    scopeToggle.setAttribute('aria-checked', String(scope === 'title'));
    syncTaskToggle();
    clearTimeout(timer);void search();
  };
  const taskToggle = dialog.querySelector('[data-search-tasks]');
  function syncTaskToggle() {
    const titlesOnly = scope === 'title';
    taskToggle.disabled = titlesOnly && !previewMode;
    // Retain one preference across scopes; title-list mode has no body to control.
    taskToggle.setAttribute('aria-checked', String(!taskToggle.disabled && includeTasks));
  }
  taskToggle.onclick = () => {
    if (taskToggle.disabled) return;
    includeTasks = !includeTasks;
    syncTaskToggle();
    clearTimeout(timer);void search();
  };
  more.onclick=appendBatch;
  const previewToggle = dialog.querySelector('[data-search-preview]');
  previewToggle.onclick = () => {
    previewMode = !previewMode;
    syncTaskToggle();
    previewToggle.setAttribute('aria-checked', String(previewMode));
    if (renderedQuery !== input.value) {clearTimeout(timer);void search();return;}
    const top = scroll.scrollTop;
    renderFound(shown);scroll.scrollTop = top;
  };
  document.addEventListener('keydown',event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();open();return;}
    if(!dialog.open)return;
    if(event.key==='Escape'){event.preventDefault();dialog.close();return;}
    const links=[...results.querySelectorAll('.search-result-title')];
    if(['ArrowDown','ArrowUp'].includes(event.key)&&links.length){event.preventDefault();active=(active+(event.key==='ArrowDown'?1:-1)+links.length)%links.length;links.forEach((a,i)=>a.classList.toggle('search-selected',i===active));links[active].scrollIntoView({block:'nearest'});}
    if(event.key==='Enter'&&links.length&&document.activeElement===input){event.preventDefault();links[Math.max(0,active)].click();}
  });
  document.addEventListener('dycoai:search-reset',()=>{selectedSubject='';selectedVariation='';facetSignature='';includeTasks=false;taskToggle.disabled=false;taskToggle.setAttribute('aria-checked','false');previewMode=false;previewToggle.setAttribute('aria-checked','false');input.value='';scope='all';scopeToggle.setAttribute('aria-checked','false');if(dialog.open)void search();});
  document.addEventListener('dycoai:mermaid-rendered',event=>{if(dialog.contains(event.detail))highlight(event.detail,wordsFor(input.value));});
  // Preserve previously shared /notes/?q= links, now opening the global console.
  const initial=new URLSearchParams(location.search).get('q');if(initial){input.value=initial;open();}
})();
