// Build ordinary documents for search, social previews and readers without JS.
// Use the same records, guide IDs, article markup and routes as the interactive client.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {createContext,runInContext} from 'node:vm'
import assert from 'node:assert/strict'
import {atlasById,extendedPins,screenPhotos,fieldPhotos,wear} from './validate.mjs'

const domain='https://gta6kr.com'
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const list=rows=>'<ul>'+rows.filter(Boolean).map(t=>'<li>'+t+'</li>').join('')+'</ul>'
const para=t=>t?'<p>'+esc(t)+'</p>':''
const joinLabels=a=>a.filter(Boolean).join(' · ')
const cats={vehicles:'이동수단',stats:'능력치',items:'아이템',containers:'컨테이너',outfits:'의상',hair:'헤어·잡지',collectibles:'수집·기타'}
const gateNames={need:'먼저 완료',part:'1부까지 완료',during:'진행 중',before:'시작 전 마감',suggest:'시작 전 권장',after:'치트 사용 조건'}
export function publish(shell){
 const ctx=createContext({window:{},D:{}})
 for(const file of ['routes',...['guides','story','timing','rewards','field','updates','rankings','notes','prices'].map(k=>'data/'+k),'data/armory-art','data/armory-guns','data/armory-shops','armory','weapons','trophies','cheats','playbook','data/atlas','data/world','guide-photos','photo-studio','data/customs','screen-cars','drift','aim','towing','restoration','data/story-photos','chapter-art','data/cast','cast','world','invites','data/hunting','hunting','data/vehicles','data/trackers','data/real-cars','tuning','vehicle-ranks','data/outings','data/tactical','outings','data/racing','race-finder','racing','customs','learn']){
  runInContext(readFileSync(file+'.js','utf8'),ctx,{filename:file+'.js'})
 }
 const {D,window:{Learn,GTA_UPDATES:news,VehicleRanks:ranks,GUIDE_NOTES,VEHICLE_PRICES}}=ctx
 const armory=ctx.window.Armory.build([]).items
 const names=new Set(armory.map(w=>w.en))
 assert.equal(new Set(armory.map(w=>w.key)).size,armory.length,'무기 상세 주소 중복')
 assert.equal(names.size,armory.length,'무기 중복')
 for(const w of armory){
  assert(w.image?.startsWith('https://'),w.en+' 사진 확인')
  assert(!w.variant||names.has(w.base),w.en+' 일반형 연결')
  assert(w.method!=='구매'||w.shops.length,w.en+' 판매처 연결')
  assert(!w.stats||w.stats.slice(0,4).every(n=>Number.isFinite(n)&&n>=0&&n<=10),w.en+' 기본 수치')
  assert.equal(new Set(w.parts.map(p=>p.slot+'/'+p.name)).size,w.parts.length,w.en+' 중복 부품')
 }
 for(const s of ctx.window.ArmoryShops){
  for(const en of [...s.guns,...s.variants.map(v=>v.en),...s.bundles.map(b=>b.name)])assert(names.has(en),s.name+' 무기 연결 '+en)
 }
 const paths=ctx.publicRoutes(D,Learn.pages)
 const racing=ctx.window.RaceGuide
 const courses=[...racing.entries.values()]
 assert.equal(courses.filter(r=>!r.target).length,40)
 assert.equal(courses.filter(r=>r.target).length,13)
 for(const r of courses){
  assert.equal(atlasById.get(r.id)?.[1],'race',r.id)
  const view=racing.render(r)
  assert(!/undefined|NaN/.test(view)&&view.includes('data-guide-photo'),r.name)
  const fieldId={superbike:'car-race-bikes-5',supercar:'ride-pfister-comet-s2-120'}[r.group]
  if(fieldId)assert(view.includes('data-field-build="'+fieldId+'"')&&view.includes('href="#'+fieldId+'"'),r.id+' 실플레이 공략')
  else assert(!view.includes('data-field-build='),r.id)
  assert.equal(view.includes('class="gp-boost"'),r.group==='superbike',r.id+' 선물형 부스트 안내 범위')
  if(r.group==='superbike'){
   assert(view.includes('map-vehicle-mod-shop-008')&&view.includes('Nitrous Boost'),r.id+' 정비소와 부스트 메뉴')
   assert(view.includes('700~999점')&&view.includes('999점은 참가 상한'),r.id+' 슈퍼바이크 점수 조건')
  }
  if(!r.target&&r.rule!=='derby'){
   const [surface,min,max]=D.raceGuide.rules[r.rule]
   assert(r.note.includes(min+'~'+max)&&r.note.includes(surface==='road'?'도로':'오프로드'),r.id+' 지도 등급과 대조')
  }
  for(const [,key] of view.matchAll(/data-race-map="map-([^"]+)"/g))assert(atlasById.has(key),key)
  if(!r.target)assert.equal(r.picks.length,r.rule==='derby'?0:2,r.name)
  for(const code of r.picks){
   const c=racing.pick(r,code)
   assert(c.photo&&paths.has(c.id),c.id)
   if(code.endsWith('+'))assert(c.build&&c.build.estimated!==true&&c.build.url,code)
   if(r.target)continue
   assert(c.rating>=c.min&&c.rating<=c.max,r.name+' '+c.name+' '+c.rating)
   if(['moto','superbike'].includes(r.rule))assert.equal(c.model.type,'오토바이')
   if(c.surface==='road'&&r.rule!=='superbike'||r.rule==='rally')assert.notEqual(c.model.type,'오토바이')
  }
 }
 // Exercise the interactive shortlist in the same VM as the public pages.
 assert.equal(paths.get('car-race-bikes-5'),'/vehicles/car-race-bikes-5')
 const finder=racing.finder, byCourse=(suffix,filters)=>finder.matches(racing.entries.get('race-'+suffix),filters)
 const seenVehicles=new Map(),seenBuilds=new Set()
 for(const r of courses){
  const rows=finder.matches(r)
  if(r.target||r.rule==='derby'){
   assert.equal(rows.length,0,r.name+' 전용 규칙')
   continue
  }
  const [surface,lo,hi,kind]=D.raceGuide.rules[r.rule]
  assert(rows.length>=2,r.name)
  assert.equal(new Set(rows.map(c=>c.v.id)).size,rows.length)
  for(const {v,stats,rating,build} of rows){
   assert(paths.has(v.id)&&v.image&&Number.isFinite(v.price.registration)&&v.price.canRegister!==false,v.id)
   assert.equal(rating,stats[surface+'Rating'])
   assert(rating>=lo&&rating<=hi,v.id+' 점수')
   if(kind==='바이크')assert.equal(v.type,'bike')
   if(kind==='자동차')assert.equal(v.type,'car')
   if(r.group==='elimination')assert.notEqual(v.type,'bike')
   if(!seenVehicles.has(v.id))seenVehicles.set(v.id,v.type)
   if(build)assert.equal(build,v.plans[surface])
  }
  for(const c of finder.matches(r,{mode:'tuned'})){
   assert(c.build?.parts.length&&c.build.estimated!==true&&c.build.url,c.v.id)
   seenBuilds.add(c.v.id+':'+surface)
  }
  for(const c of rows){
   const markup=finder.row(c,id=>paths.get(id))
   assert(!/undefined|NaN/.test(markup),c.v.id)
   for(const [,key] of markup.matchAll(/data-race-map="map-([^"]+)"/g))assert(atlasById.has(key),key)
  }
 }
 assert.equal(byCourse('034',{query:'스모크스크린',mode:'tuned'})[0].rating,829)
 assert.equal(byCourse('034',{query:'SFB',limit:860,mode:'tuned'})[0].rating,859)
 assert.equal(byCourse('020',{query:'SFB',mode:'tuned'})[0].rating,846)
 assert.equal(byCourse('045',{query:'픽셀 엘레지'})[0].rating,776)
 assert.equal(byCourse('045',{query:'픽셀 엘레지',mode:'tuned'}).length,0)
 assert.equal(byCourse('039',{query:'픽셀 엘레지',mode:'tuned'})[0].rating,796)
 assert.equal(byCourse('045',{limit:781}).length,0)
 assert.equal(byCourse('004',{query:'트로피컬 만체스',type:'bike'})[0].rating,771)
 assert.equal(byCourse('020',{query:'퍼시픽 만체스',mode:'tuned'})[0].rating,829)
 assert.equal(byCourse('034',{query:'SFB 1000',mode:'tuned'})[0].rating,872)
 assert(byCourse('045',{mode:'tuned',standard:true}).every(c=>!c.exclusive))
 assert(byCourse('003',{type:'quad'}).every(c=>c.v.type==='quad'))
 console.log('레이스 점수별 후보',Object.fromEntries(['car','bike','quad'].map(k=>[k,[...seenVehicles.values()].filter(t=>t===k).length])),'노면별 튜닝',seenBuilds.size)
 assert.equal(paths.size,new Set(paths.values()).size,'URL 중복')
 for(const [key,route] of Object.entries({pc:'/pc',weapons:'/weapons',trophies:'/trophies',cheats:'/cheats','mission-help':'/story/help','screen-cars':'/vehicles/screen-cars',customs:'/vehicles/customs','racing-guide':'/tips/racing',drift:'/tips/drift',aim:'/tips/aim','photo-studio':'/tips/photo-studio',conditional:'/vehicles/conditional',towing:'/tips/towing',restoration:'/vehicles/restoration',tactical:'/outfits/tactical','street-looks':'/outfits/looks','bugs-outfits':'/bugs/outfits'})){
  assert.equal(paths.get(key),route,'공략 주소 확인 '+key)
 }
 assert(D.tactical.length,'제이슨 전술 코디 누락')
 for(const outfit of D.tactical){
  assert(outfit.title?.trim()&&outfit.text?.trim()&&outfit.items?.length,'전술 코디 구성 확인')
  for(const item of outfit.items){
   assert(item.label?.trim()&&item.text?.trim(),outfit.title)
   if(item.guide)assert(paths.has(item.guide)||item.guide.startsWith('map-')&&atlasById.has(item.guide.slice(4)),outfit.title+' 연결 누락 '+item.guide)
  }
 }
 const {CommunityLinks:invites,JoinGuide:joinPage}=ctx.window
 assert.equal(paths.get(joinPage.id),'/community/join')
 assert(/^https:\/\/open[.]kakao[.]com\/o\/[a-zA-Z0-9_-]+$/.test(invites.kakao))
 assert(/^https:\/\/discord[.]gg\/[a-zA-Z0-9_-]+$/.test(invites.discord))
 for(const url of [invites.discord,invites.kakao])assert(joinPage.html.includes('href="'+url+'" target="_blank" rel="noopener noreferrer"'))
 const hunt=ctx.window.HuntGuide
 const animals=D.hunting.animals
 assert.equal(paths.get(hunt.id),'/guide/hunting')
 assert.equal(new Set(animals.map(a=>a[1])).size,64,'사냥감 이름 중복')
 assert.deepEqual(['일반','희귀','고유','별도'].map(g=>animals.filter(a=>a[2]===g).length),[35,18,8,3])
 for(const [name,en,grade,gun,good,best,area,note,pins,deck] of animals){
  assert(name&&en&&grade&&area&&note&&['SM-69','Mediator','W-22'].includes(gun),name)
  const bounds=v=>Array.isArray(v)?v:[v,v]
  for(const v of [good,best]){
   if(v===null&&en==='Beaded Leonida Panther'&&v===good)continue
   const [min,max]=bounds(v)
   assert(Number.isInteger(min)&&min>0&&Number.isInteger(max)&&min<=max,name)
  }
  assert(!good||bounds(good).every((v,i)=>v<=bounds(best)[i]),name)
  assert(Number.isInteger(deck)&&deck>=0&&deck<=15,name)
  for(const n of pins)assert(D.field.hunting.points['hunting-'+String(n).padStart(3,'0')],name)
 }
 for(let n=1;n<=15;n++)assert.equal(animals.filter(a=>a[9]===n).length,n===1||n>12?1:3,'타겟 덱 '+n)
 const landmarks=new Map([['weapon-spawn-024','Crabshack'],['bar-116','The Steel Drop']])
 for(const [,id] of hunt.html.matchAll(/data-act="guideMap:map-([^"]+)"/g)){
  if(landmarks.has(id))assert(atlasById.get(id)?.[4].includes(landmarks.get(id)),'비밀 동물 경유지 '+id)
  else assert(D.field.hunting.points[id],'사냥 지도 '+id)
 }
 const legend=hunt.html.split('data-hn-panel="legend"')[1].split('data-hn-panel="spots"')[0]
 assert.equal(new Set(Array.from(legend.matchAll(/data-hn-find="(\d+)"/g),m=>m[1])).size,11)
 assert.equal(legend.match(/data-guide-photo/g)?.length,11,'전설 동물 현장 사진')
 for(const [,key] of hunt.html.matchAll(/data-act="huntGun:([^"]+)"/g))assert(armory.some(w=>w.key===key),'사냥 무기 '+key)
 for(const [,id] of hunt.html.matchAll(/href="#([^"]+)"/g))assert(paths.has(id),'사냥 링크 '+id)
 assert.equal(hunt.html.match(/class="hn-row"/g)?.length,animals.length)
 console.log('사냥감 가격·무기',animals.length,'타겟 덱 15개와 목격 지도 연결 확인')
 const world=ctx.window.GTA_WORLD
 const {CastBook,GTACast,ChapterArt,StoryPhotos}=ctx.window
 assert.equal(StoryPhotos.size,D.story.length)
 assert.equal(new Set([...StoryPhotos.values()].map(v=>v.src)).size,D.story.length,'스토리 사진 중복')
 for(const g of D.story){
  const v=StoryPhotos.get(g.id)
  assert(v?.src.startsWith('https://')&&v.url.startsWith('https://')&&v.caption.includes(g.title)&&v.exact,'스토리 사진 확인 '+g.id)
 }
 for(const c of D.field.chapters.flat())assert(ChapterArt.card(c).includes('data-guide-photo'),c.title+' 해금 사진')
 const people=CastBook.byId
 assert.equal(people.size,GTACast.people.length,'인물 ID 중복')
 assert(people.has('mendez'))
 for(const p of people.values()){
  assert(p.src.startsWith('https://')&&p.name&&p.en&&p.intro&&p.personality&&p.story&&p.sources.length&&p.sources.every(x=>x[1].startsWith('https://')),p.id+' 인물 소개')
  assert(p.missions.length&&p.missions.every(id=>StoryPhotos.has(id)),p.id+' 관련 임무')
  assert(GTACast.links.some(([a,b])=>a===p.id||b===p.id),p.id+' 연결 누락')
 }
 for(const [a,b,label,context,n] of GTACast.links){
  assert(people.has(a)&&people.has(b)&&a!==b&&label&&context&&Number.isInteger(n)&&n>=0&&n<=5,'관계도 '+a+' / '+b)
 }
 console.log('스토리 장면',StoryPhotos.size,'등장인물',people.size,'관계',GTACast.links.length)
 for(const p of ctx.window.WorldGuide.pages){
  assert.equal(paths.get(p.id),p.path)
  for(const [,id] of p.html.matchAll(/href="#([^"]+)"/g))assert(paths.has(id),'세계관 연결 확인 '+id)
 }
 for(const group of [world.stills,world.characters,world.regions,world.history,world.videos]){
  assert(group.length&&new Set(group.map(x=>x.name)).size===group.length,'세계관 항목 중복')
  for(const item of group)assert(item.src.startsWith('https://')&&item.url.startsWith('https://'),item.name+' 이미지와 링크')
 }
 const items=new Map([...D.guides,...D.story].map(g=>[g.id,g]))
 for(const page of ctx.window.OutingGuides){
  for(const [,id] of page.html.matchAll(/href="#([^"]+)"/g))assert(paths.has(id),page.id+' 공략 링크 '+id)
  for(const [,id] of page.html.matchAll(/data-out-pin="([^"]+)"/g)){
   const record=items.get(id)
   const hasPin=id.startsWith('map-')?extendedPins.has(id.slice(4)):Number.isFinite(record?.x)&&Number.isFinite(record?.y)
   assert(hasPin,page.id+' 지도 연결 '+id)
  }
 }
 for(const r of D.outings.hunting){
  assert.equal(animals.filter(a=>a[8].includes(Number(r.guide.slice(-3)))).length,1,'사냥터별 판매가 확인 '+r.guide)
 }
 const drift=ctx.window.DriftGuide.html
 const lastSection=drift.lastIndexOf('<section')
 assert(['언더스티어','오버스티어','카운터 스티어링'].every(t=>drift.slice(0,lastSection).includes(t)),'드리프트 코너별 조작')
 assert(!drift.slice(0,lastSection).includes('instagram.com/'),'드리프트 설명과 참고 영상 분리')
 const clips=drift.slice(lastSection).split('<div class="dr-clip">').slice(1)
 for(const [id,author] of [['Dgyf1fLxfHp','joyshiftofficial'],['DhJ4lQiIzEr','wattannajrttv']]){
  const clip=clips.filter(c=>c.includes('href="https://www.instagram.com/reel/'+id+'/"'))
  assert.equal(clip.length,1,'드리프트 영상 누락 또는 중복 '+id)
  assert(clip[0].includes('<strong>@'+author+'</strong>')&&clip[0].includes('target="_blank" rel="noopener noreferrer"'),'드리프트 영상 계정과 새 탭 '+author)
 }
 const towing=ctx.window.TowingGuide
 const split=towing.html.lastIndexOf('<section')
 const article=towing.html.slice(0,split),reel=towing.html.slice(split)
 assert(!/릴스|영상|instagram|quxsak|_painx_06/i.test(article),'차량 복원 본문과 참고 영상 분리')
 assert(reel.includes('<h2>도움이 될 만한 영상</h2>'),'견인 영상 섹션')
 const towingClips=reel.split('<div class="dr-reel">').slice(1)
 for(const [id,author] of [['DhNlAj5KD3P','quxsak.1'],['DgVAiARhLv6','_painx_06'],['DhRTqcsg0p6','orignal_456']]){
  const links=towingClips.filter(c=>c.includes('href="https://www.instagram.com/reel/'+id+'/"'))
  assert.equal(links.length,1,'견인 영상 누락 또는 중복 '+id)
  assert(links[0].includes('<strong>@'+author+'</strong>')&&links[0].includes('target="_blank" rel="noopener noreferrer"'),'견인 영상 계정과 새 탭 '+author)
 }
 const elegy=items.get('ride-annis-90-elegy')
 const wreck=elegy.route.indexOf('vehicle-spawn-162')
 assert(wreck>=0&&elegy.routeLabels[wreck+1].includes('방치 엘레지')&&article.includes('data-tw-map="map-vehicle-spawn-162"'),'엘레지 방치차 위치 연결')
 for(const id of towing.related)assert(items.has(id),'견인 공략 연결 '+id)
 for(const id of ['hook','lift','trailer'])assert(article.includes('data-tw-method="'+id+'"')&&article.includes('data-tw-panel="'+id+'"'),'장비 조작 '+id)
 for(const [,id] of article.matchAll(/href="#([^"]+)"/g))assert(paths.has(id),'견인 공략 링크 '+id)
 const banshee=items.get('car-driveshaft-famous-4')
 for(const id of ['pay-n-spray-007','pay-n-spray-003'])assert(banshee.route.includes(id)&&article.includes('data-tw-map="map-'+id+'"'),'밴시 등록 경로')
 const real=ctx.window.RealCars
 const models=new Map(D.vehicles.models.map(v=>[v.en,v]))
 assert(real.byName.size>=400)
 for(const key of real.byName.keys())assert(models.has(key),'알 수 없는 차량명 '+key)
 const scans=ctx.window.VehicleTrackers
 assert.equal(scans.byName.size,models.size,'모든 모델에 추적기 조사 상태 필요')
 for(const key of [...scans.byName.keys(),...Object.keys(scans.examples)])assert(models.has(key),'알 수 없는 추적기 모델 '+key)
 for(const v of models.values())assert(scans.get(null,v).grades.every(t=>scans.types.includes(t)),v.en+' 추적기 분류')
 for(const mid of Object.keys(scans.points))assert(D.atlas.some(([id,key])=>id===mid&&key==='vehicle'),'잘못된 차량 위치 '+mid)
 for(const [mid,key] of D.atlas)if(key==='vehicle')assert(scans.get({id:'map-'+mid,mid,key})?.value,'추적기 표시 누락 '+mid)
 for(const g of D.guides)if(g.cat==='이동수단')assert(scans.get(g)?.label,g.id+' 추적기 표시 누락')
 assert.equal(scans.get(items.get('g-advanced-tracker')),null)
 assert.equal(scans.get(items.get('ride-albany-primo-cart')).value,'미확인')
 assert.equal(scans.get({mid:'vehicle-spawn-182',key:'vehicle'}).value,'미확인')
 assert.equal(scans.get(items.get('box-emerus')).value,'없음')
 const goldVectre=items.get('ride-emperor-vectre')
 assert.equal(goldVectre.mapId,'vehicle-spawn-093')
 assert.equal(scans.byName.get('Emperor Vectre'),'일반')
 assert.equal(scans.get(null,models.get('Emperor Vectre')).value,'일반 / 고급')
 assert.equal(scans.get(goldVectre).value,'고급')
 assert.equal(scans.get({mid:goldVectre.mapId,key:'vehicle'}).value,'고급')
 assert.equal(VEHICLE_PRICES[goldVectre.id].registration,14750)
 assert.equal(VEHICLE_PRICES[goldVectre.id].sale,1975)
 for(const g of [goldVectre,items.get('ride-vapid-dominator-gt')]){
  assert.equal(VEHICLE_PRICES[g.id].scanOnly,true)
  assert.equal(scans.get(g).label,g.tracker)
 }
 for(const [id,registration,sale,grade] of [
  ['ride-itali-rsx-shark',40650,16600,'없음'],
  ['ride-vapid-dominator-gt',10750,1640,'일반'],
  ['car-throwback-2',21650,5850,'일반'],
  ['box-366',21650,5850,'일반']
 ]){
  const g=items.get(id)
  assert.deepEqual([VEHICLE_PRICES[id].registration,VEHICLE_PRICES[id].sale],[registration,sale],id)
  assert.equal(scans.get(g).value,grade,id)
 }
 assert.equal(scans.get(items.get('ride-itali-rsx')).value,'고급')
 assert.equal(items.get('ride-itali-rsx-shark').mapId,'race-046')
 assert.equal(D.field.retiredPins['random-event-043'],'random-event-916')
 assert(items.get('collect-missing').route.includes('random-event-916'))
 assert.equal(items.get('car-wyman-10').region,'켈리 카운티')
 const endurance=items.get('car-wyman-endurance')
 assert.equal(endurance.route[3],'wyman-car-010')
 assert(endurance.routeLabels[4].includes('프로그스워터'))
 assert(endurance.steps.some(step=>step.includes('BuckMe')&&step.includes('$1,500')))
 assert.equal(VEHICLE_PRICES[endurance.id].registration,100)
 assert.equal(scans.get({id:'map-vehicle-spawn-149',mid:'vehicle-spawn-149'}).value,'고급')
 assert.equal(scans.get({id:'map-vehicle-spawn-286',mid:'vehicle-spawn-286'}).value,'미확인')
 assert.equal(scans.get({id:'map-vehicle-spawn-237',mid:'vehicle-spawn-237'}).value,'없음')
 assert.equal(scans.get({key:'vehicle',id:'unmapped'}).value,'미확인')
 const torosRef=models.get('Pegassi Charred Toros')
 for(const term of ['우르스','우루스','urus','람보르기니우루스','lamborghiniurus','아우디q8'])
  assert(real.words(torosRef).includes(term),term)
 assert(!real.words(torosRef).includes('우라칸'))
 assert.equal(real.match(torosRef,['아우디','q8']),'아우디 Q8')
 for(const term of ['벤츠지바겐','g63','gwagon','포르쉐911','쉐보레콜벳','페라리','아우디rs5','닛산스카이라인','도요타ae86'])
  assert([...models.values()].some(v=>real.words(v).includes(term)),term)
 const restore=ctx.window.RestorationBook
 for(const [state,count] of Object.entries({owned:7,reported:2,seen:2}))
  assert.equal(restore.cars.filter(c=>c.state===state).length,count)
 for(const [id,clip] of Object.entries({'car-retro-5':'vd6vpQ4sk1o','ride-annis-90-elegy':'Y1lbIEgFf5o','car-driveshaft-famous-4':'wXkJxCwIcX8','ride-albany-hermes-50':'kNC2OrryWUk','ride-imponte-77-phoenix':'pOxx6UEqJeM','ride-bravado-youga-74':'tgzUIkcU6Ws'}))
  assert(restore.videoFor(id,!!items.get(id).reel).includes(clip),id+' 복원 영상')
 const hermes=items.get('ride-albany-hermes-50')
 assert(hermes.reel==='DhRTqcsg0p6'&&article.includes('href="#'+hermes.id+'"')&&article.includes('href="#restoration"'))
 assert.equal(restore.cars.length,11)
 assert.equal(new Set(restore.cars.map(c=>c.id)).size,restore.cars.length)
 for(const c of restore.cars){
  const g=items.get(c.id)
  assert(g?.cat==='이동수단'&&g.mapId&&restore.html.includes('href="#'+c.id+'"'),c.id+' 복원 상세 연결')
  if(c.pin)assert(g.route.includes(c.pin),c.id+' 방치 차량 위치')
  if(c.state==='owned')assert(Number.isFinite(VEHICLE_PRICES[c.id]?.registration),c.id+' 등록비')
  if(c.pair)assert(c.pair.every(name=>fieldPhotos.includes('photos/'+name+'.jpg')),c.id+' 복원 사진')
 }
 assert.equal(restore.cars.find(c=>c.id===hermes.id).state,'seen')
 assert(!restore.html.includes('$21,650')&&restore.html.includes('DhRTqcsg0p6'),'폐차와 일반형 수치 구분')
 assert(restore.html.includes('CC BY')&&restore.html.includes('IunBm6IVAwM'),'차량 복원 사진 출처')
 for(const [,id] of restore.html.matchAll(/href="#([^"]+)"/g))assert(paths.has(id),'차량 복원 링크 '+id)
 const practice=ctx.window.AimGuide.html
 const footerAt=practice.lastIndexOf('<section')
 const answerText=practice.slice(0,footerAt),video=practice.slice(footerAt)
 assert(answerText.includes('data-ag-question=')&&!/릴스|인스타그램|영상|flickadah|instagram|ag-time|\d{2}:\d{2}/i.test(answerText),'조준 Q&A 본문과 참고 영상 분리')
 assert(video.includes('<h2>도움이 될 만한 영상</h2>')&&video.includes('@flickadah')&&video.includes('href="https://www.instagram.com/reel/DhDBawUh9r3/"'),'조준 공략 끝의 원본 영상')
 assert.equal((practice.match(/data-ag-frame=/g)||[]).length,4,'조준 연습 단계')
 assert(practice.includes('href="#weapons"')&&ctx.window.WeaponBook.html.includes('href="#aim"'),'무기 도감과 조준 연습 연결')
 const films=ctx.window.ScreenCars.entries
 const {shops,planHTML}=ctx.window.ScreenCars
 const {Customs,CustomRecords,CustomLabels}=ctx.window
 assert.equal(CustomRecords.size,41,'튜닝 사례 수')
 const hardtop='ride-pfister-comet-s2-hardtop'
 assert.equal(CustomRecords.get(hardtop).kind,'find')
 assert.equal(items.get(hardtop).mapId,'race-038')
 assert.equal(items.get(hardtop).reel,'DgxiNpvEVMG')
 for(const [id,pin] of [['ride-declasse-mamba-gt','vehicle-mod-shop-011'],['ride-pegassi-infernus-96','gas-station-034']]){
  const report=news.glitches.find(g=>g.id===CustomRecords.get(id).glitch)
  assert.equal(report.guide,id)
  assert.equal(report.locationPhoto[0],pin)
  assert(ctx.window.GuidePhotos.report(report).includes(CustomRecords.get(id).photo))
  assert.equal(report.clip.reel,items.get(id).reel)
  assert(items.get(id).route.includes(pin)&&report.nearby.some(([key])=>key===pin),id+' 전용 도색 위치')
 }
 assert.equal(Customs.lookup.get('ride-pfister-comet-88').kind,'edit')
 assert.equal(Customs.lookup.get('ride-karin-futo').kind,'shop')
 assert.equal(Customs.lookup.get('box-emerus'),CustomRecords.get('car-street-racer-2'))
 const customPage=Customs.staticHTML()
 assert.equal((customPage.match(/data-case=/g)||[]).length,CustomRecords.size)
 for(const [,id] of customPage.matchAll(/href="#([^"]+)"/g))assert(paths.has(id),'튜닝 페이지 링크 '+id)
 for(const id of films.keys())assert(CustomRecords.has(id),'작품 차량의 개조 범위 '+id)
 for(const [id,r] of Customs.lookup){
  assert(items.has(id)&&paths.has(id)&&CustomLabels[r.kind]&&r.how&&r.limit&&r.feature,id+' 외형 정보')
  assert(!r.shop||shops[r.shop],id+' 개조 매장')
  assert.equal(new URL(r.source).protocol,'https:')
  assert(Customs.panel(id,false).includes(r.source.replaceAll('&','&amp;')),id+' 외형 근거')
  if(r.kind==='glitch')assert(news.glitches.some(e=>e.topic==='차량 획득'&&e.id===r.glitch),id+' 글리치 제보')
  if(r.kind==='edit')assert(r.evidence?.startsWith('https://')&&!r.glitch,id+' 일반 부품과 외부 편집 사례 분리')
 }
 for(const [pin,,,name] of Object.values(shops)){
  const row=atlasById.get(pin)
  assert(row&&['shop','fence'].includes(row[1])&&row[4].startsWith(name.replaceAll('’',"'")),pin+' 정비소 확인')
 }
 assert([...films.values()].filter(c=>c.plan).length>=9,'차량 개조·복원 공략 누락')
 assert.equal(films.size,(ctx.window.ScreenCars.html.match(/data-sc-id=/g)||[]).length,'작품 차량 중복')
 assert.deepEqual([...films.values()].map(c=>c.photos[0].url).sort(),[...screenPhotos].sort(),'작품별 사진 중복 또는 누락')
 for(const [id,c] of films){
  const [still,game]=c.photos
  assert(c.model&&c.detail&&c.contrast&&still.label.includes(c.work)&&game.url===c.image&&game.label.includes(c.car),id+' 작품과 게임 사진 구분')
  for(const html of [ctx.window.ScreenCars.html,planHTML(id),planHTML(id,false)]){
   assert(html.includes('data-compare="'+id+'"')&&html.includes('src="'+still.url+'"')&&html.includes('src="'+game.url+'"'),id+' 사진 비교')
  }
  if(id!=='ride-karin-futo')assert(/^\d{6}$/.test(still.imcdb),id+' 스틸 확인')
  const bytes=readFileSync(join('dist',still.url))
  assert(bytes.length>10000&&bytes.readUInt16BE(0)===0xffd8&&bytes.readUInt16BE(bytes.length-2)===0xffd9,id+' JPEG 검증')
  const car=items.get(id)
  if(id==='ride-karin-futo'){
   assert.equal(game.url,car.pics[0][1])
   const html=planHTML(id)+car.steps.map((_,i)=>ctx.window.GuidePhotos.step(car,i)).join('')
   for(const [name,url] of car.pics.slice(0,6)){
    const jpg=readFileSync(join('dist',url))
    assert(jpg.length>10000&&jpg.readUInt16BE(0)===0xffd8&&jpg.readUInt16BE(jpg.length-2)===0xffd9,name+' 캡처 확인')
    assert(html.includes('src="'+url+'"'),name+' 후토 공략 사진 누락')
   }
  }
  assert(car?.cat==='이동수단'&&car.mapId&&c.image&&VEHICLE_PRICES[id],id+' 차량 도감 연결 누락')
  assert(['find','build','like'].includes(c.kind)&&c.work&&c.subject&&c.tip,id+' 작품 정보 누락')
  if(c.kind==='build')assert(c.plan,id+' 커스텀 안내 누락')
  if(c.plan){
   const {steps,shops:stops,pickup}=c.plan
   assert(steps.length>=2&&stops.length&&c.plan.note,id+' 개조 절차 확인')
   if(pickup)assert(car.route.includes(pickup),id+' 획득 위치 확인')
   const html=planHTML(id)
   for(const k of stops)assert(html.includes('data-act="guideMap:map-'+shops[k][0]+'"'),id+' 매장 지도 연결')
  }
 }
 for(const n of GUIDE_NOTES.tips)if(n.article)assert(paths.has(n.article),'꿀팁 연결 누락 '+n.article)
 const href=id=>paths.get(id)||'/#'+id
 const anchor=(id,title)=>'<a href="'+esc(href(id))+'">'+esc(title||items.get(id)?.title||id)+'</a>'
 const guides=group=>list(group.filter(g=>!g.supersededBy).map(g=>anchor(g.id)+' '+esc(joinLabels([g.chapter&&g.chapter+'챕터',g.region,g.unknown?'보상 미확인':'']))))
 const meta=new Map()
 const set=(id,title,description,body)=>meta.set(id,{title,description,body})
 const nodeCar=items.get('car-ultra-luxe-2')
 assert.equal(nodeCar.reel,'DgGPh_5Dd2M')
 assert.equal(nodeCar.markings.length,15)
 assert.equal(new Set(nodeCar.markings.map(([pin])=>pin)).size,15)
 for(const [pin] of nodeCar.markings)assert(nodeCar.atlasLinks.includes(pin)&&ctx.window.GuidePhotos.atlas(pin),pin)
 for(const slug of ['iaa-sms-01','internal-affairs-ff-sr','fib-sm-69','island-poacher-ff-50']){
  const w=ctx.window.WeaponBook.lookup(slug)
  assert.equal(w.guide.g.reel,'DgaQI7wjIJA')
  assert(w.guide.g.route.includes(w.guide.pin)&&w.guide.g.pics[w.guide.picIndex][1],slug)
 }
 assert.equal(D.atlas.filter(a=>a[1]==='streetart').length,112)
 assert(items.get('car-fine-art-1').route.includes('garage-020'))
 const rifle=ctx.window.WeaponBook.lookup('copperheads-w-14').guide
 assert.equal(rifle.id,'box-135')
 assert.equal(rifle.g.reel,'DhWpVu-DgAv')
 assert.equal(rifle.pin,'weapon-spawn-105')
 assert(rifle.g.pics[rifle.picIndex][1]&&rifle.g.route.includes(rifle.pin))
 for(const [id,pin] of [['box-135',rifle.pin],['box-322','luxury-watch-042'],['ride-seashark-azure','vehicle-spawn-235'],['hat-frontier','mini-golf-002']]){
  const g=items.get(id)
  assert(g.atlasLinks.includes(pin)&&g.route.includes(pin)&&!g.unknown,id)
 }
 // Keep the adjacent shirt pickup, truck and shop distinguishable on both guides.
 const tee=items.get('outfit-cherry-popper'),boxville=items.get('car-topper-1')
 for(const [g,other] of [[tee,boxville],[boxville,tee]]){
  assert(g.related.includes(other.id)&&g.mapId!==other.mapId)
  assert.deepEqual([...g.route],['cafe-takeout-004',other.mapId])
  assert.deepEqual(g.atlasLinks,g.route)
 }
 const liv=items.get('egg-blista-liv-as1')
 assert(liv.areaOnly&&liv.mapId==='meditation-004'&&liv.related.includes('ride-dinka-blista-85'))
 for(const id of ['box-emerus','car-street-racer-2']){
  const g=items.get(id)
  assert(g.place.includes('D-38')&&g.chapter===3&&g.mapId==='standout-vehicle-296')
 }
 for(const id of ['car-blinged-up-8','map-standout-vehicle-022']){
  assert.equal(VEHICLE_PRICES[id].registration,34750)
  assert.equal(VEHICLE_PRICES[id].sale,9200)
 }
 assert.equal(VEHICLE_PRICES['ride-pegassi-infernus-96'].sale,15600)
 assert(items.get('car-clout-chaser-4').route.includes('pay-n-spray-011'))
 assert.equal(VEHICLE_PRICES['car-law-order-5'].canRegister,false)
 const tuning=ctx.window.Tuning
 const fr36=items.get('ride-fathom-fr36'),dragBuild=tuning.options(models.get('Fathom FR36')).speed
 assert.equal(fr36.reel,'Dg3RggrjVfK')
 assert(fr36.mapId==='race-026'&&fr36.route.includes('vehicle-mod-shop-012')&&fr36.routeLabels.length===fr36.route.length+1)
 assert.equal(dragBuild.sellers['012'][0],'Hot Rod Build – Elite')
 assert.deepEqual(['speed','accel','road','offroad','strength','roadRating','offroadRating'].map(k=>dragBuild[k]),[9.9,8.1,2.5,2.5,3,633,198])
 assert(banshee.reel==='DgXzA10hlH5'&&restore.videoFor(banshee.id,true).includes('DgsYnmijyCp')&&banshee.route.includes('vehicle-mod-shop-005'))
 const garage=D.vehicles.models.map((model,i)=>{
  const guide=D.guides.find(g=>D.vehicles.index[g.id]===i)
  return {model,guide,picks:tuning.options(model)}
 })
 const sections=Object.entries(tuning.goals).map(([key,[name,metric]])=>{
  const matches=garage.filter(row=>row.picks[key])
  for(const {model,picks} of matches){
   const pick=picks[key]
   assert(pick[metric]>model.stock[metric]&&!pick.estimated,model.en+' '+name)
   assert(pick.parts.length&&pick.parts.every(p=>tuning.names[p]),model.en+' 튜닝 부품')
   for(const [id,parts] of Object.entries(pick.sellers||{})){
    assert(tuning.shops[id]&&parts.length&&parts.every(p=>pick.parts.includes(p)),model.en+' 판매처 연결')
    assert.equal(atlasById.get('vehicle-mod-shop-'+id)?.[1],'shop')
   }
   if(pick.parts.some(tuning.bar))assert(pick.sellers?.['015']?.some(tuning.bar),model.en+' 얼티밋 전용')
   if(key==='offroad')assert(pick.offroad>=model.stock.offroad,model.en)
  }
  console.log('튜닝',name,matches.length+'종')
  return '<h2>'+name+'</h2>'+list(matches.map(({model,guide,picks})=>
   (guide?anchor(guide.id,model.make+' '+model.model):esc(model.en))+' · '+esc(tuning.change(model,key,picks[key]))))
 }).join('')
 const toros=items.get('car-donks-3')
 assert.deepEqual([...toros.route],['vehicle-mod-shop-005','vehicle-mod-shop-014','vehicle-mod-shop-015'])
 assert.equal(toros.youtube.id,'xa_PUY_-8O8')
 assert.equal(toros.routeLabels.length,1+toros.route.length)
 const focus=id=>'<a href="/map?focus='+esc(id)+'">'
 set('garage','GTA6 차량 도감 · 차량별 튜닝 세팅','포르쉐 911, 벤츠 지바겐, 람보르기니 우루스 등 실차 이름으로 닮은 차량을 찾아보세요. 속도형, 오프로드형, 내구성형 세팅과 기본 성능을 비교할 수 있어요.',
  anchor('vehicle-ratings','산과 도로 레이팅')+' · '+anchor('customs','특수 튜닝과 개조 범위')+' · '+anchor(toros.id,'차드 토로스 획득과 정비소 위치')+' · '+anchor('vehicles','이동수단 공략')+' · '+anchor('rankings','차량 순위')+
  '<h2>등록 후 실플레이 기록</h2>'+list(D.guides.filter(g=>g.fieldBuild).map(g=>anchor(g.id,g.fieldBuild.label+' · 도로 '+g.fieldBuild.roadRating+'점')))+sections)
 function settingsFor(id){
  const row=garage[D.vehicles.index[id]]
  if(!row||!Object.keys(row.picks).length)return ''
  const {model,picks}=row,seen=new Map()
  return '<h2>차량별 튜닝 세팅</h2>'+Object.entries(picks).map(([key,pick])=>{
   const label=tuning.goals[key][0],heading='<h3>'+label+' · '+esc(tuning.change(model,key,pick))+'</h3>'
   if(seen.has(pick))return heading+para(seen.get(pick)+'과 같은 조합이에요.')
   seen.set(pick,label)
   return heading+para(pick.parts.map(p=>tuning.names[p]).join(' · '))+
    (pick.parts.some(tuning.bar)?para('보호 바는 얼티밋 에디션 전용이에요.'):'')+para(pick.note)+
    list(Object.entries(pick.sellers||{}).map(([shop,parts])=>focus('map-vehicle-mod-shop-'+shop)+esc(tuning.shops[shop])+'</a> · '+esc(parts.map(p=>tuning.names[p]).join(' · '))))+
    '<a rel="noreferrer" href="'+esc(pick.url)+'">'+esc(pick.label)+'</a>'
  }).join('')+' '+anchor('garage','전체 차량 도감')
 }
 const common=Learn.pages.filter(p=>!p.id.startsWith('world-person-')).map(p=>anchor(p.id,p.title)).concat(anchor('next','지금 뭐 하지?'),anchor('all','전체 공략'),anchor('story','스토리 미션'),anchor('rankings','차량 순위'),anchor('garage','차량 도감'),anchor('bugs','버그·글리치'),anchor('updates','업데이트 소식'))
 const groups=Object.entries(cats).map(([id,label])=>anchor(id,label))
 const chapters=D.field.chapters.map((_,i)=>anchor('chapter-'+(i+1),(i+1)+'챕터'))
 set('guide','GTA6 KOREA · 대한민국 GTA6 비공식 팬 커뮤니티','GTA6 한국어 공략과 지도. 무기 개조, 사냥, 챕터별 미션과 트로피를 확인하고 카카오톡 오픈채팅과 디스코드에서 함께할 크루를 찾으세요.',
 '<h2>GTA6 KOREA 채팅방</h2>'+invites.html()+anchor('join','오픈채팅과 디스코드 참여 안내')+
 '<h2>1챕터에서 놓치기 쉬운 보상 세 가지</h2>'+list(['g-rum','g-ring','outfit-yacht-shades'].map(id=>anchor(id)))+'<h2>추천 공략</h2>'+list(['car-girlypop-16','box-kenton','story-company-cars'].map(id=>anchor(id)))+list([...common,...groups,anchor('tips','꿀팁'),anchor('easter-eggs','이스터에그'),...chapters]))
 set('next','지금 뭐 하지? 내 진행에 맞는 GTA6 공략','진행한 챕터와 완료한 공략, 플레이할 시간과 목표에 따라 다음에 할 일을 찾아보세요.',para('자바스크립트를 켜면 내 진행과 완료 기록에 맞춰 추천받을 수 있어요. 처음이라면 먼저 초보자 길잡이에서 순서를 살펴보세요.')+list(common))
 set('all','GTA6 해금노트 전체 공략','보상, 위치, 해금 순서와 임무 마감 시점을 유형별로 확인하세요.',list(groups)+guides(D.guides))
 set('story','GTA6 스토리 미션 공략','챕터별 스토리와 임무의 시작 위치 및 선행 조건을 확인하세요.',list([anchor('world-characters','등장인물'),anchor('world-relations','인물 관계도'),...chapters])+guides(D.story))
 for(const [key,cat] of Object.entries(cats)){
  set(key,'GTA6 '+cat+' 공략','게임 속 '+cat+' 위치, 준비물, 챕터별 획득 조건과 시한을 살펴보세요.',(key==='vehicles'?list([anchor('conditional','조건별 획득 공략'),anchor('customs','특수 튜닝과 개조 범위'),anchor('restoration','폐차·방치 차량 복원'),anchor('boats','카약·보트·선박'),anchor('screen-cars','작품 속 유명 차량 도감'),anchor('racing-guide','레이싱 추천 차량과 튜닝'),anchor('drift','후토 드리프트 연습'),anchor('towing','방치 차량 견인과 등록'),anchor('bugs-vehicles','차량 획득과 트렁크 글리치')]):key==='outfits'?list([anchor('street-looks','루시아와 제이슨 코디 5종'),anchor('tactical','제이슨 전술 복장과 장비 조합'),anchor('bugs-outfits','전술 헤드셋 저장 글리치')]):'')+guides(D.guides.filter(g=>g.cat===cat||key==='outfits'&&g.wear||key==='vehicles'&&g.ride)))
 }
 D.field.chapters.forEach((ch,i)=>set('chapter-'+(i+1),'GTA6 '+(i+1)+'챕터 해금과 한정 보상','다음 챕터 전 챙길 의상, 매장과 놓치기 쉬운 미션을 확인하세요.',ch.map(t=>'<h2>'+esc(t.title)+'</h2>'+ChapterArt.card(t)+para(t.when)+para(t.note)+list((t.links||[]).filter(id=>items.has(id)).map(id=>anchor(id)))).join('')+list(chapters)))
 const notes=rows=>rows.map(n=>{
  const title=n.article?anchor(n.article,n.title):items.has(n.guide)?anchor(n.guide,n.title):
   n.guide?.startsWith('map-')?focus(n.guide)+esc(n.title)+'</a>':esc(n.title)
  const clip=n.reel?'<p><a href="https://www.instagram.com/reel/'+esc(n.reel)+'/" target="_blank" rel="noopener noreferrer">'+esc(n.reelTitle)+' 영상 보기</a></p>':''
  return '<h2>'+title+'</h2>'+para(joinLabels([n.status,n.platform,n.date]))+para(n.text||n.summary)+para(n.detail||n.followUp)+clip
 }).join('')
 set('tips','GTA6 꿀팁 모음','조작, 아이템 저장과 활동에 유용한 팁을 확인하세요.',notes(GUIDE_NOTES.tips))
 set('easter-eggs','GTA6 이스터에그 위치','숨겨진 사건과 탐색 장소를 살펴보세요.',notes(GUIDE_NOTES.eggs))
 const reportLink=g=>{
  const section=Object.keys(news.sections).find(k=>news.sections[k]===g.topic)
  return '<a href="'+esc(href('bugs-'+section)+'?glitch='+g.id)+'">'+esc(g.title)+'</a>'
 }
 set('bugs','GTA6 버그와 글리치 확인 현황','이용자 제보와 실제 패치 내용을 구분해 확인하세요.',
  list(Object.entries(news.sections).map(([key,name])=>anchor('bugs-'+key,name+' 글리치')))+
  list(news.glitches.map(g=>reportLink(g)+' · '+esc(g.status)))+notes(news.issues))
 const reports=topic=>news.glitches.filter(g=>g.topic===topic).map(g=>{
  const video=(url,by)=>'<p>'+esc(by)+' <a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">영상 보기 ↗</a></p>'
  const clips=(g.clip?video('https://www.instagram.com/reel/'+g.clip.reel+'/','@'+g.clip.account):'')+
   (g.youtube?video('https://www.youtube.com/watch?v='+g.youtube.id+(g.youtube.start?'&t='+g.youtube.start+'s':''),joinLabels([g.youtube.channel,g.youtube.title])):'')
  return '<h2>'+esc(g.title)+'</h2>'+para(joinLabels([g.status,g.platform,g.when]))+para(g.text)+para(g.detail)+ctx.window.GuidePhotos.report(g)+
   (g.steps?'<ol>'+g.steps.map(([title,text])=>'<li><strong>'+esc(title)+'</strong>'+para(text)+'</li>').join('')+'</ol>':'')+
   (g.guide?anchor(g.guide,g.guideLabel):'')+(g.article?' '+anchor(g.article,g.articleLabel):'')+
   (g.related?' '+reportLink(news.glitches.find(t=>t.id===g.related)):'')+
   (g.nearby?'<h3>'+esc(g.nearbyLabel||'관련 위치')+'</h3>'+para(g.nearbyNote)+list(g.nearby.map(([id,label])=>anchor('map-'+id,label))):'')+
   (clips?'<h3>도움이 될 만한 영상</h3>'+clips:'')
 }).join('')
 set('bugs-money','GTA6 돈 복사 버그가 패치됐나요?','솔턴 보트 트레일러 위치와 가방을 놓는 자세, 야스마니 판매 금액을 확인하세요. 핫도그 가판대와 삼각 난간, 타워크레인, 동료를 이용한 방법도 제보와 패치 기록으로 구분했어요.',reports('돈 복사'))
 const meet=news.glitches.find(g=>g.topic==='차량 획득'&&g.id==='car-meet')
 assert(meet?.clip?.account==='dynastygamingtv'&&meet.clip.reel==='Dgky2SwTKUG'&&new Set(meet.nearby.map(([id])=>id)).size===6,'카 미트 제보 원문과 위치 확인')
 set('bugs-vehicles','GTA6 차량 글리치 · 맘바 GT, 인퍼너스와 펜트하우스 조루쏘','바이스 바이닐 전시차와 라 펄 주유소 트레일러 위치, 지게차 사용법, 등록 사례와 밴 트렁크 이식 조건을 확인하세요. 패치에 따라 결과가 달라질 수 있어요.',anchor('customs','특수 튜닝과 글리치 차량 비교')+reports('차량 획득'))
 set('bugs-physics','GTA6 이동·물리 글리치','킥보드 슈퍼점프, 밴과 픽업트럭 벽 통과 등 플레이어가 제보한 현상과 주의점을 확인하세요.',reports('이동·물리'))
 set('bugs-progress','GTA6 관계·도전 글리치 · 애정도와 드론 경주','라 펄과 햄릿의 애정도 제보, 탑 펀 드론 경주와 스턴트 점프의 위치와 주의점을 살펴보세요.',reports('관계·도전'))
 set('bugs-outfits','GTA6 의상·장비 글리치와 NPC 외형 교체 사례','주인공 외형 변경 시연에서 확인된 내용과 주의점, 3챕터 조종사 헤드셋 저장 방법과 게임 종료 시 필드 펠터가 사라진다는 제보를 확인하세요.',Customs.npc+reports('의상·장비'))
 const holiday=runInContext(readFileSync('bulletins.js','utf8')+'\nBulletins.holiday',ctx,{filename:'bulletins.js'})
 assert(atlasById.has('waink-curiosity-031')&&paths.get('car-leonida-man-26')==='/vehicles/car-leonida-man-26','크리스마스 하우스와 보트 경로')
 set('updates','GTA6 업데이트 소식 · 크리스마스 미션과 눈 영상 사실 확인','산타 미션 보상과 바이스 시티 설경의 출처, 키 렌토 크리스마스 하우스 위치와 PS5·Xbox 공식 패치 내역을 확인하세요.',holiday.html()+notes(news.patches))
 const tables=Array.from(ranks.views.values())
 assert.equal(tables.length,14)
 for(const type of ['car','bike']){
  for(const [key,field] of Object.entries({speed:'speed',offroad:'offroadRating',strength:'strength'})){
   const stock=ranks.view(type,'stock',key),full=ranks.view(type,'full',key)
   assert.equal(stock.rows.length,stock.total)
   for(const {v,score} of stock.rows){
    const model=D.vehicles.models[D.vehicles.index[v.guide]]
    assert.equal(score,model.stock[field],v.en)
    const row=full.bySlug.get(v.slug)
    const values=(key==='speed'?['road']:key==='offroad'?['offroad']:['road','offroad'])
     .map(slot=>model[slot]).filter(b=>b?.estimated===false&&!b.performanceOnly&&Number.isFinite(b[field]))
    if(!values.length){assert(!row,v.en+' 미확인 풀튜닝');continue}
    assert.equal(row?.score,Math.max(...values.map(b=>b[field])),v.en+' '+key)
    assert.equal(row.base,score)
    assert.equal(model.tuningSlug,v.slug)
    assert(row.build.parts.length&&row.build.parts.every(p=>tuning.names[p]),v.en+' 순위 부품')
   }
   console.log(full.title,full.rows.length+'/'+full.total+'종')
  }
 }
 for(const table of tables){
  const {code,title,rows,key,mode}=table
  assert(rows.length&&rows.length===table.bySlug.size,code)
  rows.forEach((row,i)=>{
   const prev=rows[i-1]
   assert(!prev||prev.score>=row.score,code)
   assert.equal(row.place,prev?.score===row.score?prev.place:i+1,code)
   assert.equal(row.tied,prev?.score===row.score||rows[i+1]?.score===row.score,code)
  })
  const top=rows.slice(0,12).map(({v,place,tied,score,slot,base,build})=>
   (tied?'공동 ':'')+place+'위 '+anchor(v.guide,v.model)+' · '+ranks.format(key,score)+
   (slot?' (순정 '+ranks.format(key,base)+') · <a rel="noreferrer" href="'+esc(build.url)+'">'+ranks.slots[slot]+' 부품</a>':''))
  const links=tables.filter(t=>t.code!==code).map(t=>anchor(t.code,t.title))
  const lead=rows[0].v.model+' '+ranks.format(key,rows[0].score)+(rows[0].tied?' 공동':'')+' 1위'
  set(code,'GTA6 '+title,ranks.intro(table)+' '+lead+' · 차종별 순정과 풀튜닝 성능을 비교하세요.',
   list(top)+(code==='rankings-car-speed-full'?anchor(fr36.id,'순위 외 · FR36 드래그 키트 9.9'):'')+'<h2>차종별 순위</h2>'+list(links)+anchor('garage','차량별 튜닝 세팅'))
 }
 for(const p of Learn.pages)set(p.id,p.title,p.description,(p.staticHTML?.()||p.html).replace(/href="#([a-z0-9_.-]+)"/gi,(_,id)=>'href="'+href(id)+'"'))
 // Keep visual instructions intact in both generated and in-app guides.
 const photos=ctx.window.GuidePhotos
 const trackerCards=photos.trackerCheck(items.get('g-advanced-tracker'))
 assert.equal((trackerCards.match(/data-guide-photo/g)||[]).length,2,'고급 추적기 해금 전후 지도')
 assert(trackerCards.includes('before-standard-trackers.webp')&&trackerCards.includes('after-tracked-vehicles.webp'))
 const plus=Learn.pages.find(p=>p.id==='gta-plus')
 assert.equal(paths.get(plus.id),'/guide/gta-plus')
 const rewardCar=items.get('ride-annis-venturas-blvd-elegy-90')
 assert(plus.html.includes('href="#'+rewardCar.id+'"')&&plus.html.includes('/map?focus=map-garage-019'))
 for(const [i,pin] of [[1,'garage-019'],[2,rewardCar.mapId]]){
  assert.equal(rewardCar.pics[i][1],photos.atlas(pin))
  assert(plus.html.includes('src="'+photos.atlas(pin)+'"'),pin+' GTA+ 현장 사진')
 }
 const looks=Learn.pages.find(p=>p.id==='street-looks').html
 const products=Array.from(looks.matchAll(/class="gp-image gp-product"[^>]+href="([^"]+)"[^>]+aria-label="([^ ]+) · [^"]+"[\s\S]*?data-out-pin="map-([^"]+)"/g))
 assert.equal(products.length,19,'코디별 품목 사진과 지도')
 for(const [,photo,who,pin] of products){
  const shop=wear.shops.find(s=>(s.mapIds||[s.mapId]).includes(pin))
  assert(wear.items.some(i=>[who,'공통'].includes(i.who)&&i.shops.includes(shop?.id)&&
   (i.image===photo||i.variants?.some(v=>v.image===photo))),who+' 의상과 판매처 '+photo+' '+pin)
 }
 const conditional=Learn.pages.find(p=>p.id==='conditional')
 for(const id of conditional.related){
  const car=items.get(id)
  assert(car?.pics[car.conditionCover??0]?.[1],id+' 조건별 대표 사진')
  assert(conditional.html.includes('#'+id+'"'),id+' 조건별 상세 연결')
 }
 const studio=Learn.pages.find(p=>p.id==='photo-studio')
 assert.equal((studio.html.match(/data-studio-pick=/g)||[]).length,4,'포토 스튜디오 비교 단계')
 const tactical=Learn.pages.find(p=>p.id==='tactical').html
 assert.equal((tactical.match(/data-fit-jump=/g)||[]).length,D.tactical.length)
 assert.equal((tactical.match(/class="gp-rack"/g)||[]).length,5)
 for(const p of Learn.pages){
  if(!p.html?.includes('data-guide-photo'))continue
  assert(!p.html.match(/(?:href|src)="[^"]*(?:undefined|null)"/),p.id+' 사진 주소')
 }
 const radio=Learn.pages.find(p=>p.id==='radio')
 assert.equal(paths.get(radio.id),'/tips/radio')
 assert(radio.html.includes('href="https://www.rockstargames.com/VI/music"'))
 for(const path of ['justice.lnk.to/startingfromzero','justice.lnk.to/gtaoriginalscoredigital','gtavi-thealbum.lnk.to/deluxeedition'])
  assert(radio.html.includes('href="https://'+path+'"'),path)
 for(const [,id] of radio.html.matchAll(/href="#([^"]+)"/g))assert(paths.has(id),'라디오 연결 '+id)
 const ratings=Learn.pages.find(p=>p.id==='vehicle-ratings')
 assert.equal(paths.get(ratings.id),'/tips/vehicle-ratings')
 assert(!ratings.html.includes('instagram.com'))
 assert(ratings.html.includes(photos.covers[ratings.id]))
 assert.match(ratings.html,/878.*588.*쇼어라인.*점수 충족.*레드 캐니언 런.*98점 초과/s)
 for(const [,id] of ratings.html.matchAll(/href="#([^"]+)"/g))assert(paths.has(id),'차량 레이팅 연결 '+id)
 const fleeca=Learn.pages.find(p=>p.id==='fleeca-vcia')
 assert.equal(paths.get(fleeca.id),'/tips/fleeca-vcia')
 const fleecaShots=[...fleeca.html.matchAll(/<img src="(photos\/fleeca-[^"]+)"/g)].map(m=>m[1])
 assert.deepEqual(fleecaShots,['arrival','pc','small','vault','cargo','incognito'].map(key=>'photos/fleeca-'+key+'-v2.jpg'))
 assert(fleecaShots.every(src=>fieldPhotos.includes(src))&&photos.covers['fleeca-vcia']===fleecaShots[2])
 assert(fleeca.html.includes('@1-UPGaming'))
 assert(fleeca.html.includes('/map?focus=map-bank-019')&&fleeca.html.includes('https://www.youtube.com/shorts/PMQAaKkHpxQ'))
 for(const [,id] of fleeca.html.matchAll(/href="#([^"]+)"/g))assert(paths.has(id),'공항 플리카 연결 '+id)
 for(const id of ['fleeca-vcia','vehicle-ratings','radio','photo-studio','conditional','tactical','street-looks','hunt-guide','hunt-areas','boats','ps5-video','sights','aim','racing-guide','drift','towing','restoration']){
  assert(photos.covers[id],id+' 꿀팁 대표 사진')
 }
 for(const id of ['sights','hunt-areas']){
  const html=Learn.pages.find(p=>p.id===id).html
  assert.equal((html.match(/class="gp-shot"/g)||[]).length,8,id+' 장소별 사진')
 }
 let indexed=[]
 for(const [id,path] of paths){
  assert(/^\/[a-zA-Z0-9_./-]*$/.test(path)&&!path.includes('..'))
  const g=items.get(id)
  let {title,description,body}=meta.get(id)||{}
  const scene={customs:{src:domain+'/photos/company-comet-88.jpg'},guide:world.stills.find(item=>item.src.includes('/Jason_and_Lucia_19.')),world:world.stills[0],
   'fleeca-vcia':{src:domain+'/'+photos.covers['fleeca-vcia']},
   'vehicle-ratings':{src:domain+'/'+photos.covers['vehicle-ratings']},radio:{src:photos.covers.radio},
   'gta-plus':{src:photos.covers['gta-plus']},
   tactical:world.videos[1],'street-looks':world.stills[0],aim:world.stills[5],conditional:{src:photos.covers.conditional},'photo-studio':{src:photos.covers['photo-studio']},'racing-guide':{src:photos.covers['racing-guide']},drift:{src:ctx.window.GuidePhotos.covers.drift},towing:{src:ctx.window.GuidePhotos.covers.towing},restoration:{src:domain+'/'+photos.covers.restoration},
   boats:world.regions.find(r=>r.url.endsWith('/leonida-keys')),sights:{src:domain+'/photos/sunset-flight.jpg'},
   'hunt-areas':{src:domain+'/photos/hunt-bear.jpg'},'ps5-video':world.regions[0],
   'hunt-guide':world.regions.find(r=>r.url.endsWith('/kalaga')),join:{src:domain+'/'+joinPage.photo},
   'world-regions':world.regions[1],'world-characters':world.characters[1],'world-relations':world.stills[0],'world-videos':world.videos[0],'world-vice-city':world.regions[0]}[id]
  let image=scene?.src?.replace('imwidth=960','imwidth=1280')||domain+'/icon180.png'
  if(id.startsWith('world-person-'))image=people.get(id.slice(13)).src
  if(g){
   const where=joinLabels([g.chapter&&g.chapter+'챕터',g.who,g.region,g.place])
   const gate=D.timing[id]||{}
   const prices=VEHICLE_PRICES[id],scan=scans.get(g)
   const cost=prices?joinLabels([['등록비',prices.registration],['미등록 판매가',prices.sale]].filter(([,v])=>Number.isFinite(v)).map(([n,v])=>n+' $'+v.toLocaleString('en-US')+(n==='미등록 판매가'&&prices.saleMax?'~$'+prices.saleMax.toLocaleString('en-US'):''))):''
   title='GTA6 '+g.title+' · '+(g.unknown?'위치와 보상 확인 현황':g.cat+' 공략')
   description=g.summary||joinLabels([where,g.reward||g.mission,g.unknown?'보상 미확인':g.note||gate.hint||g.steps?.[0]])
   body=para(g.summary)+para(where)+para(g.en)+para(g.mission)+para(g.reward)+para(cost)+para(scan&&'위치 추적기 · '+scan.value+' — '+scan.detail)+para(scans.priceNote(prices,scan))+para(gate.hint)
   body+=photos.trackerCheck(g)
   for(const [key,label] of Object.entries(gateNames)){
    if(gate[key]?.length)body+='<h2>'+label+'</h2>'+list(gate[key].map(k=>anchor(k)))
   }
   body+=ctx.window.GuidePhotos.markings(g)
   if((g.reel||g.stepPhotos)&&g.routeLabels&&(!g.youtube||g.youtube.full))body+='<h2>공략 지도</h2>'+list([id,...g.route.map(t=>'map-'+t)].map((pin,i)=>focus(pin)+esc(g.routeLabels[i])+'</a>'))
   if(g.steps?.length)body+='<h2>진행 순서</h2><ol>'+g.steps.map((t,i)=>'<li>'+esc(t)+ctx.window.GuidePhotos.step(g,i)+'</li>').join('')+'</ol>'
   const real=ctx.window.RealCars.labels(D.vehicles.models[D.vehicles.index[id]])
   if(real)body+=para('닮은 실차 · '+real)
   body+=photos.fieldRecord(g)+para(g.note)+Customs.panel(id,false)
   if(Customs.lookup.has(id)||id==='story-company-cars')body+=anchor('customs','’88 코메트 RWB와 특수 튜닝 비교')
   body+=settingsFor(id)+ctx.window.ScreenCars.planHTML(id,false)
   if(['story-veteran-hunted','story-brets-hunting-decks','outfit-bret-camo','car-all-terrain-2'].includes(id))body+=' '+anchor('hunt-guide','사냥감 판매가와 브렛 수거')
   if(conditional.related.has(id))body+=' '+anchor('conditional','조건별 이동수단 획득 공략')
   if(id===rewardCar.id||id==='story-car-service')body+=' '+anchor('gta-plus','GTA+ 한 달 무료 대상과 엘레지 받는 법')
   if(ctx.window.RestorationBook.related.has(id))body+=' '+anchor('restoration','폐차·방치 차량 복원')
   if(towing.related.has(id))body+=' '+anchor('towing','방치 차량 견인과 등록')
   if(ctx.window.RaceGuide.related.has(id))body+=' '+anchor('racing-guide','레이싱 추천 차량과 튜닝')
   if(ctx.window.ScreenCars.entries.has(id))body+=anchor('screen-cars','작품 속 유명 차량 도감')
   if(id==='ride-karin-futo'||id==='car-street-racer-5')body+=' '+anchor('drift','후토 드리프트 연습')
   body+=ctx.window.GuidePhotos.references(g)
   if(g.youtube){
    const {author,id:clip,chapters,full}=g.youtube
    if(!full&&g.route)body+='<h2>차량과 정비소 지도</h2>'+list([id,...g.route.map(t=>'map-'+t)].map((pin,i)=>focus(pin)+esc(g.routeLabels[i])+'</a>'))
    body+='<h2>도움이 될 만한 영상</h2><a rel="noreferrer" href="https://www.youtube.com/'+(full?'watch?v=':'shorts/')+esc(clip)+'">'+esc(author)+' · 영상 보기</a>'
    if(chapters.length)body+=list(chapters.map(([s,text])=>'<a rel="noreferrer" href="https://www.youtube.com/watch?v='+esc(clip)+'&amp;t='+s+'s">'+esc(text)+'</a>'))
   }
   if(g.post)body+='<p><a href="https://www.instagram.com/p/'+esc(g.post.id)+'/" rel="noreferrer">'+esc(g.post.author)+' · 게시물 보기</a></p>'
   if(g.reel)body+='<h2>도움이 될 만한 영상</h2><p>'+esc(g.reelTitle)+' <a href="https://www.instagram.com/reel/'+esc(g.reel)+'/" rel="noopener noreferrer" target="_blank">영상 보기 ↗</a></p>'
   if(!g.youtube)body+=restore.videoFor(id,!!g.reel)
   if(g.showroom)body+='<h2>법인 차량 선택지</h2>'+list(g.showroom.map(t=>anchor(t.guide)))
   if(g.related?.length)body+='<h2>관련 공략</h2>'+list(g.related.filter(k=>items.has(k)).map(k=>anchor(k)))
   if(StoryPhotos.has(id)){
    body=CastBook.scene(g)+body+CastBook.inStory(g,(key,content)=>anchor(key,people.get(key.slice(13)).name))
    image=StoryPhotos.get(id).src
   }
   let src=D.rewards[id]?.find(t=>!t.external)?.url||g.pics?.[0]?.[1]
   if(/^https:\/\/[^\s"]+\.(jpg|jpeg|webp|png)(\?|$)/i.test(src))image=src
  }
  if(['story-company-cars','ride-pfister-comet-88','vehicles'].includes(id)||ranks.views.has(id))image=domain+'/photos/company-comet-88.jpg'
  if(['ride-progen-emerus','ride-karin-futo','ride-albany-hermes-50'].includes(id))image=domain+'/'+g.pics[0][1]
  if(g?.fieldBuild)image=domain+'/'+g.pics[g.fieldBuild.photos[0]][1]
  assert(title&&description&&body,'게시 데이터 누락 '+id)
  const url=domain+path
  const heading=title
  if(id!=='guide')title+=' | GTA6 KOREA'
  description=Array.from(description).slice(0,155).join('')
  // Keep all direct links usable. Leave retired entries and unverified rewards out of search until confirmed.
  const unlisted=g?.unknown||g?.supersededBy
  if(!unlisted)indexed.push(url)
  let tags='<link rel="canonical" href="'+url+'"><meta name="description" content="'+esc(description)+'">'
  if(id==='guide'){
   // Keep the ownership checks in the static homepage across deployments.
   tags+='<meta name="google-site-verification" content="oCmQ5-TI3oCn_OyOVVoKwZXJvwGaTgkDH9EdT3BBrm4" />'
   tags+='<meta name="naver-site-verification" content="7c456302820ad3203ed01b03baacd6d9bb4a456e" />'
   if(scene){
    const srcset=[640,960,1280,1920].map(w=>esc(image.replace('imwidth=1280','imwidth='+w))+' '+w+'w').join(',')
    tags+='<link rel="preload" as="image" href="'+esc(image)+'" imagesrcset="'+srcset+'" imagesizes="(max-width: 820px) 100vw, (max-width:1500px) 60vw, 900px" fetchpriority="high">'
   }
  }
  if(['guide','join','hunt-guide'].includes(id)){
   const owner=domain+'/#community-owner',site=domain+'/#website'
   const graph=[
    {'@type':'Organization','@id':owner,name:'GTA6 KOREA',url:domain+'/',description:'대한민국 GTA VI 비공식 팬 커뮤니티',logo:domain+'/icon180.png',sameAs:[invites.kakao,invites.discord]},
    {'@type':'WebSite','@id':site,url:domain+'/',name:'GTA6 KOREA',inLanguage:'ko-KR',publisher:{'@id':owner}},
    {'@type':'WebPage','@id':url+'#page',url,name:title,description,inLanguage:'ko-KR',isPartOf:{'@id':site},relatedLink:[invites.kakao,invites.discord]}
   ]
   if(id!=='guide')graph.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'GTA6 KOREA',item:domain+'/'},{'@type':'ListItem',position:2,name:heading,item:url}]})
   tags+='<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')+'</script>'
  }
  if(unlisted)tags+='<meta name="robots" content="noindex,follow">'
  for(const [k,v] of Object.entries({title,description,image,url,type:g?'article':'website',site_name:'GTA6 KOREA',locale:'ko_KR'}))tags+='<meta property="og:'+k+'" content="'+esc(v)+'">'
  tags+='<meta name="twitter:card" content="summary_large_image">'
  const content='<div id="published-content"><div class="published-inner">'+anchor('guide','GTA6 KOREA')+(/<h1[ >]/.test(body)?'':'<h1>'+esc(heading)+'</h1>'+(g?'':para(description)))+body+'<nav>'+common.join(' · ')+'</nav></div></div>'
  const doc=shell.replace('<html lang="ko">','<html lang="ko" data-published>').replace('<head>','<head><base href="/">').replace(/<title>.*?<\/title>/,()=>'<title>'+esc(title)+'</title>').replace(/<meta name="description" content="[^"]*">/,()=>tags).replace('<body>',()=>'<body>'+content)
  const file=join('dist',path==='/'?'index.html':path.slice(1)+'.html')
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,doc)
 }
 // Discord links open the interactive map directly. The target is a client-side state.
 const map=shell.replace('<html lang="ko">','<html lang="ko" data-published>')
  .replace('<head>','<head><base href="/"><meta name="robots" content="noindex,follow">')
  .replace(/<title>.*?<\/title>/,'<title>GTA6 전체 지도 | GTA6 KOREA</title>')
 writeFileSync('dist/map.html',map)
 writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+indexed.map(url=>'<url><loc>'+esc(url)+'</loc></url>').join('\n')+'\n</urlset>\n')
 writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml\n')
 console.log(paths.size+'개 문서 · 사이트맵 '+indexed.length+'개')
}
