const assert=require('node:assert/strict')
const fs=require('node:fs')
const {barMatches,isBarSyrup}=require('./my-bar.js')
const list=JSON.parse(fs.readFileSync(__dirname+'/data.js','utf8').split(' = ')[1].trim().slice(0,-1))
const names=new Set(list.flatMap(c=>c.ingredienti.map(i=>i.nome)))
const syrups=[...names].filter(isBarSyrup)
assert(syrups.includes('Orzata')&&syrups.includes('Granatina')&&syrups.includes('Sciroppo di zucchero'))
const owned=new Set(['Gin','Aperol','Prosecco','Vermouth rosso','Soda'])
const {ready,ranked}=barMatches(list,owned)
assert.deepEqual(ready.map(c=>c.nome),['Aperol Spritz'])
assert.equal(ranked[0][0],'Campari')
assert.equal(ranked[0][1].length,6)
assert.equal(barMatches(list,names).ready.length,list.length)
assert.equal(barMatches(list,names,true).ready.length,list.filter(c=>!c.alcolico).length)
assert.equal(barMatches(list,new Set()).ready.length,0)
for(const c of list){
 const have=new Set(c.ingredienti.map(i=>i.nome))
 assert.ok(barMatches(list,have).ready.includes(c))
 for(const name of [...have]){
  have.delete(name)
  const {ready,ranked}=barMatches(list,have)
  assert.ok(!ready.includes(c))
  assert.ok(ranked.some(([item,recipes])=>item===name&&recipes.includes(c)))
  assert.ok(ranked.every(([,recipes],i)=>!i||recipes.length<=ranked[i-1][1].length))
  have.add(name)
 }
}
for(const path of ['il-mio-bar','en/my-bar']){
 const html=fs.readFileSync(__dirname+'/'+path+'/index.html','utf8')
 const links=[...html.matchAll(/class="card"><a href="([^"]+)"/g)]
 assert.equal(links.length,list.length)
 for(const [,href] of links)assert.ok(fs.existsSync(__dirname+'/'+path+'/'+href+'index.html'),href)
}
console.log(list.length+' recipes, '+names.size+' ingredients, '+syrups.length+' syrups, both languages OK')
