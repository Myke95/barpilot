// Le anteprime locali usano ricerche senza tag. Non trasmettere quantità o preferiti.
const toolSearch={
 'Misurino da bar':'misurino cocktail jigger doppio graduato acciaio',
 'Shaker':'shaker cocktail acciaio inox',
 'Colino da bar':'colino cocktail hawthorne strainer acciaio',
 'Colino a maglia fine':'colino conico cocktail fine mesh strainer acciaio',
 'Bicchiere da miscelazione':'mixing glass cocktail vetro con beccuccio',
 'Cucchiaio da bar':'bar spoon cucchiaio cocktail lungo a spirale',
 'Spremiagrumi':'spremiagrumi manuale leva lime limone cocktail',
 'Frullatore':'frullatore per cocktail frozen ghiaccio',
 'Pestello':'pestello da cocktail muddler',
 'Coltellino e tagliere':'kit coltellino tagliere agrumi bar',
 'Tritaghiaccio o ghiaccio già tritato':'tritaghiaccio per cocktail',
 'Frusta':'frusta piccola per panna acciaio',
 'Grattugia':'grattugia fine cioccolato noce moscata acciaio',
 'Stampo per cubetti grandi':'stampo silicone cubetti ghiaccio grandi cocktail whisky'
}
const glassSearch={
 'Old Fashioned':'set bicchieri old fashioned whisky vetro lavorato fondo spesso',
 'Highball':'set bicchieri highball alti mojito vetro',
 'Calice da vino':'set calici spritz ampi vetro con stelo',
 'Coppa Martini':'set coppe martini vetro coniche stelo lungo',
 'Flûte':'set flute prosecco vetro trasparente',
 'Hurricane':'set bicchieri hurricane pina colada vetro tropicali',
 'Tiki mug in ceramica':'tiki mug ceramica marrone viso cocktail',
 'Coppa cocktail':'set coppe cocktail coupe vetro con stelo',
 'Coppa grande':'set coppe cocktail grandi con stelo',
 'Mug':'set tazze moscow mule cocktail',
 'Julep Cup':'set bicchieri mint julep acciaio',
 'Shot Glass':'set bicchierini shot vetro',
 'Tazza in vetro termoresistente':'set tazze vetro termoresistente cocktail caldi'
}
const foamOptions={
 egg:{name:'Albume pastorizzato',search:'albume uovo liquido pastorizzato'},
 plant:{name:'Aquafaba',search:'ceci cotti senza sale aggiunto in barattolo',ml:15}
}
const glassAliases={'Flute':'Flûte','Wine Glass':'Calice da vino','Hurricane Glass':'Hurricane','Bicchiere alto':'Highball','Cocktail Glass':'Coppa cocktail'}
const toolDisplay={'Bicchiere da miscelazione':'Mixing glass','Cucchiaio da bar':'Bar spoon','Colino a maglia fine':'Colino fine (facoltativo)'}
const shakerOptions={
 'Cosmopolitan':{name:'Shaker iridescente',search:'shaker cocktail cobbler tre pezzi rainbow iridescente acciaio'},
 'Espresso Martini':{name:'Shaker Boston',search:'shaker boston tin on tin acciaio 28 18 oz due pezzi'},
 'Gimlet':{name:'Mini shaker',search:'mini shaker cocktail 300 ml rame tre pezzi'}
}
function amazonSearch(terms,affiliate=location.hostname==='barpilot.it'){
 const url=new URL('https://www.amazon.it/s')
 url.searchParams.set('k',terms)
 if(affiliate)url.searchParams.set('tag','barpilot02-21')
 return url.href
}

function servingGlass(c){
 return c.nome==='Dry Martini'?'Coppa Martini':glassAliases[c.bicchiere]||c.bicchiere
}

if(typeof module!=='undefined')module.exports={amazonSearch,servingGlass,glassSearch,toolSearch,shakerOptions,foamOptions,groceries,bottleFormats,bottleEstimate}
if(typeof document!=='undefined'&&location.hostname==='barpilot.it'){
 for(const a of document.querySelectorAll('article a.product-link')){
  a.href=amazonSearch(new URL(a.href).searchParams.get('k'))
 }
}

