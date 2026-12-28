const $=s=>document.querySelector(s), cards=[...document.querySelectorAll('.card')], modal=$('dialog'),buttons=[...document.querySelectorAll('#filters button')]
let active,visible=cards,returnTo
function filter(i){
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 visible=cards.filter(c=>!(c.hidden=i!==0&&!c.dataset.kind.includes(i)))
 $('#amount').textContent='Показано '+visible.length+' із '+cards.length
}
buttons.forEach((b,i)=>b.onclick=()=>filter(i))
function show(c){
 if(!c){if(modal.open)modal.close();return}
 if(!visible.includes(c))filter(0)
 active=c
 $('#view').replaceChildren(c.querySelector('figure').cloneNode(true))
 $('#code').textContent=c.hash.slice(1)
 $('#sampleTitle').textContent=c.querySelector('b').textContent
 $('#msg').textContent=''
 $('input').hidden=true
 if(!modal.open){returnTo=document.activeElement;modal.showModal()}
}
function read(){show(cards.find(c=>c.hash===location.hash))}
function step(dir){
 const next=visible[(visible.indexOf(active)+dir+visible.length)%visible.length]
 history.replaceState(null,'',next.hash);show(next)
}
$('#prev').onclick=()=>step(-1)
$('#next').onclick=()=>step(1)
modal.onkeydown=e=>{if(e.target.matches('input'))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
modal.onclose=()=>{history.replaceState(null,'',location.pathname+location.search);returnTo?.focus({preventScroll:true})}
$('#copy').onclick=async()=>{
 const url=location.href
 try{await navigator.clipboard.writeText(url);$('#msg').textContent='Посилання скопійовано'}
 catch{const input=$('input');input.hidden=false;input.value=url;input.select();$('#msg').textContent='Скопіюйте виділене посилання'}
}
window.addEventListener('hashchange',read)
filter(0);read()
