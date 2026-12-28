// Run with node test-bottles.cjs after node build.cjs.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {bottleEstimate,bottleFormats,groceries}=require('./spesa.js')
const {formati,confezioni}=require('./bottiglie.json')
const recipes=JSON.parse(fs.readFileSync(__dirname+'/data.js','utf8').split(' = ')[1].trim().slice(0,-1))
const names=new Set(recipes.flatMap(c=>c.ingredienti.filter(i=>i.quantita.endsWith(' ml')).map(i=>i.nome)))
for(const name of confezioni)assert.ok(formati[name])
for(const [name,refs] of Object.entries(formati)){
 assert.ok(names.has(name),name)
 assert.deepEqual(bottleFormats(name),Object.keys(refs).map(Number))
 for(const url of Object.values(refs))assert.match(url,/^https?:\/\//)
}
const fresh=['Caffè caldo','Caffè estratto a freddo','Espresso','Infuso di ibisco freddo','Infuso freddo di ginepro alimentare','Salamoia di olive','Sciroppo di miele e zenzero','Succo di cetriolo','Tè chai freddo','Tè matcha freddo','Tè nero freddo']
assert.deepEqual([...names].filter(name=>!bottleFormats(name).length).sort(),fresh)
for(const size of [0,null,NaN,[],[-1],755.5])assert.equal(bottleEstimate(1000,size),null)
assert.equal(bottleEstimate(749.5,700),null)
for(const [ml,count,remaining] of [[750,1,0],[1500,2,0],[1500.5,3,749.5],[2000,3,250],[2100,3,150],[2250,3,0],[2251,4,749]]){
 const plan=bottleEstimate(ml,750)
 assert.equal(plan.quantity,count)
 assert.equal(plan.left,remaining)
}
const aperol=bottleFormats('Aperol')
assert.deepEqual(aperol,[700,1000])
assert.deepEqual(bottleEstimate(2100,aperol),{quantity:3,left:0,packs:[{count:3,size:700}]})
assert.deepEqual(bottleEstimate(2400,aperol).packs,[{count:1,size:1000},{count:2,size:700}])
const volumes=new Map()
groceries(recipes.filter(c=>[3,31].includes(c.id)),new Map([[3,25],[31,25]]),volumes)
assert.equal(volumes.get('Campari'),750)
assert.equal(volumes.get('Aperol'),1500)
assert.deepEqual(bottleEstimate(volumes.get('Campari'),bottleFormats('Campari')).packs,[{count:1,size:1000}])
assert.deepEqual(bottleEstimate(volumes.get('Aperol'),aperol).packs,[{count:1,size:1000},{count:1,size:700}])
assert.equal(bottleEstimate(volumes.get('Prosecco'),bottleFormats('Prosecco')).quantity,3)
const negroni=recipes.find(c=>c.id===31)
const combined=new Map()
groceries([negroni,{...negroni,id:-1}],new Map([[31,12],[-1,13]]),combined)
assert.equal(combined.get('Campari'),750)
let checked=0
for(const c of recipes){
 const required=new Map()
 groceries([c],new Map([[c.id,200]]),required)
 for(const [name,ml] of required){
  const formats=bottleFormats(name)
  const {quantity,left,packs}=bottleEstimate(ml,formats)
  assert.equal(quantity,Math.ceil(ml/Math.max(...formats)))
  assert.equal(packs.reduce((t,p)=>t+p.count,0),quantity)
  assert.equal(packs.reduce((t,p)=>t+p.count*p.size,0),ml+left)
  assert.ok(left>=0)
  if(formats.length===2){
   const [s,l]=formats
   for(let n=0;n<=quantity;n++){
    const spare=n*s+(quantity-n)*l-ml
    assert.ok(spare<0||spare>=left)
   }
  }
  checked++
 }
}
console.log(recipes.length,'recipes,',names.size,'liquids,',Object.keys(formati).length,'with sizes,',checked,'plans OK')
