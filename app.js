const query=s=>document.querySelector(s)
const search=query('input[type=search]'), type=query('#type'), spirit=query('#spirit'), saved=query('#saved')
const zero=query('#zero'), filters=query('#filters'), mobile=matchMedia('(max-width:760px)')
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
 if(mobile.matches&&type.value==='1')type.value=''
 zero.checked=type.value==='0'
 filters.classList.toggle('active',!!spirit.value)
 filters.setAttribute('aria-label',spirit.value?'Distillato selezionato: '+spirit.value:'Filtra per distillato')
 saved.setAttribute('aria-pressed',only)
 saved.textContent=only?'← Tutti':'♡ Preferiti'+(favorites.size?' · '+favorites.size:'')
 query('#tip').hidden=!only
 let total=0
 const terms=clean(search.value.trim()).split(/\s+/)
 document.querySelectorAll('.card').forEach(card=>{
  const text=clean(card.querySelector('h2').textContent+' '+card.dataset.key)
  card.hidden=(spirit.value&&!card.dataset.spirits.split('|').includes(spirit.value))||(only&&!favorites.has(card.querySelector('button').dataset.id))||(type.value&&type.value!==card.dataset.alcohol)||!terms.every(t=>text.includes(t))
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
 filters.onclick=()=>filters.setAttribute('aria-expanded',filters.getAttribute('aria-expanded')!=='true')
 zero.onchange=()=>{type.value=zero.checked?'0':'';type.onchange()}
 mobile.addEventListener('change',refresh)
 search.oninput=refresh
 type.onchange=()=>{if(type.value==='0')spirit.value='';refresh()}
 spirit.onchange=()=>{filters.setAttribute("aria-expanded","false");if(spirit.value&&type.value==='0')type.value='';refresh()}
 function remember(){
  history.replaceState({catalog:true,only,term:search.value,spirit:spirit.value,type:type.value,y:scrollY},'')
 }
 function restore(){
  const state=history.state
  if(!state?.catalog)return
  only=state.only
  search.value=state.term
  spirit.value=state.spirit
  type.value=state.type
  filters.setAttribute('aria-expanded','false')
  refresh()
  requestAnimationFrame(()=>scrollTo(0,state.y))
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('.card a, .cta'))remember()
 },true)
 window.addEventListener('popstate',restore)
 window.addEventListener('pageshow',restore)
 saved.onclick=()=>{
  if(only){history.back();return}
  remember()
  only=true
  search.value=type.value=spirit.value=''
  filters.setAttribute('aria-expanded','false')
  refresh()
  query('.tools').scrollIntoView()
  history.pushState({catalog:true,only,term:'',spirit:'',type:'',y:scrollY},'')
 }
}
window.onpageshow=load
load()
function carousel(hero){
 const cards=Array.from(document.querySelectorAll('.card'))
 const first=cards.findIndex(c=>c.querySelector('h2').textContent==='Negroni')
 const slides=cards.slice(first).concat(cards.slice(0,first))
 const play=query('#play'), photo=query('.slide-photo')
 let index=0, timer, start, paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 function schedule(){
  clearInterval(timer)
  play.textContent=paused?'▶':'Ⅱ'
  play.setAttribute('aria-label',paused?'Avvia carosello':'Pausa carosello')
  if(!paused&&!document.hidden)timer=setInterval(()=>show(1),6500)
 }
 function show(step){
  index=(index+step+slides.length)%slides.length
  const card=slides[index], frame=card.querySelector('.frame').cloneNode(true)
  frame.querySelector('img').loading='eager'
  photo.replaceChildren(frame)
  hero.style.setProperty('--shot',frame.style.getPropertyValue('--image'))
  hero.querySelector('h1').textContent=card.querySelector('h2').textContent
  hero.querySelector('p').textContent=card.dataset.key.slice(0,-card.querySelector('small').textContent.length).trim().split(', ').slice(0,3).join(' · ')
  query('.cta').href=card.querySelector('a').href
  query('#position').textContent=(index+1)+' / '+slides.length
 }
 function move(step){paused=true;show(step);schedule()}
 query('#prev').onclick=()=>move(-1)
 query('#next').onclick=()=>move(1)
 play.onclick=()=>{paused=!paused;schedule()}
 hero.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
 }
 hero.onfocusin=e=>{if(e.target.matches(':focus-visible')&&e.target!==play){paused=true;schedule()}}
 hero.ontouchstart=e=>{start=e.touches[0]}
 hero.ontouchend=e=>{
  if(!start)return
  const t=e.changedTouches[0], dx=t.clientX-start.clientX
  if(Math.abs(dx)>Math.max(45,Math.abs(t.clientY-start.clientY)))move(dx<0?1:-1)
  start=null
 }
 document.addEventListener('visibilitychange',schedule)
 show(0);schedule()
}
if(query('.hero'))carousel(query('.hero'))
