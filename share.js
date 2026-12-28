;(()=>{
const en=document.documentElement.lang==='en',t=(it,eng)=>en?eng:it
const svg=s=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+s+'</svg>'
const shareIcon=svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>')
const downloadIcon=svg('<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>')
const linkIcon=svg('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/>')
const h=document.querySelector('article h1'),name=h.textContent
const data=JSON.parse(document.getElementById('share-data').textContent)
const photo=document.querySelector('article .photo img')
const number=document.getElementById('shopping').dataset.recipe
const heading=document.createElement('div')
heading.className='share-heading';h.before(heading);heading.append(h)
const trigger=document.createElement('button')
trigger.className='share-btn';trigger.type='button';trigger.setAttribute('aria-haspopup','dialog')
trigger.innerHTML=shareIcon+t('Condividi','Share');heading.append(trigger)
const dlg=document.createElement('dialog');dlg.className='share-dialog';dlg.setAttribute('aria-labelledby','sh-title')
const save=t('Salva immagine','Save image'),copy=t('Copia link','Copy link')
dlg.innerHTML='<div class="sh-top"><h2 id="sh-title" tabindex="-1" autofocus></h2><button class="sh-close" aria-label="'+t('Chiudi','Close')+'">'+svg('<path d="m6 6 12 12M6 18 18 6"/>')+'</button></div>'+
'<div class="sh-lang"><span id="sh-language">'+t('Lingua della scheda','Card language')+'</span><div role="group" aria-labelledby="sh-language"><button lang="it" data-lang="it">IT</button><button lang="en" data-lang="en">EN</button></div></div>'+
'<img hidden class="sh-card" width="1080" height="1350">'+
'<button class="sh-main"></button><div class="sh-secondary"><a class="sh-save">'+downloadIcon+save+'</a><button class="sh-copy">'+linkIcon+copy+'</button></div>'+
'<p class="sh-info"></p><p class="sh-message" role="status"></p><input class="sh-fallback" readonly aria-label="URL" hidden>'
document.body.append(dlg)
const find=s=>dlg.querySelector(s),pic=find('.sh-card'),saveBtn=find('.sh-save'),send=find('.sh-main'),msg=find('.sh-message'),fallback=find('.sh-fallback'),langBtns=dlg.querySelectorAll('[data-lang]')
find('h2').textContent=t('Condividi ','Share ')+name
let active=null
const blobs=new Map()
function render(lang){
 if(!blobs.has(lang)){
  const promise=(async()=>{
   if(!photo.naturalWidth)await photo.decode()
   const canvas=document.createElement('canvas')
   drawRecipeCard(canvas,photo,data[lang],lang,number)
   return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
    if(blob)resolve(blob)
    else reject(new Error('Image export failed'))
   },'image/png'))
  })()
  blobs.set(lang,promise)
  promise.catch(()=>blobs.delete(lang))
 }
 return blobs.get(lang)
}
function release(){
 if(active?.src)URL.revokeObjectURL(active.src)
 pic.removeAttribute('src')
 pic.hidden=true
 active=null
}
function whatsapp(card){
 saveBtn.innerHTML=shareIcon+t('WhatsApp · link','WhatsApp link')
 saveBtn.href='https://wa.me/?text='+encodeURIComponent(card.title+' '+card.link)
 saveBtn.target='_blank'
 saveBtn.rel='noopener noreferrer'
 saveBtn.removeAttribute('download')
 saveBtn.removeAttribute('aria-disabled')
}
async function update(lang){
 release()
 const link=document.querySelector('link[hreflang="'+lang+'"]').href
 const card={link,title:data[lang].name+' · BarPilot',lang}
 active=card
 const filename='BarPilot-'+new URL(link).pathname.split('/').filter(Boolean).pop()+'-'+lang.toUpperCase()+'.png'
 fallback.hidden=true
 msg.textContent=''
 langBtns.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.lang===lang)))
 saveBtn.removeAttribute('href')
 saveBtn.setAttribute('aria-disabled','true')
 saveBtn.innerHTML=downloadIcon+save
 send.disabled=true
 send.hidden=false
 send.textContent=t('Preparo la scheda…','Preparing the card…')
 const info=find('.sh-info')
 info.textContent=''
 try{
  const blob=await render(lang)
  if(active!==card)return
  card.src=URL.createObjectURL(blob)
  pic.src=card.src
  pic.alt=lang==='en'?data.en.name+' recipe for one drink':'Ricetta per un cocktail · '+data.it.name
  pic.lang=lang
  pic.hidden=false
  try{
   const file=new File([blob],filename,{type:'image/png'})
   const share={files:[file]}
   if(navigator.share&&navigator.canShare?.(share)){
    card.share=share
    const withLink={...share,title:card.title,text:link}
    if(navigator.canShare(withLink))card.share=withLink
   }
  }catch{ /* Download and copy remain available. */ }
  send.disabled=false
  card.filename=filename
  if(card.share){
   send.innerHTML=shareIcon+t('Condividi immagine','Share image')
   saveBtn.href=card.src
   saveBtn.download=filename
   saveBtn.removeAttribute('target')
   saveBtn.removeAttribute('aria-disabled')
   info.textContent=t('Puoi anche copiare il link della ricetta per WhatsApp e i social.','You can also copy the recipe link for WhatsApp or social media.')
  }else{
   send.innerHTML=downloadIcon+save
   whatsapp(card)
   info.textContent=t('Salva la scheda per allegarla a una chat o a un post. Il pulsante WhatsApp invia solo il link.','Save the card to attach it to a chat or post. The WhatsApp button shares only the link.')
  }
 }catch{
  if(active!==card)return
  send.hidden=true
  whatsapp(card)
  info.textContent=t('Immagine non disponibile. Puoi condividere il link della ricetta.','Image unavailable. You can still share the recipe link.')
 }
}
trigger.onclick=()=>{
 update(en?'en':'it')
 dlg.showModal()
 dlg.scrollTop=0
}
find('.sh-close').onclick=()=>dlg.close()
dlg.addEventListener('close',()=>{if(!dlg.open)release()})
dlg.addEventListener('click',ev=>{
 if(ev.target!==dlg)return
 const r=dlg.getBoundingClientRect()
 if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dlg.close()
})
langBtns.forEach(btn=>btn.onclick=()=>{if(btn.dataset.lang!==active?.lang)update(btn.dataset.lang)})
send.onclick=async()=>{
 const card=active
 if(!card?.src)return
 msg.textContent=''
 if(!card.share){
  const a=document.createElement('a')
  a.href=card.src
  a.download=card.filename
  document.body.append(a)
  a.click()
  a.remove()
  return
 }
 try{await navigator.share(card.share)}
 catch(e){
  if(e.name!=='AbortError'&&active===card)msg.textContent=t('Usa “Salva immagine” per allegare la scheda manualmente.','Use “Save image” to attach the card yourself.')
 }
}
find('.sh-copy').onclick=async()=>{
 const card=active
 try{
  await navigator.clipboard.writeText(card.link)
  if(active===card)msg.textContent=t('Link copiato','Link copied')
 }catch{
  if(active!==card)return
  fallback.hidden=false
  fallback.value=card.link
  fallback.select()
  msg.textContent=t('Copia il link selezionato.','Copy the selected link.')
 }
}
})();

