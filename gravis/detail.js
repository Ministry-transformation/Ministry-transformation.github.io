(()=>{
const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)]
const m=JSON.parse($('data').textContent),guide=$('guide').textContent
let size=m.initial,kit=0,mode=0,loading
const selected=()=>m.options[kit].variants[size]
function mark(selector,key,index){all(selector).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset[key]===index)))}
function media(n){
 mode=n
 mark('[data-image]','image',n)
 $('live').setAttribute('aria-pressed',String(n===-1))
 $('interactive').hidden=n!==-1
 $('enlarge').hidden=$('turn').hidden=$('caption').hidden=n===-1
 if(n>=0){
  if($('spin').classList.contains('on'))$('spin').click()
  const [label,src,alt]=m.images[n]
  if(n===0)$('large').srcset=[360,576,864].map(w=>src.replace('864.webp',w+'.webp')+' '+w+'w').join(',')
  else $('large').removeAttribute('srcset')
  $('large').src=src;$('large').alt=alt
  $('caption').textContent=n===2?label:'Візуалізація · '+m.id
  $('guide').textContent=n===2&&label==='Фото роботи'?'Робота майстерні gravis, за якою створено ескіз.':guide
  return
 }
 $('guide').textContent='Завантажуємо 3D-модель…'
 if(!loading)loading=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.onload=resolve;script.onerror=reject;script.src='/gravis/detail-viewer.js?v=45';document.head.append(script)
 })
 loading.then(()=>{
  if(mode!==-1)return
  window.drawModel(selected().code)
  $('guide').textContent='Перетягуйте для обертання. Масштаб можна змінювати двома пальцями або кнопками − і +.'
 }).catch(()=>{loading=null;media(0);$('guide').textContent='Не вдалося завантажити 3D. Спробуйте ще раз або відкрийте конфігуратор.'})
}
function update(write=true){
 mark('[data-size]','size',size);mark('[data-kit]','kit',kit)
 all('[data-sum]').forEach((e,i)=>e.textContent=m.options[i].variants[size].total.toLocaleString('uk-UA')+' грн')
 let v=selected()
 $('areaSize').textContent=v.plot;$('totalSize').textContent=v.height
 $('create').href='/gravis/#'+v.code
 $('notice').textContent='';$('copyField').hidden=true
 if(write)history.replaceState(null,'',location.pathname+'?size='+(size+1)+'&kit='+(kit+1))
 if(write||size!==m.initial||kit)media(-1)
}
all('[data-image]').forEach(b=>b.onclick=()=>media(+b.dataset.image))
all('[data-size]').forEach(b=>b.onclick=()=>{size=+b.dataset.size;update()})
all('[data-kit]').forEach(b=>b.onclick=()=>{kit=+b.dataset.kit;update()})
$('turn').onclick=$('live').onclick=()=>media(-1)
$('check3').onclick=()=>{media(-1);document.querySelector('.frame').scrollIntoView({block:'center'})}
$('enlarge').onclick=()=>{
 const img=$('zoomImg').querySelector('img')
 img.src=$('large').src;img.alt=$('large').alt;$('zoomImg').showModal()
}
$('zoomImg').onclick=()=>$('zoomImg').close()
$('send').onclick=async()=>{
 const url=location.href
 try{
  if(navigator.share)return await navigator.share({title:document.title,url})
  await navigator.clipboard.writeText(url)
  $('send').lastChild.textContent=' Скопійовано'
  setTimeout(()=>$('send').lastChild.textContent='Поділитися',2300)
 }catch(e){if(e.name!=='AbortError'){let b=$('copyField');b.hidden=false;b.value=url;b.focus();b.select()}}
}
function menu(on){$('burger').setAttribute('aria-expanded',on);$('menu').classList.toggle('open',on)}
$('burger').onclick=()=>menu(!$('menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const q=new URLSearchParams(location.search)
if(/^[123]$/.test(q.get('size')))size=+q.get('size')-1
if(/^[123]$/.test(q.get('kit')))kit=+q.get('kit')-1
update(false)
})()
