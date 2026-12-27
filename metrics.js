// This code sends only fixed buckets and public guide keys. No user identifiers.
window.SiteMetrics=(()=>{
 'use strict'
 const topics={
  "카메라":["dslr","사진기","카메라 위치","dslr 카메라"],
  "고급 추적기":["고급 위치 추적기","고급 추적기 해제"],
  "이동수단":["차량","자동차","차량 도감","차"],
  "차량 순위":["가장 빠른 차","빠른 차","차량 추천","차 순위","최고 속도"],
  "차량 등록":["등록","등록비","등록 가격","차량 등록비"],
  "차량 판매":["판매","판매가","판매 가격","차량 판매가"],
  "차량 복원":["견인","견인차","폐차","방치 차량","차량 수리"],
  "차량 개조":["개조","튜닝","차량 튜닝","정비소"],
  "에메루스":["emerus","프로젠 에메루스","블랙 위도우 에메루스"],
  "코메트":["comet","88코메트","코메트88","피스터 88코메트","rwb"],
  "후토":["futo","후토85","이니셜d","ae86"],
  "토로스":["toros","차드 토로스","우루스","우르스"],
  "그라울러":["growler","바네사의 분홍 그라울러"],
  "맘바 GT":["맘바","mamba","mamba gt"],
  "벡터":["vectre","금색 벡터"],
  "트랙스":["스랙스","thrax"],
  "헤르메스":["hermes"],
  "포르쉐":["porsche"],
  "페라리":["ferrari"],
  "람보르기니":["lamborghini"],
  "벤츠":["지바겐","benz"],
  "아우디":["audi"],
  "쉐보레":["chevrolet"],
  "차고":["차고 위치","주차장","차고지"],
  "법인 차량":["법인차","전시차"],
  "레이싱":["레이스","오프로드","경주"],
  "드리프트":["drift","드리프트 하는 법"],
  "오토바이":["바이크","모터사이클"],
  "비행기":["항공기","경비행기","헬기","헬리콥터"],
  "보트":["배","요트","카약","선박"],
  "무기":["총","총기","무기 도감","총포상","아뮤네이션"],
  "무기 개조":["총 개조","총기 개조","무기 튜닝"],
  "전설 무기":["전설 총","전설 총기"],
  "조준":["조준 설정","에임"],
  "의상":["옷","코디","의류","옷가게"],
  "택티컬":["전술복","택티컬 의상","swat"],
  "마스크":["가면","마스크 위치"],
  "액세서리":["악세사리","모자","선글라스","헤드셋","펠터"],
  "헤어":["헤어스타일","머리","미용실","이발소"],
  "타투":["문신","타투샵"],
  "잡지":["잡지 위치"],
  "사냥":["사냥터","사냥 위치","동물","곰 사냥"],
  "낚시":["낚시터","낚싯대","낚시대"],
  "돈 벌기":["돈","돈 버는 법","돈 버는 방법","돈벌이"],
  "강도":["약탈","은행 강도","atm","보석상"],
  "수배":["경찰","수배 해제","경찰 따돌리기","수배 낮추기"],
  "컨테이너":["컨테이너 위치","scoop"],
  "절단기":["절단기 위치","절단기 해금"],
  "수집품":["수집","보물"],
  "능력치":["스탯","헬스장","능력치 올리기"],
  "글리치":["glitch","버그"],
  "돈 복사":["돈 복사 버그","돈 복사 글리치","돈 버그"],
  "치트키":["치트","cheat"],
  "이스터에그":["easter egg"],
  "꿀팁":["팁","초보자","초보자 길잡이"],
  "스토리":["스토리 공략","메인 미션","임무","미션"],
  "챕터":["챕터 해금","1챕터","2챕터","3챕터","4챕터","5챕터","챕터1","챕터2","챕터3","챕터4","챕터5"],
  "인물 도감":["등장인물","캐릭터"],
  "인물 관계도":["관계도"],
  "세계관":["바이스 시티","바이스시티 역사"],
  "지도":["맵","전체 지도","map"],
  "업데이트":["패치","패치 노트"],
  "온라인":["gta6 온라인","크루 모집"],
  "포토 스튜디오":["포토 모드"],
  "설정":["그래픽 설정","패드 설정","조작법"],
  "알도 멘데즈":["mendez","멘데즈"],
  "제이슨 듀발":["jason","제이슨"],
  "루시아 카미노스":["lucia","루시아"],
  "칼 햄튼":["cal"],
  "부비 아이크":["boobie","부비"],
  "드레콴 프리스트":["drequan","드레콴"],
  "리얼 다임즈":["dimez","다임즈"],
  "라울 바티스타":["raul","라울"],
  "브라이언 헤더":["brian","브라이언"],
  "마티아 타우로":["mattia","마티아"],
  "도니":["donnie"],
  "로리 헤더":["lori","로리"],
  "미아 카미노스":["mia","미아"],
  "비키":["vicki"],
  "모제스 왓킨스":["moses","모제스"],
  "브렛 보겔":["bret","브렛"],
  "발렌티나":["valentina"],
  "조르지오 갈로":["giorgio","조르지오"],
  "안드레아":["andrea"],
  "야고 히메네스":["yago","야고"],
  "랜디 코즐로프":["randy","랜디"],
  "야스마니 카브레라":["yasmani","야스마니"],
  "맨디":["mandy"],
  "켄튼 리즈":["kenton","켄튼"],
  "덩크":["dunk"],
  "니콜 박":["nicole","니콜"],
  "타이론 루소":["tyrone","타이론"],
  "셜리 베이커":["shirley","셜리"],
  "빌리":["billy"],
  "앤디":["andy"],
  "에이브 곤잘레스":["abe","에이브"],
  "린다":["linda"],
  "기타":[]
 }
 const optout='gta6kr:metrics-optout'
 function disabled(){
  if(navigator.webdriver||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||window.doNotTrack==='1')return true
  try{return localStorage.getItem(optout)==='1'}catch{return false}
 }
 // A consent change in privacy.html can re-enable an already open tab.
 if(!['gta6kr.com','www.gta6kr.com'].includes(location.hostname)||navigator.webdriver)
  return Object.freeze({guide(){},entry(){},search(){}})

 // Best effort. A connection problem must never delay navigation or trigger a retry storm.
 function send(kind,key_name,amount=1){
  if(disabled())return
  try{
   const {base,key}=Board.connection()
   fetch(base+'/rest/v1/rpc/note_metric',{
    method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,
    headers:{'Content-Type':'application/json',apikey:key},
    body:JSON.stringify({kind,key_name,amount})
   }).catch(()=>{})
  }catch{}
 }
 // Pulse owns the dwell checks, referrer handling and session-level deduplication.
 function guide(id){
  if(document.hidden||typeof id!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(id)||id.startsWith('glitch-'))return
  if((typeof index!=='undefined'&&index.has(id))||(typeof libraryPages!=='undefined'&&libraryPages.has(id)))send('guide',id)
 }
 function entry(channel,episode,isProfile){
  if(document.hidden||channel!=='instagram')return
  if(Number.isInteger(episode)&&episode>=1&&episode<=32)send('ig','ep'+String(episode).padStart(2,'0'))
  else if(isProfile===true&&episode===0)send('ig','profile')
 }

 // Resolve a short predefined label locally. Never retain a typed string in a timer,
 // local storage, or request. An unmatched or private query becomes just '기타'.
 const normalize=s=>s.normalize('NFC').toLowerCase().replace(/\s/g,'')
 const labels=new Map()
 for(const [key,aliases] of Object.entries(topics)){
  for(const alias of [key,...aliases])labels.set(normalize(alias),key)
 }
 const isField=el=>el?.id==='fk-q'||el?.id==='query'
 const searches=new WeakMap(),composing=new WeakSet()
 function topic(input){
  if(!input.value.trim())return ''
  return (input.value.length<=80&&labels.get(normalize(input.value)))||'기타'
 }
 function submit(input){
  const pending=searches.get(input)
  if(!pending||pending.sent||composing.has(input))return
  clearTimeout(pending.timer)
  if(document.hidden||!input.isConnected||pending.label!==topic(input))return
  pending.sent=true
  send(pending.kind,pending.label)
 }
 function schedule(input,pending){
  clearTimeout(pending.timer)
  if(!composing.has(input)&&!pending.sent)pending.timer=setTimeout(()=>submit(input),1300)
 }
 function search(input,hasResults){
  if(!isField(input)||document.hidden||disabled())return
  const label=topic(input),old=searches.get(input)
  clearTimeout(old?.timer)
  if(!label){searches.delete(input);return}
  if(old?.sent&&old.label===label)return
  const pending={label,kind:hasResults?'search':'empty'}
  searches.set(input,pending)
  schedule(input,pending)
 }
 document.addEventListener('input',({target})=>{
  if(!isField(target))return
  const old=searches.get(target)
  if(!old)return
  if(old.sent||old.label!==topic(target)){
   clearTimeout(old.timer)
   searches.delete(target)
  }else schedule(target,old)
 },true)
 document.addEventListener('compositionstart',({target})=>{
  if(!isField(target))return
  composing.add(target)
  clearTimeout(searches.get(target)?.timer)
 },true)
 document.addEventListener('compositionend',({target})=>{
  if(!composing.delete(target))return
  const pending=searches.get(target)
  if(pending)schedule(target,pending)
 },true)
 document.addEventListener('click',({target})=>{
  if(document.hidden||!target?.closest)return
  if(target.closest('#fk-results [data-act]'))submit(document.getElementById('fk-q'))
  else if(target.closest('#list [data-act^="open:"],#list [data-act^="guideItem:"],#list [data-act^="read:"]'))
   submit(document.getElementById('query'))
  const href=target.closest('a[href]')?.href
  if(!href)return
  if(href===window.CommunityLinks?.discord)send('out','discord')
  if(href===window.CommunityLinks?.kakao)send('out','kakao')
 },true)

 // Only two coarse time buckets are shared across tabs. No per-browser token.
 // Missing or unwritable storage means no estimates for that browser.
 const dayKey='gta6kr:metrics-day',minuteKey='gta6kr:metrics-minute'
 const minute=60000,idle=5*minute
 let timeout,started=false,qualified=false,since=0,deadline=0
 function countBrowser(){
  const now=Date.now()
  if(!started||document.hidden||disabled()||now>=deadline)return
  try{
   const day=Math.floor((now+9*3600000)/86400000),last=Number(localStorage.getItem(dayKey))
   if(day!==last){
    localStorage.setItem(dayKey,String(day))
    send('visitor',Number.isInteger(last)&&last<day&&day-last<=90?'return':'new')
   }
   const slot=String(Math.floor(now/minute))
   if(localStorage.getItem(minuteKey)!==slot){
    localStorage.setItem(minuteKey,slot)
    send('active','now')
   }
  }catch{}
 }
 function presence(){
  // Serialize simultaneous tab wakeups when the browser supports Web Locks.
  try{
   if(navigator.locks){
    navigator.locks.request('gta6kr:metrics',countBrowser).catch(countBrowser)
    return
   }
  }catch{}
  countBrowser()
 }
 function flush(now){
  const elapsed=Math.floor((Math.min(now,deadline)-since)/1000)
  if(elapsed<1)return
  since+=elapsed*1000
  // A suspended device can miss several timer ticks. Do not backfill the gap.
  send('seconds','visible',Math.min(90,elapsed))
 }
 function stop(){
  if(!started)return
  clearTimeout(timeout)
  started=false
  if(qualified)flush(Date.now())
 }
 function tick(){
  const now=Date.now()
  if(!started||document.hidden||disabled()||now>=deadline){stop();return}
  if(qualified)flush(now)
  qualified=true
  presence()
  timeout=setTimeout(tick,Math.min(deadline-now,minute-now%minute+100))
 }
 function start(){
  if(started||document.hidden||disabled())return
  started=true
  qualified=false
  since=Date.now()
  deadline=since+idle
  timeout=setTimeout(tick,1500)
 }
 function interaction(){
  const now=Date.now()
  if(started&&now>=deadline)stop()
  if(started)deadline=now+idle
  else start()
 }
 for(const type of ['keydown','pointerdown','scroll','touchstart'])
  document.addEventListener(type,interaction,{capture:true,passive:true})
 document.addEventListener('visibilitychange',()=>document.hidden?stop():start())
 window.addEventListener('pagehide',stop)
 window.addEventListener('pageshow',start)
 window.addEventListener('storage',event=>{
  if(event.key===optout)disabled()?stop():start()
 })
 start()
 return Object.freeze({guide,entry,search})
})()
