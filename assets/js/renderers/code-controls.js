/* Ordinary fenced code only; rendered algorithms and Mermaid retain their own UI. */
(() => {
  'use strict';
  function enhance(root=document){
  root.querySelectorAll('pre > code').forEach(code => {
    if(!code.closest('.prose'))return;
    const pre = code.parentElement;
    if (pre.closest('.code-block-tools, .dycoai-algorithm, [data-algorithm], [data-mermaid], .mermaid, .pseudocode-block') || pre.closest('.lntd:first-child')) return;
    const sourceNode = code.cloneNode(true);
    sourceNode.querySelectorAll('.ln, .lnt').forEach(node => node.remove());
    const source = sourceNode.textContent;
    const highlighted = pre.closest('.highlight');
    const content = highlighted || pre;
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block-tools';
    const toolbar = document.createElement('div');
    toolbar.className = 'code-block-toolbar';
    const language = document.createElement('span');
    language.className = 'code-block-language';
    language.textContent = code.dataset.lang || [...code.classList].find(name => name.startsWith('language-'))?.slice(9) || 'Code';
    const actions = document.createElement('div');
    actions.className = 'code-block-actions';
    const wrap = document.createElement('button');
    wrap.type = 'button';wrap.textContent = 'Wrap';wrap.setAttribute('aria-pressed','false');wrap.title = 'Wrap long lines';
    const copy = document.createElement('button');
    copy.type = 'button';copy.textContent = 'Copy';copy.setAttribute('aria-label','Copy original code');
    const status = document.createElement('span');
    status.className = 'code-block-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
    actions.append(wrap,copy);toolbar.append(language,actions);
    content.before(wrapper);wrapper.append(toolbar,content,status);
    wrap.addEventListener('click', () => {
      const enabled = wrapper.classList.toggle('is-wrapped');
      wrap.setAttribute('aria-pressed',String(enabled));
      wrap.title = enabled ? 'Keep original line layout' : 'Wrap long lines';
    });
    let timer;
    copy.addEventListener('click', async () => {
      let copied = false;
      try {if (navigator.clipboard?.writeText) {await navigator.clipboard.writeText(source);copied=true;}} catch (_) {}
      if (!copied) {
        const previousFocus = document.activeElement;
        const input = document.createElement('textarea');
        input.value=source;input.className='code-copy-buffer';input.setAttribute('readonly','');
        document.body.append(input);input.select();
        try {copied=document.execCommand('copy');} catch (_) {}
        input.remove();previousFocus?.focus({preventScroll:true});
      }
      clearTimeout(timer);
      copy.textContent = copied ? 'Copied' : 'Copy';
      status.textContent = copied ? 'Code copied.' : 'Copy failed. Select the code and copy it manually.';
      timer = setTimeout(() => {copy.textContent='Copy';status.textContent='';},3000);
    });
  });
  }
  window.DycoaiCodeControls={enhance};
  enhance();
  document.addEventListener('dycoai:preview-content',event=>{
    if(event.detail?.querySelectorAll)enhance(event.detail);
  });
})();
