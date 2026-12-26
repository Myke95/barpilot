const query=s=>document.querySelector(s)
const search=query('input[type=search]'), spirit=query('#spirit'), saved=query('#saved')
const zero=query('#zero'), filters=query('#filters'), mobile=matchMedia('(max-width:760px)')
if(location.protocol==='file:'){
 document.querySelectorAll('a[href$="/"]').forEach(a=>{if(a.protocol==='file:')a.href+='index.html'})
}
let favorites=new Set(), only=false
const heartIcon='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21 3.8 13C-2 6.8 5.7-.7 12 5.9 18.3-.7 26 6.8 20.2 13Z"/></svg>'
document.querySelectorAll('.heart').forEach(button=>{button.innerHTML=heartIcon})
function load(){
 try{favorites=new Set(JSON.parse(localStorage.getItem('bp-fav')||'[]'))}catch{}
 refresh()
}
function clean(s){return s.toLowerCase().replaceAll('&',' e ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'')}
function refresh(){
 document.querySelectorAll('.heart').forEach(b=>{
  let active=favorites.has(b.dataset.id)
  b.setAttribute('aria-pressed',active)
 })
 updateShopping(only,favorites)
 if(!search)return
 filters.classList.toggle('active',!!spirit.value)
 filters.setAttribute('aria-label',spirit.value?'Distillato selezionato: '+spirit.value:'Filtra per distillato')
 saved.setAttribute('aria-pressed',only)
 saved.textContent=only?'← Tutti':'♡ Preferiti'+(favorites.size?' · '+favorites.size:'')
 query('#tip').hidden=!only
 let total=0
 const terms=clean(search.value.trim()).split(/\s+/)
 document.querySelectorAll('.card').forEach(card=>{
  const text=card.searchText??=clean(card.querySelector('h2').textContent+' '+card.dataset.key+' '+card.dataset.spirits)
  card.hidden=(spirit.value&&!card.dataset.spirits.split('|').includes(spirit.value))||(only&&!favorites.has(card.querySelector('button').dataset.id))||(zero.checked&&card.dataset.alcohol!=='0')||!terms.every(t=>text.includes(t))
  if(!card.hidden)total++
 })
 query('#count').textContent=(mobile.matches&&spirit.value?spirit.value+' · ':'')+(total?total+(total===1?' ricetta':' ricette'):(only&&!favorites.size?'Tocca il cuore su una ricetta per salvarla qui.':'Nessun risultato. Prova a cambiare i filtri.'))
}
document.querySelectorAll('.heart').forEach(b=>b.onclick=()=>{
 const id=b.dataset.id
 if(favorites.has(id))favorites.delete(id)
 else favorites.add(id)
 try{localStorage.setItem('bp-fav',JSON.stringify([...favorites]))}catch{}
 refresh()
})
if(search){
 // Solo Indietro e Avanti devono riprendere la posizione nel catalogo.
 if(history.state?.catalog && performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
  history.replaceState({...history.state,y:0},'')
 }
 filters.onclick=()=>filters.setAttribute('aria-expanded',filters.getAttribute('aria-expanded')!=='true')
 zero.onchange=()=>{if(zero.checked)spirit.value='';refresh()}
 mobile.addEventListener('change',refresh)
 search.oninput=refresh
 spirit.onchange=()=>{filters.setAttribute("aria-expanded","false");if(spirit.value)zero.checked=false;refresh()}
 function remember(){
  history.replaceState({catalog:true,only,term:search.value,spirit:spirit.value,alcoholFree:zero.checked,y:scrollY},'')
 }
 function restore(){
  const state=history.state
  if(!state?.catalog)return
  only=state.only
  search.value=state.term
  spirit.value=state.spirit
  zero.checked=!!state.alcoholFree
  filters.setAttribute('aria-expanded','false')
  refresh()
  scrollTo(0,state.y)
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('.card a, .cta'))remember()
 },true)
 window.addEventListener('popstate',restore)
 window.addEventListener('pageshow',event=>{
  if(history.state?.catalog)restore()
  else if(!event.persisted&&!location.hash)scrollTo(0,0)
 })
 saved.onclick=()=>{
  if(only){history.back();return}
  remember()
  only=true
  search.value=spirit.value='';zero.checked=false
  filters.setAttribute('aria-expanded','false')
  refresh()
  query('.tools').scrollIntoView()
  history.pushState({catalog:true,only,term:'',spirit:'',alcoholFree:false,y:scrollY},'')
 }
}
window.onpageshow=load
load()
const clearLocal=query('#clear-local')
if(clearLocal)clearLocal.onclick=()=>{
 const message=query('#privacy-result')
 try{
  for(const key of Object.keys(localStorage)){
   if(key==='bp-fav'||key.startsWith('bp-shopping-'))localStorage.removeItem(key)
  }
  favorites.clear()
  query('#shopping').dataset.key=''
  refresh()
  message.textContent='Preferiti e spunte eliminati da questo browser.'
 }catch{
  message.textContent='Impossibile completare la cancellazione. Controlla i dati del sito nelle impostazioni del browser.'
 }
}
function carousel(hero){
 const cards=Array.from(document.querySelectorAll('.card'))
 const first=cards.findIndex(c=>c.querySelector('h2').textContent==='Negroni')
 const slides=cards.slice(first).concat(cards.slice(0,first))
 const photo=query('.slide-photo')
 let index=0, timer, start, visible=true, paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 function schedule(){
  clearInterval(timer)
  if(visible&&!paused&&!document.hidden&&!hero.querySelector(":focus-visible"))timer=setInterval(()=>show(1),6500)
 }
 function show(step){
  index=(index+step+slides.length)%slides.length
  const card=slides[index], frame=card.querySelector('.frame').cloneNode(true)
  frame.querySelector('img').loading='eager'
  photo.replaceChildren(frame)
  hero.style.setProperty('--shot',frame.style.getPropertyValue('--image'))
  hero.querySelector('h2').textContent=card.querySelector('h2').textContent
  hero.querySelector('p').textContent=card.dataset.key.slice(0,-card.querySelector('small').textContent.length).trim().split(', ').slice(0,3).join(' · ')
  query('.cta').href=card.querySelector('a').href
  query('#position').textContent=(index+1)+' / '+slides.length
 }
 function move(step){show(step);schedule()}
 query('#prev').onclick=()=>move(-1)
 query('#next').onclick=()=>move(1)
 hero.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
 }
 hero.onfocusin=e=>{if(e.target.matches(':focus-visible'))clearInterval(timer)}
 hero.onfocusout=()=>schedule()
 hero.ontouchcancel=()=>{start=null;schedule()}
 hero.ontouchstart=e=>{clearInterval(timer);start=e.touches[0]}
 hero.ontouchend=e=>{
  if(!start)return
  const t=e.changedTouches[0], dx=t.clientX-start.clientX
  if(Math.abs(dx)>Math.max(45,Math.abs(t.clientY-start.clientY)))move(dx<0?1:-1)
  start=null;schedule()
 }
 document.addEventListener('visibilitychange',schedule)
 if('IntersectionObserver' in window){
  new IntersectionObserver(entries=>{
   visible=entries[entries.length-1].isIntersecting
   schedule()
  }).observe(hero)
 }
 show(0);schedule()
}
if(query('.hero'))carousel(query('.hero'))

if(query('.grid')){
 const up=document.createElement('button')
 up.type='button'
 up.className='back-top'
 up.setAttribute('aria-label','Torna su')
 up.title='Torna su'
 up.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>'
 document.body.append(up)
 function updateUp(){
  up.hidden=window.scrollY<240
 }
 up.onclick=()=>{
  query('.brand').focus({preventScroll:true})
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({top:0,behavior:reduced?'instant':'smooth'})
  updateUp()
 }
 window.addEventListener('scroll',updateUp,{passive:true})
 window.addEventListener('pageshow',updateUp)
 updateUp()
}
