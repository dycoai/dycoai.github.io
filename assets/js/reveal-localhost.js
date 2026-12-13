/* Resolve a source file using the current Hugo build, never guessed slugs. */
(() => {
  const status=document.querySelector('[data-reveal-status]');
  if(!status)return;
  const normalize=value=>String(value).replaceAll('\\','/').replace(/^\/+|\/+$/g,'');
  async function reveal(){
    const source=normalize(new URLSearchParams(location.search).get('source')||'');
    if(!source)throw Error('No Markdown file was specified. Use Reveal on localhost in the editor.');
    const response=await fetch(status.dataset.lookupUrl,{cache:'no-store'});
    if(!response.ok)throw Error('The URL lookup is unavailable. Rebuild the Hugo site and try again.');
    const urls=await response.json();
    const matches=Object.keys(urls).filter(path=>path===source||source.endsWith('/'+path)||path.endsWith('/'+source));
    if(matches.length!==1)throw Error(matches.length?'This file path matches multiple topics. Open the site folder in the editor and try again.':'This file is not in the current Hugo build. Save it and check whether it is a draft, scheduled, or excluded from publication.');
    const target=new URL(urls[matches[0]],location.origin);
    if(target.origin!==location.origin)throw Error('The mapped page is outside this local site.');
    location.replace(target.href);
  }
  reveal().catch(error=>{status.textContent=error.message;});
})();
