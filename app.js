const query=s=>document.querySelector(s)
const search=query('.tools input[type=search],.collection-search input'), saved=query('#saved'), zero=query('#zero')
if(location.protocol==='file:'){
 document.querySelectorAll('a[href]').forEach(a=>{
  if(a.protocol==='file:'&&a.pathname.endsWith('/'))a.pathname+='index.html'
 })
}
let favorites=new Set(), only=false
const heartIcon='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21 3.8 13C-2 6.8 5.7-.7 12 5.9 18.3-.7 26 6.8 20.2 13Z"/></svg>'
document.querySelectorAll('.heart').forEach(button=>{button.innerHTML=heartIcon})
function load(){
 try{favorites=new Set(JSON.parse(localStorage.getItem('bp-fav')||'[]'))}catch{}
 refresh()
}
function clean(s){return s.toLowerCase().replaceAll('&',english?' and ':' e ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'')}
const topicMenu=query('details.collections')
const topicButtons=[...document.querySelectorAll('.topic-groups button')]
function selectTopic(button){
 for(const b of topicButtons){
  b.setAttribute('aria-pressed',String(b===button))
  document.getElementById(b.getAttribute('aria-controls')).hidden=b!==button
 }
}
if(topicMenu){
 const current=topicMenu.querySelector('a[aria-current]')?.parentElement.id
 for(const button of topicButtons)button.onclick=()=>selectTopic(button)
 selectTopic(topicButtons.find(b=>b.getAttribute('aria-controls')===current)||topicButtons[0])
 topicMenu.querySelector('.topic-groups').hidden=false
 if(location.hash===(english?'#collections':'#raccolte')&&!history.state?.catalog){
  topicMenu.open=true
  ;(query('.tools')||topicMenu).scrollIntoView()
 }
 topicMenu.onkeydown=e=>{
  if(e.key==='Escape'){topicMenu.open=false;topicMenu.querySelector('summary').focus()}
 }
}
const noMatches=query('.collection-empty')
const catalogCards=search?[...document.querySelectorAll('.grid .card')]:[]
function refresh(){
 document.querySelectorAll('.heart').forEach(b=>{
  b.setAttribute('aria-pressed',favorites.has(b.dataset.id))
 })
 updateShopping(only,favorites)
 if(!search)return
 if(saved){
  saved.setAttribute('aria-pressed',only)
  saved.textContent=only?'← '+bpText('Tutti'):'♡ '+bpText('Preferiti')+(favorites.size?' · '+favorites.size:'')
  query('#tip').hidden=!only
 }
 let total=0
 const terms=clean(search.value.trim()).split(/\s+/).filter(Boolean)
 for(const card of catalogCards){
  const text=card.searchText??=clean(card.querySelector('h2').textContent+' '+card.dataset.key+' '+card.dataset.spirits)
  // "Gin" must not match "Virgin" or "Ginger"; likewise for rum and "agrumato".
  const bases=card.bases??=clean(card.dataset.spirits).split('|')
  const matches=terms.every(term=>term==='gin'||term==='rum'?bases.includes(term):text.includes(term))
  card.hidden=!matches||(only&&!favorites.has(card.querySelector('.heart').dataset.id))||(zero?.checked&&card.dataset.alcohol!=='0')
  if(!card.hidden)total++
 }
 if(noMatches)noMatches.hidden=total>0
 query('#count').textContent=(total||noMatches)
  ?total+(english?(total===1?' recipe':' recipes'):(total===1?' ricetta':' ricette'))
  :(only&&!favorites.size?bpText('Tocca il cuore su una ricetta per salvarla qui.'):bpText('Nessun risultato. Prova a cambiare i filtri.'))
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
 if(zero)zero.onchange=refresh
 search.oninput=()=>{
  topicMenu.open=false
  refresh()
 }
 if(noMatches)noMatches.querySelector('button').onclick=()=>{
  search.value=''
  search.focus()
  refresh()
 }
 function remember(){
  const topic=topicButtons.find(b=>b.getAttribute('aria-pressed')==='true')
  history.replaceState({catalog:true,only,term:search.value,alcoholFree:!!zero?.checked,y:scrollY,menu:topicMenu.open,group:topic?.getAttribute('aria-controls')},'')
 }
 function restore(){
  const state=history.state
  if(!state?.catalog)return
  only=state.only
  search.value=state.term
  if(zero)zero.checked=!!state.alcoholFree
  const group=topicButtons.find(b=>b.getAttribute('aria-controls')===state.group)
  if(group)selectTopic(group)
  topicMenu.open=!!state.menu
  refresh()
  scrollTo(0,state.y)
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('.card a,.bar-entry,.collections a'))remember()
 },true)
 window.addEventListener('popstate',restore)
 window.addEventListener('pageshow',event=>{
  if(history.state?.catalog)restore()
  else if(!event.persisted&&!location.hash)scrollTo(0,0)
 })
 if(saved)saved.onclick=()=>{
  if(only){history.back();return}
  remember()
  only=true
  search.value='';zero.checked=false
  topicMenu.open=false
  refresh()
  query('.tools').scrollIntoView()
  history.pushState({catalog:true,only,term:'',alcoholFree:false,y:scrollY},'')
 }
}
window.onpageshow=load
load()
const clearLocal=query('#clear-local')
if(clearLocal)clearLocal.onclick=()=>{
 const message=query('#privacy-result')
 try{
  for(const key of Object.keys(localStorage)){
   if(key==='bp-fav'||key==='bp-bar-v1'||key.startsWith('bp-shopping-'))localStorage.removeItem(key)
  }
  favorites.clear()
  if(query('#shopping'))query('#shopping').dataset.key=''
  document.dispatchEvent(new Event('barclear'))
  refresh()
  message.textContent=english?'Favourites, My Bar ingredients and ticked items cleared from this browser.':'Preferiti, ingredienti di «Il mio Bar» e spunte eliminati da questo browser.'
 }catch{
  message.textContent=bpText('Impossibile completare la cancellazione. Controlla i dati del sito nelle impostazioni del browser.')
 }
}
function carousel(hero){
 const slides=[
  {id:'kit-casa',title:'Il tuo primo kit',copy:'Shaker, misurino e colino per l’aperitivo a casa.',search:'kit cocktail casa shaker 3 pezzi jigger colino'},
  {id:'kit-pro',title:'Kit professionale',copy:'Shaker Boston, jigger e versatori in acciaio per lavorare al banco.',search:'kit barman professionale shaker boston jigger metal pour strainer'},
  {id:'tool-boston',title:'Boston shaker',tool:'Boston shaker',eyebrow:'Bartender in discoteca',copy:'Due tin in acciaio per preparare un drink dopo l’altro senza perdere il ritmo.',search:shakerOptions['Espresso Martini'].search},
  {id:'tool-lime',title:'Margarita',tool:'Spremiagrumi a leva',copy:'Spremi il lime appena tagliato e misura 15 ml di succo per ogni Margarita.',search:toolSearch['Spremiagrumi']},
  {id:'tool-colino',title:'White Lady',tool:'Colino a maglia fine',copy:'Filtra il drink una seconda volta per trattenere la polpa e le scaglie di ghiaccio.',search:toolSearch['Colino a maglia fine']},
  {id:'tool-mixing',title:'Mescolare senza agitare',tool:'Mixing glass e bar spoon',copy:'Fai scorrere il dorso del cucchiaio lungo il vetro per far ruotare il ghiaccio insieme al cocktail.',search:'set mixing glass cocktail con bar spoon cucchiaio miscelazione'},
  {id:'set-negroni',title:'Negroni',glass:'Old Fashioned',copy:'Basso e largo, lascia spazio a un grande cubo di ghiaccio.'},
  {id:'set-mojito',title:'Mojito',glass:'Highball',copy:'Il bicchiere alto accoglie il ghiaccio, il lime e la menta fresca.'},
  {id:'set-spritz',title:'Aperol Spritz',glass:'Calice da vino',copy:'Un calice ampio per il ghiaccio e una fetta d’arancia.'},
  {id:'set-martini',title:'Dry Martini',glass:'Coppa Martini',copy:'Tieni la coppa dallo stelo per mantenere il drink freddo.'},
  {id:'set-bellini',title:'Bellini',glass:'Flûte',copy:'La forma stretta del calice aiuta a conservare le bollicine.'},
  {id:'set-colada',title:'Piña Colada',glass:'Hurricane',copy:'La coppa capiente e il bordo svasato fanno spazio alla frutta.'}
 ]
 const kitCopy=hero.querySelector('.kit-copy')
 const link=kitCopy.querySelector('.cta')
 const kitImage=hero.querySelector('.slide-photo img')
 const preview=slides.find(k=>location.protocol==='file:'&&location.hash==='#'+k.id)
 let index=preview?slides.indexOf(preview):0, timer, start, visible=true
 let inspecting=!!preview, hovering=false
 const paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 function show(step){
  index=(index+step+slides.length)%slides.length
  const kit=slides[index]
  const src=(english?'../img/':'img/')+kit.id+'.webp'
  if(kitImage.getAttribute('src')!==src)kitImage.src=src
  kitCopy.querySelector('small').textContent=kit.glass?bpText('Bicchieri')+' · '+bpText(kit.glass):bpText(kit.eyebrow||kit.tool||'Attrezzi da bar')
  kitCopy.querySelector('h2').textContent=bpText(kit.title)
  kitCopy.querySelector('p').textContent=bpVolume(bpText(kit.copy))
  link.textContent=bpText(kit.tool?'Vedi su Amazon ↗':kit.glass?'Set su Amazon ↗':'Kit su Amazon ↗')
  link.href=amazonSearch(kit.glass?glassSearch[kit.glass]:kit.search)
  link.setAttribute('aria-label',link.textContent+' · '+bpText(kit.tool||kit.glass||kit.title)+(english?', new tab':', nuova scheda'))
  hero.querySelector('#position').textContent=(index+1)+' / '+slides.length
 }
 kitCopy.onmouseenter=()=>{hovering=matchMedia('(hover:hover)').matches;schedule()}
 kitCopy.onmouseleave=()=>{hovering=false;schedule()}
 function schedule(){
  clearTimeout(timer)
  if(visible&&!paused&&!inspecting&&!hovering&&!document.hidden&&!hero.querySelector(":focus-visible"))timer=setTimeout(()=>{show(1);schedule()},10500)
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
 up.setAttribute('aria-label',bpText('Torna su'))
 up.title=bpText('Torna su')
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
