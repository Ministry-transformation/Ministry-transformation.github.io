(()=>{
 const root=document.querySelector('#compare35'),buttons=root.querySelectorAll('button'),size=document.querySelector('#calculator select')
 function select(i){
 buttons.forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)))
 root.querySelectorAll('[data-size]').forEach(row=>row.hidden=+row.dataset.size!==i)
 }
 buttons.forEach((b,i)=>b.onclick=()=>{
 select(i)
 size.selectedIndex=i
 size.dispatchEvent(new Event('change',{bubbles:true}))
 })
 size.addEventListener('change',()=>select(size.selectedIndex))
 window.addEventListener('pageshow',()=>select(size.selectedIndex))
})()
