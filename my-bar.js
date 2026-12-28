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
function stocked(owned,name){
 return owned.has(name)||(owned.has('Lime')&&(name==='Succo di lime'||name==='Spicchi di lime'))
}
function makeSyrup(owned){
 return owned.has('Zucchero')&&!owned.has('Sciroppo di zucchero')
}
function hasBarItem(owned,name){
 return stocked(owned,name)||(name==='Sciroppo di zucchero'&&makeSyrup(owned))
}
function barMatches(recipes,owned,alcoholFree=false){
 const ready=[],groups=new Map(),other=[]
 for(const recipe of recipes){
  if(alcoholFree&&recipe.alcolico)continue
  const required=new Set(recipe.ingredienti.map(i=>i.nome))
  const missing=[...required].filter(name=>!hasBarItem(owned,name))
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
// A short editorial selection, one familiar drink per base. Only recommend
// these when the base is present and at most two ingredients are missing.
const barClassics=new Set([
 'Mojito','Gin Tonic','Tequila Sunrise','Vodka Tonic','Old Fashioned','Manhattan',
 'Irish Coffee','Pisco Sour','Caipirinha','Dark ’n’ Stormy',"Dark 'n' Stormy",
 'Godfather','Sidecar','Cosmopolitan','Jack Rose','Mezcal Margarita'
])
function barSuggestions(matches,owned){
 if(!owned.size)return []
 const near=matches.ranked.flatMap(([name,recipes])=>recipes.map(recipe=>({
  recipe,missing:[name],shared:recipe.ingredienti.length-1
 })))
 const previous=barPairing(matches,owned)
 const classics=[...near,...matches.other].filter(({recipe,missing})=>
  barClassics.has(recipe.nome)&&owned.has(recipe.ingredienti[0].nome)&&missing.length<=2
 ).sort((a,b)=>b.shared-a.shared||a.missing.length-b.missing.length)
 const result=new Map()
 function add(item){result.set(item.recipe.id,item)}
 if(previous)add(previous)
 for(const item of classics)add(item)
 for(const item of near)add(item)
 // Include a nearby syrup recipe when there is no one-ingredient syrup match.
 if(!matches.ready.length&&!near.some(item=>isBarSyrup(item.missing[0]))){
  const syrup=matches.other.filter(item=>item.missing.length===2&&owned.has(item.recipe.ingredienti[0].nome)&&item.missing.some(isBarSyrup))
   .sort((a,b)=>b.shared-a.shared)[0]
  if(syrup)add(syrup)
 }
 // Still show useful matches for a small inventory.
 if(!matches.ready.length&&result.size<3){
  const rest=matches.other.slice().sort((a,b)=>a.missing.length-b.missing.length||b.shared-a.shared)
  for(const item of rest){
   add(item)
   if(result.size>=3)break
  }
 }
 return [...result.values()]
}
if(typeof module!=='undefined')module.exports={barMatches,barPairing,barSuggestions,isBarSyrup,barCategory,spirits}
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
 const ready=query('#ready'),ideas=query('#ideas'),jump=query('#jump')
 let mode='popular',unsaved=false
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
 function syrupHint(recipe){
  if(!makeSyrup(owned))return ''
  const syrup=recipe.ingredienti.find(i=>i.nome==='Sciroppo di zucchero')
  if(!syrup)return ''
  const amount=bpItem(syrup.quantita)
  return label('Prepara '+amount+' di sciroppo con zucchero e acqua.','Make '+amount+' of simple syrup with sugar and water.')
 }
 function recipeCheck(recipe){
  const link=el('a','','recipe-check')
  link.href=cards.get(String(recipe.id)).querySelector('a').href
  const names=recipe.ingredienti.map(i=>i.nome)
  const have=names.filter(name=>stocked(owned,name)),need=names.filter(name=>!hasBarItem(owned,name))
  const hint=syrupHint(recipe)
  link.append(el('strong',bpText(recipe.nome)+' ↗'))
  if(have.length)link.append(el('span',label('Hai già','You have')+' · '+have.map(bpText).join(', ')))
  if(hint)link.append(el('span',hint))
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
   if(stocked(owned,name)&&!term)return false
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
     if(stocked(owned,name))choices.append(el('span','✓ '+bpText(name)+label(' · già nel bar',' · in your bar'),'bar-owned'))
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
 function moveCard(c,container,missing=[]){
  const card=cards.get(String(c.id))
  card.querySelector('.needed')?.remove()
  card.querySelector('.syrup-hint')?.remove()
  const hint=syrupHint(c)
  if(hint)card.append(el('p',hint,'foam-note syrup-hint'))
  if(missing.length){
   const note=el('div','','needed')
   if(!owned.size)note.textContent=missing.map(bpText).join(' · ')
   else{
    note.append(el('span',label(missing.length===1?'Manca':'Mancano','Missing')))
    for(const name of missing){
     const add=el('button',bpText(name))
     add.setAttribute('aria-label',label('Aggiungi al bar ','Add to My Bar ')+bpText(name))
     add.title=label('Ho anche ','I also have ')+bpText(name)
     add.onclick=()=>{
      change(name,true)
      query('#bar-results').focus({preventScroll:true})
      query('#bar-results').scrollIntoView()
     }
     note.append(add)
    }
   }
   card.append(note)
  }
  container.append(card)
 }
 function results(){
  const matches=barMatches(ordered,owned,zero.checked)
  const n=matches.ready.length
  const next=matches.ranked.reduce((sum,[,recipes])=>sum+recipes.length,0)
  const pool=query('#bar-cards')
  for(const card of document.querySelectorAll('#bar-results .card'))pool.append(card)
  ready.replaceChildren()
  ideas.replaceChildren()
  for(const c of matches.ready)moveCard(c,ready)
  const count=label(n===1?'1 cocktail pronto':n+' cocktail pronti',n===1?'1 drink ready':n+' drinks ready')
  query('#ready-title').textContent=owned.size?count:label('Puoi preparare','Ready to make')
  const near=next?label(next===1?'Per 1 ricetta manca un solo ingrediente.':'Per '+next+' ricette manca un solo ingrediente.',next===1?'1 recipe needs just one more ingredient.':next+' recipes need just one more ingredient.'):''
  const suggestions=barSuggestions(matches,owned)
  const message=!owned.size
   ?label('Aggiungi il primo ingrediente per vedere le tue ricette.','Add your first ingredient to find matching recipes.')
   :zero.checked&&!n&&!suggestions.length
   ?label('Nessuna ricetta analcolica usa gli ingredienti selezionati. Aggiungi altri ingredienti o disattiva “Solo analcolici”.','No alcohol-free recipe uses your selected ingredients. Add more ingredients or turn off “Alcohol-free only”.')
   :near
  query('#ready-status').textContent=message
  jump.hidden=!owned.size
  jump.textContent=label('Vedi risultati','See results')+' ↓'
  query('#stock-note').textContent=owned.size?count+(next?' · '+next+label(next===1?' quasi pronto':' quasi pronti',' almost ready'):''):''
  if(!owned.size){
   const starters=zero.checked?matches.other.slice().sort((a,b)=>a.missing.length-b.missing.length).slice(0,3)
    :[24,78,77].map(id=>matches.other.find(o=>o.recipe.id===id)).filter(Boolean)
   suggestions.push(...starters)
  }
  if(!suggestions.length)return
  const grid=el('div','','grid')
  ideas.append(el('h2',owned.size?label('Da completare','Almost there'):label('Idee per iniziare','Ideas to get started')))
  if(owned.size)ideas.append(el('p',label('Tocca un ingrediente mancante se lo hai già.','Tap a missing ingredient if you already have it.'),'bar-info'))
  ideas.append(grid)
  for(const {recipe,missing} of suggestions)moveCard(recipe,grid,missing)
 }
 function render(){
  stock.replaceChildren(...[...owned].reverse().map(name=>token(name,false)))
  query('#stock-total').textContent=String(owned.size)
  query('#lime-note').hidden=!owned.has('Lime')
  listChoices()
  results()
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
 zero.onchange=()=>{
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
  render()
 })
 window.addEventListener('storage',e=>{
  if(e.key===key||e.key===null){loadStock();render()}
 })
 window.addEventListener('pagehide',()=>{
  history.replaceState({mode,zero:zero.checked,term:searchBox.value},'')
 })
 function restoreBar(){
  loadStock()
  const state=history.state
  if(state?.mode){
   mode=state.mode
   searchBox.value=state.term
   zero.checked=state.zero
  }
  render()
 }
 restoreBar()
 window.addEventListener('pageshow',e=>{if(e.persisted)restoreBar()})
}
