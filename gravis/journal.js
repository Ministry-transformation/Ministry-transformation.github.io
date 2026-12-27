const burger=document.getElementById('burger'),menu=document.getElementById('menu')
function toggle(on){burger.setAttribute('aria-expanded',String(on));menu.classList.toggle('open',on)}
burger.onclick=()=>toggle(!menu.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
document.addEventListener('click',e=>{if(!burger.contains(e.target))toggle(false)})
