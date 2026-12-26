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

function groceries(recipes,qty){
 const sums=new Map(),extras=new Set(),tools=new Set(),glasses=new Map()
 for(const c of recipes){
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
 host.innerHTML='<details class="shopping"><summary>Lista della spesa e attrezzi</summary><div class="basket"><p class="selection"></p><label>Porzioni <select aria-label="Porzioni per ogni cocktail"></select></label><div class="checklist"></div><button type="button">Copia lista</button><p role="status"></p></div></details>'
 const panel=host.querySelector('details'), select=panel.querySelector('select'), body=panel.querySelector('.checklist')
 panel.open=!!open
 panel.querySelector('.selection').textContent=id?'Spunta quello che hai già.':'Tutti i preferiti · '+recipes.map(c=>c.nome).join(', ')
 for(let i=1;i<=12;i++)select.add(new Option(i+(id?'':' per ricetta'),i))
 const status=panel.querySelector('[role=status]')
 let lines=[]
 function render(){
  const storage='bp-shopping-'+key+'-'+select.value
  let checked=new Set()
  try{checked=new Set(JSON.parse(localStorage.getItem(storage)||'[]'))}catch{}
  body.replaceChildren()
  lines=[recipes.map(c=>c.nome).join(', ')+' × '+select.value]
  status.textContent=''
  let disclosure=false
  for(const [group,items] of Object.entries(groceries(recipes,Number(select.value)))){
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
 }
 select.onchange=render
 panel.querySelector('button').onclick=async()=>{
  const text=lines.join('\n')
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
