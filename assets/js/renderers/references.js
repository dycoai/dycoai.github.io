/**
 * DyCoAI bibliography integration.  A references shortcode binds citations
 * in the preceding part of its Note to its own BibTeX file. This allows two
 * or more self-contained bibliographies on one page, each starting at [1].
 * Formatting uses citation-js (Vancouver style) when available.
 */
(() => {
  'use strict';
  const pattern = /\\cite\{([^}]+)\}/g;
  const remote = new Map();
  const previouslyConsumed = new WeakSet();
  let backlinkCounter = 0;

  const idsafe = value => String(value).replace(/[^a-z0-9_-]/gi, '-');
  const htmlSafe = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function citationClass() {
    try {
      const pkg = window.Cite || (typeof window.require === 'function' ? window.require('citation-js') : null);
      return typeof pkg === 'function' ? pkg : (typeof pkg?.default === 'function' ? pkg.default : null);
    } catch (error) {
      return null;
    }
  }

  // Small, dependency-free BibTeX fallback if citation-js does not load.
  // Handles the ordinary nested-brace fields in bundled demonstration files.
  function basicBibEntries(source) {
    const found = new Map();
    let cursor = 0;
    while (cursor < source.length) {
      const start = /@([a-z]+)\s*\{\s*([^,]+),/ig;
      start.lastIndex = cursor;
      const hit = start.exec(source);
      if (!hit) break;
      let pos = start.lastIndex, level = 1, quote = false;
      while (pos < source.length && level > 0) {
        const ch = source[pos++];
        if (ch === '"' && source[pos - 2] !== '\\') quote = !quote;
        if (!quote && ch === '{') level++;
        if (!quote && ch === '}') level--;
      }
      const raw = source.slice(start.lastIndex, pos - 1);
      const props = {id:hit[2].trim()};
      let cursor2 = 0;
      while (cursor2 < raw.length) {
        const field = /([a-z][a-z0-9_-]*)\s*=\s*/ig;
        field.lastIndex = cursor2;
        const item = field.exec(raw);
        if (!item) break;
        let j = field.lastIndex;
        let val = '';
        if (raw[j] === '{') {
          let nested = 1; j++;
          while (j < raw.length && nested > 0) {
            const c = raw[j++];
            if (c === '{') nested++;
            if (c === '}') nested--;
            if (nested > 0) val += c;
          }
        } else if (raw[j] === '"') {
          j++;
          while (j < raw.length && raw[j] !== '"') val += raw[j++];
          j++;
        } else {
          while (j < raw.length && raw[j] !== ',' && raw[j] !== '\n') val += raw[j++];
        }
        props[item[1].toLowerCase()] = val.replace(/[{}]/g, '').replace(/\\&/g, '&').trim();
        cursor2 = j + 1;
      }
      found.set(props.id, props);
      cursor = pos;
    }
    return found;
  }

  async function bibliography(url) {
    if (!remote.has(url)) {
      remote.set(url, fetch(url)
        .then(response => { if (!response.ok) throw new Error(`HTTP ${response.status}`); return response.text(); })
        .then(source => {
          // The BibTeX `%` comment convention is not handled consistently by parsers.
          const clean = source.split(/\r?\n/).filter(line => !/^\s*%/.test(line)).join('\n');
          const Cite = citationClass();
          let entries = new Map();
          if (Cite) {
            try {
              for (const item of new Cite(clean).data) entries.set(item.id, item);
            } catch (error) { console.warn('BibTeX citation-js parsing failed; using basic parser.', error); }
          }
          if (!entries.size) entries = basicBibEntries(clean);
          return {entries, Cite};
        }));
    }
    return remote.get(url);
  }

  function scopedCitationNodes(container) {
    const root = container.closest('.note-body, .note-card') || document.body;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.includes('\\cite{') || previouslyConsumed.has(node)) return NodeFilter.FILTER_REJECT;
        if (node.parentElement.closest('a,pre,code,script,style,.dycoai-references,.dycoai-algorithm,katex,.katex,mjx-container')) return NodeFilter.FILTER_REJECT;
        // DOM document order: node must appear before this reference list.
        return container.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_PRECEDING
          ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  }

  function replaceMarkers(nodes, boxId) {
    const order = [];
    const backlinks = new Map();
    for (const node of nodes) {
      previouslyConsumed.add(node);
      const fragment = document.createDocumentFragment();
      let start = 0, match;
      pattern.lastIndex = 0;
      while ((match = pattern.exec(node.nodeValue)) !== null) {
        fragment.append(document.createTextNode(node.nodeValue.slice(start, match.index)));
        const keys = match[1].split(',').map(v => v.trim()).filter(Boolean);
        const sup = document.createElement('sup');
        sup.className = 'dycoai-citation';
        sup.id = `dycoai-cite-${++backlinkCounter}`;
        keys.forEach((key, index) => {
          if (index) sup.append(document.createTextNode(','));
          if (!order.includes(key)) order.push(key);
          const id = `dycoai-ref-${boxId}-${idsafe(key)}`;
          const link = document.createElement('a');
          link.href = `#${id}`;
          link.textContent = `[${order.indexOf(key) + 1}]`;
          sup.append(link);
          if (!backlinks.has(key)) backlinks.set(key, []);
          backlinks.get(key).push(sup.id);
        });
        fragment.append(sup);
        start = pattern.lastIndex;
      }
      fragment.append(document.createTextNode(node.nodeValue.slice(start)));
      node.replaceWith(fragment);
    }
    return {order, backlinks};
  }

  function fallbackVancouver(entry, key) {
    if (!entry) return `<em>Missing reference: ${htmlSafe(key)}</em>`;
    const names = typeof entry.author === 'string' ? entry.author.replace(/\s+and\s+/g, ', ') :
      Array.isArray(entry.author) ? entry.author.map(a => [a.family,a.given].filter(Boolean).join(' ')).join(', ') : '';
    const date = entry.year || entry.issued?.['date-parts']?.[0]?.[0] || '';
    const title = entry.title || key;
    const journal = entry.journal || entry['container-title'] || entry.booktitle || '';
    return [names,title,journal,date].filter(Boolean).map(htmlSafe).join('. ') + '.';
  }

  function formatEntry(Cite, entry, key) {
    if (Cite && entry) {
      try {
        const result = new Cite([entry]).format('bibliography', {format:'html',template:'vancouver',lang:'en-US'});
        if (typeof result === 'string' && result.trim()) return result;
      } catch (error) {console.warn('Vancouver bibliography formatting failed:', error);}
    }
    return fallbackVancouver(entry, key);
  }

  async function fillList(section, index) {
    // A note has more than one bibliography; don't include later citations in this one.
    const textNodes = scopedCitationNodes(section);
    if (!textNodes.length) return;
    const {order, backlinks} = replaceMarkers(textNodes, index);
    if (!order.length) return;
    const target = section.querySelector('.dycoai-reference-items');
    section.hidden = false;
    const orderedList = document.createElement('ol');
    orderedList.className = 'dycoai-reference-list';
    target.append(orderedList);
    try {
      const {entries, Cite} = await bibliography(section.dataset.bibSource);
      order.forEach((key, n) => {
        const item = document.createElement('li');
        item.id = `dycoai-ref-${index}-${idsafe(key)}`;
        const number = document.createElement('span');
        number.className = 'dycoai-reference-number';
        number.textContent = `[${n+1}]`;
        const body = document.createElement('span');
        body.className = 'dycoai-reference-text';
        body.innerHTML = formatEntry(Cite, entries.get(key), key);
        const back = document.createElement('span');
        back.className = 'dycoai-reference-backlinks';
        backlinks.get(key).forEach((id, j) => {
          const a = document.createElement('a');
          a.href = `#${id}`;
          a.title = `Return to citation ${j+1}`;
          a.textContent = '↩';
          back.append(a);
        });
        item.append(number, body, back);
        orderedList.append(item);
      });
    } catch (error) {
      const item = document.createElement('li');
      item.textContent = `Could not load ${section.dataset.bibSource}: ${error.message}`;
      orderedList.append(item);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const lists = Array.from(document.querySelectorAll('[data-reference-list]'));
    lists.forEach((section, index) => fillList(section, index));
  });
})();
