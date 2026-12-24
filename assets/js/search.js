/* Global full-content search. The index contains trusted, Hugo-rendered notes;
   query text is always inserted with textContent, never interpreted as HTML. */
(() => {
  'use strict';
  const normalize = value => String(value).normalize('NFC').toLocaleLowerCase();
  const wordsFor = query => {
    const terms = [];
    const pattern = /"([^"]*)"|“([^”]*)”|([^\s"“”]+)/g;
    for (const match of normalize(query).matchAll(pattern)) {
      const term = (match[1] ?? match[2] ?? match[3]).trim();
      if (term) terms.push(term);
    }
    return [...new Set(terms)];
  };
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
  const readingURL = safeURL(dialog.dataset.readingUrl);
  const homeURL = new URL(dialog.dataset.indexUrl, location.href);
  homeURL.pathname = homeURL.pathname.replace(/(?:search-index\.json|static-search\/manifest\.json)$/, '');
  homeURL.search = '';homeURL.hash = '';
  let initialParams = readRoute();
  let includeTasks = initialParams.get('tasks') !== '0';
  function routeSegment(value){return String(value).split(' ').map(word=>encodeURIComponent(word).replace(/-/g,'%2D')).join('-');}
  function decodeSegment(value){return value.split('-').map(word=>decodeURIComponent(word)).join(' ');}
  function readRoute(){
    const params=new URLSearchParams(location.search);
    if(document.querySelector('[data-integrated-page]') && location.hash.startsWith('#/')){
      try{
        const [path,extra='']=location.hash.slice(2).split('?');
        const [query,variation]=path.split('/');
        for(const [key,value] of new URLSearchParams(extra))params.set(key,value);
        params.set('q',decodeSegment(query||''));
        if(variation&&variation!=='all')params.set('variation',decodeSegment(variation));else params.delete('variation');
      }catch(_){/* Leave ordinary query parameters usable if a hash is malformed. */}
    }
    return params;
  }
  function integratedURL(params){
    const extra=new URLSearchParams(params);extra.delete('q');extra.delete('variation');
    if(extra.get('scope')==='all')extra.delete('scope');
    if(extra.get('tasks')==='1')extra.delete('tasks');
    if(extra.get('preview')==='0')extra.delete('preview');
    if(extra.get('from')===homeURL.pathname)extra.delete('from');
    return new URL(readingURL).pathname+'#/'+routeSegment(params.get('q')||'')+'/'+routeSegment((params.get('variation')||'all').toLowerCase())+(extra.size?'?'+extra:'');
  }
  let restoreFilters = true;
  let previewMode = initialParams.get('preview') === '1', renderedQuery = '';
  let scope = initialParams.get('scope') === 'title' ? 'title' : 'all', found = [], shown = 0, revision = 0, active = -1, timer, opener;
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
  function cleanHTML(html, preserveIDs = false) {
    const template = document.createElement('template');
    template.innerHTML = html;
    template.content.querySelectorAll('script,style,iframe,object,embed,form,input,button,base,link,meta,[data-dycoai-preview-boundary]').forEach(node => node.remove());
    template.content.querySelectorAll('*').forEach(node => {
      for (const attr of [...node.attributes]) {
        if (/^on/i.test(attr.name) || ['srcdoc','autofocus','name'].includes(attr.name) || (!preserveIDs && attr.name === 'id')) node.removeAttribute(attr.name);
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
    return {publishDate:record.publishDate,byline:record.byline || '',fullHTML:template.innerHTML,integrationHTML:cleanHTML(record.html,true).innerHTML,subjects:record.subjects || [],variations:record.variations || (record.variation ? [record.variation] : []),title,titleText:normalize(title),url:safeURL(record.url),variation:record.variation || 'Topic',blocks,contentText:blocks.map(b=>b.search).join(' ')};
  }
  const dividedCache=new Map(),noteBodies=new Map();
  async function dividedJSON(path){
    const url=safeURL(path);if(!url)throw Error('Invalid search resource URL');
    if(!dividedCache.has(url))dividedCache.set(url,fetch(url,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('Search resource unavailable');return r.json()}).catch(error=>{dividedCache.delete(url);throw error}));
    return dividedCache.get(url);
  }
  async function limited(items,action){
    let cursor=0;const output=new Array(items.length);
    await Promise.all(Array.from({length:Math.min(6,items.length)},async()=>{while(cursor<items.length){const i=cursor++;output[i]=await action(items[i],i)}}));return output;
  }
  function postingBucket(term){let h=0;for(const char of term)h=(Math.imul(h,33)+char.codePointAt(0))>>>0;return h%128;}
  async function hydrateNote(note){
    if(!noteBodies.has(note.bodyURL))noteBodies.set(note.bodyURL,dividedJSON(note.bodyURL).then(record=>({included:prepare(record,true),excluded:prepare(record,false)})).catch(error=>{noteBodies.delete(note.bodyURL);throw error}));
    const body=await noteBodies.get(note.bodyURL);Object.assign(note,includeTasks?body.included:body.excluded);return note;
  }
  async function loadIndex(){
    // Only versioned resources are immutable. Revalidate the manifest on every
    // search so an open page observes regenerated data without a hard reload.
    const response=await fetch(safeURL(dialog.dataset.indexUrl),{credentials:'same-origin',cache:'no-store'});
    if(!response.ok)throw Error('Search resource unavailable');
    const manifest=await response.json();
    if(manifest.version!==2)throw Error('Unsupported search index');
    const catalog=await dividedJSON(manifest.catalog);
    const records=catalog.map(n=>({...n,titleText:normalize(n.title),contentText:'',blocks:[]}));
    const variation=initialParams.get('variation');
    if(variation){const label=records.flatMap(n=>n.variations).find(label=>normalize(label)===normalize(variation));if(label)initialParams.set('variation',label);}
    const words=wordsFor(input.value);
    if(!words.length)return records.map(n=>({...n}));
    if(scope==='title')return records.filter(n=>matches(n,words,'title')).map(n=>({...n}));
    const grams=[...new Set(words.flatMap(word=>{const chars=[...word],size=Math.min(3,chars.length);return Array.from({length:chars.length-size+1},(_,i)=>chars.slice(i,i+size).join(''))}))];
    const buckets=[...new Set(grams.map(postingBucket))];
    const shards=new Map(await limited(buckets,async b=>[b,await dividedJSON(manifest.postings+b+'.json')]));
    const lists=grams.map(g=>{let id=0;return (shards.get(postingBucket(g))[g]||[]).map(delta=>(id+=delta))}).sort((a,b)=>a.length-b.length);
    let candidates=new Set(lists[0]||[]);
    for(const ids of lists.slice(1)){const lookup=new Set(ids);candidates=new Set([...candidates].filter(id=>lookup.has(id)));if(!candidates.size)break;}
    const notes=records.filter(n=>candidates.has(n.id));
    const packs=new Map(await limited([...new Set(notes.map(n=>n.textURL))],async url=>[url,await dividedJSON(url)]));
    return notes.map(n=>({...n,contentText:packs.get(n.textURL)[n.id][includeTasks?'included':'excluded']})).filter(n=>matches(n,words,scope));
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
  let renderEpoch=0;
  async function appendBatch(epoch=renderEpoch) {
    const words=wordsFor(input.value);
    const next=found.slice(shown,shown+batch);
    more.disabled=true;
    await limited(next,hydrateNote);
    if(epoch!==renderEpoch)return;
    more.disabled=false;
    if(!shown){
      // Keep the previous list visible until its replacement has hydrated.
      window.MathJax?.typesetClear?.([results]);results.replaceChildren();
    }
    next.forEach(note=>{
      const article=make('article','search-result');
      const title=make('a','search-result-title',note.title);title.href=note.url;
      title.replaceChildren();
      const titleText=make('span','search-note-title-text',note.title);title.append(titleText);
      const line=make('div','search-recent-titleline');line.append(title);
      const labelLine=make('div','note-learning-label');
      if(note.subjects.length){const subjects=make('span','note-learning-subjects');note.subjects.forEach((subject,index)=>{if(index)subjects.append(make('span','note-subject-separator','·'));const button=make('button',selectedSubject===subject?'active':'',subject);button.type='button';button.dataset.noteSearchSubject=subject;button.setAttribute('aria-pressed',String(selectedSubject===subject));subjects.append(button)});labelLine.append(subjects,make('span','note-learning-as','as'));}
      const variations=make('span','note-learning-variations');
      note.variations.forEach(label=>{const active=normalize(selectedVariation)===normalize(label);const button=make('button',active?'active':'',label);button.type='button';button.dataset.noteSearchVariation=label;button.setAttribute('aria-pressed',String(active));variations.append(button)});
      labelLine.append(variations);article.append(labelLine,line);
      enqueue(titleText,words);

      // Scope selects matching notes; Preview independently controls body display.
      if (scope === 'title' && words.length) {
        if (previewMode && words.length) {
          article.classList.add('note-card');
          const body=make('div','search-blocks content-prose prose search-full-note');
          body.innerHTML=note.fullHTML;article.append(body);enqueue(body,words);
        }
        results.append(article);return;
      }
      // List mode adds only a short excerpt around the first body match.
      // The existing rich Preview path below is intentionally unchanged.
      if (!words.length || !previewMode) {
        const text = firstMatchExcerpt(note.blocks.map(block => block.text).join(' '), words.length ? words : ['']);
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
  async function renderFound(limit = batch) {
    const epoch=++renderEpoch;active=-1;
    if(!results.hasChildNodes())results.append(make('p','search-message','Loading Topics…'));shown=0;
    dialog.classList.toggle('showing-recent-notes',!wordsFor(input.value).length);
    try{
      do {await appendBatch(epoch);} while(epoch===renderEpoch&&shown<limit&&shown<found.length);
      if(epoch===renderEpoch&&!found.length)results.replaceChildren(make('p','search-message','No matching Topics. Try another word or search scope.'));
    }catch(error){if(epoch===renderEpoch)searchResourceError();}
  }
  function searchResourceError(){
    more.disabled=false;more.hidden=true;count.textContent='Search unavailable';
    results.replaceChildren(make('p','search-message','A search resource could not load. Please retry.'));
    const retry=make('button','search-retry','Retry');retry.type='button';retry.onclick=search;results.append(retry);
  }
  let queryFound=[], selectedSubject='', selectedVariation='', facetSignature='';
  const facets=dialog.querySelector('[data-search-facets]');
  function facetMatch(note) {
    return (!selectedSubject || note.subjects.includes(selectedSubject)) && (!selectedVariation || note.variations.some(label=>normalize(label)===normalize(selectedVariation)));
  }
  function renderFacets() {
    facets.replaceChildren();facets.hidden=!queryFound.length;
    const groups=[{key:'subject',label:'Subjects',field:'subjects',selected:selectedSubject,other:note=>!selectedVariation||note.variations.some(label=>normalize(label)===normalize(selectedVariation)),className:'subject-pill'},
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
  async function applyFacets() {
    found=queryFound.filter(facetMatch);if (!wordsFor(input.value).length) found=found.slice(0,20);if(integrateToggle)integrateToggle.disabled=!found.length||readingNavigation;renderFacets();scroll.scrollTop=0;await renderFound();
  }
  results.addEventListener('click',event=>{
    const button=event.target.closest('[data-note-search-subject],[data-note-search-variation]');if(!button)return;
    if(renderedQuery!==input.value){clearTimeout(timer);void search();return;}
    if(button.hasAttribute('data-note-search-subject')){const value=button.dataset.noteSearchSubject;selectedSubject=selectedSubject===value?'':value;}
    else {const value=button.dataset.noteSearchVariation;selectedVariation=normalize(selectedVariation)===normalize(value)?'':value;}
    applyFacets();
  });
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
    const version=++revision;renderEpoch++;active=-1;more.disabled=true;
    if(integrateToggle)integrateToggle.disabled=true;
    if(!results.hasChildNodes())results.append(make('p','search-message','Loading Topics…'));
    try {
      const notes=await loadIndex();if(version!==revision||!dialog.open)return;
      queryFound=notes.filter(note=>matches(note,wordsFor(input.value),scope));renderedQuery=input.value;
      const signature=JSON.stringify([input.value,scope,includeTasks]);
      if(signature!==facetSignature){selectedSubject='';selectedVariation='';facetSignature=signature;}
      if(restoreFilters){selectedSubject=initialParams.get('subject')||'';selectedVariation=initialParams.get('variation')||'';restoreFilters=false;}
      await applyFacets();
    } catch(_) {if(version!==revision)return;count.textContent='Search unavailable';results.replaceChildren(make('p','search-message','The search index could not load.'));
      const retry=make('button','search-retry','Retry');retry.type='button';retry.onclick=search;results.append(retry);}
  }
  function open(trigger) {if(dialog.open)return;opener=trigger || (document.activeElement===document.body?document.querySelector('[data-search-open]'):document.activeElement);dialog.showModal();document.documentElement.classList.add('topic-search-open');input.focus();void search();}
  document.querySelectorAll('[data-search-open]').forEach(button=>button.addEventListener('click',()=>open(button)));
  dialog.querySelector('[data-search-close]').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{revision++;renderEpoch++;document.documentElement.classList.remove('topic-search-open');opener?.focus();});
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();});
  input.addEventListener('input',()=>{syncQueryControls();clearTimeout(timer);revision++;renderEpoch++;more.disabled=true;if(integrateToggle)integrateToggle.disabled=true;timer=setTimeout(search,100);});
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
    taskToggle.disabled = taskToggle.hasAttribute('data-search-tasks-paused') || (titlesOnly && !previewMode);
    // Retain one preference across scopes; title-list mode has no body to control.
    taskToggle.setAttribute('aria-checked', String(!taskToggle.disabled && includeTasks));
  }
  taskToggle.onclick = () => {
    if (taskToggle.disabled) return;
    includeTasks = !includeTasks;
    syncTaskToggle();
    clearTimeout(timer);void search();
  };
  more.onclick=()=>{if(!more.disabled){const epoch=renderEpoch;void appendBatch(epoch).catch(()=>{if(epoch===renderEpoch)searchResourceError()})}};
  const previewToggle = dialog.querySelector('[data-search-preview]');
  previewToggle.onclick = async () => {
    previewMode = !previewMode;
    syncTaskToggle();
    previewToggle.setAttribute('aria-checked', String(previewMode));
    if (renderedQuery !== input.value) {clearTimeout(timer);void search();return;}
    const top = scroll.scrollTop;
    await renderFound(shown);scroll.scrollTop = top;
  };
  const integrateToggle=dialog.querySelector('[data-search-integrate]');
  let readingNavigation=false;
  function resetReadingToggle(){readingNavigation=false;if(integrateToggle){integrateToggle.setAttribute('aria-checked','false');integrateToggle.disabled=!found.length;}}
  window.addEventListener('pageshow',resetReadingToggle);
  if(integrateToggle && readingURL)integrateToggle.onclick=async()=>{
    if(readingNavigation)return;
    readingNavigation=true;
    integrateToggle.setAttribute('aria-checked','true');
    integrateToggle.disabled=true;
    const selectedAt=performance.now();
    clearTimeout(timer);
    // Resolve any just-edited query before carrying its filtered result set forward.
    await search();
    if(renderedQuery!==input.value || !found.length || !dialog.open){resetReadingToggle();return;}
    integrateToggle.disabled=true;
    const params=searchParams();
    params.set('from',location.pathname);
    // Let the selected switch paint before leaving the console.
    await new Promise(resolve=>setTimeout(resolve,Math.max(0,350-(performance.now()-selectedAt))));
    if(!dialog.open){resetReadingToggle();return;}
    location.assign(integratedURL(params));
  };
  function searchParams(){
    const params=new URLSearchParams({q:input.value,scope,tasks:includeTasks?'1':'0',preview:previewMode?'1':'0'});
    if(selectedSubject)params.set('subject',selectedSubject);
    if(selectedVariation)params.set('variation',selectedVariation);
    return params;
  }
  function completeBody(note, index){
    const body=make('div','prose content-prose reader-body integrated-note-body');
    body.innerHTML=note.integrationHTML;
    if(!includeTasks)body.querySelectorAll('[data-writing-block="task-instruction"],.writing-task-instruction').forEach(node=>node.remove());
    const ids=new Map();
    body.querySelectorAll('[id]').forEach(node=>{const old=node.id,id='integrated-'+index+'-'+old;ids.set(old,id);node.id=id;});
    body.querySelectorAll('[href],[src],[aria-labelledby],[aria-describedby]').forEach(node=>{
      for(const attr of ['href','src']){
        const value=node.getAttribute(attr);if(!value)continue;
        if(attr==='href'&&value.startsWith('#')&&ids.has(value.slice(1))){const destination=new URLSearchParams(initialParams);destination.set('note',ids.get(value.slice(1)));node.setAttribute(attr,integratedURL(destination));}
        else if(!value.startsWith('#')){try{node.setAttribute(attr,new URL(value,note.url).href);}catch(_){}}
      }
      for(const attr of ['aria-labelledby','aria-describedby'])if(node.hasAttribute(attr))node.setAttribute(attr,node.getAttribute(attr).split(/\s+/).map(id=>ids.get(id)||id).join(' '));
    });
    window.DycoaiCodeControls?.enhance(body);
    return body;
  }
  async function integratedPage(){
    const page=document.querySelector('[data-integrated-page]');
    const back=page.querySelector('[data-back-search]');
    let from=homeURL.pathname;
    try {const requested=new URL(initialParams.get('from')||from,location.href);if(requested.origin===location.origin && requested.pathname.startsWith(homeURL.pathname) && requested.pathname!==new URL(readingURL).pathname)from=requested.pathname;}catch(_){}
    const backParams=new URLSearchParams(initialParams);backParams.delete('from');backParams.delete('integrate');backParams.delete('note');
    back.href=from+'?'+backParams;
    const heading=page.querySelector('h1'), summary=page.querySelector('[data-integrated-summary]'), notesBox=page.querySelector('[data-integrated-notes]'),toc=page.querySelector('[data-integrated-contents]');
    input.value=initialParams.get('q')||'';
    heading.textContent=input.value.trim()||'All notes';document.title=heading.textContent+' — Integrated notes | DyCoAI';
    selectedSubject=initialParams.get('subject')||'';selectedVariation=initialParams.get('variation')||'';
    try{
      window.MathJax?.typesetClear?.([notesBox]);
      const notes=(await loadIndex()).filter(note=>matches(note,wordsFor(input.value),scope)&&facetMatch(note));
      await limited(notes,hydrateNote);
      selectedVariation=initialParams.get('variation')||'';
      if(selectedVariation){backParams.set('variation',selectedVariation);back.href=from+'?'+backParams;}
      const filters=[selectedSubject,selectedVariation].filter(Boolean);
      const query=input.value.trim();
      summary.textContent=`You’re reading all ${notes.length} ${notes.length===1?'note':'notes'}${query ? ' matching “'+query+'”' : ' from the search results'}${filters.length ? ', filtered by '+filters.join(' and ') : ''}.`;
      notesBox.replaceChildren();toc.replaceChildren();
      notes.forEach((note,index)=>{
        const article=make('article','integrated-page-note');article.id='integrated-note-'+(index+1);
        const title=make('h2','integrated-note-title search-recent-titleline');
        const titleLink=make('a','integrated-title-link');titleLink.href=note.url;
        const labelLine=make('div','note-learning-label');if(note.subjects.length){labelLine.append(make('span','note-learning-subjects',note.subjects.join(' · ')));labelLine.append(make('span','note-learning-as','as'));}
        titleLink.append(make('span','search-note-title-text',note.title));title.append(titleLink);
        const variations=make('span','note-learning-variations');note.variations.forEach(label=>variations.append(make('span','search-recent-variation',label)));labelLine.append(variations);article.append(labelLine,title);
        const body=completeBody(note,index);article.append(body,make('div','note-publication',[note.publishDate,note.byline].filter(Boolean).join(' ')));notesBox.append(article);
        const link=make('a','',String(index+1).padStart(2,'0')+' '+note.title);const destination=new URLSearchParams(initialParams);destination.set('note',article.id);link.href=integratedURL(destination);toc.append(link);
        enqueue(body,[]);
      });
      selectedVariation=initialParams.get('variation')||'';
      if(!notes.length)notesBox.append(make('p','','No notes match these filters. Return to search to change your selection.'));
      const target=initialParams.get('note');if(target)document.getElementById(target)?.scrollIntoView({block:'start'});
    }catch(error){summary.textContent='The notes could not load. Please try again.';notesBox.replaceChildren();const retry=make('button','search-retry','Retry');retry.type='button';retry.onclick=()=>void integratedPage();notesBox.append(retry);console.warn('Integrated reading:',error);}
  }
  document.addEventListener('keydown',event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();open();return;}
    if(!dialog.open)return;
    if(event.key==='Escape'){event.preventDefault();dialog.close();return;}
    const links=[...results.querySelectorAll('.search-result-title')];
    if(['ArrowDown','ArrowUp'].includes(event.key)&&links.length){event.preventDefault();active=(active+(event.key==='ArrowDown'?1:-1)+links.length)%links.length;links.forEach((a,i)=>a.classList.toggle('search-selected',i===active));links[active].scrollIntoView({block:'nearest'});}
    if(event.key==='Enter'&&links.length&&document.activeElement===input){event.preventDefault();links[Math.max(0,active)].click();}
  });
  document.addEventListener('dycoai:search-reset',()=>{selectedSubject='';selectedVariation='';facetSignature='';includeTasks=true;previewMode=false;previewToggle.setAttribute('aria-checked','false');input.value='';scope='all';scopeToggle.setAttribute('aria-checked','false');syncTaskToggle();if(dialog.open)void search();});
  document.addEventListener('dycoai:mermaid-rendered',event=>{if(dialog.contains(event.detail))highlight(event.detail,wordsFor(input.value));});
  // Preserve previously shared /notes/?q= links, now opening the global console.
  scopeToggle.setAttribute('aria-checked',String(scope==='title'));
  previewToggle.setAttribute('aria-checked',String(previewMode));syncTaskToggle();
  if(document.querySelector('[data-integrated-page]')){
    void integratedPage();
    window.addEventListener('hashchange',()=>{
      const next=readRoute(),before=new URLSearchParams(initialParams),after=new URLSearchParams(next);
      before.delete('note');after.delete('note');
      if(before.has('variation'))before.set('variation',normalize(before.get('variation')));
      if(after.has('variation'))after.set('variation',normalize(after.get('variation')));
      initialParams=next;
      if(before.toString()===after.toString()){
        const id=next.get('note');if(id)document.getElementById(id)?.scrollIntoView({block:'start'});
      }else {includeTasks=next.get('tasks')!=='0';scope=next.get('scope')==='title'?'title':'all';syncTaskToggle();void integratedPage();}
    });
  }
  else {const initial=initialParams.get('q');if(initial){input.value=initial;open();}}
})();
