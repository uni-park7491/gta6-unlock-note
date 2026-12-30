/* Shared editorial pages. The same body is rendered for readers and the static build. */
;(() => {
 'use strict'
 const P=window.GuidePhotos
 const pages = []
 const link = (id,title) => '<a href="#'+id+'">'+title+'</a>'
 const more = (...items) => '<div class="lr-links">'+items.map(pair=>link(...pair)).join('')+'</div>'
 const steps = rows => '<ol>'+rows.map(text=>'<li>'+text+'</li>').join('')+'</ol>'
 const group = (title,body) => '<section class="lr-group"><h2>'+title+'</h2>'+body+'</section>'
 const fold = (title,body,open=false) => '<details'+(open?' open':'')+'><summary>'+title+'</summary><div class="lr-body">'+body+'</div></details>'
 const pairs = rows => '<dl>'+rows.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'
 const labels = {beginner:'초보자 길잡이',controller:'PS5 설정',money:'돈 버는 법',wanted:'수배 해제'}
 function add(id,path,title,description,body){
  const tabs = Object.entries(labels).map(([key,name])=>key===id?'<strong aria-current="page">'+name+'</strong>':link(key,name)).join('')
  pages.push({id,path,title,description,html:'<article class="learn"><div class="lr-nav" role="navigation" aria-label="입문 공략">'+tabs+'</div><div class="lr-lead"><span>GTA6 KOREA &nbsp; / &nbsp; 스토리 모드</span><h1>'+title+'</h1><p>'+description+'</p></div>'+body+'</article>'})
 }
 const save = steps([
  '자유 이동 중에 PS5의 Options를 누르고 <b>게임(Game) → 게임 저장(Save Game)</b>을 여세요. 저장이 회색이면 진행 중인 임무를 끝낸 뒤 다시 시도하세요.',
  '수동 저장 슬롯 15개 중 빈칸을 골라 저장하세요. 중요한 선택 전과 후에 서로 다른 칸을 쓰면 이전 시점으로 돌아갈 수 있어요.',
  '게임 → 불러오기(Load Game)에서 임무 이름과 날짜·시간을 대조하세요. 자동 저장은 이름 앞에 (Autosave)가 붙은 한 칸을 계속 갱신해요. 예전 파일을 불러오면 현재 자동 저장이 사라질 수 있어요.'
 ])+'<p>미션 도중에는 일시 정지 메뉴에서 체크포인트 재시도와 임무 재시작을 확인하세요. 이 사이트의 ‘내 진행’은 공략을 찾기 위한 기록이에요. PS5 저장 파일과는 별개예요.</p>'
 const missPhoto=id=>P.figure(P.guide(id),{'g-rum':'스리 시츠 주류점 앞','outfit-yacht-shades':'요트 난간에서 만나는 커플','g-ring':'러스티 앵커 입구'}[id])
 const misses = [
  ['셜리가 부르면 옆집부터','제이슨으로 초반 의뢰 네 개를 끝내 「배관 작업」이 열렸다면 옆집에 들러 럼을 건네세요. 게임에서 하루쯤 뒤 스쿠터 부탁도 마치세요. 「추스르기」를 마치면 바로 「관광 사기」가 시작돼 두 의뢰가 사라져요.','g-rum','셜리의 두 부탁'],
  ['요트에서 아래층에 내려가기 전','「연수 휴가」에서 루시아가 드레스를 고르고 마티아를 찾을 때예요. 중간 갑판 앞쪽 계단 근처 난간에서 커플에게 말을 걸어 선글라스를 받으세요.','outfit-yacht-shades','갑판에서 커플 찾기'],
  ['캘의 초대 문자를 받은 뒤','「연수 휴가」 후 「수렁」을 시작하기 전에 러스티 앵커에 가세요. 캘을 집까지 데려다주고 문자가 오면 주점에서 흰 티셔츠와 모자를 살 수 있어요.','g-ring','주점 기념품 해금']
 ]
 add('beginner','/beginner','GTA6 초보자 길잡이','첫 30분에 익혀 둘 조작과 저장 방법, 1챕터에서 놓치기 쉬운 보상을 순서대로 살펴보세요.',
  group('첫 30분, 무엇부터 할까?',
   '<p>아래 시간은 연습에 쓸 시간을 나눠 본 예시예요. 미션이 길어지면 끝나는 시점에 맞춰 다음 단계로 넘어가세요.</p>'+
   pairs([
    ['처음 5분','일시 정지 → 설정 → 조작 방식을 확인하세요. 기본 배치는 L3로 달리고 ×로 뛰어넘어요. '+link('controller','듀얼센스 추천 설정')],
    ['다음 10분','프롤로그와 첫 임무를 따라가며 방향키 ↓로 목표를 다시 확인해 보세요. 이동 중에는 미니맵을 항상 표시하면 다음 회전 지점을 보기 편해요.'],
    ['남은 15분','「낚으러 가기」 후 제이슨 집에서 자유롭게 움직일 수 있으면 수동 저장부터 하세요. 이후 「관심은 꺼 줘」의 차고 뒷방에서 현금 150달러를 챙겨 보세요.']
   ])+more(['story-gone-fishing','첫 거점 열기'],['story-unwanted-attention','차고 위치'],['money','초반 돈벌이']))+
  group('게임을 끄기 전에',fold('수동 저장과 자동 저장 확인하기',save))+
  group('상점에서 사지 않고 챙기는 장비와 차',P.pair([P.guide('g-aviator'),'전파탑의 낙하산'],[P.guide('g-assassin'),'퍼밋 키스 난파선의 고유 권총'])+
   fold('키 렌토 남쪽 전파탑 · 낙하산','<p>남서쪽 1번 도로 근처의 해안 전파탑 꼭대기에서 주워요. 뛰어내리기 전에 소지품에 들어왔는지 확인하세요.</p>'+more(['g-aviator','전파탑 위치']))+
   fold('퍼밋 키스 난파선 · 고유 권총','<p>키 렌토 서쪽 섬 사이로 배를 타고 가세요. 부서진 선체의 중앙 틈에서 어쌔신 니퍼 .38을 찾을 수 있어요.</p>'+more(['g-assassin','난파선 위치']))+
   fold('캘의 낚시 도전 · 블레이징 피닉스','<p>1챕터 「풍수지리」 후 제이슨으로 캘의 문자를 확인하세요. 도전은 이때 시작할 수 있어요. 다섯 기록을 모두 넘긴 뒤 키 렌토 남서쪽 정비소에서 조이에게 말을 걸면 차를 받을 수 있어요.</p>'+more(['fishing-cal','낚시 도전 순서'],['car-ripped-shredded-2','차량 받는 곳'])))+
  group('1챕터에서 놓치기 쉬운 보상 세 가지',
   '<p>임무 이름과 보상은 접어 두었어요. 원하는 시점만 펼쳐 보세요.</p><div class="lr-spoilers"><button type="button" data-lr-spoiler hidden>스포일러 모두 보기</button>'+
   misses.map(([when,note,to,label])=>fold(when,missPhoto(to)+'<p>'+note+'</p>'+more([to,label]))).join('')+'</div>')+
  group('챕터를 넘기기 전 확인할 것',
   fold('2챕터 · 이사 자금과 무료 등록','<p>루시아의 첫 무료 등록 기회는 조건에 맞는 차 한 대예요. 이사에 필요한 15,000달러를 먼저 남기고 튜닝과 의상은 남은 예산 안에서 고르세요.</p>'+more(['story-moses','무료 등록 조건'],['story-prepare-for-vice-city','이사 준비']))+
   fold('3챕터 · 떠나기 전에 열어 둘 차고','<p>「카르텔 습격」을 시작하기 전에 베이사이드 201호의 단서 두 개를 찾고 라 펄에서 차고까지 열어 두세요. 특별 도색 차를 발견해도 소유권 등록에는 비용이 들 수 있어요.</p>'+more(['car-girlypop-16','분홍 그라울러'],['box-emerus','컨테이너 속 슈퍼카'],['garage','등록비 조회']))+
   fold('4챕터 · 선택 보상과 시한','<p>「파티 하드」 후 「파워 플레이」 전에 「불량 기사!」를 끝내세요. 「잘 좀 보시계」에서 의상을 선택하고 싶다면 임무 시작 전에 별도 슬롯에 저장하세요.</p>'+more(['car-felipe','시한이 있는 차량'],['outfit-nola','의상 선택'],['story-company-cars','법인 차량 비교']))+
   fold('5챕터 · 펜트하우스는 언제 열릴까?','<p>「도기 백」과 「VC 베이비」 뒤 「새비지 글로리 작전」을 끝내면 페가시 레지던스 펜트하우스가 열려요. 차를 세울 수 있는 곳은 펜트하우스 차고 3칸과 스톡야드 NE 15번가 차고 2칸이에요. 자유 이동이 막혔다면 「정직한 에이브」 진행 상태도 확인하세요.</p>'+more(['homes','두 차고 위치'],['story-operation-savage-glory','거처 해금 임무'],['story-honest-abe','자유 이동 시점']))+
   more(['chapters','챕터별 해금 전체'],['rankings','가장 빠른 차 순위'],['tips','초보자가 자주 놓치는 것'])))
 const shot = (file,caption) => '<figure><img src="https://static.beebom.com/wp-content/uploads/2026/11/gta-6-'+file+'.jpg?w=1024" alt="'+caption+'" loading="lazy" referrerpolicy="no-referrer"><figcaption>'+caption+'</figcaption></figure>'
 const settings = rows => '<div class="lr-values"><div><b>설정 항목</b><b>기본</b><b>추천 시작값</b></div>'+rows.map(([key,base,rec,why])=>'<div><strong>'+key+'</strong><span>'+base+'</span><b>'+rec+'</b><p>'+why+'</p></div>').join('')+'</div>'
 add('controller','/settings/controller','GTA6 PS5 패드 추천 설정','달리기부터 운전까지 기본 버튼을 확인하고, 조이스틱 감도와 데드존을 내 듀얼센스에 맞춰 보세요.',
  more(['ps5-video','PS5·Pro 화질과 프레임 설정'])+
  group('기본 버튼 한눈에 보기',
   '<p>Options → 설정(Settings) → 조작 방식(Control Scheme)에서 기본(Default)을 선택한 PS5 기준이에요. 버튼을 길게 누르거나 상황이 바뀌면 동작도 달라져요.</p>'+
   fold('걸을 때 · 달리기와 상호작용',pairs([
    ['왼쪽 / 오른쪽 스틱','이동 / 시점 이동. 스틱을 눌러 사용하는 버튼이 각각 L3와 R3예요.'],
    ['L3 / R3','L3를 눌러 달리기, 다시 눌러 전력 질주. R3는 뒤돌아보기예요.'],
    ['× / ○','점프·넘기 / 웅크리기'],['△ / □','상호작용·탑승 / 근접 공격'],['L1 / R1','무기 넣기 / 엄폐'],['↑ / ↓','휴대폰 / 목표와 미니맵'],['터치패드 / Options','지도 / 일시 정지. 터치패드 기능은 설정에서 바꿀 수 있어요.']
   ]),true)+
   fold('조준할 때 · 어깨 전환과 확대',pairs([['L2 / R2','조준 / 발사'],['△ / R3','빠른 무기 교체 / 확대 또는 투척 궤적'],['← / ↑·↓','조준 방향을 반대 어깨로 전환 / 조준경 확대·축소'],['L3 + R3','집중 모드']]))+
   fold('운전할 때 · 브레이크와 시점',pairs([['R2 / L2','가속 / 제동·후진'],['× / △','핸드브레이크 / 내리기'],['○ / R3','전조등 / 뒤 보기'],['← / →','좌우 방향지시등'],['L3 / R1','경적 또는 니트로 / 발사']]))+
   fold('GTA5처럼 ×로 달리고 싶다면','<p>조작 방식에서 클래식(Classic)을 고르세요. 달리기는 ×, 점프는 □, 웅크리기는 L3, 근접 공격은 ○로 바뀌어요.</p>'))+
  group('시점이 너무 빠르거나 조준이 흔들릴 때',
   '<p>설정 → 컨트롤러에서 시작하세요. 기본 열은 PS5 설정 화면과 공개 공략 기준이에요. 초기 설정이나 패치에 따라 내 화면이 다를 수 있으니 원래 값을 먼저 기록하세요.</p>'+
   settings([
    ['시점 감도 가로 / 세로','7 / 7','8 / 7','좌우로 돌 때만 답답하면 가로를 한 칸 올리세요.'],
    ['조준 감도 가로 / 세로','7 / 7','7 / 6','조준점이 위아래로 빗나가면 세로를 한 칸 낮추세요.'],
    ['조준 가속','7','6','스틱을 끝까지 밀 때 속도가 너무 빨라지면 낮춰 보세요.'],
    ['데드존 좌 / 우','4 / 4','3 / 3','중앙에서 작은 입력을 무시하는 범위예요. 낮을수록 조금만 기울여도 반응해요.'],
    ['적응형 속도 제한','켜짐','경주 시 끔','도로 속도에 따라 R2가 걸리는 느낌이 불편할 때만 바꾸세요.']
   ])+fold('스틱에서 손을 떼도 화면이 돌아가요','<p>평지에서 스틱을 놓고 잠시 기다리세요. 화면만 움직이면 오른쪽, 인물이 걸으면 왼쪽 데드존을 한 칸씩 올려 멈추는 지점에서 다시 시험하세요. 한 번에 한 항목만 바꾸면 원인을 찾기 쉬워요.</p>'+shot('dualsense-setting','듀얼센스 설정 화면 · 좌우 스틱 데드존'))+
   fold('스틱을 조금만 밀었을 때 더 섬세하게 조준하려면','<p>감도를 먼저 맞춘 다음 조준 반응 곡선(Aim Response Curve)을 표준(Standard)에서 정밀(Precision)로 바꿔 보세요. 중앙 근처의 작은 입력에 덜 민감해져요.</p>'+shot('aim-response-curve-setting','조준 반응 곡선 설정 화면')))+
  group('조준 보정과 사격',
   more(['aim','스틱으로 표적을 따라가는 연습'],['weapons','무기 성능과 개조'])+
   '<p>설정 → 게임플레이 → 전투에서 조절하세요. 조준을 도와주는 정도와 사격을 보조하는 옵션은 따로 설정할 수 있어요.</p>'+
   settings([['조준 방식','부분 보정','부분 보정','적을 따라가기 어렵다면 목표 고정(Lock-On)을 시험해 보세요.'],['조준 보정 강도','4','4','원하는 표적으로 움직이기 어렵다면 한 칸 낮추세요.'],['사격 / 차량 사격 보조','켬 / 켬','켬 / 켬','직접 조준하는 연습을 할 때만 하나씩 꺼 보세요.']]))+
  group('카메라·화면·미니맵',
   settings([['카메라 · 도보 높이','중간','높음','시점을 올려 앞을 더 넓게 볼 수 있어요.'],['카메라 · 흔들림','켜짐','꺼짐','충격을 받았을 때 화면이 덜 흔들려요.'],['디스플레이 · 모션 블러','3','0~1','카메라를 돌릴 때 화면이 번지는 느낌을 줄여요.'],['UI · 미니맵','초기 선택','항상 표시','길을 배울 때는 경로와 회전 표시도 켜 두세요.'],['UI · 미니맵 크기','기본','기본부터','TV에서 핀이 작을 때는 미니맵 표식 크기도 조절하세요.']])+
   '<p>되돌릴 때는 선택한 설정의 기본값 복원을 먼저 확인하세요. 전체 초기화를 누르면 다른 항목까지 달라질 수 있어요.</p>'+more(['beginner','첫 30분과 저장 방법'],['wanted','수배 아이콘 읽는 법'])))
 add('wanted','/guide/wanted','GTA6 경찰 수배 없애는 법','오른쪽 위 수배 별과 미니맵의 화살표를 함께 보세요. 경찰이 시야를 놓친 시점과 수배가 풀린 시점을 구분할 수 있어요.',
  group('지금 내 별은 어떤 모양인가요?',P.figure(P.still(9),'루시아와 경찰차의 경광등 · 공식 스틸')+
   pairs([['회색 별','신고가 접수돼 경찰 NPC가 출동하고 있어요. 미션의 탈출 목표가 뜨는지 확인하세요.'],['흰 테두리 별','아직 플레이어를 특정하지 못한 상태예요. 새로운 경보를 일으키면 추격으로 바뀔 수 있어요.'],['흰색으로 찬 별','경찰이 캐릭터를 보고 추격 중이에요. 시야에서 벗어나야 다음 상태로 넘어가요.'],['깜빡이는 회색 별','시야에서 벗어났지만 수색은 계속돼요. 다시 발견되면 별이 채워져요.'],['빨간 별·붉은 지도','최근 추격 지역의 경계(Heat)가 남은 상태예요. 별이 없어져도 그 지역에서 다시 인식되면 수배가 붙을 수 있어요.']]))+
  group('미니맵에서 수색 구역 빠져나가기',
   steps(['일시 정지 → 지도에서 <b>파란 수색 원</b>과 내 화살표를 찾으세요. 수색 원은 상황에 따라 움직여요. 임무에서 지정한 도주 경로가 있다면 그 목표를 먼저 따르세요.',
    '원 밖으로 이어지는 길을 골라 시야에서 벗어나세요. 움직이기 어렵다면 게임 속 수풀이나 진입할 수 있는 공간에서 미니맵을 확인하세요. PS5 기본 배치에서는 정차 중 ○를 길게 눌러 차 안에 몸을 숨길 수도 있어요.',
    '플레이어 화살표가 흰색이면 위치가 알려진 상태예요. <b>회색으로 바뀌면 은신 판정</b>이에요. 별이 완전히 사라지고 수배 해제 목표가 갱신되는지 보세요.'])+
   '<p>공략 지도에는 PS5의 실시간 수배 원과 경찰 위치가 표시되지 않아요. 지도 핀은 목표 지점을 찾을 때 쓰고, 탈출 방향은 게임 화면에서 판단하세요.</p>')+
  group('별이 사라졌는데 또 쫓아와요',
   fold('별 아래 옷걸이·얼굴·자동차 아이콘','<p>각각 복장, 외모, 탑승 차량을 게임이 기억한다는 표시예요. 경계 구역에서 인식될 수 있어요. 일시 정지 → 도움말 → Wanted &amp; Heat에서 남은 아이콘을 대조해 보세요.</p>')+
   fold('수배가 풀려도 임무가 안 넘어가요','<p>방향키 ↓로 진행 중인 목표를 읽고 동료 합류나 물건 인도 단계가 남았는지 확인하세요. 미션이 막혔다면 일시 정지 화면의 체크포인트 재시도부터 살펴보세요. 불러오기 전에는 자동 저장의 시각을 꼭 확인하세요.</p>')+
   more(['robberies','강도·약탈 지도'],['money','표시된 지폐 정산'],['updates','패치 확인'])))
 // Chapter is the suggested time for this route, not a universal unlock.
 // Monetary figures describe the units in the text, never an implied profit.
 const routes = [
  [1,'임무','차고 뒷방과 집 앞 우편함','150달러 + 600달러','제이슨','초반 임무 두 건','「관심은 꺼 줘」에서 피닉스를 넘기고 차고 뒷방에 들르세요. 「제조실 비용」 보수는 집 앞 우편함으로 나중에 도착해요. 입금이 안 보이면 우편함을 다시 확인하세요.','각 임무 보수 1회',['story-unwanted-attention','차고 뒷방'],['story-lab-fees','우편함 보수']],
  [1,'숨은 현금','스리 시츠 주류점의 앵무새','1,263달러 사례','공통','키 렌토 주류점에서 새소리 묻기','뒤뜰의 이벤트가 끝나면 앵무새에게 Cash?와 Where’s the cash?를 차례로 물어보세요. 새를 바라봤을 때 왼쪽 앞, 노란 발전기 옆의 흰 환기구를 조사해요. 일반 금고와는 별도예요.','한 번의 플레이 사례예요. 같은 금액 지급과 재등장은 미확인입니다.',['g-parrot','발전기 위치'],['robberies-cash','다른 숨은 현금']],
  [1,'숨은 현금','첫 잠수와 델 오시오의 금화','첫 의뢰 400달러','제이슨','아일랜드 드림즈에서 켄턴 만나기','첫 의뢰를 마친 뒤 장비를 착용하고 같은 난파선으로 돌아가세요. 수집 개수가 남아 있으면 탐지기로 바닥을 훑고 발굴 표시를 따르세요. PS5에서 금화 한 닢에 200달러를 받은 사례가 있어요.','남은 금화만 집계돼요. 보물 41점은 다른 구역이에요.',['story-island-dreams','첫 의뢰'],['box-ocio','남은 금화 찾기']],
  [1,'부업','캘의 낚시 기록 다섯 개','차량 보상','제이슨','「풍수지리」 후 캘의 문자','문자에 적힌 구역에서 지정한 어종을 낚으세요. 목표보다 무거운 물고기의 사진을 놓아주기 전에 전송해야 해요. 다섯 기록을 넘기면 블레이징 피닉스를 찾으러 가세요.','현금 지급액은 미확인이에요. 차량 보상을 판매 수익으로 계산하지 않았어요.',['fishing-cal','기록별 낚시터'],['car-ripped-shredded-2','차량 수령 위치']],
  [1,'강도·약탈','지도에서 대상 상점 찾기','지점별 차이','자유 이동','게임 지도 → 강도 → Stick Ups','상호가 같은 주류점이나 편의점이 여럿이에요. 지도 지점과 목표 카드를 대조한 다음 게임의 상호작용 안내를 따르세요. 경보가 뜨면 수배 별과 임무 목표를 확인하세요.','진행도에 따라 대상 목록이 달라져요. 고정 재등장 시간은 미확인이에요.',['robberies-store','대상 매장']],
  [2,'차량','모제스의 요청 차량 여섯 대','상태 보너스 별도','제이슨·루시아','포트 겔혼에서 모제스 만나기','요청 목록의 차종을 대조해 인도하세요. 「데일리 카」에서는 크롤러 상태가 좋으면 500달러가 더 붙어요. 여섯 대를 모두 넘기면 모제스의 선물 연락도 확인하세요.','여섯 대 의뢰와 일반 판매는 별개예요. 인도한 차를 계속 보유할 수는 없어요.',['story-steal-vehicles-for-moses','모제스의 목록'],['story-collect-moses-gift','선물 받는 곳']],
  [2,'부업','브렛의 첫 사냥 의뢰','500달러와 장비','제이슨 단독','「커피 브레이크」 후 브렛의 문자','「베테랑 사냥」을 진행하며 동물 도감에 사슴이 기록됐는지 보세요. 다음 의뢰는 문자로 오는 수색 범위를 우선하세요. 운반할 수 없는 대형 동물은 현장에서 사진을 보내세요.','첫 의뢰 보수예요. 이후 타겟 덱은 보상이 각각 달라요.',['map-fence-010','브렛 상점'],['hunting-bret','타겟 덱 15개'],['hunt-guide','동물별 판매가와 수거']],
  [2,'강도·약탈','슬램 덩크와 갱단 사업장','임무 보수 1,700달러','루시아로 임무 시작','「슬램 덩크」 완료','다음 날 벅미 입금 내역을 확인하세요. 이후 게임 지도에서 강도 → 불법 사업을 켜면 추가 거점이 보여요. 거점별 목표 카드에서 요구하는 귀중품을 대조하세요.','1,700달러는 첫 임무 보수예요. 개별 거점의 수익과 재등장 간격은 미확인이에요.',['story-slam-dunk','임무 조건'],['robberies-gang','거점 지도']],
  [2,'부업','오프로드와 도심 경주','코스별 확인','머드 클럽 / 도심은 제이슨','「커피 브레이크」 이후 빌리의 입문 경주','머드 클럽 두 접수처의 코스와 출전 등급을 대조하세요. 3챕터 도심 경주는 「딜러의 선택」 후 마누엘의 단체 문자를 받고 제이슨으로 솔턴 주차장에 가세요.','코스별 상금과 재도전 지급액은 미확인이에요. 참가비가 있다면 수익에서 빼세요.',['racing-mud','머드 클럽'],['racing-street','도심 경주'],['racing-cross','오프로드']],
  [3,'임무','세이프 워드의 금고 연습','1,500달러와 권총','루시아','라울의 차고 복귀','연습 건너뛰기를 선택하면 보상을 놓칠 수 있어요. 직접 연습을 끝내고 금고 안에서 현금과 길의 칼링가 .50을 모두 확인한 뒤 다음 목표로 넘어가세요.','임무 진행 중에만 가능해요. 시작 전 수동 저장을 권해요.',['g-gil','연습 보상'],['story-safe-word','임무 보기']],
  [3,'차량','랜디의 첫 차량과 반복 납품','상태 보너스 10,000달러','제이슨·루시아','「크로스타운 트래픽」 뒤 랜디의 첫 의뢰','「열쇠도 복사, 돈도 복사」에서 조루쏘를 양호한 상태로 넘기세요. 키 클로너와 요청 목록을 확인한 다음 현재 납품 가능한 차를 고르세요.','캐벌케이드 일반 추적기 차량으로 한 번에 약 9~10분, 한 시간에 6대, 총 24,000달러를 기록한 이용자 사례가 있어요. 첫 의뢰 보너스는 제외했고 재등장 시간은 미확인이에요.',['story-steal-the-zorrusso-for-randy','첫 의뢰 위치'],['garage','차량 도감']],
  [3,'강도·약탈','야스마니의 보석 의뢰 세 건','건당 4,700~9,000달러','제이슨·루시아','「부비 타임」 후 주얼리 작업 수락','게임에 표시된 의뢰 매장에서 요구한 보석 이름을 먼저 확인하세요. 첫 의뢰에서 잠긴 문 앞의 상호작용 안내를 따르면 스냅 건을 얻게 돼요. 문 경보를 피할 수 있어도 다른 발각 판정은 남아요. 수배가 풀리면 야스마니에게 목표물을 직접 건네세요.','의뢰당 한 번이에요. 자수정 목걸이 4,700달러, 물소 해골 체인 6,300달러, 다이아 반지 9,000달러로 일반 매장 판매액과 달라요.',['g-snap','스냅 건 해금'],['story-yasmanis-jewelry-jobs','의뢰 시작'],['robberies-jewelry','보석상 지도']],
  [3,'강도·약탈','야스마니가 알려 준 견인 ATM','표시된 지폐 · 금액 변동','제이슨·루시아','「신용 조회」에서 재머 획득 · 윈치 차량','카림의 책상에서 염료 팩 재머를 챙기세요. 보석 의뢰 세 건까지 마치고 야스마니의 연락이 오면 지도에서 해당 ATM 세 곳을 확인하세요. 게임의 견인 안내에 따라 목표를 완료하고, 수배가 풀리면 리틀 쿠바의 야스마니에게 지폐를 넘기세요.','추가 현금 기한은 게임 속 하루예요. 표시된 지폐 6,000~10,000달러 사례도 있지만 더 적게 나올 수 있고 환전 전 액수예요.',['story-credit-check','재머 획득 임무'],['story-yasmanis-atm-jobs','제보 조건'],['robberies-atm','견인 ATM 지도']],
  [3,'강도·약탈','소형 은행과 표시된 지폐','액면 5,000~45,000달러 사례','제이슨·루시아','「신용 조회」 완료 · 염료 팩 재머','게임 지도에서 강도 → Bank Jobs를 열고 대상 카드가 있는 지점을 선택하세요. 목표와 탈출 안내를 마친 뒤 표시된 지폐를 야스마니에게 넘기세요. 실제 정산액은 거래 화면에서 확인하세요.','지점과 회수량에 따라 액수가 달라요. 같은 곳의 재도전 간격은 미확인이에요.',['robberies-bank','은행 지도'],['story-boobie-time','야스마니 만나기']],
  [4,'부업','피트의 꾸러미 일곱 개 배달','완료 시 20,000달러','제이슨','피트의 패키지 배달하기','게임 속 오전 8시가 되기 전에 일곱 곳 모두 배달하세요. 에이버리 앨런 의뢰는 오후 2시, 사우스포인트는 오후 8시가 마감이라 각 의뢰의 시계를 따로 봐야 해요.','의뢰별 보수예요. 같은 코스에 대한 반복 지급 여부는 미확인이에요.',['story-deliver-packages-pilot-pete','오전 배달'],['story-petes-deliveries-avery-allen-co','오후 배달'],['story-petes-deliveries-southpoint-airfield','저녁 배달']],
  [4,'강도·약탈','대형 은행의 금고실','표시된 지폐','제이슨·루시아','「VCIA 테이크다운」 후 야스마니의 「돈이 있는 곳」','지도 → 강도 → Big Bank Jobs에서 금고실(Vault) 표시와 보안 밴 제보를 확인하세요. 제보 구입비와 정산 후 받은 금액을 별도로 기록하세요.','보안 밴 미행 제보 비용은 10,000달러예요. 다음 제보 시점과 순수익은 미확인이에요.',['story-thats-where-the-money-is','선행 임무'],['story-tail-the-security-van','보안 밴 제보'],['robberies-vault','금고실 지도'],['fleeca-vcia','공항 플리카 금고 공략']],
  [5,'임무','새비지 글로리 작전','50,000달러와 거처','제이슨·루시아','「도기 백」과 「VC 베이비」 완료','작전을 마친 뒤 계좌를 확인하세요. 차는 페가시 레지던스에 3대, 스톡야드 NE 15번가에 2대까지 보관할 수 있어요. 다음 「끝내지 못한 일」에서 150,000달러가 필요하니 큰 지출은 잠시 미뤄 두세요.','스토리 보수 1회. 자유 이동이 막혀 있다면 「정직한 에이브」 진행 상태를 확인하세요.',['story-operation-savage-glory','거처와 보상'],['homes','두 차고 위치'],['story-unfinished-business','다음 비용 확인']]
 ]
 const choices = (name,options) => '<label>'+name+'<select aria-label="'+name+'">'+options.map(([value,text])=>'<option value="'+value+'">'+text+'</option>').join('')+'</select></label>'
 const cards = routes.map(([chapter,kind,title,pay,who,gate,how,repeat,...links])=>{
  const risk = kind==='강도·약탈'
  const body = pairs([['진행 인물',who],['준비·선행 조건',gate]])+'<p>'+how+'</p><p>'+repeat+'</p>'+
   (risk?'<p>수배가 붙으면 게임 지도에서 파란 수색 원을 확인하세요. 회색 화살표는 은신 중이라는 뜻이에요. 별이 사라진 뒤 다음 목표를 확인하세요.</p>':'')+
   more(...links,...(risk?[['wanted','발각·은신 판정']]:[]))
  return '<div data-lr-chapter="'+chapter+'" data-lr-kind="'+kind+'">'+fold('<span><small>'+chapter+'챕터 · '+kind+'</small>'+title+'<em>'+pay+'</em></span>',body)+'</div>'
 }).join('')
 const calc = '<div class="lr-calc" hidden><div class="lr-fields">'+[['정산액 ($)','1'],['쓴 비용 ($)','1'],['걸린 시간 (분)','0.1']].map(([label,step])=>'<label>'+label+'<input type="number" min="0" max="999999999" step="'+step+'" inputmode="decimal" placeholder="0"></label>').join('')+'</div><output aria-live="polite">정산액과 시간을 입력하세요.</output></div>'
 add('money','/money','GTA6 초반 돈 버는 법과 챕터별 수익','바로 쓸 수 있는 현금부터 차량 납품, 보석 의뢰, 배달까지. 지금 할 수 있는 활동의 준비물과 정산 방법을 비교하세요.',
  group('어디서 시작할까?',P.pair([P.atlas('vehicle-request-023'),'차량 의뢰 예시 · 맘바 GT'],[P.atlas('fence-009'),'의뢰 차량을 넘기는 랜디의 정비소'])+pairs([
   ['부담 없이 시작','첫 임무 보수와 스리 시츠의 숨은 현금부터 확인하세요. 별도 장비가 필요 없어요.'],
   ['수배가 부담될 때','난파선의 남은 금화, 캘의 낚시 도전, 피트의 배달처럼 강도 목표가 없는 활동을 고르세요.'],
   ['반복 수익','3챕터 랜디의 요청 차량을 확인하세요. 시간당 수익을 비교할 때는 차를 찾고 돌아오는 시간도 포함하세요.']
  ]))+
  group('챕터별 돈벌이 찾기',
   '<p>추천 시점으로 분류했어요. 앞 챕터의 활동을 찾을 땐 전체를 선택하세요. 시한과 반복 여부는 항목을 펼치면 볼 수 있어요.</p>'+
   '<div class="lr-filters" hidden>'+choices('추천 챕터',[['','전체'],...[1,2,3,4,5].map(n=>[n,n+'챕터'])])+choices('활동 종류',[['','전체'],...[...new Set(routes.map(row=>row[1]))].map(t=>[t,t])])+'<button type="button">초기화</button></div><div class="lr-count" role="status"></div>'+cards+
   '<p class="lr-note">금액은 게임 내 달러예요. 공략이나 플레이 기록에 없는 수익, 소요 시간, 난이도, 수배 단계는 미확인이에요. 실패하면 임무 화면의 체크포인트 재시도를 먼저 확인하세요. 자유 이동 활동은 지도 카드에서 다시 선택할 수 있는지 확인하세요.</p>')+
  group('한 시간에 얼마나 남을까?',
   '<p>실제로 받은 돈에서 참가비·이동비 등을 뺀 뒤, 걸린 시간으로 나눠 60분으로 환산해요. 일회성 보상이나 아직 환전하지 않은 지폐는 제외하세요.</p>'+calc+
   '<p>캐벌케이드 납품 6회에 한 시간이 걸린 이용자 기록에서는 총액이 24,000달러, 비용을 뺀 추정 수익이 약 22,000달러였어요. 다른 활동은 같은 조건의 기록이 부족해 시간당 순위를 매기지 않았어요.</p>')+
  group('지출 전에 확인할 것',
   fold('차량 등록비와 판매가의 차이','<p>등록비는 차를 보유할 때 드는 비용이에요. 판매가는 미등록 차량의 참고값이어서 둘을 빼면 매매 차익이 되는 구조가 아니에요. 예를 들어 블랙 위도우 에메루스는 등록비 29,900달러, 미등록 판매 참고가 30,000달러예요. 차량 상태와 매입처에 따라 달라져요.</p>'+more(['box-emerus','항구 슈퍼카'],['garage','차량별 가격 비교']))+
   fold('현금이 갑자기 줄어드는 이유','<p>게임에서 사망하거나 체포되면 소지 현금과 벅미 수수료를 잃을 수 있어요. 큰 보상을 받으면 ATM에서 계좌 잔액과 입금 한도를 확인하세요. 2챕터 이사 자금 15,000달러를 먼저 확보하고 장식과 튜닝 예산을 잡으세요.</p>'+more(['story-prepare-for-vice-city','이사 조건'],['story-another-life','계좌 한도 늘리기']))+
   fold('가방 돈 복사 버그는 패치됐나요?','<p>12월 8일 업데이트 공지에 돈 복사 수정이 명시되지는 않았어요. 밴에 실어 인물을 바꾸는 방법은 Xbox에서 막혔다는 제보가 있고 PS5 재현 여부는 미확인이에요. 수익 비교에서 제외했어요.</p>'+more(['bugs-money','방법별 검증 상태'],['updates','업데이트 소식']))))
 add('supercars','/guide/free-supercars','GTA6 무료 슈퍼카는 어디서 얻을까?',
  '바로 내 차가 되는 보상과 운전만 가능한 차량을 구분하세요. 차를 발견해도 정비소 등록비가 따로 들 수 있어요.',
  group('차고까지 받고 싶다면',pairs([
   ['랜디의 선물 · 라울의 템페스타','3챕터 「열쇠도 복사, 돈도 복사」 후 랜디의 문자에서 위시리스트를 확인하세요. 목록의 차량을 전부 인도한 다음, 새 연락이 오면 Domestic Timbers의 빨간 셔터를 열어 보세요. 전용 템페스타와 차고 한 칸을 받습니다.'],
   ['그로티 1010 치타','스냅매틱에서 1010 × Grotti 게시물을 먼저 보고 벽화 다섯 장을 사진으로 남기세요. 이미 찍었어도 기록이 없다면 게시물을 열고 다시 찍으세요. 솔턴 남쪽 창고에서 비밀번호 1010을 입력한 뒤 보유 목록을 확인하세요.']
  ])+more(['car-ultra-luxe-16','템페스타를 받는 순서'],['car-ultra-luxe-1','벽화 다섯 곳과 창고']))+
  group('발견과 등록은 별개예요',P.pair([P.guide('box-emerus'),'항구 컨테이너 · 블랙 위도우 에메루스'],[P.guide('car-girlypop-16'),'라 펄 차고 · 바네사의 분홍 그라울러'])+pairs([
   ['블랙 위도우 에메루스','3챕터에 절단기를 얻은 뒤 바이스 시티 항구의 화물선 옆 노란 컨테이너를 찾으세요. 몰고 나올 수 있지만 등록하려면 빈 차고와 등록비가 필요합니다.'],
   ['쓰나미 조루쏘','차고에서 스캔하면 도감에 기록돼요. 고급 추적기가 있어 문을 열고 탑승해도 바로 소유할 수 없어요.']
  ])+more(['box-emerus','항구 컨테이너 위치'],['car-street-racer-14','조루쏘 위치'],['garage','등록비 확인'])))
 add('homes','/guide/homes','GTA6 호텔과 펜트하우스는 언제 열릴까?',
  '4챕터 호텔과 5챕터 펜트하우스의 해금 조건, 페가시 레지던스와 스톡야드 NE 15번가 차고의 위치와 주차 칸 수를 확인하세요.',
  group('거처와 차고',fold('4챕터 · Y 호텔 701호',P.pair([P.atlas('safehouse-004'),'Y 호텔 입구'],[P.atlas('safehouse-005'),'701호 문 앞'])+'<p>「오션 비치」에서 체크인하면 이용할 수 있어요. 새 의상은 방 안의 옷장에서 확인하세요. 「법인 차량」을 진행하면 선택한 두 대가 등록되고 톰슨 코트의 두 칸짜리 차고가 열려요.</p>'+more(['story-ocean-beach','체크인'],['story-company-cars','법인 차량 비교']))+
  fold('5챕터 · 펜트하우스와 무료 차고 두 곳',P.figure(P.atlas('safehouse-006'),'페가시 레지던스 전경')+
   '<p>「도기 백」과 「VC 베이비」를 마친 다음 「새비지 글로리 작전」을 완료하세요. 장비와 의상을 돌려받고 펜트하우스를 이용할 수 있어요. 자유 이동이 막혔다면 「정직한 에이브」를 확인하세요.</p>'+
   pairs([
    ['페가시 레지던스 · 3칸','테케스타 리트리트의 펜트하우스 옆 차고 아이콘을 선택하세요.'],
    ['NE 15번가 · 2칸','스톡야드에서 라울의 작전실이 있는 출입구로 들어가세요. 작전실 건물 맞은편에 차고가 있어요.']
   ])+'<p>두 차고에 합쳐서 다섯 대까지 보관할 수 있어요. 새 차를 등록하기 전에 각 차고에 이미 세워 둔 차가 몇 대인지 확인하세요.</p>'+
   '<div class="lr-links"><a href="/map?focus=map-garage-013" data-home-map="map-garage-013">페가시 레지던스 지도</a><a href="/map?focus=map-garage-012" data-home-map="map-garage-012">NE 15번가 지도</a></div>'+
   more(['story-operation-savage-glory','펜트하우스 해금'],['story-honest-abe','자유 이동 재개'])+
   '<p class="lr-note">차고 위치와 주차 칸 수 · '+externalPlus('Rare Thief ↗','https://rarethief.com/gta-vi-free-garages-guide/')+' · '+externalPlus('PowerPyx ↗','https://www.powerpyx.com/gta-6-all-garage-locations/')+'</p>'))+
  group('도움이 될 만한 영상','<p>CROWNED · 두 차고의 입구를 확인하세요. NE 15번가의 최초 해금 시점은 자료마다 달라요.</p>'+
   '<div class="lr-links">'+externalPlus('13:43 NE 15번가 ↗','https://www.youtube.com/watch?v=Awnep3AOLtQ&amp;t=823s')+externalPlus('14:05 페가시 레지던스 ↗','https://www.youtube.com/watch?v=Awnep3AOLtQ&amp;t=845s')+'</div>'))
 add('missables','/guide/missables','GTA6 챕터를 넘기기 전에 챙길 보상',
  '챕터가 끝나기 전에도 특정 미션을 시작하면 사라지는 보상이 있어요. 다음 임무를 시작하기 전에 확인하세요.',
  group('1챕터 · 시한이 있는 세 가지',misses.map(([t,p,id,label])=>fold(t,missPhoto(id)+'<p>'+p+'</p>'+more([id,label]))).join(''))+
  group('내가 있는 챕터부터 확인하기','<p>한정 보상과 신규 매장, 활동을 순서대로 살펴보세요. 내 진행을 저장했다면 ‘지금 뭐 하지?’에서 ‘시한 주의’를 선택하세요.</p>'+more(...[1,2,3,4,5].map(n=>['chapter-'+n,n+'챕터']),['next','지금 뭐 하지?'])))
 // Each card shares its title, photo and destination with the full vehicle guide.
 const unlockGroups=[
  ['단서 수집','단서를 모아 여는 차고',[
   ['car-ultra-luxe-2','바이스 비치의 변기 그림 15곳 중 10곳을 스캔하고 본부에서 저택 주소를 찾으세요.'],
   ['car-ultra-luxe-1','스냅매틱에서 1010 × Grotti 게시물을 먼저 보고 벽화 다섯 곳을 촬영하세요.'],
   ['car-race-bikes-6','밤에 혼자 웨이닝 샌즈로 가세요. 네 번째 메모를 찾으려면 절단기가 필요해요.']
  ]],
  ['임무·레이스','임무가 끝나면 어디로 갈까?',[
   ['car-ej-sanchez','빌리의 두 번째 의뢰를 마치고 프로그스워터 북쪽 철로 아래 흙길을 살펴보세요.'],
   ['car-street-racer-16','야고의 마지막 임무가 끝나면 현장을 떠나기 전에 차를 챙겨 정비소에 등록하세요.'],
   ['car-blinged-up-4','프레디의 벙커에 두 번째로 들어가 허리케인 경보가 울릴 때 나가기를 선택하세요.'],
   ['car-ultra-luxe-16','랜디의 위시리스트와 후속 의뢰를 끝내고 연락을 받으면 빨간 셔터를 여세요.'],
   ['car-pete-dodo','피트의 마지막 배달 후 은퇴 연락을 받으면 선다운 비행장 3번 격납고를 확인하세요.']
  ]],
  ['인도 의뢰','의뢰인에게 넘기는 차량',[
   ['car-randy-infernus','랜디의 경찰 주차장 의뢰를 고르고 휴대폰 메모의 암호로 옆문을 여세요.'],
   ['car-moses-vamos','모제스의 문자를 받으면 그레이슨 트레일러 안에서 번호판을 찾으세요.']
  ]],
  ['차고 암호','차고 열쇠가 없을 때',[
   ['car-all-terrain-11','통신탑에서 Garage Lock Up 메모를 먼저 확보하세요. 번호만 알면 차고가 비어 있을 수 있어요.'],
   ['car-ripped-shredded-8','교도소 북쪽 헛간의 탈옥 터널로 내려가 명함 뒷면을 확인하세요.'],
   ['car-retro-1','레드 애플 과수원 헛간 다락에서 잡지의 호수와 발행 날짜를 조합하세요.'],
   ['car-retro-16','안전콘을 쓴 매너티 우편함을 찾고 그 집 위층의 자동차 사진에서 날짜를 읽으세요.']
  ]],
  ['스턴트','스턴트 도전과 완주 보상',[
   ['car-leonida-man-22','두 사람이 함께 코틀랜드 파크 테니스장으로 가세요. 의료센터에 도착한 뒤 트럭을 챙기세요.'],
   ['car-leonida-man-21','레오니다 파워 앤 라이트 점프에 성공한 직후 바이크를 타고 정비소에 들러 보세요.'],
   ['car-leonida-man-2','스턴트 점프 130곳을 완료하면 협찬 문자를 확인하세요.'],
   ['car-leonida-man-4','나이프 비행 40곳을 완료하고 선다운 비행장 북쪽에서 기체를 찾으세요.'],
   ['car-leonida-man-5','다리 아래 비행 202곳을 완료하고 선다운 비행장 북쪽에서 헬기를 찾으세요.']
  ]],
  ['와이먼 복원','와이먼 복원 순서 · 얼티밋 에디션 전용',[
   ['car-wyman-start','2챕터 「스릴빌리」 후 와이먼의 문자를 받으면 왓슨 베이에서 도미네이터 버기를 찾으세요.'],
   ['car-wyman-axanthic','첫 번째 복원 · 트랜스그레서 폐차 3대를 스캔하세요.'],
   ['car-wyman-survivor','두 번째 복원 · 리아타 폐차 3대를 스캔하세요.'],
   ['car-wyman-endurance','세 번째 복원 · 맘바 GT 폐차 4대를 스캔하세요.'],
   ['car-wyman-revival','네 번째 복원 · 레이놀즈 키트카 폐차 5대를 스캔하세요.'],
   ['car-wyman-final','복원차 네 대를 모두 받은 뒤 추가 제안 전화를 기다리세요. 더 찾을 폐차는 없어요.']
  ]]
 ]
 const conditionalTitle='GTA6 조건별 이동수단 획득 공략'
 const conditionalDesc='단서를 모아 여는 차고부터 스턴트 보상까지 25가지 공략을 모았어요. 사진을 누르면 위치와 획득 순서를 볼 수 있어요.'
 const vehicleCard=([id,hint])=>{
  const g=D.guides.find(item=>item.id===id)
  if(!g)return ''
  const src=P.guide(id,g.conditionCover??0)
  const image=src?'<img src="'+src+'" alt="" referrerpolicy="no-referrer" decoding="async" loading="lazy" onerror="this.hidden=true">':''
  return link(id,image+'<span><b>'+g.title+'</b><small>'+hint+'</small></span>')
 }
 const unlockSources=[
  ['EJ의 산체스 · GTA BOOM','https://www.gtaboom.com/gta-6-ejs-k17-pistol-location-3d5a'],
  ['메모리얼 산체스 · GTA BOOM','https://www.gtaboom.com/gta-6-waning-sands-serial-killer-easter-egg-397e'],
  ['야고의 엘레지 · GTA Boss','https://www.gtaboss.gg/gta-6/guides/gta-6-yagos-elegy'],
  ['프레디의 덥스타 · Rare Thief','https://rarethief.com/how-to-unlock-the-hurricane-in-gta-vi/'],
  ['피트의 격납고 · GTA6.house','https://gta6.house/library/locations/sundown-private-airfield'],
  ['랜디의 인퍼너스 · GTA BOOM','https://www.gtaboom.com/gta-6-randys-wish-list-pegassi-infernus-location-code-and-payout-8bc2'],
  ['모제스의 바모스 · All Things How','https://allthings.how/gta-6-declasse-vamos-garage-code/'],
  ['차고 암호와 스캔 화면 · Rare Thief','https://rarethief.com/gta-vi-garage-codes-guide/'],
  ['오다시티 샌드킹 · How To Video Game','https://howtovideogame.com/gta-6-sandking-location/'],
  ['오다시티 점프 · PowerPyx','https://www.powerpyx.com/gta-6-audacity-stunts-walkthrough/'],
  ['스턴트 보상 · GTA Lab','https://www.gtalab.gg/en/guides/stunt-rewards-berserker-sanchez-black-dragon'],
  ['와이먼 복원 순서 · PowerPyx','https://www.powerpyx.com/gta-6-find-cars-for-wyman-walkthrough-all-wyman-car-locations/'],
  ['와이먼 복원 비용 · Traxion','https://traxion.gg/gta-6-how-to-complete-the-find-cars-for-wyman-mission/']
 ]
 const conditional={
  id:'conditional',path:'/vehicles/conditional',title:conditionalTitle,description:conditionalDesc,
  keywords:'조건부 차량 획득법 보상 숨겨진 차 특수 차량 비밀 차고 암호 스턴트 보상 와이먼 폐차 복원',
  related:new Set(unlockGroups.flatMap(([, ,rows])=>rows.map(([id])=>id))),
  html:'<article class="learn gp-unlocks gp-feature"><div class="lr-lead">'+P.lead(P.still(1),'차량 도감','조건별 이동수단 획득법')+'<p>'+conditionalDesc+'</p>'+
   '<nav hidden aria-label="획득 방법 바로가기">'+unlockGroups.map(([label])=>'<button type="button">'+label+'</button>').join('')+'</nav></div>'+
   unlockGroups.map(([,title,rows])=>group(title,'<div class="gp-rides">'+rows.map(vehicleCard).join('')+'</div>')).join('')+
   '<details><summary>획득 조건과 게임 화면 출처</summary><p>등록비와 판매 가치는 해당 차량의 스캔 화면을 기준으로 확인했어요. 실제 의뢰 보수는 차량 상태에 따라 달라질 수 있어요.</p><div class="lr-links">'+
   unlockSources.map(([label,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>').join('')+'</div></details>'+
   more(['garage','차량 도감'],['g-moses','차량 등록과 차고'],['restoration','폐차·방치 차량 복원'])+'</article>',
  mount(root){
   const nav=root.querySelector('.gp-unlocks nav'),headings=root.querySelectorAll('.gp-unlocks h2')
   nav.hidden=false
   nav.querySelectorAll('button').forEach((button,i)=>{
    button.onclick=()=>{
     headings[i].tabIndex=-1
     headings[i].focus({preventScroll:true})
     headings[i].scrollIntoView({block:'start'})
    }
   })
  }
 }
 // Use the same vehicle and course records as the garage and race guide.
 const ratingIcon=key=>`<svg class="vr-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="1" y="1" width="22" height="22" rx="2"/>${key==='offroadRating'?'<path d="M2 17 8 8l4 6 4-9 6 12"/>':'<path d="M5 22 10 2m9 20L14 2M12 5v3m0 3v3m0 3v4"/>'}</svg>`
 const ratingExamples=[
  ['캐런 레블 ’84 · 오프로드 튜닝',{offroadRating:878,roadRating:588}],
  ['캐런 레블 ’84 · 순정',D.vehicles.models[D.vehicles.index['ride-karin-rebel']].stock],
  ['피스터 ’88 코메트 · 4챕터 전시차',D.story.find(g=>g.id==='story-company-cars').showroom.find(c=>c.guide==='ride-pfister-comet-88').stats]
 ]
 function ratingPanel(stats){
  const score=(key,label)=>`<div class="vr-${key}"><strong>${stats[key]}${ratingIcon(key)}</strong>${label}</div>`
  const limit=id=>{
   const race=D.raceGuide.entries.get(id)
   const [surface,min,max]=D.raceGuide.rules[race.rule]
   const key=surface+'Rating',value=stats[key]
   const result=value<min?(min-value)+'점 부족':value>max?(value-max)+'점 초과':'점수 충족'
   return `<div class="vr-course"><div><b>${race.name}</b><small>${surface==='road'?'도로':'산'} · ${min}~${max}점</small></div><span class="vr-${key}">${value}${ratingIcon(key)}</span><em>${result}</em></div>`
  }
  return '<div class="vr-scores">'+score('offroadRating','산 · 오프로드')+score('roadRating','도로 · 아스팔트')+'</div>'+limit('race-045')+limit('race-004')
 }
 const fleecaSteps=[
  ['arrival','0:21','수송차가 도착할 때까지 기다리세요','공항 순환도로 안쪽, X 호텔 옆 플리카 지점이에요. <b>초록색과 흰색 수송차</b>가 도착해 경비 NPC가 현금을 옮길 때 큰 금고실 문이 열려요. 차를 먼저 털면 이 기회를 놓쳐요.','녹색 띠가 있는 현금수송차가 플리카 은행 앞에 멈춘 장면'],
  ['pc','1:08','보안실 왼쪽 모니터에서 번호를 읽으세요','후문이 잠겨 있으면 <b>스냅 건</b> 조작 표시를 확인하세요. 복도에서 Security 표지판을 찾고, 감시 화면 아래 왼쪽 PC에 돋보기가 뜨면 확대하세요. PS5 영상에서는 L2예요. 번호는 플레이마다 다를 수 있어요.','보안실 PC 두 대 중 왼쪽 화면에 뜬 L2 돋보기 표시'],
  ['small','1:20','서류함 옆 검은 금고를 먼저 여세요','금고실 맞은편 사무실에서 흰 서류함 옆을 보세요. 방금 읽은 번호를 <b>검은 금고의 키패드</b>에 입력하고 마킹 지폐를 챙기세요. 여기서 끝내면 금고실 카트가 남아요.','흰 서류함 옆에 열린 소형 금고와 마킹 지폐 획득 표시'],
  ['vault','1:58','창구를 마치면 루시아로 전환하세요','제이슨으로 창구의 마킹 지폐를 챙긴 뒤 루시아로 바꿔 금고실 카트를 비우세요. 첫 가방이 차면 동료 메뉴에서 <b>제이슨에게 운전</b>을 맡기세요. 제이슨이 차로 가는 동안 루시아로 다음 가방을 채울 수 있어요.','루시아가 금고실 카트 앞에서 마킹 지폐를 담는 장면'],
  ['cargo','2:08','두 가방을 실은 뒤 남은 현금을 판단하세요','제이슨으로 돌아와 픽업트럭 뒤에서 <b>가방 보관(Stow Stash Bag)</b>을 누르세요. 두 가방을 각각 선택한 뒤 적재 수치가 늘었는지 확인하세요. 수배가 높다면 여기서 출발하세요. 남은 돈까지 챙기는 건 선택이에요.','픽업트럭 적재 메뉴에 가방 두 개와 각 금액이 표시된 화면'],
  ['incognito','2:32','위장 표시와 수배 별을 따로 보세요','남은 돈을 챙기러 돌아간 제이슨은 동료 메뉴에서 흩어지기(Split Up)를 선택하고, 후문을 나온 뒤 옷을 갈아입어요. 오른쪽에 <b>Incognito</b>가 떠도 위쪽에 별은 남아 있어요. 바로 달려 나가기 전에 미니맵의 수색 범위와 별이 사라졌는지 확인하세요.','복장 변경 후 화면 오른쪽에 뜬 위장 표시']
 ]
 const fleecaGuide={
  id:'fleeca-vcia',path:'/tips/fleeca-vcia',title:'GTA6 공항 플리카 은행 금고 털기 · 비밀번호와 가방 두 개',
  description:'바이스 시티 국제공항 플리카 은행에서 보안실 PC로 소형 금고 번호를 찾고, 제이슨과 루시아를 전환해 금고실 현금을 챙기는 순서를 사진 6장으로 확인하세요.',
  keywords:'공항 은행 강도 약탈 플리카 플레카 플리카은행 VCIA Fleeca Bank Big Bank Jobs 금고털기 금고 터는 법 안전하고 빠르게 금고 터는 방법 금고 여는 법 비밀번호 금고번호 암호 번호 위치 보안실 PC 모니터 마킹 지폐 수송차 보안 밴 현금수송차 스냅 건 야스마니 가방 위장 수배 돈벌이 1-UPGaming',
  html:'<article class="learn fleeca-guide">'+
   '<div class="lr-lead"><span>4챕터　/　강도·약탈　/　VCIA</span><h1>공항 플리카 은행 금고, 빠르게 털고 나오는 법</h1>'+
   '<p><b>작은 금고는 보안실 PC에서 번호를 찾고, 큰 금고실은 현금수송차가 열어 줄 때 들어가세요.</b> 시간을 아끼려면 첫 가방이 찼을 때 제이슨에게 운전을 맡기고 루시아로 두 번째 가방을 채우세요.</p>'+
   '<div class="lr-links"><a href="/map?focus=map-bank-019" data-fleeca-map>공항 플리카 지도</a>'+link('g-snap','스냅 건 해금')+link('wanted','수배 해제')+'</div></div>'+
   fold('수송차 제보가 안 뜬다면','<p>4챕터 후반 「VCIA 테이크다운」에 이어 야스마니의 선택 임무 「돈이 있는 곳」을 마치세요. 야스마니에게 보안 밴 제보를 받고 지도에서 목적지가 공항 플리카인지 확인하세요. 출발 전 두 사람의 가방을 비우고 차량에 가방 두 개를 실을 자리와 갈아입을 옷을 준비하세요.</p>'+more(['story-thats-where-the-money-is','선행 임무'],['story-tail-the-security-van','보안 밴 미행'],['money','다른 돈벌이 비교']))+
   fold('영상처럼 비살상으로 진행하려면?','<p>0:12에는 점착 폭탄 아이템을 던진 뒤 기폭하지 않고 손님 NPC들이 나갈 때까지 기다려요. 0:22에도 기폭 버튼이 화면에 남아 있어요.</p><p>1:11 복도에서는 경비 NPC 두 명을 만나요. 한 명에게 <b>R2 잡기(Grab)</b> 표시가 뜰 때 제이슨이 잡자 동료 AI가 다른 한 명을 맡아요. 영상에서는 이렇게 해도 수배 별이 뜨니 무경보를 기대하진 마세요.</p>')+
   '<div class="fc-scenes" data-photo-group>'+fleecaSteps.map(([key,time,title,body,alt],i)=>
    '<section class="lr-group">'+P.figure('photos/fleeca-'+key+'-v2.jpg',time+' · '+alt)+
    '<div><span class="fc-step">0'+(i+1)+'</span><h2>'+title+'</h2><p>'+body+'</p></div></section>').join('')+'</div>'+
   group('얼마나 벌 수 있나요?','<p>마지막 판매 화면에 표시된 금액은 <b>$181,260</b>이에요. 잔여 현금까지 회수한 한 번의 판매 예시예요. 이전에 실어 둔 물품이나 제보 비용을 구분할 수 없어 이 지점의 고정 수익이나 순이익으로 계산하긴 어려워요.</p>')+
   group('도움이 될 만한 영상','<p>플레이 영상 출처　<b>@1-UPGaming</b>　'+externalPlus('유튜브에서 영상 보기 ↗','https://www.youtube.com/shorts/PMQAaKkHpxQ')+'</p>'+
    '<p class="lr-note">위 사진 6장은 원본 영상에서 공략에 필요한 부분을 잘라낸 화면입니다.</p><p class="lr-note">1:08 보안실 PC · 1:52 동료 메뉴 · 2:08 가방 보관 · 2:32 위장 상태</p>')+'</article>',
  mount(root,{openMap,travel}){
   root.querySelector('[data-fleeca-map]').onclick=event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
    event.preventDefault()
    travel(()=>openMap('map-bank-019'))
   }
  }
 }
 const ratingGuide={
  id:'vehicle-ratings',path:'/tips/vehicle-ratings',title:'GTA6 차량 아래 두 숫자의 뜻 · 산과 도로 레이팅',
  description:'차량 정보 맨 아래의 산은 오프로드, 도로는 아스팔트 종합 점수입니다. PS5에서 확인하는 법과 레이스 점수 제한을 레블과 코메트로 비교해 보세요.',
  keywords:'이동수단 아래 숫자 차 밑에 숫자 차량 밑 숫자 자동차 점수 보는 법 의미 뜻 산 모양 도로 아이콘 A 모양 레이팅 등급 레이스 참가 제한 오프로드 비포장 아스팔트 온로드 rating 캐런 레블 878 588 코메트',
  html:`<article class="learn vr-guide">
   <div class="lr-lead"><span>차량 도감　/　성능표 읽기</span><h1>차량 아래 두 숫자는 무슨 뜻일까?</h1>
   <p>왼쪽 산은 <b>오프로드</b>, 오른쪽 도로는 <b>아스팔트</b>에서의 종합 성능 점수예요. 레이스에 나갈 때는 코스에 표시된 아이콘과 같은 쪽 숫자만 보세요.</p></div>
   <div class="vr-example">
    <label>차량과 세팅 비교<select data-vr-example>${ratingExamples.map(([label],i)=>`<option value="${i}">${label}</option>`).join('')}</select></label>
    <div aria-live="polite" aria-atomic="true" data-vr-panel>${ratingPanel(ratingExamples[0][1])}</div>
   </div>
   <p class="vr-note">점수만 비교한 결과예요. 참가 차종과 대여 조건은 접수 화면에서 확인하세요.</p>`+
   group('튜닝했는데 왜 참가가 안 될까?',
    '<p>두 코스 모두 500~780점을 요구해요. 순정 레블은 산 557점으로 레드 캐니언 런의 점수 범위에 들지만, 도로 391점이라 쇼어라인에서는 109점이 부족해요.</p>'+
    '<p>위 오프로드 튜닝 예시에서는 반대예요. 도로 588점으로 쇼어라인 기준을 충족하고, 산 878점으로 레드 캐니언 런의 <b>상한을 98점 초과</b>해요. 부품을 결제하기 전에 목표 코스의 최저점과 최고점을 모두 확인하세요.</p>'+
    more(['racing-guide','코스별 참가 조건과 추천 차량'],['ride-karin-rebel','레블 발견 위치']))+
   group('PS5에서 내 차 점수 확인하기',
    '<p>운전석에서 <b>방향키 왼쪽(←)</b>을 길게 누르세요. 누른 채 <b>오른쪽 스틱을 눌러(R3)</b> 화면 오른쪽 아래 카드에 성능 막대가 나오도록 넘기세요.</p>'+
    P.figure(P.covers['vehicle-ratings'],'4챕터 법인 차량 · 피스터 ’88 코메트 전시차. 오른쪽 아래에 산 379점, 도로 625점이 표시됩니다.')+
    '<p>위쪽 막대는 속도, 가속도, 두 노면의 핸들링, 내구성을 각각 10점 만점으로 보여 줘요. 아래 레이팅은 노면별 종합 점수예요. 예를 들어 도로 625를 시속 625km로 읽거나 두 점수를 합쳐서 비교하면 안 돼요.</p>'+
    '<p>같은 이름의 차도 전시차와 일반형, 장착한 부품에 따라 점수가 달라질 수 있어요. 실제로 탈 차의 성능표를 확인하세요.</p>'+
    more(['garage','차량 도감'],['story-company-cars','4챕터 전시차 비교']))+
   group('참고 자료','<div class="lr-links">'+
    externalPlus('Shacknews · 레이팅 아이콘','https://www.shacknews.com/article/151684/gta6-car-ratings-explained')+
    externalPlus('GTABase · 순정 레블','https://www.gtabase.com/gta-6/vehicles/comparison/?vehicle1=rebel-84')+
    externalPlus('myGTA · 레블 튜닝 예시','https://mygta.gg/vehicles/builds/?vehicle=84-karin-rebel')+
    externalPlus('All Things How · PS5 조작법','https://allthings.how/gta-6-how-to-check-car-stats/')+
    externalPlus('쇼어라인 참가 조건','https://allthings.how/gta-6-street-races/')+
    externalPlus('그레이슨 참가 조건','https://allthings.how/gta-6-best-vehicle-animal-crackers/')+'</div>')+'</article>',
  mount(root,{S,checkpoint}){
   const select=root.querySelector('[data-vr-example]')
   const draw=()=>{root.querySelector('[data-vr-panel]').innerHTML=ratingPanel(ratingExamples[select.value][1])}
   if(ratingExamples[S.ratingExample]){select.value=S.ratingExample;draw()}
   select.onchange=()=>{S.ratingExample=select.value;draw();checkpoint()}
  }
 }

 const radio={
  id:'radio',path:'/tips/radio',title:'GTA6 라디오 추천 · 인기 순위와 게임 밖에서 듣는 법',
  description:'지수의 earthquake가 나오는 Flash FM부터 밤에 듣기 좋은 Emotion 98.3까지. 해외 인기 투표와 국내 추천, 라디오 해금법과 공식 미리듣기, 저스티스의 OST와 사운드트랙을 모았어요.',
  keywords:'라디오 추천 순위 플레이리스트 노래 음악 듣기 채널 바꾸기 무음 방송국 헤드폰 이어폰 이어버드 팝 드라이브 채널 변경 라디오 안 나옴 radio Flash FM 플래시 플레시 플래쉬 Vice City FM 바이스 시티 Emotion 98.3 이모션 VCRR 컨트리 라틴 힙합 메탈 볼트 The Vault 캘 낚으러 가기 Gone Fishing JISOO 지수 earthquake 필 콜린스 OST 사운드트랙 배경음악 BGM 테마곡 오프닝 저스티스 Justice Starting from Zero 마이클 맥도널드 Michael McDonald Original Score The Album',
  html:'<article class="learn gp-feature"><div class="lr-lead">'+
   P.lead(P.covers.radio,'드라이브','오늘은 무슨 라디오를 들을까?')+
   '<p>바이스 시티를 처음 달린다면 <b>Flash FM</b>부터 틀어 보세요. 지수의 <b>earthquake</b>가 이 채널에서 나와요. 해 질 무렵 해안도로에선 <b>Emotion 98.3</b>으로 바꿔 보세요.</p>'+
   '<div class="lr-links">'+externalPlus('Rockstar에서 라디오 미리듣기 ↗','https://www.rockstargames.com/VI/music')+link('story-gone-fishing','라디오 해금 임무')+'</div></div>'+
   group('게임 밖에서도 들을 수 있나요?',
    '<p>Rockstar 음악 페이지 아래쪽 <b>Broadcasting Live Across Leonida</b>에서 방송국 로고 옆 <b>Preview Station</b>을 누르세요. 7개 방송의 일부를 들을 수 있어요. 원하는 곡을 바로 들으려면 아래 곡명을 누르세요.</p>'+
    pairs([
     ['Flash FM','팝이 당기는 날, 도심 드라이브에 잘 어울려요.<br>'+externalPlus('지수 · earthquake ↗','https://www.youtube.com/watch?v=2V6lvCUPT8I')],
     ['Vice City FM','80년대 분위기를 내고 싶을 때 골라 보세요.<br>'+externalPlus('Billy Idol · Flesh for Fantasy ↗','https://www.youtube.com/watch?v=dw1oM7LBbxE')],
     ['Emotion 98.3','밤길에서 드럼이 터지는 순간까지 들어 보세요.<br>'+externalPlus('Phil Collins · In the Air Tonight ↗','https://www.youtube.com/watch?v=YkADj0TPrJA')]
    ])+
    '<p class="lr-note">곡명은 유튜브 원곡 영상으로 연결돼요. 게임에서는 방송 순서에 따라 다른 곡이 나올 수 있어요.</p>'+
    fold('공식 미리듣기 7개 채널을 장르로 고르기',pairs([
     ['팝','Flash FM'],['라틴','Cocoteo'],['컨트리','Back Country'],['하우스·테크노','CircoLoco Records'],
     ['아마피아노','Afro Bank FM'],['메탈','The Chamber'],['남부 힙합','Dirty South Classics']
    ])+'<div class="lr-links">'+externalPlus('방송국 미리듣기 ↗','https://www.rockstargames.com/VI/music')+'</div>'))+
   group('방송국을 몰라도 OST를 찾을 수 있나요?',
    '<p>임무를 진행할 때 상황에 맞춰 흐르는 음악은 <b>Original Score</b>에서 찾아보세요. 여러 가수의 수록곡을 한꺼번에 듣고 싶다면 <b>The Album</b>을 고르세요.</p>'+
    pairs([
     ['한 곡 먼저 듣기','저스티스와 마이클 맥도널드가 함께한 곡이에요. 두 앨범 모두 이 곡으로 시작해요.<br>'+externalPlus('Starting from Zero ↗','https://justice.lnk.to/startingfromzero')],
     ['임무 배경음악','저스티스가 만든 기본 30곡과 디지털 보너스 21곡을 모았어요.<br>'+externalPlus('Original Score ↗','https://justice.lnk.to/gtaoriginalscoredigital')],
     ['참여 가수별 음악','기본 34곡에 보너스 29곡을 더한 디럭스판이에요.<br>'+externalPlus('The Album · Deluxe Edition ↗','https://gtavi-thealbum.lnk.to/deluxeedition')]
    ])+
    '<p class="lr-note">링크를 열고 쓰고 있는 음악 앱을 선택하세요. 곡 수는 '+externalPlus('Rockstar 공식 목록 ↗','https://www.rockstargames.com/VI/music')+' 기준이며, 전체 재생 여부는 이용 중인 서비스에 따라 달라요.</p>')+
   group('해외에서 인기 있는 채널은?',
    '<p>독일 게임 매체 <b>GameStar</b>의 독자 설문에서는 팝 채널 Flash FM이 1위였어요. 세 채널의 득표율은 아래와 같아요.</p>'+
    pairs([
     ['1위','<b>Flash FM</b> 25%'],['2위','<b>Vice City FM</b> 19%'],['3위','<b>Emotion 98.3</b> 12%']
    ])+
    '<p class="lr-note">'+externalPlus('GameStar 독자 설문 ↗','https://www.gamestar.de/artikel/gta-6-eure-lieblings-radiosender%2C3464517.html')+' · 2026년 12월 5일 발표. 기본 채널 22개 중 한 사람이 최대 3개를 골랐고 총 1,250표가 모였어요.</p>'+
    '<p>영어권 '+externalPlus('Ranker 이용자 순위 ↗','https://www.ranker.com/list/best-gta-6-radio-stations')+'는 <b>1위 Emotion 98.3 → 2위 Vice City FM → 3위 Flash FM</b> 순이었어요. 12월 28일 확인한 순위로, 투표에 따라 바뀝니다.</p>')+
   group('국내 유저들은 뭘 듣나요?',
    '<p>에펨코리아에서는 지수의 곡을 게임 안에서 듣고 싶어 <b>Flash FM</b>을 계속 틀었다는 후기가 있어요. 랩을 좋아한다면 <b>VCRR</b>, 잔잔한 곡을 찾는다면 <b>Emotion 98.3</b>에서 <b>Drive</b>를 기다려 보세요.</p>'+
    '<p class="lr-note">국내 전체 청취 순위는 공개 자료를 찾지 못해 실제 추천 사례를 골랐어요.</p>'+
    '<div class="lr-links">'+externalPlus('지수 노래를 들은 후기 ↗','https://www.fmkorea.com/index.php?document_srl=10652456457&amp;mid=gta6')+
    externalPlus('좋아하는 채널과 곡 ↗','https://www.fmkorea.com/index.php?category=10552713947&amp;document_srl=10619950997&amp;mid=gta6')+'</div>')+
   group('채널을 바꾸거나 걸으면서 듣기',
    steps([
     '1챕터 <b>낚으러 가기(Gone Fishing)</b>에서 캘을 집에 데려다주고 임무를 마치면 라디오가 열려요.',
     '차 안에서 방향키 <b>←</b>를 길게 누르세요. <b>PS5 L1·R1</b> 또는 <b>Xbox LB·RB</b>로 방송국을 고르고 방향키에서 손을 떼세요.',
     '걸어서 들으려면 사용할 인물로 전자제품 매장에서 헤드폰이나 이어버드를 사서 착용하세요. 차에서 내려서도 <b>←</b>를 길게 눌러 방송을 고를 수 있어요.'
    ])+more(['outfit-clef-headphones','헤드폰 매장 위치'],['outfit-clef-earbuds','이어버드 찾기'])+
    fold('방송은 바뀌는데 노래가 안 들려요','<p>일시 정지 → 설정 → 오디오에서 <b>Mute Licensed Music</b> 항목을 확인하세요. 혼자 플레이할 때는 이 항목을 꺼야 라이선스 음악이 들려요.</p>'))+
   group('포스터에 숨은 방송과 플레이리스트',
    P.pair([P.guide('collect-vault'),'더 볼트 매표기 왼쪽의 빨간 포스터'],[P.guide('collect-sniper'),'라 펄에서 ATM 옆 게시판 찾기'])+
    '<p>더 볼트 클럽에서 빨간 포스터 한 장을 WAiNK로 스캔하면 <b>The Vault Radio</b>가 열려요. 라 펄에서 시작하는 포스터 네 장은 <b>온디맨드</b>에 믹스테이프를 추가해 줘요.</p>'+
    more(['collect-vault','볼트 라디오 해금'],['collect-sniper','포스터 4장 동선'],['collect-mudradio','머드 클럽 전용 방송']))+
   group('방송과 수록곡 확인하기','<div class="lr-links">'+
    externalPlus('Rockstar 수록곡 목록 ↗','https://www.rockstargames.com/VI/credits')+
    externalPlus('Rockstar 라디오 해금·소리 설정 ↗','https://support.rockstargames.com/articles/3y2wC6RnyZReZ1B30vU8gg/in-game-radio-not-working-in-grand-theft-auto-vi')+
    externalPlus('GamesRadar+ 헤드폰 조작법 ↗','https://www.gamesradar.com/games/grand-theft-auto/gta-6-headphones-music-radio-podcasts-how-to-use/')+'</div>')+'</article>'
 }
 const plusCar='ride-annis-venturas-blvd-elegy-90'
 const plusSources=[
  ['PS5 무료 이용 조건','https://www.playstation.com/ko-kr/support/games/gta-vi-offer-terms/'],
  ['기종별 교환 기한','https://support.rockstargames.com/articles/3SZF8cy8dG7lHsLf38uWK1/redeeming-the-one-month-gta-membership-included-with-your-grand-theft-auto-vi-pre-order'],
  ['GTA VI 혜택','https://www.rockstargames.com/VI/gta-plus'],
  ['게임 내 수령 메뉴','https://support.rockstargames.com/articles/xnog5TdRlbJNQosdltLFS/claiming-gta-benefits-in-grand-theft-auto-vi'],
  ['차고가 열리는 임무 · PowerPyx','https://www.powerpyx.com/gta-6-street-racer-standout-vehicle-locations/']
 ]
 const plus={
  id:'gta-plus',path:'/guide/gta-plus',title:'GTA6 스토리 모드 · GTA+ 무료 1개월과 엘레지·차고 받는 법',
  description:'GTA+ 한 달 무료 대상과 PS5·Xbox 교환 기한, 자동 갱신, 3챕터 벤투라스 불러바드 엘레지와 칼레도니아 대로 차고 위치를 확인하세요.',
  keywords:'GTA+ GTA6+ 구독 멤버십 무료한달 한달무료 1개월무료 예약구매 사전예약 스탠다드 일반판 얼티밋 에디션 업그레이드 특전 가격 할인 결제 취소 해지 혜택 PS Store 플스5 엑스박스 차량 보상 아니스 벤투라스 BLVD 엘레지 Venturas BLVD Elegy 와이드바디 크로스타운 Caledonia Boulevard Garage 자동차 서비스',
  html:'<article class="learn gp-feature"><div class="lr-lead">'+
   P.lead(P.covers['gta-plus'],'스토리 모드','GTA+ 무료 1개월과 엘레지 받는 법')+
   '<p>커다란 리어 윙에 흰색 그래픽을 두른 <b>’90 아니스 벤투라스 불러바드 엘레지</b>는 GTA+ 회원이 3챕터부터 차고와 함께 받는 차예요. 이미 구독 중이라면 아래 차고 위치부터 확인하세요.</p>'+
   '<div class="lr-links"><a href="/map?focus=map-garage-019" data-plus-map>차고 위치 지도</a>'+link(plusCar,'엘레지 차량 정보')+'</div></div>'+
   group('무료 이용 대상과 기한',
    '<p><b>2026년 11월 19일까지</b> PS Store나 Microsoft Store에서 GTA VI 디지털 본편을 예약하거나 구매했다면 스탠다드와 얼티밋 모두 대상이에요. 본편을 산 계정으로 한 번만 받을 수 있어요.</p>'+
    '<p>PS Store의 <b>얼티밋 에디션 업그레이드</b>는 무료 한 달 대상에서 빠져요. 지금 업그레이드를 살 필요 없이 먼저 본편 구매일을 확인하세요.</p>'+
    pairs([
     ['PS5','<b>2027년 3월 31일까지</b> PlayStation Store에서 '+externalPlus('GTA+','https://store.playstation.com/ko-kr/product/UP1004-PPSA16755_00-GTAPLUS00001T01M')+'를 검색하고 상품 페이지의 1개월 혜택을 선택하세요.'],
     ['Xbox Series X|S','<b>구매 후 180일 이내</b>에 Microsoft Store의 <b>Offers &amp; Credits</b>에서 혜택을 교환하세요.']
    ])+
    '<p>오늘 결제할 금액이 <b>0원</b>인지 확인한 뒤 교환을 마치세요. 정가만 뜨면 결제를 멈추고 구매 계정과 교환 내역부터 확인하세요. 기존 회원은 교환하면 다음 결제일이 한 달 뒤로 밀려요.</p>'+
    '<p class="lr-note">무료 기간 이후에는 매월 자동 결제돼요. 한국 스토어 월 요금은 PS5 10,780원, '+externalPlus('Xbox 9,800원','https://www.xbox.com/ko-kr/games/store/gtaxbox-series-xs/CFQ7TTC0HX8W')+'이에요. 한 달만 쓸 계획이라면 다음 결제일 전에 해당 스토어의 구독 관리에서 취소하세요.</p>')+
   group('3챕터에 엘레지와 차고 받기',
    steps([
     '인터넷에 연결한 뒤 게임에서 <b>일시 정지 → 스토어 → GTA+</b>를 여세요. 멤버십이 활성화돼 있으면 <b>Venturas BLVD Elegy &amp; Garage</b> 항목에서 수령 조건을 볼 수 있어요.',
     '차고 아이콘이 안 보이면 3챕터에서 '+link('story-meet-the-heders','「헤더 부부의 안부」')+'와 라울의 '+link('story-car-service','「자동차 서비스」')+'까지 마쳤는지 확인하세요.',
     '게임으로 돌아와 바이스 시티 크로스타운의 <b>칼레도니아 대로 차고</b>를 찍으세요. SHUNTER 간판 옆 골목으로 들어가 타이어가 쌓인 셔터를 열면 엘레지가 안에 있어요.'
    ])+
    P.pair([P.guide(plusCar,1),'① 차고 입구 · 셔터 오른쪽 타이어'],[P.guide(plusCar,2),'② 차고 안 · 주차된 와이드바디 엘레지'])+
    '<p class="lr-note">현장 사진 · Open GTA 6 Map</p>'+
    more([plusCar,'차량 정보와 위치'],['ride-annis-90-elegy','일반 ’90 엘레지와 비교']))+
   group('스토리 모드에서 더 받는 혜택',
    pairs([
     ['내 차 판매가 +10%','소유 차량을 팔 때 적용돼요. 길에서 가져온 미등록 차량 판매가와 구분하세요.'],
     ['일부 매장 10% 할인','무기점, 의류 매장, 미용실, 타투숍, 차량 개조점 중 해당 매장에서 할인받아요.'],
     ['이동 서비스','자전거와 스쿠터를 무료로 빌릴 수 있어요. Scooter Bros Premium 차량 관리, RydeMe 프리미엄과 지하철 혜택도 있어요.']
    ])+'<p>월 50만 GTA 달러는 <b>GTA 온라인</b> 보상이에요. 제이슨과 루시아의 스토리 잔액에는 들어오지 않아요.</p>'+
    fold('혜택과 가격 출처 · 2026년 12월 28일 확인','<div class="lr-links">'+plusSources.map(pair=>externalPlus(...pair)).join('')+'</div>'))+
   group('도움이 될 만한 영상','<p>@doom.rig · 0:26 혜택 화면, 0:29 차고 아이콘　'+externalPlus('영상 보기 ↗','https://www.instagram.com/reel/DhcVi5gAyxM/')+'</p>')+'</article>',
  mount(root,{openMap,travel}){
   const pin=root.querySelector('[data-plus-map]')
   pin.onclick=event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
    event.preventDefault()
    // A single Back returns to the article even when mobile switches to the map.
    travel(()=>openMap('map-garage-019'))
   }
  }
 }
 function externalPlus(label,url){
  return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>'
 }
 const books=[window.WeaponBook,window.TrophyBook,window.CheatBook,...window.FieldGuides,window.ScreenCars,window.Customs,window.RaceGuide,window.DriftGuide,window.AimGuide,window.PhotoStudioGuide,conditional,plus,fleecaGuide,ratingGuide,radio,window.RestorationBook,window.TowingGuide,window.HuntGuide,window.JoinGuide,...window.OutingGuides]
 pages.push(...books,...window.WorldGuide.pages)
 function mount(root,id,api){
  if(id.startsWith('world'))return window.WorldGuide.mount(root,id,api)
  P.mount(root,api.worldLight)
  const book=books.find(item=>item.id===id)
  if(book)return book.mount?.(root,api)
  if(id==='homes'){
   for(const pin of root.querySelectorAll('[data-home-map]'))pin.onclick=event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
    event.preventDefault()
    api.travel(()=>api.openMap(pin.dataset.homeMap))
   }
  }
  if(id==='beginner'){
   const all=root.querySelector('.lr-spoilers')
   if(!all)return
   const button=all.querySelector('button'), list=Array.from(all.querySelectorAll('details'))
   const update=()=>{button.textContent=list.some(d=>d.open)?'스포일러 숨기기':'스포일러 모두 보기'}
   button.hidden=false
   list.forEach(d=>{d.ontoggle=update})
   button.onclick=()=>{const on=!list.some(d=>d.open);list.forEach(d=>{d.open=on});update()}
   update()
  }
  if(id!=='money')return
  const filters=root.querySelector('.lr-filters')
  if(!filters)return
  filters.hidden=false
  const [chapter,kind]=filters.querySelectorAll('select')
  const update=()=>{
   let n=0
   root.querySelectorAll('[data-lr-chapter]').forEach(card=>{
    card.hidden=!!((chapter.value&&chapter.value!==card.dataset.lrChapter)||(kind.value&&kind.value!==card.dataset.lrKind))
    if(!card.hidden)n++
   })
   root.querySelector('.lr-count').textContent=n?'추천 활동 '+n+'개':'이 조합으로 확인된 활동이 없어요. 챕터나 종류를 전체로 바꿔 보세요.'
  }
  filters.onchange=update
  filters.querySelector('button').onclick=()=>{chapter.value=kind.value='';update()}
  update()
  const calc=root.querySelector('.lr-calc')
  calc.hidden=false
  const display=calc.querySelector('output'), fields=Array.from(calc.querySelectorAll('input'))
  calc.oninput=()=>{
   const [pay,cost,time]=fields.map(el=>Number(el.value))
   if(fields.some(el=>!el.validity.valid)||!fields[0].value||!(time>0)){
    display.textContent='정산액과 시간을 입력하세요. 시간은 0분보다 길어야 해요.'
    return
   }
   const cash=n=>Math.round(n).toLocaleString('ko-KR')+'달러'
   display.textContent='순수익 '+cash(pay-cost)+' · 시간당 약 '+cash((pay-cost)*60/time)
  }
 }
 window.Learn={pages,mount,ratingIcon}
})()
