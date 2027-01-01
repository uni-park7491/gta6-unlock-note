/* Profile prose, photo credits and spoiler boundaries are documented in checks/cast-sources.md. */
;(() => {
 'use strict'
 const people = []
 function person(id, slug, still, name, en, actor, role, aliases, intro, personality, story, missions) {
  const official = window.GTA_WORLD.characters.find(c => c.en === en)
  const src = official ? official.src : 'https://assets.gta6guides.cc/media/characters/' + slug + '.' + still + '.webp'
  const sources = [
   [official ? 'GTA 6 Guides · 등장 임무' : 'GTA 6 Guides · 사진과 등장 임무', 'https://gta6guides.cc/characters/' + slug + '/'],
   ['Rockstar Games · 출연진', 'https://www.rockstargames.com/VI/credits']
  ]
  if (official) sources.unshift(['Rockstar Games · 인물과 사진', official.url])
  if (id === 'mendez') sources.push(['GTABase · 사건의 배경', 'https://www.gtabase.com/characters/gta-6/mendez'])
  people.push({ id, name, en, actor, role, src, aliases, intro, personality, story,
   missions: missions.split(' ').map(m => 'story-' + m), sources })
 }

 person('jason','jason-duval',null,'제이슨 듀발','Jason Duval','Dylan Rourke','주인공 · 키 렌토','제이슨 듀발 Jason',
  '전역 후 리오나이다 키스에 정착했다. 브라이언에게서 집을 빌려 살며 그가 맡기는 일로 집세를 대신한다.',
  '군에 들어갈 때부터 복잡한 생활을 정리하고 싶어 했다. 루시아가 돌아올 날이 다가오자 친구까지 불러 집 안을 손본다.',
  '루시아를 데리러 가기 전에 꽃과 목걸이를 사는 등 다섯 가지 준비를 마치면 두 사람의 관계가 하트 세 칸에서 시작한다. 이후 마티아의 일을 맡았다가 병원 신세를 지고, 회복한 뒤에는 루시아와 번갈아 움직일 수 있다.',
  'gone-fishing feng-shui coming-home discharge-time coffee-break')
 person('lucia','lucia-caminos',null,'루시아 카미노스','Lucia Caminos','Manni L. Perez','주인공 · 리오나이다','루시아 카미노스 Lucia',
  '어린 시절 아버지에게 싸움을 배웠다. 가족을 위해 벌인 일로 수감되어 리오나이다 교도소에서 이야기를 시작한다.',
  '어머니가 바라던 넉넉한 삶을 제이슨과 함께 이루려 한다. 출소 뒤에는 다음 수를 먼저 따지고 움직이려 한다.',
  '병원 바닥의 분홍색 선을 따라 203호에서 제이슨을 찾아낸다. 포트 겔혼에 자리를 잡은 뒤에는 비키와 함께 진통제를 구하고, 모제스를 찾아가 자기 차를 마련한다.',
  'prologue coming-home discharge-time whats-in-the-bag girls-trip moses')
 person('cal','cal-hampton',null,'칼 햄튼','Cal Hampton','Bobby Moynihan','키스의 무전 애호가','캘 캘 햄튼 Cal 낚시',
  '제이슨의 옛 룸메이트. 두 사람은 브라이언의 일을 함께 맡는다. 공략에 나오는 ‘캘’도 이 친구다.',
  '맥주 한 캔과 해안경비대 무전이면 집에서도 심심할 틈이 없다. 낚은 물고기 크기를 놓고 제이슨에게 내기까지 건다.',
  '루시아가 돌아오기 전 제이슨과 가구를 옮기고 게임을 한다. 뒤이어 날아오는 물고기 사진이 낚시 내기의 시작이다. 갬빗 베이에서 2파운드가 넘는 스톱라이트 패럿피시를 낚아 보자.',
  'gone-fishing unwanted-attention feng-shui catch-a-bigger-fish ring-the-bell')
 person('boobie','boobie-ike',null,'부비 아이크','Boobie Ike','Mike Forbs','클럽과 음반사 투자자','부비 잭 오브 하츠 Jack of Hearts Only Raw Records',
  '바이스 시티에서 부동산과 클럽, 녹음실을 운영하는 사업가. 잭 오브 하츠와 음반사 온리 로우의 자금줄이다.',
  '여러 사업을 굴리면서도 드레콴과 시작한 음악 사업에 유독 공을 들인다. 레이블의 이름을 알릴 히트곡 하나를 기다린다.',
  '베이사이드에 들어선 두 사람을 맞는다. 부비의 운전을 맡아 리틀 쿠바까지 가면 보석과 표시된 지폐를 사들이는 야스마니를 만난다. 나중에는 부비의 거래 현장에 경찰이 들이닥친다.',
  'welcome-to-vice-city boobie-time bricked-up')
 person('drequan','dre-quan-priest',null,'드레콴 프리스트','Dre’Quan Priest','Naiqui Macabroad','온리 로우 레코즈 운영자',"드레콴 드레퀀 드레쿠안 Dre'Quan Only Raw Records",
  '부비의 클럽에서 공연할 가수를 섭외하던 시절을 거쳐 직접 레이블을 꾸렸다. 소속 가수는 랩 듀오 리얼 다임즈다.',
  '거리에서 돈을 벌 때부터 목표는 음악이었다. 작은 클럽의 무대에서 시작해 이제는 바이스 시티 전체를 관객으로 꿈꾼다.',
  '바이스 시티에 온 옛 친구들에게 거처를 주선한다. 녹음실에서 곡을 듣고 뮤직비디오 촬영을 돕던 일이 단테의 자료를 되찾고 VYB 공연을 성사시키는 데까지 이어진다.',
  'dealers-choice top-billing cooties photo-shoot fresh-evidence headliners')
 person('dimez','real-dimez',null,'리얼 다임즈','Real Dimez','Hood Brat (베이럭스) · Krissy Celess (록시 라샤드)','바이스 시티의 랩 듀오','베이럭스 베이 럭스 록시 라샤드 Bae-Luxe Roxy Rashad DWNPLY',
  '베이럭스와 록시 라샤드는 고등학교 때부터 친구다. DWNPLY와 함께한 곡으로 대중에게 두 사람의 이름을 알렸다.',
  '거침없는 가사와 소셜 미디어를 함께 활용한다. 첫 성공 이후 긴 공백을 거쳐 드레콴의 레이블에서 다시 도전한다.',
  '루시아가 합류한 뮤직비디오에서 두 사람이 DWNPLY의 차를 부순다. 촬영 임무를 마치면 베이 럭스의 얼룩말 무늬 야구방망이를 받는다. 이후 화보와 클럽 공연으로 무대가 넓어진다. 옥상 화보 촬영 임무의 보상은 두 사람이 쓰던 W-10 두 자루다.',
  'cooties photo-shoot fresh-evidence headliners')
 person('raul','raul-bautista',null,'라울 바티스타','Raul Bautista','Manny Perez','은행 강도단의 리더','라울 바우티스타 라울 바티스타 은행 습격',
  '바이스 시티에서 함께 일할 사람을 찾는 베테랑 은행 강도. 거액의 보상에 걸맞은 위험을 감수할 동료를 고른다.',
  '사람을 설득하고 역할을 나누는 솜씨가 좋다. 성공 경험이 쌓이면서 팀원들이 감당해야 하는 위험도 커진다.',
  '발신 번호를 숨긴 연락으로 루시아에게 차를 옮기는 일을 맡긴다. 이후 안드레아와 은행을 답사하고 니콜을 영입해 금고를 공략한다. 다음 작전의 표적은 바이스 시티 국제공항이다.',
  'car-service first-impressions sinfrontera-national-bank security-expert the-cartel-heist vcia-takedown')
 person('brian','brian-heder',null,'브라이언 헤더','Brian Heder','Stephen Root','키스의 조선소 주인','브라이언 헤더 선착장 보트 밀수',
  '리오나이다 키스에서 오랫동안 밀수업을 해 왔다. 아내 로리와 일터를 지키며 제이슨이 사는 집도 관리한다.',
  '험한 일은 젊은 일꾼에게 맡길 줄 안다. 제이슨에게는 밀린 집세를 받으러 가는 일부터 해상 운반까지 온갖 부탁을 한다.',
  '초반에 도니가 잃어버린 꾸러미를 찾으면 브라이언과 도니 중 누구에게 넘길지 결정할 수 있다. 이후 헤더 부부와 다시 만나 항구의 일을 끝내면 두 주인공 모두 SCOOP 절단 도구를 갖게 된다.',
  'lab-fees pipework down-to-earth find-the-lost-drugs clear-skies meet-the-heders')

 person('mendez','aldo-mendez','e43e246e.832','알도 멘데즈','Aldo Méndez','Chris McKinney','바이스 시티 경찰 지휘관','멘데스 멘데즈 경감 Captain Aldo Mendez VCPD',
  '바이스 시티 경찰 특수팀을 이끄는 인물. 두 번째 트레일러에서 제이슨과 루시아가 몸을 숨긴 사이 무전기를 들고 현장에 들어서는 경찰이다.',
  '직접 현장에 나와 부하들을 지휘한다. 무엇을 압수하고 증거를 누구에게 넘기려 하는지 따라가면, 멀리 떨어진 두 사건에 같은 경찰이 나타난 이유가 보인다.',
  '1챕터 그래스리버스 방문자 센터에서 피트 갈레키 경사에게 두 사람의 가방을 넘기라고 요구한다. 갈레키가 거절한 뒤 현장에 남은 멘데즈의 부하가 경찰관들을 쏜다. 3챕터에는 부비의 거래 현장을 급습한다. 멘데즈의 배후는 카밀라 푸엔테스 상원의원으로, 가방을 둘러싼 추격은 5챕터의 마지막 두 임무까지 이어진다.',
  'tourist-trap bricked-up protective-custody the-end-of-the-road')
 person('mattia','mattia-tauro','f0efa40c.960','마티아 타우로','Mattia Tauro','Massi Pregoni','키스의 일거리 중개인','마티아 캣 카테리나 러스티 앵커',
  '루시아의 옛 감방 동료 카테리나의 남자친구다. 키스의 술집 러스티 앵커에서 두 커플이 만난다.',
  '화려한 파티와 요트를 즐기고, 재력가를 잘 안다는 말을 흘리며 사람을 끌어들인다.',
  '간단히 끝날 거라며 제안한 가방 운반이 두 사람의 생활을 뒤흔든다. 4챕터 말에 다시 보낸 연락은 그의 고용주 조르지오와의 만남으로 이어진다. 5챕터에서 마티아를 도울지는 직접 결정할 수 있다.',
  'coming-home day-release tourist-trap starting-from-zero vc-baby')
 person('donnie','donnie','cf0758fd.630','도니','Donnie','Brad Carter','수상비행기 조종사','도니 비행기 조종사 밀수',
  '브라이언의 수상비행기를 몰고 키스 곳곳에 짐을 떨어뜨린다. 물에 떨어진 짐을 건지는 쪽은 제이슨과 칼이다.',
  '일을 하는 틈에 자기 몫을 따로 챙기는 버릇이 있다. 도니가 흘린 물건을 찾느라 친구들이 자주 바빠진다.',
  '첫 운반부터 킹피셔스에게 붙잡혀 제이슨이 구하러 간다. 나중에 잃어버린 짐 네 묶음을 모두 찾았다면 「맑은 하늘」 전에 도니에게 직접 돌려줄 때 보수가 더 크다.',
  'gone-fishing clean-up-after-donnie find-the-lost-drugs clear-skies don-gone')
 person('lori','lori-heder','7feb5949.832','로리 헤더','Lori Heder','Orlagh Cassidy','조선소 공동 운영자','로리 상그리아 헤더 부부',
  '브라이언 헤더의 세 번째 아내. 부부가 함께 키스의 조선소를 운영하며 밀수 일을 맡는다.',
  '제이슨에게는 상그리아를 대접하는 집주인으로도 익숙하다. 일 얘기를 나누는 자리에서는 브라이언과 나란히 손님을 만난다.',
  '키스에서 알고 지내던 두 커플이 3챕터에 다시 만난다. 헤더 부부와의 더블데이트에서 이어지는 항구 일은 이후 컨테이너를 열 수 있는 계기가 된다.',
  'coming-home swamped meet-the-heders')
 person('mia','mia-caminos','2d38e678.960','미아 카미노스','Mia Caminos','Roselyn Sanchez','루시아의 어머니','미아 부동산 루시아 엄마',
  '리버티 시티에서 딸 루시아와 살던 때부터 더 좋은 집을 꿈꿨다. 리오나이다에서는 부동산 일을 시작한다.',
  '가족의 형편을 바꾸고 싶은 마음은 딸과 닮았다. 직접 매물을 보여 주며 루시아에게 새 일터를 소개한다.',
  '3챕터에 딸과 햄릿의 매물을 둘러본다. 수영장에 악어가 들어와 있는 집이 바로 이곳이다. 뒤이은 부동산 일은 미아의 문에 남은 쪽지로 시작한다.',
  'mami-knows-best south-leonida-real-estate')
 person('vicki','vicki','2bf3a9b4.833','비키','Vicki','Taryn Manning','딜라이츠 댄서','비키 모텔 10호 딜라이츠',
  '포트 겔혼의 스타렛 모텔 10호에 사는 댄서. 근처에서 필요한 걸 누구한테 구할 수 있는지 빠삭하다.',
  '낯선 동네에 막 도착한 루시아의 사정을 듣고 직접 길을 안내한다. 자기 일터의 사정도 속속들이 안다.',
  '제이슨의 진통제가 필요한 루시아에게 덩크를, 차가 필요한 루시아에게 모제스를 소개한다. 나중에는 자신이 일하는 딜라이츠의 사장을 털자고 제안한다.',
  'girls-trip afternoon-delight')
 person('moses','moses-watkins','cc1b95e0.958','모제스 왓킨스','Moses Watkins','Aaron Morton','포트 겔혼 정비사','모제스 모세스 모 Mo 차량 등록 추적기',
  '포트 겔혼에서 정비소를 운영한다. 추적기가 없는 저가 차량의 등록과 매입을 맡으니 초반에 기억해 둘 이름이다.',
  '주변에서 모라고도 부르지만 본인은 모제스라는 이름을 더 좋아한다. 부탁한 차를 깨끗하게 받으면 보수를 더 얹어 준다.',
  '비키의 소개를 받은 루시아에게 조건에 맞는 차 한 대를 무료로 등록해 준다. 요청받은 차량 여섯 대를 넘긴 뒤 선물 연락이 오면 정비소 옆 작은 차고에서 설튼을 받을 수 있다.',
  'moses daily-driver steal-vehicles-for-moses collect-moses-gift')
 person('bret','bret-vogel','06f1f151.960','브렛 보겔','Bret Vogel','Jariko Denman','칼라가산 사냥 의뢰인','브렛 브레트 브렐 사냥 Killtelligence',
  '제이슨과 함께 군에서 복무했다. 지금은 칼라가산 국립공원 인근에서 사냥 업체 킬텔리전스를 운영한다.',
  '동물의 종류만큼 사냥감의 상태를 꼼꼼히 따진다. 계약을 채우려면 개체의 등급도 살펴야 한다.',
  '2챕터에 자유 전환이 열린 뒤 문자로 도움을 청한다. 제이슨 혼자 찾아가 첫 의뢰를 마치면 타겟 덱을 받을 수 있다. 15건의 계약에는 최상 또는 양호 등급만 인정된다.',
  'veteran-hunted brets-hunting-decks')
 person('valentina','valentina','56c1cc36.832','발렌티나','Valentina','Josephine Phoenix','오션 비치의 중개인','발렌티나 Val Tina',
  '바이스 시티의 재력가들과 연예계 인맥을 두루 아는 인물이다. 발 또는 티나라는 이름으로도 불린다.',
  '법률 상담이 필요할 때도, 배우의 경호원을 찾을 때도 적임자를 연결한다. 누구를 누구에게 소개하는지가 주요 단서다.',
  '오션 비치에서 두 사람을 변호사 에이브에게 보내고, 배우 안드레스의 경호를 맡긴다. 「일몰」에서 라울은 발렌티나가 하드 드라이브 거래 도중 자신을 넘겼다고 주장한다. 이후 안드레아의 전화로 또 다른 사정을 듣게 된다.',
  'ocean-beach lawyer-up party-hard sunset')
 person('giorgio','giorgio-gallo','6ca6cd62.960','조르지오 갈로','Giorgio Gallo','Sergio Castellitto','해운 재벌','조르지오 조르죠 갈로 빌지코 Bilgeco',
  '바이스 시티의 해운업을 움직이는 빌지코의 상속자. 페가시 레지던스에 펜트하우스를 소유하고 있다.',
  '자신의 영향력으로 상대가 원하는 것을 먼저 제시한다. 그 대가로 꺼내는 부탁에는 해운 사업의 뒷사정이 얽혀 있다.',
  '마티아의 고용주였던 조르지오가 직접 거래를 제안한다. 알바니아 조직에 진 빚 때문에 곤란해진 그는 두 사람의 법적 문제를 해결해 주는 대가로 도움을 청한다. 비니가 현장 작전을 맡는다.',
  'starting-from-zero bird-in-the-hand taking-liberties protective-custody')
 person('andrea','andrea','23c32337.960','안드레아','Andrea','Christine Spang','라울 팀의 현장 요원','안드레아 은행 공항',
  '라울과 손발을 맞춰 온 팀원. 계획을 세우는 자리와 직접 정보를 얻으러 가는 현장을 오간다.',
  '은행의 내부 구조를 살피거나 목표에 접근할 일자리를 찾는 등 작전 전 준비에 능하다. 루시아와 둘이 움직이는 일도 많다.',
  '은행 답사 뒤 왓슨 베이의 슬로피 몰리에서 루시아와 따로 만난다. 국제공항 작전 때는 수하물 업무를 발판 삼아 안으로 들어갈 길을 마련한다.',
  'credit-check sinfrontera-national-bank the-missing-link too-much-baggage vcia-takedown')
 person('yago','yago','58866646.549','야고 히메네스','Yago Jiménez','Victor Almanzar','스트리트 레이서','야고 Yago Jimenez 엘레지 도로 경주',
  '바이스 시티의 길거리 레이서. 애니스 엘레지 ’90을 몰고 솔턴과 리틀 쿠바에서 제이슨과 인연을 맺는다.',
  '경쟁심이 강하면서도 다른 운전자의 기술을 배우는 데 거리낌이 없다. 제이슨에게 먼저 운전 요령을 묻는다.',
  '경주에서 만난 제이슨에게 맞대결을 청한다. 세 번째 연락에 모래시계가 뜨면 놓치기 전에 참가하자. 이후 리틀 쿠바의 식당 뒤편으로 도움을 청할 만큼 가까워진다.',
  'join-a-street-race bumper-to-bumper race-against-yago brother-to-brother')
 person('randy','randy','1b57f15a.960','랜디 코즐로프','Randy Kozlov','Serge Didenko','고급차 수출업자','랜디 코즐로프 차량 목록 키 클로너 조루쏘',
  '리오나이다에서 고가의 희귀 차량을 구해 해외로 내보낸다. 의뢰할 때 원하는 차종을 목록으로 보낸다.',
  '특정 모델을 콕 집어서 찾으며 차량의 상태까지 따져 추가 보수를 지급한다.',
  '라울의 일을 맡은 루시아가 발세로에서 차를 넘기며 처음 연결된다. 조루쏘를 가져오는 과정에서 키 클로너를 설치하고, 인도를 마치면 랜디의 희망 목록이 열린다.',
  'car-service steal-the-zorrusso-for-randy randys-wish-list mansion-thrax')
 person('yasmani','yasmani','261672ec.900','야스마니 카브레라','Yasmani Cabrera','Hiram Delgado','리틀 쿠바 장물상','야스마니 보석 지폐 ATM',
  '리틀 쿠바에서 강도 의뢰에 필요한 정보를 팔고 전리품을 사들인다. 보석이나 표시된 지폐를 처분할 때 만날 사람이다.',
  '어느 가게가 돈이 되는지 훤히 안다. 손님에게 일감을 주고 직접 매입까지 맡아 단골을 만든다.',
  '부비의 운전을 하다가 소개받는다. 첫 보석을 넘기면 잠긴 문을 여는 도구를 일찍 얻을 수 있다. 「신용 조회」까지 끝내면 시간제한이 있는 ATM 의뢰로 이어진다.',
  'boobie-time yasmanis-jewelry-jobs yasmanis-atm-jobs yasmanis-payday-loans-jobs')

 person('mandy','mandy','0bd48116.754','맨디','Mandy','Lexie Shoaibi','제이슨의 이웃','맨디 배관 싱크대',
  '브라이언의 집을 빌려 사는 키스 주민. 가까이 사는 제이슨에게 관심을 보인다.',
  '호감도 불만도 숨기지 않는다. 집세를 받으러 온 제이슨을 붙잡고 싱크대 문제부터 해결해 달라고 한다.',
  '싱크대를 고치는 동안 맨디가 여러 번 다가오지만 연애로 이어지는 선택지는 없다. 집을 나설 때 밖으로 던져진 상자를 확인하면 시가를 주울 수 있다.',
  'pipework')
 person('kenton','kenton-rees','a5e35cbe.960','켄튼 리즈','Kenton Rees','Machel Montano','잠수 투어 선장','켄턴 켄튼 보물 다이빙 난파선 스쿠버',
  '키 렌토에서 다이빙 손님을 태우고 배를 띄운다. 리오나이다 남쪽 바다에 잠긴 난파선을 찾아다니는 보물 사냥꾼이기도 하다.',
  '바다 밑에 값나가는 물건이 잔뜩 남았다고 믿는다. 현장에서 직접 건져 온 금화와 귀중품을 사들인다.',
  '제이슨이 첫 단체 잠수 손님을 안내하고 나면 배와 장비를 빌려준다. 3챕터에 다시 연락이 왔을 때 키 렌토로 돌아가야 마지막 두 잠수 구역까지 열린다.',
  'island-dreams search-the-dive-sites maritime-disputes')
 person('dunk','dunk','4cf09166.960','덩크','Dunk','Brad Fleischer','포트 겔혼의 거래상','덩크 진통제 켈리 카운티',
  '포트 겔혼의 트레일러에서 지내는 소규모 딜러다. 동네에서 물건을 구할 때 비키가 찾아가는 사람이다.',
  '필요한 물건이 어디 있는지 알아본 뒤 다시 전화를 건다. 거래가 이어지면 켈리 카운티 곳곳의 정보도 흘려준다.',
  '비키를 통해 제이슨의 진통제를 찾는 루시아와 연결된다. 첫 통화로 의뢰명이 바뀌어도 두 번째 연락이 남아 있다. 이후에는 전리품을 넘길 수 있는 거래처가 된다.',
  'girls-trip painkiller-supplier slam-dunk dunks-robbery-tips')
 person('nicole','nicole-park','807e0bb5.960','니콜 박','Nicole Park','Sierra Katow','금고 보안 전문가','니콜 박 보안 금고',
  '신프론테라 내셔널 뱅크의 보안 장치를 잘 아는 전문가다. 라울의 팀이 기술적인 조언을 구한다.',
  '설명을 마치면 팀원이 직접 해 보도록 연습용 금고를 구해 오게 한다. 루시아가 기술을 익히는 데 중요한 역할을 한다.',
  '은행 답사 직후 두 사람이 웨이닝 샌즈에서 니콜을 데려온다. 스톡야드에서 마지막 금고 연습까지 성공하면 길의 한정 아이템과 1,500달러를 챙길 수 있다.',
  'security-expert safe-word the-cartel-heist')
 person('tyrone','tyrone','9e60994b.960','타이론 루소','Tyrone Russo','Taylor Novak','라 펄의 거래상','타이론 키티 리터 Kitty Litter 야옹이 약',
  '라 펄의 아파트를 거점으로 일하는 딜러다. 드레콴을 아는 사이로 바이스 시티의 유통 사정에 밝다.',
  '새로운 합성 약물이 동네에 퍼지는 상황을 경계한다. 처음 만날 때 제이슨이 보인 태도를 나중에도 기억한다.',
  '드레콴과 함께한 거래에서 처음 만난다. 찰스의 행방을 찾으면 거래처가 되고, 지도에 뜨는 약물 관련 지점 스무 곳 중 열다섯 곳을 처리하면 마지막 일을 맡긴다.',
  'dealers-choice tyrone here-kitty-kitty take-out-kitty-litter spin-on-this')
 person('shirley','shirley','26674095.900','셜리 베이커','Shirley Baker','Carolee Carmello','키 렌토 주민','셜리 럼 스쿠터',
  '집 앞을 지나는 제이슨을 불러 세우는 이웃. 처음 원하는 건 럼 한 병이다.',
  '가벼운 심부름으로 말문을 연 뒤 이웃의 이동용 스쿠터를 가져다 달라는 엉뚱한 부탁도 한다.',
  '럼을 건네면 집중력이 오르고 이튿날 다시 찾아가면 두 번째 의뢰를 받을 수 있다. 두 부탁 모두 「관광 사기」를 시작하는 순간 사라진다.',
  'get-shirleys-rum steal-the-scooter')
 person('billy','billy','23e3ebc3.788','빌리','Billy','Spenser Granese','스릴빌리즈 리더','빌리 머드 클럽 오프로드 산체스',
  '흙길을 누비는 라이더들을 이끈다. 산체스를 타고 스릴빌리 머드 클럽에서 활동한다.',
  '트랙에서 눈여겨본 실력자를 실제 일에도 불러 모은다. 오토바이가 필요한 일이라면 특히 먼저 연락이 온다.',
  '머드 클럽에서 상금을 놓고 달린 지 몇 시간 뒤, 라이더 한 명이 부족하다며 연락한다. 다음 챕터에서는 쇼핑몰과 임페일러 일을 거쳐 다시 머드 클럽으로 돌아온다.',
  'thrillbillies twist-wrist-smash-grab mall-rats the-impaler hometown-heroes')
 person('andy','andy','dc94befe.960','앤디','Andy','Mallory Wu','루시아의 오랜 친구','앤디 셀레리카 Cellerica',
  '키 렌토에서 바텐더로 일하는 루시아의 절친이다. 제이슨도 편하게 찾아가 부탁할 수 있는 사이다.',
  '친구의 귀가를 미리 챙기고 새로 시작한 일에도 함께하자고 손을 내민다.',
  '루시아가 출소하는 날 입을 옷을 맡아 둔다. 3챕터에는 벨빌로 이사한 뒤 루시아에게 셀레리카 제품 배달을 부탁한다. 마지막 창고 일까지 마치면 가입비를 돌려받는다.',
  'get-lucias-clothes coming-home climbing-the-cellerichain pay-the-cellerica-fee puff-puff-pass')
 person('abe','abe-gonzalez','9b1d5cd5.960','에이브 곤잘레스','Abraham Gonzalez','Nick Pupo','바이스 시티의 변호사','에이브 에이브러햄 Abe Gonzalez 변호사',
  '다운타운에 사무실을 둔 루크레티아 법률 그룹의 대표다. 에이브는 에이브러햄을 줄여 부르는 이름이다.',
  '의뢰인에게 가능한 선택지를 제시하고 협상 조건을 조율한다. 사건이 복잡해질수록 그의 사무실을 자주 찾게 된다.',
  '발렌티나가 소개한 변호사다. 5챕터에는 하드 드라이브를 둘러싼 합의를 중개한다. 「보호 구금」을 시작하기 전 그의 사무실에서 연기를 선택하면 자유 활동을 이어 갈 수 있다.',
  'lawyer-up honest-abe unfinished-business protective-custody the-end-of-the-road')
 person('linda','linda','4403f7c9.900','린다','Linda','Lisa Emery','스타렛 모텔 관리자','린다 숙박비 모텔 목걸이',
  '포트 겔혼의 스타렛 모텔에서 숙박객을 맞는다. 방값을 치를 때는 프런트에서 린다를 찾으면 된다.',
  '숙박비 정산에는 단호하지만 사정에 따라 담보를 맡기는 방법도 받아 준다.',
  '제이슨이 루시아에게 목걸이를 선물해 뒀다면 2챕터 첫 숙박비를 당장 내지 않아도 된다. 프런트의 린다에게 담보로 맡겼다가 밀린 방값을 내면 다시 돌려받는다.',
  'overnight-charges behind-on-payments')

 // A zero chapter is safe to show before the first mission. Other edges reveal story events.
 const links = [
  ['jason','lucia','연인','키스에 둘만의 보금자리를 마련하려는 연인이다.',0],
  ['jason','cal','옛 룸메이트','한집에서 살았던 두 친구는 지금도 낚시와 게임을 함께 즐긴다.',0],
  ['jason','brian','집주인과 세입자','브라이언이 집을 내주고 제이슨은 다른 세입자들의 밀린 집세를 받으러 다닌다.',0],
  ['cal','brian','고용 관계','칼도 제이슨과 함께 브라이언이 맡긴 일을 처리한다.',0],
  ['brian','lori','부부이자 동업자','헤더 부부는 키스의 조선소를 함께 운영한다.',0],
  ['brian','donnie','일감과 운송','브라이언이 맡긴 짐을 도니가 수상비행기로 나른다.',0],
  ['jason','donnie','해상 운반 동료','도니가 공중에서 떨어뜨린 짐을 제이슨이 바다에서 회수한다.',0],
  ['brian','kenton','오랜 친구','켄튼이 보물 탐사에 나서기 전부터 이어진 인연이다.',0],
  ['jason','kenton','잠수 파트너','켄튼은 제이슨에게 다이빙 손님을 맡기고 바닷속 탐사를 돕는다.',0],
  ['brian','mandy','임대 계약','맨디가 살고 있는 집의 주인은 브라이언이다.',0],
  ['jason','mandy','이웃','맨디가 호감을 드러내는 상대는 이웃에 사는 제이슨이다.',0],
  ['jason','shirley','키 렌토 이웃','셜리는 집 앞을 지나는 제이슨에게 심부름을 부탁한다.',0],
  ['lucia','andy','절친','앤디는 루시아가 집에 돌아올 날을 기다리는 오랜 친구다.',0],
  ['lucia','mia','모녀','루시아는 어머니 미아가 바랐던 넉넉한 생활을 꿈꾼다.',0],
  ['lucia','mattia','친구의 연인','루시아와 같은 방을 썼던 카테리나가 마티아와 사귄다.',0],
  ['jason','mendez','경찰의 추적','트레일러에서 제이슨은 현장에 나타난 멘데즈를 피해 몸을 낮춘다.',0],
  ['lucia','mendez','경찰의 추적','루시아도 제이슨과 함께 멘데즈가 지휘하는 단속을 피한다.',0],
  ['mattia','mendez','가방 사건','마티아가 가져오라고 한 가방을 멘데즈가 증거물로 넘겨받으려 한다.',1],
  ['lucia','linda','숙박객과 관리자','루시아가 숙박비를 놓고 프런트의 린다와 협상한다.',2],
  ['lucia','vicki','모텔 이웃','도움이 필요한 루시아가 모텔 10호의 비키를 찾아간다.',2],
  ['vicki','dunk','단골과 거래상','비키는 평소 거래하던 덩크에게 루시아를 안내한다.',0],
  ['vicki','moses','정비사 소개','비키가 루시아에게 차를 등록할 곳으로 모제스의 정비소를 알려 준다.',2],
  ['lucia','moses','차량 등록','루시아가 포트 겔혼에서 개인 차량을 마련할 때 모제스가 돕는다.',2],
  ['jason','bret','전우','두 사람은 군에서 함께 복무했다.',0],
  ['jason','billy','머드 클럽','머드 클럽에서 달린 뒤 빌리가 제이슨 일행에게 라이더 자리를 제안한다.',2],
  ['jason','drequan','옛 친구','드레콴은 제이슨 일행의 바이스 시티 정착을 돕는 친구다.',0],
  ['boobie','drequan','음반사 동업자','부비가 투자하고 드레콴이 온리 로우 레코즈를 이끈다.',0],
  ['drequan','dimez','소속 가수','드레콴이 두 래퍼와 계약하고 바이스 시티 무대를 준비한다.',0],
  ['boobie','dimez','음반사 투자자','부비가 투자한 레이블의 다음 히트곡을 두 래퍼가 준비한다.',0],
  ['lucia','dimez','뮤직비디오','루시아가 두 사람의 뮤직비디오 촬영에 참여한다.',3],
  ['boobie','yasmani','거래처 소개','부비가 리틀 쿠바로 가는 길에 야스마니를 소개한다.',3],
  ['boobie','mendez','거래 현장 급습','부비의 일을 맡은 두 사람 앞에 멘데즈의 단속팀이 나타난다.',3],
  ['drequan','tyrone','거리의 인맥','제이슨은 드레콴과 함께한 거래에서 타이론을 만난다.',3],
  ['jason','yago','레이스 라이벌','야고는 제이슨에게 운전을 배우고 나서 맞대결을 청한다.',3],
  ['raul','andrea','작전 동료','안드레아는 라울과 함께 움직이는 고정 팀원이다.',0],
  ['raul','nicole','보안 자문','라울이 은행의 보안 장치를 잘 아는 니콜을 영입한다.',3],
  ['nicole','andrea','은행 작전팀','안드레아가 현장을 답사하고 니콜이 금고 훈련을 맡는다.',3],
  ['raul','randy','차량 거래','라울이 루시아에게 차량을 가져다줄 상대로 랜디를 지정한다.',3],
  ['lucia','randy','고급차 인도','루시아는 발세로에서 랜디에게 차를 건넨다.',3],
  ['jason','raul','팀 합류','제이슨은 루시아와 함께 라울의 은행 작전에 합류한다.',3],
  ['lucia','andrea','잠입 준비','루시아는 왓슨 베이에서 안드레아와 단둘이 작전을 준비한다.',3],
  ['valentina','abe','변호사 소개','법률 상담이 필요한 두 사람을 발렌티나가 에이브에게 보낸다.',4],
  ['valentina','lucia','경호 의뢰','발렌티나가 루시아와 제이슨에게 배우 안드레스의 경호를 맡긴다.',4],
  ['valentina','raul','거래의 이면','라울은 하드 드라이브 거래 중 발렌티나가 자신을 넘겼다고 주장한다.',4],
  ['mattia','giorgio','고용 관계','마티아가 이야기하던 재력가의 정체는 해운 재벌 조르지오다.',4],
  ['giorgio','abe','협상 상대','하드 드라이브를 둘러싼 협상이 막바지에 이르면서 두 사람이 한자리에 모인다.',5]
 ]
 window.GTACast = { people, links }
})()
