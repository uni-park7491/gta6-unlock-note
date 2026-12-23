import {normalize,search} from './search.mjs'

// Keep every unfamiliar word. A failed lookup must not turn into a guess from a
// single common word like "위치" or "가격".
const stop=new Set(('지금 아직 현재 혹시 좀 제발 왜 안 못 어떻게 어떤 어케 어떡해 할 수 하는 찾는 얻는 구하는 사는 법 방법 조건 공략 팁 곳 가능한가요 가능해 가능 하나요 해줘 해주세요 할까 하는법 얻는법 구할 찾을 들어왔는데 '+
 '잘 잘하는 잘하는법 잘하려면 하려면 타려면 타는 타고 타는법 타고싶어 타볼 타려는데 싶은데 가면 가야하나요 알려줄래요 건가요 거야').split(' '))
const question=/^(?:어디(?:서|로|에|야|인가요|있어|있나요)?|(?:얼마|뭐)(?:야|예요|에요|인가요|지|임)?|(?:알려|보여|찾아)(?:줘|주세요|줄래))$/
const verb=/^(?:안)?(?:되|돼|있|얻|구하|구해|해|찾|가|받|풀|팔|패치됐|막혔|막힌)(?:요|나요|어|아|어요|지|죠|냐|나|야|면|을|을까|는지|야해|야돼|는데요?|는거야|고싶어|건가요|거야)?$/
const ask=/^(?:등록비(?:용)?|등록|가격|판매가?|판매가격|시세|비용|위치|지도|장소|해제|해금|제거|획득|얻기|구하기|안됨|됨)$/
const facility=/(?:경찰서|소방서|헬스장|체육관|낚시터|정비소|미용실|타투샵|주유소|총포상|병원|세차장|paynspray)$/
const usable=r=>r&&!r.unknown&&!r.spoiler&&typeof r.title==='string'&&typeof r.path==='string'&&r.path.length<=160&&
 /^\/(?:[\w-]+(?:\/[\w-]+)*|map\?focus=[\w-]+)$/.test(r.path)

// Normalize before extracting intent as well as before searching the index.
export const questionText=value=>value.replace(/[\u200b-\u200d\u2060\ufeff]/gu,'').normalize('NFC').trim()
export function questionContext(catalog,query){
 if(typeof query!=='string'||query.length>300||/@|:\/\/|[<>]/.test(query))return []
 query=questionText(query)
 const words=query.toLowerCase().replace(/\bgta\s*(?:6|vi)?\b/g,' ')
  .replace(/챕터\s*(\d+)|(\d+)\s*(?:챕터|장)/g,(_,a,b)=>(a||b)+'챕터')
  .replace(/저장법/g,'저장')
  .replace(/(?:등록|해제|해금|추천|저장|획득|구매)(?=하나요|해|할까|하는|하려면)/g,'$& ')
  .split(/[^가-힣a-z0-9]+/).filter(w=>w&&!stop.has(w))
  .map(w=>w.replace(/^(.{2,}?)(?:에서|인데요?|이랑|한테|으로|까지|은|는|을|를|이|가|의|에|도|좀)$/,'$1'))
  .map(w=>w.replace(/^(.{2,}?)(?:위치|가격|등록비|판매가|얼마야|어디서|어디야)$/,'$1'))
  .filter(w=>!stop.has(w)&&!question.test(w)&&!verb.test(w))
 const subject=words.filter(w=>!ask.test(w)&&!/^\d+챕터$/.test(w))
 const text=(subject.length?subject:words.filter(w=>!ask.test(w))).join(' ')
 // Income advice is distinct from the duplication glitch. Only accept a
 // complete income question, never a partial match like "돈 복사".
 if(/^(?:초보자?|뉴비|초반)?돈[을은이]?(?:빨리|쉽게|많이)?(?:버는법?|벌|벌기|벌지|벌까|벌어(?:요|야)?|버나요|벌수|벌려면|벌어야하나요|벌면)$/.test(text.replaceAll(' ','')))
  return search(catalog,'공략','돈 버는 법',1).filter(usable)
 const key=normalize(text)
 if(key.length<2||key.length>100||/^(?:\d+|안녕(?:하세요)?|제이슨|루시아)$/.test(key))return []
 const map=facility.test(key)
 const lookup=q=>search(catalog,map?'지도':'공략',q,8).filter(usable)
 const withIntent=words.filter(w=>!/^\d+챕터$/.test(w)).join(' ')
 let rows=withIntent&&withIntent!==text?lookup(withIntent):[]
 if(!rows.length)rows=lookup(text)
 if(!map&&!rows.length)rows=search(catalog,'지도',text,3).filter(usable)
 if(!rows.length)return []
 if(rows[0].pin)return rows.filter(r=>r.pin).slice(0,3)

 const pricing=/가격|얼마|등록비|판매가|시세/.test(query)
 const vehicle=pricing&&rows.find(r=>r.vehicle&&r.price&&(r.key.includes(key)||r.names?.includes(key)))
 const first=vehicle||rows[0]
 // Do not mix a stock model's prices with a named variant or container reward.
 if(first.vehicle){
  const driving=!pricing&&key.includes('드리프트')&&rows.find(r=>r.path==='/tips/drift')
  if(driving)return [driving,first]
  if(first.tracker?.includes('고급')&&/등록|추적기|해제|판매/.test(query)){
   const condition=search(catalog,'공략','고급 추적기',3).find(r=>usable(r)&&!r.vehicle&&r.key.includes(normalize('고급 추적기')))
   if(condition)return [first,condition]
  }
  return [first]
 }
 if(!first.topic)return [first]
 const topics=rows.filter(r=>r.topic)
 if(key.includes('펠터')&&!/저장|사라|글리치/.test(query))
  topics.sort((a,b)=>Number(b.path==='/outfits/tactical')-Number(a.path==='/outfits/tactical'))
 return topics.slice(0,3)
}

