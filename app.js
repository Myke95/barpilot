const query=s=>document.querySelector(s)
const search=query('input'), type=query('#type'), spirit=query('#spirit'), saved=query('#saved')
let favorites=new Set(), only=false
function load(){
 try{favorites=new Set(JSON.parse(localStorage.getItem('bp-fav')||'[]'))}catch{}
 refresh()
}
function clean(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'')}
function refresh(){
 document.querySelectorAll('.heart').forEach(b=>{
  let active=favorites.has(b.dataset.id)
  b.textContent=active?'♥':'♡'
  b.setAttribute('aria-pressed',active)
 })
 if(!search)return
 saved.setAttribute('aria-pressed',only)
 saved.textContent=only?'← Tutti':'♡ Preferiti'
 let total=0
 const terms=clean(search.value.trim()).split(/\s+/)
 document.querySelectorAll('.card').forEach(card=>{
  const text=clean(card.querySelector('h2').textContent+' '+card.dataset.key)
  card.hidden=(spirit.value&&!card.dataset.spirits.split('|').includes(spirit.value))||(only&&!favorites.has(card.querySelector('button').dataset.id))||(type.value&&type.value!==card.dataset.alcohol)||!terms.every(t=>text.includes(t))
  if(!card.hidden)total++
 })
 query('#count').textContent=total?total+(total===1?' ricetta':' ricette'):(only&&!favorites.size?'Tocca il cuore su una ricetta per salvarla qui.':'Nessun risultato. Prova a cambiare i filtri.')
}
document.querySelectorAll('.heart').forEach(b=>b.onclick=()=>{
 const id=b.dataset.id
 if(favorites.has(id))favorites.delete(id)
 else favorites.add(id)
 try{localStorage.setItem('bp-fav',JSON.stringify([...favorites]))}catch{}
 refresh()
})
if(search){
 search.oninput=refresh
 type.onchange=()=>{if(type.value==='0')spirit.value='';refresh()}
 spirit.onchange=()=>{if(spirit.value&&type.value==='0')type.value='';refresh()}
 saved.onclick=()=>{only=!only;refresh();query('.tools').scrollIntoView()}
}
window.onpageshow=load
load()