const fs=require('node:fs'),assert=require('node:assert/strict')
const base='https://barpilot.it/'
const urls=[...fs.readFileSync('sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const set=new Set(urls)
const read=url=>fs.readFileSync(url.slice(base.length)+'index.html','utf8')
const langs=new Map(),assets=new Set()
const path=require('node:path')
const collectionCount=36
assert.equal(urls.length,604+2*collectionCount)
assert.equal(set.size,urls.length)
let topics=0,recipes=0,tiles=0
for(const url of urls){
 const h=read(url),en=url.startsWith(base+'en/')
 const find=re=>{const m=h.match(re);assert.ok(m,url+' '+re);return m[1]}
 assert.equal(find(/rel="canonical" href="([^"]+)"/),url)
 const alt=['it','en'].map(l=>find(new RegExp('rel="alternate" hreflang="'+l+'" href="([^"]+)"')))
 assert.equal(alt[+en],url)
 langs.set(url,alt)
 if(url===base||url===base+'en/'||/\/(?:raccolte|collections)\//.test(url)){
  assert.ok(!h.includes('id="spirit"')&&!h.includes('id="filters"'))
  assert.equal((h.match(/class="topic-total"/g)||[]).length,collectionCount)
 }
 assert.equal(h.match(/<h1\b/g)?.length,1,url)
 for(const m of h.matchAll(/(?:href|src)="([^"]+)"|url\(([^)]+)\)/g)){
  const s=m[1]||m[2]
  if(/^(?:https?:|mailto:|#|data:)/.test(s))continue
  let loc=new URL(s,url)
  loc.search=loc.hash=''
  if(loc.pathname.endsWith('/'))assert.ok(set.has(loc.href),url+' → '+s)
  else assets.add(loc.pathname.slice(1))
 }
 if(/\/(?:ricette|recipes)\//.test(url)){
  recipes++
  const recipe=JSON.parse(find(/application\/ld\+json">([^<]+)/))
  assert.equal(recipe.url,url)
  assert.ok(recipe.recipeInstructions.length&&recipe.recipeIngredient.length&&recipe.image)
 }
 if(/\/(?:raccolte|collections)\//.test(url)){
  topics++
  const listing=JSON.parse(find(/application\/ld\+json">([^<]+)/)).mainEntity
  assert.ok(h.includes('class="collection-search"'))
  const cards=[...h.matchAll(/class="card" [^>]+><a href="([^"]+)"/g)].map(m=>new URL(m[1],url).href)
  assert.equal(cards.length,listing.numberOfItems)
  assert.deepEqual(cards,listing.itemListElement.map(e=>e.url))
  assert.equal(cards.length,new Set(cards).size)
  assert.ok(cards.every(x=>x.startsWith(base+(en?'en/recipes/':'ricette/'))))
  assert.equal((h.match(/class="heart"/g)||[]).length,cards.length)
  tiles+=cards.length
 }
}
for(const [url,pair] of langs)for(const alt of pair)assert.deepEqual(langs.get(alt),pair,url)
for(const asset of assets)assert.ok(fs.existsSync(path.resolve(asset)),asset)
assert.equal(recipes,600)
assert.equal(topics,2*collectionCount)
for(const name of ['rum-runner','hugo','arnold-palmer','godmother','basil-collins','frappe-banana-e-cacao']){
 const page=read(base+'ricette/'+name+'/')
 assert.ok(page.includes('class="more-topics"')&&page.includes('content="index,follow'),name)
}
console.log({recipes,topics,tiles,assets:assets.size,sitemap:urls.length})