// Only public display fields go into model context or Discord. Avoid external
// references, hidden mentions and Discord formatting in imported descriptions.
const clean=s=>String(s??'').replace(/[<>\[\]\\|`*_~]/g,'').split(/\s+/)
 .filter(w=>w&&!/@|:\/\/|\.[a-z]{2,}/i.test(w)).join(' ')
const join=parts=>parts.filter(Boolean).join(' · ')
const money=n=>'$'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',')
function prices(p){
 if(!p)return ''
 const amount=Number.isFinite(p.sale)?money(p.sale)+(Number.isFinite(p.saleMax)?'–'+money(p.saleMax):''):'미확인'
 return join([p.canRegister===false?'등록 불가':'등록비 '+(Number.isFinite(p.registration)?money(p.registration):'미확인'),
  p.canSell===false?'판매 불가':'미등록 판매가 '+amount])
}
function entry(r,n){
 const title=join([clean(r.title),r.chapter&&clean(r.chapter)+'챕터',clean(r.edition),clean(r.tracker),clean(r.trackerDetail)])
 const place=r.place?.startsWith(r.region+' · ')?clean(r.place):join([clean(r.region),clean(r.place)])
 const facts=[(n+1)+'. '+title,place,prices(r.price),clean(r.summary),clean(r.hint),clean(r.price?.note)]
 if(r.pin)facts.push('커뮤니티 지도에 표시된 위치예요.')
 return [...new Set(facts.filter(Boolean))].join('\n')
}
const shortlist=rows=>rows.filter(usable).slice(0,3)
export function vehiclePriceMessage(row){
 const content=['**'+clean(row.title)+'**',prices(row.price),clean(row.tracker),clean(row.trackerDetail),clean(row.price.note).slice(0,700),
  '[차량 공략 보기](<https://gta6kr.com'+row.path+'>)'].filter(Boolean).join('\n')
 return {content,flags:64,allowed_mentions:{parse:[]}}
}
export function evidenceText(rows){
 return shortlist(rows).map(entry).join('\n\n')
}
// Use original guide steps for actionable answers. Select fragments locally
// and preserve their sequence. Never interpolate raw user text into evidence.
export function detailsFor(rows,query){
 const terms=questionText(query).match(/[가-힣a-z0-9]{2,}/gi)||[]
 const fragments=shortlist(rows).flatMap((r,i)=>
  (r.steps||[]).map(clean).filter(line=>line&&line!==r.summary&&line!==r.hint)
   .map((line,j)=>({line:(i+1)+') '+line,score:terms.filter(t=>line.includes(t)).length,order:1000*i+j})))
 let space=2080
 const encoder=new TextEncoder()
 return fragments.sort((a,b)=>b.score-a.score||a.order-b.order).filter(({line})=>{
  const bytes=encoder.encode(line).length+1
  if(bytes>space)return false
  space-=bytes
  return true
 }).sort((a,b)=>a.order-b.order).map(x=>x.line).join('\n')
}
export function fallbackMessage(rows){
 const answers=shortlist(rows).map((r,i)=>{
  const url='https://gta6kr.com'+r.path
  const body=entry(r,i),limit=520-url.length
  return (body.length>limit?body.slice(0,limit-1).replace(/[\uD800-\uDBFF]$/,'')+'…':body)+'\n'+url
 })
 return {content:answers.join('\n\n')||'일치하는 공략을 찾지 못했어요. 차량이나 아이템 이름, 지역을 넣어 다시 물어보세요.\nhttps://gta6kr.com/guides',
  flags:64,allowed_mentions:{parse:[]}}
}
