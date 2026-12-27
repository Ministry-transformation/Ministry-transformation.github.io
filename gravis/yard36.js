(()=>{
 const root=document.querySelector('#measure36'),[w,l,g]=root.querySelectorAll('input'),out=root.querySelector('output'),cta=root.querySelector('[data-forward]')
 const fmt=n=>n.toLocaleString('uk-UA',{maximumFractionDigits:4})
 const base=cta.getAttribute('href')
 function update(){
 const a=w.valueAsNumber,b=l.valueAsNumber,c=g.valueAsNumber||0
 const empty=[w,l,g].every(x=>!x.value&&!x.validity.badInput)
 const ok=[w,l,g].every(x=>x.validity.valid)&&a>0&&b>0&&c<=Math.max(a,b)
 if(empty||ok)cta.href=empty?base:base+'-'+[a,b,c].join('-')
 else cta.removeAttribute('href')
 cta.setAttribute('aria-disabled',String(!empty&&!ok))
 root.querySelector('[data-results]').hidden=!ok
 if(empty){out.textContent='Можна перейти до заявки без замірів.';return}
 if(!ok){out.textContent=c>Math.max(a,b)?'Прохід ширший за найдовшу сторону. Перевірте заміри.':'Введіть ширину й довжину від 1 до 2 000 см. Використовуйте цілі числа, прохід може дорівнювати нулю.';return}
 const p=2*(a+b)
 root.querySelectorAll('dd').forEach((el,i)=>el.textContent=[fmt(a*b/10000)+' м²',fmt(p/100)+' м',fmt((p-c)/100)+' м'][i])
 out.textContent='До форми перейдуть ваші заміри. Перевірте їх перед надсиланням.'
 }
 root.addEventListener('input',update)
 root.querySelector('button').onclick=()=>{w.value=l.value=g.value='';update();w.focus()}
 window.addEventListener('pageshow',update);update()
})()