function equipment(c){
 const items=['Misurino da bar']
 const p=c.preparazione
 if(/shak|agita/i.test(p))items.push('Shaker')
 if(/filtra|colino/i.test(p))items.push('Colino da bar')
 if(c.nome==='White Lady'||/colino fine/i.test(p)||c.note?.some(n=>/colino fine/i.test(n)))items.push('Colino a maglia fine')
 if(/bicchiere da miscelazione/i.test(p))items.push('Bicchiere da miscelazione')
 if(/frulla/i.test(p))items.push('Frullatore')
 if(/pesta|pestello/i.test(p))items.push('Pestello')
 if(/mescol|miscela|cucchia|solleva/i.test(p.replace(/senza mescolare/gi,'')))items.push('Cucchiaio da bar')
 if(c.ingredienti.some(i=>/succo di (lime|limone|arancia|pompelmo)/i.test(i.nome))||c.note?.some(n=>/spremiagrumi/i.test(n)))items.push('Spremiagrumi')
 if(/fetta|spicchio|scorza|lime/i.test(c.garnish)||[19,20].includes(c.id))items.push('Coltellino e tagliere')
 if(/ghiaccio tritato/i.test(p))items.push('Tritaghiaccio o ghiaccio già tritato')
 if(/cubetti grandi|cubo di ghiaccio grande/i.test(p))items.push('Stampo per cubetti grandi')
 if(/frusta/i.test(p))items.push('Frusta')
 if(c.id===16||c.garnish==='Noce moscata'||c.note?.some(n=>/grattugia/i.test(n)))items.push('Grattugia')
 return items
}

