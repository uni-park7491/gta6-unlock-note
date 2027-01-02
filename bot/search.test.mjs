import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {answer,search,suggest} from './search.mjs'

const read=path=>readFileSync(new URL(path,import.meta.url),'utf8')
const data=name=>JSON.parse(read('../dist/data/'+name+'.js').trim().slice(('D.'+name+' = ').length,-1))
const json=read('./generated/catalog.json')
const catalog=JSON.parse(json)
const first=(cmd,query)=>search(catalog,cmd,query)[0]
const reply=(cmd,query)=>answer(catalog,cmd,query)
const buttons=message=>message.components[0].components.map(b=>b.url)
const site='https://gta6kr.com'

test('vehicle rating questions point to the icon guide',()=>{
 for(const term of ['차량 아래 숫자','산 아이콘','도로 레이팅']){
  assert.equal(first('공략',term)?.path,'/tips/vehicle-ratings',term)
 }
})

test('radio requests reach the listening guide',()=>{
 for(const term of ['라디오 추천','Flash FM','이모션']){
  assert.equal(first('공략',term)?.path,'/tips/radio',term)
 }
})

test('membership searches preserve the plus sign and distinguish the car from its guide',()=>{
 for(const term of ['GTA+','GTA6+','GTA 6 ＋','GTA VI Plus','지티에이 플러스','GTA6 플러스']){
  assert.equal(first('공략',term)?.path,'/guide/gta-plus',term)
  assert.equal(first('차량',term)?.id,'ride-annis-venturas-blvd-elegy-90',term)
 }
})

test('the bot includes each public guide and story and respects coordinate availability',()=>{
 const byID=new Map(catalog.guides.map(g=>[g.id,g]))
 for(const g of [...data('guides'),...data('story')]){
  if(g.supersededBy){
   assert(!byID.has(g.id))
   assert(byID.has(g.supersededBy))
   assert.equal(first('공략','SCOOP '+g.id.split('-')[1])?.id,g.supersededBy)
   continue
  }
  const row=byID.get(g.id)
  assert.equal(row.title,g.title)
  assert.equal(row.map,Number.isFinite(g.x)&&Number.isFinite(g.y))
  assert.equal(!!row.unknown,!!g.unknown)
 }
 assert(catalog.pins.length>8000)
 assert(gzipSync(json).length<2*1024*1024)
 const retired=data('field').retiredPins
 for(const p of catalog.pins){
  assert(!Object.hasOwn(retired,p.id.slice(4)),p.id)
  assert(p.pin&&p.map)
  assert.match(p.id,/^map-[\w.-]+$/)
  assert.equal(p.path,'/map?focus='+p.id)
 }
 for(const row of [...catalog.guides,...catalog.pins]){
  assert(row.id.length<=100)
  assert.equal(new URL(row.path,site).origin,site)
  if(row.image)assert.equal(new URL(row.image).protocol,'https:')
 }
})

test('Korean, English and spacing variants resolve to canonical public articles',()=>{
 for(const q of ['카메라','사진기','DslR','사진기 DSLR','카메라'.normalize('NFD')]){
  assert.equal(first('공략',q).path,'/guide/dslr-camera')
 }
 for(const q of ['고급추적기','추적기 · 고급','고급 추적기'])assert.equal(first('공략',q).id,'g-advanced-tracker')
 assert.equal(first('공략','법인 차량').path,'/story/company-cars')
 assert.equal(first('공략','사냥').path,'/guide/hunting')
 assert.equal(first('공략','드리프트').path,'/tips/drift')
 assert.equal(first('차량','배트모빌').path,'/vehicles/tsunami-zorrusso')
 assert.equal(first('차량','88 코멧').id,'ride-pfister-comet-88')
 for(const q of ['후토','AE86','이니셜 D','두부차'])assert.equal(first('차량',q).id,'ride-karin-futo')
 assert(search(catalog,'차량','카메라').every(g=>g.vehicle))
})

