(()=>{
 const root=document.querySelector('#calculator')
 const [rows,kits]=JSON.parse(root.querySelector('#variants33').textContent)
 const [size,kit,portrait]=root.querySelectorAll('select')
 function update(){
 const k=kit.selectedIndex
 const [code]=rows[[k,size.selectedIndex,portrait.selectedIndex,+root.querySelector('input').checked].join('-')]
 root.querySelector('[data-kit]').textContent=kits[k]
 root.querySelector('[data-quote]').href='/gravis/#'+code
 }
 root.addEventListener('change',update)
 window.addEventListener('pageshow',update)
 update()
})()

