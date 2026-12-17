import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const data = name => {
 const prefix='D.'+name+' = '
 const text=readFileSync(new URL('../data/'+name+'.js',import.meta.url),'utf8').trim()
 assert(text.startsWith(prefix)&&text.endsWith(';'),name)
 return JSON.parse(text.slice(prefix.length,-1))
}
const guides=data('guides'), story=data('story'), rules=data('rules'), atlas=data('atlas'), rewards=data('rewards')
const ids = rows => {
 const set=new Set(rows)
 assert.equal(set.size,rows.length,'중복 ID')
 for(const id of set)assert(/^[a-z0-9_.-]+$/i.test(id),id)
 return set
}
const pins=ids(atlas.map(p=>p[0])), items=ids(guides.map(g=>g.id)), missions=ids(story.map(g=>g.id))
ids([...items,...missions,...[...pins].map(id=>'map-'+id)])
const photo=u=>{
 const url=new URL(u)
 assert(url.protocol==='https:'&&!url.username&&!url.password&&!url.hash,'사진 주소 확인 '+url.hostname)
 for(const [key,value] of url.searchParams){
  const size=['w','q','MW','quality'].includes(key)&&/^[0-9]{1,5}$/.test(value)
  const file=url.hostname==='vicelegend.com' && key==='url' && /^\/funde\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(value)
  const version=url.hostname==='map.informant.gg'&&['scoop-container-102','clothing-pickups-003','clothing-pickups-006'].some(id=>url.pathname==='/atlas-directory/photo/'+id+'.webp')&&key==='v'&&/^[a-f0-9]{12}$/.test(value)
  assert(size||file||version,'사진 옵션 확인 '+url.hostname)
 }
}
for(const [id,u] of Object.entries(data('closeups'))){assert(pins.has(id),id);photo(u)}
for(const [original,variants] of Object.entries(data('sizes'))){
 photo(original)
 assert(variants.length===2)
 variants.forEach(photo)
}
for(const [id,,x,y,,,pic] of atlas){
 assert(Number.isFinite(x)&&Number.isFinite(y),id)
 assert(!pic||/^screenshots\/[a-z0-9_.-]+$/i.test(pic),id)
}
for(const g of guides){
 assert(g.title && g.cat && g.reward && g.steps.length && Array.isArray(g.tags),g.id)
 for(const id of [...(g.route||[]),...(g.atlasLinks||[]),g.mapId].filter(Boolean))assert(pins.has(id),g.id+' → '+id)
 for(const [,u] of g.pics||[])photo(u)
 assert(!g.unknown||!rewards[g.id],g.id)
}
for(const [id,images] of Object.entries(rewards)){
 assert(items.has(id)&&images.length,id)
 for(const i of images){assert(i.label,id);photo(i.url)}
}
for(const r of rules){
 assert(items.has(r.id)&&r.min>=1&&r.max<=5&&r.min<=r.max,r.id)
 for(const id of [...(r.need||[]),r.before].filter(Boolean))assert(missions.has(id),id)
}
const links=Object.values(rewards).flat()
console.log('공략',guides.length,'미션',story.length,'지도',atlas.length,'추천',rules.length,'사진 공략',Object.keys(rewards).length,'사진 연결',links.length)
const timing=data('timing'), videos=data('videos'), vehicles=data('vehicles')
for(const g of guides){
 if(g.wear||g.cat==='의상'){
  assert(g.wear && timing[g.id]?.hint && g.tags.includes('의상'),g.id)
  assert(g.tags.some(t=>['상의','세트','모자','안경','가면','액세서리'].includes(t)),g.id)
  if(g.routeLabels)assert.equal(g.routeLabels.length,1+(g.route?.length||0),g.id)
  for(const other of g.related||[])assert(items.has(other)&&other!==g.id,g.id)
 }
}
const allIds=new Set([...items,...missions])
const chapters=new Map(story.map(g=>[g.id,g.chapter]))
for(const m of story){
 assert(timing[m.id]&&m.mission,m.id)
 for(const [,u] of m.pics||[])photo(u)
}
for(const [id,gate] of Object.entries(timing)){
 assert(allIds.has(id),id)
 for(const [type,value] of Object.entries(gate)){
  if(type==='hint'){assert(typeof value==='string'&&value.trim(),id);continue}
  assert(['need','part','during','before','suggest','after'].includes(type)&&Array.isArray(value)&&value.length,id)
  for(const ref of value){
   assert(missions.has(ref)&&ref!==id,id+' → '+ref)
   if(missions.has(id)&&type==='need')assert(chapters.get(ref)<=chapters.get(id),id+' → '+ref)
  }
 }
}
const checked=new Set(),path=new Set()
function visit(id){
 if(checked.has(id))return
 assert(!path.has(id),'선행 임무가 순환함 '+id)
 path.add(id)
 for(const ref of [...timing[id]?.need||[],...timing[id]?.part||[]])visit(ref)
 path.delete(id)
 checked.add(id)
}
missions.forEach(visit)
for(const [id,[code,t]] of Object.entries(videos)){
 assert(allIds.has(id)&&/^[\w-]{11}$/.test(code)&&Number.isSafeInteger(t)&&t>=0,id)
}
const vehicleSet=new Set([...items,...atlas.filter(r=>r[1]==='vehicle').map(r=>'map-'+r[0])])
for(const [id,n] of Object.entries(vehicles.index)){
 assert(vehicleSet.has(id)&&Number.isInteger(n)&&vehicles.models[n],id)
}
for(const g of guides.filter(x=>x.cat==='이동수단'))assert(vehicles.index[g.id]!=null,g.id)
for(const m of vehicles.models){
 const check=(k,v)=>assert(Number.isFinite(v)&&v>=0&&(k.endsWith('Rating')||v<=10),m.en+' '+k)
 assert(m.model&&m.en&&m.type&&!m.sources,m.en)
 for(const [k,v] of Object.entries(m.stock||{}))check(k,v)
 for(const p of m.single||[]){
  assert(p.slot&&p.name&&typeof p.estimated==='boolean'&&Object.keys(p.delta).length,m.en)
  for(const [k,v] of Object.entries(p.delta))check(k,m.stock[k]+v)
 }
 for(const b of [m.road,m.offroad].filter(Boolean)){
  assert(m.stock&&b.parts.length&&typeof b.estimated==='boolean',m.en)
  for(const k of Object.keys(m.stock))if(k!=='strength'||k in b)check(k,b[k])
  if(b.performanceOnly)assert.deepEqual(b.parts,['엔진 업그레이드 4단계','터보 업그레이드','변속기 업그레이드 3단계'])
 }
}
console.log('시점 안내',Object.keys(timing).length,'영상',Object.keys(videos).length,'차량 정보 연결',Object.keys(vehicles.index).length)

