/* Rockstar Games · Only in Leonida (Korean), Media / Screenshots and official videos.
   Keep the legacy games' images with their original game, even for the same place name. */
;(() => {
 'use strict'
 const vi='https://www.rockstargames.com/VI/'
 const photo=file=>vi+'_next/static/media/'+file+'.jpg?akim=1&imdensity=1&imwidth=960'
 const profile=(name,en,summary,file,slug)=>({name,en,summary,src:photo(file),url:vi+'only-in-leonida/'+slug})
 const clip=(name,summary,file,video)=>({name,summary,src:photo(file),url:'https://www.youtube.com/watch?v='+video})
 const classic=(name,summary,file,slug)=>({name,summary,src:'https://media-rockstargames-com.akamaized.net/mfe-r19/prod/__common/img/'+file+'.jpg',url:'https://www.rockstargames.com/games/'+slug})
 window.GTA_WORLD={
  stills:[
   ['오픈카에 탄 제이슨과 루시아','Jason_and_Lucia_20.0cd~.c7jr~5g9'],
   ['바이스 시티의 자동차 모임','Vice_City_24.0r9tor5-x.p75'],
   ['리오나이다 키스의 바닷속','Leonida_Keys_07.0z9tb69ssp4rq'],
   ['바이스 시티의 클럽','Vice_City_13.0iq8ff474tsdx'],
   ['노을 속 두 사람','Jason_and_Lucia_16.05-d133mx68ku'],
   ['추격전 속 제이슨과 루시아','Jason_and_Lucia_19.0n_.5s-v~v5je'],
   ['그래스리버스의 모닥불','Grassrivers_07.0txitddjiq5o1'],
   ['바벨을 든 제이슨','Jason_Duval_15.0oze53sounjp2'],
   ['해 질 녘 바이스 시티의 주유소','Vice_City_22.0--9jlb822n~g'],
   ['경광등을 등진 루시아','Lucia_Caminos_14.0.6_io7qeozm6']
  ].map(([name,file])=>({name,src:photo(file),url:vi+'media/screenshots'})),
  characters:[
   profile('제이슨 듀발','Jason Duval','사기꾼들 틈에서 자란 제이슨은 새 출발을 하려고 군에 입대했어요. 전역 후에는 리오나이다 키스에서 브라이언의 밀수 일을 돕고 있죠.','Jason_Duval_01.07m377xeb6jhq','jason'),
   profile('루시아 카미노스','Lucia Caminos','아버지에게 어릴 때부터 싸우는 법을 배웠어요. 가족을 지키려다 교도소에 갔던 루시아는 출소 후 제이슨과 함께 새 삶을 꿈꿔요.','Lucia_Caminos_01.0a7yqvewctkfp','lucia'),
   profile('칼 햄튼','Cal Hampton','제이슨의 친구이자 브라이언과 함께 일하는 동료예요. 집에서 맥주를 마시며 해안 경비대 무전을 엿듣는 게 취미죠.','Cal_Hampton_01.0xlil231_osh4','cal'),
   profile('부비 아이크','Boobie Ike','바이스 시티의 클럽 잭 오브 하츠를 운영해요. 부동산과 녹음실까지 사업을 넓힌 부비는 드레콴과 손잡고 히트곡을 노려요.','Boobie_Ike_01.0-wji2pg5anfs','boobie'),
   profile('드레콴 프리스트','Dre’Quan Priest','부비의 클럽에서 무대에 설 가수들을 섭외하던 드레콴은 온리 로우 레코즈의 공동 사업자예요. 리얼 다임즈와 계약하면서 더 큰 무대를 바라보고 있어요.','DreQuan_Priest_02.02u69e~nkk3eo','drequan'),
   profile('리얼 다임즈','Real Dimez','고등학교 친구인 베이럭스와 록시가 결성한 랩 듀오예요. 래퍼 DWNPLY와 함께 낸 싱글로 주목받은 두 사람은 온리 로우 레코즈에서 다음 히트곡을 준비해요.','Real_Dimez_03.02o2si7.op.ye','dimez'),
   profile('라울 바티스타','Raul Bautista','큰돈이 걸린 은행 강도를 함께할 동료를 찾고 있어요. 경험도 많고 사람을 끌어들이는 매력도 있지만, 판을 키울수록 동료들이 감당할 위험도 커져요.','Raul_Bautista_01.0md1ii-yrn96r','raul'),
   profile('브라이언 헤더','Brian Heder','아내 로리와 함께 키스의 조선소를 통해 물건을 밀수해요. 제이슨이 집세 없이 지낼 수 있는 건 브라이언의 일을 도와주는 덕분이에요.','Brian_Heder_01.0r.ute88os9k-','brian')
  ],
  regions:[
   profile('바이스 시티','Vice City','오션 비치의 아르데코 호텔과 리틀 쿠바의 빵집이 한 도시에 있어요. 해안선을 따라가면 유람선이 드나드는 항구가 나와요.','Vice_City_27.0d2e~w_r93hmh','vice-city'),
   profile('리오나이다 키스','Leonida Keys','긴 다리가 바다 위로 작은 섬들을 이어요. 제이슨과 브라이언의 생활 터전이자 물속 산호초를 볼 수 있는 곳이에요.','Leonida_Keys_01.0zgz7tveur6y8','leonida-keys'),
   profile('그래스리버스','Grassrivers','물 위로 솟아오른 맹그로브 뿌리 사이로 수로가 갈라져요. 풀숲 가까이 다가갈 땐 물에 잠복한 악어를 조심하세요.','Grassrivers_03.14cuv-vg9orw4','grassrivers'),
   profile('포트 겔혼','Port Gellhorn','한때 휴양객이 몰렸던 해안 마을이에요. 해변에서 안쪽으로 들어가면 낡은 모텔과 문을 닫은 쇼핑몰이 눈에 띄어요.','Port_Gellhorn_01.0fmisvza-5-cq','port-gellhorn'),
   profile('앰브로시아','Ambrosia','사탕수수밭 한가운데 대형 제당 공장이 자리 잡은 산업 도시예요. 바이커 갱단 파이널 챕터의 근거지이기도 해요.','Ambrosia_01.0rqphs0gazkm.','ambrosia'),
   profile('마운트 칼라가 내셔널 파크','Mount Kalaga National Park','지도에서 칼라가산을 찾으면 돼요. 리오나이다 북부의 산길을 따라 사냥터와 낚시터가 이어져요.','Mount_Kalaga_National_Park_05.0_~vto-o2zxok','kalaga')
  ],
  videos:[
   clip('출시 기념 영상','30초 안에 분위기만 보고 싶을 때 추천해요. PS5와 Xbox Series X|S용으로 공개된 짧은 출시 영상이에요.','Jason_and_Lucia_15.0m-_zb~mcy2zr','_yl5ELcmugI'),
   clip('출시 트레일러','제이슨과 루시아가 리오나이다 전역을 뒤흔드는 사건에 휘말려요. 음악을 맡은 프랑스 듀오 저스티스의 신곡도 들을 수 있어요.','Jason_and_Lucia_02.0uig00eojlokf','rz1B4B2yBZY'),
   clip('게임플레이 자세히 보기','PS5에서 촬영한 26분 분량의 게임플레이예요. 차를 모는 동안 카메라가 따라가는 방식과 장면이 전환되는 순간을 살펴보세요.','Vice_City_17.0er79m2u3nygs','tJbzMqJGH4k'),
   clip('공식 트레일러 2','루시아가 출소하는 날, 제이슨이 교도소 앞에 차를 세워요. 둘이 다시 만나는 장면과 키스에서 보낸 제이슨의 일상을 볼 수 있어요.','Jason_and_Lucia_01.0naeahss9-1x6','VQRLujxTm3c'),
   clip('공식 트레일러 1','처음 공개된 바이스 시티의 해변과 밤거리를 살펴보세요. 중간중간 휴대폰 세로 영상으로 동네 사람들의 소동이 펼쳐져요.','Vice_City_05.0~r~o0jzpp4a-','QdBZY2fkU-0')
  ],
  history:[
   classic('1984년 · 바이스 시티 스토리즈','도시 곳곳에 새 건물이 올라가던 시절이에요. 군인이었던 빅 밴스는 가족을 부양하려다 범죄 조직 간의 세력 다툼에 뛰어들어요.','ae01329b17c6f92ec10d153b9ecf6dc1','vicecitystories'),
   classic('1986년 · 바이스 시티','리버티 시티에서 온 토미 버세티는 첫 거래에서 돈과 물건을 모두 잃어요. 오션 비치의 호텔을 거점으로 사건의 배후를 쫓기 시작해요.','7c3466bd07d09ec14c9555505ea4e6af','vicecity'),
   {name:'오늘날 · GTA VI',summary:'이제 주인공은 제이슨과 루시아예요. 오션 비치의 파스텔빛 호텔은 여전하지만, 거리에서 벌어진 사건이 곧바로 소셜 미디어에 퍼지는 시대가 됐어요.',src:photo('Vice_City_15.11tb0mz68edqo'),url:vi+'only-in-leonida/vice-city'}
  ]
 }
})()
