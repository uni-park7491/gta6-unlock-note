const GarageBook=(()=>{
'use strict'
const batch=24
const sorts=[['','기본순'],['speed','최고 속도순'],['strength','내구성순'],['registration','등록비 낮은 순'],['sale','판매가 높은 순'],['name','이름순']]
const scopes=[['','전체'],['linked','공략·위치'],['profile','목격 정보']]
let catalog,types,byAction

// Multiple guide IDs and map points can identify the same model. Only follow explicit links.
function build(){
 const {models,index:ids}=D.vehicles
 const groups=models.map(()=>[])
 for(const [id,num] of Object.entries(ids)){
  const guide=index.get(id)
  if(guide&&!guide.supersededBy&&!Object.hasOwn(D.field.retiredPins,guide.mid))groups[num].push(guide)
 }
 const ranks=window.RANK_DATA?.vehicles||[]
 const ranked=new Map(ranks.filter(v=>v.guide).map(v=>[ids[v.guide],v]))
 catalog=models.map((v,i)=>{
  const group=groups[i]
  // Prefer a general entry over a scan for one plate when both exist.
  const steps=group.filter(g=>/^car-(?:mural|wyman)-\d+$/.test(g.id))
  const guides=group.filter(g=>!g.atlas&&g.cat==='이동수단'&&!steps.includes(g))
  const guide=guides.find(g=>g.title.endsWith('일반형'))||guides.find(g=>!g.tracker)||guides[0]||group.find(g=>!g.atlas)||group.find(g=>picFor(g))||group[0]
  // Keep one result per model. Each alternative owns its own scan, photo and comparison action.
  // A garage-specific quote must identify that car and use its own tracker and photo.
  const primary=entry(v,guide,ranked.get(i),!!window.VEHICLE_PRICES?.[guide?.id]?.scanOnly)
  // A mural or a wreck is a search hint for the reward, not a second sellable car.
  for(const step of steps)primary.search+=' '+norm([step.title,step.en,step.tags?.join(' '),step.place,step.region].join(' '))
  primary.variants=guides.filter(g=>g!==guide).map(g=>entry(v,g,ranked.get(i),true))
  primary.fieldGuide=guides.find(g=>g.fieldBuild)
  return primary
 })
 for(const v of ranks)if(!v.guide)catalog.push(entry(v,null,v))
 byAction=new Map(catalog.flatMap(row=>[row,...(row.variants||[])]).map(row=>[row.action,row]))
 types=[['','모든 차종'],...Array.from(new Set(catalog.map(row=>row.v.type)),type=>[type,type])]
}

function entry(v,guide,rank,variant=false){
 // A guide for one scanned car can be the only entry for a model with multiple tracker grades.
 const tunes=Tuning.options(v),tracker=window.VehicleTrackers.get(!variant&&guide?.tracker?null:guide,v)
 const pricing=guide?window.VEHICLE_PRICES?.[guide.id]:rank?.profile
 const photo=guide&&(variant?picFor(guide):rewardPhotos(guide).find(p=>!p.external)?.url||picFor(guide))
 return {
  variant,
  v,guide,tracker,pricing:pricing||{},stock:guide?v.stock:rank,scope:guide&&guide.ride!=='sighting'?'linked':'profile',
  action:guide?'specs:'+guide.id:'rankSpec:'+rank.slug,
  image:variant&&photo?smallPhoto(photo,true):rank?.image||(photo&&smallPhoto(photo,true)),
  tunes,search:norm([v.make,v.model,v.en,v.type,v.year&&v.year+'년',guide?.title,guide?.en,guide?.tags?.join(' '),guide?.routeLabels?.join(' '),guide?.place,guide?.region,vehicleAliases(guide),tracker.words,companySearch(v),rank?.category==='car'?'자동차':'',Tuning.keywords(tunes)].join(' '))+' '+window.RealCars.words(v)
 }
}

function results(){
 const words=searchWords(S.q)
 const qualifies=row=>(!S.gbTracker||row.tracker.grades.includes(S.gbTracker))&&words.every(word=>row.search.includes(word))
 const matches=catalog.filter(row=>!S.gbType||row.v.type===S.gbType)
  .map(row=>qualifies(row)?row:row.variants?.find(qualifies)).filter(Boolean)
 const rows=S.gbTune?matches.filter(row=>row.tunes[S.gbTune]):matches
 const filtered=S.gbScope?rows.filter(row=>row.scope===S.gbScope):rows
 for(const button of $('vehiclesBook').querySelectorAll('[data-gb-tune]')){
  const key=button.dataset.gbTune
  button.setAttribute('aria-pressed',String(key===S.gbTune))
  button.querySelector('b').textContent=f(matches.filter(row=>(!S.gbScope||row.scope===S.gbScope)&&row.tunes[key]).length)
 }
 const key=S.gbSort
 if(!key&&window.RealCars.isAlias(words.join('')))filtered.sort((a,b)=>Number(!!b.guide?.youtube)-Number(!!a.guide?.youtube))
 else if(key==='name')filtered.sort((a,b)=>a.v.model.localeCompare(b.v.model,'ko',{numeric:true}))
 else if(key){
  const value=row=>key==='sale'||key==='registration'?row.pricing[key]:row.stock?.[key]
  filtered.sort((a,b)=>{
   const x=value(a),y=value(b)
   if(!Number.isFinite(x)||!Number.isFinite(y))return Number.isFinite(y)-Number.isFinite(x)
   return key==='registration'?x-y:y-x
  })
 }
 for(const button of $('vehiclesBook').querySelectorAll('[data-gb-scope]')){
  const scope=button.dataset.gbScope
  button.setAttribute('aria-pressed',scope===(S.gbScope||''))
  button.querySelector('b').textContent=f(scope?rows.filter(r=>r.scope===scope).length:rows.length)
 }
 $('garageCount').textContent=f(filtered.length)
 $('garageReset').hidden=!(S.q||S.gbTracker||S.gbType||S.gbScope||S.gbSort||S.gbTune)
 return filtered
}

function metric(label,value){
 const known=Number.isFinite(value)
 return `<div><span>${label}</span><b>${known?value.toFixed(1):'미확인'}</b>
  <i aria-hidden="true" style="--score:${known?Math.min(100,Math.max(0,value*10)):0}%"></i></div>`
}
const modelLabel=row=>row.variant||(row.fieldGuide&&row.guide&&row.guide!==row.fieldGuide)
 ?row.guide.title:companyByModel.get(row.v)?.model||row.v.model
const regLabel=p=>p.canRegister===false?'등록 불가':Number.isFinite(p.registration)?dollars(p.registration):'미확인'
const saleLabel=p=>p.canSell===false?'판매 불가':!Number.isFinite(p.sale)?'미확인':dollars(p.sale)+(Number.isFinite(p.saleMax)?'~'+dollars(p.saleMax):'')

// Stable vehicle actions survive filtering, paging, and back navigation. Always use stock values.
function comparison(rows){
 const line=(label,cells)=>'<tr><th scope="row">'+label+'</th>'+cells.map(c=>'<td>'+c+'</td>').join('')+'</tr>'
 const values=metrics.map(([key,label])=>{
  const scores=rows.map(r=>r.stock?.[key])
  const both=scores.every(Number.isFinite)
  return line((key.endsWith('Rating')?Learn.ratingIcon(key):'')+label,scores.map((v,i)=>{
   if(!Number.isFinite(v))return '미확인'
   const display=key.endsWith('Rating')?f(v):v.toFixed(1)
   return both&&v>scores[1-i]?'<strong>'+display+'</strong>':display
  }))
 }).join('')
 const columns=rows.map(r=>'<th scope="col"><span>'+e(r.v.make||r.v.type)+'</span>'+e(modelLabel(r))+'</th>').join('')
 return '<table aria-label="차량 두 대의 기본 성능과 가격, 위치 추적기 비교"><thead><tr><th scope="col">비교 항목</th>'+columns+'</tr></thead><tbody>'+
  line('분류',rows.map(r=>e(r.v.type||'미확인')))+
  line('연식 · 좌석',rows.map(({v})=>[v.year&&v.year+'년',v.seats&&v.seats+'인승'].filter(Boolean).join(' · ')||'미확인'))+
  line('위치 추적기',rows.map(r=>e(r.tracker.value)))+
  line('등록비',rows.map(r=>regLabel(r.pricing)))+line('미등록 판매가',rows.map(r=>saleLabel(r.pricing)))+
  values+'</tbody></table><p>성능은 튜닝 전 일반형 기준이에요. '+(rows.some(r=>r.variant)?'특수 차량의 가격과 추적기는 선택한 공략 기준이에요. ':'')+'청록색은 두 수치 중 높은 값이에요. 속도부터 내구성까지는 10점 만점이며 산은 오프로드, 도로는 아스팔트 종합 점수예요.</p>'+
  (rows.some(r=>companyByModel.has(r.v))?'<p>4챕터 법인 차량의 전시 수치는 차량 정보에서 따로 확인하세요.</p>':'')
}
function showComparison(){
 const rows=(S.gbCompare||[]).map(key=>byAction.get(key)).filter(Boolean)
 const full=rows.length===2
 const wrap=$('garageCompare')
 const toggle=$('garageCompareToggle')
 wrap.hidden=!rows.length
 $('garagePicks').innerHTML=rows.map(r=>'<button type="button" data-gb-pick="'+e(r.action)+'" aria-label="'+e(modelLabel(r))+' 비교에서 제외"><span>'+e(modelLabel(r))+'</span>'+I('X',15)+'</button>').join('')+
  (full?'':'<span>한 대 더 선택하세요</span>')
 toggle.hidden=!full
 toggle.textContent=S.gbOpen?'비교 접기':'비교 보기'
 toggle.setAttribute('aria-expanded',String(!!S.gbOpen))
 const table=$('garageSideBySide')
 table.hidden=!(full&&S.gbOpen)
 table.innerHTML=table.hidden?'':comparison(rows)
 for(const button of $('garageResults').querySelectorAll('[data-gb-pick]')){
  const active=rows.some(r=>r.action===button.dataset.gbPick)
  button.setAttribute('aria-pressed',String(active))
  button.innerHTML=active?I('Check',15)+'선택됨':I('Plus',15)+'비교'
  button.closest('.gb-card').classList.toggle('gb-selected',active)
 }
}
const pickHint='한 대를 더 검색하거나 목록에서 선택하세요.'
function pickCar(key){
 if($('notice').textContent===pickHint)$('notice').hidden=true
 const chosen=S.gbCompare||[]
 const selected=chosen.includes(key)
 if(!selected&&chosen.length===2){
  toast('비교 중인 차량의 ×를 눌러 한 대를 제외해 주세요.')
  $('garageCompare').scrollIntoView({block:'start'})
  return
 }
 S.gbCompare=selected?chosen.filter(x=>x!==key):[...chosen,key]
 S.gbOpen=S.gbCompare.length===2
 showComparison()
 if(S.gbOpen){
  $('garageCompare').scrollIntoView({block:'start'})
  $('garageCompareToggle').focus({preventScroll:true})
 }else if(!selected)toast(pickHint)
 checkpoint()
}
function card(row){
 const {v,guide,tracker,pricing:p,stock,image,action,tunes}=row
 const title=modelLabel(row)
 const fee=regLabel(p),sale=saleLabel(p)
 const real=window.RealCars.match(v,searchWords(S.q))||window.RealCars.labels(v).split(' · ')[0]
 const meta=[v.make,v.year&&v.year+'년'].filter(Boolean).join(' · ')
 const photo=image?`<img alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${e(image)}" onerror="this.hidden=true">`:''
 const pick=tunes[S.gbTune]
 const fieldGuide=guide?.fieldBuild?guide:row.fieldGuide
 const field=fieldGuide?.fieldBuild
 const record=field?btn('guideItem:'+fieldGuide.id,
  '<img src="'+e(fieldGuide.pics[field.photos[0]][1])+'" width="64" height="36" loading="lazy" alt=""><span>'+e(field.label)+
  '<small>실플레이 · 도로 '+field.roadRating+'점</small></span>'+I('ChevronRight',16),'gb-field'):''
 const details=btn(action,I('Gauge',16)+(pick?'세팅 보기':'차량 정보'),'gb-info',title+' 차량 정보','aria-haspopup="dialog"')
 const guideLink=guide?btn('guideItem:'+guide.id,I('MapPin',15)+(guide.atlas?'발견 위치':guide.ride==='sighting'?'차량 식별':'획득 공략'),'gb-guide'):'<span class="gb-missing">위치 미확인</span>'
 return `<article class="gb-card">
   <div class="gb-model">
    <div class="gb-photo" aria-hidden="true">${I('CarFront',28)}${photo}</div>
    <div class="gb-caption">
     <div><strong>${e(v.type)}</strong> ${e(meta)}</div>
     <h3>${e(title)}</h3>
     <span lang="en">${e(row.variant&&guide.en||v.en)}</span>
     ${real?'<span class="real-model">닮은 실차 · '+e(real)+'</span>':''}
    </div>
   </div>
   <div class="gb-stats" aria-label="기본 성능 10점 만점">${metric('최고 속도',stock?.speed)}${metric('내구성',stock?.strength)}</div>
   <div class="gb-cost"><div>등록비 <b>${fee}</b></div><div>판매가 <b>${sale}</b></div>
    <div class="gb-tracker">위치 추적기 <b data-tracker="${tracker.grade}">${e(tracker.value)}</b></div>
   </div>
   ${pick?'<div class="gb-gain">'+e(Tuning.change(v,S.gbTune,pick))+(pick.parts.some(Tuning.bar)?'<span>얼티밋</span>':'')+'</div>':''}
   ${record}
   <div class="gb-actions">${details}${guideLink}<button type="button" class="gb-pick" data-gb-pick="${e(action)}" aria-label="${e(title)} 비교"></button></div>
  </article>`
}

function draw(append=false){
 const rows=results()
 const list=$('garageResults'),more=$('garageMore')
 const start=append?list.childElementCount:0
 const end=Math.min(rows.length,S.gbLimit||batch)
 if(!append)list.replaceChildren()
 list.insertAdjacentHTML('beforeend',rows.slice(start,end).map(card).join(''))
 showComparison()
 $('garageTracker').hidden=S.gbTracker!=='고급'&&!trackerQuery(S.q)
 $('garageCustoms').hidden=!/rwb|와이드바디|와이드보디|세이브편집|특수튜닝|pisswasser/.test(norm(S.q))
 $('garageEmpty').hidden=!!rows.length
 more.hidden=end>=rows.length
 more.innerHTML='더 보기 · '+f(end)+' / '+f(rows.length)+I('ChevronDown',15)
 if(append)list.children[start]?.querySelector('.gb-info')?.focus({preventScroll:true})
}

function change(fields){
 Object.assign(S,fields,{gbLimit:batch,boardTop:0})
 $('vehiclesBook').style.removeProperty('--gb-search-top')
 $('vehiclesBook').scrollTop=0
 draw()
 checkpoint()
}

function render(){
 if(!catalog)build()
 const root=$('vehiclesBook')
 root.hidden=false
 root.innerHTML=`<div class="gb-shell">
  <div class="gb-head">
   <h1>차량 도감</h1>
   <div>${btn('navRanks',I('Trophy',16)+'차량 순위')}${btn('navVehicles',I('MapPin',16)+'획득 공략')}</div>
  </div>
  <div class="gb-road">
   ${btn('read:screen-cars',I('CarFront',17)+'작품 속 유명 차량 '+I('ChevronRight',14))}
   ${btn('read:customs',I('Gauge',17)+'특수 튜닝과 개조 범위 '+I('ChevronRight',14))}
   ${btn('read:conditional',I('KeyRound',17)+'조건별 이동수단 획득 '+I('ChevronRight',14))}
   ${btn('read:restoration',I('MapPin',17)+'폐차·방치 차량 복원 '+I('ChevronRight',14))}
   ${btn('read:vehicle-ratings',Learn.ratingIcon('offroadRating')+'산과 도로 레이팅 '+I('ChevronRight',14))}
   ${btn('read:racing-guide',I('RaceFlag',17)+'레이싱 추천 차량과 튜닝 '+I('ChevronRight',14))}
   ${btn('read:drift',I('RaceFlag',17)+'후토 드리프트 '+I('ChevronRight',14))}
  </div>
  <div class="gb-filters">
   <label>${I('Search',19)}<input type="search" id="garageQuery" value="${e(S.q)}" placeholder="게임 차량명, 실차 이름, 연식 검색" aria-label="차량 검색" autocomplete="off" enterkeyhint="search"></label>
   ${sel('garageType',types,S.gbType||'','차종')}
   ${sel('garageTrackerType',[['','추적기 전체'],...window.VehicleTrackers.types.map(t=>[t,'추적기 '+t])],S.gbTracker||'','위치 추적기')}
   ${sel('garageSort',sorts,S.gbSort||'','정렬')}
  </div>
  <div class="gb-tunes" role="group" aria-label="차량별 튜닝 세팅">
   <strong>튜닝</strong>
   ${Object.entries(Tuning.goals).map(([key,[title]])=>`<button data-gb-tune="${key}">${title} <b></b></button>`).join('')}
  </div>
  <div class="gb-toolbar">
   <div class="gb-scopes" role="group" aria-label="공략 연결 여부">
    ${scopes.map(([key,label])=>`<button data-gb-scope="${key}">${label} <b></b></button>`).join('')}
   </div>
   <button id="garageReset" hidden>초기화</button>
  </div>
  <section id="garageCompare" aria-label="차량 비교" hidden>
   <div class="gb-compare-head">
    <h2>차량 비교</h2>
    <button id="garageCompareToggle" type="button" aria-controls="garageSideBySide"></button>
    <button id="garageClear" type="button">선택 해제</button>
   </div>
   <div id="garagePicks" aria-live="polite"></div>
   <div id="garageSideBySide" hidden></div>
  </section>
  <div class="gb-summary">
   <span role="status">검색 결과 <b id="garageCount"></b>종</span>
   <span>기본 성능 10점 만점 · 판매가는 미등록 차량 기준</span>
  </div>
  <p class="gb-scan-tip">같은 모델도 추적기가 다를 수 있어요. 탑승 전 WAiNK로 확인하세요.</p>
  <div id="garageTracker" hidden><div class="lineup">${trackerShortcut()}</div></div>
  <div id="garageCustoms" hidden>${btn('read:customs','와이드바디와 특수 튜닝 · 일반형 개조 범위 보기 '+I('ChevronRight',16),'cx-more')}</div>
  <div id="garageResults"></div>
  <div id="garageEmpty" hidden>${I('Search',25)}<p>일치하는 차량이 없어요.</p><button>검색·필터 초기화</button></div>
  <button id="garageMore" hidden></button>
 </div>`
 $('garageClear').onclick=()=>{
  if($('notice').textContent===pickHint)$('notice').hidden=true
  S.gbCompare=[]
  S.gbOpen=false
  showComparison()
  checkpoint()
 }
 $('garageCompareToggle').onclick=()=>{
  S.gbOpen=!S.gbOpen
  showComparison()
  checkpoint()
 }
 const handlePick=ev=>{
  const button=ev.target.closest('[data-gb-pick]')
  if(button)pickCar(button.dataset.gbPick)
 }
 $('garagePicks').onclick=$('garageResults').onclick=handlePick
 $('garageQuery').oninput=ev=>{
  // Keep room above the input even when filtering reduces the list to zero rows.
  root.style.setProperty('--gb-search-top',root.scrollTop+'px')
  S.q=ev.target.value
  S.gbLimit=batch
  draw()
  scheduleCheckpoint()
 }
 $('garageType').onchange=ev=>change({gbType:ev.target.value})
 $('garageTrackerType').onchange=ev=>change({gbTracker:ev.target.value})
 $('garageSort').onchange=ev=>change({gbSort:ev.target.value})
 for(const b of root.querySelectorAll('[data-gb-tune]'))b.onclick=()=>change({gbTune:S.gbTune===b.dataset.gbTune?'':b.dataset.gbTune})
 for(const button of root.querySelectorAll('[data-gb-scope]'))button.onclick=()=>change({gbScope:button.dataset.gbScope})
 $('garageReset').onclick=$('garageEmpty').querySelector('button').onclick=()=>{
  $('garageQuery').value=$('garageType').value=$('garageTrackerType').value=$('garageSort').value=''
  change({q:'',gbType:'',gbTracker:'',gbSort:'',gbScope:'',gbTune:''})
 }
 $('garageMore').onclick=()=>{
  S.gbLimit=(S.gbLimit||batch)+batch
  draw(true)
  checkpoint()
 }
 draw()
 root.scrollTop=S.boardTop||0
}
function leave(){
 const root=$('vehiclesBook')
 root.style.removeProperty('--gb-search-top')
 root.hidden=true
 root.replaceChildren()
}
return {render,leave}
})()
