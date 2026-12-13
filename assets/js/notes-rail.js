/* Integrated reader: attach to the existing dynamically rendered integrated notes. */
(()=>{
 const box=document.querySelector('[data-integrated-notes]');
 if(!box)return;
 let nav,items=[],links=[],current=-1,frame=0,jumpTarget=null,jumpUntil=0,startLink,endLink,touchPinned=false;
 const viewClock=createNotesViewClock(60000);
 const noteKey=item=>item.querySelector('.integrated-title-link')?.href||item.id;
 function expanded(value){
  if(!nav)return;
  nav.dataset.expanded=String(value);
  if(!value)touchPinned=false;
  const button=nav.querySelector('.notes-rail-touch-toggle');
  if(button){button.setAttribute('aria-expanded',String(value));button.setAttribute('aria-label',value?'Hide note titles':'Show note titles');}
 }
 // Desktop pointer visibility must survive link blur and note selection.
 const desktopHover=()=>matchMedia('(hover:hover) and (pointer:fine) and (min-width:601px)').matches;
 const pointerOverRail=()=>desktopHover()&&!!nav?.matches(':hover');
 function finishSelection(link,event){
  link.blur();
  expanded(event.pointerType!=='touch'&&pointerOverRail());
 }
 function update(){
  frame=0;if(!items.length)return;
  nav.style.setProperty('--rail-panel-height',nav.querySelector('.notes-rail-panel').clientHeight+'px');
  const line=Math.min(160,innerHeight*.25);let index=-1;
  items.forEach((item,i)=>{if(item.getBoundingClientRect().top<=line)index=i;});
  const atEnd=document.documentElement.scrollHeight-innerHeight-scrollY<4;
  current=atEnd?-2:index;
  const activeNote=current>=0?items[current]:null;
  const bounds=activeNote?.getBoundingClientRect();
  const eligible=document.visibilityState==='visible'&&document.hasFocus()&&!!bounds&&bounds.top<=line&&bounds.bottom>line;
  viewClock.update(performance.now(),activeNote?noteKey(activeNote):null,eligible);
  links.forEach((a,i)=>{
   const key=noteKey(items[i]),viewed=viewClock.viewed(key);
   const state=i===current?'current':viewed?'viewed':'unread';a.dataset.state=state;
   a.dataset.viewSeconds=String(Math.floor(viewClock.elapsed(key)/1000));a.dataset.viewed=String(viewed);
   if(state==='current')a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
   a.setAttribute('aria-label',a.dataset.label+' — '+({current:viewed?'Current note · Viewed':'Current note',viewed:'Viewed',unread:'Not viewed'})[state]);
  });
  [startLink,endLink].forEach((a,i)=>{if(a){if(current===(i===0?-1:-2))a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}});
  nav.querySelector('[data-rail-count]').textContent=(index>=0?String(index+1).padStart(2,'0'):'00')+' / '+items.length;
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update);}
 function build(){
  const next=[...box.querySelectorAll('.integrated-page-note')];
  if(next.length===items.length&&next.every((el,i)=>el===items[i]))return;
  nav?.remove();items=next;links=[];current=-1;
  if(!items.length)return;
  nav=document.createElement('nav');nav.className='notes-rail';nav.setAttribute('aria-label','Jump to a note');nav.dataset.expanded='false';
  const step=24;nav.style.setProperty('--rail-step',step+'px');nav.style.setProperty('--rail-height',Math.min(innerHeight*.66,step*(items.length+2))+'px');
  nav.innerHTML='<button class="notes-rail-touch-toggle" type="button" aria-label="Show note titles" aria-expanded="false" aria-controls="notes-rail-panel"><span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M6 4h7M6 8h7M6 12h7M3 4h.1M3 8h.1M3 12h.1" stroke-linecap="round"/></svg></span></button><div id="notes-rail-panel" class="notes-rail-panel"><div class="notes-rail-heading"><span>Notes on this page</span><span data-rail-count></span></div><ol class="notes-rail-list"></ol></div>';
  const list=nav.querySelector('ol'),toc=[...document.querySelectorAll('[data-integrated-contents] a')];
  items.forEach((article,i)=>{
   const title=article.querySelector('.search-note-title-text')?.textContent||article.querySelector('h2')?.textContent||'Note '+(i+1);
   const li=document.createElement('li'),a=document.createElement('a');a.href=toc[i]?.href||'#'+article.id;a.dataset.label=String(i+1)+'. '+title;a.setAttribute('aria-label',a.dataset.label);
   const text=document.createElement('span');text.className='notes-rail-title';const number=document.createElement('span');number.className='notes-rail-number';number.textContent=String(i+1).padStart(2,'0');text.append(number,document.createTextNode(title));
   const marker=document.createElement('span');marker.className='notes-rail-marker';marker.setAttribute('aria-hidden','true');a.append(text,marker);li.append(a);list.append(li);links.push(a);
   a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();history.replaceState(null,'',a.href);jumpTarget=article;jumpUntil=performance.now()+5000;article.scrollIntoView({block:'start',behavior:'instant'});finishSelection(a,e);schedule();});
  });
  const heading=document.querySelector('.integrated-page-heading'),footer=document.querySelector('.site-footer');
  heading.id='rail-page-start';footer.id='rail-page-end';heading.style.scrollMarginTop='90px';
  function endpoint(label,target,where){
   const li=document.createElement('li'),a=document.createElement('a');a.className='notes-rail-endpoint';a.setAttribute('aria-label',label);
   const url=new URL(toc[0]?.href||location.href);const [route,query='']=url.hash.split('?');const params=new URLSearchParams(query);params.set('note',target.id);url.hash=route+'?'+params;a.href=url.href;
   const text=document.createElement('span');text.className='notes-rail-title';text.textContent=label;
   const marker=document.createElement('span');marker.className='notes-rail-marker';marker.setAttribute('aria-hidden','true');a.append(text,marker);li.append(a);
   if(where==='start')list.prepend(li);else list.append(li);
   a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();history.replaceState(null,'',a.href);jumpTarget=target;jumpUntil=performance.now()+5000;target.scrollIntoView({block:where==='start'?'start':'end',behavior:'instant'});finishSelection(a,e);schedule();});return a;
  }
  startLink=endpoint('Start of page',heading,'start');endLink=endpoint('End of page',footer,'end');
  nav.querySelector('.notes-rail-touch-toggle').addEventListener('click',()=>{const open=nav.dataset.expanded!=='true';expanded(open);touchPinned=open;});
  const revealOnPointer=e=>{if(e.pointerType==='mouse'&&desktopHover())expanded(true);};
  nav.addEventListener('pointerenter',revealOnPointer);
  nav.addEventListener('pointermove',revealOnPointer);
  nav.addEventListener('pointerleave',()=>{if(!touchPinned)expanded(false);});
  nav.addEventListener('focusin',e=>{if(!e.target.closest('.notes-rail-touch-toggle'))expanded(true);});nav.addEventListener('focusout',()=>requestAnimationFrame(()=>{if(!touchPinned&&!nav.contains(document.activeElement)&&!pointerOverRail())expanded(false);}));
  nav.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();document.activeElement?.blur();expanded(false);}});
  (document.querySelector('#app')||document.body).append(nav);update();
 }
 document.addEventListener('pointerdown',e=>{if(nav&&!nav.contains(e.target))expanded(false);});
 setInterval(update,250);
 document.addEventListener('visibilitychange',update);addEventListener('focus',update);addEventListener('blur',()=>{viewClock.update(performance.now(),null,false);});
 new MutationObserver(build).observe(box,{childList:true});
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{if(nav){nav.style.setProperty('--rail-step','24px');if(!touchPinned)expanded(pointerOverRail()||nav.contains(document.activeElement));}schedule();});
 new ResizeObserver(()=>{if(jumpTarget&&performance.now()<jumpUntil)jumpTarget.scrollIntoView({block:'start',behavior:'instant'});schedule();}).observe(box);
 addEventListener('wheel',()=>{jumpTarget=null;},{passive:true});addEventListener('touchstart',()=>{jumpTarget=null;},{passive:true});addEventListener('keydown',e=>{if(['PageDown','PageUp','ArrowDown','ArrowUp','Home','End',' '].includes(e.key))jumpTarget=null;});build();
})();
