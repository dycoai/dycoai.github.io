/* Up to three unique notes per subject; favor different topic variations.
   Embedded metadata avoids an additional data download. */
(() => {
  const pool = document.getElementById('subject-note-pool');
  if (!pool) return;
  const subjects = JSON.parse(pool.textContent);
  const cards = document.querySelectorAll('.subject-discovery .compact-subject');
  const shuffle = values => {
    const result = [...values];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };
  subjects.forEach((subject, i) => {
    const list = cards[i]?.querySelector('.subject-note-list');
    if (!list) return;
    const candidates = shuffle(subject.notes);
    const selected = [];
    const variations = new Set();
    for (const note of candidates) {
      if (!variations.has(note.variation)) {
        selected.push(note);
        variations.add(note.variation);
      }
      if (selected.length === 3) break;
    }
    for (const note of candidates) {
      if (selected.length === 3) break;
      if (!selected.includes(note)) selected.push(note);
    }
    const fragment = document.createDocumentFragment();
    for (const note of selected) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'subject-note';
      link.href = note.url;
      const title = document.createElement('span');
      title.className = 'subject-note-title';
      title.textContent = note.title;
      const variation = document.createElement('span');
      variation.className = 'subject-note-variation';
      variation.textContent = note.variation;
      link.append(title, variation);
      item.appendChild(link);
      fragment.appendChild(item);
    }
    list.replaceChildren(fragment);
  });
})();
