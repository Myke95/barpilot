const fs=require('fs')
// Ship just the sizes in spesa.js. Keep the product references in bottiglie.json.
const {confezioni,formati}=require('./bottiglie.json')
const catalogue=Object.entries(formati).map(([name,references])=>{
 const sizes=Object.keys(references).map(Number)
 if(!sizes.length||sizes.length>2||sizes.some(n=>!Number.isSafeInteger(n)||n<=0))throw Error('Formati non validi: '+name)
 return ' '+JSON.stringify(name)+':'+JSON.stringify(sizes)
})
const source=fs.readFileSync('spesa.js','utf8')
const generated='const packagesByName=new Set('+JSON.stringify(confezioni)+')\nconst bottleCatalog={\n'+catalogue.join(',\n')+'\n}'
const updated=source.replace(/\/\/ BEGIN formats[\s\S]*?\/\/ END formats/,'// BEGIN formats\n'+generated+'\n// END formats')
if(source!==updated)fs.writeFileSync('spesa.js',updated)
const {amazonSearch,servingGlass,glassSearch,toolSearch,shakerOptions,foamOptions}=require('./spesa.js')
const list=JSON.parse(fs.readFileSync('data.js','utf8').split(' = ')[1].trim().slice(0,-1))
const site='https://barpilot.it/'
const storie=JSON.parse(fs.readFileSync('storie.json','utf8'))
const pubblicazioni={
 'www.diffordsguide.com':'Difford’s Guide','www.aperol.com':'Aperol','negroni.campari.com':'Campari',
 'ianfleming.com':'Ian Fleming Publications','www.discoverpuertorico.com':'Discover Puerto Rico',
 'www.selectaperitivo.it':'Select','www.peru.travel':'Perú Travel','koppi.se':'Koppi','www.lavazza.it':'Lavazza',
 'www.blog.arnoldpalmer.com':'Arnold Palmer','www.smithsonianmag.com':'Smithsonian Magazine',
 'www.teausa.com':'Tea Association of the USA','www.japan.travel':'Japan Travel','photocontest.smithsonianmag.com':'Smithsonian',
 'www.walgreensbootsalliance.com':'Walgreens','timesofindia.indiatimes.com':'The Times of India','licor43.com':'Licor 43'
}
const escapeText=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const enData=JSON.parse(fs.readFileSync('english.json','utf8'))
// Only publish a teaser in the link preview. Keep the recipe itself on the page.
function shareData(c){
 const cards={}
 for(const lang of ['it','en']){
  const en=lang==='en'
  const name=en?(enData.terms[c.nome]??c.nome):c.nome
  const title=name+' | BarPilot'
  const description=en?'See the recipe step by step, adjust servings and get your shopping list.':'Scopri la ricetta passo passo, scegli le porzioni e crea la lista della spesa.'
  cards[lang]={name,title,description}
 }
 return cards
}
const urls=[]
const slug=c=>c.immagine.split('/')[1].split('.')[0]
const route=(c,english)=>english?'en/recipes/'+(enData.terms[c.nome] ? enData.terms[c.nome].toLowerCase().replace(/[^a-z0-9]+/g,'-') : slug(c))+'/':'ricette/'+slug(c)+'/'
fs.mkdirSync('en',{recursive:true})
fs.writeFileSync('en/terms.js','window.bpTerms = '+JSON.stringify(enData.terms,null,1)+'\n')
for(const en of [false,true]){
const prefix=en?'en/':''
const lang=en?'en':'it'
const t=x=>en?(enData.terms[x]??x):x
const text=(it,eng)=>en?eng:it
const locale=en?'en':'it-IT'
function story(c){
 const s=storie[c.id]
 if(!s||s.nome!==c.nome||!s.testo||(en&&!enData.stories[c.id]))throw Error('Storia da controllare per '+c.nome)
 let reference=''
 if(s.fonte){
  const url=new URL(s.fonte),publisher=pubblicazioni[url.hostname]
  if(url.protocol!=='https:'||!publisher)throw Error('Fonte da verificare per '+c.nome)
  reference='<a href="'+escapeText(url.href)+'" target="_blank" rel="noopener noreferrer">'+text("Fonte","Source")+' · '+publisher+' ↗</a>'
 }else if(s.base){
  const base=list.find(x=>x.id===s.base)
  reference='<a href="../../'+path(base)+'">'+text("Scopri anche","Try also")+' · '+escapeText(t(base.nome))+' →</a>'
 }
 if(s.confronto)reference+=' <a href="'+escapeText(s.confronto)+'" target="_blank" rel="noopener noreferrer">'+text("Ricetta IBA","IBA recipe")+' ↗</a>'
 const title=en?(s.fonte?'History and origins':s.base?'About this variation':'Behind the drink'):s.fonte?'Storia e curiosità':s.base?'Origine della variante':'L’idea del drink'
 return `<aside class="story" aria-labelledby="story-title"><h2 id="story-title">${title}</h2><p>${escapeText(en?enData.stories[c.id]:s.testo)}</p>${reference}</aside>`
}
const homeTitle=en?'BarPilot – '+list.length+' cocktail and mocktail recipes':'BarPilot – Il mondo dei cocktail'
const homeDescription=en?'Browse 300 cocktail and mocktail recipes by ingredient or spirit. Get step-by-step instructions, measurements in ml or US fluid ounces and a shopping list.':'Scopri '+list.length+' ricette di cocktail e analcolici, con dosi, ingredienti, preparazione e consigli per creare il tuo drink perfetto.'
const cover=site+'img/barpilot-cocktail.jpg'
const coverAlt=en?'Six cocktails at the BarPilot bar, including a Negroni, Mojito and Espresso Martini':'Sei cocktail sul bancone di BarPilot, dal Negroni al Mojito e all’Espresso Martini'
const path=c=>route(c,en).slice(prefix.length)
const write=(file,s)=>{urls.push(site+prefix+file.replace(/index\.html$/,''));fs.writeFileSync(prefix+file,s)}
const structured=data=>'<script type="application/ld+json">'+JSON.stringify(data).replaceAll('<','\\u003c')+'</script>'
const sorted=list.slice().sort((a,b)=>t(a.nome).localeCompare(t(b.nome),lang))
const homeData=structured({'@context':'https://schema.org','@graph':[
 {'@type':'WebSite',url:site,name:'BarPilot',alternateName:'Bar Pilot',inLanguage:locale},
 {'@type':'CollectionPage',url:site+prefix,name:homeTitle,description:homeDescription,primaryImageOfPage:cover,inLanguage:locale},
 {'@type':'ItemList',name:text('Ricette cocktail di BarPilot','BarPilot cocktail recipes'),numberOfItems:sorted.length,itemListElement:sorted.map((c,i)=>({'@type':'ListItem',position:i+1,url:site+prefix+path(c)}))}
]})
const collections=require('./collections.cjs')(sorted,en)
const collectionPath=g=>en?g.eng.slice(prefix.length):g.it
const collectionName=text('Categorie','Categories')
const collectionGroups=require('./collections.cjs').menu(collections,en)
function collectionMenu(up,current){
 const controls=collectionGroups.map(({title},i)=>'<button type="button" aria-controls="topics-'+i+'">'+title+'</button>').join('')
 const panels=collectionGroups.map(({title,links},i)=>{
  const items=links.map(({g,label})=>
   '<a href="'+up+collectionPath(g)+'"'+(current===g?' aria-current="page"':'')+'><span>'+label+'</span><span class="topic-total">'+g.items.length+'</span></a>'
  ).join('')
  return '<div class="topic-links" id="topics-'+i+'"><small>'+title+'</small>'+items+'</div>'
 }).join('')
 return '<details class="collections"><summary>'+collectionName+'</summary><nav aria-label="'+collectionName+'"><div class="topic-groups" hidden>'+controls+'</div>'+panels+'</nav></details>'
}
function recipeCollections(c){
 const matches=collections.filter(g=>g.items.includes(c)).sort((a,b)=>a.items.length-b.items.length).slice(0,3)
 if(!matches.length)return ''
 return '<div class="more-topics"><small>'+collectionName+'</small>'+matches.map(g=>'<a href="../../'+collectionPath(g)+'">'+g.title+' →</a>').join('')+'</div>'
}
function related(c){
 const all=c.ingredienti.map(x=>x.nome)
 const score=r=>r.ingredienti.reduce((n,x,i)=>n+(all.includes(x.nome)?(i===0&&x.nome===all[0]?4:1):0),0)
 const similar=list.filter(r=>r.id!==c.id&&r.alcolico===c.alcolico&&score(r)>0).sort((a,b)=>score(b)-score(a)).slice(0,3)
 if(!similar.length)return recipeCollections(c)
 return '<nav class="related" aria-label="'+text('Ricette simili','Similar recipes')+'"><h2>'+text('Prova anche','You might also like')+'</h2>'+similar.map(r=>'<a href="../../'+path(r)+'">'+t(r.nome)+' ↗</a>').join('')+recipeCollections(c)+'</nav>'
}
const privacy=fs.readFileSync(en?'privacy-en.inc':'privacy.inc','utf8')
function instagramLink(withText=false){
 const caption=withText?text('Seguici su Instagram','Follow us on Instagram'):''
 const label=withText?caption+' · @barpilot.it':text('Segui @barpilot.it su Instagram','Follow @barpilot.it on Instagram')
 const icon='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.6"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.8" cy="6.3" r="1.25" fill="currentColor" stroke="none"/></svg>'
 return '<a class="bp-instagram" href="https://www.instagram.com/barpilot.it/" target="_blank" rel="noopener noreferrer" aria-label="'+label+'" title="'+label+'">'+icon+caption+'</a>'
}
function page(title,desc,body,c,json='',bar=false,collection=null){
 const pageTitle=c?title+' | BarPilot':title
 const levels=c||collection?'../../':bar?'../':''
 const home=levels||'./',root=levels+(en?'../':'')
 const itURL=collection?collection.it:c?route(c,false):bar?'il-mio-bar/':'',enURL=collection?collection.eng:c?route(c,true):bar?'en/my-bar/':'en/'
 const url=site+(en?enURL:itURL)
 const nav=['it','en'].map(code=>'<a lang="'+code+'" hreflang="'+code+'" href="'+root+(code==='it'?itURL||'./':enURL)+'" aria-label="'+(code==='it'?'Italiano':'English')+'"'+(code===lang?' aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join(' · ')
 const preview=c?shareData(c)[lang]:{title:pageTitle,description:desc}
 const jpg=c?'img/preview/'+slug(c)+'.jpg':''
 const hasJpg=c&&fs.existsSync(jpg)
 const image=c?site+(hasJpg?jpg:c.immagine):cover,alt=c?t(c.nome):coverAlt
 const dimensions=c?(hasJpg?'<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="800"><meta property="og:image:height" content="800">':''):'<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1734"><meta property="og:image:height" content="907">'
 return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${pageTitle}</title><meta name="description" content="${desc}"><link rel="canonical" href="${url}">
 <link rel="alternate" hreflang="it" href="${site+itURL}">
 <link rel="alternate" hreflang="en" href="${site+enURL}">
 <link rel="alternate" hreflang="x-default" href="${site+enURL}">
 <script src="${root}language.js?v=oz1"></script>
 ${c?'':'<meta name="google-site-verification" content="e8zftQ8zERfr9B15rLJ74onKDUg6rSblw25R6Vrt7Js" />\n '}<link rel="icon" sizes="16x16 32x32 48x48 96x96" href="${root}favicon.ico">
 <link rel="icon" type="image/png" sizes="192x192" href="${root}favicon.png">
 <link rel="apple-touch-icon" sizes="180x180" href="${root}apple-touch-icon.png">
 <meta name="robots" content="index,follow,max-image-preview:large">
 <meta property="og:locale" content="${en?'en_US':'it_IT'}"><meta property="og:site_name" content="BarPilot">
 <meta property="og:title" content="${escapeText(preview.title)}"><meta property="og:description" content="${escapeText(preview.description)}">
 <meta property="og:url" content="${url}"><meta property="og:image" content="${image}">
 <meta property="og:image:alt" content="${escapeText(alt)}">
${dimensions}
 <meta name="twitter:card" content="${c?'summary':'summary_large_image'}"><meta name="twitter:image" content="${image}">
 <meta name="twitter:image:alt" content="${escapeText(alt)}">
 <meta property="og:type" content="${c?'article':'website'}">
 ${c||bar||collection?'':'<script>if("scrollRestoration" in history)history.scrollRestoration="manual"</script>'}<link rel="stylesheet" href="${root}style.css?v=instagram3">${c?'<link rel="stylesheet" href="'+root+'share.css?v=2"><script defer src="'+root+'share.js?v=2"></script>':''}<script defer src="${root}statistiche.js?v=intl1"></script>${json||homeData}</head>
 <body><header><a class="brand" href="${home}">BAR<i>Pilot</i></a>${instagramLink()}<nav class="languages" aria-label="${text('Lingua','Language')}">${nav}</nav>${c||bar||collection?'<a class="back-link" href="'+home+text('#catalogo','#catalog')+'">← '+text('Tutti i cocktail','All cocktails')+'</a>':'<button id="saved">♡ '+t('Preferiti')+'</button>'}</header>
 <main>${body}</main><footer>© BarPilot · ${text('Bevi responsabilmente','Drink responsibly')}<p class="affiliate-notice">${text('In qualità di Affiliato Amazon io ricevo un guadagno dagli acquisti idonei.','As an Amazon Associate I earn from qualifying purchases.')}</p>${privacy}</footer>
 ${en?'<script src="'+root+'en/terms.js?v=ad3"></script>':''}<script src="${root}data.js?v=sour-1"></script><script src="${root}spesa.js?v=dosi5"></script><script src="${root}app.js?v=collections4"></script>${bar?'<script src="'+root+'my-bar.js?v=7"></script>':''}</body></html>`
}
const heart=c=>`<button class="heart" data-id="${c.id}" aria-label="${t('Preferiti')}, ${t(c.nome)}">♡</button>`
const tags=c=>c.alcolico?c.tag.slice(0,2).map(t).join(' · '):text('Analcolico','Alcohol-free')
const names=c=>c.ingredienti.map(x=>t(x.nome)).join(', ')
// Top and base of the glass measured on a 112-unit square.
const framing={
  "americano": [28,106],
  "angel-face": [25,111],
  "aperol-spritz": [26,104],
  "apple-martini": [31,104],
  "aviation": [33,101],
  "b-52": [32,91],
  "bahama-mama": [23,100],
  "bellini": [24,96],
  "between-the-sheets": [37,96],
  "black-russian": [36,93],
  "blood-and-sand": [31,100],
  "bloody-mary": [28,102],
  "blue-hawaiian": [24,103],
  "blue-lagoon": [28,102],
  "boulevardier": [17,97],
  "bramble": [37,93],
  "brandy-alexander": [28,97],
  "bronx": [30,99],
  "brooklyn": [31,98],
  "caipirinha": [22,102],
  "caipiroska": [18,99],
  "clover-club": [19,104],
  "cosmopolitan": [18,104],
  "cuba-libre": [28,95],
  "daiquiri": [28,100],
  "dark-n-stormy": [29,99],
  "dry-martini": [12,103],
  "el-diablo": [12,104],
  "espresso-martini": [7,106],
  "french-75": [6,103],
  "french-connection": [18,92],
  "garibaldi": [8,105],
  "gimlet": [12,102],
  "gin-fizz": [6,104],
  "godfather": [18,96],
  "godmother": [18,96],
  "hanky-panky": [15,106],
  "hugo": [14,103],
  "kamikaze": [25,97],
  "kir": [7,104],
  "kir-royale": [8,104],
  "last-word": [20,106],
  "lemon-drop": [12,104],
  "long-island-iced-tea": [12,101],
  "mai-tai": [26,102],
  "manhattan": [13,103],
  "margarita": [16,106],
  "martinez": [13,106],
  "mimosa": [8,105],
  "mint-julep": [22,101],
  "mojito": [13,101],
  "moscow-mule": [30,105],
  "negroni": [16,96],
  "negroni-sbagliato": [16,96],
  "old-fashioned": [19,99],
  "paloma": [10,105],
  "paradise": [21,106],
  "penicillin": [14,94],
  "pina-colada": [20,106],
  "pisco-sour": [18,99],
  "rusty-nail": [21,99],
  "screwdriver": [11,101],
  "sea-breeze": [11,101],
  "sex-on-the-beach": [9,102],
  "shirley-temple": [14,102],
  "sidecar": [11,106],
  "southside": [22,106],
  "stinger": [21,101],
  "tequila-sunrise": [12,106],
  "tom-collins": [10,104],
  "tommy-s-margarita": [26,100],
  "vesper": [14,103],
  "virgin-colada": [18,105],
  "virgin-mojito": [15,100],
  "whiskey-sour": [18,98],
  "white-lady": [21,106],
  "white-russian": [17,99]
}
function picture(c,detail=false,folder=''){
 const src=(detail?'../../':folder)+(en?'../':'')+c.immagine
 const img='<img '+(detail?'':'loading="lazy" ')+'src="'+src+'" alt="'+(detail?t(c.nome):'')+'">'
 const slug=c.immagine.split('/')[1].split('.')[0]
 const narrow=['bellini','bloody-mary','bramble']
 const portrait=['aperol-spritz','apple-martini','aviation','b-52','bahama-mama','between-the-sheets','black-russian','blood-and-sand','blue-hawaiian','blue-lagoon','brandy-alexander','bronx','brooklyn','daiquiri','dark-n-stormy']
 const [top,base]=framing[slug]||[15,97]
 const scale=Math.min(1.33,80/(base-top))
 const offset=99-base*scale
 const content=!narrow.includes(slug)&&!portrait.includes(slug)?img:'<span class="portrait" style="--image:url('+src+');--edge:'+(narrow.includes(slug)?'17%':'10.5%')+'">'+img+'</span>'
 return '<span class="frame" style="--image:url('+src+');--size:'+(scale*100).toFixed(2)+'%;--top:'+(offset/1.12).toFixed(2)+'%"><span class="focus">'+content+'</span></span>'
}
function productLink(label,term){
 if(!term)throw new Error('Ricerca Amazon mancante per '+label)
 const accessory=term===toolSearch['Stampo per cubetti grandi']?'Stampo per cubetti grandi':term===toolSearch['Tritaghiaccio o ghiaccio già tritato']?'Tritaghiaccio':''
 const title=(t(accessory)||label)+text(' su Amazon',' on Amazon.it')
 return `<a class="product-link" href="${amazonSearch(term,false)}" target="_blank" rel="sponsored noopener" title="${title}" aria-label="${accessory?label+' · ':''}${title}, ${text("nuova scheda","new tab")}">${label}</a>`
}
function recipeLinks(c){
 const glass=glassSearch[servingGlass(c)],terms=new Map()
 const add=(term,...words)=>words.forEach(word=>terms.set(word.toLowerCase(),term))
 add(glass,'bicchiere di servizio','bicchiere','coppa','coppetta','tazza','calice','mug')
 add(glassSearch.Highball,'highball','high ball','bicchiere alto')
 add(glassSearch['Old Fashioned'],'old fashioned','bicchiere basso')
 add(glassSearch['Coppa cocktail'],'coppetta cocktail','coppetta da cocktail','coppa cocktail','cocktail glass')
 add(glassSearch['Coppa Martini'],'coppa martini','coppetta martini')
 add(glassSearch['Calice da vino'],'calice da vino','wine glass')
 add(glassSearch['Flûte'],'flûte','flute')
 add(glassSearch.Hurricane,'hurricane glass','hurricane')
 add(glassSearch['Tiki mug in ceramica'],'tiki mug','tiki mug in ceramica')
 add(glassSearch['Julep Cup'],'julep cup')
 add(glassSearch['Shot Glass'],'shot glass','bicchierino')
 add('tazza di terracotta per cocktail','tazza di terracotta')
 add(toolSearch['Bicchiere da miscelazione'],'bicchiere da miscelazione','mixing glass')
 add(toolSearch['Cucchiaio da bar'],'cucchiaio da bar','cucchiaio','cucchiaino','bar spoon','barspoon')
 add(toolSearch['Misurino da bar'],'misurino da bar','misurino','jigger')
 add(foamOptions.egg.search,'albume pastorizzato','albume')
 add(shakerOptions[c.nome]?.search||toolSearch.Shaker,'shaker')
 add(toolSearch['Colino da bar'],'colino da bar','colino','strainer')
 add(toolSearch['Colino a maglia fine'],'colino a maglia fine','colino fine')
 add(toolSearch.Grattugia,'grattugia fine')
 add(toolSearch['Stampo per cubetti grandi'],'cubetti grandi','cubo di ghiaccio grande')
 add(toolSearch['Tritaghiaccio o ghiaccio già tritato'],'ghiaccio tritato','tritaghiaccio')
 for(const name of ['Frullatore','Pestello','Spremiagrumi','Frusta'])add(toolSearch[name],name.toLowerCase())
 if(en){
  terms.clear()
  add(glass,'glass','serving glass','wine glass','highball glass','rocks glass','hurricane glass','Martini glass','coupe','flute','shot glass','mug','julep cup','tiki mug','heatproof glass mug')
  add(shakerOptions[c.nome]?.search||toolSearch.Shaker,'shaker')
  add(foamOptions.egg.search,'pasteurized egg white','egg white')
  add(toolSearch['Bicchiere da miscelazione'],'mixing glass')
  add(toolSearch['Misurino da bar'],'jigger')
  add(toolSearch['Colino da bar'],'strainer','strainers')
  add(toolSearch['Colino a maglia fine'],'fine mesh strainer')
  add(toolSearch['Cucchiaio da bar'],'bar spoon','spoon')
  add(toolSearch['Stampo per cubetti grandi'],'large ice cubes','large ice cube')
  add(toolSearch['Tritaghiaccio o ghiaccio già tritato'],'crushed ice')
  for(const key of ['Frullatore','Pestello','Spremiagrumi','Frusta','Grattugia'])add(toolSearch[key],t(key).toLowerCase())
 }
 // Prima le espressioni complete, per distinguere il mixing glass dal bicchiere di servizio.
 const match=new RegExp('\\b(?:'+[...terms.keys()].sort((a,b)=>b.length-a.length).join('|')+')\\b','gi')
 return text=>text.replace(match,word=>productLink(word,terms.get(word.toLowerCase())))
}
function qty(q){
 return en?t(q).replace(',','.').replace(/^(\d+) (\S+)$/,(_,n,u)=>n+' '+t(u)):q
}
function volume(s){
 return s.replace(/\d+(?:[.,]\d+)? ml\b/g,part=>'<span data-ml-text="'+part+'">'+part+'</span>')
}
function ingredientLine(item){
 const egg=item.nome===foamOptions.egg.name
 const name=egg?productLink(t(item.nome),foamOptions.egg.search):t(item.nome)
 const alternative=egg?'<p class="foam-note">'+text('In alternativa, usa ','Alternatively, use ')+volume(foamOptions.plant.ml+' ml')+text(' di aquafaba, il liquido dei ',' of aquafaba, the liquid from ')+productLink(text('ceci in barattolo senza sale','canned unsalted chickpeas'),foamOptions.plant.search)+'.</p>':''
 const dose=volume(qty(item.quantita))
 const syrup=item.nome==='Sciroppo di zucchero'?'<p class="foam-note syrup-tip">'+text(
  'Puoi prepararlo tu. Sciogli una parte di zucchero in una parte di acqua calda, misurate con lo stesso cucchiaio. Lascia raffreddare e usa '+dose+' di sciroppo.',
  'Make your own by stirring equal volumes of sugar and warm water until dissolved. Let it cool, then measure '+dose+' of the finished syrup.'
 )+'</p>':''
 return '<div class="line"><span>'+name+'</span><b>'+dose+'</b></div>'+alternative+syrup
}
function translateStep(step){
 if(!en)return step
 if(!enData.steps[step])throw Error('Missing translation: '+step)
 return enData.steps[step]
}
const units='<div class="units" role="group" aria-label="'+text('Unità di misura','Volume units')+'"><button type="button" value="ml">ml</button><button type="button" value="oz" title="'+text('1 oz ≈ 29,57 ml','1 oz ≈ 29.57 ml')+'">oz</button></div>'
for(const c of list){
 const link=recipeLinks(c)
 const name=t(c.nome)
 const desc=en?'How to make '+name+' with '+names(c)+'. Ingredients for one drink and step-by-step instructions.':'Come preparare '+name+' con '+names(c)+'. Dosi per un cocktail e procedimento.'
 const ingredients=c.ingredienti.map(x=>qty(x.quantita)+' '+t(x.nome))
 const steps=c.preparazione.split(/(?<=\.)\s+/).map(translateStep)
 const schema={'@context':'https://schema.org','@type':'Recipe',name,url:site+prefix+path(c),inLanguage:locale,image:site+c.immagine,description:desc,recipeYield:'1 cocktail',recipeCategory:c.alcolico?'Cocktail':text('Analcolico','Mocktail'),recipeIngredient:ingredients,recipeInstructions:steps.map(text=>({'@type':'HowToStep',text}))}
 fs.mkdirSync(prefix+path(c),{recursive:true})
 write(path(c)+'index.html',page(name+text(' • Ricetta e dosi',' • '+(c.alcolico?'Cocktail':'Mocktail')+' recipe'),desc,`<article><div><div class="photo">${picture(c,true)}${heart(c)}</div><div id="shopping" data-recipe="${c.id}"></div></div><section><small>${tags(c)}</small><h1>${name}</h1>
 <p class="serving-glass"><span><svg width="17" height="19" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="${text('Bicchiere','Glass')}"><path d="M2 3h16l-8 9zM10 12v7m-5 0h10M6 7h8"/></svg>${productLink(en?t(servingGlass(c)):c.bicchiere,glassSearch[servingGlass(c)])}</span><span class="ad-label">${text('Link affiliati Amazon','Amazon.it affiliate links')}</span></p><div class="measure"><h2>${text('Ingredienti per un cocktail','Ingredients for one drink')}</h2>${units}</div>
 ${c.ingredienti.map(ingredientLine).join('')}
 <h2>${text('Preparazione passo per passo','Step-by-step instructions')}</h2><ol class="steps">${steps.map(x=>'<li>'+volume(link(x))+'</li>').join('')}</ol>
 ${c.varianti?'<p>'+text('Varianti','Variations')+' · '+c.varianti.map(t).join(', ')+'</p>':''}${c.note?'<p class="tip">'+link(c.note.map(translateStep).join(' '))+'</p>':''}${instagramLink(true)}</section>${story(c)}${related(c)}</article>`,c,structured(schema)+'<script id="share-data" type="application/json">'+JSON.stringify(shareData(c)).replaceAll('<','\\u003c')+'</script>'))
}
const {spirits}=require('./my-bar.js')
const bases=c=>Object.keys(spirits).filter(k=>c.ingredienti.some(i=>spirits[k].includes(i.nome)))
const searchData=c=>`data-spirits="${bases(c).join('|')}" data-key="${escapeText(names(c)+' '+tags(c)+' '+c.tag.map(t).join(' '))}" data-alcohol="${+c.alcolico}"`
const cards=sorted.map(c=>`<div class="card" ${searchData(c)}><a href="${path(c)}">${picture(c)}<small>${tags(c)}</small><h2>${t(c.nome)}</h2></a>${heart(c)}</div>`).join('')
const barName=text('Il mio Bar','My Bar')
const barPath=text('il-mio-bar/','my-bar/')
const barDesc=text('Scegli gli ingredienti che hai già e scopri quali cocktail puoi preparare o completare con un solo ingrediente.','Select the ingredients you already have to see which cocktails you can make and which need just one more ingredient.')
fs.mkdirSync(prefix+barPath,{recursive:true})
const barCards=sorted.map(c=>`<div class="card"><a href="../${path(c)}">${picture(c,false,'../')}<small>${tags(c)}</small><h2>${t(c.nome)}</h2></a>${heart(c)}</div>`).join('')
write(barPath+'index.html',page(barName+' | BarPilot',barDesc,`
<section class="bar-intro"><h1>${barName}</h1><p>${text('Seleziona quello che hai già e scopri quali cocktail puoi preparare.','Select what you already have to see which cocktails you can make.')}</p></section>
<div class="bar-layout">
 <section id="stock" aria-labelledby="stock-title">
  <h2 id="stock-title">${text('I tuoi ingredienti','Your ingredients')} <span id="stock-total"></span></h2>
  <div id="owned" class="tokens"></div>
  <p id="stock-note"></p><p id="lime-note" class="bar-info" hidden>${text("Il lime intero vale anche per succo e spicchi.","Whole limes also count as lime juice and wedges.")}</p>
  <label class="bar-search"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input id="find-item" type="search" autocomplete="off" aria-label="${text('Cerca un ingrediente o un cocktail','Search ingredients or cocktails')}" placeholder="${text('Ingrediente o cocktail…','Ingredient or cocktail…')}"></label>
  <div class="item-modes" role="group" aria-label="${text('Mostra ingredienti','Show ingredients')}">
   <button data-mode="popular" aria-pressed="true">${text('Più usati','Popular')}</button>
   <button data-mode="spirit" aria-pressed="false">${text('Distillati','Spirits')}</button>
   <button data-mode="liqueur" aria-pressed="false">${text('Liquori','Liqueurs')}</button>
   <button data-mode="syrup" aria-pressed="false">${text('Sciroppi','Syrups')}</button>
   <button data-mode="aperitif" aria-pressed="false">${text('Aperitivi','Aperitifs')}</button>
   <button data-mode="all" aria-pressed="false">${text('Tutti','All')}</button>
  </div>
  <div id="choices" class="tokens"></div>
  <p id="storage-note">${text('La selezione resta in questo browser, senza registrazione.','Your selection stays in this browser. No sign-up needed.')}</p>
  <a id="jump" href="#bar-results"></a>
 </section>
 <div id="bar-results" tabindex="-1">
  <div class="bar-head"><h2 id="ready-title" aria-live="polite">${text('Puoi preparare','Ready to make')}</h2><label class="zero"><input type="checkbox" role="switch" id="zero">${text("Solo analcolici","Alcohol-free only")}</label></div>
  <p class="bar-info" id="ready-status" role="status"></p>
  <div class="grid" id="ready"></div>
  <div id="ideas"></div>
  <p class="bar-info" id="bar-note">${text('Il confronto considera gli ingredienti della ricetta. Controlla a parte dosi, ghiaccio e decorazioni.','Matches are based on recipe ingredients. Check quantities, ice and garnishes separately.')}</p>
 </div>
</div><div id="bar-cards" hidden>${barCards}</div>`,null,structured({'@context':'https://schema.org','@type':'WebApplication',name:barName,url:site+prefix+barPath,description:barDesc,inLanguage:locale,applicationCategory:'LifestyleApplication',operatingSystem:'Web'}),true))
const scenes={
 'rum-cocktails':'set-colada','mezcal-cocktails':'tool-lime','pisco-cocktails':'kit-casa',
 'cognac-cocktails':'kit-pro','cachaca-cocktails':'tool-lime','calvados-cocktails':'tool-mixing',
 'aperol-cocktails':'set-spritz','pineapple-cocktails':'set-colada','strawberry-cocktails':'set-bellini',
 'bitter-cocktails':'set-negroni','tart-cocktails':'tool-lime','sweet-cocktails':'set-colada',
 'creamy-cocktails':'kit-casa','date-night-cocktails':'set-martini','easy-cocktails':'kit-pro',
 'gin-cocktails':'tool-mixing','vodka-cocktails':'set-martini','white-rum-cocktails':'set-mojito',
 'tequila-cocktails':'tool-lime','whisky-cocktails':'kit-pro','prosecco-cocktails':'set-bellini',
 'campari-cocktails':'set-negroni','coffee-cocktails':'kit-pro','lime-cocktails':'tool-lime',
 'mint-cocktails':'set-mojito','fruit-mocktails':'set-colada','mojito-variations':'set-mojito',
 'daiquiri-variations':'kit-casa','aperitif-cocktails':'set-spritz','summer-cocktails':'set-colada',
 'after-dinner-cocktails':'set-negroni','no-shaker-cocktails':'tool-mixing','two-ingredient-cocktails':'kit-pro'
}
for(const g of collections){
 const folder=collectionPath(g)
 fs.mkdirSync(prefix+folder,{recursive:true})
 const url=site+prefix+folder
 const count=g.items.length+' '+text('ricette','recipes')
 const schema={'@context':'https://schema.org','@type':'CollectionPage',url,name:g.title,description:g.desc,inLanguage:locale,
  mainEntity:{'@type':'ItemList',numberOfItems:g.items.length,itemListElement:g.items.map((c,i)=>({
   '@type':'ListItem',position:i+1,url:site+prefix+path(c),name:t(c.nome)
  }))}}
 const tiles=g.items.map(c=>`<div class="card" ${searchData(c)}><a href="../../${path(c)}">${picture(c,false,'../../')}<small>${tags(c)}</small><h2>${t(c.nome)}</h2><p>${escapeText(c.ingredienti.slice(0,3).map(i=>t(i.nome)).join(' · '))}${c.ingredienti.length>3?' …':''}</p></a>${heart(c)}</div>`).join('')
 const scene=scenes[g.slug]
 const banner=scene?scene+'.webp':'barpilot-cocktail.jpg'
 const body=`<section class="collection-intro" style="--scene:url(../../${en?'../':''}img/${banner})">
 <div><small>${collectionName} · ${count}</small><h1>${g.title}</h1><p>${g.desc}</p></div>
 <aside><small>${text('Consiglio del bartender','Bartender’s tip')}</small><p>${g.hint}</p></aside>
 </section>
 <div class="collection-nav">${collectionMenu('../../',g)}<a href="../../${barPath}" class="bar-entry">${barName} →</a></div>
 <div class="collection-search">
  <label><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input type="search" aria-label="${text('Cerca in questa categoria','Search this category')}" placeholder="${text('Cerca in questa categoria','Search this category')}…" autocomplete="off"></label>
  <span id="count" role="status">${count}</span>
 </div>
 <div class="collection-empty" hidden><p>${text('Nessuna ricetta in questa categoria corrisponde alla ricerca.','No recipes in this category match your search.')}</p><button type="button">${text('Mostra tutte le ricette della categoria','Show all recipes in this category')}</button></div>
 <div class="grid collection-grid">${tiles}</div>`
 write(folder+'index.html',page(g.title+' · '+count+' | BarPilot',g.desc,body,null,structured(schema),false,g))
}
write('index.html',page(homeTitle,homeDescription,`
<section class="hero kit-slide" aria-label="${text("Bicchieri e attrezzi da bar","Glassware and bar tools")}" aria-roledescription="${text("carosello","carousel")}">
<div class="slide-photo" aria-hidden="true"><img src="${en?'../':''}img/kit-casa.webp" fetchpriority="high" alt=""></div>
<div class="kit-copy"><small>${text("Attrezzi da bar","Bar tools")}</small><h2>${text("Il tuo primo kit","Your first cocktail kit")}</h2><p>${text("Shaker, misurino e colino per l’aperitivo a casa.","A shaker, jigger and strainer for cocktails at home.")}</p><div class="kit-actions"><a class="cta" target="_blank" rel="sponsored noopener">${text("Kit su Amazon ↗","Shop kit on Amazon.it ↗")}</a><span class="ad-note">${text("Pubblicità","Ad")}</span></div></div>
<span class="image-caption">${text("Immagine generata con IA","AI-generated image")}</span>
<div class="controls"><button id="prev" aria-label="${text("Slide precedente","Previous slide")}"><svg viewBox="0 0 42 24" width="38" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12H39M29 2L39 12L29 22"/></svg></button><span id="position"></span><button id="next" aria-label="${text("Slide successiva","Next slide")}"><svg viewBox="0 0 42 24" width="38" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12H39M29 2L39 12L29 22"/></svg></button></div></section>
<div class="tools" id="${text('catalogo','catalog')}"><div class="catalog-name"><h1>${text("Ricette cocktail","Cocktail recipes")}</h1><a class="bar-entry" href="${barPath}"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M2 4h20L12 14zM12 14v7M7 21h10M6 8h12"/></svg>${barName}</a></div><input type="search" aria-label="${text("Cerca cocktail o ingrediente","Search cocktails or ingredients")}" placeholder="${text("Cerca cocktail o ingrediente","Search cocktails or ingredients")}…"></div>
<p id="tip" hidden>${text("Usa il cuore per aggiungere o togliere una ricetta. I preferiti restano in questo browser, senza registrazione.","Tap a heart to save or remove a recipe. Favourites stay in this browser. No sign-up needed.")}</p><div id="shopping" hidden></div><div class="results browse"><p id="count" role="status">${list.length} ${text("ricette","recipes")}</p>${collectionMenu('')}<label class="zero"><input type="checkbox" role="switch" id="zero">${text("Solo analcolici","Alcohol-free only")}</label></div><div class="grid">${cards}</div>`))
}
if(new Set(urls).size!==urls.length)throw Error('Duplicate URL')
fs.writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: '+site+'sitemap.xml\n')
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'</urlset>')
