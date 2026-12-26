// Inserire qui solo link di affiliazione approvati, per nome esatto dell'attrezzo.
// Esempio di chiave: "Shaker". Nessun collegamento commerciale attivo.
const toolLinks = {}

function equipment(c){
 const items=['Misurino da bar']
 const p=c.preparazione
 if(/shak|agita/i.test(p))items.push('Shaker')
 if(/filtra/i.test(p))items.push('Colino da bar')
 if(/bicchiere da miscelazione/i.test(p))items.push('Bicchiere da miscelazione')
 if(/frulla/i.test(p))items.push('Frullatore')
 if(/pestare/i.test(p))items.push('Pestello')
 if(/mescol|miscela|cucchia|solleva|mescola/i.test(p)||[6,14,25,28,30,54,60,73].includes(c.id))items.push('Cucchiaio da bar')
 if(c.ingredienti.some(i=>/succo di (lime|limone|arancia|pompelmo)/i.test(i.nome)))items.push('Spremiagrumi')
 if(/fetta|spicchio|scorza|lime/i.test(c.garnish)||[19,20].includes(c.id))items.push('Coltellino e tagliere')
 if([7,13,15,19,20,54,57,75].includes(c.id))items.push('Tritaghiaccio o ghiaccio già tritato')
 if(c.id===16)items.push('Grattugia')
 return items
}

