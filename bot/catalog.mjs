// Build once from exactly the public snapshot used by the website. Run after checks/build.mjs.
import assert from 'node:assert/strict'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {createContext,runInContext} from 'node:vm'
import {gzipSync} from 'node:zlib'
import {normalize} from './search.mjs'

const read=file=>readFileSync(new URL('../dist/'+file,import.meta.url),'utf8')
const ctx=createContext({window:{}})
for(const file of ['routes',...['base','story','guides','atlas','field','fishing','robberies','vehicles','trackers','real-cars','prices','eggs','timing','hunting','rankings'].map(n=>'data/'+n),'tuning','vehicle-ranks','data/customs','screen-cars','data/world','data/cast','invites','hunting','activities']){
 runInContext(read(file+'.js'),ctx,{filename:file+'.js'})
}
const {D,Activities}=runInContext('({D,Activities})',ctx)
const {VEHICLE_PRICES,ScreenCars,EGG_NAMES}=ctx.window
const domain='https://gta6kr.com'
runInContext(read('data/updates.js'),ctx,{filename:'data/updates.js'})
const news=ctx.window.GTA_UPDATES
const routes=ctx.publicRoutes(D,[])
const hasLocation=g=>Number.isFinite(g.x)&&Number.isFinite(g.y)
const terms=(...words)=>[...new Set(words.flat(2).filter(Boolean).map(normalize))].join(' ')
const pages=new Set()
function metadata(path){
 assert(/^\/[a-zA-Z0-9_./-]+$/.test(path)&&!path.includes('..'),path)
 const page=read(path.slice(1)+'.html')
 const decode=s=>s.replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&')
 const fields=Object.fromEntries([...page.matchAll(/<meta property="og:(title|description|image|url)" content="([^"]*)">/g)].map(([,k,v])=>[k,decode(v)]))
 assert.equal(fields.url,domain+path)
 pages.add(path)
 return fields
}

const trackerData=g=>{
 const scan=ctx.window.VehicleTrackers.get(g)
 const p=VEHICLE_PRICES[g.id]
 const price=p&&{...p,note:ctx.window.VehicleTrackers.priceNote(p,scan)}
 return {price,tracker:scan?.label,trackerDetail:scan?.detail,keywords:scan?.grades.map(t=>t+'추적기')}
}
const guides=[...D.guides,...D.story].filter(g=>!g.supersededBy).map(g=>{
 const {id,title,cat,region,place,chapter,unknown,spoiler}=g
 const path=routes.get(id)
 const meta=metadata(path)
 const {price,tracker,trackerDetail,keywords}=trackerData(g)
 const model=D.vehicles.models[D.vehicles.index[id]]
 const image=!unknown&&meta.image.startsWith('https://')&&meta.image!==domain+'/icon180.png'?meta.image:undefined
 // A new sighting with a video should not outrank the main guide for the whole make.
 const featureAliases=g.youtube&&!g.ride
 const realNames=ctx.window.RealCars.words(model).split(' ')
 const vehicle=cat==='이동수단'||!!g.ride||!!price
 const summary=g.summary||g.mission||g.steps?.[0]||g.reward
 const steps=!spoiler&&!unknown&&Array.isArray(g.steps)?g.steps.filter(s=>typeof s==='string'):undefined
 return {id,title,cat,path,region,place,chapter,tracker,trackerDetail,price,image,summary,steps,hint:D.timing[id]?.hint,
  map:hasLocation(g),vehicle,unknown:unknown||undefined,spoiler:spoiler||undefined,
  key:normalize(title),names:terms(g.en,g.alias,g.aliases,g.reward,model?.model,model?.en,model?.en?.split(' ').slice(1).join(' '),featureAliases&&realNames),
  terms:terms(cat,g.tags,g.areas,g.routeLabels,region,place,keywords,g.giver,g.kind,g.who,model?.type,model?.make,!featureAliases&&realNames,ScreenCars.entries.get(id)?.words,ctx.window.CustomRecords.get(id)?.words,
   chapter&&[chapter+'챕터','챕터'+chapter,chapter+'장'],summary)}
})

// Editorial guides without an individual guide record are indexed by the site's sitemap.
const characters=new Map(ctx.window.GTACast.people.map(p=>['/world/characters/'+p.id,p]))
const topicAliases={
 '/guide/gta-plus':'GTA+ 무료 한달 구독 멤버십 얼티밋 스탠다드 예약 구매 교환 자동 갱신 취소 PS5 Xbox 벤투라스 BLVD 엘레지 차고 크로스타운 혜택',
 '/world/characters':'캐릭터 등장인물 도감 성우 배우',
 '/world/relationships':'인물 관계도 캐릭터 관계도',
 '/bugs/money':'돈복사 돈버그 글리치 루시아 타워크레인 크레인 가방 복사 은닉물 사다리 머니제이 MONEYJAYJAY',
 '/outfits/looks':'의상 옷 코디 루시아 퍼 버킷햇 레깅스 크롭톱 제이슨 검정 폴로 흰 후디 회색 수트 정장 액세서리 구입처',
 '/outfits/tactical':'제이슨 전술 코디 택티컬 복장 군복 전투복 블랙 SWAT 스와트 특공대 사막 전투복 위장복 빅 샷 아이언 앤 오크 헤드셋 펠터 위치',
 '/bugs/outfits':'의상 장비 글리치 복장 저장 제이슨 조종사 헤드셋 파일럿 헤드폰 마이크 펠터 사라짐 NPC 외형 교체 주인공 캐릭터 맨디 파파 오다시티 오대시티 itsAsa',
 '/vehicles/boats':'카약 제트스키 에어보트 낚싯배 스피드보트 요트 화물선 배 종류',
 '/guide/photo-spots':'관광 명소 일출 노을 풍경 야경 스팟 포토스팟 인생샷 사진 찍기',
 '/guide/hunting-areas':'추천 사냥터 사냥 지역 사냥하기 좋은 곳 사냥터 추천',
 '/tips/ps5':'플스5 플스5프로 PS5 Pro DLSS5 4K HDR FPS 60fps PSSR 캡처카드 베이라',
 '/guide/hunting':'사냥터 동물 가격 브렛 사냥감 곰 전설 동물 11종 스냅매틱 비밀 동물 카르키노스 갱단 표범',
 '/rankings':'차량 순위 자동차 순위 최고 속도',
 '/vehicles/customs':'특수 튜닝 커스텀 개조 리버리 와이드바디 포르쉐911RWB RWB 피스터 88코메트 튜닝 글리치 세이브 편집',
 '/vehicles/screen-cars':'영화차 유명 차량 이니셜 D',
 '/tips/racing':'레이싱 추천 차량 경주 튜닝 레이스 서킷 머드 클럽 슈퍼바이크 오프로드 겔혼 랠리크로스 파괴전',
 '/tips/drift':'드리프트 오버스티어 언더스티어',
 '/tips/fleeca-vcia':'플리카 공항 은행 강도 금고 털기 금고 터는 법 금고 비밀번호 번호 보안실 PC 마킹 지폐 수송차 VCIA Fleeca Bank',
 '/tips/vehicle-ratings':'차량 아래 숫자 자동차 밑에 숫자 이동수단 산 모양 도로 아이콘 레이팅 점수 등급 의미 뜻 오프로드 아스팔트 레이스 참가 조건',
 '/tips/radio':'라디오 추천 순위 선곡 방송국 노래 듣기 음악 플레이리스트 미리듣기 지수 earthquake 플래시 FM 이모션 radio Flash FM Emotion 98.3 Vice City FM VCRR',
 '/tips/photo-studio':'포토 스튜디오 포토모드 사진 편집 카메라 조리개 조명 초점 색 보정 비네트 비네팅 저장',
 '/vehicles/conditional':'스랙스 조건부 이동수단 숨겨진 차량 획득법 단서 차고 암호 스턴트 보상 와이먼 복원',
 '/tips/aim':'총 조준 컨트롤러',
 '/vehicles/restoration':'폐차 방치 차량 복원 버려진 차 헤르메스 닥 허드슨 크레인 견인 수리 등록',
 '/tips/towing':'견인차 버려진 차 방치차량',
 '/community/join':'디스코드 카카오톡 오픈채팅'
}
for(const [section,topic] of Object.entries(news.sections)){
 const path='/bugs/'+section
 // Keep the outfit guide first for general searches such as SWAT.
 if(path==='/bugs/outfits')continue
 const reports=news.glitches.filter(g=>g.topic===topic)
 topicAliases[path]=[topicAliases[path],topic,...reports.map(g=>g.title+' '+g.terms)].join(' ')
}
// Only curated articles. Skip page navigation, messages, site accounts and embeds.
function articleSteps(path){
 if(!topicAliases[path]&&path!=='/money')return
 const html=read(path.slice(1)+'.html').split('</h1>')[1]?.split('</article>')[0]||''
 return [...html.matchAll(/<p(?: [^>]*)?>([^]*?)<\/p>/g)].map(([,line])=>
  line.replace(/<[^>]*>/g,' ').replace(/&(?:nbsp|amp|quot|#39);/g,' ').replace(/\s+/g,' ').trim()
 ).filter(line=>line.length>=20&&line.length<400&&!/https?:|@|<script|\{/.test(line)).slice(0,20)
}
for(const [,path] of read('sitemap.xml').matchAll(/<loc>https:\/\/gta6kr\.com(\/[^<]*)<\/loc>/g)){
 if(path==='/'||path==='/map'||pages.has(path))continue
 const meta=metadata(path)
 const title=meta.title.replace(/^GTA6 /,'').replace(/ \| GTA6 KOREA$/,'')
 const cast=characters.get(path)
 // Separate name tokens so that Moses Watkins cannot turn up under SWAT.
 const character=cast?{cat:'등장인물',image:meta.image,key:normalize(cast.name),
  names:terms(...[cast.en,cast.actor,cast.name].filter(Boolean).flatMap(v=>v.split(/\s+/))),
  terms:terms(cast.intro,cast.actor,cast.role,cast.aliases.split(/\s+/))}:{}
 guides.push({id:'page-'+path.slice(1).replaceAll('/','-'),path,title,cat:'길잡이',topic:true,
  summary:meta.description,steps:articleSteps(path),key:normalize(title),terms:terms(meta.description,topicAliases[path]),...character})
}

const pinAliases={
 'police-station':'경찰서','pay-n-spray':'페이 앤 스프레이','vehicle-mod-shop':'튜닝샵',
 'gas-station':'주유소','tattoo':'타투샵','haircut':'미용실','ammu-nation':'총포상',
 'fire-station':'소방서','bank':'은행','atm':'ATM','car-wash':'세차장','ev-charger':'충전소','vehicle-rental':'렌터카',
 'car-dealership':'자동차 전시장','garage':'차고','hospital':'병원','gym':'헬스장'
}
const pinKeywords={
 'pay-n-spray':'정비소 도색','vehicle-mod-shop':'개조 정비소 튜닝숍',haircut:'이발소',
 'ammu-nation':'무기 상점 총기 매장 총샵 아뮤네이션',gym:'체육관 피트니스'
}
const regions=new Map(D.districts.map(d=>[d.ko,d.name]))
const pins=[]
for(const [mid,key,x,y,en,region,,type,edition] of [...D.atlas,...D.fishing.extra,...Activities.extra]){
 if(Object.hasOwn(D.field.retiredPins,mid))continue
 const g=Activities.decorate({mid,x,y,region,tags:[],title:D.groups[key],localName:EGG_NAMES[mid]||D.field.places[mid]})
 if(!hasLocation(g))continue
 const id='map-'+mid
 const model=D.vehicles.models[D.vehicles.index[id]]
 const {price,tracker,trackerDetail,keywords}=trackerData({id,mid,key})
 const kind=mid.replace(/-\d+$/,'')
 const alias=pinAliases[kind]
 const title=g.localName||model?.model||en
 pins.push({id,title,path:'/map?focus='+id,pin:true,map:true,cat:g.title||'지도',region:g.region,summary:g.activity?.hint,
  edition:edition==='ultimate'?'얼티밋 에디션':edition==='vintage'?'빈티지 바이스 시티 팩':undefined,price,tracker,trackerDetail,
  key:normalize(title),names:terms(title!==en&&en,alias,alias&&g.region+alias,key==='fishing'&&'낚시터'),terms:terms(g.title,g.region,regions.get(g.region),keywords,type,pinKeywords[kind],g.tags,ctx.window.RealCars.words(model).split(' '))})
}

const rows=[...guides,...pins]
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length,'Discord 검색 ID 중복')
for(const row of rows)assert(row.title&&row.path&&/^[a-zA-Z0-9_.-]{1,100}$/.test(row.id),row.id)
const json=JSON.stringify({guides,pins})
const out=new URL('generated/',import.meta.url)
mkdirSync(out,{recursive:true})
writeFileSync(new URL('catalog.json',out),json)
console.log('Discord 검색 · 공략',D.guides.filter(g=>!g.supersededBy).length,'스토리',D.story.length,'길잡이',guides.filter(r=>r.topic).length,
 '차량 공략',guides.filter(r=>r.vehicle).length,'지도 지점',pins.length,'gzip',gzipSync(json).length,'bytes')