// La scheda è disegnata solo su richiesta, usando la foto della pagina.
function drawRecipeCard(canvas,photo,card,lang,number){
 const en=lang==='en',ink='#101917',cream='#fff5e3',gold='#f3bb77',soft='#dde1d7'
 const serif='Georgia, "Times New Roman", serif',sans='"Segoe UI", Arial, sans-serif'
 canvas.width=1080
 canvas.height=1350
 const g=canvas.getContext('2d')
 const font=(size,family=sans,style='')=>{g.font=(style+' '+size+'px '+family).trim()}
 const width=s=>g.measureText(s).width
 function write(s,x,y,colour=cream,align='left'){
  g.fillStyle=colour
  g.textAlign=align
  g.fillText(s,x,y)
  return width(s)
 }
 function fit(s,max,start,family=sans,style=''){
  let size=start
  font(size,family,style)
  while(size>12&&width(s)>max)font(--size,family,style)
  return size
 }
 function line(x,y,w){
  g.fillStyle='#475951'
  g.fillRect(x,y,w,2)
 }
 function brand(x,y,size){
  font(size,serif,'bold')
  x+=write('BAR',x,y)
  font(size,serif,'italic bold')
  x+=write('Pilot',x,y,gold)
  write('.it',x,y)
 }
 function wrap(s,max){
  const lines=[]
  let current=''
  for(const word of s.split(/\s+/)){
   const next=current?current+' '+word:word
   if(current&&width(next)>max){lines.push(current);current=word}
   else current=next
  }
  if(current)lines.push(current)
  return lines
 }
 g.fillStyle=ink
 g.fillRect(0,0,1080,1350)
 brand(66,95,52)
 font(25,sans,'bold')
 write((en?'COCKTAIL RECIPES':'RICETTE COCKTAIL')+'    /    '+String(number).padStart(2,'0'),1014,90,gold,'right')
 line(66,133,948)
 fit(card.name,948,102,serif)
 write(card.name,62,248)
 const kind=card.kind.toUpperCase()+(en?'   ·   SERVES 1':'   ·   1 PORZIONE')
 fit(kind,481,27,sans,'bold')
 write(kind,68,314,gold)
 // Fit the whole glass, including tall portraits and pictures with an alpha channel.
 const pw=photo.naturalWidth||photo.width,ph=photo.naturalHeight||photo.height
 // The landscape assets include transparent padding on both sides.
 const scale=pw>ph?465/ph:Math.min(426/pw,465/ph)
 g.save()
 g.beginPath()
 g.rect(588,290,426,465)
 g.clip()
 g.drawImage(photo,801-pw*scale/2,522-ph*scale/2,pw*scale,ph*scale)
 g.restore()
 const items=card.ingredients
 let size=35,qtyWidth,rows,rowHeight
 do{
  --size
  font(size-2,sans,'bold')
  qtyWidth=Math.max(...items.map(([q])=>width(q)))+28
  font(size)
  rows=items.map(([,item])=>wrap(item,492-qtyWidth))
  rowHeight=rows.reduce((n,r)=>n+Math.ceil(size*1.17)*r.length+9,0)
 }while(size>15&&(rowHeight>385||rows.some(r=>r.some(s=>width(s)>492-qtyWidth))))
 const leading=Math.ceil(size*1.17)
 const gap=Math.min(32,9+(385-rowHeight)/items.length)
 let y=355+(385-rowHeight-(gap-9)*items.length)/2
 rows.forEach((row,i)=>{
  const base=y+gap/2+size*.92
  font(size-2,sans,'bold')
  write(items[i][0],68,base,gold)
  font(size)
  row.forEach((s,j)=>write(s,68+qtyWidth,base+leading*j))
  y+=gap+row.length*leading
  if(i<rows.length-1)line(68,Math.round(y),492)
 })
 line(66,772,948)
 // Group consecutive sentences, keeping every instruction in its original order.
 const steps=card.steps
 const partitions=[]
 if(steps.length<=3)partitions.push(steps)
 else for(let i=1;i<steps.length-1;i++)for(let j=i+1;j<steps.length;j++){
  partitions.push([steps.slice(0,i).join(' '),steps.slice(i,j).join(' '),steps.slice(j).join(' ')])
 }
 let groups,stepSize=36,spacing,total
 do{
  font(--stepSize)
  const cache=new Map()
  function split(s){
   if(!cache.has(s))cache.set(s,wrap(s,856))
   return cache.get(s)
  }
  let best=Infinity
  for(const partition of partitions){
   const lines=partition.map(split)
   const counts=lines.map(r=>r.length)
   const score=counts.reduce((a,b)=>a+b,0)+2*(Math.max(...counts)-Math.min(...counts))
   if(score<best){best=score;groups=lines}
  }
  spacing=Math.ceil(stepSize*1.21)
  total=groups.flat().length*spacing+(groups.length-1)*Math.floor(stepSize*.45)
 }while(stepSize>12&&total>321)
 y=788+(321-total)/2+stepSize
 for(const [i,group] of groups.entries()){
  font(stepSize+2,serif,'italic')
  write('0'+(i+1),66,y,gold)
  font(stepSize)
  for(const s of group){
   write(s,150,y,soft)
   y+=spacing
  }
  y+=Math.floor(stepSize*.45)
 }
 line(66,1122,948)
 const footer=en?'Making drinks for a crowd?':'Cocktail per una festa?'
 fit(footer,940,47,serif,'italic')
 write(footer,66,1203)
 const call=en?'Scale your recipe and get a shopping list at':'Calcola le dosi e crea la lista della spesa su'
 fit(call,633,32)
 write(call,68,1277,soft)
 font(48,serif,'bold')
 const logoWidth=width('BAR')
 font(48,serif,'italic bold')
 const start=1014-logoWidth-width('Pilot')-width('.it')
 brand(start,1280,48)
 return {stepSize,size,total,groups,rows}
}