// Shop stock and model links stay separate from saved guide IDs.
function catalogFile(file,key) {
 const src=readFileSync(new URL('../data/'+file+'.js',import.meta.url),'utf8').trim()
 const prefix='window.'+key
 const text=src.replace(/^\/\/[^\n]*\n/,'')
 const delimiter=text.indexOf('=')
 assert(text.slice(0,delimiter).trim()===prefix&&text.endsWith(';'),key)
 return JSON.parse(text.slice(delimiter+1,-1))
}
const prices=catalogFile('prices','VEHICLE_PRICES')
const views=catalogFile('viewers','VEHICLE_VIEWS')
assert.deepEqual(Object.keys(prices).sort(),Object.keys(vehicles.index).sort())
const reference=new Map()
const amount=x=>Number.isFinite(x)&&x>=0
for(const [id,p] of Object.entries(prices)){
 const model=vehicles.index[id]
 for(const n of [p.registration,p.sale])assert(n===null||amount(n),id)
 if(p.saleMax!=null)assert(amount(p.sale)&&p.saleMax>p.sale,id)
 if(p.canRegister===false)assert.equal(p.registration,null,id)
 if(p.canSell===false)assert.equal(p.sale,null,id)
 if(reference.has(model))assert.deepEqual(p,reference.get(model),id)
 reference.set(model,p)
}
assert.deepEqual(Object.keys(views).sort(),vehicles.models.map(m=>m.en).sort())
for(const [key,model] of Object.entries(views)){
 assert(/^[a-z0-9_]+$/.test(model),key)
 assert.equal(model==='blazer4',key.endsWith('Street Blazer'),key)
}
const salons=catalogFile('salons','SALONS'),wear=catalogFile('wardrobe','WARDROBE')
const stores=catalogFile('stores','STORE_TYPES'),fits=catalogFile('fits','FITTING_LINKS')
const stock=[...salons.items,...wear.items],places=[...salons.shops,...wear.shops]
const products=ids(stock.map(i=>i.id))
ids(places.map(s=>s.id))
const shopPins={}
for(const store of places){
 const refs=store.mapIds||[store.mapId]
 for(const pin of refs){
  assert(pins.has(pin)&&!shopPins[pin],pin)
  shopPins[pin]=store.type
 }
 assert(stock.some(i=>i.shops.includes(store.id)),store.id)
}
assert.deepEqual(stores,shopPins)
const hosts=new Set(['gta6pocket.com','assets.gta6guides.cc','howtovideogame.com','media.viced.gg','static.allthings.how','gta6-bulgaria.com','gta6help.com'])
for(const i of stock){
 assert(i.name&&i.en&&i.shops.length&&!items.has(i.id),i.id)
 assert(['루시아','제이슨','공통'].includes(i.who),i.id)
 assert(i.shops.every(id=>places.some(s=>s.id===id&&s.type===i.type)),i.id)
 if(i.angles)assert(i.angles.length===i.angleLabels.length&&i.angles[0]===i.image,i.id)
 if(i.type==='tattoo')assert(i.icon,i.id)
 for(const row of [i,...(i.variants||[])]){
  assert(row.name&&(row.price==null||amount(row.price)),i.id)
  const url=new URL(row.image)
  assert(url.protocol==='https:'&&hosts.has(url.hostname)&&!url.username&&!url.password,i.id)
 }
 for(const src of [...(i.angles||[]),...(i.icon?[i.icon]:[])]){
  const url=new URL(src)
  assert(url.protocol==='https:'&&hosts.has(url.hostname),i.id)
 }
}
for(const [id,looks] of Object.entries(fits)){
 assert(products.has(id),id)
 const item=stock.find(i=>i.id===id)
 for(const [who,hash] of Object.entries(looks)){
  assert(who===item.who||item.who==='공통',id)
  assert(/^(lucia|jason):[a-f0-9]{12}(\.[a-f0-9]{12})+$/.test(hash),id)
  assert(hash.startsWith(who==='루시아'?'lucia:':'jason:'),id)
 }
}
console.log('차량 가격표',reference.size,'등록비',[...reference.values()].filter(p=>amount(p.registration)).length,'판매가',[...reference.values()].filter(p=>amount(p.sale)).length,'차량 3D',Object.keys(views).length)
console.log('취급점',places.length,'지도 연결',Object.keys(stores).length,'상품',stock.length,'착용 연결',Object.keys(fits).length)

