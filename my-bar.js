function isBarSyrup(name){
 return name.startsWith('Sciroppo di ')||name==='Granatina'||name==='Orzata'
}
function barMatches(recipes,owned,alcoholFree=false){
 const ready=[],groups=new Map(),other=[]
 for(const recipe of recipes){
  if(alcoholFree&&recipe.alcolico)continue
  const required=new Set(recipe.ingredienti.map(i=>i.nome))
  const missing=[...required].filter(name=>!owned.has(name))
  if(!missing.length)ready.push(recipe)
  else if(missing.length===1){
   const name=missing[0]
   if(!groups.has(name))groups.set(name,[])
   groups.get(name).push(recipe)
  }else other.push({recipe,missing,shared:required.size-missing.length})
 }
 const ranked=[...groups].sort((a,b)=>b[1].length-a[1].length)
 return {ready,ranked,other}
}
if(typeof module!=='undefined')module.exports={barMatches,isBarSyrup}
if(typeof document!=='undefined')initBar()

function initBar(){
 const key='bp-bar-v1'
 const label=(it,en)=>english?en:it
 const compare=(a,b)=>bpText(a).localeCompare(bpText(b),english?'en':'it')
 const ordered=cocktails.slice().sort((a,b)=>compare(a.nome,b.nome))
 const frequency=new Map()
 for(const c of ordered)for(const {nome} of c.ingredienti)frequency.set(nome,(frequency.get(nome)||0)+1)
 const names=[...frequency.keys()].sort(compare)
 const popular=names.slice().sort((a,b)=>frequency.get(b)-frequency.get(a))
 const cards=new Map([...document.querySelectorAll('#bar-cards .card')].map(card=>[card.querySelector('.heart').dataset.id,card]))
 const owned=new Set()
 const searchBox=query('#find-item'),stock=query('#owned'),choices=query('#choices')
 const ready=query('#ready'),almost=query('#almost'),missing=query('#missing'),ideas=query('#ideas')
 const syrupFilter=query('#syrup-only'),jump=query('#jump')
 let mode='popular',syrupsOnly=false,unsaved=false
 const el=(tag,txt,cls)=>{
  const node=document.createElement(tag)
  if(txt)node.textContent=txt
  if(cls)node.className=cls
  return node
 }
 const recipeCount=n=>n+' '+label(n===1?'ricetta':'ricette',n===1?'recipe':'recipes')
 function loadStock(){
  if(unsaved)return
  let values
  try{values=JSON.parse(bpStore.get(key)||'[]')}catch{values=[]}
  owned.clear()
  if(Array.isArray(values))for(const value of values)if(frequency.has(value))owned.add(value)
 }
 function change(name,add){
  if(add)owned.add(name)
  else owned.delete(name)
  unsaved=!bpStore.set(key,JSON.stringify([...owned]))
  if(unsaved)query('#storage-note').textContent=label('La selezione vale solo per questa pagina. Il browser non permette di salvarla.','Storage is unavailable. Your selection only applies to this page.')
  if(add&&searchBox.value)searchBox.value=''
  if(!owned.size)syrupsOnly=false
  render()
 }
 function token(name,add){
  const button=el('button',bpText(name))
  button.type='button'
  button.setAttribute('aria-label',(add?label('Aggiungi ','Add '):label('Rimuovi ','Remove '))+bpText(name))
  const sign=el('span',add?'+':'×')
  sign.setAttribute('aria-hidden','true')
  if(add)button.prepend(sign)
  else button.append(sign)
  button.onclick=e=>{
   const index=Array.from(button.parentElement.children).indexOf(button)
   change(name,add)
   if(e.detail===0){
    const container=add?choices:stock
    const next=container.children[index]||container.lastElementChild
    ;(next?.matches('button')?next:searchBox).focus()
   }
  }
  return button
 }
 function listChoices(){
  const term=clean(searchBox.value.trim())
  document.querySelectorAll('.item-modes button').forEach(button=>{
   button.setAttribute('aria-pressed',String(button.dataset.mode===(term&&mode==='popular'?'all':mode)))
  })
  const filtered=(mode==='popular'&&!term?popular:names).filter(name=>{
   if(owned.has(name)||mode==='syrup'&&!isBarSyrup(name))return false
   const words=clean(name+' '+bpText(name)+(isBarSyrup(name)?' sciroppo syrup':''))
   return term.split(/\s+/).every(word=>words.includes(word))
  })
  const shown=mode==='popular'&&!term?filtered.slice(0,14):filtered
  choices.replaceChildren(...shown.map(name=>token(name,true)))
  if(!shown.length)choices.append(el('p',label('Nessun altro ingrediente. Prova con “Tutti”.','No more ingredients. Try “All”.')))
 }
 function moveCard(c,container,hint){
  const card=cards.get(String(c.id))
  card.querySelector('.needed')?.remove()
  if(hint)card.querySelector('a').append(el('p',hint,'needed'))
  container.append(card)
 }
 function drawIdeas(other){
  const byDistance=(a,b)=>a.missing.length-b.missing.length||b.shared-a.shared
  const candidates=other.filter(item=>!syrupsOnly||item.missing.some(isBarSyrup)).sort(byDistance)
  if(!candidates.length)return
  const title=!owned.size?label('Idee per iniziare','Ideas to get started'):label('Altre idee','More ideas')
  const grid=el('div','','grid')
  ideas.append(el('h2',title),grid)
  let examples=candidates.slice(0,3)
  if(!owned.size&&!zero.checked)examples=[24,78,77].map(id=>other.find(o=>o.recipe.id===id)).filter(Boolean)
  for(const {recipe,missing} of examples){
   const hint=owned.size?label('Ti mancano ','You need '):''
   moveCard(recipe,grid,hint+missing.map(bpText).join(' · '))
  }
 }
 function showGroup([name,recipes],open){
  const group=el('details','','bar-group')
  group.dataset.item=name
  const summary=el('summary')
  const title=el('span',bpText(name))
  if(isBarSyrup(name))title.append(el('small',label('Sciroppo','Syrup')))
  summary.append(title,el('span',recipeCount(recipes.length)))
  const grid=el('div','','grid')
  for(const c of recipes)moveCard(c,grid)
  const add=el('button',label('Ho anche ','I also have ')+bpText(name),'add-missing')
  add.onclick=()=>{
   change(name,true)
   query('#bar-results').focus({preventScroll:true})
   query('#bar-results').scrollIntoView()
  }
  group.append(summary,grid,add)
  group.open=open
  missing.append(group)
 }
 function results(expanded){
  const matches=barMatches(ordered,owned,zero.checked)
  const ranked=matches.ranked.filter(([name])=>!syrupsOnly||isBarSyrup(name))
  const n=matches.ready.length
  const next=ranked.reduce((sum,[,recipes])=>sum+recipes.length,0)
  const pool=query('#bar-cards')
  for(const card of document.querySelectorAll('#bar-results .card'))pool.append(card)
  ready.replaceChildren()
  missing.replaceChildren()
  ideas.replaceChildren()
  for(const c of matches.ready)moveCard(c,ready)
  const message=!owned.size
   ?label('Aggiungi il primo ingrediente per vedere le tue ricette.','Add your first ingredient to find matching recipes.')
   :n?recipeCount(n)+label(' con quello che hai',' with what you have')
   :label('Ancora nessuna ricetta completa. Aggiungi altri ingredienti.','No complete matches yet. Add more ingredients.')
  query('#ready-status').textContent=message
  jump.hidden=!owned.size
  jump.textContent=label('Vedi risultati','See results')+' ↓'
  const readyCount=recipeCount(n)+label(n===1?' pronta':' pronte',' ready')
  const nearCount=next+label(next===1?' quasi pronta':' quasi pronte',' almost ready')
  query('#stock-note').textContent=owned.size?readyCount+(next?' · '+nearCount:''):''
  almost.hidden=!owned.size||(!matches.ranked.length&&!syrupsOnly)
  syrupFilter.setAttribute('aria-pressed',String(syrupsOnly))
  for(const [index,pair] of ranked.entries())showGroup(pair,expanded?expanded.includes(pair[0]):index===0)
  if(syrupsOnly&&!ranked.length)missing.append(el('p',label('Per ora nessuna ricetta si completa con il solo sciroppo.','No recipe needs just a syrup right now.')))
  if(!ranked.length&&!n)drawIdeas(matches.other)
 }
 function render(expanded){
  stock.replaceChildren(...[...owned].reverse().map(name=>token(name,false)))
  query('#stock-total').textContent=String(owned.size)
  listChoices()
  results(expanded)
 }
 searchBox.oninput=()=>{listChoices();choices.scrollTop=0}
 searchBox.onkeydown=event=>{
  if(event.key==='Enter'&&choices.childElementCount===1)choices.querySelector('button')?.click()
 }
 document.querySelectorAll('.item-modes button').forEach(button=>button.onclick=()=>{
  mode=button.dataset.mode
  searchBox.value=''
  listChoices()
  choices.scrollTop=0
 })
 syrupFilter.onclick=()=>{syrupsOnly=!syrupsOnly;results()}
 zero.onchange=()=>results()
 jump.onclick=e=>{
  e.preventDefault()
  query('#bar-results').focus({preventScroll:true})
  query('#bar-results').scrollIntoView()
 }
 document.addEventListener('barclear',()=>{
  unsaved=false
  owned.clear()
  searchBox.value=''
  mode='popular'
  syrupsOnly=false
  render()
 })
 window.addEventListener('storage',e=>{
  if(e.key===key||e.key===null){loadStock();if(!owned.size)syrupsOnly=false;render()}
 })
 window.addEventListener('pagehide',()=>{
  const expanded=[...missing.querySelectorAll('details[open]')].map(d=>d.dataset.item)
  history.replaceState({expanded,mode,syrupsOnly,zero:zero.checked,term:searchBox.value},'')
 })
 function restoreBar(){
  loadStock()
  const state=history.state
  if(state?.expanded){
   mode=state.mode
   searchBox.value=state.term
   syrupsOnly=!!owned.size&&state.syrupsOnly
   zero.checked=state.zero
  }
  render(state?.expanded)
 }
 restoreBar()
 window.addEventListener('pageshow',e=>{if(e.persisted)restoreBar()})
}
