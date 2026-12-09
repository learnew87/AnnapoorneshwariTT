/* debug.js - shows any script error on screen with the file name and line number,
   so a problem can be reported or fixed quickly. Loaded first on purpose. */
(function(){
 function shorten(u){return String(u||'').split('/').slice(-2).join('/')}
 function banner(text){
  try{
   console.error('[Annapoorneshwari Billing] '+text);
   var host=document.body||document.documentElement,el=document.getElementById('errBanner');
   if(!el){
    el=document.createElement('div');el.id='errBanner';el.className='noprint';
    el.style.cssText='position:fixed;left:10px;right:10px;bottom:10px;z-index:99999;background:#7f1d1d;color:#fff;padding:10px 14px;border-radius:10px;font:13px/1.4 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35);display:flex;gap:12px;align-items:flex-start';
    el.innerHTML='<div style="flex:1"><b>Something went wrong.</b> Please send this message to your developer:<div id="errText" style="margin-top:4px;font-family:ui-monospace,Menlo,Consolas,monospace;word-break:break-word"></div></div><button type="button" style="border:0;border-radius:8px;padding:6px 10px;cursor:pointer">Dismiss</button>';
    el.querySelector('button').onclick=function(){el.remove()};
    host.appendChild(el);
   }
   var t=document.getElementById('errText');if(t)t.textContent=text+(t.textContent?'  |  '+t.textContent:'').slice(0,600);
  }catch(e){}
 }
 window.addEventListener('error',function(e){
  var t=e.target;
  if(t&&t.tagName==='SCRIPT'){banner('Could not load script: '+shorten(t.src));return}
  banner(shorten(e.filename)+' line '+e.lineno+': '+(e.message||'error'));
 },true);
 window.addEventListener('unhandledrejection',function(e){
  var r=e.reason;banner('Unhandled error: '+(r&&r.message?r.message:r));
 });
})();