function defaultSize(name){
 if(/^(Espresso|Albume|Panna|Purea|Crema di cocco|Succo di (lime|limone)|Sciroppo|Granatina|Orzata)/.test(name))return 0
 if(/^(Prosecco|Champagne|Vino bianco|Lillet Blanc)$/.test(name))return 750
 if(/^(Vermouth|Succo|Soda|Ginger)/.test(name))return 1000
 return 700
}
function groceries(recipes,portions,volumes){
 const sums=new Map(),extras=new Set(),tools=new Set(),glasses=new Map()
 for(const c of recipes){
  const qty=portions.get(c.id)
  if(!qty)continue
  for(const item of c.ingredienti){
   const match=item.quantita.match(/^(1\/2|[0-9,]+)(?: (.+))?$/)
   if(!match){extras.add(item.nome+' · '+item.quantita.toLowerCase());continue}
   const value=match[1]==='1/2'?0.5:Number(match[1].replace(',','.'))
   const unit=(match[2]||'').replace('cucchiaini','cucchiaino').replace('spruzzi','spruzzo').replace('pizzichi','pizzico')
   const key=item.nome+'|'+unit
   sums.set(key,(sums.get(key)||0)+value*qty)
  }
  if(![6,8,69,70,71].includes(c.id))extras.add('Ghiaccio')
  if(c.garnish&&c.garnish!=='Nessuna')for(const garnish of c.garnish.split(', '))extras.add(garnish+' · decorazione')
  for(const t of equipment(c))tools.add(t)
  glasses.set(c.bicchiere,(glasses.get(c.bicchiere)||0)+qty)
 }
 const ingredients=Array.from(sums,([key,n])=>{
  const [name,unit]=key.split('|')
  if(unit==='ml'){
   if(defaultSize(name))volumes.set(name,n)
   if(n>=1000)return name+' · '+(n/1000).toLocaleString('it-IT',{maximumFractionDigits:4})+' L'
  }
  const plural={cucchiaino:'cucchiaini',spruzzo:'spruzzi',pizzico:'pizzichi'}
  return name+' · '+n.toLocaleString('it-IT')+' '+(n>1&&plural[unit]||unit)
 })
 return {'Ingredienti':ingredients.map(x=>x.trim()).sort(),'Ghiaccio e finiture':[...extras],'Attrezzi':[...tools],'Bicchieri':Array.from(glasses,([name,n])=>name+' × '+n)}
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
 host.innerHTML='<details class="shopping"><summary>Lista della spesa e attrezzi</summary><div class="basket"><label class="primaryQty">Porzioni<input class="portions" type="number" inputmode="numeric" min="1" step="1"></label><details class="party"><summary>Organizzi una festa?</summary><label>Invitati<input class="guests" type="number" inputmode="numeric" min="1" step="1"></label><label>Cocktail a persona<input class="servings" type="number" inputmode="numeric" min="1" step="1" value="1"></label><button class="applyParty" type="button">Calcola porzioni</button></details><p class="selection"></p><p class="totals" aria-live="polite"></p><div class="bottles"></div><div class="checklist"></div><button class="copyList" type="button">Copia lista</button><p role="status"></p></div></details>'
 const panel=host.querySelector('details'), guests=panel.querySelector('.guests'), servings=panel.querySelector('.servings'), body=panel.querySelector('.checklist')
 panel.open=!!open
 panel.querySelector('.selection').textContent=id?'Spunta quello che hai già.':'Tutti i preferiti · '+recipes.map(c=>c.nome).join(', ')
 const party=panel.querySelector('.party'), portionsInput=panel.querySelector('.portions')
 guests.value=portionsInput.value=recipes.length
 const bottles=panel.querySelector('.bottles'), totals=panel.querySelector('.totals')
 const sizes=new Map()
 let bottleLines=[]
 const status=panel.querySelector('[role=status]')
 let lines=[]
 function render(){
  const total=portionsInput.valueAsNumber
  const copy=panel.querySelector('.copyList')
  copy.disabled=![total].every(n=>Number.isSafeInteger(n)&&n>0)
  bottles.replaceChildren()
  body.replaceChildren()
  status.textContent=''
  bottleLines=[]
  if(copy.disabled){totals.textContent='Inserisci un numero intero di porzioni maggiore di zero.';return}
  const portions=new Map(recipes.map((c,i)=>[c.id,Math.floor(total/recipes.length)+(i<total%recipes.length?1:0)]))
  const split=recipes.map(c=>c.nome+' × '+portions.get(c.id)).join(' · ')
  totals.textContent=total+' cocktail in totale'+(recipes.length>1?' · Ripartizione uniforme. '+split:'')
  const volumes=new Map()
  const groups=groceries(recipes,portions,volumes)
  const storage='bp-shopping-'+key+'-'+total
  let checked=new Set()
  try{checked=new Set(JSON.parse(localStorage.getItem(storage)||'[]'))}catch{}
  body.replaceChildren()
  lines=['Porzioni totali · '+total,split]
  status.textContent=''
  let disclosure=false
  for(const [group,items] of Object.entries(groups)){
   if(!items.length)continue
   const h=document.createElement('h3')
   h.textContent=group
   body.append(h)
   lines.push('',group)
   for(const name of items){
    lines.push('• '+name)
    const row=document.createElement('label'), box=document.createElement('input'), text=document.createElement('span')
    box.type='checkbox'
    box.checked=checked.has(name)
    box.onchange=()=>{
     if(box.checked)checked.add(name)
     else checked.delete(name)
     try{localStorage.setItem(storage,JSON.stringify([...checked]))}catch{}
    }
    text.textContent=name
    row.append(box,text)
    body.append(row)
    if(group==='Attrezzi'&&toolLinks[name]?.startsWith('https://')){
     if(!disclosure){
      const note=document.createElement('p')
      note.textContent='Link affiliati. Come affiliato Amazon ricevo un guadagno dagli acquisti idonei.'
      body.insertBefore(note,row)
      disclosure=true
     }
     const link=document.createElement('a')
     link.href=toolLinks[name]
     link.rel='sponsored noopener noreferrer'
     link.target='_blank'
     link.textContent='Vedi su Amazon ↗'
     body.append(link)
    }
   }
  }
  if(!volumes.size)return
  bottles.innerHTML='<h3>Bottiglie da acquistare</h3><p>Modifica il formato in ml in base alla confezione. Arrotondiamo per eccesso, senza scorta extra. Le dosi a colmare non sono incluse.</p>'
  const rows=[]
  function recount(){
   bottleLines=['','Bottiglie stimate']
   let count=0
   copy.disabled=false
   for(const {name,ml,input,result} of rows){
    const size=input.valueAsNumber
    if(!Number.isSafeInteger(size)||size<=0){
     copy.disabled=true
     result.textContent='Formato non valido'
     continue
    }
    sizes.set(name,size)
    const n=Math.ceil(ml/size)
    count+=n
    result.textContent=n+(n===1?' bottiglia':' bottiglie')
    bottleLines.push(name+' · '+n+' × '+size+' ml')
   }
   heading.textContent=copy.disabled?'Verifica i formati':count+(count===1?' bottiglia stimata':' bottiglie stimate')
   status.textContent=''
  }
  const heading=bottles.querySelector('h3')
  for(const [name,ml] of volumes){
   const row=document.createElement('div')
   row.innerHTML='<span></span><label><input type="number" min="1" step="1" inputmode="numeric"> ml</label><b></b>'
   row.querySelector('span').textContent=name
   const input=row.querySelector('input')
   input.setAttribute('aria-label','Formato in ml per '+name)
   input.value=sizes.get(name)||defaultSize(name)
   input.oninput=recount
   rows.push({name,ml,input,result:row.querySelector('b')})
   bottles.append(row)
  }
  recount()
 }
 const apply=party.querySelector('.applyParty')
 function preview(){
  const n=guests.valueAsNumber*servings.valueAsNumber
  apply.disabled=![guests.valueAsNumber,servings.valueAsNumber,n].every(x=>Number.isSafeInteger(x)&&x>0)
  apply.textContent=apply.disabled?'Inserisci due numeri interi positivi':'Usa '+n+(n===1?' porzione':' porzioni')
 }
 guests.oninput=servings.oninput=preview
 apply.onclick=()=>{
  portionsInput.value=guests.valueAsNumber*servings.valueAsNumber
  party.open=false
  render()
  party.querySelector('summary').focus()
 }
 preview()
 portionsInput.oninput=render
 panel.querySelector('.copyList').onclick=async()=>{
  const text=lines.concat(bottleLines).join('\n')
  try{await navigator.clipboard.writeText(text);status.textContent='Lista copiata.'}
  catch{
   status.textContent='Seleziona e copia la lista.'
   const area=document.createElement('textarea')
   area.value=text
   status.append(area)
   area.select()
  }
 }
 render()
}