test('base car, container edition and unregistered prices stay separate',()=>{
 for(const q of ['에메루스','Emerus','에메러스'])assert.equal(first('차량',q).id,'ride-progen-emerus')
 const result=reply('차량','에메루스')
 assert.deepEqual(buttons(result),[site+'/vehicles/ride-progen-emerus',site+'/map?focus=ride-progen-emerus'])
 const [embed]=result.embeds
 assert.equal(embed.thumbnail.url,site+'/photos/emerus-bayside.jpg')
 assert.match(embed.fields.find(f=>f.name==='차량 거래').value,/\$59,900.*\$19,900/)
 assert.match(JSON.stringify(reply('차량','box-emerus')),/\$29,900.*\$30,000/)
 assert.match(JSON.stringify(reply('차량','car-demolition-derby-4')),/등록 불가.*\$575–\$670/)
 assert(!JSON.stringify(result).includes('allowed_mentions'))
 assert(!('type' in result||'flags' in result))
})

test('map points and guides link only when location is known',()=>{
 assert.equal(first('지도','햄릿 경찰서').id,'map-police-station-008')
 assert.deepEqual(buttons(reply('지도','햄릿 경찰서')),[site+'/map?focus=map-police-station-008'])
 assert.deepEqual(buttons(reply('지도','카메라')),[site+'/map?focus=dslr-camera',site+'/guide/dslr-camera'])
 assert.match(first('지도','헬스장').id,/^map-gym-/)
 assert.match(first('지도','페이 앤 스프레이').id,/^map-pay-n-spray-/)
 const noMap=catalog.guides.find(x=>!x.topic&&!x.map)
 assert.deepEqual(buttons(reply('공략',noMap.id)),[site+noMap.path])
 assert(!search(catalog,'지도',noMap.id).some(x=>x.id===noMap.id))
})

test('autocomplete IDs round-trip even when titles are duplicated',()=>{
 for(const [cmd,q] of [['공략',''],['공략','카메라'],['차량','에메루스'],['지도','경찰서'],['지도','낚시터']]){
  const choices=suggest(catalog,cmd,q)
  assert(choices.length<=10&&choices.length>0)
  assert.equal(new Set(choices.map(x=>x.value)).size,choices.length)
  for(const {name,value} of choices){
   assert(name.length>0&&name.length<=100&&value.length<=100)
   const [r,...rest]=search(catalog,cmd,value)
   assert.equal(r.id,value)
   assert.equal(rest.length,0)
   const message=reply(cmd,value)
   assert.equal(message.embeds[0].url,buttons(message)[0])
   for(const row of message.components[0].components)assert(row.type===2&&row.style===5&&row.url.startsWith(site+'/'))
  }
 }
})

test('unknown rewards, spoilers, and empty or malicious queries are not presented as facts',()=>{
 const unknown=catalog.guides.find(r=>r.unknown)
 const [embed]=reply('공략',unknown.id).embeds
 assert.match(embed.description,/보상 미확인/)
 assert(!embed.thumbnail)
 for(const g of catalog.guides.filter(x=>x.spoiler)){
  const result=reply('공략',g.id)
  assert(!JSON.stringify(result).includes(g.title))
 }
 for(const q of ['',null,'#','@everyone [누르면안돼](https://example.org)']){
  const response=reply('지도',q)
  assert.deepEqual(buttons(response),[site+'/map'])
  assert.doesNotMatch(JSON.stringify(response),/@everyone|example\.org/)
 }
 assert.deepEqual(suggest(catalog,'constructor',''),[])
 assert.deepEqual(search(catalog,'지도','헬스장',0),[])
})

test('widebody evidence stays separate from regular cars and cosmetic NPC reports',()=>{
 for(const q of ['RWB','88 코메트 RWB','포르쉐 911 RWB','특수 튜닝','와이드바디']){
  assert.equal(first('공략',q)?.path,'/vehicles/customs',q)
 }
 assert.equal(first('차량','RWB')?.id,'ride-pfister-comet-88')
 assert.equal(first('공략','NPC 외형')?.path,'/bugs/outfits')
})

test('community reports and editorial guides resolve to their public sections',()=>{
 for(const [q,path] of [
  ['펜트하우스 조루쏘','/bugs/vehicles'],['트렁크 10칸','/bugs/vehicles'],['애정도','/bugs/progress'],
  ['킥보드 슈퍼점프','/bugs/physics'],['크레인 돈복사','/bugs/money'],['제이슨 전술 코디','/outfits/tactical'],['SWAT','/outfits/tactical'],
  ['사냥터 추천','/guide/hunting-areas'],['사진 명소','/guide/photo-spots'],['선박','/vehicles/boats'],
  ['PS5 Pro','/tips/ps5'],['DLSS5','/tips/ps5']
 ])assert.equal(first('공략',q)?.path,path,q)
 const headsets=search(catalog,'공략','펠터').map(row=>row.path)
 for(const path of ['/bugs/outfits','/outfits/tactical'])assert(headsets.includes(path))
})

