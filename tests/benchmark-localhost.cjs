/* Localhost-only performance measurements; see docs/performance-localhost.md. */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');const fs=require('fs');
const port=process.argv[2]||'1313',label=process.argv[3]||'local';
if(!/^\d+$/.test(port)||!/^[-\w]+$/.test(label))throw Error('Use a localhost port and a simple result label');
const output=process.env.BENCHMARK_OUTPUT||require('node:path').join(require('node:os').tmpdir(),'dycoai-benchmark');fs.mkdirSync(output,{recursive:true});
(async()=>{const b=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});const out={label,port,cold:[],actions:[],errors:[]};try{
if(process.env.FILTERS_ONLY){
for(let i=0;i<3;i++){
 const c=await b.newContext();await c.route('https://www.dycoai.com/**',r=>r.abort());const p=await c.newPage();
 await p.goto(`http://localhost:${port}/`,{waitUntil:'load'});
 await p.waitForFunction(()=>{const f=document.querySelector('[data-feed]');return !f._notes||f.dataset.feedReady==='true'});
 await p.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
 out.actions.push(await p.evaluate(async()=>{const f=document.querySelector('[data-feed]'),t=performance.now();document.querySelector('[data-filter-subject="calculus"]').click();if(f._renderPromise)await f._renderPromise;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return {name:'fresh-filter-calculus',ms:performance.now()-t,rows:f.querySelectorAll('[data-list-panel]>[data-note]:not([hidden])').length};}));
 await c.close();
}return;
}
for(const pathname of ['/','/notes/vertical-coordinate/'])for(let i=0;i<3;i++){const c=await b.newContext({viewport:{width:1440,height:1000}});await c.route('https://www.dycoai.com/**',r=>r.abort());const p=await c.newPage();p.on('pageerror',e=>out.errors.push(e.message));await p.goto(`http://localhost:${port}${pathname}`,{waitUntil:'load',timeout:60000});await p.waitForFunction(()=>{const f=document.querySelector('[data-feed]');return !f||!f._notes||f.dataset.feedReady==='true'});await p.waitForFunction(()=>![...document.querySelectorAll('.reader-body')].some(e=>e.dataset.mathState==='pending'));
out.cold.push({pathname,run:i,...await p.evaluate(()=>({load:performance.getEntriesByType('navigation')[0].loadEventEnd,dom:performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd,ready:performance.now(),html:performance.getEntriesByType('navigation')[0].decodedBodySize,nodes:document.querySelectorAll('*').length,rows:document.querySelectorAll('[data-list-panel] [data-note]').length,math:document.querySelector('.reader-body')?.dataset.mathRenderMs}))});if(i===0)await p.screenshot({path:`${output}/${label}-${pathname==='/'?'home':'note'}.png`,fullPage:false});await c.close();}
const c=await b.newContext({viewport:{width:1440,height:1000}});await c.route('https://www.dycoai.com/**',r=>r.abort());const p=await c.newPage();await p.goto(`http://localhost:${port}/`,{waitUntil:'load'});await p.waitForFunction(()=>{const f=document.querySelector('[data-feed]');return !f._notes||f.dataset.feedReady==='true'});
async function action(name,selector,math=false){out.actions.push(await p.evaluate(async({name,selector,math})=>{const f=document.querySelector('[data-feed]'),t=performance.now();document.querySelector(selector).click();if(f._renderPromise)await f._renderPromise;if(math){const start=performance.now();while([...f.querySelectorAll('.note-inline-preview:not([hidden])')].some(e=>e.dataset.mathState==='pending')){if(performance.now()-start>15000)throw Error('Preview timeout');await new Promise(r=>setTimeout(r,5));}}await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return {name,ms:performance.now()-t,rows:f.querySelectorAll('[data-list-panel]>[data-note]:not([hidden])').length};},{name,selector,math}));}
for(let i=0;i<10;i++){await action('page-2', '[data-topic-page="2"]');await action('page-1','[data-topic-page="1"]');}
for(let i=0;i<10;i++){await action('filter-algebra','[data-filter-subject="algebra"]');await action('filter-all','[data-filter-subject="all"]');}
for(let i=0;i<5;i++){await action('preview-open', '[data-list-panel]>[data-note]:not([hidden]) [data-note-preview]',true);await action('preview-close','[data-list-panel]>[data-note]:not([hidden]) [data-note-preview]');}
await c.close();}finally{await b.close();fs.writeFileSync(`${output}/${label}-metrics.json`,JSON.stringify(out,null,2));console.log(JSON.stringify({label,cold:out.cold,actions:out.actions,errors:out.errors}));}})();
