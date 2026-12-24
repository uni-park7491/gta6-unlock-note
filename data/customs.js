// Each verdict covers the visible feature or action specified, never an entire model family.
;(()=>{
 'use strict'
 const vinyl='https://tposegaming.com/gta-6-liveries/'
 const rare='https://gta6-japan.com/en/guides/registerable-vehicles-with-unique-parts/?lang=en'
 const comet='https://gta6smash.com/news/gta-6-88-comet-roll-cage-class-act-locations/'
 const jurassic='https://gta6land.com/en/news/gta-6-jurassic-park-cars-explorer-millport-canis-crawler-jeep'
 const elegy='https://allthings.how/gta-6-annis-elegy-location/'
 const bars='https://gta6playertools.com/guides/bash-bars'
 const entries=new Map()
 function add(id,kind,feature,how,limit,source,extra={}){
  if(entries.has(id))throw Error('중복된 튜닝 사례 '+id)
  entries.set(id,{id,kind,feature,how,limit,source,...extra})
 }
 add('ride-pfister-comet-88','edit','피스터 ’88 코메트 · RWB',
  '4챕터 「법인 차량」에서 고를 수 있어요. 일반형은 바이스 오토 커스텀에서 재도색과 휠 크기부터 확인하세요. 부품표에는 서스펜션, 스플리터와 스포일러도 있어요.',
  '넓은 펜더와 대형 윙, Pißwasser 무늬를 갖춘 차를 세이브 편집으로 불러온 제보가 있어요. 제보자는 이 차를 소유 등록할 수 없었다고 해요. 일반형을 와이드바디로 바꾸는 키트도, 글리치로 등록한 사례도 확인되지 않았어요.',
  'https://gameta.gg/ko/gta6/vehicles/88-pfister-comet/',{
   words:'RWB 포르쉐911RWB 88코메트 피스터88코메트 88코멧 코메트88 와이드바디 와이드보디 widebody Pisswasser 일반튜닝 특수튜닝 법인차량 세이브편집',
   photo:'photos/company-comet-88.jpg',caption:'4챕터 전시차 · 개조 전',
   evidence:'https://www.reddit.com/r/GTACars/comments/1ygagg5/pfister_88_comet_widebody_pisswasser_first_look/',shop:'vice'})
 add('ride-pfister-comet-s2-hardtop','find','코메트 S2 하드톱 · 29번과 GT3 RS 스타일',
  '겔혼 피트에서 29번을 구한 뒤 지붕을 닫아 보세요. 유로폼 오토모티브에서 외형을 맞출 땐 흰 차체, 검은 보닛 통풍구 두 개, 옆면 Comet S2 줄무늬와 PFISTER 윙을 비교해 보세요.',
  'GT3 RS는 외형을 설명하는 별칭이에요. 정확한 부품명과 일반형 천 지붕을 하드톱으로 교체하는 방법은 미확인이에요.',
  'https://rarethief.com/gta-vi-hardtop-pfister-comet-s2-location/',{shop:'euro',words:'29번 120번 겔혼 하드탑 포르쉐 911 GT3RS',photo:'https://rarethief.com/wp-content/uploads/2026/12/grand-theft-auto-vi-hardtop-pfister-comet-s2-1024x576.png',caption:'겔혼 29번 · 개조 전 · Rare Thief'})
 add('ride-declasse-mamba-gt','glitch','맘바 GT ’64 · 흰 해골 무늬',
  '스톡야드 바이스 바이닐 안에 있는 검은 전시차를 찾으세요. 오토바이로 셔터를 받치고 지게차로 꺼낸 뒤 동료로 전환하는 방법이에요.',
  '일반형에 같은 무늬를 구매해 붙일 수 있는지, 전시차가 재접속 후에도 남는지는 미확인이에요.',
  'https://www.reddit.com/r/GTA6/comments/1yjoiib/in_case_you_didnt_know_it_is_possible_to_get_the/',{glitch:'vice-vinyl-mamba',shop:'vinyl',words:'해골 맘바 지게차 바이스 바이닐 전시차',photo:'https://fbritoferreira.github.io/gta6/screenshots/gta6-vehicle-mod-shop-011.webp',caption:'바이스 바이닐 입구 · Open GTA 6 Map'})
 add('ride-pegassi-infernus-96','glitch','인퍼너스 ’96 · 노랑과 주황 그라데이션',
  '라 펄 제로 주유소 트레일러에서 찾는 도색이에요. 지게차로 트레일러를 뒤집어 차를 분리한 뒤 동료가 탈 때 인물을 전환하세요.',
  'Xbox Series X 이용자가 등록과 재시작 후 보존을 보고했어요. 일반형 재도색 메뉴에서 같은 색을 만드는 조합은 확인되지 않았어요.',
  'https://www.reddit.com/r/GTACars/comments/1yj9jvv/gta_vi_i_finally_stole_and_permanently_registered/',{glitch:'xero-infernus',words:'제로 주유소 라 펄 디아블로 SV 트레일러 지게차',photo:'https://fbritoferreira.github.io/gta6/screenshots/gta6-gas-station-034.webp',caption:'라 펄 제로 주유소 · Open GTA 6 Map'})
 add('ride-karin-futo','shop','후토 ’85 · 흑백 투톤',
  '하단이 검은 투톤 차를 구해 바이스 오토 커스텀에서 흰 차체, 카본 보닛, 검은 미러와 크기 14 휠을 맞춰요.',
  '단색 차에 검은 하단만 추가하는 방법과 팝업 전조등, 두부점 문구는 미확인이에요. 외형만 꾸밀 때 드리프트 키트는 필요 없어요.',
  'https://www.instagram.com/reel/DgzvxTeNYNY/',{words:'이니셜D AE86 두부차',shop:'vice'})
 add('ride-annis-90-elegy','shop','엘레지 ’90 · 브라이언의 스카이라인',
  '은색 차체에 청록색 두 줄, 파란 하부 조명과 윙을 더한 조합이에요. 방치차라면 먼저 수리하세요.',
  '영화에 나온 R34와 앞모습이 달라요. 영화와 같은 파란 사선 그래픽까지는 확인되지 않았어요.',
  'https://xgamestore.com.br/elegy-90-gta-6-localizacao-tunagem/',{shop:'vice'})
 add('car-ripped-shredded-1','shop','아나키스트 도미네이터 · 존 윅',
  'L3 옥상의 빨간 줄 차량을 카프리 클래식으로 가져가세요. 차콜 메탈릭에 검은 두 줄과 은색 5스포크 휠을 조합해요.',
  '줄무늬와 휠을 맞추는 조합이에요. 영화 속 머스탱과 같은 차체로 바뀌지는 않아요.',
  'https://heatlevel.miami/gta6/guides/how-to-look-like-john-wick/',{shop:'capri'})
 add('car-all-terrain-11','shop','낸시의 크롤러 · 공원 지프',
  '웨이스트랜드 오프로드에서 차체를 회색으로 칠하고 Serpent Crawler 2 사선과 휠을 빨간색으로 맞춰요.',
  '공원 로고와 차량 번호는 미확인이에요. 노랑·초록 투어용 SUV는 몽타뉴 XL을 찾으세요.',jurassic,{shop:'dirt'})
 add('car-street-racer-14','shop','쓰나미 조루쏘 · 배트모빌',
  '스톡야드 스피드숍에서 휠, 유로폼에서 무광 검정과 주황색 하부 조명, 덕테일 스포일러를 맞춘 사례예요.',
  '장갑이나 터빈 효과는 확인되지 않았어요. 펜트하우스의 무지갯빛 조루쏘는 별도 차량이에요.',
  'https://gta6land.com/en/news/gta-6-batmobile-build-zorrusso-peacock-estates',{shop:'euro'})
 add('car-driveshaft-famous-7','shop','드라이브샤프트 건틀렛 · 돔의 차저',
  '그레이슨 헛간에서 보닛 위 과급기가 이미 달린 파란 차를 구하세요. 수리한 뒤 검정으로 칠하는 방법이에요.',
  '과급기는 발견 당시 부품이에요. 검정 도색 뒤에도 지붕에 노란 줄이 남은 사례가 있어요.',
  'https://gtaculture.com/guides/gta-6-dom-toretto-charger',{shop:'grayson'})
 add('ride-maibatsu-penumbra-paul-walker-tribute','find','페넘브라 FF · 연두색 그래픽',
  '검은 보닛과 그래픽이 있는 차를 먼저 찾으세요. 색이 바뀌었다면 바이스 바이닐에서 Restore Paint Job을 확인해요.',
  '원색을 되찾은 사례와 무늬까지 돌아온 사례가 달라요. 재도색 전에 별도 슬롯에 저장해 두세요.',
  'https://gta6-japan.com/en/tips/restore-standout-vehicle-appearance/',{shop:'vinyl'})
 add('ride-vapid-montagne-xl','find','몽타뉴 XL · 공룡 투어 차량',
  '밀포트 온실 앞의 빨간 지붕과 노랑·초록 차체를 찾으세요. RAWWRR 번호판이 단서예요.',
  '일반형에 같은 도색과 번호판을 함께 적용하는 방법은 확인되지 않았어요.',jurassic)
 add('car-leonida-man-16','vinyl','고스트 익스포즈드 파크랜드',
  '카프리의 할로윈 장식 집 앞에서 WAiNK로 스캔하면 바이스 바이닐에 Spooked Out 무늬가 열려요.',
  '탑승 없이 무늬를 해금할 수 있어요. 차량 소유권과 지붕 장식까지 얻는 것은 확인되지 않았어요.',vinyl,{shop:'vinyl',words:'유령 무늬 Spooked Out'})
 add('ride-albany-cereza-manana','find','세레사 마냐나 · 빨간 오픈카',
  '오션 비치의 모텔에서 빨간 차가 떠난 뒤 왁스먼 섬 부두로 가세요. 보트 트레일러 사이의 차와 트렁크 안 셔츠를 확인해요.',
  '일반 마냐나를 빨갛게 칠해서 같은 트렁크 보상을 얻는 경로는 확인되지 않았어요.',
  'https://www.videogameschronicle.com/guide/gta-6-scarface-easter-eggs-references/')
 add('car-driveshaft-famous-3','find','드라이브샤프트 디배니티',
  '레너드 카운티의 헛간에서 빨간 차체와 흰 지붕, 뒤쪽 지느러미 모양을 확인하세요.',
  '이 색 조합은 발견 당시 모습이에요. 일반형의 부품과 도색으로 전부 재현하는 방법은 미확인이에요.',
  'https://gtatown.com/secrets/christine-stephen-king-car')
 add('car-ripped-shredded-11','find','레버넌트 건틀렛 · 데이토나',
  '헛간에서 찾은 차에 긴 앞부분과 높은 윙이 달려 있어요. 데이토나의 옆모습을 남기려면 윙을 유지하세요.',
  '윙을 떼고 다른 스타일로 바꾼 사례는 있지만 원래 부품의 재장착은 확인되지 않았어요.',
  'https://www.vicehunters.com/find/ambrosia-barn-daytona')
 add('car-demolition-derby-1','find','아포칼립스 스탤리언',
  '모로의 차고에서 돌출된 엔진과 거친 타이어가 달린 차를 찾아 스캔하세요. 현장에서 운전한 사례가 있어요.',
  '수리와 등록이 거절된 사례가 있어요. 차고 보존이나 다른 차의 등록 글리치가 통한다는 보장은 없어요.',
  'https://gta6walk.com/guides/mad-max-car-apocalypse-stallion/')
 add('car-ripped-shredded-12','find','소어링 피닉스 · 트랜스 앰',
  '왓슨 베이 작업장 뒤 차고에 금빛 차체와 보닛 위로 솟은 과급기가 보이면 맞게 찾았어요.',
  '영화 속 검은 차의 낮은 흡기구와 달라요. 동일한 흡기구로 교체하는 방법은 미확인이에요.',
  'https://leonidamotorclub.com/gta-6/cars/soaring-phoenix/')
 add('ride-osprey-journey-78','find','저니 ’78 · 캠핑카',
  '포트 겔혼 해변에서 각진 앞유리와 적갈색 가로 띠가 있는 캠핑카를 찾으세요.',
  '외관을 비교한 사례예요. 드라마와 같은 내부 설비를 설치하는 개조는 확인되지 않았어요.',
  'https://gtajim.com/locations/place/vehicle-spawn-321/')

 add('ride-benefactor-dubsta','find','드레콴의 와이드바디 덥스타',
  '빌리의 오션 비치 보석상 의뢰 중 검은 SUV를 개인 차고에 보관하고, 임무를 마친 뒤 페이 앤 스프레이에서 등록한 사례예요.',
  '넓은 펜더는 임무 차량에 달려 있어요. 일반 덥스타용 키트 구매는 미확인이고 도감의 기본 제원은 일반형 기준이에요.',
  'https://game-log.net/gta6/post-5556/',{words:'지바겐 벤츠 G바겐 와이드바디',caption:'비교용 · 일반 덥스타'})
 add('ride-granforma-zorrusso','glitch','홀로그램 조루쏘',
  '펜트하우스 스카이 차고에 조기 진입해 금색 휠과 무지갯빛 도색이 있는 차를 꺼낸 제보예요. 영상에서 차가 보이는 위치는 2분 4초예요.',
  '현재 버전에서의 재현과 정비소에서 같은 도색을 사는 방법은 미확인이에요. 피콕 에스테이츠의 쓰나미 모델과는 다른 차예요.',
  'https://maggta.com/guides/gta-6-holographic-zorrusso/',{glitch:'penthouse-zorrusso',words:'무지개 펜트하우스 조루소',caption:'비교용 · 일반 조루쏘'})
 add('car-patriot-4','glitch','비어 몬스터 마셜 · 등록',
  '스릴빌리 머드 클럽 옥상에서 차를 찾고 스캔할 수 있어요. 글리치 제보는 모제스 첫 의뢰를 다시 시작해 소유 등록을 시도한 경우예요.',
  '12월 7일 제보로, 12월 8일 패치 이후 등록 성공은 확인되지 않았어요. 도감에 기록돼도 내 차 목록은 따로 확인하세요.',
  'https://gall.dcinside.com/mgallery/board/view/?id=gta6&no=104626',{glitch:'moses-marshall',words:'몬스터트럭 마샬'})
 add('car-donks-3','perk','차드 토로스 · 앞뒤 보호 바',
  '특수차는 라 펄에서 찾을 수 있어요. 타이어는 정비소에서, 앞뒤 보호 바는 얼티밋 에디션의 원 아이드 윌리 오토 샵에서 범퍼별로 골라요.',
  '보호 바를 달면 기존 부품이 빠질 수 있어요. 결제 전에 교체 경고를 확인하세요. 기본판에서 같은 바를 구매하는 경로는 확인되지 않았어요.',
  bars,{words:'우루스 우르스 람보르기니 튼튼한 범퍼 배시바 bash bar 얼티밋',shop:'willie'})
 add('ride-pfister-comet-s2-cabrio-street','perk','코메트 S2 · 보호 바',
  '원 아이드 윌리 오토 샵의 범퍼 메뉴에서 앞뒤 보호 바를 고른 사례가 있어요. 이 매장은 얼티밋 에디션에 포함돼요.',
  '앞 보호 바가 기본 스플리터를 대체한 사례예요. S2에서 확인한 메뉴를 ’88 코메트에 적용할 수 있다고 보기는 어려워요.',
  bars,{words:'피스터 코메트S2 얼티밋 배시바 bash bar',shop:'willie'})
 add('ride-annis-venturas-blvd-elegy-90','perk','벤투라스 BLVD 엘레지',
  'GTA+ 스토리 특전으로 나온 와이드바디 차량이에요. 3챕터에 혜택 알림이 뜨면 크로스타운의 칼레도니아 대로 차고를 확인하세요.',
  '일반 엘레지용 키트 판매는 미확인이에요. 가입하기 전에 게임에서 해당 혜택이 표시되는지 확인하세요.',
  'https://gtanswers.com/guides/gta-plus-story-mode/',{words:'와이드바디 와이드보디 GTA플러스 GTA+ 스카이라인'})
 add('car-retro-3','find','클래스 액트 코메트',
  '스타피시섬 저택 차고 앞에 있는 초록색 차를 찾아 WAiNK로 Class Act 이름을 확인하세요.',
  '발견되는 특수형이에요. 이 차에서 검은 RWB 스타일의 펜더로 바꿀 수 있는지는 확인되지 않았어요.',comet,{words:'포르쉐911 코멧'})
 add('car-blinged-up-5','find','버터밀크 코메트 레트로',
  '3챕터 야스마니의 주얼리 작업을 마친 뒤 카프리 코코넛 코브 코트 차고에서 Buttermilk를 확인하세요.',
  '검은 Pißwasser 경주차와 외형이 달라요. 같은 차체로 바뀌는 정비소 개조는 미확인이에요.',comet,{words:'포르쉐911 코멧'})
 add('car-street-racer-12','vinyl','픽셀 엘레지',
  '카프리 공사장 노란 컨테이너를 열면 차가 안에 있을 때 파랑·흰색 픽셀 무늬 구매 알림이 떠요.',
  '차를 꺼내기 전에도 해금된 사례예요. 별도 와이드바디나 성능 부품이 포함된다는 근거는 없어요.',vinyl,{shop:'vinyl'})
 add('car-clout-chaser-3','vinyl','코퍼헤즈 건틀렛',
  '앰브로시아 차고에서 파란 건틀렛을 WAiNK로 스캔하세요. 탑승 전 Copperheads Racer 구매 알림이 뜬 사례가 있어요.',
  '바이스 바이닐에서 적용할 차의 무늬 목록을 확인하세요. 스캔만으로 차량이 등록되지는 않아요.',vinyl,{shop:'vinyl',words:'Copperheads Racer'})
 add('car-girlypop-2','vinyl','비치 캔디 밥캣',
  '밥캣 키 해변 주차장에서 플라밍고 튜브가 실린 분홍 픽업에 타면 바이스 바이닐 구매 알림이 떠요.',
  '무늬 해금은 탑승만으로 가능해요. 시동을 걸고 몰고 가려면 키 클로너가 필요해요.',vinyl,{shop:'vinyl',words:'플라밍고'})
 add('car-fine-art-8','vinyl','헝 카본 RS',
  '피크닉 테이블 근처 나무에 매달린 바이크를 내려 탑승하세요. 바이스 바이닐에서 Cosmetics → Curated Liveries → Tagged Bike를 확인해요.',
  '카본 RS에서 $1,675로 표시된 사례예요. 다른 바이크와의 호환은 미확인이에요.',vinyl,{shop:'vinyl',words:'태그드 바이크 Tagged Bike'})
 add('car-chopper-6','vinyl','미드나이트 선 아바루스',
  '햄릿의 흰집 뒤 목조 차고에서 바이크에 올라타세요. Infernal 무늬 구매 알림을 확인한 뒤 바이스 바이닐에 가세요.',
  '초퍼 7대 중 첫 번째로 찾아도 열린 사례예요. 모든 초퍼를 먼저 찾을 필요는 없어요.',vinyl,{shop:'vinyl',words:'인퍼널 Infernal'})
 add('ride-western-malibu-zombie-bobber','vinyl','말리부 좀비 바버',
  '바이스 시티 포털 이벤트 후 보상 바이크에 올라타고 바이스 바이닐에서 American Glory 무늬를 확인하세요.',
  'Throwback 수집 완료 알림과 함께 열린 사례예요. 탑승만으로도 열리는지는 미확인이에요.',vinyl,{shop:'vinyl',words:'성조기 American Glory'})
 add('car-street-racer-10','find','모제스의 술탄',
  '2챕터에 요청 차량 6대를 인도하고 보닛 흡기구와 윙이 달린 보상차를 받으세요. 일반 술탄은 바이스 오토 커스텀의 Pro Builds → Full Kits에서 키트를 비교할 수 있어요.',
  '키트는 성능까지 바꿔요. 보상차의 특수 부품을 일반 술탄에 모두 장착할 수 있는지는 확인되지 않았어요.',
  'https://gta6-japan.com/en/tips/moses-sultan-pro-build-rating/',{shop:'vice'})
 add('car-street-racer-16','find','야고의 엘레지',
  '제이슨으로 3챕터 야고의 레이스와 마지막 의뢰를 마치고 현장에 남은 엘레지를 찾으세요.',
  '차를 직접 확보하는 경로예요. 일반 엘레지에 야고의 그래픽만 따로 구입해 붙이는 방법은 미확인이에요.',elegy)
 add('car-street-racer-4','find','카멜레온 엘레지',
  '오션 비치의 콘도 뒤 주차장에서 보라색 엘레지를 찾아 스캔하세요.',
  '이 특수 도색을 일반 엘레지에 그대로 적용하는 정비소 조합은 확인되지 않았어요.',elegy)
 add('car-street-racer-5','find','드리프터 엘레지',
  '겔혼 국제 경주장 드래그 직선로 뒤 노란 셔터 차고에서 Drifter 이름을 확인하세요.',
  '일반 엘레지에 드리프트 세팅을 적용하면 같은 도색과 도감 기록이 생기는지는 확인되지 않았어요.',elegy)
 add('car-street-racer-2','find','블랙 위도우 에메루스',
  '바이스 시티 항구의 컨테이너에서 검은 차체와 스폰서 무늬를 갖춘 개체를 찾으세요.',
  '베이사이드 2층의 일반 에메루스와 구분하세요. 검은색으로 칠해 같은 무늬를 얻는 방법은 미확인이에요.',
  'https://leonidaracing.com/cars/vehicles/progen-emerus/black-widow-emerus/',{also:['box-emerus']})
 add('car-driveshaft-famous-4','find','드라이브샤프트 밴시',
  '햄릿에서 큰 타이어를 단 주황색 밴시를 찾아 수리하세요. 빨간 바이퍼 스타일은 유로폼에서 빨간 단색 도장과 은색 5스포크 휠, 얇은 도로용 타이어를 기준으로 맞춰 보세요.',
  '일반 밴시를 폐차장 차량과 같은 높이로 올리는 조합과 빨간 차의 정확한 부품명은 확인되지 않았어요.',
  'https://rarethief.com/gta-vi-bravado-driveshaft-banshee-location/',{shop:'euro',words:'빨간 닷지 바이퍼 Dodge Viper 트레일러 복원',photo:'https://rarethief.com/wp-content/uploads/2026/12/grand-theft-auto-vi-bravado-driveshaft-banshee-1024x576.png',caption:'햄릿 폐차장 · 수리 전 · Rare Thief'})
 add('car-stock-car-2','find','배틀러 피카도르',
  '켈리 카운티 남쪽 차고에서 차체 바깥쪽에 보강 프레임이 달린 피카도르를 확인하세요.',
  '발견 당시부터 장착된 부품이에요. 일반 피카도르용으로 같은 프레임을 판매하는지는 미확인이에요.',rare)
 add('car-ultra-luxe-16','find','라울의 템페스타',
  '랜디의 연속 의뢰를 「딜리버리 데이」까지 마치고 보상 차고에서 초록색 템페스타를 확인하세요.',
  '초록색 차와 차고가 함께 주어진 사례예요. 같은 보상차를 원한다면 일반형을 도색하기 전에 의뢰 진행 상황부터 확인하세요.',
  'https://www.gtaboom.com/gta-6-randys-questline-reward-pegassi-tempesta-garage-6f7c')
 window.CustomLabels={shop:'일반 튜닝',find:'특수차 찾기',vinyl:'무늬 해금',perk:'유료 특전',glitch:'글리치 제보',edit:'세이브 편집 사례'}
 window.CustomRecords=entries
})()
