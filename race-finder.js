'use strict'
// The two editorial picks and the searchable score shortlist use the same course rules.
window.createRaceFinder=({sanchez,parts,fmt,terrain,shopLink})=>{
 const {rules,cars}=D.raceGuide
 const {vehicles,builds}=window.VehicleRanks
 const tuning=window.Tuning
 const types={car:'자동차',bike:'오토바이',quad:'사륜 바이크'}
 const fold=s=>s.toLowerCase().normalize('NFC').replace(/맨체즈|만체즈|맨체스/g,'만체스').replace(/[\s·.'’\-]/g,'')
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 // These vehicles are outside the two-wheel/car popularity tables.
 const extra=['car-wyman-revival','box-057','car-girlypop-1','car-mudder-4','ride-dinka-verus','ride-nagasaki-street-blazer']
 const allowed=r=>{
  if(r.target||r.rule==='derby')return []
  const kind=rules[r.rule][3]
  if(kind==='바이크')return ['bike']
  if(kind==='자동차')return ['car']
  return r.group==='elimination'?['car','quad']:['car','bike','quad']
 }
 // These published setups are not ranked as verified max builds in the vehicle encyclopedia.
 const common=['Engine · Max Level','Intake / Induction · Max Level','Transmission · Max Level','Boost']
 const smoke={
  roadRating:829,offroadRating:88,speed:7.8,accel:8.6,road:8.2,offroad:1.8,strength:4,
  label:'myGTA · bupp',url:'https://mygta.gg/vehicles/builds/?b=flfmkoif',
  parts:[...common,'Track Racing Setup','Sport Tires','Non-stock Exhaust'],
  note:'스모크스크린 사양의 이용자 기록이에요. 같은 이용자가 빈티지 타이어로는 822점을 기록했어요. 일반 카본 RS에 그대로 적용할 수 없어요.'
 }
 const dirtSfb={
  roadRating:787,offroadRating:846,speed:8,accel:8.6,road:6.9,offroad:7.3,strength:4,
  label:'myGTA · Rollington',url:'https://mygta.gg/vehicles/builds/?b=62iiyayf',
  parts:[...common,'All-Terrain Setup','Extreme Tires','Non-stock Exhaust'],
  note:'일반 SFB 1000을 더트 머천츠에서 바꾼 기록이에요. 도로용 트랙 휠 대신 전지형 세팅과 익스트림 타이어를 함께 썼어요.'
 }
 const elite={
  roadRating:859,offroadRating:91,speed:8.1,accel:8.6,road:8.7,offroad:1.9,cost:16065,
  label:'GTA Boss · SFB 1000',url:'https://www.gtaboss.gg/gta-6/vehicles/nagasaki-sfb-1000',
  parts:['Racing Build - Elite'],note:'한 번에 장착하는 키트예요. 도로 872점 개별 세팅과 섞지 마세요.'
 }
 let catalog
 function load(){
  if(catalog)return catalog
  catalog=[]
  const add=(id,type,image,pair)=>{
   const m=D.vehicles.models[D.vehicles.index[id]],price=window.VEHICLE_PRICES[id]
   if(!m?.stock||!Number.isFinite(price?.registration)||price.canRegister===false)return
   const plans={...pair}
   if(id===cars.smoke[0])plans.road=smoke
   if(id===cars.sfb[0])plans.offroad=dirtSfb
   if(id===cars.sanchez[0])plans.offroad=sanchez
   if(m.en==='Pegassi Charred Toros')plans.offroad=tuning.options(m).offroad
   const query=fold([m.make,m.model,m.en,m.type,types[type],window.RealCars.words(m)].join(' '))
   catalog.push({id,type,m,plans,price,image:image||window.GuidePhotos.guide(id),query})
  }
  for(const v of vehicles)add(v.guide,v.category,v.image,builds.get(v.slug))
  for(const id of extra){
   const m=D.vehicles.models[D.vehicles.index[id]]
   add(id,id==='car-wyman-revival'?'car':'quad',null,{road:tuning.verified(m,m.road),offroad:tuning.verified(m,m.offroad)})
  }
  return catalog
 }
 // One result per trim. Never add separate mod deltas, round a rating down or mix road and dirt.
 function matches(r,{limit,type,mode,sort,query='',standard=false}={}){
  const kinds=allowed(r)
  if(!kinds.length)return []
  const [surface,min,max]=rules[r.rule],field=surface+'Rating',cap=limit??max
  if(!Number.isInteger(cap)||cap<min||cap>max)return []
  const words=query.trim().split(/\s+/).map(fold)
  const rows=[]
  for(const v of load()){
   if(!kinds.includes(v.type)||type&&v.type!==type||!words.every(w=>v.query.includes(w)))continue
   const stock=v.m.stock
   const fits=s=>Number.isFinite(s?.[field])&&s[field]>=min&&s[field]<=cap
   const exclusive=!!v.plans[surface]?.parts.some(tuning.bar)
   const excluded=standard&&exclusive
   let plan=excluded?null:v.plans[surface]
   // The single-price kit is a separate alternative to the component build.
   if(v.id===cars.sfb[0]&&surface==='road'&&fits(elite)&&(!fits(plan)||sort==='cost'))plan=elite
   const base=mode!=='tuned'&&fits(stock)
   const mod=mode!=='stock'&&fits(plan)
   if(!base&&!mod)continue
   const build=mod&&(!base||(sort!=='cost'&&plan[field]>stock[field]))?plan:null
   const stats=build||stock
   rows.push({v,sort,excluded,field,surface,cap,min,plan,exclusive,build,stats,rating:stats[field]})
  }
  const key=sort==='handling'?surface:sort
  const metric=c=>key==='cost'?-(c.build?(c.build.cost??Infinity):0):c.stats[key]??c.rating
  return rows.sort((a,b)=>metric(b)-metric(a)||b.rating-a.rating||b.stats[surface]-a.stats[surface]||a.v.id.localeCompare(b.v.id))
 }
 function row(c,urlFor){
  const {v,field,surface,cap,min,plan,exclusive,build,stats,rating}=c
  const {m,id,image,type}=v
  const label=n=>n>cap?`${n-cap}점 초과`:n<min?`${min-n}점 부족`:n===cap?'상한 일치':`${cap-n}점 여유`
  const detail=c.sort==='speed'?`속도 ${stats.speed.toFixed(1)} · 가속 ${stats.accel.toFixed(1)}`:
   c.sort==='cost'?build?build.cost?'개조비 '+fmt(build.cost):'개조비 미확인':'추가 개조비 없음':
   `가속 ${stats.accel.toFixed(1)} · 핸들링 ${stats[surface].toFixed(1)}`
  const price=plan?.cost?fmt(plan.cost):'금액 미확인'
  const warn=plan&&(plan[field]>cap||plan[field]<min)
  let note='발견 상태'
  if(build)note=build===elite?'엘리트 키트':build===smoke||build===dirtSfb?'유저 세팅':'튜닝'
  else if(warn&&plan[field]>cap)note=`개조 ${label(plan[field])}`
  const missing=c.excluded?'전용 부품 제외 설정에 따라 발견 상태만 표시해요.':
   id==='ride-nagasaki-carbon-rs'&&surface==='road'?'일반형의 튜닝 수치는 추정치여서 목록에 쓰지 않았어요. 위의 카본 RS 비교에서 일반형과 스모크스크린의 차이를 확인하세요.':
   '이 사양은 해당 노면의 튜닝 점수와 부품 목록을 함께 확인할 수 없어 발견 상태만 표시해요.'
  const shop=type==='bike'||type==='quad'?shopLink(surface==='road'?'008':'013'):''
  return `<details class="rf-row" data-id="${id}" data-score="${rating}">
   <summary>${image?`<img loading="lazy" referrerpolicy="no-referrer" alt="" src="${esc(image)}">`:''}
    <span><small>${esc(m.make)} · ${type==='quad'?types.quad:esc(m.type)}</small>${esc(m.model)}
     <small>${detail}</small></span>
    <span class="rf-score">${rating}<small>${note}</small></span></summary>
   <div class="rf-info">
    <b>${terrain(surface)} ${rating} · ${label(rating)}</b>
    <p class="rf-metrics">${[['속도','speed'],['가속','accel'],['핸들링',surface],['내구성','strength']].filter(([,k])=>Number.isFinite(stats[k])).map(([name,k])=>`<span>${name} ${stats[k].toFixed(1)}</span>`).join('')}</p>
    <p>발견 상태 ${m.stock[field]}점 · 등록비 ${fmt(v.price.registration)}</p>
    ${plan?`<p class="${warn?'rc-warn':''}">튜닝 ${plan[field]}점 (${label(plan[field])}) · 부품 ${price}${exclusive?' · 얼티밋 전용 부품 포함':''}</p>
      ${plan.note?`<p>${plan.note}</p>`:''}
      ${parts({key:plan===sanchez?'sanchez':'',build:plan})}`:`<p>${missing}</p>`}
    <div class="rf-links"><a href="${esc(urlFor(id))}" data-go="${id}">위치와 획득법 ›</a>${shop}</div>
   </div></details>`
 }
 const tabs=total=>`<div class="rf-tabs" role="group" aria-label="차량 보기">
   <button type="button" aria-pressed="true" data-show="picks">추천 2대</button>
   <button type="button" aria-pressed="false" data-show="scores">점수로 찾기 <b>${total}종</b></button>
  </div>`
 const options=items=>items.map(([k,v])=>`<option value="${k}">${v}</option>`).join('')
 function controls(r){
  const kinds=allowed(r),[surface,min,max]=rules[r.rule]
  return `<div class="rf-filters">
    <label class="rf-name">차량 검색<input type="search" placeholder="차량명, 브랜드" autocomplete="off" enterkeyhint="search" maxlength="70"></label>
    <label>${terrain(surface)} 상한<input type="number" inputmode="numeric" min="${min}" max="${max}" placeholder="${max}" data-limit></label>
    ${kinds.length>1?`<label>종류<select data-type>${options([['','전체'],...kinds.map(k=>[k,types[k]])])}</select></label>`:''}
    <label>차량 상태<select data-mode><option value="">자동 선택</option><option value="stock">발견 상태</option><option value="tuned">튜닝만</option></select></label>
    <label>정렬<select data-sort><option value="">점수순</option><option value="handling">핸들링순</option><option value="accel">가속순</option><option value="speed">속도순</option><option value="cost">개조비순</option></select></label>
   </div>
   <div class="rf-line"><label><input type="checkbox" data-standard>얼티밋 전용 부품을 쓰는 조합 제외</label><button type="button" data-clear>초기화</button></div>
   <p class="rf-notice">${kinds.map(k=>types[k]).join(' · ')} 중 등록비와 점수가 확인된 사양을 비교해요. 항목을 펼치면 부품과 획득법이 나와요. 개별 튜닝은 스캔 기반 예상치가 포함돼요. 결제 전 정비소 점수와 접수처의 차종 제한을 확인하세요.</p>
   <div class="rf-count" role="status"></div><div class="rf-rows"></div><button type="button" class="rf-more">더 보기</button>`
 }
 // Keep filter state in memory while following a location link or changing courses.
 const saved=new Map()
 function compare(view,r){
  const [,min,max]=rules[r.rule]
  view.querySelector('[data-compare]').hidden=false
  const box=view.querySelector('[data-bike-score]')
  const out=view.querySelector('.rf-diff')
  const stock=D.vehicles.models[D.vehicles.index[cars.sfb[0]]].stock.roadRating
  const tuned=load().find(v=>v.id===cars.sfb[0]).plans.road.roadRating
  box.oninput=()=>{
   const n=box.valueAsNumber
   const valid=Number.isInteger(n)&&n>=0&&n<=max
   const diff=rating=>rating===n?'같음':`${Math.abs(rating-n)}점 ${rating>n?'높음':'낮음'}`
   if(!box.value&&!box.validity.badInput)out.textContent='도로 아이콘 옆 숫자를 입력하세요.'
   else if(!valid)out.textContent=`0~${max} 사이의 정수를 입력하세요.`
   else out.textContent=`${n<min?'출전까지 '+(min-n)+'점 부족':'출전 점수 충족'} · 내 바이크보다 SFB 1000 기본 ${diff(stock)}, 개별 개조 ${diff(tuned)}`
  }
  box.oninput()
 }
 function mount(view,r,api){
  if(!allowed(r).length)return
  if(r.rule==='superbike')compare(view,r)
  const picks=view.querySelector('.rc-picks'),panel=view.querySelector('.rf-panel')
  const switches=view.querySelectorAll('[data-show]')
  const state=saved.get(r.id)||{}
  saved.set(r.id,state)
  function init(){
   panel.innerHTML=controls(r)
   const get=s=>panel.querySelector(s)
   const inputs={query:get('[type=search]'),limit:get('[data-limit]'),mode:get('[data-mode]'),type:get('[data-type]'),sort:get('[data-sort]')}
   const standard=get('[data-standard]'),more=get('.rf-more'),out=get('.rf-rows')
   const [,min,max]=rules[r.rule]
   const pageSize=6
   let rows=[]
   function append(n){
    const offset=out.children.length
    out.insertAdjacentHTML('beforeend',rows.slice(offset,offset+n).map(c=>row(c,api.urlFor)).join(''))
    state.visible=out.children.length
    const rest=rows.length-state.visible
    more.hidden=rest<=0
    more.textContent=`${Math.min(rest,pageSize)}대 더 보기 · ${rest}대 남음`
   }
   function refresh(n=pageSize){
    if(out.children.length)state.open=[]
    state.filter=Object.fromEntries(Object.entries(inputs).map(([k,input])=>[k,input?.value||'']))
    state.filter.standard=standard.checked
    const limit=inputs.limit.value===''?max:inputs.limit.valueAsNumber
    const valid=Number.isInteger(limit)&&limit>=min&&limit<=max&&!inputs.limit.validity.badInput
    inputs.limit.setAttribute('aria-invalid',String(!valid))
    rows=valid?matches(r,{...state.filter,limit}):[]
    get('.rf-count').textContent=!valid?`상한은 ${min}~${max} 사이의 정수로 입력하세요.`:rows.length?
      `${min}–${limit}점 · ${rows.length}종${state.filter.mode?'':state.filter.sort==='cost'?' · 개조비가 적은 상태 우선':' · 차량별 높은 점수 우선'}`:
      '조건에 맞는 차량이 없어요. 차량 상태나 상한을 바꿔 보세요.'
    out.replaceChildren()
    append(n)
   }
   function restore(values={}){
    for(const [k,input] of Object.entries(inputs))if(input)input.value=values[k]||''
    standard.checked=!!values.standard
   }
   restore(state.filter)
   refresh(state.visible||pageSize)
   for(const el of out.children)el.open=state.open?.includes(el.dataset.id)||false
   out.addEventListener('toggle',()=>{state.open=[...out.querySelectorAll('details[open]')].map(el=>el.dataset.id)},true)
   panel.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.hidden=true},true)
   panel.oninput=e=>{if(!e.isComposing)refresh()}
   inputs.query.oncompositionend=()=>refresh()
   more.onclick=()=>{const index=out.children.length;append(pageSize);out.children[index]?.querySelector('summary').focus({preventScroll:true})}
   get('[data-clear]').onclick=()=>{restore();refresh()}
  }
  function show(active){
   state.active=active
   picks.hidden=active
   panel.hidden=!active
   for(const btn of switches)btn.setAttribute('aria-pressed',String((btn.dataset.show==='scores')===active))
   if(active&&!panel.children.length)init()
  }
  for(const btn of switches)btn.onclick=()=>show(btn.dataset.show==='scores')
  show(!!state.active)
 }
 return {matches,allowed,mount,tabs,row}
}
