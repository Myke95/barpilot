const spirits={
 Gin:['Gin'],Vodka:['Vodka','Vodka Citron','Vodka alla vaniglia'],Rum:['Rum','Rum bianco','Rum scuro','Rum al cocco','Rum invecchiato'],Tequila:['Tequila'],Mezcal:['Mezcal'],
 'Whisky / Whiskey':['Scotch Whisky','Bourbon Whiskey','Rye Whiskey','Islay Whisky','Tennessee Whiskey','Irish Whiskey'],Cognac:['Cognac'],'Cachaça':['Cachaça'],Pisco:['Pisco'],Calvados:['Calvados']
}
const barSpirits=new Set([...Object.values(spirits).flat(),'Assenzio'])
const barCategories={
 spirit:['Distillati','Spirits'],
 liqueur:['Liquori','Liqueurs'],
 syrup:['Sciroppi','Syrups'],
 aperitif:['Aperitivi, amari e bitter','Aperitifs, amari and bitters'],
 wine:['Vini e bollicine','Wines and sparkling wines'],
 juice:['Succhi e puree','Juices and purées'],
 mixer:['Acque e bibite','Water and mixers'],
 infusion:['Caffè, tè e infusi','Coffee, tea and infusions'],
 fresh:['Frutta ed erbe','Fruit and herbs'],
 pantry:['Altri ingredienti','Other ingredients']
}
const barGroups={
 spirit:barSpirits,
 liqueur:new Set([
  'Amaretto','Apple Schnapps','Apricot Brandy','Blue Curaçao','Bénédictine','Chambord','Chartreuse gialla',
  'Cherry Brandy','Cherry Heering','Crema di whisky','Crème de Cacao','Crème de Cacao bianca','Crème de Cassis',
  'Crème de Menthe verde','Crème de Mûre','Crème de Noyaux','Crème de Violette','Drambuie','Falernum','Galliano',
  'Grand Marnier','Green Chartreuse','Licor 43','Limoncello','Liquore Strega','Liquore al caffè','Liquore alla banana',
  'Maraschino','Orange Curaçao','Passoã','Peach Schnapps','Triple Sec','White Crème de Menthe'
 ]),
 aperitif:new Set([
  'Amaro Nonino','Amer Picon','Angostura Bitters','Aperol','Averna','Bitter al cioccolato','Bitter analcolico',
  'Campari','Cynar','Fernet-Branca','Lillet Blanc','Orange Bitters','Peychaud’s Bitters','Punt e Mes','Sarti Rosa',
  'Select','Suze','Vermouth bianco','Vermouth rosso','Vermouth secco'
 ]),
 wine:new Set(['Champagne','Prosecco','Sherry secco','Spumante rosé','Vino bianco','Vino rosso']),
 mixer:new Set([
  'Acqua','Acqua di cocco','Acqua frizzante','Acqua tonica','Cola','Ginger Ale','Ginger Beer','Ginger beer analcolica',
  'Lime Cordial','Limonata','Limonata frizzante','Soda','Soda al pompelmo rosa'
 ]),
 fresh:new Set(['Acini di uva bianca','Banana matura','Foglie di basilico','Foglie di menta','Foglie di salvia',
  'Lamponi','Lime','More','Rametti di timo','Rondelle di jalapeño','Spicchi di lime'])
}
function barCategory(name){
 if(isBarSyrup(name))return 'syrup'
 if(/^(Succo di |Purea di )/.test(name))return 'juice'
 if(/^(Caffè |Espresso|Infuso |Tè )/.test(name))return 'infusion'
 return Object.keys(barGroups).find(key=>barGroups[key].has(name))||'pantry'
}
function isBarSyrup(name){
 return name.startsWith('Sciroppo di ')||name==='Granatina'||name==='Orzata'
}
function barMatches(recipes,owned,alcoholFree=false){
 const ready=[],groups=new Map(),other=[]
 for(const recipe of recipes){
  if(alcoholFree&&recipe.alcolico)continue
  const required=new Set(recipe.ingredienti.map(i=>i.nome))
  const missing=[...required].filter(name=>!owned.has(name))
  const shared=required.size-missing.length
  // Only the starter examples for an empty bar may be unrelated to the selection.
  if(owned.size&&!shared)continue
  if(!missing.length)ready.push(recipe)
  else if(missing.length===1){
   const name=missing[0]
   if(!groups.has(name))groups.set(name,[])
   groups.get(name).push(recipe)
  }else other.push({recipe,missing,shared})
 }
 const ranked=[...groups].sort((a,b)=>b[1].length-a[1].length)
 return {ready,ranked,other}
}
function usesItem(recipe,item){
 return recipe.ingredienti.some(i=>i.nome===item)
}
// When the last ingredient cannot complete a drink in one step, look for
// a combination with a base already on hand, then minimise missing items.
function barPairing(matches,owned){
 if(owned.size<2||matches.ready.length)return
 const last=[...owned].at(-1)
 if(matches.ranked.some(([,recipes])=>recipes.some(c=>usesItem(c,last))))return
 const hasSpirit=({recipe})=>recipe.ingredienti.some(i=>owned.has(i.nome)&&barSpirits.has(i.nome))
 return matches.other.filter(({recipe,shared})=>
  shared>=2&&usesItem(recipe,last)&&owned.has(recipe.ingredienti[0].nome)
 ).sort((a,b)=>Number(hasSpirit(b))-Number(hasSpirit(a))||a.missing.length-b.missing.length||b.shared-a.shared)[0]
}
if(typeof module!=='undefined')module.exports={barMatches,barPairing,isBarSyrup,barCategory,spirits}
if(typeof document!=='undefined')initBar()