test('real-world makes and model spellings find the corresponding vehicle guides and map pins',()=>{
 for(const q of ['우루스','람보르기니 우르스','Lamborghini Urus','우루스 튼튼하게']){
  assert.equal(first('차량',q).id,'car-donks-3',q)
 }
 for(const [term,name] of [['벤츠 지바겐','덥스타'],['G-Wagon','덥스타'],['포르쉐 911','코멧'],['아우디 RS5','드래프터'],['쉐보레 콜벳','코켓'],['페라리','치타']]){
  assert(first('차량',term)?.title.includes(name),term)
  assert(first('지도',term)?.map,term)
 }
 assert(!search(catalog,'차량','우라칸').some(g=>g.id==='car-donks-3'))
})

test('specific garage and meet searches keep the scan distinct from the base car',()=>{
 for(const [q,id,tracker] of [
  ['샤크투스','ride-itali-rsx-shark','추적기 없음'],
  ['이탈리 RSX','ride-itali-rsx','고급 추적기'],
  ['SHINYBOI','ride-vapid-dominator-gt','일반 추적기'],
  ['쿠반 헤르메스','car-throwback-2','일반 추적기']
 ]){
  const row=first('차량',q)
  assert.equal(row?.id,id,q)
  assert.equal(row.tracker,tracker,q)
 }
 assert(search(catalog,'차량','페라리 SF90',30).some(g=>g.id==='ride-itali-rsx-shark'))
})

test('trackers retain the scanned location, edition and uncertainty in vehicle and map searches',()=>{
 const rows=new Map([...catalog.guides,...catalog.pins].map(r=>[r.id,r]))
 for(const g of data('guides').filter(g=>g.cat==='이동수단'))assert(rows.get(g.id).tracker,g.id)
 for(const [id,value] of [
  ['ride-progen-emerus','추적기 고급 / 없음'],['box-emerus','추적기 없음'],
  ['map-vehicle-spawn-149','고급 추적기'],['map-vehicle-spawn-286','추적기 미확인'],
  ['map-vehicle-spawn-237','추적기 없음'],['map-vehicle-spawn-146','고급 추적기'],
  ['ride-pfister-comet-s2-120','추적기 미확인'],
  ['ride-pfister-comet-s2-hardtop','추적기 없음'],['ride-pfister-comet-s2-cabrio-street','고급 추적기'],
  ['ride-pegassi-infernus-96','추적기 고급 / 없음'],['map-vehicle-spawn-491','추적기 미확인'],['map-vehicle-spawn-361','추적기 미확인'],
  ['map-vehicle-request-012','추적기 없음'],['map-vehicle-request-014','고급 추적기']
 ])assert.equal(rows.get(id).tracker,value,id)
 assert.match(rows.get('ride-progen-emerus').trackerDetail,/베이사이드.*글로리아나 키.*오션 비치/)
 assert.equal(rows.get('g-advanced-tracker').tracker,undefined)
 for(const type of ['없음','일반','고급','군용','미확인','항공기용']){
  const byGrade=search(catalog,'차량',type+'추적기')
  assert(byGrade.length&&byGrade.every(r=>r.tracker?.includes(type)),type)
  assert.deepEqual(search(catalog,'차량','위치 추적기 '+type),byGrade,type)
 }
})

test('character profiles and chart use localized names without combining unrelated words',()=>{
 for(const q of ['멘데즈','Mendez','Aldo Méndez','Chris McKinney']){
  assert.equal(first('공략',q)?.path,'/world/characters/mendez',q)
 }
 assert.equal(first('공략','인물 관계도')?.path,'/world/relationships')
 assert.equal(first('공략','Moses Watkins')?.path,'/world/characters/moses')
 assert(!search(catalog,'공략','SWAT').some(r=>r.path==='/world/characters/moses'))
})
