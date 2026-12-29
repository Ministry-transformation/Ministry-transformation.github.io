(()=>{
const $=id=>document.getElementById(id),{rows,names}=JSON.parse($('workData').textContent)
const cards=[...document.querySelectorAll('[data-slug]')],types=[...document.querySelectorAll('[data-type]')],dialog=$('workView')
const params=new URLSearchParams(location.search)
let type=Number(params.get('type'))||0,items,index=0,loader,origin,version=0
const single=!$('feature')
if(single){
 const tag=params.get('detail'),exact=params.get('exact')==='1'
 items=rows.filter(r=>(!type||r.type===type)&&(!tag||r.tags.includes(tag))&&(!exact||r.exact))
 if(!items.some(r=>r.slug===params.get('work')))items=rows
}else{
if(!types[type])type=0
$('feature').value=params.get('detail')||''
$('exact').checked=params.get('exact')==='1'
}
function url(r){
 if(single){const query=new URLSearchParams(location.search);query.delete('work');if(r)query.set('work',r.slug);return '/gravis/works/'+(query.size?'?'+query:'')}
 const q=new URLSearchParams()
 if(type)q.set('type',type)
 if($('feature').value)q.set('detail',$('feature').value)
 if($('exact').checked)q.set('exact','1')
 if(r)q.set('work',r.slug)
 return '/gravis/works/'+(q.size?'?'+q:'')
}
function filter(write=true){
 const tag=$('feature').value,exact=$('exact').checked
 $('exact').closest('label').hidden=type===3||type===4
 items=rows.filter(r=>(!type||r.type===type)&&(!tag||r.tags.includes(tag))&&(!exact||r.exact))
 cards.forEach((card,i)=>{card.hidden=!items.includes(rows[i]);card.querySelector('.openWork').href=url(rows[i])})
 types.forEach((b,i)=>b.setAttribute('aria-pressed',type===i))
 $('amount').textContent='Показано '+items.length+' із '+rows.length
 $('nothing').hidden=!!items.length
 $('clearAll').hidden=!type&&!tag&&!exact
 if(write)history.replaceState(null,'',url())
}
types.forEach((b,i)=>b.onclick=()=>{type=i;$('exact').checked=false;$('feature').value='';filter()})
if(!single)$('exact').onchange=$('feature').onchange=()=>filter()
function reset(write=true){type=0;$('feature').value='';$('exact').checked=false;filter(write)}
if(!single)$('clearAll').onclick=()=>reset()
function stop(){
 if($('spin').classList.contains('on'))$('spin').click()
 if($('stage').classList.contains('full'))$('expand').click()
}
async function mode(live){
 const r=items[index],v=++version
 if(live&&!r?.code)return
 stop()
 $('photoMode').setAttribute('aria-pressed',!live)
 $('modelMode').setAttribute('aria-pressed',live)
 $('bigPhoto').hidden=live
 $('modelSpace').hidden=!live
 $('feedback').textContent=''
 if(!live)return
 $('feedback').textContent='Завантажуємо 3D…'
 try{
  if(!loader)loader=new Promise((ok,fail)=>{
   const s=document.createElement('script');s.src='/gravis/detail-viewer.js?v=46';s.onload=ok;s.onerror=fail;document.head.append(s)
  })
  await loader
  if(v!==version||!dialog.open)return
  window.drawModel(r.code)
  $('home').click()
  $('feedback').textContent='Перетягуйте модель, щоб обертати її.'
 }catch{loader=null;mode(false);$('feedback').textContent='Не вдалося завантажити 3D. Відкрийте сторінку моделі.'}
}
function display(i){
 index=(i+items.length)%items.length
 const r=items[index]
 $('photoMode').textContent=r.design?'Ескіз':'Фото'
 $('bigPhoto').setAttribute('aria-label',r.design?'Збільшити ескіз':'Збільшити фото')
 mode(false)
 $('place').textContent=(index+1)+' / '+items.length
 $('backImage').disabled=$('nextImage').disabled=items.length===1
 $('shot').fetchPriority='high';$('shot').sizes='(max-width:580px) 94vw, 65vw'
 $('shot').srcset=r.photo.small!==r.photo.src?'/gravis/'+r.photo.small+' '+(r.design?360:450)+'w, /gravis/'+r.photo.src+' '+r.photo.w+'w':''
 $('shot').src='/gravis/'+r.photo.src;$('shot').alt=r.name+'. '+r.sub
 $('workType').textContent=names[r.type]
 $('workTitle').textContent=r.name
 $('description').textContent=r.body
 $('tags').replaceChildren(...r.tags.map(t=>{const el=document.createElement('span');el.textContent=t;return el}))
 $('modelMode').parentElement.hidden=!r.id
 $('match').textContent=r.design?'Проєкт · '+r.id:r.id?(r.exact?'Ескіз за фото':'Схожа модель')+' · '+r.id:'Портрет і написи'
 $('relation').textContent=r.design?'Це візуалізація майбутнього пам’ятника.':!r.id?'Додайте фото й виберіть шрифт.':r.exact?'Ескіз відтворює форму роботи. Розміри й оздоблення можна змінити.':'Для прикладу підібрали близьку форму. Матеріал і деталі можуть відрізнятися.'
 $('openModel').href=r.id?'/gravis/model/'+r.slug+'/':'/gravis/#personal'
 $('openModel').textContent=r.id?'Перейти до моделі '+r.id+' →':'Відкрити редактор →'
 $('post').hidden=!r.post
 if(r.post)$('post').href='https://www.instagram.com/p/'+r.post+'/'
 $('address').hidden=true
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0;document.querySelector('.workText').scrollTop=0
}
function step(n){if(items.length>1){display(index+n);history.replaceState(history.state,'',url(items[index]))}}
cards.forEach((card,i)=>card.querySelector('.openWork').onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
 e.preventDefault();origin=e.currentTarget
 history.pushState({gallery:true},'',url(rows[i]));display(items.indexOf(rows[i]))
})
function read(){
 const r=rows.find(x=>x.slug===new URLSearchParams(location.search).get('work'))
 if(r){if(!items.includes(r))reset(false);display(items.indexOf(r))}
 else if(dialog.open)dialog.close()
}
function dismiss(){
 if(single){location.replace(url());return}
 if(history.state?.gallery)history.back()
 else {history.replaceState(null,'',url());dialog.close()}
}
window.addEventListener('popstate',read)
dialog.onclose=()=>{stop();version++;origin?.focus({preventScroll:true})}
dialog.oncancel=e=>{e.preventDefault();if($('stage').classList.contains('full'))stop();else dismiss()}
$('dismiss').onclick=dismiss
dialog.onclick=e=>{if(e.target===dialog)dismiss()}
$('photoMode').onclick=()=>mode(false)
$('modelMode').onclick=()=>mode(true)
$('backImage').onclick=()=>step(-1);$('nextImage').onclick=()=>step(1)
dialog.onkeydown=e=>{
 if(e.target.closest('#stage,input')||$('stage').classList.contains('full'))return
 if(e.key==='ArrowRight')step(1)
 if(e.key==='ArrowLeft')step(-1)
}
let start
$('bigPhoto').ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
$('bigPhoto').ontouchend=e=>{
 if(!start)return
 const p=e.changedTouches[0],x=p.clientX-start.clientX,y=p.clientY-start.clientY
 if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.5){e.preventDefault();step(x<0?1:-1)}
 start=null
}
$('bigPhoto').onclick=()=>{
 const light=$('light'),img=light.querySelector('img')
 img.src=$('shot').src;img.alt=$('shot').alt;light.showModal();light.scrollTop=0
}
$('light').onclick=()=>$('light').close()
$('copyWork').onclick=async()=>{
 const r=items[index],url=location.origin+'/gravis/works/?work='+r.slug
 try{
  if(navigator.share)return await navigator.share({title:r.name+' · gravis',url})
  await navigator.clipboard.writeText(url)
  $('feedback').textContent='Посилання на роботу скопійовано.'
 }catch(e){if(e.name!=='AbortError'){let a=$('address');a.hidden=false;a.value=url;a.focus();a.select()}}
}
function menu(on){$('burger').setAttribute('aria-expanded',on);$('menu').classList.toggle('open',on)}
$('burger').onclick=()=>menu(!$('menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
if(!single)filter(false);read()
})()
