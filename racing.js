// Race limits are applied to the selected build, never to the other surface or a sibling trim.
;(()=>{
 'use strict'
 const {cars,entries,rules}=D.raceGuide, photos=window.GuidePhotos, tuning=window.Tuning
 const groups={...D.field.racing.groups,trial:{label:'기록 도전'}}
 const keyFor=group=>[...entries.values()].find(r=>r.group===group)?.id
 const first=keyFor('street')
 const fmt=n=>'$'+n.toLocaleString('en-US')
 const link=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`
 const pin=(id,label)=>`<a data-race-map="map-${id}" href="/map?focus=map-${id}">${label} ↗</a>`
 const shops={...tuning.shops,'008':'투 휠 퓨리 모터스포츠','013':'더트 머천츠'}
 const ref={
  venues:'https://gta6playertools.com/locations/races',
  choices:'https://gameoncue.com/stories/gta-6-best-racing-cars-bikes-race-rating-guide',
  raceway:'https://www.strategyguides.app/guides/gta-6/gta-6-gellhorn-raceway-keep-it-pg',
  boone:'https://allthings.how/gta-6-boone-speedway-races/',
  mud:'https://gta6-life.com/en/guides/gta-6-thrillbilly-mud-club-races/',
  dirt:'https://allthings.how/gta-6-best-vehicle-animal-crackers/',
  derby:'https://allthings.how/gta-6-demolition-derby/',
  trial:'https://www.powerpyx.com/gta-6-all-race-challenge-locations-gold-medals/',
  drag:'https://gta6smash.com/guides/gta-6-supercar-races-dragway-quarter-mile-es9/',
  test:'https://leonidaracing.com/labs/emerus-vs-thrax/'
 }
 const derbyPic='https://static.allthings.how/wp-content/uploads/2026/12/07-d193d-tulip-980.webp'
 const derbyTrack='https://static.allthings.how/wp-content/uploads/2026/12/16-d193d-figure8-track.webp'
 const shopLink=n=>pin('vehicle-mod-shop-'+n,shops[n])
 const sanchez={
  roadRating:630,offroadRating:838,offroad:8.1,road:5.2,speed:5.2,accel:7.8,strength:4,
  label:'GTA6.House',url:'https://gta6.house/library/businesses/dirt-merchants',
  parts:['Engine Upgrade Stage 4','Turbo Upgrade','Transmission Upgrade Level 3','Nitrous Boost','Atomic Advanced Off-Road Tires','Skinny Silencer']
 }
 const names={...tuning.names,'Nitrous Boost':'니트로 부스트','Atomic Advanced Off-Road Tires':'아토믹 어드밴스드 오프로드 타이어'}
 const advice={
  pixel:'출발과 재가속이 빠르고 780·850·999 도심 경주를 한 대로 준비할 수 있어요.',
  comet:'일반형은 도로 767이에요. 4챕터 전시장 차량은 현장 수치를 다시 보세요.',
  rope:'직선 속도를 살리고, 코너 앞에서는 일찍 감속하세요.',
  sultan:'보호 바 두 개는 얼티밋 전용이에요. 일반판은 장착 가능한 부품만 고르고 등급을 다시 확인하세요.',
  node:'직선에 강한 파생형이에요. 일반 스랙스의 출고 등급은 824로 달라요.',
  emerus:'코너에서 앞이 바깥으로 밀릴 때 선택하기 좋은 차예요.',
  widow:'발견 상태로도 850을 넘어요. 항구에서 얻은 이 모델에만 아래 부품값이 적용돼요.',
  thrax:'긴 직선과 드래그에서 속도를 내기 좋아요.',
  sfb:'트랙 휠은 포장도로용이에요. 기록 도전용 니트로는 별도예요.',
  alvino:'스타피시섬에서 구할 수 있는 버니시드 사양이에요. 알비노 V1과 출고 점수가 달라요.',
  truth:'일반 카라카라 4×4는 비포장 536이에요. 차 이름을 끝까지 확인하세요.',
  pickup:'가속과 핸들링에 더해 범퍼와 적재함 케이지로 접촉에 대비해요.',
  kamacho:'기본 내구성이 5.4여서 험로용 부품 네 가지만 더해도 좋아요.',
  outlaw:'비포장 핸들링이 8.4예요. 과하게 방향을 틀면 뒤가 돌 수 있어요.',
  quad:'타이어를 그대로 두고 엔진과 변속기를 중심으로 가속을 높여요.',
  sanchez:'등급이 낮은 경주부터 뛰세요. 아토믹 타이어와 니트로를 쓴 기록은 비포장 약 838이에요.',
  manchez:'전지형 휠을 적용한 조합이에요. 도로용 타이어를 장착했다면 휠부터 확인하세요.',
  bandito:'일반형과 현장 대여차의 수치가 달라요. 대여할 때는 접수 화면이 기준이에요.',
  contender:'흙길과 포장도로가 섞인 코스에서도 산 모양 점수를 확인하세요.',
  buggy:'비포장 상한에 여유가 있어요. 노면이 바뀌는 구간에서는 가속을 나눠서 하세요.'
 }
 const fieldPhotos={rope:'standout-vehicle-027',sultan:'vehicle-spawn-074',thrax:'vehicle-spawn-060',truth:'standout-vehicle-036',kamacho:'standout-vehicle-048',quad:'vehicle-spawn-230',sanchez:'vehicle-spawn-452',comet:'vehicle-spawn-433'}
 const recipe=(key,model,surface)=>key==='sanchez'&&surface==='offroad'?sanchez:tuning.options(model)[surface==='road'?'speed':'offroad']
 function pick(r,code){
  const key=code.replace(/\+$/,''),[id,place]=cars[key],model=D.vehicles.models[D.vehicles.index[id]]
  const [surface,min,max]=r.target?[key==='sanchez'?'offroad':'road']:rules[r.rule]
  const field=surface+'Rating',plan=recipe(key,model,surface)
  const build=code.endsWith('+')?plan:null, stats=build||model.stock
  const name=model.model,photo=photos.guide(id,{node:1,widow:1,truth:1}[key]||0)
  return {key,id,name,model,place,photo,surface,min,max,field,plan,build,stats,rating:stats[field]}
 }
 function parts(c){
  const {key,build}=c
  // Only assign individual parts to a shop when the catalog gives a seller.
  const sellers=Object.entries(build.sellers||{})
  const specific=new Set(sellers.flatMap(([,items])=>items))
  const base=build.parts.filter(item=>!specific.has(item))
  const bike=['manchez','quad','sanchez'].includes(key)?'013':['sfb','alvino'].includes(key)?'008':''
  const line=items=>items.map(i=>`<li>${names[i]} <small lang="en">${i}</small></li>`).join('')
  return `<div class="rc-kit">
   ${base.length?`<b>${bike?shopLink(bike):'공통 성능·차체 메뉴'}</b><ul>${line(base)}</ul>`:''}
   ${sellers.map(([n,items])=>`<b>${shopLink(n)}</b><ul>${line(items)}</ul>`).join('')}
   ${key==='sanchez'?'<p>휠 → 타이어 스타일에서 아토믹을, 배기 → 스타일에서 슬림 소음기를 고르세요. 나머지는 성능 메뉴에 있어요.</p>':''}
   ${link(build.url,build.label+' 조합 확인')}</div>`
 }
 const terrain=s=>s==='road'?'도로':'오프로드'
 function card(c,i){
  const {key,id,model,build,field,stats,plan,rating,photo,surface,max}=c
  const base=model.stock
  const special=build?.parts.some(tuning.bar)
  const more=plan&&!build&&plan[field]>max
  const row=(label,k)=>`<div><dt>${label}</dt><dd>${build&&stats[k]!==base[k]?`<small>${base[k].toFixed(1)} →</small> `:''}${stats[k].toFixed(1)}</dd></div>`
  const amount=build?build.cost?fmt(build.cost):'가격 미확인':'추가 비용 없음'
  const extra=fieldPhotos[key]
  const bonus=!build&&plan&&max?`<details class="rc-optional"><summary>${more?'상한이 더 높은 코스용 부품':'추가 개조 부품 보기'} </summary>
   <p>${terrain(surface)} ${base[field]} → ${plan[field]} · ${plan.cost?fmt(plan.cost):'가격 미확인'}${plan.parts.some(tuning.bar)?' · 얼티밋 전용 부품 포함':''}</p>
   ${more?'<p class="rc-warn">이 조합으로는 지금 선택한 경주에 출전할 수 없어요.</p>':''}
   ${parts({...c,build:plan})}</details>`:''
  return `<section class="rc-card" data-race-vehicle="${id}" data-photo-group>
    <div class="rc-pic">${photos.image(photo,c.name+(key==='emerus'?' · 현장':' · 차량 도감'))}<b>${i?'대안':'추천'}</b></div>
    <div class="rc-content">
     <div class="rc-eyebrow">${model.make} · ${build?'성능 개조':'발견 상태'}${special?' · 얼티밋 포함':''}</div>
     <h3>${c.name}</h3>
     <div class="rc-rating"><span>${terrain(surface)} 등급</span><strong>${build?`<small>${base[field]} →</small> `:''}${rating}</strong>${max?`<em>상한까지 ${max-rating}점</em>`:''}</div>
     <dl class="rc-stats">${row('속도','speed')}${row('가속','accel')}${row('핸들링',surface)}${Number.isFinite(stats.strength)?row('내구성','strength'):''}</dl>
     <p>${advice[key]}</p>
     ${more?`<p class="rc-warn">${terrain(surface)} 튜닝 시 ${plan[field]}점으로 상한을 ${plan[field]-max}점 넘어요.</p>`:''}
     ${build?`<details class="rc-parts" open><summary>부품 ${build.parts.length}개 <b>${amount}</b></summary>${parts(c)}</details>`:'<div class="rc-cost">개조비 <b>추가 비용 없음</b></div>'}
     ${bonus}<div class="rc-location">${extra?photos.image(photos.atlas(extra),c.name+' · 발견 장소'):''}<div>${c.place}<br><a href="#${id}">차량 위치와 획득법 ›</a></div></div>
    </div></section>`
 }
 function derby(r){
  const oval=r.id==='race-016'
  return `<div class="rc-derby" data-photo-group>
   <h3>첫 선택은 ’72 튤립</h3><p>대여차 세 대 중 가속과 내구성이 모두 가장 높아요. 개인 차 개조비를 쓸 필요가 없어요.</p>
   ${photos.pair([derbyPic,'타원 트랙 · 튤립 대여 화면'],[derbyTrack,'8자 트랙 · 교차 구간'])}
   <table><caption>대여차별 수치 · 참가비 포함 예시</caption><thead><tr><th>차량</th><th>속도</th><th>가속</th><th>내구성</th><th>합계</th></tr></thead>
   <tbody>${[['’72 튤립','5.7','6.3','6.0',600],['’72 피카도르','5.3','4.9','5.9',300],['’71 파크랜드','4.8','5.5','5.1',500]].map(([n,s,a,h,f])=>`<tr><th>${n}</th><td>${s}</td><td>${a}</td><td>${h}</td><td>${fmt(f+(oval?380:630))}</td></tr>`).join('')}</tbody></table>
   <small>${oval?'타원 트랙 $380':'8자 트랙 $630'} 참가비가 표시된 사례예요. 진행도에 따라 현장 금액을 확인하세요. ${link(ref.derby,'All Things How · 사진과 대여표')}</small></div>`
 }

 const list=[...entries.values()]
 const related=new Map([['ride-fathom-fr36','race-026']])
 for(const r of list)for(const code of r.picks){
  const id=cars[code.replace(/\+$/,'')][0]
  if(!related.has(id))related.set(id,r.id)
 }
 const labels=r=>{
  if(r.target)return '기록 도전 · '+r.target
  const [s,min,max,kind]=rules[r.rule]
  return s?terrain(s)+' '+min+'–'+max+(s==='offroad'&&kind==='비포장'?'':' · '+kind):kind
 }
 const locations={
  '045':'솔턴 집결지','044':'프리웨이 런 집결지','043':'에어포트 런 집결지','055':'겔혼 랠리크로스',
  '011':'머드 클럽 접수처','008':'웨이닝 샌즈','010':'머드 클럽 드래그','014':'머드 클럽 체공',
  '050':'햄릿 BMX','013':'습지 달리기','001':'칼라가산 사이클 지도'
 }
 function event(r){
  const shot=locations[r.id.slice(-3)],group=groups[r.group]
  const boone=r.group==='elimination'||r.id==='race-051'
  const photo=boone?photos.image('https://static.allthings.how/wp-content/uploads/2026/12/12-d165b-pits-tents.webp','분 스피드웨이 피트 · All Things How'):shot?photos.image(photos.atlas(r.id),shot):''
  return `<section class="rc-brief" data-course="${r.id}">
   <div class="rc-bounds"><b>${labels(r)}</b>${pin(r.id,'출발지 지도')}</div>
   <div class="rc-intro">${photo}<div><h2>${r.name}</h2>${r.hint?`<small>${r.hint}</small>`:''}<p>${r.tip}</p></div></div>
   ${r.group==='elimination'?`<p class="rc-caption">현장 대여 시 참가비 포함 예시 · 랜처 $600, 밴디토 $800, 스트리트 블레이저 $900. 아래는 개인 차량 기준이에요. ${link(ref.boone,'대여표와 현장 사진')}</p>`:''}
   ${r.target?'<small>기록 도전은 대전 레이스 40승과 별개예요. 목표 기록은 현장 안내를 우선하세요.</small>':
    `<details><summary>참가 방법과 보상</summary><p>${group.note}</p><p>${r.note}</p></details>`}
  </section>`
 }
 function render(r){
  return event(r)+(r.rule==='derby'?derby(r):r.picks.length?
   `<div class="rc-cards">${r.picks.map((code,i)=>card(pick(r,code),i)).join('')}</div>
   <p class="rc-caption">주행 수치는 10점 만점이고 핸들링은 해당 노면 기준이에요. 부품값에 등록비와 참가비는 포함되지 않아요. 사진은 차종 식별용으로 개조 후 외관과 다를 수 있어요. 눌러서 확대해 보세요.</p>`:'')
 }
 const shortcuts=[
  ['도심 입문 · 780','045','픽셀 엘레지'],['도심 코너 · 850','039','에메루스'],['겔혼 풀 루프','035','에메루스 개조'],
  ['드래그 기록','026','스랙스'],['험로 · 780','005','카라카라 파생형'],['머드 바이크','020','산체스 개조'],
  ['슈퍼바이크','033','SFB 1000 개조'],['파괴전','016','튤립 대여']
 ]
 const readmore=`<section class="rc-quick">
  <h2>다른 경기에서는 뭘 탈까?</h2>
  <div>${shortcuts.map(([label,n,car])=>`<a data-race-jump="race-${n}" href="/tips/racing?race=race-${n}"><small>${label}</small>${car} ›</a>`).join('')}</div>
 </section>
 <section class="rc-timing">
  <div class="rc-eyebrow">겔혼 레이스웨이 · 주행 기록</div><h2>직선은 스랙스, 한 바퀴는 에메루스</h2>
  <table><caption>Leonida Racing의 차량별 주행 시간</caption><thead><tr><th>시험 조건</th><th>스랙스</th><th>에메루스</th></tr></thead><tbody>
  <tr><th>드래그 · 순정</th><td><b>10.644초</b></td><td>11.168초</td></tr>
  <tr><th>드래그 · 개조</th><td><b>10.026초</b></td><td>10.218초</td></tr>
  <tr><th>풀 코스 · 개조</th><td>2:50.870</td><td><b>2:49.585</b></td></tr></tbody></table>
  <p>드래그는 니트로 없이 각 6회 평균이에요. 풀 코스는 같은 운전자가 니트로와 지름길을 쓴 각 1회 기록이라 주행선에 따라 차이가 날 수 있어요.</p>
  <p>시험차 스랙스의 개조 등급은 881이에요. 이 글의 883 조합으로 같은 기록이 나온다는 뜻은 아니에요. ${link(ref.test,'시험 조건과 기록 원문')}</p>
 </section>
 <section class="rc-timing">
  <div class="rc-eyebrow">핫로드 빌드 · 엘리트</div><h2>속도 9.9인 FR36이 출발도 빠를까?</h2>
  <table><caption>두 차에 같은 드래그 키트를 적용한 메뉴 수치 · 10점 기준</caption>
   <thead><tr><th>항목</th><th>FR36</th><th>스랙스</th></tr></thead><tbody>
   <tr><th>속도</th><td><b>9.9</b></td><td>9.7</td></tr>
   <tr><th>가속도</th><td>8.1</td><td><b>9.0</b></td></tr>
   <tr><th>아스팔트 핸들링</th><td>2.5</td><td><b>6.5</b></td></tr></tbody></table>
  <p>FR36은 긴 직선에서 속도를 뽑는 재미가 있어요. 가속도와 코너링은 스랙스가 앞서요. 짧은 드래그의 승부는 속도 점수만으로 알 수 없어요.</p>
  <p>US-82에서 니트로 없이 달린 기록은 엘리트 FR36이 187.48mph(약 302km/h), <strong>순정 스랙스</strong>가 168.43mph(약 271km/h)예요. 이 테스트에서는 스랙스에 키트를 장착하지 않았어요. ${link('https://rarethief.com/gta-vi-what-is-the-fastest-car/','Rare Thief · 측정 조건')}</p>
  <p><a href="/vehicles/ride-fathom-fr36">FR36 위치와 키트 장착법 →</a> · <a href="/vehicles/ride-truffade-thrax">스랙스 획득법 →</a></p>
 </section>
 <details class="rc-sources"><summary>추천 기준과 참고 자료</summary>
 <p>코스의 참가 차종과 도로·오프로드 등급을 먼저 맞추고, 직선 속도와 재가속, 코너링, 충돌 때의 내구성을 비교해 골랐어요. 코스별 추천은 편집부의 판단이며 전체 차량을 주행해 매긴 순위는 아니에요.</p>
 <p>개조 전에는 차량 정보에서 같은 이름의 파생형인지 살펴보세요. 정비소에서 먼저 성능 부품을 고르고, 지정된 휠과 차체 부품을 맞춘 뒤 최종 등급을 확인하세요. 부품 일부만 장착한 경우와 패치 이후에는 접수 화면을 우선하세요.</p>
 <p>차량 사진과 수치는 차량 도감에서, 현장 사진은 지도와 제보 자료에서 가져왔어요. 분 스피드웨이와 파괴전의 현장 사진은 All Things How를 참고했어요. 산체스는 더트 머천츠 조합의 보고값이며 가격은 확인되지 않았어요.</p>
 <div class="rc-refs">${Object.entries({venues:'전체 코스',choices:'차종과 등급',raceway:'겔혼 입문·랠리크로스',boone:'탈락전',mud:'머드 클럽',dirt:'크로스컨트리',derby:'파괴전',trial:'기록 도전',drag:'드래그 목표'}).map(([k,v])=>link(ref[k],v)).join('')}
 ${link('https://leonidaracing.com/guide/mod-shops/','정비소별 부품')}${link('https://www.vicepaddock.com/en/mod-shops/dirt-merchants','더트 머천츠')}</div></details>`
 const path='/tips/racing', title='GTA6 레이싱 추천 차량과 코스별 튜닝'
 const description='도심과 겔혼 서킷부터 머드 클럽과 파괴전까지 대전 레이스 40개와 기록 도전 13개의 추천 차종, 등급 제한, 개조 부품과 비용을 확인하세요.'
 const header=`<div class="rc-head"><span>레이싱 가이드　/　대전 40 · 기록 도전 13</span><h1>코스별 추천 차량과 튜닝</h1><a href="#vehicle-ratings">산과 도로 중 어느 점수로 참가할까?</a></div>`
 const byGroup=key=>list.filter(r=>r.group===key)
 const html=`<article class="learn rc-page">${header}
 <div class="rc-select"><label>경기 종류<select id="rc-group">${Object.entries(groups).map(([k,g])=>`<option value="${k}">${g.label} (${byGroup(k).length})</option>`).join('')}</select></label>
 <label>코스<select id="rc-course"></select></label></div>
 <div data-rc-view></div>${readmore}</article>`
 function mount(root,api){
  const view=root.querySelector('[data-rc-view]'),group=root.querySelector('#rc-group'),course=root.querySelector('#rc-course')
  const draw=r=>{
   group.value=r.group
   course.innerHTML=byGroup(r.group).map(p=>`<option value="${p.id}">${p.name}</option>`).join('')
   course.value=r.id
   view.innerHTML=render(r)
   for(const a of view.querySelectorAll('a[href^="#"]')){
    const id=a.getAttribute('href').slice(1)
    a.dataset.go=id
    a.href=api.urlFor(id)
   }
   photos.mount(view,api.worldLight)
  }
  for(const a of root.querySelectorAll('[data-race-jump]')){
   a.onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
    e.preventDefault()
    api.navigate('racing-guide',{rcRace:a.dataset.raceJump})
   }
  }
  view.addEventListener('click',e=>{
   const a=e.target.closest('[data-race-map]')
   if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
   e.preventDefault()
   api.openMap(a.dataset.raceMap)
  })
  function change(id){
   if(api.S.rcRace===id)return
   // The course is already in history. Only save again when the reader scrolled.
   const moved=history.state?.options?.boardTop!==root.scrollTop
   api.travel(()=>{api.S.rcRace=id;draw(entries.get(id))},false,moved)
  }
  group.onchange=()=>change(keyFor(group.value))
  course.onchange=()=>change(course.value)
  draw(entries.get(api.S.rcRace)||entries.get(first))
 }
 function staticHTML(){
  const examples=new Map()
  const sections=Object.entries(groups).map(([k,g])=>{
   const rows=byGroup(k).map(r=>{
    const selected=r.picks.map((code,i)=>{
     const c=pick(r,code)
     if(!examples.has(code))examples.set(code,card(c,i))
     return c.name+' '+c.rating+(c.build?' (개조)':'')
    })
    return `<li><a href="${path}?race=${r.id}">${r.name}</a> · ${labels(r)} · ${pin(r.id,'지도')}<p>${selected.join(' / ')} ${r.tip}</p></li>`
   })
   return `<section><h2>${g.label}</h2><p>${g.note||''}</p><ol>${rows.join('')}</ol></section>`
  })
  return `<article class="learn rc-page">${header}<p>${description}</p>${sections.join('')}<h2>차량과 개조 부품</h2><div class="rc-cards">${[...examples.values()].join('')}</div>${derby(entries.get('race-016'))}${readmore}</article>`
 }
 const keywords=['레이싱 레이스 경주 추천차 튜닝 개조 오프로드 슈퍼카 머드클럽 솔턴 그레이슨 500 700 780 850 999 도로등급 오프로드등급 드래그 FR36 핫로드 엘리트 슈퍼바이크 파괴전 탈락전 기록도전 등급',...list.map(r=>r.name),...Array.from(related.keys(),id=>D.vehicles.models[D.vehicles.index[id]].model)].join(' ')
 window.RaceGuide={id:'racing-guide',path,title,description,keywords,html,staticHTML,mount,entries,related,firstFor:keyFor,pick,render}
})()
