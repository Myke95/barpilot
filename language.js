// The locale URLs are real documents. A manual language choice overrides country detection.
const english = document.documentElement.lang === 'en'
const bpText = value => english ? (window.bpTerms?.[value] ?? value) : value
const bpStore = {
 get(key, temporary=false) {
  try { return (temporary ? sessionStorage : localStorage).getItem(key) } catch { return null }
 },
 set(key, value, temporary=false) {
  try {
   const store = temporary ? sessionStorage : localStorage
   store.setItem(key, value)
   return true
  } catch { return false }
 }
}
const bpLanguageReady = (async () => {
 const current = english ? 'en' : 'it'
 const pref = 'bp-language'
 const target = lang => document.querySelector('link[hreflang="'+lang+'"]').href
 let interacted = false
 document.addEventListener('click', event => {
  interacted = true
  const link = event.target.closest('.languages a')
  if (!link || location.protocol === 'file:') return
  const lang = link.hreflang
  const saved = bpStore.set(pref,lang)
  bpStore.set('bp-auto-lang',lang,true)
  if (lang === current) event.preventDefault()
  else if (!saved) link.hash = 'language-' + lang
 })
 document.addEventListener('keydown',()=>{interacted=true},{once:true})
 if (location.origin !== 'https://barpilot.it' || location.hash === '#language-'+current) return true
 let lang = bpStore.get(pref)
 if (!['it','en'].includes(lang)) {
  // A direct link to the English edition already has an explicit language.
  if (english || document.referrer.startsWith(location.origin+'/')) return true
  lang = bpStore.get('bp-auto-lang',true)
  if (!lang) {
   const controller = new AbortController()
   const timer = setTimeout(()=>controller.abort(), 2000)
   try {
    const res = await fetch('https://api.country.is/', {
     credentials:'omit', referrerPolicy:'no-referrer', cache:'no-store', signal:controller.signal
    })
    if (!res.ok) throw Error('Country unavailable')
    const {country} = await res.json()
    if (typeof country !== 'string' || !/^[A-Z]{2}$/.test(country)) throw Error('Unknown country')
    lang = country === 'IT' ? 'it' : 'en'
   } catch {
    lang = /^it(-|$)/i.test(navigator.language || 'it') ? 'it' : 'en'
   } finally { clearTimeout(timer) }
   if (interacted || bpStore.get(pref)) return true
   bpStore.set('bp-auto-lang',lang,true)
  }
 }
 if (lang === current || !['it','en'].includes(lang)) return true
 const destination = new URL(target(lang))
 destination.search = location.search
 destination.hash = location.hash
 location.replace(destination.href)
 return false
})()

let bpOunces = bpStore.get('bp-volume') === 'oz'
function bpVolume(text) {
 if (!bpOunces) return text
 return text.replace(/(\d+(?:[.,]\d+)?)\s*(ml|L)\b/g, (_,amount,unit) => {
  const ml = Number(amount.replace(',','.')) * (unit === 'L' ? 1000 : 1)
  const oz = (ml/29.5735295625).toLocaleString(english?'en-US':'it-IT',{maximumFractionDigits:2})
  return oz + ' fl oz'
 })
}
function bpItem(text) {
 const translated = text.split(' · ').map(part=>{
  const [name,n] = part.split(' × ')
  if (n) return bpText(name)+' × '+n
  if (/^[\d.,]+ (ml|L)$/.test(part)) {
   if (!english && !bpOunces) return part
   return part.replaceAll('.','').replace(',','.')
  }
  return bpText(part).replace(/^(\d+) (\S+)$/,(_,count,unit)=>count+' '+bpText(unit))
 }).join(' · ')
 return bpVolume(translated)
}
document.addEventListener('DOMContentLoaded',()=>{
 const buttons = document.querySelectorAll('.units button')
 const quantities = document.querySelectorAll('[data-ml-text]')
 function display() {
  buttons.forEach(b=>b.setAttribute('aria-pressed',String((b.value==='oz')===bpOunces)))
  quantities.forEach(el=>{el.textContent=bpVolume(el.dataset.mlText)})
 }
 display()
 buttons.forEach(button=>button.onclick=()=>{
  bpOunces = button.value === 'oz'
  bpStore.set('bp-volume',button.value)
  display()
  document.dispatchEvent(new Event('volumechange'))
 })
})
