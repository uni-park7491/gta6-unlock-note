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
  assert(size||file,'사진 옵션 확인 '+url.hostname)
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
 for(const id of [...(g.route||[]),g.mapId].filter(Boolean))assert(pins.has(id),g.id+' → '+id)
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
