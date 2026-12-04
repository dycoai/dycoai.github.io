/* Subject navigation uses folder Subjects and each Topic’s explicit memberships. */
(() => {
  'use strict';
  const levels = {
    subject:['subject'], tasks:['subject','task'], units:['subject','unit','task'],
    sections:['subject','section','unit','task'], chapters:['subject','chapter','section','unit','task']
  };
  const order = ['subject','topic'];
  let shownLevels = ['subject','topic'];
  try {
    const saved = JSON.parse(sessionStorage.getItem('dycoai-hierarchy-levels') || 'null');
    if (Array.isArray(saved)) shownLevels = order.filter(level => level === 'subject' || level === 'topic' || saved.includes(level));
    else {
      const oldStage = sessionStorage.getItem('dycoai-hierarchy-stage');
      if (levels[oldStage]) shownLevels = [...levels[oldStage], 'topic'];
    }
  } catch (_) {}
  const explorer = document.querySelector('[data-subject-explorer]');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const titleCase = value => value.charAt(0).toUpperCase() + value.slice(1);
  let rebuild = () => {};
  function syncInformation() {
    document.querySelectorAll('[data-level-toggle]').forEach(button => {
      const level = button.dataset.levelToggle;
      const required = level === 'subject' || level === 'topic';
      const shown = shownLevels.includes(level);
      const row = button.closest('[data-config-row]');
      row.classList.toggle('is-hidden', !shown);
      row.querySelector('[data-level-description]').textContent = required ? 'Always shown' : shown ? 'Shown · visible in Subject pages' : 'Hidden · hidden from Subject pages';
      button.classList.toggle('on', shown);
      button.setAttribute('aria-checked', String(shown));
      button.setAttribute('aria-label', `${titleCase(level)} — ${required ? 'required, always shown' : shown ? 'shown' : 'hidden'}`);
      button.disabled = required;
    });
    document.querySelectorAll('[data-level-count]').forEach(el => { el.textContent = `${shownLevels.length} of ${order.length} levels visible`; });
    const chevron = document.querySelector('[data-information-chevron]')?.innerHTML || '';
    document.querySelectorAll('[data-visible-path]').forEach(el => {
      el.innerHTML = shownLevels.map((level,index) => `<div class="config-live-row"><span class="config-live-num">${String(index+1).padStart(2,'0')}</span><span>${titleCase(level)}</span>${index<shownLevels.length-1?chevron:''}</div>`).join('');
    });
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-level-toggle]');
    if (!button || button.disabled) return;
    const level = button.dataset.levelToggle;
    if (!order.includes(level) || level === 'subject' || level === 'topic') return;
    shownLevels = order.filter(item => item === 'subject' || item === 'topic' || (item === level ? !shownLevels.includes(item) : shownLevels.includes(item)));
    try { sessionStorage.setItem('dycoai-hierarchy-levels', JSON.stringify(shownLevels)); } catch (_) {}
    syncInformation(); rebuild();
  });
  document.addEventListener('dycoai:settings-reset',()=>{
    shownLevels=[...order];
    try {sessionStorage.setItem('dycoai-hierarchy-levels',JSON.stringify(shownLevels));sessionStorage.removeItem('dycoai-hierarchy-stage');}catch(_){}
    syncInformation();rebuild();
  });
  syncInformation();
  if (!explorer) return;
  const data = JSON.parse(explorer.querySelector('[data-subject-data]').textContent);
  const root = explorer.querySelector('[data-tree-root]');
  const pool = explorer.querySelector('[data-tree-previews]');
  const previews = new Map([...pool.querySelectorAll('[data-topic-preview]')].map(el => [el.dataset.topicPreview, el]));
  const groups = new Map(data.groups.map(group => [group.id, group]));
  const icon = name => explorer.querySelector(`[data-tree-icon="${name}"]`).innerHTML;
  const unassigned = 'unassigned:' + data.id;
  let open = new Set(), shown = new Map(), preview = null, visible = [], parents = new Map(), direct = new Map();
  function nearest(id) {
    const seen = new Set();
    while (id && id !== data.id && !seen.has(id)) {
      seen.add(id);
      const group = groups.get(id);
      if (!group) return data.id;
      if (group.active && shownLevels.includes(group.level)) return id;
      id = group.parent;
    }
    return data.id;
  }
  const children = id => visible.filter(group => parents.get(group.id) === id && descendants(group.id).length);
  function descendants(id) {
    return data.topics.filter(topic => {
      let cursor = nearest(topic.parent), seen = new Set();
      while (cursor && !seen.has(cursor)) {
        if (cursor === id) return true;
        seen.add(cursor); cursor = parents.get(cursor);
      }
      return false;
    });
  }
  function topicRows(id, heading = '') {
    const items = direct.get(id) || [];
    if (!items.length) return '';
    const count = Math.min(items.length, shown.get(id) || 5);
    return `<section class="tree-topics">${heading ? `<div class="tree-topics-head"><span>${esc(heading)}</span><small>${items.length} ${items.length===1?'Topic':'Topics'}</small></div>` : ''}${items.slice(0,count).map(topic => `<div class="tree-topic" data-hierarchy-level="topic"><a class="tree-topic-title" href="${esc(topic.url)}" title="Open ${esc(topic.title)}">${icon('content')}<span><strong>${esc(topic.title)}</strong><small>${esc(topic.variation)} · Topic</small></span></a><button type="button" class="tree-topic-preview-button" data-tree-preview="${esc(topic.id)}" aria-expanded="${preview===topic.id}">${preview===topic.id?'Hide preview':'Preview'}</button></div>${preview===topic.id?`<div class="tree-inline-preview"><div data-preview-slot="${esc(topic.id)}"></div><div class="tree-preview-foot"><a class="tree-read-full" href="${esc(topic.url)}">Read full Topic →</a></div></div>`:''}`).join('')}${items.length>count?`<button type="button" class="tree-more" data-tree-more="${esc(id)}">Show more Topics (${items.length-count} remaining) →</button>`:''}</section>`;
  }
  function branch(group, depth = 0) {
    const total = descendants(group.id).length;
    if (!total) return '';
    const expanded = open.has(group.id), nested = children(group.id);
    return `<div class="tree-branch" data-hierarchy-level="${esc(group.level)}"><div class="tree-group-main"><button type="button" class="tree-group-toggle" data-tree-toggle="${esc(group.id)}" aria-expanded="${expanded}" aria-label="${expanded?'Collapse':'Expand'} ${esc(group.level)}: ${esc(group.name)}"><span class="tree-caret">${icon('chevron')}</span><span class="tree-folder">${icon('folder')}</span><span class="tree-group-text"><span class="tree-label">${esc(group.level)}</span><span class="tree-group-name">${esc(group.name)}</span>${depth===0?`<span class="tree-group-desc">${esc(group.desc)}</span>`:''}</span><span class="tree-group-count">${total} Topics</span></button><a class="tree-open-page" href="${esc(group.url)}" aria-label="Open ${esc(group.name)} page">Open ↗</a></div>${expanded?`<div class="tree-inside">${nested.map(child=>branch(child,depth+1)).join('')}${topicRows(group.id,'Topics in this '+group.level)}</div>`:''}</div>`;
  }
  function unassignedBranch() {
    const count = (direct.get(data.id) || []).length;
    if (!count) return '';
    const expanded = open.has(unassigned);
    return `<div class="tree-branch tree-unassigned" data-hierarchy-level="unassigned"><div class="tree-group-main"><button type="button" class="tree-group-toggle" data-tree-toggle="${esc(unassigned)}" aria-expanded="${expanded}" aria-label="${expanded?'Collapse':'Expand'} Topics in ${esc(data.name)}"><span class="tree-caret">${icon('chevron')}</span><span class="tree-folder">${icon('folder')}</span><span class="tree-group-text"><span class="tree-label">Subject Topics</span><span class="tree-group-name">All Topics</span><span class="tree-group-desc">Topics available directly within this Subject.</span></span><span class="tree-group-count">${count} ${count===1?'Topic':'Topics'}</span></button></div>${expanded?`<div class="tree-inside">${topicRows(data.id)}</div>`:''}</div>`;
  }
  function render() {
    // Move existing rendered previews, preserving scientific renderers and controls.
    for (const el of previews.values()) { el.hidden = true; pool.append(el); }
    const active = visible.filter(group => descendants(group.id).length);
    const labels = levels.chapters.filter(level=>active.some(group=>group.level===level)).map(level=>titleCase(level)+'s').join(' · ') || 'Topics only';
    root.innerHTML = `<div class="tree-summary"><span><strong>${data.topics.length} published Topics</strong></span><span>${esc(labels)}</span></div>${children(data.id).map(group=>branch(group)).join('')}${unassignedBranch()}${data.topics.length?'':'<div class="tree-empty-hint">No published Topics yet.</div>'}`;
    const slot = root.querySelector('[data-preview-slot]');
    if (slot && previews.has(preview)) {
      const el = previews.get(preview); el.hidden = false; slot.append(el);
      if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise([el]).catch(console.warn);
      document.dispatchEvent(new Event('dycoai:mode'));
    }
  }
  rebuild = () => {
    visible = data.groups.filter(group => group.active && shownLevels.includes(group.level));
    parents = new Map(visible.map(group => [group.id, nearest(group.parent)]));
    direct = new Map();
    data.topics.forEach(topic => {const id=nearest(topic.parent); if(!direct.has(id))direct.set(id,[]);direct.get(id).push(topic);});
    open = new Set([unassigned]); shown = new Map(); preview = null;
    let id = data.id;
    for (let i=0;i<6;i++) {const first=children(id)[0];if(!first)break;open.add(first.id);id=first.id;}
    render();
  };
  explorer.addEventListener('click', event => {
    const button = event.target.closest('button'); if (!button) return;
    if (button.hasAttribute('data-tree-toggle')) {const id=button.dataset.treeToggle;open.has(id)?open.delete(id):open.add(id);}
    else if(button.hasAttribute('data-tree-expand')) {visible.forEach(group=>open.add(group.id));open.add(unassigned);}
    else if(button.hasAttribute('data-tree-collapse')) {open.clear();preview=null;}
    else if(button.hasAttribute('data-tree-more')) {const id=button.dataset.treeMore;shown.set(id,(shown.get(id)||5)+12);}
    else if(button.hasAttribute('data-tree-preview')) {preview=preview===button.dataset.treePreview?null:button.dataset.treePreview;}
    else return;
    render();
  });
  rebuild();
})();
