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
  if(e.target.closest('.card a, .slide-copy .cta, .kit-recipe'))remember()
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
 const kits=[
  {id:'set-negroni',title:'Negroni',glass:'Old Fashioned',copy:'Basso e largo, lascia spazio a un grande cubo di ghiaccio.'},
  {id:'tool-boston',title:'Espresso Martini',tool:shakerOptions['Espresso Martini'].name,copy:'Incastra i due bicchieri e agita con energia per ottenere una schiuma densa.',search:shakerOptions['Espresso Martini'].search},
  {id:'kit-casa',title:'Il tuo primo kit',copy:'Shaker, misurino e colino per l’aperitivo a casa.',search:'kit cocktail casa shaker 3 pezzi jigger colino'},
  {id:'set-mojito',title:'Mojito',glass:'Highball',copy:'Il bicchiere alto accoglie il ghiaccio, il lime e la menta fresca.'},
  {id:'tool-lime',title:'Margarita',tool:'Spremiagrumi a leva',copy:'Spremi il lime appena tagliato e misura 15 ml di succo per ogni Margarita.',search:toolSearch['Spremiagrumi']},
  {id:'set-spritz',title:'Aperol Spritz',glass:'Calice da vino',copy:'Un calice ampio per il ghiaccio e una fetta d’arancia.'},
  {id:'kit-pro',title:'Kit professionale',copy:'Shaker Boston, jigger e versatori in acciaio per lavorare al banco.',search:'kit barman professionale shaker boston jigger metal pour strainer'},
  {id:'set-martini',title:'Dry Martini',glass:'Coppa Martini',copy:'Tieni la coppa dallo stelo per mantenere il drink freddo.'},
  {id:'tool-colino',title:'White Lady',tool:'Colino a maglia fine',copy:'Filtra il drink una seconda volta per trattenere la polpa e le scaglie di ghiaccio.',search:toolSearch['Colino a maglia fine']},
  {id:'set-bellini',title:'Bellini',glass:'Flûte',copy:'La forma stretta del calice aiuta a conservare le bollicine.'},
  {id:'tool-mixing',title:'Dry Martini',tool:'Mixing glass e bar spoon',copy:'Mescola gin e vermouth sul ghiaccio, facendo scorrere il cucchiaio lungo il vetro.',search:'set mixing glass cocktail con bar spoon cucchiaio miscelazione'},
  {id:'set-colada',title:'Piña Colada',glass:'Hurricane',copy:'La coppa capiente e il bordo svasato fanno spazio alla frutta.'}
 ]
 const recipes=new Map(cards.map(c=>[c.querySelector('h2').textContent,c]))
 const featured=new Set(kits.filter(k=>k.glass||k.tool).map(k=>recipes.get(k.title)))
 const slides=kits.concat(cards.slice(first).concat(cards.slice(0,first)).filter(c=>!featured.has(c)))
 const photo=query('.slide-photo')
 const recipeCopy=hero.querySelector('.slide-copy')
 const kitCopy=document.createElement('div')
 kitCopy.className='kit-copy'
 kitCopy.hidden=true
 kitCopy.innerHTML='<small></small><h2></h2><p></p><div class="kit-actions"><a class="cta" target="_blank" rel="sponsored noopener"></a><a class="kit-recipe">Ricetta →</a><button type="button" class="switch-kit"></button></div><span class="ad-note">Pubblicità · Link affiliato Amazon</span>'
 hero.insertBefore(kitCopy,hero.querySelector('.controls'))
 const switchKit=kitCopy.querySelector('button')
 const link=kitCopy.querySelector('a')
 const recipeLink=kitCopy.querySelector('.kit-recipe')
 const kitImage=new Image()
 kitImage.alt=''
 kitImage.fetchPriority='high'
 const caption=document.createElement('span')
 caption.className='image-caption'
 caption.textContent='Immagine illustrativa generata con IA'
 hero.append(caption)
 const preview=kits.find(k=>location.protocol==='file:'&&location.hash==='#'+k.id)
 let index=preview?slides.indexOf(preview):0, timer, start, visible=true, paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 let currentKit=null, inspecting=!!preview, hovering=false
 function renderKit(kit){
  currentKit=kit
  kitImage.src='img/'+kit.id+'.webp'
  photo.replaceChildren(kitImage)
  kitCopy.querySelector('small').textContent=kit.tool|| (kit.glass?'Bicchieri · '+kit.glass:'Attrezzi da bar')
  kitCopy.querySelector('h2').textContent=kit.title
  kitCopy.querySelector('p').textContent=kit.copy
  const withRecipe=!!(kit.glass||kit.tool)
  switchKit.hidden=withRecipe
  recipeLink.hidden=!withRecipe
  if(withRecipe)recipeLink.href=recipes.get(kit.title).querySelector('a').href
  else switchKit.textContent=kit.id==='kit-pro'?'Kit per casa →':'Kit professionale →'
  link.textContent=kit.tool?'Vedi su Amazon ↗':kit.glass?'Set su Amazon ↗':'Kit su Amazon ↗'
  link.href=amazonSearch(kit.glass?glassSearch[kit.glass]:kit.search)
  link.setAttribute('aria-label',link.textContent+' · '+(kit.tool||kit.glass||kit.title)+', nuova scheda')
 }
 switchKit.onclick=()=>{
  move(kits.findIndex(k=>k.id.startsWith('kit-')&&k!==currentKit)-index)
 }
 kitCopy.onmouseenter=()=>{hovering=matchMedia('(hover:hover)').matches;schedule()}
 kitCopy.onmouseleave=()=>{hovering=false;schedule()}
 function schedule(){
  clearTimeout(timer)
  if(visible&&!paused&&!inspecting&&!hovering&&!document.hidden&&!hero.querySelector(":focus-visible"))timer=setTimeout(()=>{show(1);schedule()},currentKit?10500:6500)
 }
 function show(step){
  index=(index+step+slides.length)%slides.length
  const card=slides[index],promo=kits.includes(card)
  caption.hidden=!promo
  recipeCopy.hidden=promo
  kitCopy.hidden=!promo
  hero.classList.toggle('kit-slide',promo)
  query('#position').textContent=(index+1)+' / '+slides.length
  if(promo){
   hero.style.removeProperty('--shot')
   renderKit(card)
   return
  }
  currentKit=null
  hovering=false
  const frame=card.querySelector('.frame').cloneNode(true)
  frame.querySelector('img').loading='eager'
  photo.replaceChildren(frame)
  hero.style.setProperty('--shot',frame.style.getPropertyValue('--image'))
  recipeCopy.querySelector('h2').textContent=card.querySelector('h2').textContent
  recipeCopy.querySelector('p').textContent=card.dataset.key.slice(0,-card.querySelector('small').textContent.length).trim().split(', ').slice(0,3).join(' · ')
  recipeCopy.querySelector('.cta').href=card.querySelector('a').href
 }
 function move(step){inspecting=false;show(step);schedule()}
 query('#prev').onclick=()=>move(-1)
 query('#next').onclick=()=>move(1)
 hero.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
 }
 hero.onfocusin=e=>{if(e.target.matches(':focus-visible'))clearTimeout(timer)}
 hero.onfocusout=()=>queueMicrotask(schedule)
 hero.ontouchcancel=()=>{start=null;schedule()}
 hero.ontouchstart=e=>{clearTimeout(timer);start=e.touches[0]}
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
