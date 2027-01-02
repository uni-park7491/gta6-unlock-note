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
const hermesPhotos=['complete','map','gate','crane','grab','loaded'].map(key=>'photos/hermes-'+key+'.jpg')
const futoPhotos=['photos/futo-two-tone.jpg','photos/futo-hamlet.jpg','photos/futo-before.jpg','photos/futo-customs.jpg','photos/futo-hood.jpg','photos/futo-wheel.jpg']
const baysidePhotos=['photos/emerus-bayside.jpg','photos/emerus-bayside-map.jpg']
const fieldBuildPhotos={
 'car-race-bikes-5':['photos/kd-sfb1000-road.jpg'],
 'ride-pfister-comet-s2-120':['photos/comet-s2-120-front.jpg','photos/comet-s2-120-road.jpg']
}
const photo=u=>{
 const url=new URL(u)
 assert(url.protocol==='https:'&&!url.username&&!url.password&&!url.hash,'사진 주소 확인 '+url.hostname)
 for(const [key,value] of url.searchParams){
  const size=['w','q','MW','quality'].includes(key)&&/^[0-9]{1,5}$/.test(value)
  const file=url.hostname==='vicelegend.com' && key==='url' && /^\/funde\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(value)
  const version=url.hostname==='map.informant.gg'&&['scoop-container-102','clothing-pickups-003','clothing-pickups-006'].some(id=>url.pathname==='/atlas-directory/photo/'+id+'.webp')&&key==='v'&&/^[a-f0-9]{12}$/.test(value)
  const hat=url.hostname==='centrallobbybr.com'&&url.pathname==='/guias/gta-6-veja-como-conseguir-o-chapeu-do-arthur-morgan-no-jogo/capa'&&key==='imagem'&&/^18[1-4]$/.test(value)
  const scaled=url.hostname==='assetsio.gnwcdn.com'&&key==='width'&&value==='760'
  assert(size||file||version||hat||scaled,'사진 옵션 확인 '+url.hostname)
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
 if(g.references){
  assert(/^\d{4}-\d{2}-\d{2}$/.test(g.updated)&&g.references.length,g.id)
  for(const [label,url] of g.references)assert(label.trim()&&new URL(url).protocol==='https:',g.id)
 }
 if(g.youtube){
  const {id,author,chapters}=g.youtube
  assert(/^[a-zA-Z0-9_-]{11}$/.test(id)&&author.trim()&&chapters.every(([s,t])=>Number.isSafeInteger(s)&&s>=0&&t.trim()),g.id)
 }
 if(g.stepPhotos){
  assert.equal(g.stepPhotos.length,g.steps.length,g.id+' 단계별 사진')
  for(const n of g.stepPhotos)assert(n===null||Number.isInteger(n)&&g.pics[n]?.[1]&&g.pics[n][2],g.id)
  if(g.mapId)assert(atlas.find(a=>a[0]===g.mapId).slice(2,4).every((v,i)=>Math.abs(v-[g.x,g.y][i])<0.0001),g.id)
  if(g.route)assert.equal(g.route.length+1,g.routeLabels.length,g.id)
  for(const id of g.related||[])assert(items.has(id)&&g.id!==id,g.id+' 관련 공략 '+id)
 }
 if(g.post)assert(/^[a-zA-Z0-9_-]{11}$/.test(g.post.id)&&/^@[a-zA-Z0-9_.]+$/.test(g.post.author),g.id+' 게시물 출처 확인')
 if(g.reel){
  assert(/^[a-zA-Z0-9_-]{11}$/.test(g.reel)&&g.reelTitle&&g.summary,g.id+' 릴스 정보 확인')
  assert(g.mapId,g.id+' 릴스 지도 지점 확인')
  if(g.route||g.routeLabels)assert(g.route?.length&&g.routeLabels?.length===g.route.length+1,g.id+' 릴스 지도 경로 확인')
 }
 for(const [,u] of g.pics||[]){
  if(g.id==='ride-albany-hermes-50'&&hermesPhotos.includes(u))continue
  if(g.id==='ride-karin-futo'&&futoPhotos.includes(u))continue
  if(g.id==='ride-progen-emerus'&&baysidePhotos.includes(u))continue
  if(fieldBuildPhotos[g.id]?.includes(u))continue
  photo(u)
 }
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
// Keep both wreck pickups distinct from the dancer's hat and its approximate street marker.
for(const [id,mid,tag] of [['hat-gabriella','clothing-pickups-052','모자'],['bracelet-bancroft','clothing-pickups-073','액세서리'],['npc-ivory-uniform','clothing-037','모자']]){
 const g=guides.find(item=>item.id===id)
 assert(g?.tags.includes(tag)&&g.mapId===mid&&g.pics.length>=2&&g.reel==='DhTAKy_h0Zy',id)
 assert.deepEqual([g.x,g.y],atlas.find(p=>p[0]===mid).slice(2,4))
 if(id==='npc-ivory-uniform')assert(g.areaOnly&&g.npc==='모자'&&!timing[id].need,id)
 else assert(g.chapter===3&&timing[id].need.includes('story-maritime-disputes')&&!g.npc,id)
 if(id==='bracelet-bancroft')assert(g.who==='제이슨'&&g.summary.includes('0521'),id)
}
// An NPC pin marks a search area. A second pin can be a changing room.
for(const g of guides.filter(g=>g.npc)){
 assert(g.cat==='의상'&&g.wear==='NPC 착용품'&&['모자','선글라스','안경'].includes(g.npc),g.id)
 assert(g.tags.includes(g.npc),g.id)
 const location=atlas.find(([id])=>id===g.mapId)
 assert(location&&location[2]===g.x&&location[3]===g.y,g.id)
 assert(!g.saveAt||g.route?.length&&g.routeLabels?.length>=2,g.id)
}
for(const g of guides.filter(g=>g.wear&&g.tags.includes('가면')))assert(g.tags.includes('마스크'),g.id)
const allIds=new Set([...items,...missions])
const chapters=new Map(story.map(g=>[g.id,g.chapter]))
// Only explicitly approved local images are bundled. Keep showroom validation separate.
export const screenPhotos=[
 'initial-d','skyline','eclipse','explorer','ecto-1','scarface','christine','batman',
 'john-wick','wrangler','charger','daytona','interceptor','bandit','bounder'
].map(name=>'photos/screen/'+name+'.jpg')
export const showroomPhotos=['photos/company-comet-88.jpg','photos/company-comet-88-stats.jpg']
const fleecaPhotos=['arrival','pc','small','vault','cargo','incognito'].map(key=>'photos/fleeca-'+key+'-v2.jpg')
export const fieldPhotos=[...Object.values(fieldBuildPhotos).flat(),...fleecaPhotos,'photos/hunt-bear.jpg','photos/sunset-flight.jpg',...baysidePhotos,...futoPhotos,...hermesPhotos,
 ...['marthas-vamos-in-the-shed','marthas-vamos-restored','revenant-gauntlet-rusty-capri-classic','revenant-gauntlet-restored'].map(f=>'photos/'+f+'.jpg')]
assert.deepEqual(guides.find(g=>g.id==='ride-albany-hermes-50').pics.slice(0,6).map(p=>p[1]),hermesPhotos,'헤르메스 복원 사진 순서')
assert.deepEqual(guides.find(g=>g.id==='ride-karin-futo').pics.slice(0,futoPhotos.length).map(p=>p[1]),futoPhotos,'후토 공략 사진 순서')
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
export const atlasById=new Map(atlas.map(row=>[row[0],row]))
const camera=guides.find(g=>g.id==='dslr-camera')
assert(camera?.cat==='아이템'&&camera.action&&camera.pics.length>=5&&rewards[camera.id]?.length,'DSLR 아이템 공략과 사진')
for(const term of ['카메라','DSLR','사진기'])assert(camera.tags.includes(term)&&camera.title.includes(term),term+' 검색어')
const cameraStops=[camera.mapId,...camera.route]
assert.equal(new Set(cameraStops).size,3,'DSLR 탐색 지점')
assert.deepEqual(camera.atlasLinks,camera.route,'DSLR 연관 지도')
assert.deepEqual(atlasById.get(camera.mapId).slice(2,4),[camera.x,camera.y],'DSLR 대표 위치')
for(const pin of cameraStops)assert.equal(atlasById.get(pin)[1],'equipment',pin)
// A photo documents a single owned build, not a replacement for the shared tuning preset.
const fieldStats=['speed','accel','road','offroad','strength','roadRating','offroadRating']
for(const [id,paths] of Object.entries(fieldBuildPhotos)){
 const g=guides.find(item=>item.id===id),record=g.fieldBuild
 assert(record.label&&record.description&&record.note,id)
 assert.deepEqual(record.photos.map(n=>g.pics[n][1]),paths,id+' 실플레이 사진')
 assert(record.photos.every(n=>g.stepPhotos.includes(n)),id+' 사진 단계')
 const expected=id==='car-race-bikes-5'?[8.2,8.9,8.7,1.9,4,872,91]:[8.9,8.8,8.2,1.8,3.8,863,87]
 assert.deepEqual(fieldStats.map(k=>record[k]),expected,id+' 등록 후 수치')
 const road=vehicles.models[vehicles.index[id]].road
 if(id==='car-race-bikes-5'){
  assert.deepEqual(fieldStats.map(k=>road[k]),expected)
  assert.equal(g.route[0],'vehicle-mod-shop-008')
  assert.equal(atlasById.get(g.route[0])[4],'Two Wheel Fury Motorsports')
  assert.deepEqual(road.parts,['Engine Upgrade Stage 4','Turbo Upgrade','Transmission Upgrade Level 3','Track Racing Setup','Tapered Silencer'])
  assert.equal(road.cost,18970)
 }
 else {
  assert.equal(road.roadRating,865)
  assert.equal(g.mapId,'race-038')
  assert(!timing[id].need,'29번의 키 클로너 조건은 120번에 적용하지 않음')
 }
}
const coveredModels=new Set()
for(const g of guides.filter(x=>x.cat==='이동수단'||x.ride)){
 const model=vehicles.index[g.id]
 assert(model!=null,g.id)
 coveredModels.add(model)
 if(!g.ride)continue
 assert(['hidden','event','street','sighting'].includes(g.ride),g.id)
 assert(timing[g.id]?.hint,g.id)
 if(g.ride==='sighting')assert(!g.mapId&&!g.route&&!g.action,g.id)
 else assert(g.mapId||g.areas?.length,g.id)
 if(g.areas)assert(g.areaType&&g.areas.every(place=>typeof place==='string'&&place.trim()),g.id)
 if(g.mapId){
  const [,kind,x,y]=atlasById.get(g.mapId)
  assert(g.x===x&&g.y===y,g.id)
  if(kind==='vehicle'&&vehicles.index['map-'+g.mapId]!=null)assert.equal(vehicles.index['map-'+g.mapId],model,g.id)
 }
 if(g.route||g.routeLabels){
  const stops=[g.mapId,...g.route||[]]
  assert.equal(stops.length,new Set(stops).size,g.id)
  assert.equal(stops.length,g.routeLabels?.length,g.id)
  assert(g.routeLabels.every(label=>label.trim()),g.id)
 }
 for(const id of g.related||[])assert(items.has(id)&&id!==g.id,g.id)
}
assert.equal(coveredModels.size,vehicles.models.length,'차량 도감 공략 연결 누락')
// The game shows the mountain rating first. Keep the separate showroom cards
// attached to their exact guides even when the vehicle catalog is reordered.
const company=story.find(m=>m.id==='story-company-cars')
assert.equal(company.chapter,4)
assert(pins.has('car-dealership-001'))
const showroomStats=new Map([
 ['ride-pfister-comet-88',["Pfister Comet '88",[6.2,6.4,6.1,4.6,3,379,625]]],
 ['ride-kamacho',['Canis Kamacho',[3.7,4.7,3.4,6.7,6.2,580,409]]],
 ['ride-pfister-comet-s2-cabrio',['Pfister Comet S2',[7.8,8,7.2,3.6,3,239,767]]],
 ['ride-grotti-carbonizzare',['Grotti Carbonizzare',[6.3,7.1,6,3.6,3,236,657]]],
 ['ride-gallivanter-baller-st-d',['Gallivanter Baller ST-D',[5.3,6.4,4.2,5,3,441,540]]]
])
const fields=['speed','accel','road','offroad','strength','offroadRating','roadRating']
assert.equal(company.showroom.length,showroomStats.size)
assert.equal(new Set(company.showroom.flatMap(c=>c.pics.map(([,u])=>u))).size,2*showroomStats.size)
assert.equal(new Set(company.showroom.map(c=>vehicles.index[c.guide])).size,showroomStats.size)
for(const car of company.showroom){
 const model=vehicles.models[vehicles.index[car.guide]]
 const [name,stats]=showroomStats.get(car.guide)
 assert(items.has(car.guide)&&car.model&&model.stock,car.guide)
 assert.equal(model.en,name)
 assert.deepEqual(car.pics.map(([label])=>label),['전시차 외관','성능표'])
 const urls=car.pics.map(([,u])=>u)
 if(car.guide==='ride-pfister-comet-88')assert.deepEqual(urls,showroomPhotos)
 else {
  const [front,hud]=urls
  photo(front)
  const slug=name.toLowerCase().replaceAll(' ','_')
  assert(front.endsWith('_'+slug+'.jpg'),name+' 전시차 외관')
  if(car.guide==='ride-grotti-carbonizzare'){
   assert.equal(hud,'https://cdn.shopify.com/s/files/1/1010/1365/1777/files/step-04_6ea9d7a9-2dbf-4504-bf2b-92d770250189.jpg?v=1795324011')
  }else{
   photo(hud)
   assert(hud.endsWith('-inspect-'+slug.split('_').slice(1).join('-')+'.png'),name+' 성능표')
  }
 }
 assert.deepEqual(fields.map(k=>car.stats[k]),stats,name)
 const stock=car.guide==='ride-pfister-comet-88'?[6.1,6.4,6.5,4,3.7,279,640]:
  car.guide==='ride-kamacho'?[3.7,4.7,3.4,6.7,3,580,409]:stats
 assert.deepEqual(fields.map(k=>model.stock[k]),stock,name+' 일반형')
}
console.log('법인 차량 일반형·전시차',company.showroom.length,'종 × 7개 항목')
console.log('차종별 안내',coveredModels.size,'목격 정보',guides.filter(g=>g.ride==='sighting').length)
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

// Shop stock and front-view previews stay separate from saved guide IDs.
function catalogFile(file,key) {
 const src=readFileSync(new URL('../data/'+file+'.js',import.meta.url),'utf8').trim()
 const prefix='window.'+key
 const text=src.replace(/^\/\/[^\n]*\n/,'')
 const delimiter=text.indexOf('=')
 assert(text.slice(0,delimiter).trim()===prefix&&text.endsWith(';'),key)
 return JSON.parse(text.slice(delimiter+1,-1))
}
const prices=catalogFile('prices','VEHICLE_PRICES')
// Protect the specific garage sighting separately from other Emerus variants.
const trackerGuide=guides.find(g=>g.id==='g-advanced-tracker')
const bayside=guides.find(g=>g.id==='ride-progen-emerus')
assert.equal(chapters.get('story-dale-mamba'),4)
assert(timing['story-dale-mamba'].need.includes('story-photo-shoot'))
assert(!timing['story-dale-mamba'].need.includes('story-randys-wish-list'))
assert(timing['story-dale-mamba'].during.includes('story-randys-wish-list'))
assert.equal(trackerGuide.chapter,4)
assert(trackerGuide.title.includes('고급 추적기')&&timing[trackerGuide.id].during.includes('story-dale-mamba'))
assert.deepEqual([trackerGuide.mapId,...trackerGuide.route],['vehicle-request-023','fence-009','pay-n-spray-011'])
assert.equal(bayside.mapId,'vehicle-spawn-149')
assert.deepEqual(bayside.pics.slice(0,2).map(([label,url])=>[label,url]),[['현장',baysidePhotos[0]],['지도 위치',baysidePhotos[1]]])
assert.deepEqual(bayside.route,['vehicle-spawn-286','vehicle-spawn-237'])
assert.equal(bayside.pics[2][0],'차량')
assert.equal(bayside.related.filter(id=>guides.find(g=>g.id===id)?.en.includes('Emerus')).length,5)
assert(bayside.routeLabels[0].includes('2층')&&bayside.related.includes(trackerGuide.id))
assert.equal(bayside.tracker,'고급 추적기')
assert.notEqual(vehicles.index[bayside.id],vehicles.index['box-emerus'])
assert.equal(prices[bayside.id].sale,19900)
assert.equal(prices[bayside.id].registration,59900)
for(const g of guides.filter(g=>g.tracker))assert(g.mapId&&['고급 추적기','일반 추적기','군용 추적기'].includes(g.tracker),g.id)
assert.deepEqual(Object.keys(prices).sort(),Object.keys(vehicles.index).sort())
const reference=new Map()
const amount=x=>Number.isFinite(x)&&x>=0
for(const [id,p] of Object.entries(prices)){
 const model=vehicles.index[id]
 for(const n of [p.registration,p.sale])assert(n===null||amount(n),id)
 if(p.saleMax!=null)assert(amount(p.sale)&&p.saleMax>p.sale,id)
 if(p.canRegister===false)assert.equal(p.registration,null,id)
 if(p.canSell===false)assert.equal(p.sale,null,id)
 // No WAiNK quote was captured for the blue #120. Do not inherit #29's fees.
 if(id==='ride-pfister-comet-s2-120'){
  assert.equal(model,vehicles.index['ride-pfister-comet-s2-hardtop'])
  assert.deepEqual([p.registration,p.sale],[null,null])
  continue
 }
 // The damaged shopping-cart Primo has a different scan from the regular car.
 if(id==='ride-albany-primo-cart'||id==='map-vehicle-spawn-182'){
  assert.equal(model,vehicles.index['ride-albany-primo'])
  assert.deepEqual(p,prices['ride-albany-primo-cart'],id)
  assert.deepEqual([p.registration,p.sale,prices['ride-albany-primo'].sale],[2250,300,600])
  continue
 }
 // The red Vamos in Grayson has its own in-game scan, distinct from the street model.
 if(id==='car-moses-vamos'||id==='map-vehicle-request-001'){
  assert.equal(model,vehicles.index['ride-declasse-vamos-74'])
  assert.deepEqual(p,prices['car-moses-vamos'],id)
  assert.equal(p.sale,4200)
  assert.equal(p.registration,null)
  continue
 }
 if(reference.has(model))assert.deepEqual(p,reference.get(model),id)
 reference.set(model,p)
}
const salons=catalogFile('salons','SALONS'),wear=catalogFile('wardrobe','WARDROBE')
export {wear}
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
 if(i.prices){
  assert(i.type==='outfit'&&i.who==='공통',i.id)
  assert(['루시아','제이슨'].every(who=>amount(i.prices[who])),i.id)
  assert.equal(i.price,Math.min(...Object.values(i.prices)),i.id)
 }
 if(i.alsoPart)assert(i.part!==i.alsoPart&&wear.items.some(row=>row.part===i.alsoPart),i.id)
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
console.log('차량 가격표',reference.size,'등록비',[...reference.values()].filter(p=>amount(p.registration)).length,'판매가',[...reference.values()].filter(p=>amount(p.sale)).length)
console.log('취급점',places.length,'지도 연결',Object.keys(stores).length,'상품',stock.length,'착용 연결',Object.keys(fits).length)

// Collections reuse the original guide or map ID, including its saved status.
const eggNames=catalogFile('eggs','EGG_NAMES'),guideNotes=catalogFile('notes','GUIDE_NOTES')
assert.deepEqual(Object.keys(eggNames).sort(),atlas.filter(r=>r[1]==='easteregg').map(r=>r[0]).sort())
for(const [id,title] of Object.entries(eggNames))assert(/[가-힣]/.test(title),id)
for(const list of [guideNotes.tips,guideNotes.eggs]){
 assert(list.length)
 ids(list.map(n=>n.guide||n.article))
 for(const n of list){
  const articleOnly=list===guideNotes.tips&&n.article&&n.guide===undefined
  assert(articleOnly||items.has(n.guide)||n.guide?.startsWith('map-')&&(Object.hasOwn(eggNames,n.guide.slice(4))||list===guideNotes.tips&&(n.article||n.pinName)&&pins.has(n.guide.slice(4))),n.guide)
  if(n.reel||n.pinName)assert(n.guide?.startsWith('map-')&&pins.has(n.guide.slice(4))&&/^[a-zA-Z0-9_-]{11}$/.test(n.reel)&&/^@[a-zA-Z0-9_.]+$/.test(n.reelTitle),n.guide+' 지도 영상')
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

const news=catalogFile('updates','GTA_UPDATES')
const isDate=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&new Date(d).toISOString().slice(0,10)===d
assert(isDate(news.checked))
const releases=ids(news.patches.map(p=>p.date))
ids([...news.issues,...news.glitches].map(i=>i.id))
const platforms=['PS5','Xbox','PS5 · Xbox','기종 미상']
const glitchTopics=Object.values(news.sections)
assert.deepEqual(Object.keys(news.sections).sort(),['money','outfits','physics','progress','vehicles'])
assert.equal(new Set(glitchTopics).size,glitchTopics.length)
for(const g of news.glitches){
 assert(glitchTopics.includes(g.topic)&&platforms.includes(g.platform),g.id)
 assert(['제보','실패','중단','미확인','재현'].includes(g.status)&&!g.date&&!g.mission,g.id)
 if(g.clip)assert(/^[a-zA-Z0-9_.]{1,30}$/.test(g.clip.account)&&/^[a-zA-Z0-9_-]{11}$/.test(g.clip.reel),g.id)
 if(g.youtube)assert(/^[a-zA-Z0-9_-]{11}$/.test(g.youtube.id)&&g.youtube.channel?.trim()&&g.youtube.title?.trim(),g.id)
 if(g.youtube?.start!==undefined)assert(Number.isSafeInteger(g.youtube.start)&&g.youtube.start>0,g.id)
 if(g.related)assert(news.glitches.some(t=>t.id===g.related&&t!==g),g.id+' 연결된 제보')
 if(g.diagram){
  const [file,alt]=g.diagram
  assert(/^[a-z0-9-]+\.svg$/.test(file)&&alt?.trim()&&!g.locationPhoto,g.id+' 글리치 도해')
  assert(readFileSync(new URL('../'+file,import.meta.url),'utf8').includes('<svg '),file)
 }
 if(g.article)assert(guideNotes.tips.some(t=>t.article===g.article)&&g.articleLabel?.trim(),g.id)
 if(g.steps)assert(g.steps.length&&g.steps.every(([name,text])=>name.trim()&&text.trim()),g.id)
 if(g.guide)assert(allIds.has(g.guide)&&g.guideLabel?.trim(),g.id)
 for(const [id,label] of g.nearby||[])assert(pins.has(id)&&label?.trim(),g.id)
 for(const k of ['title','text','detail','terms','when'])assert(g[k]?.trim(),g.id)
}
for(const [id,start] of [['penthouse-zorrusso',0],['trunk-ten',154]]){
 const entry=news.glitches.find(g=>g.id===id)
 assert(entry?.youtube?.id==='p1sDixJ2nrc'&&(entry.youtube.start||0)===start&&entry.steps?.length>=4,id)
 assert.equal(news.glitches.find(g=>g.id===entry.related)?.related,id)
}
const headset=news.glitches.find(g=>g.id==='tactical-headset')
assert(headset?.topic==='의상·장비'&&headset.article==='tactical'&&headset.steps?.length&&headset.guide&&headset.youtube?.id==='YzFxmYdXIUg','전술 헤드셋 제보의 임무·단계·영상 확인')
for(const rows of [news.patches,news.issues]){
 let previous=news.checked
 for(const r of rows){
  assert(isDate(r.date)&&r.date<=previous&&r.title?.trim(),r.date)
  previous=r.date
 }
}
for(const p of news.patches){
 assert(p.ps&&p.xbox&&p.summary?.trim(),p.date)
 assert(news.issues.some(i=>i.status!=='제보'&&i.date===p.date),p.date)
}
for(const i of news.issues){
 assert(['수정','개선','제보'].includes(i.status)&&i.text?.trim(),i.id)
 assert(['기타','미션','저장','지도·화면','차량'].includes(i.topic),i.id)
 assert(platforms.includes(i.platform)&&(i.status==='제보'||i.platform!=='기종 미상'),i.id)
 if(i.status!=='제보')assert(releases.has(i.date),i.id)
 if(i.mission)assert(allIds.has(i.mission),i.id)
}
const profiles=rankData.vehicles.filter(v=>!v.guide)
assert.equal(new Set(Object.values(vehicles.index)).size,vehicles.models.length)
console.log('차량 도감',vehicles.models.length+profiles.length,'제원만',profiles.length)
console.log('업데이트',releases.size,...['수정','개선','제보'].map(s=>s+' '+news.issues.filter(i=>i.status===s).length))
console.log('글리치',...glitchTopics.map(t=>t+' '+news.glitches.filter(g=>g.topic===t).length))

// Activity filters reuse atlas IDs so existing bookmarks stay attached to the same location.
const fishing=data('fishing'),robberies=data('robberies')
const locations=new Map([...atlas,...fishing.extra].map(row=>[row[0],row]))
assert.equal(locations.size,atlas.length+fishing.extra.length)
for(const [label,entries,groups] of [
 ['낚시',fishing.points,['cal','spots','gear']],
 ['강도·약탈',robberies.points,Object.keys(robberies.groups)]
]){
 const counts=Object.fromEntries(groups.map(key=>[key,0]))
 for(const [id,entry] of Object.entries(entries)){
  const row=locations.get(id)
  assert(row&&entry.name?.trim()&&Object.hasOwn(counts,entry.group),id)
  assert(!Object.hasOwn(fishing.points,id)||!Object.hasOwn(robberies.points,id),id)
  if(entry.uncertain)continue
  const x=entry.x??row[2],y=entry.y??row[3]
  assert(Number.isFinite(x)&&Number.isFinite(y)&&x>=70&&x<=742&&y>=102&&y<=884,id)
  if(entry.group==='atm')assert.equal(row[1],'towatm',id)
  if(entry.group==='gang')assert.equal(row[7],'Gang operation',id)
  counts[entry.group]++
 }
 assert(Object.values(counts).every(n=>n>0))
 console.log(label,JSON.stringify(counts))
}
for(const group of Object.values(robberies.groups)){
 assert(group.label&&group.note)
 for(const link of group.links)assert(allIds.has(link),link)
}
assert.equal(Object.values(fishing.points).filter(x=>x.group==='cal').length,5)

// A course may share a start point. Pin IDs and links must remain unambiguous.
const field=data('field'), themes=['hunting','racing','gyms'].map(k=>field[k])
export const extendedPins=ids([...locations.keys(),...themes.flatMap(t=>t.extra.map(r=>r[0]))])
const targets=ids([...allIds,...Array.from(extendedPins,id=>'map-'+id)])
ids([fishing,robberies,...themes].flatMap(t=>Object.keys(t.points)))
const checkLinks=({links=[]})=>{
 for(const id of ids(links))assert(targets.has(id),'연결 누락 '+id)
}
for(const [id,target] of Object.entries(field.retiredPins)){
 assert(pins.has(id),id)
 if(target)assert(pins.has(target)&&!Object.hasOwn(field.retiredPins,target),target)
}
for(const g of guides){
 for(const id of [g.mapId,...(g.route||[]),...(g.atlasLinks||[])].filter(Boolean))assert(!Object.hasOwn(field.retiredPins,id),g.id+' '+id)
 if(g.supersededBy)assert(guides.some(t=>t.id===g.supersededBy&&!t.supersededBy&&t.mapId===g.mapId),g.id)
}
for(const id of Object.keys(field.places))assert(extendedPins.has(id),id)
for(const t of themes){
 checkLinks(t)
 for(const [id,kind,x,y,en,region,src] of t.extra){
  assert(t.points[id]&&kind&&en&&region&&Number.isFinite(x)&&Number.isFinite(y)&&x>=70&&x<=742&&y>=102&&y<=884,id)
  if(src)assert(/^screenshots\/[a-z0-9-]+\.(?:jpg|webp)$/.test(src),src)
 }
 for(const [key,g] of Object.entries(t.groups)){
  assert(/^[a-z]+$/.test(key)&&g.label&&g.note&&Object.values(t.points).some(p=>p.group===key),key)
  checkLinks(g)
 }
 for(const [id,p] of Object.entries(t.points)){
  assert(extendedPins.has(id)&&t.groups[p.group]&&p.hint&&p.name&&p.note,id)
  checkLinks(p)
 }
}
const decks=Object.values(field.hunting.points).filter(p=>p.group==='bret'&&p.name.startsWith('타겟 덱'))
assert.deepEqual(decks.map(p=>Number(p.name.match(/\d+/)[0])),Array.from({length:15},(_,i)=>i+1))
assert.equal(Object.keys(field.racing.points).length,40)
assert.equal(field.chapters.length,5)
for(const chapter of field.chapters){
 assert(chapter.length)
 for(const c of chapter){
  assert(c.kind&&c.when&&c.title&&c.note&&c.links.length)
  checkLinks(c)
 }
}
assert.deepEqual(field.packs.map(p=>p.id),['ultimate','vintage'])
assert.equal(locations.get('garage-014')[8],'vintage')
for(const p of field.packs){
 assert(/^https:\/\/store\.playstation\.com\/ko-kr\/product\/[A-Z0-9_-]+$/.test(p.store)&&p.price>0)
 for(const item of p.items){
  assert(item.steps.length&&item.title&&item.when&&item.links.length)
  if(item.chapter!==undefined)assert(Number.isInteger(item.chapter)&&field.chapters[item.chapter-1])
  checkLinks(item)
 }
}
console.log('사냥·레이싱·헬스장',themes.map(t=>Object.keys(t.points).length),'챕터별 안내',field.chapters.flat().length,'유료 팩 안내',field.packs.map(p=>p.items.length))
