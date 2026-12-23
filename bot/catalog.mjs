// Build once from exactly the public snapshot used by the website. Run after checks/build.mjs.
import assert from 'node:assert/strict'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {createContext,runInContext} from 'node:vm'
import {gzipSync} from 'node:zlib'
import {normalize} from './search.mjs'

const read=file=>readFileSync(new URL('../dist/'+file,import.meta.url),'utf8')
const ctx=createContext({window:{}})
for(const file of ['routes',...['base','story','guides','atlas','field','fishing','robberies','vehicles','prices','eggs','timing','hunting'].map(n=>'data/'+n),'screen-cars','invites','hunting','activities']){
 runInContext(read(file+'.js'),ctx,{filename:file+'.js'})
}
const {D,Activities}=runInContext('({D,Activities})',ctx)
const {VEHICLE_PRICES,ScreenCars,EGG_NAMES}=ctx.window
const domain='https://gta6kr.com'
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

const guides=[...D.guides,...D.story].map(g=>{
 const {id,title,cat,region,place,chapter,tracker,unknown,spoiler}=g
 const path=routes.get(id)
 const meta=metadata(path)
 const price=VEHICLE_PRICES[id]
 const model=D.vehicles.models[D.vehicles.index[id]]
 const image=!unknown&&meta.image.startsWith('https://')&&meta.image!==domain+'/icon180.png'?meta.image:undefined
 const vehicle=cat==='이동수단'||!!g.ride||!!price
 const summary=g.summary||g.mission||g.steps?.[0]||g.reward
 return {id,title,cat,path,region,place,chapter,tracker,price,image,summary,hint:D.timing[id]?.hint,
  map:hasLocation(g),vehicle,unknown:unknown||undefined,spoiler:spoiler||undefined,
  key:normalize(title),names:terms(g.en,g.alias,g.aliases,g.reward,model?.model,model?.en,model?.en?.split(' ').slice(1).join(' ')),
  terms:terms(cat,g.tags,g.areas,g.routeLabels,region,place,tracker,g.giver,g.kind,g.who,model?.type,model?.make,ScreenCars.entries.get(id)?.words,
   chapter&&[chapter+'챕터','챕터'+chapter,chapter+'장'],summary)}
})

// Editorial guides without an individual guide record are indexed by the site's sitemap.
const topicAliases={
 '/guide/hunting':'사냥터 동물 가격 브렛 사냥감 곰',
 '/rankings':'차량 순위 자동차 순위 최고 속도',
 '/vehicles/screen-cars':'영화차 유명 차량 이니셜 D',
 '/tips/drift':'드리프트 오버스티어 언더스티어',
 '/tips/aim':'총 조준 컨트롤러',
 '/tips/towing':'견인차 버려진 차 방치차량',
 '/community/join':'디스코드 카카오톡 오픈채팅'
}
for(const [,path] of read('sitemap.xml').matchAll(/<loc>https:\/\/gta6kr\.com(\/[^<]*)<\/loc>/g)){
 if(path==='/'||path==='/map'||pages.has(path))continue
 const meta=metadata(path)
 const title=meta.title.replace(/^GTA6 /,'').replace(/ \| GTA6 KOREA$/,'')
 guides.push({id:'page-'+path.slice(1).replaceAll('/','-'),path,title,cat:'길잡이',topic:true,
  summary:meta.description,key:normalize(title),terms:terms(meta.description,topicAliases[path])})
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
 const g=Activities.decorate({mid,x,y,region,tags:[],title:D.groups[key],localName:EGG_NAMES[mid]||D.field.places[mid]})
 if(!hasLocation(g))continue
 const id='map-'+mid
 const model=D.vehicles.models[D.vehicles.index[id]]
 const kind=mid.replace(/-\d+$/,'')
 const alias=pinAliases[kind]
 const title=g.localName||model?.model||en
 pins.push({id,title,path:'/map?focus='+id,pin:true,map:true,cat:g.title||'지도',region:g.region,summary:g.activity?.hint,
  edition:edition==='ultimate'?'얼티밋 에디션':edition==='vintage'?'빈티지 바이스 시티 팩':undefined,price:VEHICLE_PRICES[id],
  key:normalize(title),names:terms(title!==en&&en,alias,alias&&g.region+alias,key==='fishing'&&'낚시터'),terms:terms(g.title,g.region,regions.get(g.region),type,pinKeywords[kind],g.tags)})
}

const rows=[...guides,...pins]
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length,'Discord 검색 ID 중복')
for(const row of rows)assert(row.title&&row.path&&/^[a-zA-Z0-9_.-]{1,100}$/.test(row.id),row.id)
const json=JSON.stringify({guides,pins})
const out=new URL('generated/',import.meta.url)
mkdirSync(out,{recursive:true})
writeFileSync(new URL('catalog.json',out),json)
console.log('Discord 검색 · 공략',D.guides.length,'스토리',D.story.length,'길잡이',guides.filter(r=>r.topic).length,
 '차량 공략',guides.filter(r=>r.vehicle).length,'지도 지점',pins.length,'gzip',gzipSync(json).length,'bytes')