const bottleThresholdMl=750
// BEGIN formats
const packagesByName=new Set(["Acqua di cocco","Bevanda di mandorla","Crema di cocco","Latte condensato","Latte di cocco","Panna fresca","Purea di fragola","Purea di frutto della passione","Purea di kiwi","Purea di mango","Purea di pesca bianca","Succo di ananas","Succo di arancia","Succo di arancia rossa","Succo di mela","Succo di pera","Succo di pomodoro","Succo di pompelmo"])
const bottleCatalog={
 "Acqua":[1000],
 "Acqua di cocco":[1000],
 "Acqua frizzante":[1000],
 "Acqua tonica":[1000],
 "Albume pastorizzato":[485],
 "Amaretto":[700],
 "Amaro Nonino":[700],
 "Amer Picon":[1000],
 "Aperol":[700,1000],
 "Apple Schnapps":[700],
 "Apricot Brandy":[700],
 "Assenzio":[700],
 "Averna":[700,1000],
 "Bevanda di mandorla":[1000],
 "Bitter analcolico":[100],
 "Blue Curaçao":[700],
 "Bourbon Whiskey":[700,1000],
 "Bénédictine":[700],
 "Cachaça":[1000],
 "Calvados":[700],
 "Campari":[700,1000],
 "Chambord":[500],
 "Champagne":[750],
 "Chartreuse gialla":[700],
 "Cherry Brandy":[700],
 "Cherry Heering":[700],
 "Cognac":[700],
 "Cola":[1000],
 "Crema di cocco":[400],
 "Crema di whisky":[700,1000],
 "Crème de Cacao":[700],
 "Crème de Cacao bianca":[700],
 "Crème de Cassis":[700],
 "Crème de Menthe verde":[700],
 "Crème de Mûre":[700],
 "Crème de Noyaux":[700],
 "Crème de Violette":[700],
 "Cynar":[700],
 "Drambuie":[700],
 "Falernum":[700],
 "Fernet-Branca":[700],
 "Galliano":[700],
 "Gin":[700,1000],
 "Ginger Ale":[200],
 "Ginger Beer":[200],
 "Ginger beer analcolica":[200],
 "Granatina":[700],
 "Grand Marnier":[700],
 "Green Chartreuse":[700],
 "Irish Whiskey":[700,1000],
 "Islay Whisky":[700],
 "Latte":[1000],
 "Latte condensato":[305],
 "Latte di cocco":[400],
 "Licor 43":[700],
 "Lillet Blanc":[750],
 "Lime Cordial":[700],
 "Limonata frizzante":[330],
 "Limoncello":[700],
 "Liquore Strega":[700],
 "Liquore al caffè":[700,1000],
 "Liquore alla banana":[700],
 "Maraschino":[700],
 "Mezcal":[700],
 "Orange Curaçao":[700],
 "Orzata":[700],
 "Panna fresca":[500],
 "Passoã":[700],
 "Peach Schnapps":[700],
 "Pisco":[700],
 "Prosecco":[750],
 "Punt e Mes":[750],
 "Purea di fragola":[1000],
 "Purea di frutto della passione":[1000],
 "Purea di kiwi":[1000],
 "Purea di mango":[1000],
 "Purea di pesca bianca":[1000],
 "Rum al cocco":[700],
 "Rum bianco":[700,1000],
 "Rum invecchiato":[700],
 "Rum scuro":[700],
 "Rye Whiskey":[700],
 "Salsa Worcestershire":[150],
 "Sarti Rosa":[700],
 "Sciroppo di agave":[700],
 "Sciroppo di canna":[700],
 "Sciroppo di cannella":[700],
 "Sciroppo di curaçao blu analcolico":[700],
 "Sciroppo di lamponi":[700],
 "Sciroppo di lavanda":[700],
 "Sciroppo di miele":[700],
 "Sciroppo di rosmarino":[500],
 "Sciroppo di sambuco":[700],
 "Sciroppo di vaniglia":[700],
 "Sciroppo di zenzero":[700],
 "Sciroppo di zucchero":[700,1000],
 "Scotch Whisky":[700],
 "Select":[700,1000],
 "Sherry secco":[750],
 "Soda":[200,1500],
 "Soda al pompelmo rosa":[200],
 "Spumante rosé":[750],
 "Succo di ananas":[1000],
 "Succo di anguria":[250],
 "Succo di arancia":[1000],
 "Succo di arancia rossa":[1000],
 "Succo di barbabietola":[500],
 "Succo di carota":[500],
 "Succo di lime":[500],
 "Succo di limone":[500],
 "Succo di mandarino":[1000],
 "Succo di mela":[1000],
 "Succo di melagrana":[750],
 "Succo di mirtillo":[500],
 "Succo di mirtillo rosso":[1000],
 "Succo di pera":[1000],
 "Succo di pomodoro":[1000],
 "Succo di pompelmo":[1000],
 "Succo di uva bianca":[750],
 "Succo di uva frizzante analcolico":[750],
 "Suze":[1000],
 "Tennessee Whiskey":[700],
 "Tequila":[700,1000],
 "Triple Sec":[700],
 "Vermouth bianco":[750,1000],
 "Vermouth rosso":[750,1000],
 "Vermouth secco":[750,1000],
 "Vino bianco":[750],
 "Vino rosso":[750],
 "Vodka":[700,1000],
 "Vodka Citron":[700],
 "Vodka alla vaniglia":[1000],
 "White Crème de Menthe":[700]
}
// END formats
function bottleFormats(name){
 return Object.hasOwn(bottleCatalog,name)?bottleCatalog[name]:[]
}
// With one or two sizes, start with the fewest large bottles. Substitute
// smaller bottles while the purchased volume still covers the full dose.
function bottleEstimate(ml,formats){
 const sizes=Array.isArray(formats)?formats:[formats]
 if(!Number.isFinite(ml)||ml<bottleThresholdMl||!sizes.length||sizes.length>2||
    sizes.some(n=>!Number.isSafeInteger(n)||n<=0))return null
 const large=Math.max(...sizes),small=Math.min(...sizes)
 const quantity=Math.ceil(ml/large)
 const spare=quantity*large-ml
 const smaller=large===small?0:Math.min(quantity,Math.floor(spare/(large-small)))
 const packs=[{count:quantity-smaller,size:large},{count:smaller,size:small}].filter(p=>p.count)
 return {quantity,packs,left:spare-smaller*(large-small)}
}
function sizeLabel(ml){
 return ml>=1000?(ml/1000).toLocaleString(english?'en-US':'it-IT')+' L':ml+' ml'
}
function packLabel(quantity,packaged){
 if(packaged)return english?(quantity===1?'pack':'packs'):(quantity===1?'confezione':'confezioni')
 return english?(quantity===1?'bottle':'bottles'):(quantity===1?'bottiglia':'bottiglie')
}
function shoppingVolume(ml){
 const litres=ml>=1000
 const value=(litres?ml/1000:ml).toLocaleString('it-IT',{maximumFractionDigits:4})
 return bpItem(value+(litres?' L':' ml'))
}
function groceries(recipes,portions,volumes,useAquafaba=false){
 const sums=new Map(),extras=new Set(),tools=new Set(),glasses=new Map()
 const foam=useAquafaba?foamOptions.plant:foamOptions.egg
 let foamMl=0
 for(const c of recipes){
  const qty=portions.get(c.id)
  if(!qty)continue
  for(const item of c.ingredienti){
   if(item.nome===foamOptions.egg.name){
    foamMl+=(foam.ml??parseFloat(item.quantita))*qty
    continue
   }
   const match=item.quantita.match(/^(1\/2|[0-9,]+)(?: (.+))?$/)
   if(!match){extras.add(item.nome+' · '+item.quantita.toLowerCase());continue}
   const value=match[1]==='1/2'?0.5:Number(match[1].replace(',','.'))
   const unit=(match[2]||'').replace('cucchiaini','cucchiaino').replace('spruzzi','spruzzo').replace('pizzichi','pizzico')
   const key=item.nome+'|'+unit
   sums.set(key,(sums.get(key)||0)+value*qty)
  }
  if(/ghiaccio|cubetti/i.test(c.preparazione.replace(/senza ghiaccio/gi,'')))extras.add('Ghiaccio')
  if(c.garnish&&c.garnish!=='Nessuna')for(const garnish of c.garnish.split(', '))extras.add(garnish+' · decorazione')
  for(const t of equipment(c))tools.add(t)
  const glass=servingGlass(c)
  glasses.set(glass,(glasses.get(glass)||0)+qty)
 }
 const ingredients=Array.from(sums,([key,n])=>{
  const [name,unit]=key.split('|')
  if(unit==='ml'){
   if(n>=bottleThresholdMl && bottleFormats(name).length)volumes.set(name,n)
   if(n>=1000)return name+' · '+(n/1000).toLocaleString('it-IT',{maximumFractionDigits:4})+' L'
  }
  const plural={cucchiaino:'cucchiaini',spruzzo:'spruzzi',pizzico:'pizzichi'}
  return name+' · '+n.toLocaleString('it-IT')+' '+(n>1&&plural[unit]||unit)
 })
 if(foamMl>=bottleThresholdMl&&bottleFormats(foam.name).length)volumes.set(foam.name,foamMl)
 const foamAmount=foamMl>=1000?(foamMl/1000).toLocaleString('it-IT')+' L':foamMl+' ml'
 return {'Ingredienti':ingredients.map(x=>x.trim()).sort(),'Ghiaccio e finiture':[...extras],'Per la schiuma':foamMl?[foam.name+' · '+foamAmount]:[],'Attrezzi':[...tools],'Bicchieri':Array.from(glasses,([name,n])=>name+' × '+n)}
}

