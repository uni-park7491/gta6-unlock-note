// Editorial groupings reuse guide IDs, photos and prices. There is no second save list.
;(()=>{
 'use strict'
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const norm=s=>s.toLowerCase().replace(/[^가-힣a-z0-9]/g,'')
 const labels={all:'전체',find:'특별한 외형',build:'직접 꾸미기',like:'닮은꼴'}
 const cars=[
  ['ride-karin-futo','build','이니셜 D','후토 ’85','후지와라 타쿠미의 AE86','키 렌토 · 햄릿 견인 보관소','차체 아래쪽이 검은 투톤 후토를 구하세요. 상단을 흰색으로 칠하고 검은 미러와 어두운 휠을 맞춰 보세요.','Initial D 이니셜디 하치로쿠 두부차 애니 만화 드리프트 트레노'],
  ['ride-maibatsu-penumbra-paul-walker-tribute','find','분노의 질주','페넘브라 FF','브라이언의 이클립스','베스푸치 아일랜드 · 저택 서쪽 차고','연두색에 검은 보닛, 옆면 그래픽이 단서예요. 모제스가 첫 등록 때 재도색을 요구할 수 있으니 다른 차로 먼저 연습하세요.','Fast and Furious 폴 워커 브라이언 오코너 미쓰비시 Eclipse'],
  ['ride-vapid-montagne-xl','find','쥬라기 공원','몽타뉴 XL','공룡 투어용 익스플로러','밀포트 · 체스트넛 드라이브','교회 근처 온실이 있는 집 앞마당에서 빨간 지붕과 노랑·초록 배색의 SUV를 찾으세요. 뒤쪽의 RAWWRR 번호판을 확인하고 등록 전에 사진을 남겨 두세요.','Jurassic Park 쥬라기공원 쥐라기 공룡 투어카 포드 Explorer'],
  ['car-leonida-man-16','find','고스트버스터즈','고스트 익스포즈드 파크랜드','유령 사냥차 엑토 1','카프리 · 할로윈 장식 집','지붕의 해골과 현관 앞 호박을 찾아보세요. 진입로에 있는 왜건의 유령 무늬를 스캔한 뒤 바이스 바이닐에서 도색 해금 여부를 확인하세요.','Ghostbusters Ecto-1 고스트 버스터즈 유령 사냥차 스푸크드 아웃'],
  ['ride-albany-cereza-manana','find','스카페이스','세레사 마냐나','토니 몬타나의 빨간 오픈카','오션 비치 · 선라이트 모텔과 부두','모텔에서 빨간 차가 떠나는 장면을 본 뒤 왁스먼 섬 부두의 보트 트레일러 사이를 살펴보세요. 트렁크 안에는 하와이안 셔츠도 있어요.','Scarface 토니 몬태나 알 파치노 하와이안 셔츠'],
  ['car-driveshaft-famous-3','find','크리스틴','드라이브샤프트 디배니티','스티븐 킹의 붉은 클래식카','레너드 카운티 · 북쪽 헛간','흰색 지붕과 붉은 차체가 짝을 이룬 차예요. 영화 속 플리머스 퓨리와 비교할 때는 앞쪽의 둥근 램프와 뒷날개를 살펴보세요.','Christine 플리머스 퓨리 공포 영화'],
  ['car-street-racer-14','build','배트맨','쓰나미 조루쏘','배트모빌 스타일','피콕 에스테이츠 · 저택 차고','갈색 차고 문을 연 뒤 조루쏘를 확보하세요. 무광 검정 차체에 큰 리어 윙과 오프로드 휠을 조합하면 낮고 넓은 인상이 살아나요.','Batman Batmobile 배트카 다크 나이트'],
  ['car-ripped-shredded-1','build','존 윅','아나키스트 도미네이터','존 윅의 머스탱 스타일','크로스타운 · 다층 주차장 옥상','노란 L3 표지 앞에 선 검은 차를 찾으세요. 원래의 붉은 무늬를 흰색 두 줄 무늬로 바꿔 영화 속 차의 분위기를 낼 수 있어요.','John Wick 포드 머스탱 Mustang 키아누 리브스 트윈 스트라이프'],
  ['car-all-terrain-11','build','쥬라기 공원','낸시의 크롤러','공원 관리용 지프 스타일','매니페스트 캐니언 → 그레이슨','통신탑 메시지를 읽고 초록 차고에서 크롤러를 꺼내세요. 회색 차체에 빨간 사선 무늬와 빨간 휠을 조합해 보세요.','Jurassic Park 지프 랭글러 Jeep 공룡 쥐라기'],
  ['car-driveshaft-famous-7','build','분노의 질주','드라이브샤프트 건틀렛','돔의 검은 머슬카 스타일','그레이슨 · 주택 옆','파랑과 노랑이 섞인 차의 보닛 위로 커다란 엔진이 솟아 있어요. 돌출된 엔진을 살리고 검게 칠하면 돔의 차저에 가까워져요.','Fast and Furious 도미닉 토레토 빈 디젤 닷지 차저 Charger'],
  ['car-ripped-shredded-11','like','분노의 질주','레버넌트 건틀렛','돔의 차저 데이토나','앰브로시아 · 서쪽 헛간','낡은 주황색 차의 옆모습을 확인하세요. 길게 뻗은 앞부분과 트렁크보다 훨씬 높게 솟은 뒷날개가 닮았어요.','Fast and Furious 더 맥시멈 닷지 차저 데이토나 Daytona 도미닉'],
  ['car-demolition-derby-1','like','매드 맥스','아포칼립스 스탤리언','황무지를 달리는 인터셉터','모로 · 러먹스 카운티 북쪽 차고','거친 타이어와 녹슨 차체, 보닛 위로 튀어나온 흡기구를 보세요. 황무지를 달리는 영화 속 추격차와 비교하기 좋은 차예요.','Mad Max 매드맥스 분노의 도로'],
  ['car-ripped-shredded-12','like','스모키와 밴디트','소어링 피닉스','밴디트의 트랜스 앰','왓슨 베이 · 흰색 차고','쌓인 상자 뒤에서 차고 문 오른쪽 버튼을 찾으세요. 문이 열리면 보닛의 장식과 돌출된 엔진을 확인하고 출구의 상자를 치우세요.','Smokey and the Bandit 스모키 앤 더 밴딧 폰티악 트랜스앰'],
  ['ride-osprey-journey-78','like','브레이킹 배드','저니 ’78','월터와 제시의 캠핑카','포트 겔혼 · 해변','해변에 세워진 각진 캠핑카를 찾아보세요. 베이지색 바탕과 옆으로 길게 이어지는 띠가 드라마 속 차를 떠올리게 해요.','Breaking Bad 월터 화이트 제시 핑크맨 드라마 RV']
 ]
 const byId=new Map(D.guides.map(g=>[g.id,g]))
 const entries=cars.map(([id,kind,work,car,subject,where,tip,aliases])=>{
  const g=byId.get(id)
  const scene=['ride-vapid-montagne-xl','ride-osprey-journey-78'].includes(id)
  const image=(scene&&g.pics.find(([t])=>t==='현장')?.[1])||g.pics.find(([t])=>t==='차량')?.[1]
  const words=[work,car,subject,aliases].join(' ')
  return {id,kind,work,car,subject,where,tip,image,words,search:norm([words,g.en,g.title,g.region,where,tip].join(' '))}
 })
 const entryById=new Map(entries.map(x=>[x.id,x]))
 const book={
  id:'screen-cars',path:'/vehicles/screen-cars',title:'GTA6 영화·애니 속 유명 차량 도감',
  description:'이니셜 D의 후토부터 분노의 질주에 등장한 차를 닮은 페넘브라까지, 작품별 차량 위치와 꾸미는 법을 찾아보세요.',
  keywords:'영화차 유명한 차 드라마 만화 명차 영화 차량 도감 '+entries.map(x=>x.words).join(' '),
  entries:entryById
 }
 function card(c){
  const fee=window.VEHICLE_PRICES[c.id]?.registration
  const extra=c.id==='ride-karin-futo'?'<a href="#drift">드리프트 연습 ↗</a>':c.id==='ride-albany-cereza-manana'?'<a href="#outfit-scarface">셔츠 공략 ↗</a>':''
  return '<article class="sc-card" data-sc-id="'+c.id+'" data-style="'+c.kind+'">'+
   '<a class="sc-content" href="#'+c.id+'"><div class="sc-image"><span>준비중</span>'+
   (c.image?'<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+esc(c.image)+'" alt="'+esc(c.car)+' 게임 차종 참고">':'')+
   '<small>'+labels[c.kind]+'</small></div><div class="sc-info"><p>'+esc(c.work)+'<span hidden>완료</span></p><h2>'+esc(c.car)+'</h2><b>'+esc(c.subject)+'</b>'+
   '<p class="sc-where">'+esc(c.where)+'</p><div>'+esc(c.tip)+'</div></div></a>'+
   '<div class="sc-actions"><a href="#'+c.id+'">획득 공략 ↗</a>'+extra+'<button hidden data-sc-map="'+c.id+'">지도 보기</button></div>'+
   '<button type="button" class="sc-spec" hidden data-act="specs:'+c.id+'">차량 정보'+(Number.isFinite(fee)?' · 등록비 $'+fee.toLocaleString('en-US'):'')+'</button></article>'
 }
 book.html='<article class="learn sc-page"><div class="lr-lead"><span>차량 도감　/　영화 · 애니 · 드라마</span><h1>작품 속 유명 차량</h1>'+
  '<p>어떤 차를 찾아야 할지 작품명으로 검색해 보세요. 사진은 게임 속 차종 기준이에요. 직접 꾸미는 차는 튜닝 전 모습으로 보여드려요.</p></div>'+
  '<div class="sc-tools" hidden><label>작품이나 차 찾기<input type="search" autocomplete="off" placeholder="이니셜 D, 배트모빌, 분노의 질주"></label>'+
  '<div class="rd-switch" aria-label="차량 분류" role="group">'+Object.entries(labels).map(([kind,t])=>'<button data-sc-filter="'+kind+'">'+t+'</button>').join('')+'</div>'+
  '<div role="status"></div></div><p class="sc-empty" hidden>해당하는 차량이 없어요. <button>전체 보기</button></p>'+
  '<section class="sc-grid" aria-label="작품별 차종">'+entries.map(card).join('')+'</section>'+
  '<p class="sc-end">작품과의 연관성은 게임에서 발견한 도색과 소품, 팬들이 시도한 튜닝, 외형의 유사성을 바탕으로 분류했어요. 공식 제휴 여부는 확인되지 않았어요.</p>'+
  '<div class="lr-links"><a href="#garage">차량 도감</a><a href="#vehicles">이동수단 공략</a><a href="#drift">후토 드리프트 연습</a></div></article>'
 book.mount=(root,api)=>{
  const page=root.querySelector('.sc-page'),tools=page.querySelector('.sc-tools'),input=tools.querySelector('input')
  const empty=page.querySelector('.sc-empty')
  const cards=[...page.querySelectorAll('.sc-card')]
  tools.hidden=false
  input.value=api.S.screenTerm||''
  let kind=api.S.screenKind||'all'
  const onError=img=>{img.hidden=true}
  page.addEventListener('error',ev=>{if(ev.target.matches('.sc-image img'))onError(ev.target)},true)
  for(const el of cards){
   const id=el.dataset.scId,img=el.querySelector('img')
   if(img?.complete&&!img.naturalWidth)onError(img)
   el.querySelector('.sc-info span').hidden=!api.state.done.has(id)
   el.querySelector('[data-sc-map]').hidden=!api.index.get(id)?.hasMap
   el.querySelector('.sc-spec').hidden=false
  }
  function update(){
   const terms=input.value.trim().split(/\s+/).map(norm).filter(Boolean)
   const counts={all:0,find:0,like:0,build:0}
   for(const el of cards){
    const c=entryById.get(el.dataset.scId)
    const found=terms.every(t=>c.search.includes(t))
    if(found){counts.all++;counts[c.kind]++}
    el.hidden=!found||(kind!=='all'&&kind!==c.kind)
   }
   for(const button of tools.querySelectorAll('[data-sc-filter]')){
    const key=button.dataset.scFilter
    button.setAttribute('aria-pressed',String(key===kind))
   }
   tools.querySelector('[role=status]').textContent=counts[kind]+'대 · '+({all:'찾는 차를 누르면 공략이 열려요.',find:'독특한 도색이나 소품이 있는 차량이에요.',build:'게임에서 직접 색과 부품을 맞춰 보세요.',like:'작품 속 차와 생김새가 비슷해요.'})[kind]
   empty.hidden=counts[kind]!==0
   api.S.screenKind=kind
   api.S.screenTerm=input.value
   api.checkpoint()
  }
  input.oninput=update
  page.onclick=ev=>{
   const filter=ev.target.closest('[data-sc-filter]'),map=ev.target.closest('[data-sc-map]')
   if(filter){kind=filter.dataset.scFilter;update()}
   if(map)api.openMap(map.dataset.scMap)
  }
  empty.querySelector('button').onclick=()=>{kind='all';input.value='';update();input.focus()}
  update()
 }
 window.ScreenCars=book
})()
