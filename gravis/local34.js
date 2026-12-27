(()=>{
 const $=s=>document.querySelector(s),search=$('#find34')
 const norm=s=>s.toLowerCase().replace(/['’ʼ]/g,'').trim()
 if(search)search.oninput=()=>{
 let n=0
 document.querySelectorAll('[data-town]').forEach(a=>{a.hidden=!norm(a.dataset.town).includes(norm(search.value));if(!a.hidden)n++})
 document.querySelectorAll('.list34').forEach(g=>g.hidden=!g.querySelector('a[data-town]:not([hidden])'))
 $('#count34').textContent=n?'Знайдено — '+n+' · Відстані по прямій':'Збігів немає. Перевірте назву або виберіть інший населений пункт Вінниччини.'
 }
 const button=$('.show34')
 button.onclick=async()=>{
 button.disabled=true;button.textContent='Завантажуємо карту…'
 const box=$('#map34')
 try{
 const css=document.createElement('link');css.rel='stylesheet';css.href='/gravis/leaflet.css';document.head.append(css)
 const L=await import('/gravis/map-engine.js?v=27')
 const [towns,center,grounds]=JSON.parse($('#data34').textContent)
 box.hidden=false;button.hidden=true
 const map=L.map(box,{scrollWheelZoom:false,attributionControl:true})
 map.attributionControl.setPrefix(false)
 const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map)
 tiles.once('tileerror',()=>{const p=document.createElement('p');p.textContent='Частина карти не завантажилася. Скористайтеся переліком або вкажіть орієнтир у заявці.';box.after(p)})
 if(center&&grounds.length)map.fitBounds([center,...grounds.map(g=>g[1])],{padding:[35,35],maxZoom:15})
 else if(center)map.setView(center,14)
 else map.fitBounds(towns.map(t=>t[1]),{padding:[20,20]})
 if(!center)L.circle(towns[0][1],{radius:20000,color:'#365e50',fillOpacity:.05,weight:1,dashArray:'6 5',interactive:false}).addTo(map)
 for(const [name,coord,url] of towns){
 const link=document.createElement('a');link.textContent=name+' ↗';link.href=url
 L.circleMarker(coord,{radius:8,color:'white',weight:2,fillColor:'#154736',fillOpacity:1}).bindTooltip(name).bindPopup(link).addTo(map)
 }
 for(const [name,coord] of grounds){
 const text=document.createElement('span');text.textContent=name+' · '+coord.join(', ')
 L.circleMarker(coord,{radius:9,weight:2,color:'white',fillColor:'#a45b21',fillOpacity:1}).bindPopup(text).addTo(map)
 }
 }catch{button.disabled=false;button.hidden=false;button.textContent='Карта недоступна · Спробувати ще раз'}
 }
})()