const angles=catalogFile('angles','PRODUCT_ANGLES'), guideAngles=catalogFile('guide-angles','GUIDE_ANGLES')
for(const [table,rows] of [[angles,stock],[guideAngles,guides]]){
 const lookup=new Map(rows.map(row=>[row.id,row]))
 for(const [id,links] of Object.entries(table)){
  const row=lookup.get(id)
  assert(row&&Object.keys(links).length,id)
  assert(['hair','outfit'].includes(row.type)||['의상','헤어·잡지'].includes(row.cat),id)
  for(const [who,key] of Object.entries(links)){
   assert(['루시아','제이슨'].includes(who)&&/^[a-f0-9]{12}$/.test(key),id)
   assert(row.who==='공통'||row.who.startsWith(who),id)
  }
 }
}
console.log('8방향 보기',...['hair','outfit'].map(t=>[t,stock.filter(i=>i.type===t&&angles[i.id]).length]),'해금 공략',Object.keys(guideAngles).length)

const fitting=catalogFile('fitting','FITTING_PRESETS')
function validChoices(list,check){
 assert(list.length>0)
 assert.equal(new Set(list.map(([id])=>id)).size,list.length)
 for(const [id,name] of list)assert(check(id)&&name?.trim(),String(id))
}
validChoices(fitting.beard,id=>/^\d+$/.test(id))
validChoices(fitting.colors,hex=>/^[a-f0-9]{6}$/.test(hex))
assert(fitting.colors.some(([id])=>id==='5c3e28'))
assert(fitting.beard.some(([id])=>id==='4812'))
for(const [who,start] of [['lucia',48],['jason',74]]){
 const outfits=fitting.outfits[who],styles=fitting.hair[who]
 validChoices(outfits,id=>Number.isSafeInteger(id)&&id>0)
 validChoices(styles,id=>/^\d+(\.\d+){0,3}$/.test(id))
 assert(outfits.some(([id])=>id===start))
 console.log('3D 피팅',who,'의상',outfits.length,'헤어',styles.length)
}

