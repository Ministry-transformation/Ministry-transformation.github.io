const zoom=document.querySelector('#zoom31')
if(zoom?.showModal)document.querySelector('[data-zoom31]').addEventListener('click',e=>{
 e.preventDefault()
 zoom.querySelector('img').src=e.currentTarget.href
 zoom.showModal()
})
