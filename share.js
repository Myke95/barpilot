;(()=>{
const en=document.documentElement.lang==='en',t=(it,eng)=>en?eng:it
const svg=s=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+s+'</svg>'
const shareIcon=svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>')
const linkIcon=svg('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/>')
const h=document.querySelector('article h1'),name=h.textContent
const data=JSON.parse(document.getElementById('share-data').textContent)
const heading=document.createElement('div')
heading.className='share-heading';h.before(heading);heading.append(h)
const trigger=document.createElement('button')
trigger.className='share-btn';trigger.type='button';trigger.setAttribute('aria-haspopup','dialog')
trigger.innerHTML=shareIcon+t('Condividi','Share');heading.append(trigger)
const dlg=document.createElement('dialog');dlg.className='share-dialog';dlg.setAttribute('aria-labelledby','sh-title')
const chatIcon=svg('<path d="M5 18a9 9 0 1 1 3 2L3 21z"/><path d="M8 9h8m-8 5h5"/>')
dlg.innerHTML='<div class="sh-top"><h2 id="sh-title" tabindex="-1" autofocus></h2><button class="sh-close" aria-label="'+t('Chiudi','Close')+'">'+svg('<path d="m6 6 12 12M6 18 18 6"/>')+'</button></div>'+
 '<div class="sh-lang"><span id="sh-language">'+t('Lingua del link','Link language')+'</span><div role="group" aria-labelledby="sh-language"><button lang="it" data-lang="it">IT</button><button lang="en" data-lang="en">EN</button></div></div>'+
 '<div class="sh-preview"><img alt="" width="100" height="100"><div><small>BarPilot.it</small><b></b><p></p></div></div>'+
 '<button class="sh-main">'+shareIcon+t('Condividi link','Share link')+'</button>'+
 '<div class="sh-secondary"><a class="sh-wa" target="_blank" rel="noopener noreferrer">'+chatIcon+'WhatsApp</a><button class="sh-copy">'+linkIcon+t('Copia link','Copy link')+'</button></div>'+
 '<p class="sh-message" role="status"></p><input class="sh-fallback" readonly aria-label="URL" hidden>'
document.body.append(dlg)
const find=s=>dlg.querySelector(s)
const send=find('.sh-main'),wa=find('.sh-wa'),msg=find('.sh-message'),fallback=find('.sh-fallback')
const langs=dlg.querySelectorAll('[data-lang]'),pic=find('.sh-preview img')
find('h2').textContent=t('Condividi ','Share ')+name
pic.onerror=()=>{pic.hidden=true}
let link
function update(lang){
 const card=data[lang]
 link=document.querySelector('link[hreflang="'+lang+'"]').href
 find('.sh-preview').lang=lang
 find('.sh-preview b').textContent=card.name
 find('.sh-preview p').textContent=card.description
 langs.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.lang===lang)))
 fallback.hidden=true
 fallback.value=link
 msg.textContent=''
 // Send only the canonical URL. The receiving app builds its preview from the page.
 wa.href='https://wa.me/?text='+encodeURIComponent(link)
 let supported=typeof navigator.share==='function'
 try{if(supported&&navigator.canShare)supported=navigator.canShare({url:link})}catch{supported=false}
 send.hidden=!supported
 wa.classList.toggle('sh-main',!supported)
}
trigger.onclick=()=>{
 if(!pic.hasAttribute('src')){
  const preview=document.querySelector('meta[property="og:image"]').content
  pic.src=location.protocol==='file:'?document.querySelector('article .photo img').src:new URL(preview).pathname
 }
 update(en?'en':'it')
 dlg.showModal()
 dlg.scrollTop=0
}
find('.sh-close').onclick=()=>dlg.close()
dlg.addEventListener('click',ev=>{
 if(ev.target!==dlg)return
 const r=dlg.getBoundingClientRect()
 if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dlg.close()
})
langs.forEach(btn=>btn.onclick=()=>update(btn.dataset.lang))
send.onclick=async()=>{
 msg.textContent=''
 try{await navigator.share({url:link})}
 catch(e){
  if(e.name!=='AbortError')msg.textContent=t('Puoi copiare il link o aprire WhatsApp.','Copy the link or open WhatsApp instead.')
 }
}
find('.sh-copy').onclick=async()=>{
 const url=link
 try{
  await navigator.clipboard.writeText(url)
  if(link===url)msg.textContent=t('Link copiato','Link copied')
 }catch{
  if(link!==url)return
  fallback.hidden=false
  fallback.select()
  msg.textContent=t('Copia il link selezionato.','Copy the selected link.')
 }
}
})();
