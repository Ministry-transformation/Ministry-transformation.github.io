const $=id=>document.getElementById(id)
function menu(on){$('burger').setAttribute('aria-expanded',on);$('menu').classList.toggle('open',on)}
$('burger').onclick=()=>menu(!$('menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const steps=[...document.querySelectorAll('.sequence details')],plates=[...document.querySelectorAll('.plates a')]
const mobile=matchMedia('(max-width:800px)')
function layout(){
 plates.forEach((a,i)=>{
  if(mobile.matches)steps[i].querySelector('div').prepend(a)
  else document.querySelector('.plates').append(a)
  a.hidden=!mobile.matches&&!steps[i].open
 })
}
steps.forEach((step,i)=>{
 step.querySelector('summary').onclick=e=>{
  e.preventDefault()
  steps.forEach((s,j)=>s.open=i===j)
  layout()
  if(mobile.matches&&step.getBoundingClientRect().top<0)step.scrollIntoView({block:'start'})
 }
})
mobile.addEventListener('change',layout)
layout()
function update(){
 $('discuss').href='/gravis/#consult-'+[...document.querySelectorAll('.topics input:checked')].map(e=>e.value).join('')
}
document.addEventListener('change',update)
window.addEventListener('pageshow',update)
update()
function answer(){
 const el=$(location.hash.slice(1))
 if(el?.matches('.answers details')){
  el.open=true
  requestAnimationFrame(()=>el.scrollIntoView({block:'start'}))
 }
}
window.addEventListener('hashchange',answer)
answer()
