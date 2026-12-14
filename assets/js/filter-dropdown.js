/* Filtering popover; retain the existing facet selection engine. */
(()=>{
 document.querySelectorAll('[data-feed]').forEach(feed=>{
  const trigger=feed.querySelector('[data-filter-dropdown]'),panel=feed.querySelector('.filter-dropdown-panel');
  if(!trigger||!panel)return;
  const setOpen=open=>{panel.hidden=!open;trigger.setAttribute('aria-expanded',String(open));};
  trigger.addEventListener('click',()=>setOpen(panel.hidden));
  const selectedToggle=feed.querySelector('[data-selected-filters-toggle]'),summary=feed.querySelector('[data-topic-scope]');
  selectedToggle?.addEventListener('click',()=>{
   const expanded=selectedToggle.getAttribute('aria-expanded')!=='true';
   selectedToggle.setAttribute('aria-expanded',String(expanded));summary.hidden=!expanded;
   const label=expanded?'Hide selected filters':'Show selected filters';
   selectedToggle.setAttribute('aria-label',label);selectedToggle.title=label;
  });
  feed.querySelector('[data-clear-filters]')?.addEventListener('click',()=>{
   feed.querySelector('[data-filter-subject="all"]').click();
   feed.querySelector('[data-filter-variation="all"]').click();
  });
  document.addEventListener('click',event=>{if(!panel.hidden&&!event.composedPath().includes(panel)&&!event.composedPath().includes(trigger))setOpen(false);},true);
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden){setOpen(false);trigger.focus();}});
 });
})();
