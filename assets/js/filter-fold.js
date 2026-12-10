/* Compact filter controls without moving the note list on scroll. */
(()=>{
 document.querySelectorAll('[data-feed]').forEach(feed=>{
  const pin=feed.querySelector('.page-filter-pin'),rows=pin?.querySelector('.filter-rows'),toggle=pin?.querySelector('.filter-fold-control');
  if(!toggle)return;
  const paper=pin.parentElement,placeholder=document.createElement('div');
  placeholder.className='filter-pin-placeholder';placeholder.hidden=true;placeholder.setAttribute('aria-hidden','true');pin.before(placeholder);
  let pinned=false,manual=null,frame=0;
  const topOffset=()=>document.documentElement.dataset.readingHeader==='static'?0:(document.querySelector('.topbar')?.getBoundingClientRect().height||0);
  function syncButtons(value){
   const expand=toggle.querySelector('[data-filter-fold="expand"]'),close=toggle.querySelector('[data-filter-fold="collapse"]');
   expand.textContent=value?'Expand':'Expanded';close.textContent=value?'Collapsed':'Collapse';
   expand.setAttribute('aria-pressed',String(!value));close.setAttribute('aria-pressed',String(value));
  }
  function collapse(value){
   if(pin.classList.contains('is-filter-collapsed')===value)return;
   rows.style.setProperty('--filter-expanded-height',rows.scrollHeight+'px');
   pin.classList.toggle('is-filter-collapsed',value);rows.inert=value;
   syncButtons(value);
  }
  function update(){
   frame=0;const top=topOffset(),origin=(pinned?placeholder:pin).getBoundingClientRect().top+scrollY;
   const shouldPin=scrollY+top>=origin-1&&scrollY>0;
   if(shouldPin&&!pinned){
    placeholder.style.height=pin.getBoundingClientRect().height+'px';placeholder.hidden=false;pinned=true;pin.classList.add('is-filter-pinned');
    collapse(manual===null?true:!manual);
   }else if(!shouldPin&&pinned){
    pinned=false;pin.classList.remove('is-filter-pinned');placeholder.hidden=true;pin.style.removeProperty('left');pin.style.removeProperty('width');pin.style.removeProperty('top');
    collapse(manual===null?false:!manual);
   }
   if(pinned){
    if(pin.classList.contains('is-filter-collapsed')){
     placeholder.style.height=pin.getBoundingClientRect().height+'px';
     if(rows.getBoundingClientRect().height<1)pin.style.setProperty('--filter-compact-height',pin.getBoundingClientRect().height+'px');
    }
    const rect=placeholder.getBoundingClientRect(),bottom=paper.getBoundingClientRect().bottom;
    pin.style.left=rect.left+'px';pin.style.width=rect.width+'px';pin.style.top=Math.min(top,bottom-pin.getBoundingClientRect().height)+'px';pin.style.setProperty('--filter-pin-top',top+'px');
   }
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  toggle.addEventListener('click',event=>{const button=event.target.closest('[data-filter-fold]');if(!button)return;manual=button.dataset.filterFold==='expand';collapse(!manual);schedule()});
  syncButtons(pin.classList.contains('is-filter-collapsed'));
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
  new ResizeObserver(schedule).observe(paper);
  new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['data-reading-header','data-rail']});
  const rail=document.querySelector('.rail');if(rail)new ResizeObserver(schedule).observe(rail);
  new ResizeObserver(schedule).observe(pin);
  schedule();
 });
})();
