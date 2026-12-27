(()=>{
 const ink=document.querySelector('#ink32'),form=document.querySelector('.form32')
 const refresh=()=>{
 const [f,c,s,v]=[...form.querySelectorAll('select')].map(x=>x.selectedIndex)
 const sign=(s+1)%4
 ink.style.fontFamily=['Lora','Lora','Manrope','Georgia'][f]
 ink.style.fontStyle=f===1?'italic':'normal'
 ink.style.color=['#fffaf0','#e7c384','#c3d5e0'][c]
 ink.firstElementChild.textContent=['','✝','☦','♥'][sign]
 ink.lastElementChild.textContent=form.querySelectorAll('select')[3].value
 document.querySelector('#open32').href='/gravis/#personal-'+f+c+sign+(v+1)
 }
 form.onchange=refresh;refresh()
})()
