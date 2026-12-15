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
