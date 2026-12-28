// Run with Node and @napi-rs/canvas when recipe photos change.
// One language-neutral JPEG per recipe. The title and caption come from the page.
const fs=require('node:fs')
const {createCanvas,loadImage}=require('@napi-rs/canvas')
const cocktails=JSON.parse(fs.readFileSync('data.js','utf8').split(' = ')[1].trim().slice(0,-1))
async function build(){
 fs.mkdirSync('img/preview',{recursive:true})
 const canvas=createCanvas(800,800),ctx=canvas.getContext('2d')
 for(const cocktail of cocktails){
  const photo=await loadImage(cocktail.immagine)
  const {width:w,height:h}=photo
  const slug=cocktail.immagine.split('/').pop().split('.')[0]
  ctx.fillStyle='#101615'
  ctx.fillRect(0,0,800,800)
  // Wide sources have transparent gutters. Keep the centre of the drink in view.
  const scale=Math.min(800/(w>h*1.25?h:w),720/h)
  const pw=w*scale,ph=h*scale
  ctx.save()
  ctx.beginPath()
  ctx.rect(0,0,800,720)
  ctx.clip()
  const bgScale=Math.max(1500/w,940/h)
  ctx.filter='blur(36px)'
  ctx.drawImage(photo,400-w*bgScale/2,360-h*bgScale/2,w*bgScale,h*bgScale)
  ctx.filter='none'
  ctx.drawImage(photo,400-pw/2,360-ph/2,pw,ph)
  ctx.restore()
  ctx.fillStyle='#efb572'
  ctx.fillRect(0,718,800,2)
  ctx.textAlign='left'
  ctx.font='bold 48px Georgia, serif'
  const first=ctx.measureText('BAR').width
  ctx.font='bold italic 48px Georgia, serif'
  const last=ctx.measureText('Pilot.it').width
  const left=(800-first-last)/2
  ctx.font='bold 48px Georgia, serif'
  ctx.fillStyle='#fff7e7'
  ctx.fillText('BAR',left,776)
  ctx.font='bold italic 48px Georgia, serif'
  ctx.fillStyle='#ffc07c'
  ctx.fillText('Pilot.it',left+first,776)
  fs.writeFileSync('img/preview/'+slug+'.jpg',canvas.toBuffer('image/jpeg',82))
 }
}
build().catch(err=>{console.error(err);process.exitCode=1})
