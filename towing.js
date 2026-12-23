;(()=>{
 'use strict'
 const P=window.GuidePhotos
 const book={
  id:'towing',path:'/tips/towing',title:'GTA6 방치 차량 견인·수리와 내 차 등록',
  description:'시동이 안 걸리는 차를 어떻게 정비소에 넣을까요? 햄릿 밴시와 바이스 시티 방치 엘레지 위치, 견인차·지게차·트레일러 조작, 수리비와 등록 조건을 확인하세요.',
  keywords:'고급 추적기 일반 추적기 키 클로너 랜디 데일 맘바 버려진 차 폐차 복원 고장차 고철 폐차장 방치차량 렉카 견인 트럭 견인차 양키 벤슨 지게차 텔레핸들러 평판차 트레일러 윈치 손으로 밀기 수리 차고 등록비 페이 스프레이 페이앤스프레이 닥 허드슨 헤르메스 크레인 굴착기 햄릿 코메트 밴시 방치 엘레지 션터스 스카이라인 Shunters Skyline Elegy tow truck towing forklift flatbed Pay n Spray',
  related:new Set(['car-retro-11','car-retro-5','car-driveshaft-famous-7','ride-bravado-youga-74','ride-imponte-77-phoenix','ride-annis-90-elegy','g-moses','car-wyman-start','car-driveshaft-famous-4','ride-interstate-yankee-80','ride-th42-telehandler','ride-lifta','ride-schyster-deviant','car-ripped-shredded-10','car-ripped-shredded-11','ride-pfister-comet-88','ride-albany-hermes-50'])
 }
 const part=(title,body)=>'<section class="lr-group"><h2>'+title+'</h2>'+body+'</section>'
 const qa=(key,title,body)=>'<details data-tw-q="'+key+'"><summary><span>'+title+'</span></summary><div class="lr-body">'+body+'</div></details>'
 const links=(...items)=>'<div class="ag-links">'+items.join('')+'</div>'
 const pin=(id,title)=>'<button type="button" hidden data-tw-map="'+id+'">'+title+' 지도 ↗</button>'
 const guide=(id,title)=>'<a href="#'+id+'">'+title+' ↗</a>'
 const steps=(...lines)=>'<ol>'+lines.map(line=>'<li>'+line+'</li>').join('')+'</ol>'
 const elegyFee=window.VEHICLE_PRICES['ride-annis-90-elegy']?.registration
 const reels=[
  ['orignal_456','DhRTqcsg0p6','헤르메스 내리기 0:11 · 집게로 싣기 0:23'],
  ['quxsak.1','DhNlAj5KD3P','견인차로 끌어오기'],
  ['_painx_06','DgVAiARhLv6','엘레지 싣고 내리기']
 ]
 const fee=window.VEHICLE_PRICES['car-driveshaft-famous-4']?.registration
 // Side views illustrate the attachment points. No game images or vehicle dimensions are implied.
 const wheels=(xs,y,r)=>xs.map(x=>'<circle fill="#171922" cx="'+x+'" cy="'+y+'" r="'+r+'"/><circle fill="currentColor" cx="'+x+'" cy="'+y+'" r="1.5"/>').join('')
 const car=(x,y,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')" color="#ff9db8">'+
  '<path fill="#402839" d="M1 0v-10q1-5 22-7l18-14q3-2 24-1l21 13 16 4 2 15Z"/><path d="m30-17 14-11h18l16 11zM53-27v10M47-12h5"/>'+wheels([21,84],0,8)+'</g>'
 const cab='<path fill="#1d3944" d="M20 73V55l10-23h33v41ZM29 51l6-14h15v14ZM55 37h3v14h-3ZM46 57h5M20 61h6"/>'+wheels([40],73,11)
 const profile=body=>'<svg viewBox="0 0 320 92" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path stroke="#495264" d="M7 85h306"/>'+body+'</svg>'
 const methods=[
  {id:'hook',label:'견인차',title:'견인차에 어떻게 걸어요?',
   art:profile(cab+'<path fill="#1d3944" d="M63 58h73v15H63z"/><path d="M74 58l71-32h15v5h-13L96 58m-28 0 38-14m52-13v19q8 7-2 10l-4-3"/>'+wheels([111],73,11)+car(155,53,16)),
   body:'<p>파란색 <b>’80 양키</b> 뒤에 갈고리가 달린 긴 팔이 있는지 보세요. 운전석에 타면 화면 오른쪽 아래에 <b>Move Arm</b>이 떠요.</p>'+
    steps('차 앞에 견인차를 세우고 두 차가 일직선이 되게 맞춰요. <b>왼쪽 스틱 ↓</b>로 견인 팔을 낮춰요.',
    '천천히 후진하면 갈고리가 자동으로 걸려요. 자꾸 빗나가면 앞으로 조금 나갔다가 다시 똑바로 후진하세요.',
    '<b>왼쪽 스틱 ↑</b>로 앞바퀴가 지면에서 살짝 뜰 만큼만 올려요. 뒤차가 흔들리지 않게 코너는 천천히 크게 돌아요.',
    '정비소 입구에 차를 일자로 세우고 멈춘 뒤 <b>방향키 →</b>로 분리하세요.')+
    '<p class="lr-note">이미 다른 차가 걸려 있나요? 내려서 견인차 운전석 쪽 뒤로 가세요. Release Tow Hook이 뜨면 PS5는 △, Xbox는 Y로 풀 수 있어요.</p>'+
    links(pin('ride-interstate-yankee-80','포트 겔혼 양키'))},
  {id:'lift',label:'지게차',title:'평판차에 경사판이 없어요. 어떻게 올리죠?',
   art:profile(cab+'<path fill="#1d3944" d="M63 55h124v9H63zM63 65h107v8H63z"/>'+wheels([138,162],73,11)+car(75,39)+
    '<path d="M93 50h113V22h5v55h-5V50m6 5h9V25h33l12 27h13v23h-68M244 26v25h-19m31-20 7 19m-30 4h27m-30-16 6 12"/>'+wheels([223,265],75,9)),
   body:'<p>흰색 <b>’97 벤슨</b>처럼 짐칸이 고정된 트럭에는 지게차로 차를 올려요. 햄릿 폐차장 안 노란 <b>SCOOP 컨테이너</b> 앞부터 살펴보세요.</p>'+
    steps('평판차 옆에 공간을 남겨 두세요. 지게차에 타서 <b>Move Forks</b>가 뜨면 <b>왼쪽 스틱 ↓</b>로 포크를 낮춰요.',
    '옮길 차의 옆면을 정면으로 보고, 앞뒤 바퀴 사이 중앙에 포크를 밀어 넣어요. <b>왼쪽 스틱 ↑</b>로 살짝 들어 보고 차가 기울면 내려서 위치를 다시 맞춰요.',
    '평판 옆까지 낮게 들고 가세요. 짐칸 높이까지 올려 차를 내려놓고, 일자로 후진해 포크를 빼요.',
    '목적지에서 실린 차에 올라 <b>방향키 →</b>로 고정을 풀어요. 시동이 안 걸리면 내릴 때도 지게차가 필요할 수 있어요.')+
    '<p class="lr-note">팔이 길게 뻗는 대형 장비는 HVY TH42 텔레핸들러예요. 포트 겔혼 보트 야드에서 찾을 수 있어요. 위 순서는 일반 지게차 기준이에요.</p>'+
    links(pin('map-scoop-container-151','지게차 탐색 위치'),pin('map-vehicle-spawn-170','TH42'))},
  {id:'trailer',label:'트레일러',title:'지게차 없이 차를 실을 수 있나요?',
   art:profile('<path fill="#1d3944" d="M14 73V56l22-6 15-17h35v19h38v21zM44 50l11-12h22v12Z"/>'+wheels([35,101],74,10)+
    '<path d="M124 70h19m-9 0 18-10h122v8H145l-4 2m132-6 37 20M269 69l27 15"/>'+wheels([195,217],76,8)+car(158,51)),
   body:'<p><b>뒤에 경사판 두 개가 달린 차량 운반용 트레일러</b>를 찾으세요. 포트 겔혼 웨이스트랜드 오프로드를 마주 보고 오른쪽을 살펴보세요. 다른 차가 실려 있을 수도 있어요.</p>'+
    steps('견인 고리(Tow Hitch)가 달린 픽업에 트레일러를 연결해요. 경사판을 펼 공간을 남기고 평지에 세우세요.',
    '내려서 양쪽 경사판 사이에 서세요. <b>PS5는 △, Xbox는 Y</b>로 경사판을 내려요. 이미 실린 차는 그 차에 타서 방향키 →로 고정을 풀고 내리세요.',
    '차 바퀴를 경사판에 맞춰 중앙까지 몰거나 손으로 밀어 올려요. 분리 안내가 뜨면 고정된 거예요. 경사판을 접고 출발하세요.',
    '정비소에 도착하면 <b>트레일러 뒤쪽이 셔터를 향하게</b> 후진하세요. 경사판을 내린 뒤 실린 차 운전석에 앉아 <b>방향키 →</b>로 고정을 풀어요.',
    '앞으로 밀어 실은 차라면 <b>앞범퍼 쪽</b>으로 가세요. 차를 뒤로 밀면 뒷바퀴부터 경사판을 타고 정비소 쪽으로 내려가요.')+
    links(pin('map-vehicle-mod-shop-014','웨이스트랜드 오프로드'),guide('ride-schyster-deviant','트레일러 찾기'))}
 ]
 const equipment='<div class="tw-methods"><div class="ag-tabs" hidden role="group" aria-label="운반 장비 선택">'+
  methods.map(m=>'<button type="button" data-tw-method="'+m.id+'" aria-controls="tw-'+m.id+'">'+m.label+'</button>').join('')+'</div>'+
  methods.map(m=>'<div id="tw-'+m.id+'" data-tw-panel="'+m.id+'"><h3>'+m.title+'</h3>'+m.art+m.body+'</div>').join('')+'</div>'

 book.html='<article class="learn ag-page tw-page"><div class="lr-lead"><span>꿀팁 모음　/　이동수단</span><h1>버려진 차, 고쳐서 내 차로 만들 수 있나요?</h1>'+
  '<p>시동이 안 걸려도 <b>운전석에 탈 수 있으면</b> 수리를 시도해 볼 만해요. 견인하기 전에 WAiNK로 추적기와 등록비부터 확인하세요. 계속 타려면 수리 후 <b>소유권 등록</b>까지 마쳐야 해요.</p>'+links(guide('restoration','차종별 폐차·방치 차량 복원'))+'</div>'+
  '<section class="ag-first"><h2>처음이라면 어디로 가면 돼요?</h2>'+
  '<p>햄릿의 <b>분 스피드웨이 남동쪽</b>으로 가세요. 페이 앤 스프레이(Pay ’n’ Spray) 옆에 <b>Used Auto Parts</b> 간판이 보여요. 마당에서 ROADSIDE ASSISTANCE라고 적힌 파란 견인차와 흰 평판차를 찾아보세요.</p>'+
  '<p>초록색 컨테이너 옆의 주황색 <b>드라이브샤프트 밴시</b>는 시동이 걸리면 직접 몰고 나올 수 있어요. 바로 옆 가게에선 근처에서 가져온 차를 거절할 수 있으니, 등록하려면 <b>웨스트 바이스데일 카운티</b> 지점으로 가세요. 왓슨 베이에서도 등록 메뉴를 확인할 수 있어요.</p>'+
  links(pin('map-pay-n-spray-005','햄릿 정비소'),pin('car-driveshaft-famous-4','폐차장 밴시'),pin('map-pay-n-spray-007','웨스트 바이스데일 카운티 정비소'),pin('map-pay-n-spray-003','왓슨 베이 정비소'))+'</section>'+
  part('햄릿의 파란 헤르메스',P.pair([P.guide('ride-albany-hermes-50',2),'입구의 노란 컨테이너 위 · @orignal_456 0:11'],[P.guide('ride-albany-hermes-50',5),'트레일러에 실은 모습 · @orignal_456 0:27'])+
   '<p>분 스피드웨이 남동쪽 폐차장 입구를 올려다보세요. 노란 컨테이너 위에 파란 차가 있다면 크레인 갈고리로 밀어 내리세요. 옆으로 쓰러지면 차체를 밀어 세우고 굴착기 집게로 트레일러에 실어요. 파란 차는 수리 후 주행까지 확인됐어요. 남쪽 공터 트레일러에서 찾은 회색 차는 수리비 $1,585를 내고 개조한 사례가 있어요. 두 차 모두 개인 등록은 미확인이에요.</p>'+
   links(pin('ride-albany-hermes-50','경주장 남쪽 공터'),guide('ride-albany-hermes-50','헤르메스 위치와 복원 사진')))+
  part('바이스 시티 방치 엘레지',P.pair([P.atlas('vehicle-spawn-162'),'트레일러 위의 방치 엘레지'],[P.atlas('pay-n-spray-011'),'수리 장소 · 스톡야드 페이 앤 스프레이'])+
   qa('elegy','스카이라인처럼 꾸밀 수 있는 엘레지는 어디에 있나요?',
    steps('잭 오브 하츠 북쪽 <b>NE 4th Ave – A</b> 정류장에서 북서쪽 고속도로 진입로를 향해 걸어가세요.',
     '왼쪽에 초록색 건물, 오른쪽에 <b>Shunters</b>의 파란 간판이 보이는 골목으로 들어가세요. 노란 글씨로 BODY SHOP이라고 적혀 있어요.',
     '흰 철문 사이로 들어가 왼쪽 나무 아래를 보세요. 고속도로 옹벽 앞에 바퀴 더미와 차체 부품 선반이 있어요.',
     '후미등이 양쪽에 두 개씩 달린 쿠페를 찾아 WAiNK로 <b>아니스 ’90 엘레지</b>인지 확인하세요. 색상이나 문짝 상태는 다를 수 있어요.')+
    links(pin('map-bus-stop-061','출발 정류장'),pin('map-vehicle-spawn-162','방치 엘레지'),guide('ride-annis-90-elegy','엘레지 차량 정보')))+
   qa('restore','수리부터 은색 차체에 파란 줄을 넣기까지, 어떤 순서가 좋을까요?',
    steps('시동이 걸리면 직접 몰고 가세요. 안 걸리면 아래 <b>트레일러</b> 탭의 방법으로 차를 실어 워싱턴 비치 페이 앤 스프레이 앞에 내려요.',
     '수리(Repair) 견적부터 확인하세요. 수리비는 워싱턴 비치에서 $1,075, 스톡야드에서 $640, 레오니다 오토 월드에서 $915가 나온 사례가 있어요. 차 상태에 따라 달라져요.',
     '계속 탈 차라면 개조비를 쓰기 전에 <b>소유권 등록</b>부터 마치세요.'+(Number.isFinite(elegyFee)?' 워싱턴 비치에서 수리 전에 등록한 금액은 <b>$'+elegyFee.toLocaleString('en-US')+'</b>로, 수리비와 별도예요.':''),
     '바이스 오토 커스텀에서 차체를 은색으로 칠하고 리버리 편집기에서 보닛 중앙부터 지붕과 트렁크까지 파란 줄 두 개를 나란히 맞춰 보세요. 높은 검은색 리어 윙을 달면 뒷모습도 잘 어울려요.')+
    links(pin('map-pay-n-spray-014','워싱턴 비치 정비소'),pin('map-pay-n-spray-011','스톡야드 정비소'),pin('map-vehicle-mod-shop-009','바이스 오토 커스텀'))))+
  part('견인 전 확인',
   qa('scan','어떤 차가 복원할 만한 차예요?',
    '<p>엔진과 바퀴 네 개가 남아 있고, 밀거나 탈 수 있는 차를 고르세요. 유리나 문짝이 없어도 운전석에는 앉을 수 있어요. 반대로 햄릿 폐차장 수풀 속 <b>스랙스</b>는 뒷바퀴 하나가 빠져 등록에 실패한 사례가 있어요.</p>'+
    '<p><b>방향키 ↑를 길게</b> 눌러 WAiNK를 열고 차를 중앙에 맞춘 뒤 <b>PS5는 R1, Xbox는 RB</b>로 스캔하세요. 추적기(Tracker)와 등록비(Cost to Register)를 보면 지금 소유할 수 있을지 미리 가늠할 수 있어요.</p>')+
   qa('locked','차 문이 잠겼어요. 견인하면 열릴까요?',
    '<p>견인해도 차에 타려면 잠금을 풀어야 해요. 스캔할 때 키 클로너가 필요하다고 뜨면 3챕터에서 랜디의 첫 차량 의뢰를 먼저 마치세요. 멀리 끌고 가기 전에 운전석에 앉을 수 있는지 꼭 확인하세요.</p>'+links(guide('g-clone','키 클로너 얻는 법')))+
   qa('barn','햄릿 말고 낡은 차가 있는 곳도 있나요?',
    '<p><b>앰브로시아 서쪽</b> 농장의 큰 빨간 헛간에는 주황색 레버넌트 건틀렛이 있어요. <b>보난자</b>에서는 흙길 끝 낡은 나무 창고 안에 초록색 마사의 바모스가 있어요. 차를 찾으면 먼저 시동을 걸어 보세요.</p>'+
    links(pin('car-ripped-shredded-11','레버넌트 건틀렛'),pin('car-ripped-shredded-10','마사의 바모스'))))+
  part('장비별 운반법',P.pair([P.atlas('vehicle-spawn-170'),'TH42 텔레핸들러'],[P.atlas('random-event-424'),'견인차로 끌고 가는 모습'])+equipment+
   qa('winch','픽업에 달린 윈치로 끌어도 되나요?',
    '<p>도랑에 빠진 차를 길 위로 당길 때처럼 짧게 쓸 수 있어요. 윈치가 달린 픽업을 차 쪽으로 후진시켜 줄이 걸리면 천천히 앞으로 나가세요. 오래 끌면 줄이 풀릴 수 있으니 먼 정비소까지 갈 땐 견인차나 트레일러를 쓰는 게 편해요.</p>'))+
  part('정비소 입고와 수리',
   '<h3>시동이 안 걸리는데 어떻게 안으로 넣어요?</h3>'+
   steps('페이 앤 스프레이 셔터 바로 앞에 차를 <b>입구와 일직선</b>으로 내려놓고 견인을 푸세요. 견인차를 옆으로 빼서 밀 공간을 만들어요.',
    '문이 닫혀 있으면 <b>수리할 차 운전석</b>에 한 번 앉아 보세요. 셔터가 열리면 다시 내려요.',
    '입구 반대쪽 범퍼에 바짝 붙고 <b>왼쪽 스틱을 차 쪽으로</b> 계속 밀어요. 캐릭터가 차를 밀기 시작해요. 차가 자꾸 비껴가면 다시 타서 앞바퀴 방향을 맞춘 뒤 내려서 밀어 보세요.',
    '차가 정비소 안으로 들어가면 <b>다시 그 차에 타세요.</b> 메뉴에서 수리(Repair)를 선택하고, 색도 바꾸고 싶으면 재도색(Respray)을 고르세요.')+
   qa('nearby','근처에서 가져온 차라며 수리를 거절하면요?',
    '<p>출발지와 너무 가까운 지점에서는 서비스를 거절할 수 있어요. 같은 곳에서 계속 밀지 말고 다른 동네의 페이 앤 스프레이로 옮기세요. 햄릿 밴시는 왓슨 베이 지점에서 등록 메뉴가 열린 사례가 있어요.</p>')+
   qa('parts','수리했는데 녹이 남고 부품도 빠져 있어요.',
    '<p>일시 정지 메뉴의 <b>차량 → 개조소(Vehicles → Mod Shops)</b>에서 차에 맞는 매장을 찾아보세요. 해당 매장에서 차체, 휠, 실내, 엔진 메뉴를 열고 복원할 수 있는 부품을 확인하세요. 일부 특수 차량은 도색해도 낡은 외관이 남아요.</p>'+
    '<p>바이스 시티 리틀 쿠바의 유로폼 오토모티브(Euroform Automotive)는 고급 차량을 다루는 개조소예요. 내 차에 맞는 매장으로 표시될 때 이용하세요.</p>'+links(pin('map-vehicle-mod-shop-005','유로폼 오토모티브')))+
   qa('cost','수리비를 내면 등록비도 포함되나요?',
    '<p>따로 내요. 햄릿 밴시는 웨스트 바이스데일 카운티에서 수리비 $145를 내고 재도색을 건너뛴 사례가 있어요.'+(Number.isFinite(fee)?' 이때 별도로 결제한 등록비는 <b>$'+fee.toLocaleString('en-US')+'</b>예요.':'')+' 수리비는 차 상태에 따라 달라지니 결제 전에 견적을 확인하세요.</p>'+links(guide('car-driveshaft-famous-4','밴시 복원 상세 공략'))))+
  part('내 차로 등록',
   '<h3>수리한 차는 어디서 등록하나요?</h3><p>차고에 빈자리가 있는지 확인하고 WAiNK에 표시된 추적기에 맞춰 가세요.</p>'+
   '<dl><div><dt>추적기 없음</dt><dd><b>2챕터 「모제스」</b>에서 등록을 배운 뒤 포트 겔혼의 모제스 정비소로 가세요. 첫 등록은 무료예요.</dd></div>'+
   '<div><dt>일반 추적기</dt><dd><b>3챕터 초반</b>에 차량 거래가 열리면 페이 앤 스프레이에서 등록 메뉴를 확인하세요.</dd></div>'+
   '<div><dt>고급 추적기</dt><dd>4챕터 「사진/촬영」 이후 랜디의 <b>데일 맘바(Dale Mamba)</b>에서 맘바 GT를 인도하세요. 후속 전화를 받은 뒤 페이 앤 스프레이에서 등록하세요.</dd></div></dl>'+
   '<p>정비소에서 <b>등록(Register)</b>을 선택해 비용을 확인하고, 소유 알림이 뜨면 휴대폰의 <b>Scooter Bros → My Vehicles</b>에서 차량 이름을 확인하세요.</p>'+
   links(pin('g-moses','모제스 정비소'),guide('g-moses','첫 등록과 무료 차고'),guide('g-advanced-tracker','고급 추적기 해제 순서'))+
   qa('wyman','얼티밋 에디션이 있어야 복원할 수 있나요?',
    '<p>일반 방치 차량은 직접 옮겨 수리할 수 있어요. 얼티밋 에디션의 <b>와이먼 의뢰</b>는 지정된 폐차들을 스캔하고 복원을 맡기는 수집 활동이에요.</p>'+links(guide('car-wyman-start','와이먼 의뢰 시작하기'))))+
  part('도움이 될 만한 영상',reels.map(([account,id,label])=>
   '<div class="dr-reel"><div><strong>@'+account+'</strong><small>'+label+'</small></div>'+
   '<a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/reel/'+id+'/" aria-label="@'+account+' 인스타그램 영상 보기 (새 탭)">영상 보기 <span aria-hidden="true">↗</span></a></div>').join(''))+'</article>'
 book.mount=(root,api)=>{
  const page=root.querySelector('.tw-page'),S=api.S
  const each=(selector,fn)=>page.querySelectorAll(selector).forEach(fn)
  function select(method){
   each('[data-tw-method]',b=>b.setAttribute('aria-pressed',b.dataset.twMethod===method))
   each('[data-tw-panel]',p=>p.hidden=p.dataset.twPanel!==method)
  }
  select(methods.some(m=>m.id===S.towMethod)?S.towMethod:'hook')
  page.querySelector('.ag-tabs').hidden=false
  each('[data-tw-method]',b=>b.onclick=()=>{
   S.towMethod=b.dataset.twMethod
   select(S.towMethod)
   api.checkpoint()
  })
  each('[data-tw-map]',b=>{
   if(!api.index.get(b.dataset.twMap)?.hasMap)return
   b.hidden=false
   b.onclick=()=>api.openMap(b.dataset.twMap)
  })
  each('[data-tw-q]',el=>{
   el.open=!!S.towQuestions?.includes(el.dataset.twQ)
   el.ontoggle=()=>{
    // Opening saved questions during Back navigation also emits toggle.
    if(!page.isConnected||el.open===!!S.towQuestions?.includes(el.dataset.twQ))return
    S.towQuestions=Array.from(page.querySelectorAll('details[open]'),q=>q.dataset.twQ)
    api.checkpoint()
   }
  })
 }
 window.TowingGuide=book
})()
