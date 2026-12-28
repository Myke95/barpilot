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

if(typeof module!=='undefined')module.exports={amazonSearch,servingGlass,glassSearch,toolSearch,shakerOptions,foamOptions}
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
function defaultSize(name){
 if(/^(Caffè |Tè |Infuso|Acqua di fiori|Salamoia|Salsa |Latte|Bevanda di mandorla|Espresso|Albume|Panna|Purea|Crema di cocco|Succo di (lime|limone)|Sciroppo|Granatina|Orzata)/.test(name))return 0
 if(/^(Sherry secco|Vino rosso|Spumante rosé|Prosecco|Champagne|Vino bianco|Lillet Blanc)$/.test(name))return 750
 if(/^(Acqua|Limonata|Cola|Vermouth|Succo|Soda|Ginger)/.test(name))return 1000
 return 750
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
   if(n>=bottleThresholdMl && defaultSize(name))volumes.set(name,n)
   if(n>=1000)return name+' · '+(n/1000).toLocaleString('it-IT',{maximumFractionDigits:4})+' L'
  }
  const plural={cucchiaino:'cucchiaini',spruzzo:'spruzzi',pizzico:'pizzichi'}
  return name+' · '+n.toLocaleString('it-IT')+' '+(n>1&&plural[unit]||unit)
 })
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
 if(host.dataset.key===key)return
 host.dataset.key=key
 const open=host.querySelector('details')?.open
 host.replaceChildren()
 if(!recipes.length)return
 host.innerHTML='<details class="shopping"><summary>'+bpText("Lista della spesa e attrezzi")+'</summary><div class="basket"><label class="primaryQty">'+bpText("Porzioni")+'<input class="portions" type="number" inputmode="numeric" min="1" step="1"></label><p class="selection"></p><p class="totals" aria-live="polite"></p><div class="bottles"></div><div class="checklist"></div><button class="copyList" type="button">'+bpText("Copia lista")+'</button><p role="status"></p></div></details>'
 const panel=host.querySelector('details'), body=panel.querySelector('.checklist')
 panel.open=open??(location.hash==='#shopping')
 panel.querySelector('.selection').textContent=(id?'':bpText('Tutti i preferiti')+' · '+recipes.map(c=>bpText(c.nome)).join(', ')+'. ')+bpText('Spunta quello che hai già. Copiando la lista, mantieni i link solo per ciò che manca.')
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
 const sizes=new Map()
 let bottleLines=[]
 const status=panel.querySelector('[role=status]')
 let lines=[],products=new Map()
 function render(){
  const total=portionsInput.valueAsNumber
  const copy=panel.querySelector('.copyList')
  copy.disabled=![total].every(n=>Number.isSafeInteger(n)&&n>0)
  bottles.replaceChildren()
  body.replaceChildren()
  choice.hidden=true
  status.textContent=''
  bottleLines=[]
  if(copy.disabled){totals.textContent=bpText('Inserisci un numero intero di porzioni maggiore di zero.');return}
  const portions=new Map(recipes.map((c,i)=>[c.id,Math.floor(total/recipes.length)+(i<total%recipes.length?1:0)]))
  const split=recipes.map(c=>bpText(c.nome)+' × '+portions.get(c.id)).join(' · ')
  totals.textContent=total+(english?(total===1?' drink in total':' drinks in total'):' cocktail in totale')+(recipes.length>1?' · '+bpText('Ripartizione uniforme.')+' '+split:'')
  const volumes=new Map()
  const groups=groceries(recipes,portions,volumes,plant.checked)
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
    const itemLabel=group==='Per la schiuma'&&plant.checked?bpItem(name)+(english?' (liquid from unsalted chickpeas)':' (liquido dei ceci senza sale)'):bpItem(variant?.name||toolDisplay[name]||name)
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
    if(shoppingLinks)products.get(group).push({box,itemLabel,term})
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
  bottles.innerHTML='<h3>'+bpText("Bottiglie da acquistare")+'</h3><p>'+bpText("La stima parte da 750 ml per ingrediente. Puoi cambiare il formato in ml. Arrotondiamo per eccesso ed escludiamo le dosi a colmare.")+'</p>'
  const rows=[]
  function recount(){
   bottleLines=['',bpText('Bottiglie stimate')]
   let count=0
   copy.disabled=false
   for(const {name,ml,input,result} of rows){
    const size=input.valueAsNumber
    if(!Number.isSafeInteger(size)||size<=0){
     copy.disabled=true
     result.textContent=bpText('Formato non valido')
     continue
    }
    sizes.set(name,size)
    const n=Math.ceil(ml/size)
    count+=n
    result.textContent=n+(english?(n===1?' bottle':' bottles'):(n===1?' bottiglia':' bottiglie'))
    bottleLines.push(bpText(name)+' · '+n+' × '+size+' ml')
   }
   heading.textContent=copy.disabled?bpText('Verifica i formati'):count+(english?(count===1?' estimated bottle':' estimated bottles'):(count===1?' bottiglia stimata':' bottiglie stimate'))
   status.textContent=''
  }
  const heading=bottles.querySelector('h3')
  for(const [name,ml] of volumes){
   const row=document.createElement('div')
   row.innerHTML='<span></span><label><input type="number" min="1" step="1" inputmode="numeric"> ml</label><b></b>'
   row.querySelector('span').textContent=bpText(name)
   const input=row.querySelector('input')
   input.setAttribute('aria-label',bpText('Formato in ml per')+' '+bpText(name))
   input.value=sizes.get(name)||defaultSize(name)
   input.oninput=recount
   rows.push({name,ml,input,result:row.querySelector('b')})
   bottles.append(row)
  }
  recount()
 }
 panel.onvolumechange=render
 portionsInput.oninput=render
 panel.querySelector('.copyList').onclick=async()=>{
  const output=lines.slice()
  for(const [group,items] of products){
   const missing=items.filter(item=>!item.box.checked)
   if(!missing.length)continue
   output.push('',bpText(group))
   for(const {itemLabel,term} of missing){
    output.push('• '+itemLabel)
    // La lista può essere condivisa fuori dal sito. Usa link senza affiliazione.
    if(term)output.push(amazonSearch(term,false))
   }
  }
  const text=output.concat(bottleLines).join('\n')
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