function initBar(){
 const key='bp-bar-v1'
 const label=(it,en)=>english?en:it
 const compare=(a,b)=>bpText(a).localeCompare(bpText(b),english?'en':'it')
 const ordered=cocktails.slice().sort((a,b)=>compare(a.nome,b.nome))
 const frequency=new Map()
 for(const c of ordered)for(const {nome} of c.ingredienti)frequency.set(nome,(frequency.get(nome)||0)+1)
 const names=[...frequency.keys()].sort(compare)
 const categoryOf=new Map(names.map(name=>[name,barCategory(name)]))
 const categoryLabel=category=>label(...barCategories[category])
 const searchIndex=new Map(names.map(name=>{
  const category=categoryOf.get(name)
  const keywords={spirit:'distillato',liqueur:'liquore',syrup:'sciroppo',aperitif:'aperitivo amaro'}
  const words=[name,bpText(name),...barCategories[category],keywords[category]||'']
  return [name,clean(words.join(' '))]
 }))
 const popular=names.slice().sort((a,b)=>frequency.get(b)-frequency.get(a))
 const cards=new Map([...document.querySelectorAll('#bar-cards .card')].map(card=>[card.querySelector('.heart').dataset.id,card]))
 const owned=new Set()
 const searchBox=query('#find-item'),stock=query('#owned'),choices=query('#choices')
 const ready=query('#ready'),almost=query('#almost'),missing=query('#missing'),ideas=query('#ideas'),pairing=query('#pairing')
 const suggestionFilters=document.querySelectorAll('.missing-modes button'),jump=query('#jump')
 let mode='popular',suggestion='all',unsaved=false
 const inSuggestions=name=>suggestion==='all'||barCategory(name)===suggestion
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
  if(!owned.size)suggestion='all'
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
 function recipeCheck(recipe){
  const link=el('a','','recipe-check')
  link.href=cards.get(String(recipe.id)).querySelector('a').href
  const names=recipe.ingredienti.map(i=>i.nome)
  const have=names.filter(name=>owned.has(name)),need=names.filter(name=>!owned.has(name))
  link.append(el('strong',bpText(recipe.nome)+' ↗'))
  if(have.length)link.append(el('span',label('Hai già','You have')+' · '+have.map(bpText).join(', ')))
  link.append(el('span',need.length
   ?label(need.length===1?'Manca':'Mancano','Missing')+' · '+need.map(bpText).join(', ')
   :label('Hai tutti gli ingredienti','You have all the ingredients'),'check-missing'))
  return link
 }
 function listChoices(){
  const term=clean(searchBox.value.trim())
  const active=term?'all':mode
  document.querySelectorAll('.item-modes button').forEach(button=>{
   button.setAttribute('aria-pressed',String(button.dataset.mode===active))
  })
  const parts=term.split(/\s+/)
  const filtered=(active==='popular'?popular:names).filter(name=>{
   if(owned.has(name)&&!term)return false
   if(active!=='popular'&&active!=='all'&&active!==categoryOf.get(name))return false
   return parts.every(word=>searchIndex.get(name).includes(word))
  })
  choices.replaceChildren()
  if(active==='all'){
   for(const category of Object.keys(barCategories)){
    const items=filtered.filter(name=>categoryOf.get(name)===category)
    if(!items.length)continue
    choices.append(el('small',categoryLabel(category),'bar-category'))
    for(const name of items){
     if(owned.has(name))choices.append(el('span','✓ '+bpText(name)+label(' · già nel bar',' · in your bar'),'bar-owned'))
     else choices.append(token(name,true))
    }
   }
  }else{
   const shown=active==='popular'?filtered.slice(0,14):filtered
   choices.append(...shown.map(name=>token(name,true)))
  }
  if(term.length>=2){
   const drinks=ordered.filter(c=>(!zero.checked||!c.alcolico)&&clean(bpText(c.nome)).includes(term))
   drinks.sort((a,b)=>Number(clean(bpText(b.nome))===term)-Number(clean(bpText(a.nome))===term))
   if(drinks.length){
    choices.append(el('small',label('Ricette','Recipes'),'bar-category'))
    for(const c of drinks)choices.append(recipeCheck(c))
   }
  }
  if(!choices.childElementCount)choices.append(el('p',term?label('Nessun risultato.','No results.'):label('Hai già aggiunto tutti questi ingredienti.','You have added all these ingredients.')))
 }
 function moveCard(c,container,hint){
  const card=cards.get(String(c.id))
  card.querySelector('.needed')?.remove()
  if(hint)card.querySelector('a').append(el('p',hint,'needed'))
  container.append(card)
 }
 function drawIdeas(other){
  const byDistance=(a,b)=>a.missing.length-b.missing.length||b.shared-a.shared
  const candidates=other.filter(item=>item.missing.some(inSuggestions)).sort(byDistance)
  if(!candidates.length)return
  const title=!owned.size?label('Idee per iniziare','Ideas to get started'):label('Ti mancano più ingredienti','Two or more ingredients missing')
  const grid=el('div','','grid')
  ideas.append(el('h2',title),grid)
  let examples=candidates.slice(0,3)
  if(!owned.size&&!zero.checked)examples=[24,78,77].map(id=>other.find(o=>o.recipe.id===id)).filter(Boolean)
  for(const {recipe,missing} of examples){
   moveCard(recipe,grid,(owned.size?label('Ti mancano ','You need '):'')+missing.map(bpText).join(' · '))
  }
 }
 function showGroup([name,recipes],open){
  const group=el('details','','bar-group')
  group.dataset.item=name
  const summary=el('summary')
  const title=el('span',bpText(name))
  title.append(el('small',categoryLabel(categoryOf.get(name))))
  if(recipes.length===1)title.append(el('em',label('Per ','For ')+bpText(recipes[0].nome)))
  summary.append(title,el('span',recipeCount(recipes.length)))
  const grid=el('div','','grid')
  for(const c of recipes){
   const have=c.ingredienti.filter(i=>owned.has(i.nome)).map(i=>bpText(i.nome))
   moveCard(c,grid,label('Hai già','You have')+' · '+have.join(', '))
  }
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
  const ranked=matches.ranked.filter(([name])=>inSuggestions(name))
  const n=matches.ready.length
  const next=matches.ranked.reduce((sum,[,recipes])=>sum+recipes.length,0)
  const pool=query('#bar-cards')
  for(const card of document.querySelectorAll('#bar-results .card'))pool.append(card)
  ready.replaceChildren()
  pairing.replaceChildren()
  missing.replaceChildren()
  ideas.replaceChildren()
  for(const c of matches.ready)moveCard(c,ready)
  const message=!owned.size
   ?label('Aggiungi il primo ingrediente per vedere le tue ricette.','Add your first ingredient to find matching recipes.')
   :n?recipeCount(n)+label(' con quello che hai',' with what you have')
   :zero.checked&&!matches.ranked.length&&!matches.other.length
   ?label('Nessuna ricetta analcolica usa gli ingredienti selezionati. Aggiungi altri ingredienti o disattiva “Solo analcolici”.','No alcohol-free recipe uses your selected ingredients. Add more ingredients or turn off “Alcohol-free only”.')
   :label('Ancora nessuna ricetta completa. Aggiungi altri ingredienti.','No complete matches yet. Add more ingredients.')
  query('#ready-status').textContent=message
  jump.hidden=!owned.size
  jump.textContent=label('Vedi risultati','See results')+' ↓'
  const readyCount=recipeCount(n)+label(n===1?' pronta':' pronte',' ready')
  const nearCount=next+label(next===1?' quasi pronta':' quasi pronte',' almost ready')
  query('#stock-note').textContent=owned.size?readyCount+(next?' · '+nearCount:''):''
  almost.hidden=!owned.size||(!matches.ranked.length&&suggestion==='all')
  suggestionFilters.forEach(button=>{
   button.hidden=zero.checked&&['spirit','liqueur'].includes(button.dataset.filter)
   button.setAttribute('aria-pressed',String(button.dataset.filter===suggestion))
  })
  const idea=suggestion==='all'&&barPairing(matches,owned)
  const last=[...owned].at(-1)
  if(idea){
   pairing.append(el('small',label('Con l’ultimo ingrediente','With your latest ingredient')+' · '+bpText(last)),recipeCheck(idea.recipe))
  }
  // Avoid highlighting an alphabetical tie that ignores the latest selection.
  const best=ranked.find(([,items])=>items.some(c=>usesItem(c,last)))
  const first=suggestion!=='all'||ranked[0]?.[1].length>1?ranked[0]:best
  for(const pair of ranked)showGroup(pair,expanded?expanded.includes(pair[0]):!idea&&pair===first)
  if(suggestion!=='all'&&!ranked.length)missing.append(el('p',label('Nessuna ricetta da completare con un ingrediente di questa categoria.','No recipe needs just one more ingredient from this category.')))
  if(!ranked.length&&!n)drawIdeas(matches.other.filter(item=>item!==idea))
 }
 function render(expanded){
  stock.replaceChildren(...[...owned].reverse().map(name=>token(name,false)))
  query('#stock-total').textContent=String(owned.size)
  listChoices()
  results(expanded)
 }
 searchBox.oninput=()=>{listChoices();choices.scrollTop=0}
 searchBox.onkeydown=event=>{
  if(event.key==='Enter'&&choices.querySelectorAll('button').length===1&&!choices.querySelector('.bar-owned'))choices.querySelector('button').click()
 }
 document.querySelectorAll('.item-modes button').forEach(button=>button.onclick=()=>{
  mode=button.dataset.mode
  searchBox.value=''
  listChoices()
  choices.scrollTop=0
 })
 suggestionFilters.forEach(button=>button.onclick=()=>{
  suggestion=button.dataset.filter
  results()
 })
 zero.onchange=()=>{
  if(zero.checked&&['spirit','liqueur'].includes(suggestion))suggestion='all'
  if(searchBox.value.trim())listChoices()
  results()
 }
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
  suggestion='all'
  render()
 })
 window.addEventListener('storage',e=>{
  if(e.key===key||e.key===null){loadStock();if(!owned.size)suggestion='all';render()}
 })
 window.addEventListener('pagehide',()=>{
  const expanded=[...missing.querySelectorAll('details[open]')].map(d=>d.dataset.item)
  history.replaceState({expanded,mode,suggestion,zero:zero.checked,term:searchBox.value},'')
 })
 function restoreBar(){
  loadStock()
  const state=history.state
  if(state?.expanded){
   mode=state.mode
   searchBox.value=state.term
   suggestion=owned.size&&state.suggestion?state.suggestion:'all'
   zero.checked=state.zero
  }
  render(state?.expanded)
 }
 restoreBar()
 window.addEventListener('pageshow',e=>{if(e.persisted)restoreBar()})
}
