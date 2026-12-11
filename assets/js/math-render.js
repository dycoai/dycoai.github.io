/* prioritize visible math, reveal completed content, and retain results. */
(()=>{
 'use strict';
 const inFlight=new WeakMap(),queue=[];
 let running=false,scanFrame=0;
 const timeout=(promise,ms)=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(new Error('Math renderer did not become ready.')),ms);
  Promise.resolve(promise).then(value=>{clearTimeout(timer);resolve(value)},error=>{clearTimeout(timer);reject(error)});
 });
 async function mathReady(){
  const start=Date.now();
  while(!window.MathJax?.startup?.promise){
   if(Date.now()-start>15000)throw new Error('Math renderer unavailable.');
   await new Promise(resolve=>setTimeout(resolve,50));
  }
  await timeout(window.MathJax.startup.promise,15000);
 }
 const hasMath=panel=>['\\(','\\[','$'].some(token=>panel.textContent.includes(token))||!!panel.querySelector('math');
 const nearViewport=panel=>{const r=panel.getBoundingClientRect();return r.width>0&&r.top<innerHeight+200&&r.bottom> -200};
 async function process(panel){
  const started=performance.now();
  document.dispatchEvent(new CustomEvent('dycoai:preview-content',{detail:panel}));
  if(hasMath(panel)&&document.querySelector('script[src*="mathjax"]')){
   await mathReady();
   panel.classList.remove('math-render-deferred');
   await window.MathJax.typesetPromise([panel]);
   panel.dataset.mathPasses=String(Number(panel.dataset.mathPasses||0)+1);
   document.documentElement.dataset.mathTypesetPasses=String(Number(document.documentElement.dataset.mathTypesetPasses||0)+1);
  }
  if(panel.querySelector('pre[data-mermaid]')){
   const start=Date.now();
   while(!window.DycoaiRenderMermaid&&document.querySelector('script[src*="/renderers/mermaid."]')){
    if(Date.now()-start>15000)throw new Error('Diagram renderer unavailable.');
    await new Promise(resolve=>setTimeout(resolve,50));
   }
   if(window.DycoaiRenderMermaid)await timeout(window.DycoaiRenderMermaid(panel),15000);
  }
  // Resolve styles first so newly requested math fonts participate in fonts.ready.
  panel.getBoundingClientRect();
  await timeout(document.fonts.ready,10000);
  panel.dataset.mathRenderMs=String(Math.round(performance.now()-started));
  panel.dataset.mathState='ready';panel.removeAttribute('aria-busy');
  panel.classList.remove('math-render-deferred');
 }
 async function drain(){
  if(running)return;running=true;
  while(queue.length){
   queue.sort((a,b)=>a.priority-b.priority);
   const job=queue.shift(),{panel}=job;
   try{
    if(job.priority>0&&(panel.closest('[hidden]')||!nearViewport(panel))){job.resolve();continue;}
    await process(panel);job.resolve();
   }catch(error){
    console.warn('Math rendering unavailable:',error);
    panel.dataset.mathState='error';panel.removeAttribute('aria-busy');
    job.resolve();
   }finally{inFlight.delete(panel);}
  }
  running=false;
 }
 function render(panel,priority=0){
  if(panel.dataset.mathState==='ready')return Promise.resolve();
  if(inFlight.has(panel)){
   const job=queue.find(job=>job.panel===panel);if(job)job.priority=Math.min(job.priority,priority);
   return inFlight.get(panel);
  }
  panel.classList.add('math-coordinated');panel.dataset.mathState='pending';panel.setAttribute('aria-busy','true');
  const promise=new Promise(resolve=>queue.push({panel,priority,resolve}));inFlight.set(panel,promise);
  queueMicrotask(drain);return promise;
 }
 window.DycoaiMath={render};
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting&&!entry.target.closest('[hidden]'))void render(entry.target,1);
 }),{rootMargin:'200px'});
 function scan(){
  scanFrame=0;
  document.querySelectorAll('[data-content-panel] [data-content-note]>.math-coordinated').forEach(panel=>{
   observer.observe(panel);
   if(!panel.closest('[hidden]')&&nearViewport(panel))void render(panel,1);
  });
 }
 const schedule=()=>{if(!scanFrame)scanFrame=requestAnimationFrame(scan)};
 document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.reader-body.math-coordinated').forEach(panel=>void render(panel,0));
  document.querySelectorAll('[data-feed]').forEach(feed=>new MutationObserver(schedule).observe(feed,{subtree:true,attributes:true,attributeFilter:['hidden']}));
  scan();
 });
 document.addEventListener('dycoai:mode',schedule);
})();