// Collections reuse the original guide or map ID, including its saved status.
const eggNames=catalogFile('eggs','EGG_NAMES'),guideNotes=catalogFile('notes','GUIDE_NOTES')
assert.deepEqual(Object.keys(eggNames).sort(),atlas.filter(r=>r[1]==='easteregg').map(r=>r[0]).sort())
for(const [id,title] of Object.entries(eggNames))assert(/[가-힣]/.test(title),id)
for(const list of [guideNotes.tips,guideNotes.eggs]){
 assert(list.length)
 ids(list.map(n=>n.guide))
 for(const n of list){
  assert(items.has(n.guide)||n.guide.startsWith('map-')&&Object.hasOwn(eggNames,n.guide.slice(4)),n.guide)
  assert(n.title&&n.text&&n.tag,n.guide)
 }
}
const rankData=catalogFile('rankings','RANK_DATA')
assert(/^\d{4}\.\d{2}\.\d{2}$/.test(rankData.period))
ids(rankData.vehicles.map(v=>v.slug))
assert.equal(new Set(rankData.vehicles.map(v=>v.en)).size,rankData.vehicles.length)
for(const v of rankData.vehicles){
 const id=v.slug
 assert(v.model&&v.en&&v.make&&v.type&&['car','bike'].includes(v.category),id)
 assert.equal(v.type==='오토바이',v.category==='bike',id)
 assert(['img.gtaboss.gg','leonidapedia.wiki'].includes(new URL(v.image).hostname),id)
 for(const key of ['speed','strength','accel','road','offroad'])assert(amount(v[key])&&v[key]<=10,id)
 if(v.votes!=null||v.rating!=null)assert(Number.isSafeInteger(v.votes)&&v.votes>0&&amount(v.rating)&&v.rating<=5,id)
 if(v.guide){
  const model=vehicles.models[vehicles.index[v.guide]]
  assert.equal(v.en,model.en,id)
  for(const [key,value] of Object.entries(model.stock))assert.equal(v[key],value,id+' '+key)
 }else{
  assert(v.profile.drive&&v.profile.weight>0,id)
  for(const cost of [v.profile.registration,v.profile.sale])assert(cost===null||amount(cost),id)
 }
}
console.log('꿀팁',guideNotes.tips.length,'추천 이스터에그',guideNotes.eggs.length,'지도 지점',Object.keys(eggNames).length)
for(const category of ['car','bike']){
 const rows=rankData.vehicles.filter(v=>v.category===category)
 const rated=rows.filter(v=>v.votes>=10)
 assert(rated.length)
 console.log('차량 순위',category,rows.length,'10표 이상',rated.length,'최고 속도',Math.max(...rows.map(v=>v.speed)),'최대 강도',Math.max(...rows.map(v=>v.strength)))
}
