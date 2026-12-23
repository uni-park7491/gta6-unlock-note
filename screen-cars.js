// Editorial groupings reuse guide IDs, photos and prices. There is no second save list.
;(()=>{
 'use strict'
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const norm=s=>s.toLowerCase().replace(/[^가-힣a-z0-9]/g,'')
 const labels={all:'전체',find:'특별한 외형',build:'직접 꾸미기',like:'닮은꼴'}
 const cars=[
  ['ride-karin-futo','build','이니셜 D','후토 ’85','후지와라 타쿠미의 AE86','키 렌토 · 햄릿 견인 보관소','차체 아래쪽이 검은 투톤 후토를 구하세요. 상단을 흰색으로 칠하고 검은 미러와 어두운 휠을 맞춰 보세요.','Initial D 이니셜디 하치로쿠 두부차 두부점 카린 캐런 투톤 애니 만화 드리프트 트레노'],
  ['ride-annis-90-elegy','build','분노의 질주 2','엘레지 ’90','브라이언의 스카이라인 스타일','바이스 시티 · 션터스 정비소 뒤','방치된 엘레지를 복원한 뒤 은색 차체에 두 줄 무늬와 파란 하부 조명을 더해 보세요.','Fast and Furious 2 Paul Walker Skyline R32 R34 폴 워커 엘리지 스카이라인 복원 견인 Shunters'],
  ['ride-maibatsu-penumbra-paul-walker-tribute','find','분노의 질주','페넘브라 FF','브라이언의 이클립스','베스푸치 아일랜드 · 저택 서쪽 차고','연두색에 검은 보닛, 옆면 그래픽이 단서예요. 모제스가 첫 등록 때 재도색을 요구할 수 있으니 다른 차로 먼저 연습하세요.','Fast and Furious 폴 워커 브라이언 오코너 미쓰비시 Eclipse'],
  ['ride-vapid-montagne-xl','find','쥬라기 공원','몽타뉴 XL','공룡 투어용 익스플로러','밀포트 · 체스트넛 드라이브','교회 근처 온실이 있는 집 앞마당에서 빨간 지붕과 노랑·초록 배색의 SUV를 찾으세요. 뒤쪽의 RAWWRR 번호판을 확인하고 등록 전에 사진을 남겨 두세요.','Jurassic Park 쥬라기공원 쥐라기 공룡 투어카 포드 Explorer'],
  ['car-leonida-man-16','find','고스트버스터즈','고스트 익스포즈드 파크랜드','유령 사냥차 엑토 1','카프리 · 할로윈 장식 집','지붕의 해골과 현관 앞 호박을 찾아보세요. 진입로에 있는 왜건의 유령 무늬를 스캔한 뒤 바이스 바이닐에서 도색 해금 여부를 확인하세요.','Ghostbusters Ecto-1 고스트 버스터즈 유령 사냥차 스푸크드 아웃'],
  ['ride-albany-cereza-manana','find','스카페이스','세레사 마냐나','토니 몬타나의 빨간 오픈카','오션 비치 · 선라이트 모텔과 부두','모텔에서 빨간 차가 떠나는 장면을 본 뒤 왁스먼 섬 부두의 보트 트레일러 사이를 살펴보세요. 트렁크 안에는 하와이안 셔츠도 있어요.','Scarface 토니 몬태나 알 파치노 하와이안 셔츠'],
  ['car-driveshaft-famous-3','find','크리스틴','드라이브샤프트 디배니티','스티븐 킹의 붉은 클래식카','레너드 카운티 · 북쪽 헛간','흰색 지붕과 붉은 차체가 짝을 이룬 차예요. 영화 속 플리머스 퓨리와 비교할 때는 앞쪽의 둥근 램프와 뒷날개를 살펴보세요.','Christine 플리머스 퓨리 공포 영화'],
  ['car-street-racer-14','build','배트맨','쓰나미 조루쏘','배트모빌 스타일','피콕 에스테이츠 · 저택 차고','갈색 차고 문을 연 뒤 조루쏘를 확보하세요. 두 매장에서 무광 검정 도색과 어두운 휠, 덕테일 스포일러를 맞춰 보세요.','Batman Batmobile 배트카 다크 나이트'],
  ['car-ripped-shredded-1','build','존 윅','아나키스트 도미네이터','존 윅의 머스탱 스타일','크로스타운 · 다층 주차장 옥상','노란 L3 표지 앞에 선 검은 차를 찾으세요. 카프리 클래식에서 차콜색 바탕에 어두운 두 줄과 은색 휠을 맞춰 보세요.','John Wick 포드 머스탱 Mustang 키아누 리브스 트윈 스트라이프'],
  ['car-all-terrain-11','build','쥬라기 공원','낸시의 크롤러','공원 관리용 지프 스타일','매니페스트 캐니언 → 그레이슨','통신탑 메시지를 읽고 초록 차고에서 크롤러를 꺼내세요. 회색 차체에 빨간 사선 무늬와 빨간 휠을 조합해 보세요.','Jurassic Park 지프 랭글러 Jeep 공룡 쥐라기'],
  ['car-driveshaft-famous-7','build','분노의 질주','드라이브샤프트 건틀렛','돔의 검은 머슬카 스타일','그레이슨 · 주택 옆','파랑과 노랑이 섞인 차의 보닛 위로 과급기가 솟아 있어요. 과급기를 남기고 검게 칠하면 돔의 차저에 가까워져요.','Fast and Furious 도미닉 토레토 빈 디젤 닷지 차저 Charger'],
  ['car-ripped-shredded-11','like','분노의 질주 더 맥시멈','레버넌트 건틀렛','돔의 차저 데이토나','앰브로시아 · 서쪽 헛간','낡은 주황색 차의 옆모습을 확인하세요. 길게 뻗은 앞부분과 트렁크보다 훨씬 높게 솟은 뒷날개가 닮았어요.','Fast and Furious 더 맥시멈 닷지 차저 데이토나 Daytona 도미닉'],
  ['car-demolition-derby-1','like','매드 맥스 2','아포칼립스 스탤리언','황무지를 달리는 인터셉터','모로 · 러먹스 카운티 북쪽 차고','거친 타이어와 녹슨 차체, 보닛 위로 튀어나온 흡기구를 보세요. 황무지를 달리는 영화 속 추격차와 비교하기 좋은 차예요.','Mad Max 매드맥스 분노의 도로'],
  ['car-ripped-shredded-12','like','스모키와 밴디트','소어링 피닉스','밴디트의 트랜스 앰','왓슨 베이 · 흰색 차고','쌓인 상자 뒤에서 차고 문 오른쪽 버튼을 찾으세요. 문이 열리면 보닛의 장식과 돌출된 엔진을 확인하고 출구의 상자를 치우세요.','Smokey and the Bandit 스모키 앤 더 밴딧 폰티악 트랜스앰'],
  ['ride-osprey-journey-78','like','브레이킹 배드','저니 ’78','월터와 제시의 캠핑카','포트 겔혼 · 해변','해변에 세워진 각진 캠핑카를 찾아보세요. 베이지색 바탕과 옆으로 길게 이어지는 띠가 드라마 속 차를 떠올리게 해요.','Breaking Bad 월터 화이트 제시 핑크맨 드라마 RV']
 ]
 // One frame per vehicle. The comparison describes the work, not parts for sale.
 const stills={
  'ride-karin-futo':['initial-d','토요타 스프린터 트레노 AE86','흰 문 아래 검은 띠가 앞뒤 범퍼까지 이어져요. 이 장면에선 검은 보닛과 노란 안개등도 눈에 띄어요.','흰색 차체 아래 검은 띠와 카본 보닛을 맞춘 후토예요. 전조등은 고정식이고 두부점 문구는 없어요. · @takutakuzero 0:56'],
  'ride-annis-90-elegy':['skyline','닛산 스카이라인 GT-R R34','은색 차체 옆면의 파란 사선은 뒷바퀴 쪽으로 갈수록 넓어져요. 바닥에도 파란빛이 퍼져요.','게임 사진은 빨간색 기본형이에요. 영화 속 R34의 느낌을 내려면 밝은 은색 바탕과 파란 조명을 먼저 맞춰 보세요.','002889'],
  'ride-maibatsu-penumbra-paul-walker-tribute':['eclipse','미쓰비시 이클립스','연두색 차체와 검은 보닛을 먼저 보세요. 옆문에는 파란색과 흰색 무늬가 휠 사이를 가로질러요.','보닛에 흰 그림이 더해져 있어요. 옆문의 청록색 그래픽이 남아 있는지 확인하고 도색을 보존하세요.','008540'],
  'ride-vapid-montagne-xl':['explorer','포드 익스플로러 XLT','아래는 노란색, 보닛은 초록색이에요. 빨간 줄무늬가 차체 양옆에서 보닛 안쪽을 향해 뻗어요.','지붕은 붉고 보닛은 노란색이에요. 영화와 색 배치가 다르니 옆면에 이어지는 세 가지 색을 확인하세요.','003105'],
  'car-leonida-man-16':['ecto-1','캐딜락 엑토 1','흰 차체의 창문 아래로 빨간 띠가 이어져요. 앞문에는 유령 마크가, 지붕에는 파란 경광등이 보여요.','파크랜드에는 청록색 유령 무늬가 크게 들어가요. 영화 속 엑토 1의 지붕 장비는 사진에 보이지 않아요.','001936'],
  'ride-albany-cereza-manana':['scarface','쉐보레 임팔라 컨버터블','지붕을 내린 진한 붉은색 오픈카예요. 앞쪽을 가로지르는 긴 크롬 범퍼와 두 쌍의 원형 전조등을 보세요.','마냐나는 사각 전조등에 검은 휠을 써요. 지붕을 내린 긴 붉은 차체와 밝은색 좌석을 비교해 보세요.','001144'],
  'car-driveshaft-famous-3':['christine','플리머스 퓨리','붉은 차체의 은색 옆줄과 흰 테가 있는 타이어를 보세요. 전조등은 양쪽에 두 개씩 붙어 있어요.','두 쌍의 둥근 전조등과 흰 지붕이 비슷해요. 옆면 아래쪽에는 넓은 은색 패널이 들어가요.','002477'],
  'car-street-racer-14':['batman','배트모빌 (1989)','앞쪽 중앙의 터빈부터 뒷바퀴 위로 솟은 날개까지, 검은 차체가 낮고 길게 이어져요.','푸른 조루쏘의 낮은 차체를 바탕으로 삼아요. 뒤쪽의 큼직한 날개 대신 작은 덕테일을 미리 비교해 보세요.','016573'],
  'car-ripped-shredded-1':['john-wick','포드 머스탱 (1969)','회색 차체에 검은 그릴과 은색 휠이 대비돼요. 지붕에서 트렁크까지 완만하게 내려가는 옆선을 보세요.','보닛의 빨간 두 줄이 먼저 눈에 띄어요. 머스탱처럼 꾸밀 땐 바탕과 줄무늬의 명도 차를 줄여 보세요.','739596'],
  'car-all-terrain-11':['wrangler','지프 랭글러 사하라 18호','회색 문을 사이에 두고 빨간 사선이 두 줄 들어가요. 휠과 앞유리 테두리도 같은 빨간색이에요.','크롤러는 옆면에 가로 띠가 있어요. 지프처럼 보이려면 빨간 사선 무늬와 휠 색을 맞춰 보세요.','003104'],
  'car-driveshaft-famous-7':['charger','닷지 차저','왼쪽 검은 차가 돔의 차저예요. 보닛 위로 솟은 은색 과급기와 가로로 긴 검은 그릴을 보세요.','처음엔 파란 차체와 노란 무늬가 보여요. 보닛 위로 솟은 과급기를 그대로 두고 검은색을 미리 보세요.','002077'],
  'car-ripped-shredded-11':['daytona','닷지 차저 데이토나','영화 속 차는 짙은 붉은색이에요. 앞쪽은 낮고 뾰족하고, 뒷날개는 지붕 높이까지 솟아 있어요.','주황색 차체와 흰색 줄무늬를 찾으세요. 높은 뒷날개가 데이토나의 옆모습을 살려 주는 핵심이에요.','570886'],
  'car-demolition-derby-1':['interceptor','포드 팰컨 XB GT 인터셉터','검은 보닛 위에 은색 과급기가 튀어나와 있어요. 양쪽의 사각 전조등과 넓은 앞 타이어도 비교해 보세요.','엔진이 훨씬 많이 드러나요. 과급기 높이와 폭이 넓은 타이어를 비교해 보세요.','006900'],
  'car-ripped-shredded-12':['bandit','폰티악 파이어버드 트랜스 앰','검은 차체에 금빛 휠을 조합했어요. 좌우로 갈라진 그릴과 보닛 가운데 낮게 솟은 흡기구를 보세요.','노란 차체에 검은 휠을 달고 있어요. 보닛 위로 솟은 과급기가 영화의 낮은 흡기구보다 훨씬 커요.','002514'],
  'ride-osprey-journey-78':['bounder','플리트우드 바운더','두 칸으로 나뉜 넓은 앞유리 아래를 보세요. 베이지색 차체에 적갈색 띠가 앞면부터 옆면까지 이어져요.','해변의 짙은 갈색 캠핑카예요. 지붕 가까이에 나란히 이어지는 옆창과 옆면의 가로줄을 비교해 보세요.','223265']
 }
 // The same instructions appear on each acquisition page and in the screen-car catalog.
 const shops={
  willie:['vehicle-mod-shop-015','밀포트 남서쪽','원 아이드 윌리','One-Eyed Willie'],
  vice:['vehicle-mod-shop-009','발세로 남동쪽','바이스 오토 커스텀','Vice Auto Customs'],
  vinyl:['vehicle-mod-shop-011','스톡야드','바이스 바이닐','Vice Vinyl'],
  capri:['vehicle-mod-shop-007','카프리 남부','카프리 클래식','Capri Classic'],
  dirt:['vehicle-mod-shop-014','포트 겔혼','웨이스트랜드 오프로드','Wasteland Off-Road'],
  hotrod:['vehicle-mod-shop-012','스톡야드','스톡야드 스피드숍','Stockyard Speedshop'],
  euro:['vehicle-mod-shop-005','리틀 쿠바','유로폼 오토모티브','Euroform Automotive'],
  grayson:['pay-n-spray-018','그레이슨','페이 앤 스프레이',"Pay ’n’ Spray"],
  stockyard:['pay-n-spray-011','스톡야드','페이 앤 스프레이',"Pay ’n’ Spray"]
 }
 const plans={
  'ride-karin-futo':{
   pickup:'police-station-008',
   title:'이니셜 D · 타쿠미의 흑백 AE86',shops:['vice'],
   steps:[
    ['기본 차 고르기','획득 공략의 ② 햄릿 경찰서 옆 견인 보관소에서 문 아래와 범퍼가 검은 일반형 ’85 후토를 찾으세요. 위쪽은 빨강이어도 돼요. 단색 후토에 검은 하단만 따로 넣는 방법은 확인되지 않았어요.'],
    ['매장에 들어가기','내 차로 등록한 후토를 몰고 발세로 남동쪽의 바이스 오토 커스텀으로 들어가세요. PS5는 L1·R1, Xbox는 LB·RB로 상단 탭을 바꿔요.','정비소 지도'],
    ['흰색 차체','Cosmetics → Respray → White에서 초크(チョーク)와 유광(グロス)을 골라 보세요. 옆으로 돌려 문 아래의 검은 띠가 앞뒤 범퍼까지 이어지는지 확인한 뒤 결제하세요.'],
    ['검은 보닛','보닛 → 소재에서 능직 유광 카본(ツイル織りグロスカーボン)을 고르세요. 사진에서는 두 번째 칸이에요. 흰색 펜더 사이로 보닛만 어둡게 보여요.','보닛 소재'],
    ['검은 미러와 옆면','Bodywork → Mirrors에서 블랙 플라스틱을 고르세요. Side Skirts는 옆문 아래의 검은 선을 가리지 않는 모양으로 고르고, 기본형이 더 단정하면 그대로 두세요.'],
    ['휠과 마무리','Wheels → Rim Style → 2피스에서 볼트 클래식(ボルトクラシック)을 찾아 크기 14로 맞춰 보세요. 테두리는 밝고 중앙은 어두운 휠이에요.','휠 모양'],
    ['드리프트는 선택','미끄러지는 세팅도 원하면 Pro Builds → Wheel Kits → Drift Setup을 확인하세요. 기본 표시가는 $5,500이고 할인 적용 사례는 $4,950예요. 외형만 맞추려면 구입할 필요가 없어요.']
   ],
   note:'일본어판 화면을 기준으로 정리했어요. 한국어판의 메뉴 이름과 순서는 다를 수 있어요. 트레노의 팝업 전조등과 두부점 문구는 재현 방법이 확인되지 않았어요.'
  },
  'ride-annis-90-elegy':{
   pickup:'vehicle-spawn-162',
   title:'분노의 질주 2 · 브라이언의 스카이라인',shops:['stockyard','vice'],
   steps:[
    ['방치차 찾기','획득 공략의 ⑦ 션터스 뒤편으로 가세요. 바이스 시티의 NE 4th Ave – A 정류장에서 고속도로 진입로 쪽으로 가세요. 파란 Shunters 간판 뒤 부품 선반 옆에서 ’90 엘레지를 스캔하세요. 차에 손상이 없고 매장에서 수리 안내가 뜨지 않으면 수리는 건너뛰세요.'],
    ['스톡야드에서 수리','시동이 안 걸리면 견인차로 페이 앤 스프레이의 초록 셔터 앞까지 옮기세요. 견인을 풀고 엘레지에 타서 문을 연 뒤, 필요하면 차를 밀어 넣고 다시 타세요. Repair로 수리하고 등록 가능 여부를 확인하세요.'],
    ['발세로에서 도색','등록을 마치고 바이스 오토 커스텀으로 가세요. Cosmetics → Respray에서 밝은 은색 메탈릭을 고르세요.'],
    ['두 줄 무늬와 푸른 조명','보닛부터 뒤까지 넓은 줄 두 개가 이어지는 무늬를 선택하세요. 구현 사례는 청록색이에요. 파란색이 보이면 영화에 더 가까운 색을 미리 비교해 보세요. 파란 하부 조명과 리어 윙으로 마무리하세요.']
   ],
   note:'영화에 나온 차는 R34이고 게임의 ’90 엘레지는 R32에 가까워요. 은색 차체와 줄무늬를 중심으로 맞추는 방법이에요.'
  },
  'car-driveshaft-famous-7':{
   title:'분노의 질주 · 돔의 검은 차저',shops:['grayson'],
   steps:[
    ['과급기 확인','그레이슨의 목조 주택 뒤 헛간에서 하늘색 바탕에 노란 줄이 있는 건틀렛을 구하세요. 보닛 위 과급기는 이 차에 처음부터 달려 있어요.'],
    ['수리 후 검정 도색','그레이슨 페이 앤 스프레이에서 Repair로 손상부터 고치세요. Respray에서 Black을 선택하고 보닛과 지붕을 살펴보세요. 수리 $580, 재도색 $100이 나온 사례가 있어요.']
   ],
   note:'수리비는 차량 상태에 따라 달라져요. 검정으로 칠해도 지붕에 노란 줄이 남은 사례가 있어요. 스캔이나 수리만으로 내 차가 되지는 않아요.'
  },
  'car-ripped-shredded-1':{
   title:'존 윅 · 차콜색 머스탱',shops:['capri'],
   steps:[
    ['빨간 줄이 있는 차 찾기','다층 주차장 옥상 L3 표지 앞의 검은 도미네이터를 찾으세요. 원래 무늬를 남겨 두고 싶다면 변경 전에 별도 슬롯에 저장하세요.'],
    ['차체와 무늬','카프리 클래식에서 Cosmetics → Respray → Black Charcoal Premium Metallic을 선택하세요. Customizable Liveries → Twin Stripe에서 Shadow Twin Stripe Shaded로 검은 두 줄을 맞추세요.'],
    ['은색 5스포크 휠','Wheels → Rim Style에서 Straight Muscle Fives Alloy를 고르세요. 크기 11에 Rim Colors → Metallic → Ice Color Fill을 쓴 사례예요.']
   ],
   note:'차콜 바탕에 어두운 줄이 은은하게 보이는 조합이에요. 원래의 붉은 줄무늬는 구매 전 미리보기에서 비교하세요.'
  },
  'car-all-terrain-11':{
   title:'쥬라기 공원 · 회색과 빨강의 지프',shops:['dirt'],
   steps:[
    ['낸시의 차고','매니페스트 캐니언 통신탑에서 낸시의 메시지를 먼저 읽으세요. 그레이슨 북동쪽 초록 차고에 6156을 입력해 크롤러를 꺼내세요.'],
    ['회색 차체','포트 겔혼의 웨이스트랜드 오프로드로 가서 Respray에서 Cement Gray의 유광 마감을 고르세요.'],
    ['빨간 사선','사용자 지정 무늬에서 Serpent Crawler를 고르세요. 색상 화면에서 방향키 ↑로 Serpent Crawler 2로 전환해 Diablo 빨강을 적용하세요.'],
    ['빨간 휠','림 색상도 같은 Diablo 빨강으로 맞추세요. 옆에서 차체의 사선과 휠 색이 맞는지 확인하세요.']
   ],
   note:'공원 로고와 차량 번호까지 그대로 재현되는 조합은 아니에요. 초록·노랑 투어 차량을 찾는다면 몽타뉴 XL 공략을 보세요.'
  },
  'car-street-racer-14':{
   title:'배트맨 · 무광 검정 배트모빌 스타일',shops:['hotrod','euro'],
   steps:[
    ['잠금과 소유권','3챕터 「열쇠도 복사, 돈도 복사」에서 얻는 키 클로너로 문을 여세요. 랜디의 「데일 맘바」에서 맘바 GT를 인도한 뒤 고급 추적기 차량 등록이 열렸는지 확인하세요.'],
    ['스톡야드에서 휠','스톡야드 스피드숍에서 Klutz Vintage 타이어에 글자를 빼고 Donut Steelies 림을 고르세요. 림은 Ebony 검정으로 맞춰요. Hot Rod Build – Elite 키트는 핸들링도 바꿔요. 외형만 원한다면 키트를 사기 전에 개별 부품을 고를 수 있는지 먼저 보세요.'],
    ['유로폼에서 도색','리틀 쿠바의 유로폼 오토모티브에서 Cosmetics → Respray → Phantom Solid Matte를 선택하세요. Twin Stripe에서 Licorice를 미리 보고, 앞과 옆 하부 조명에 주황색을 더해 보세요.'],
    ['차체 마무리','앞 범퍼에 Custom Splitter, 뒤 범퍼에 Performance Diffuser를 맞추세요. 옆면은 Dual Finned Skirts, 뒤는 끝이 살짝 들린 덕테일 스포일러를 고르는 조합이에요.']
   ],
   note:'게임 속 조루쏘를 꾸미는 팬 조합이에요. 도색과 차체 부품으로 방탄 성능이 생기지는 않아요.'
  },
  'ride-maibatsu-penumbra-paul-walker-tribute':{
   title:'분노의 질주 · 브라이언의 이클립스 도색 복원',shops:['vinyl'],
   steps:[
    ['원색 보존','연두색 차체, 검은 보닛과 옆면 그래픽이 이미 있으면 도색하지 마세요. 모제스의 첫 등록에서 재도색을 요구할 수 있으니 먼저 별도 슬롯에 저장하세요.'],
    ['등록 후 색이 바뀌었다면','다른 무늬나 도색을 구매하기 전에 등록한 페넘브라 FF를 스톡야드 바이스 바이닐로 가져가세요. 손상됐다면 수리한 뒤 Restore Paint Job 안내가 뜨는지 확인하세요.'],
    ['복원 결과 확인','원래 도색 복원 비용이 $185로 나온 사례가 있어요. 승인하기 전에 내 화면의 금액을 보고, 작업 후 옆면 그래픽까지 돌아왔는지 확인하세요.']
   ],
   note:'원색만 돌아오거나 복원 안내가 뜨지 않는 경우도 있어요. 번호판과 그래픽까지 원한다면 별도 저장을 남겨 두세요.'
  },
  'car-leonida-man-16':{
   title:'고스트버스터즈 · 유령 무늬 해금',shops:['vinyl'],
   steps:[
    ['먼저 스캔','카프리 포르투나 스트리트의 할로윈 장식 집에서 파크랜드를 찾으세요. WAiNK로 스캔해 Spooked Out 무늬가 열렸는지 확인하세요. 무늬 해금에는 탑승이나 등록이 필요 없어요.'],
    ['무늬 적용','적용할 파크랜드로 바이스 바이닐에 들어가 리버리 목록에서 Spooked Out을 찾으세요. 미리보기에서 유령 그림과 가격을 확인한 뒤 구매하세요.']
   ],
   note:'무늬를 열어도 차량 소유권이나 지붕 위 소품까지 함께 지급되지는 않아요.'
  },
  'car-ripped-shredded-11':{
   title:'레버넌트 건틀렛 · 두 가지 외형',shops:['capri'],
   steps:[
    ['데이토나 느낌을 남기려면','PILOT WANTED 표지 맞은편 빨간 헛간에서 파란 컨테이너 옆으로 들어가세요. 차의 길게 뻗은 앞부분과 높은 날개를 유지하세요. 아래 개조는 다른 외형을 원할 때만 진행하세요.'],
    ['존 윅 스타일로 바꾸려면','소유 등록 후 별도 슬롯에 저장하세요. 카프리 클래식에서 Pro Builds → Muscle Build – Advanced를 고른 뒤 Black Gunmetal Matte Metallic 도색과 Gloss Gunmetal Twin Stripe를 조합하세요.'],
    ['차체 실루엣','낮은 후드 스쿠프를 고르고 큰 날개를 뺀 모습을 미리 보세요. 같은 느낌을 원하되 특수 부품을 건드리기 싫다면 도미네이터로 시작하세요.']
   ],
   note:'출고 당시의 특수 부품은 떼고 나서 다시 장착할 수 있다는 보장이 없어요.'
  }
 }

 const byId=new Map(D.guides.map(g=>[g.id,g]))
 const entries=cars.map(([id,kind,work,car,subject,where,tip,aliases])=>{
  const g=byId.get(id),record=window.CustomRecords.get(id)
  const scene=['ride-vapid-montagne-xl','ride-osprey-journey-78'].includes(id)
  const image=(id==='ride-karin-futo'&&g.pics[0][1])||(scene&&g.pics.find(([t])=>t==='현장')?.[1])||g.pics.find(([t])=>t==='차량')?.[1]
  const plan=plans[id]
  const [file,model,detail,contrast,imcdb]=stills[id]
  const photos=[{label:work+' · '+model,url:'photos/screen/'+file+'.jpg',imcdb},{label:'GTA6 · '+car,url:image}]
  const words=[work,car,subject,model,aliases,window.CustomLabels[record.kind],plan&&[plan.title,'커스텀 튜닝 개조',...plan.shops.map(k=>shops[k].slice(1).join(' '))].join(' ')].join(' ')
  return {id,record,kind,work,car,subject,where,tip,image,model,detail,contrast,photos,words,plan,search:norm([words,detail,g.en,g.title,g.region,where,tip,plan?.steps.flat().join(' ')].join(' '))}
 })
 const entryById=new Map(entries.map(x=>[x.id,x]))
 const book={
  id:'screen-cars',path:'/vehicles/screen-cars',title:'GTA6 영화·애니 속 유명 차량 도감',
  description:'이니셜 D의 AE86과 후토 ’85, 분노의 질주의 스카이라인과 엘레지 등 작품 속 자동차와 GTA6 차량을 사진으로 비교하고 위치와 커스텀 방법을 확인하세요.',
  keywords:'영화차 유명한 차 드라마 만화 명차 영화 차량 도감 '+entries.map(x=>x.words).join(' '),
  entries:entryById,planHTML,shops,selectPhoto
 }
 function comparison(c,interactive){
  if(!interactive)return '<div class="sc-compare" data-compare="'+c.id+'">'+c.photos.map(({label,url},i)=>
   '<a class="sc-image" href="'+esc(url)+'" rel="noreferrer"><img loading="lazy" referrerpolicy="no-referrer" src="'+esc(url)+'" alt="'+esc(label)+'"></a>'+
   '<p class="sc-frame"><strong>'+esc(label)+'</strong>'+esc(i?c.contrast:c.detail)+'</p>'
  ).join('')+'</div>'
  const gallery=c.photos.map(({label,url},i)=>
   '<button type="button" class="sc-image" data-act="screenLight:'+c.id+':'+i+'" aria-label="'+esc(label)+' 확대"'+(i?' hidden':'')+'>'+
    '<span>사진 준비 중</span><img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+esc(url)+'" alt="'+esc(label)+'" onerror="this.hidden=true">'+
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg></button>'
  ).join('')
  const choices=c.photos.map(({label,url},i)=>
   '<button type="button" data-act="screenView:'+c.id+':'+i+'" aria-pressed="'+(i===0)+'" aria-label="'+esc(label)+' 보기">'+
   '<img alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+esc(url)+'" onerror="this.hidden=true">'+(i?'GTA6 차량':'작품 속 차량')+'</button>'
  ).join('')
  return '<div class="sc-compare" data-compare="'+c.id+'">'+gallery+
   '<div class="sc-choices" role="group" aria-label="'+esc(c.car)+' 사진 비교">'+choices+'</div>'+
   '<div class="sc-caption" aria-live="polite"><p class="sc-frame"><strong>'+esc(c.model)+'</strong>'+esc(c.detail)+'</p>'+
   '<p class="sc-frame" aria-hidden="true"><strong>GTA6 · '+esc(c.car)+'</strong>'+esc(c.contrast)+'</p></div></div>'
 }
 function selectPhoto(root,id,n){
  const group=root.querySelector('[data-compare="'+id+'"]')
  if(!group)return
  group.querySelectorAll('.sc-image').forEach((el,i)=>{el.hidden=i!==n})
  group.querySelectorAll('.sc-frame').forEach((el,i)=>el.setAttribute('aria-hidden',String(i!==n)))
  group.querySelectorAll('.sc-choices button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===n)))
 }
 function planHTML(id,interactive=true,inCard=false){
  const c=entryById.get(id)
  if(!c)return ''
  const {plan}=c
  const intro='<section class="sc-plan"><h3>'+esc(plan?.title||c.work+' · '+c.subject)+'</h3>'+(inCard?'':comparison(c,interactive))
  if(!plan)return intro+'</section>'
  const locations=plan.shops.map(k=>{
   const [pin,district,name,en]=shops[k]
   const label='<span><strong>'+esc(name)+'</strong><small>'+esc(district+' · '+en)+'</small></span>'
   return interactive?'<button type="button" data-act="guideMap:map-'+pin+'">'+label+'<b>지도 ↗</b></button>':'<p>'+label+'</p>'
  }).join('')
  return intro+'<div class="sc-stops">'+locations+'</div>'+
   '<ol>'+plan.steps.map(([name,body,shot])=>{
    const pic=shot&&byId.get(id).pics.find(p=>p[0]===shot)
    const image=pic&&window.GuidePhotos?window.GuidePhotos.figure(pic[1],pic[2]):''
    return '<li><strong>'+esc(name)+'</strong><p>'+esc(body)+'</p>'+image+'</li>'
   }).join('')+'</ol>'+
   '<p class="sc-caution">'+esc(plan.note)+'</p></section>'
 }
 function card(c,interactive){
  const fee=window.VEHICLE_PRICES[c.id]?.registration
  const extra=c.id==='ride-karin-futo'?'<a href="#drift">드리프트 연습 ↗</a>':c.id==='ride-albany-cereza-manana'?'<a href="#outfit-scarface">셔츠 공략 ↗</a>':''
  return '<article class="sc-card" data-sc-id="'+c.id+'" data-style="'+c.kind+'">'+
   '<div class="sc-heading"><h2>'+esc(c.work)+'</h2><small>'+labels[c.kind]+'</small></div>'+comparison(c,interactive)+
   '<a class="sc-content" href="#'+c.id+'"><div class="sc-info"><h3>'+esc(c.car)+'<span hidden>완료</span></h3><b>'+esc(c.subject)+'</b>'+
   '<p class="sc-where">'+esc(c.where)+'</p><div>'+esc(c.tip)+'</div></div></a>'+
   '<div class="cx-film"><b>'+window.CustomLabels[c.record.kind]+'</b> '+esc(c.record.limit)+'</div>'+
   (c.plan?'<details class="sc-build"><summary>'+(c.kind==='find'?(c.id==='car-leonida-man-16'?'무늬 해금과 매장':'원래 도색 복원 방법'):'커스텀 순서와 매장')+'</summary>'+planHTML(c.id,interactive,true)+'</details>':'')+
   '<div class="sc-actions"><a href="#'+c.id+'">획득 공략 ↗</a>'+extra+'<button hidden data-sc-map="'+c.id+'">지도 보기</button></div>'+
   '<button type="button" class="sc-spec" hidden data-act="specs:'+c.id+'">차량 정보'+(Number.isFinite(fee)?' · 등록비 $'+fee.toLocaleString('en-US'):'')+'</button></article>'
 }
 const catalog=interactive=>'<article class="learn sc-page"><div class="lr-lead"><span>차량 도감　/　영화 · 애니 · 드라마</span><h1>작품 속 유명 차량</h1>'+
  '<p>작품 속 차량과 GTA6 차량을 번갈아 비교해 보세요. 사진을 누르면 더 크게 볼 수 있어요.</p><a class="cx-more" href="#customs">특수 튜닝과 글리치 구분하기 →</a></div>'+
  '<details class="sc-prep"><summary>튜닝이 처음이라면</summary><div class="lr-body">'+
  '<p>1챕터 <a href="#story-just-a-scratch">살짝 긁혔을 뿐</a>을 마친 뒤 차를 타고 게임 지도에서 Vehicles → Mod Shops를 여세요. 파란 렌치는 지금 탄 차에 맞는 전문점이에요. PS5는 L1·R1, Xbox는 LB·RB로 탭을 바꿔요.</p>'+
  '<p>원래 외형을 보존하려면 먼저 별도 슬롯에 저장하세요. 시동이 안 걸리면 <a href="#towing">견인 후 수리</a>하고, 계속 탈 차는 <a href="#g-moses">개인 차량 등록</a>이 가능한지 확인한 뒤 꾸미세요. 특수 부품을 떼면 되돌리지 못할 수 있어요.</p>'+
  '</div></details><div class="sc-tools" hidden><label>작품이나 차 찾기<input type="search" autocomplete="off" placeholder="이니셜 D, 배트모빌, 분노의 질주"></label>'+
  '<div class="rd-switch" aria-label="차량 분류" role="group">'+Object.entries(labels).map(([kind,t])=>'<button data-sc-filter="'+kind+'">'+t+'</button>').join('')+'</div>'+
  '<div role="status"></div></div><p class="sc-empty" hidden>해당하는 차량이 없어요. <button>전체 보기</button></p>'+
  '<section class="sc-grid" aria-label="작품별 차종">'+entries.map(c=>card(c,interactive)).join('')+'</section>'+
  '<p class="sc-end">작품과의 연관성은 게임에서 발견한 도색과 소품, 팬들이 시도한 튜닝, 외형의 유사성을 바탕으로 분류했어요. 공식 제휴 여부는 확인되지 않았어요.</p>'+
  '<div class="lr-links"><a href="#garage">차량 도감</a><a href="#vehicles">이동수단 공략</a><a href="#drift">후토 드리프트 연습</a></div></article>'
 book.html=catalog(true)
 book.staticHTML=()=>catalog(false)
 book.mount=(root,api)=>{
  const page=root.querySelector('.sc-page'),tools=page.querySelector('.sc-tools'),input=tools.querySelector('input')
  const empty=page.querySelector('.sc-empty')
  const cards=[...page.querySelectorAll('.sc-card')]
  tools.hidden=false
  input.value=api.S.screenTerm||''
  let kind=api.S.screenKind||'all'
  for(const el of cards){
   const id=el.dataset.scId
   if(api.S.screenGame?.[id])selectPhoto(el,id,1)
   el.querySelector('.sc-info span').hidden=!api.state.done.has(id)
   el.querySelector('[data-sc-map]').hidden=!api.index.get(id)?.hasMap
   el.querySelector('.sc-spec').hidden=false
  }
  // Restore the expanded steps and scroll position after visiting a shop on the map.
  const folds=[...page.querySelectorAll('details')]
  const key=el=>el.closest('[data-sc-id]')?.dataset.scId||'intro'
  for(const el of folds){
   el.open=(api.S.screenOpen||[]).includes(key(el))
   el.ontoggle=()=>{
    if(!page.isConnected)return
    api.S.screenOpen=folds.filter(d=>d.open).map(key)
    api.checkpoint()
   }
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
   tools.querySelector('[role=status]').textContent=counts[kind]+'대 · '+({all:'게임 속 차 이름을 누르면 획득 공략이 열려요.',find:'독특한 도색이나 소품이 있는 차량이에요.',build:'게임에서 직접 색과 부품을 맞춰 보세요.',like:'작품 속 차와 생김새가 비슷해요.'})[kind]
   empty.hidden=counts[kind]!==0
   api.S.screenKind=kind
   api.S.screenTerm=input.value
   api.checkpoint()
  }
  input.oninput=update
  page.onclick=ev=>{
   const filter=ev.target.closest('[data-sc-filter]'),map=ev.target.closest('[data-sc-map]')
   if(filter){kind=filter.dataset.scFilter;update()}
   if(map)api.openMap(map.dataset.scMap,plans[map.dataset.scMap]?.pickup)
  }
  empty.querySelector('button').onclick=()=>{kind='all';input.value='';update();input.focus()}
  update()
 }
 window.ScreenCars=book
})()
