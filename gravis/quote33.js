(()=>{
 const root=document.querySelector('#calculator')
 const [rows,kits]=JSON.parse(root.querySelector('#rates33').textContent)
 const [size,kit,portrait]=root.querySelectorAll('select')
 function update(){
 const k=kit.selectedIndex
 const [code,total,stone,extras,install]=rows[[k,size.selectedIndex,portrait.selectedIndex,+root.querySelector('input').checked].join('-')]
 root.querySelector('[data-kit]').textContent=kits[k]
 root.querySelectorAll('b').forEach((el,i)=>el.textContent=[stone,extras,install,total][i])
 root.querySelector('[data-quote]').href='/gravis/#'+code
 }
 root.addEventListener('change',update)
 window.addEventListener('pageshow',update)
 update()
})()
