(()=>{
 const root=document.querySelector('#choose38'),cta=root.querySelector('a'),out=root.querySelector('output')
 function update(){
  const selected=[...root.querySelectorAll('input:checked')].map(e=>e.value)
  cta.href='/gravis/#care-'+(selected.join('')||'0')
  out.textContent=selected.length?'Вибрано тем — '+selected.length+'. Їх буде додано до заявки.':'Без вибраних тем відкриється запит на огляд.'
 }
 root.addEventListener('change',update)
 window.addEventListener('pageshow',update)
 update()
})()