function updateShopping(only,ids){
 const host=document.getElementById('shopping')
 if(!host)return
 const id=host.dataset.recipe
 const recipes=cocktails.filter(c=>id?String(c.id)===id:only&&ids.has(String(c.id)))
 host.hidden=!recipes.length
 const key=recipes.map(c=>c.id).join('-')
 const syrupName='Sciroppo di zucchero'
 let homemade=false
 if(recipes.some(c=>c.ingredienti.some(i=>i.nome===syrupName))){
  try{
   const bar=new Set(JSON.parse(bpStore.get('bp-bar-v1')||'[]'))
   homemade=bar.has('Zucchero')&&!bar.has(syrupName)
  }catch{}
 }
 const stateKey=key+(homemade?'-homemade':'')
 if(host.dataset.key===stateKey)return
 host.dataset.key=stateKey
 const open=host.querySelector('details')?.open
 host.replaceChildren()
 if(!recipes.length)return
 host.innerHTML='<details class="shopping"><summary>'+bpText("Lista della spesa e attrezzi")+'</summary><div class="basket"><label class="primaryQty">'+bpText("Porzioni")+'<input class="portions" type="number" inputmode="numeric" min="1" step="1"></label><p class="selection"></p><p class="totals" aria-live="polite"></p><div class="bottles"></div><div class="checklist"></div><button class="copyList" type="button">'+bpText("Copia lista")+'</button><p role="status"></p></div></details>'
 const panel=host.querySelector('details'), body=panel.querySelector('.checklist')
 panel.open=open??(location.hash==='#shopping')
 panel.querySelector('.selection').textContent=(id?'':bpText('Tutti i preferiti')+' · '+recipes.map(c=>bpText(c.nome)).join(', ')+'. ')+bpText('La lista si copia senza link. Spunta gli attrezzi e i bicchieri che hai già per escluderli dalla copia.')
 const portionsInput=panel.querySelector('.portions')
 portionsInput.value=recipes.length
 const bottles=panel.querySelector('.bottles'), totals=panel.querySelector('.totals')
 const choice=document.createElement('label')
 choice.className='foam-choice'
 const plant=document.createElement('input')
 plant.type='checkbox'
 choice.append(plant,bpText('Usa aquafaba al posto dell’albume'))
 plant.onchange=render
 totals.after(choice)
 const syrupOption=document.createElement('label')
 syrupOption.className='foam-choice syrup-choice'
 const makeSimple=document.createElement('input')
 makeSimple.type='checkbox'
 makeSimple.checked=homemade
 makeSimple.onchange=render
 syrupOption.append(makeSimple,english?'Make simple syrup with sugar and water':'Preparo lo sciroppo con zucchero e acqua')
 choice.after(syrupOption)
 const sizes=new Map()
 portionsInput.autocomplete='off'
 let bottleLines=[]
 const status=panel.querySelector('[role=status]')
 let lines=[],products=new Map()
 function render(){
  portionsInput.dataset.rendered=portionsInput.value
  const total=portionsInput.valueAsNumber
  const copy=panel.querySelector('.copyList')
  copy.disabled=!Number.isSafeInteger(total)||total<=0
  bottles.replaceChildren()
  body.replaceChildren()
  choice.hidden=true
  syrupOption.hidden=true
  status.textContent=''
  bottleLines=[]
  if(copy.disabled){totals.textContent=bpText('Inserisci un numero intero di porzioni maggiore di zero.');return}
  const portions=new Map(recipes.map((c,i)=>[c.id,Math.floor(total/recipes.length)+(i<total%recipes.length?1:0)]))
  const split=recipes.map(c=>bpText(c.nome)+' × '+portions.get(c.id)).join(' · ')
  totals.textContent=total+(english?(total===1?' drink in total':' drinks in total'):' cocktail in totale')+(recipes.length>1?' · '+bpText('Ripartizione uniforme.')+' '+split:'')
  const volumes=new Map()
  const groups=groceries(recipes,portions,volumes,plant.checked)
  const isSyrup=item=>item.startsWith(syrupName+' · ')
  syrupOption.hidden=!groups.Ingredienti.some(isSyrup)
  if(makeSimple.checked)volumes.delete(syrupName)
  choice.hidden=!groups['Per la schiuma'].length
  // Keep one checkbox when several selected recipes need a shaker.
  const shaken=recipes.filter(c=>portions.get(c.id)>0&&/shak|agita/i.test(c.preparazione))
  const shaker=shaken.length===1?shakerOptions[shaken[0].nome]:null
  const storage='bp-shopping-'+key+'-'+total
  let checked=new Set()
  try{checked=new Set(JSON.parse(localStorage.getItem(storage)||'[]'))}catch{}
  body.replaceChildren()
  lines=[bpText('Porzioni totali')+' · '+total,split]
  products.clear()
  status.textContent=''
  let disclosure=false
  for(const [group,items] of Object.entries(groups)){
   if(!items.length)continue
   const h=document.createElement('h3')
   h.textContent=bpText(group)
   body.append(h)
   const shoppingLinks=group==='Attrezzi'||group==='Bicchieri'||group==='Per la schiuma'
   if(shoppingLinks)products.set(group,[])
   else lines.push('',bpText(group))
   for(const name of items){
    const variant=group==='Attrezzi'&&name==='Shaker'?shaker:null
    let itemLabel=group==='Per la schiuma'&&plant.checked?bpItem(name)+(english?' (liquid from unsalted chickpeas)':' (liquido dei ceci senza sale)'):bpItem(variant?.name||toolDisplay[name]||name)
    if(makeSimple.checked&&isSyrup(name))itemLabel+=english?' (make with equal volumes of sugar and water)':' (da preparare con pari volumi di zucchero e acqua)'
    if(!shoppingLinks)lines.push('• '+itemLabel)
    const row=document.createElement('label'), box=document.createElement('input'), text=document.createElement('span')
    box.type='checkbox'
    box.checked=checked.has(name)
    box.onchange=()=>{
     status.textContent=''
     if(box.checked)checked.add(name)
     else checked.delete(name)
     try{localStorage.setItem(storage,JSON.stringify([...checked]))}catch{}
    }
    text.textContent=itemLabel
    row.append(box,text)
    const term=group==='Per la schiuma'?(plant.checked?foamOptions.plant:foamOptions.egg).search:
     group==='Attrezzi'?(variant?.search||toolSearch[name]):group==='Bicchieri'?glassSearch[name.split(' × ')[0]]:null
    if(shoppingLinks)products.get(group).push({box,itemLabel})
    if(term){
     if(!disclosure){
      const note=document.createElement('p')
      note.className='shop-disclosure'
      note.textContent=bpText('Pubblicità · Link affiliati Amazon')
      body.append(note)
      disclosure=true
     }
     const product=document.createElement('div')
     product.className='shop-row'
     const link=document.createElement('a')
     link.href=amazonSearch(term)
     link.rel='sponsored noopener'
     link.target='_blank'
     link.textContent=english?'View ↗':'Vedi ↗'
     link.title=english?'View on Amazon.it':'Vedi su Amazon.it'
     link.setAttribute('aria-label',link.textContent+' · '+(group==='Per la schiuma'&&plant.checked?bpText('Ceci senza sale per l’aquafaba'):text.textContent)+(english?' on Amazon.it, new tab':' su Amazon, nuova scheda'))
     product.append(row,link)
     body.append(product)
    }else body.append(row)
   }
  }
  if(!volumes.size)return
  bottles.innerHTML='<h3 aria-live="polite"></h3><p class="bottle-note"></p><ul class="bottle-plan"></ul><details class="bottle-sizes"><summary></summary><p></p></details>'
  const heading=bottles.querySelector('h3')
  const plan=bottles.querySelector('.bottle-plan')
  const settings=bottles.querySelector('.bottle-sizes')
  const hasPacks=[...volumes.keys()].some(name=>packagesByName.has(name))
  bottles.querySelector('.bottle-note').textContent=english
   ?'Estimated from 750 ml per ingredient, excluding top-ups. Check sizes in store.'
   :'Stima da 750 ml per ingrediente, escluse le dosi a colmare. Controlla i formati in negozio.'
  settings.querySelector('summary').textContent=hasPacks?(english?'Change sizes':'Cambia formati'):(english?'Change bottle sizes':'Cambia formato delle bottiglie')
  settings.querySelector('p').textContent=english
   ?'Auto picks the fewest units, then the least left over. Choose a size to use only that size, or Other to enter the capacity of one unit.'
   :'Auto sceglie il minor numero di pezzi e, a parità, il minor avanzo. Seleziona un formato per usare solo quello o scegli Altro per inserire la capacità di un singolo pezzo.'
  const rows=[]
  function recount(){
   const summary=[]
   const counts=[0,0]
   copy.disabled=false
   for(const {name,ml,select,input,result,detail} of rows){
    const auto=select.value==='auto'
    const size=select.value==='custom'?input.valueAsNumber:Number(select.value)
    const estimate=bottleEstimate(ml,auto?bottleFormats(name):size)
    input.setAttribute('aria-invalid',String(!estimate))
    if(!estimate){
     copy.disabled=true
     result.textContent=bpText(name)+' · '+(english?'Invalid size':'Formato non valido')
     detail.textContent=english?'Enter the capacity in whole ml.':'Inserisci la capacità in ml interi.'
     continue
    }
    if(auto)sizes.delete(name)
    else sizes.set(name,size)
    const {quantity,left,packs}=estimate
    const packaged=packagesByName.has(name)
    counts[Number(packaged)]+=quantity
    const label=quantity+' '+packLabel(quantity,packaged)+(english?' of ':' di ')+bpText(name)
    const format=packs.length>1?' · '+packs.map(p=>p.count+' × '+sizeLabel(p.size)).join(' + ')
     :(english?' ('+sizeLabel(packs[0].size)+(quantity>1?' each':'')+')':' da '+sizeLabel(packs[0].size))
    result.textContent=label+format
    const needed=(english?'Use ':'Da usare ')+shoppingVolume(ml)
    const rest=left?(english?'Left over ':'Avanzo ')+shoppingVolume(left):(english?'No leftovers':'Nessun avanzo')
    detail.textContent=needed+' · '+rest
    summary.push('• '+result.textContent+' — '+detail.textContent)
   }
   const totalLabel=counts.map((n,i)=>n?n+' '+packLabel(n,!!i):'').filter(Boolean).join(' + ')+(english?' in total':' in totale')
   heading.textContent=copy.disabled?(english?'Check sizes':'Verifica i formati'):totalLabel
   bottleLines=copy.disabled?[]:['',totalLabel,...summary]
   status.textContent=''
  }
  for(const [name,ml] of volumes){
   const row=document.createElement('li')
   const result=document.createElement('b'),detail=document.createElement('span')
   row.append(result,detail)
   plan.append(row)
   const formats=bottleFormats(name)
   const size=sizes.get(name)??(formats.length===1?formats[0]:null)
   const field=document.createElement('div')
   const label=document.createElement('label')
   const select=document.createElement('select')
   const input=document.createElement('input')
   const prompt=english?'Size for ':'Formato per '
   select.setAttribute('aria-label',prompt+bpText(name))
   if(formats.length>1)select.add(new Option('Auto','auto'))
   for(const f of formats)select.add(new Option(sizeLabel(f),String(f)))
   select.add(new Option(english?'Other':'Altro','custom'))
   select.value=size===null?'auto':formats.includes(size)?String(size):'custom'
   input.type='number'
   input.min='1'
   input.step='1'
   input.inputMode='numeric'
   input.value=size??formats[0]
   const other=document.createElement('label')
   other.className='custom-volume'
   other.hidden=select.value!=='custom'
   input.setAttribute('aria-label',bpText('Formato in ml per')+' '+bpText(name))
   other.append(packagesByName.has(name)?(english?'One pack':'Una confezione'):(english?'One bottle':'Una bottiglia'),input,'ml')
   label.append(bpText(name),select)
   field.append(label,other)
   settings.append(field)
   rows.push({name,ml,select,input,result,detail})
   select.onchange=()=>{
    other.hidden=select.value!=='custom'
    if(other.hidden)input.value=select.value==='auto'?formats[0]:select.value
    else{input.focus();input.select()}
    recount()
   }
   input.oninput=recount
   input.onchange=recount
  }
  recount()
 }
 panel.onvolumechange=render
 portionsInput.oninput=render
 portionsInput.onchange=()=>{if(portionsInput.value!==portionsInput.dataset.rendered)render()}
 panel.querySelector('.copyList').onclick=async()=>{
  const output=lines.concat(bottleLines)
  for(const [group,items] of products){
   const missing=items.filter(item=>!item.box.checked)
   if(!missing.length)continue
   output.push('',bpText(group))
   for(const {itemLabel} of missing)output.push('• '+itemLabel)
  }
  const text=output.join('\n')
  try{await navigator.clipboard.writeText(text);status.textContent=bpText('Lista copiata.')}
  catch{
   status.textContent=bpText('Seleziona e copia la lista.')
   const area=document.createElement('textarea')
   area.value=text
   status.append(area)
   area.select()
  }
 }
 render()
}

if(typeof document!=='undefined')document.addEventListener('volumechange',()=>document.querySelector('.shopping')?.onvolumechange())
