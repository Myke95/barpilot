const fs=require('fs')
const list=JSON.parse(fs.readFileSync('data.js','utf8').split(' = ')[1].trim().slice(0,-1))
const site='https://barpilot.it/'
const path=c=>'ricette/'+c.immagine.split('/')[1].split('.')[0]+'/'
const write=(file,s)=>fs.writeFileSync(file,s)
function page(title,desc,body,c,json=''){
 const root=c?'../../':'',url=site+(c?path(c):'')
 return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title} | BarPilot</title><meta name="description" content="${desc}"><link rel="canonical" href="${url}">
 <link rel="stylesheet" href="${root}style.css">${json}</head>
 <body><header><a class="brand" href="${root}index.html">BAR<i>Pilot</i></a>${c?'<a href="../../index.html">← Tutti i cocktail</a>':'<button id="saved">♡ Preferiti</button>'}</header>
 <main>${body}</main><footer>BarPilot · Bevi responsabilmente</footer><script src="${root}app.js"></script></body></html>`
}
const heart=c=>`<button class="heart" data-id="${c.id}" aria-label="Preferiti, ${c.nome}">♡</button>`
const tags=c=>c.alcolico?c.tag.slice(0,2).join(' · '):'Analcolico'
const names=c=>c.ingredienti.map(x=>x.nome).join(', ')
function picture(c,detail=false){
 const src=(detail?'../../':'')+c.immagine
 const img='<img '+(detail?'':'loading="lazy" ')+'src="'+src+'" alt="'+(detail?c.nome:'')+'">'
 const slug=c.immagine.split('/')[1].split('.')[0]
 const narrow=['bellini','bloody-mary','bramble']
 const portrait=['aperol-spritz','apple-martini','aviation','b-52','bahama-mama','between-the-sheets','black-russian','blood-and-sand','blue-hawaiian','blue-lagoon','brandy-alexander','bronx','brooklyn','daiquiri','dark-n-stormy']
 if(!narrow.includes(slug)&&!portrait.includes(slug))return img
 return '<span class="portrait" style="--image:url('+src+');--edge:'+(narrow.includes(slug)?'17%':'10.5%')+'">'+img+'</span>'
}
for(const c of list){
 const desc='Come preparare '+c.nome+' con '+names(c)+'. Dosi per un cocktail e procedimento.'
 const ingredients=c.ingredienti.map(x=>x.quantita+' '+x.nome)
 const steps=c.preparazione.split(/(?<=\.)\s+/)
 const schema={'@context':'https://schema.org','@type':'Recipe',name:c.nome,image:site+c.immagine,description:desc,recipeYield:'1 cocktail',recipeCategory:'Cocktail',recipeIngredient:ingredients,recipeInstructions:steps.map(text=>({'@type':'HowToStep',text}))}
 fs.mkdirSync(path(c),{recursive:true})
 write(path(c)+'index.html',page(c.nome+' • Ricetta e dosi',desc,`<article><div class="photo">${picture(c,true)}${heart(c)}</div><section><small>${tags(c)}</small><h1>${c.nome}</h1>
 <p>Bicchiere · ${c.bicchiere}</p><h2>Ingredienti per un cocktail</h2>
 ${c.ingredienti.map(x=>`<div class="line"><span>${x.nome}</span><b>${x.quantita}</b></div>`).join('')}
 <h2>Preparazione</h2><ol>${steps.map(x=>'<li>'+x+'</li>').join('')}</ol>
 ${c.garnish&&c.garnish!='Nessuna'?'<p>Decorazione · '+c.garnish+'</p>':''}${c.varianti?'<p>Varianti · '+c.varianti.join(', ')+'</p>':''}${c.note?'<p>'+c.note.join(' ')+'</p>':''}</section></article>`,c,'<script type="application/ld+json">'+JSON.stringify(schema)+'</script>'))
}
const spirits={
 Gin:['Gin'],Vodka:['Vodka','Vodka Citron'],Rum:['Rum','Rum bianco','Rum scuro','Rum al cocco'],Tequila:['Tequila'],
 'Whisky / Whiskey':['Scotch Whisky','Bourbon Whiskey','Rye Whiskey','Islay Whisky'],Cognac:['Cognac'],'Cachaça':['Cachaça'],Pisco:['Pisco'],Calvados:['Calvados']
}
const bases=c=>Object.keys(spirits).filter(k=>c.ingredienti.some(i=>spirits[k].includes(i.nome)))
const cards=list.slice().sort((a,b)=>a.nome.localeCompare(b.nome,'it')).map(c=>`<div class="card" data-spirits="${bases(c).join('|')}" data-key="${names(c)} ${tags(c)}" data-alcohol="${+c.alcolico}"><a href="${path(c)}index.html">${picture(c)}<small>${tags(c)}</small><h2>${c.nome}</h2></a>${heart(c)}</div>`).join('')
write('index.html',page('Ricette cocktail con dosi e foto','Scopri le ricette di BarPilot. Cerca per ingrediente, scegli un cocktail e segui le dosi passo passo.',`
<div class="hero"><div><small>La selezione di BarPilot</small><h1>Negroni</h1><p>Tre parti uguali, un tocco d’arancia.</p><a class="cta" href="ricette/negroni/index.html">Scopri la ricetta →</a></div></div>
<div class="tools"><h2>Esplora i cocktail</h2><input type="search" aria-label="Cerca cocktail o ingrediente" placeholder="Cerca cocktail o ingrediente…"><select id="spirit" aria-label="Distillato"><option value="">Tutti i distillati</option>${Object.keys(spirits).map(k=>'<option>'+k+'</option>').join('')}</select><select id="type" aria-label="Tipo di cocktail"><option value="">Tutti</option><option value="1">Alcolici</option><option value="0">Analcolici</option></select></div>
<p id="count" role="status">${list.length} ricette</p><div class="grid">${cards}</div>`))
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+site+'sitemap.xml\n')
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...list.map(path)].map(p=>'<url><loc>'+site+p+'</loc></url>').join('\n')+'</urlset>')
