
(()=>{
 const blocked='a[data-demo-only],a[href^="tel:"],a[href^="sms:"],a[href*="instagram.com"],a[href*="gravis.vcf"]'
 function disable(){
  document.querySelectorAll(blocked).forEach(a=>{a.removeAttribute('href');a.removeAttribute('download');a.setAttribute('aria-disabled','true');a.title='Демо для погодження. Зв’язок із майстернею вимкнено.'})
 }
 disable()
 new MutationObserver(disable).observe(document.body,{childList:true,subtree:true})
 document.addEventListener('click',e=>{
  if(e.target.closest('a[aria-disabled=true],'+blocked)){
   e.preventDefault();e.stopImmediatePropagation()
   const p=document.createElement('div')
   p.style='position:fixed;top:15px;left:50%;transform:translateX(-50%);z-index:99999;background:#173c34;color:white;border-radius:12px;padding:12px;font:15px system-ui;width:max-content;max-width:90vw'
   p.textContent='Демо для погодження. Зв’язок із майстернею вимкнено.'
   ;(document.querySelector('dialog[open]')||document.body).append(p)
   setTimeout(()=>p.remove(),2600)
  }
 },true)
})()
