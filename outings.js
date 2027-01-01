// These guides render both in the static publisher and in the in-app reader.
;(() => {
 'use strict'
 const {boats,spots,hunting}=D.outings
 const P=window.GuidePhotos
 const fleet=D.guides.filter(g=>D.vehicles.models[D.vehicles.index[g.id]]?.type==='선박')
 const scanLabel=g=>' · 추적기 '+window.VehicleTrackers.get(g).value
 const ships=new Map(fleet.map(g=>[g.id,g]))
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const link=(id,label)=>`<a href="#${id}">${esc(label)}</a>`
 const map=(id,label='지도 보기')=>`<a href="/map?focus=${id}" data-out-pin="${id}">${esc(label)} <span aria-hidden="true">↗</span></a>`
 const tabs={boats:'카약·선박','hunt-areas':'사냥터',sights:'사진 명소','ps5-video':'PS5 화질'}
 const pages=window.OutingGuides=[]
 function add(id,path,title,description,words,body,rows=[],photo,alt){
  const nav=Object.entries(tabs).map(([k,t])=>k===id?`<strong aria-current="page">${t}</strong>`:link(k,t)).join('')
  const keywords=[words,...rows.flatMap(r=>[r.label,r.title,r.group,...r.keywords])].join(' ')
  const cover=photo?`<img alt="${esc(alt)}" src="${esc(photo)}" referrerpolicy="no-referrer" onerror="this.hidden=true">`:''
  pages.push({id,path,title,description,keywords,mount,html:`<article class="learn outings out-${id}">
   <div class="lr-nav" role="navigation" aria-label="탐방과 설정">${nav}</div>
   <div class="lr-lead out-lead">${cover}<div><span>GTA6 KOREA &nbsp; / &nbsp; ${tabs[id]}</span><h1>${esc(title.replace(/^GTA6 /,''))}</h1><p>${esc(description)}</p></div></div>
   ${body}</article>`})
 }
 function mount(root,{openMap,S,checkpoint}){
  const buttons=Array.from(root.querySelectorAll('[data-out-group]'))
  function select(group){
   for(const b of buttons)b.setAttribute('aria-pressed',String(group===b.dataset.outGroup))
   for(const row of root.querySelectorAll('[data-out-row]'))row.hidden=!!group&&row.dataset.outRow!==group
  }
  for(const b of buttons)b.onclick=()=>{select(S.outGroup=b.dataset.outGroup);checkpoint()}
  select(S.outGroup||'')
  for(const a of root.querySelectorAll('[data-out-pin]')){
   a.onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    openMap(a.dataset.outPin)
   }
  }
  const panels=Array.from(root.querySelectorAll('.out-fit'))
  const fitKey=root.querySelector('.out-street')?'streetFits':'outFits'
  panels.forEach((panel,i)=>{
   if(S[fitKey])panel.open=S[fitKey].includes(i)
   panel.ontoggle=()=>{
    if(!panel.isConnected)return
    S[fitKey]=panels.flatMap((p,k)=>p.open?[k]:[])
    checkpoint()
   }
  })
  const looksNav=root.querySelector('.gp-looks')
  if(looksNav)looksNav.hidden=false
  for(const b of root.querySelectorAll('[data-fit-jump]'))b.onclick=()=>{
   const panel=panels[Number(b.dataset.fitJump)]
   panel.open=true
   panel.querySelector('summary').focus({preventScroll:true})
   panel.scrollIntoView({block:'start'})
  }
  const shortcut=root.querySelector('[data-headset-jump]')
  if(shortcut){
   shortcut.hidden=false
   shortcut.onclick=()=>{
    const heading=root.querySelector('#headset-title')
    heading.focus({preventScroll:true})
    heading.closest('section').scrollIntoView({block:'start'})
   }
  }
  const details=root.querySelector('.out-fleet')
  if(details){
   details.open=!!S.outFleet
   details.ontoggle=()=>{S.outFleet=details.open;checkpoint()}
  }
 }
 function list(rows,heading,help){
  const groups=['',...new Set(rows.map(r=>r.group))]
  const choices=groups.map(group=>`<button type="button" data-out-group="${esc(group)}" aria-pressed="${!group}">${group||'전체'} <small>${rows.filter(r=>!group||r.group===group).length}</small></button>`).join('')
  return `<section class="lr-group out-list"><h2>${heading}</h2><p>${help}</p>
   <div class="out-choices" role="group" aria-label="${heading} 분류">${choices}</div>
   <div class="out-grid">${rows.map(card).join('')}</div></section>`
 }
 function card({label,title,text,guide,group,extra,extraLabel,mapLabel},i){
  const boat=ships.get(guide)
  const picture=boat?.pics?.find(([type])=>type==='차량')?.[1]
  const place=guide.slice(4)
  const caption=spots.some(r=>r.guide===guide)?[
   '칼라가산 명상 지점','저수지 근처 명상 지점','오션 뷰 호텔 앞','다운타운 선착장','대관람차 야경',
   '주변 풍경 · 카탈란 키 서쪽 다리의 일몰','그래스리버스 엽서','세븐 마일 브리지 항공뷰'
  ][i]:/^덱 /.test(label)?title:label
  const chart=['hunting-003','hunting-004'].includes(place)
  const photo=picture?`<img class="out-vessel" loading="lazy" referrerpolicy="no-referrer" src="${esc(picture)}" alt="${esc(title)} 외형" onerror="this.hidden=true">`:
   P.figure(P.atlas(place==='landmark-024'?'under-the-bridge-166':place),chart?label+' · 수색 지도':caption,chart?'gp-chart':'')
  const animal=guide.startsWith('map-hunting-')&&D.hunting.animals.find(a=>a[8].includes(Number(guide.slice(-3))))
  const price=animal?' · 최상 $'+animal[5].toLocaleString('en-US'):''
  return `<section data-out-row="${esc(group)}"><div class="out-info"><small>${String(i+1).padStart(2,'0')} &nbsp; / &nbsp; ${esc(label)}${price}${boat?esc(scanLabel(boat)):''}</small><h3>${esc(title)}</h3></div>${photo}
    <p>${esc(text)}</p><div class="out-map">${extra?map(extra,extraLabel):''}${map(guide,mapLabel)}${boat?link(guide,'상세 공략'):''}</div></section>`
 }
 const fleetIndex=`<details class="out-fleet"><summary>선박 공략 전체 보기 · ${fleet.length}건</summary>
  <p>일반형과 특수 도색, 임무 전용 모델을 각각 셌어요. 목격만 확인된 배는 탑승 여부가 아직 알려지지 않았어요.</p>
  <div>${fleet.map(g=>link(g.id,g.title+scanLabel(g)+(g.ride==='sighting'?' · 목격만':!Number.isFinite(g.x)?' · 위치 미확인':''))).join('')}</div></details>`
 add('boats','/vehicles/boats','GTA6 카약·보트·선박 찾기',
  '천천히 노를 저을 카약부터 바다를 건널 화물선까지, 타고 싶은 배를 고르고 지도에서 출발점을 확인하세요.',
  '배 종류 수상 이동수단 요트 카약 위치 카약 타는 법 노젓기 물놀이 해양 레저 선착장 보트 종류 일반판 얼티밋 에디션 보너스',
  list(boats,'어떤 배를 타고 싶나요?', '정박한 배는 방문할 때마다 달라질 수 있어요. 임무용 배와 이동 중인 배는 만나러 갈 지점을 표시했어요.')+
  fleetIndex+`<div class="lr-links">${link('vehicles','이동수단 전체')}${link('sights','물가에서 사진 찍기')}</div>`,boats,window.GTA_WORLD.regions.find(r=>r.url.endsWith('/leonida-keys')).src,'리오나이다 키스의 바다')
 add('hunt-areas','/guide/hunting-areas','GTA6 추천 사냥터 8곳',
  '처음이라면 빅 파인 숲에서 일반 흑곰을, 브렛의 단서를 받았다면 햄릿 남쪽에서 마취 화살이 꽂힌 곰을 찾아보세요.',
  '사냥터 추천 사냥 지역 동물 위치 사냥하기 좋은 곳 사냥감 판매 가격 고가 돈벌이 브렐 브렛 총기 수거 사냥 지도',
  `<div class="lr-links">${link('hunt-guide','동물별 가격·브렛 수거 방법')}${link('story-veteran-hunted','첫 사냥 임무')}</div>`+
  list(hunting,'어떤 사냥감을 찾나요?', '지도 핀은 수색을 시작할 곳이에요. 덱 의뢰는 게임에 표시된 보라색 구역을 먼저 확인하세요. 판매가는 최상 등급 기준이며 개체의 상태에 따라 달라져요.')+
  `<section class="lr-group"><h2>한 번에 여러 종을 만나려면</h2><p>포트 겔혼 들판에서 멧돼지와 칠면조를 먼저 찾고, 숲 가장자리로 옮겨 검은여우를 찾아보세요. 물가가 좋다면 벅스킨 늪으로 가세요. 둑과 얕은 물을 번갈아 살피면 W-22 한 자루로 뉴트리아와 나일왕도마뱀을 노릴 수 있어요.</p>
   <div class="out-map">${map('map-hunting-005','겔혼 들판')}${map('map-hunting-001','벅스킨 늪')}</div></section>`,
   hunting,'photos/hunt-bear.jpg','숲속에서 사냥한 흑곰')
 add('sights','/guide/photo-spots','GTA6 사진 찍기 좋은 곳 8선',
  '해 뜨는 산에서 시작해 네온사인이 켜진 바이스 비치까지. 가볍게 드라이브하거나 경비행기로 노을을 보러 갈 때 들러 보세요.',
  '관광 여행 가볼만한곳 가볼 만한 곳 구경 스팟 포토스팟 포토존 사진 명소 풍경 경치 일출 일몰 노을 야경 셀카 드라이브 코스 인생샷 촬영',
  list(spots,'어떤 풍경을 담을까요?', '핀을 출발점으로 삼고 주변에서 시야가 트이는 곳을 찾아보세요. 시간과 날씨는 사진 구도를 위한 추천이에요.')+
   `<div class="lr-links">${link('dslr-camera','DSLR 카메라 얻기')}${link('world-regions','지역별 배경 이야기')}${link('boats','수로를 따라 보트 타기')}</div>`,
  spots,'photos/sunset-flight.jpg','경비행기에서 바라본 리오나이다의 노을')

 add('ps5-video','/tips/ps5','GTA6 PS5와 PS5 Pro 화질·FPS 비교',
  '두 기종 모두 목표는 30fps예요. 기본 PS5도 먼저 TV의 4K 출력과 HDR을 확인하세요. PC로 화면을 보정할 때는 조작 지연도 함께 비교해 보세요.',
  '플스 플스5 플스5프로 플레이스테이션5 프로 프레임 그래픽 고화질 실사 업스케일링 4K 60fps DLSS 5 DLSS5 PSSR 베이라 Veyra 캡쳐카드 캡처카드 프레임 생성 120Hz TV HDR 설정',
  `<section class="lr-group"><h2>Pro로 바꾸면 더 부드러워질까요?</h2>
   <table class="out-compare"><thead><tr><th scope="col">비교 항목</th><th scope="col">PS5</th><th scope="col">PS5 Pro</th></tr></thead><tbody>
    <tr><th scope="row">목표</th><td>30fps</td><td>30fps</td></tr>
    <tr><th scope="row">도심 주행</th><td>일부 구간에서 30fps 아래로 하락</td><td>대체로 30fps 유지</td></tr>
    <tr><th scope="row">4K 화면</th><td>공간 업스케일링</td><td>PSSR로 세부 묘사 개선</td></tr>
    <tr><th scope="row">그림자</th><td>기본 그림자</td><td>레이 트레이싱 그림자 추가</td></tr>
   </tbody></table>
   <p class="lr-note">출시판 비교 기준이에요. 두 기종의 내부 렌더링 해상도는 약 1440p로 추정돼요. Pro도 폭발이 겹치는 장면에선 프레임이 떨어질 수 있어요.</p>
   <p>간판의 가는 글씨, 멀리 있는 전선, 차 밑 그림자를 보고 싶다면 Pro의 차이가 잘 보여요. 60fps 플레이가 목적이라면 GTA6 때문에 기기를 바꿀 이유는 적어요.</p></section>
   <section class="lr-group"><h2>TV와 PS5만으로 먼저 맞추기</h2>
    <ol><li><b>TV와 바로 연결하세요.</b> PS5 동봉 HDMI 케이블을 TV의 4K 지원 단자에 꽂고 해당 입력에서 게임 모드를 켜세요. 중간에 리시버나 분배기가 있다면 일단 빼고 비교하세요.</li>
     <li><b>실제 출력 신호를 확인하세요.</b> 설정 → 화면 및 영상 → 영상 출력에서 해상도를 자동으로 고르세요. 4K TV라면 ‘현재 영상 출력 신호’가 3840 × 2160인지 확인하세요. 1080p로 나오면 TV의 HDMI 확장 입력 설정과 연결 단자를 먼저 점검하세요.</li>
     <li><b>노을과 어두운 골목을 번갈아 보세요.</b> HDR 지원 화면은 HDR을 ‘지원할 때 켜기’로 놓고 ‘HDR 조정하기’의 안내를 따르세요. 밝은 구름의 윤곽과 어두운 골목의 경계가 모두 남는지 보세요.</li>
     <li><b>움직일 때 생기는 번짐을 확인하세요.</b> TV의 모션 보간을 끄고 천천히 시점을 돌려 보세요. 글자 둘레에 흰 테두리가 보이면 선명도를 조금씩 내려 보세요. TV에 뜨는 60Hz나 120Hz는 화면 갱신 주기예요. 게임이 그만큼의 프레임을 그린다는 뜻은 아니에요.</li></ol>
    <div class="lr-links"><a href="https://www.playstation.com/ko-kr/support/hardware/ps5-4k-resolution-guide/" target="_blank" rel="noopener noreferrer">PS5 영상 출력 안내</a>${link('controller','패드 설정')}</div>
   </section>
   <section class="lr-group"><h2>영상에 보이는 ‘4K DLSS 5’는 어떻게 하나요?</h2>
    <p>PS5와 Pro의 GTA6 메뉴에는 DLSS 5 설정이 없어요. 영상에서 볼 수 있는 방법 중 하나는 <b>Windows 11 PC에서 Veyra로 콘솔 화면을 보정</b>하는 거예요. 이 앱의 신경망 보정(NR)은 NVIDIA가 게임에 직접 통합하는 DLSS 5와 동작 방식이 달라요.</p>
    <div class="out-wire">PS5 HDMI 출력 → 캡처카드 HDMI IN → USB로 PC 연결 → PC 화면에서 보기</div>
    <p>Veyra는 무료예요. 위 연결에는 외장형 캡처카드와 보정 기능을 지원하는 그래픽 카드가 필요해요. 지원 기능은 그래픽 카드와 드라이버에 따라 달라요. 제품의 ‘4K 패스스루’와 ‘4K 캡처’ 사양을 각각 확인하세요. 캡처카드의 HDMI OUT을 TV에 연결하면 보정 전 화면이 나와요.</p>
    <ol><li>Veyra에서 캡처카드를 영상·소리 입력으로 고르세요. 캡처카드를 사용 중인 다른 프로그램을 닫고, 먼저 보정을 모두 끈 채 영상과 소리가 맞는지 확인하세요. 4K 입력이 끊기면 1080p부터 시험하세요.</li>
     <li><b>선명도가 목표라면</b> 낮은 해상도로 들어온 영상에 Super Resolution을 먼저 적용해 보세요. 조명과 질감을 바꾸는 NR은 따로 켜서 같은 장소를 비교하세요. 얼굴이나 간판이 달라 보이면 NR을 끄세요.</li>
     <li><b>부드러운 움직임이 목표라면</b> 실제 게임이 30fps이고 입력 신호가 60Hz일 때만 Remove duplicate frames를 60→30으로 설정하세요. Frame generation에서 지원되는 엔진을 선택하고 2X부터 시험하세요.</li></ol>
    <p>화면에 60장이 보여도 새 조작을 반영하는 게임 속도는 여전히 30fps 기준이에요. 미니맵과 차 지붕에 잔상이 남거나 조준이 늦게 느껴지면 보간을 끄세요. 경주와 전투에는 TV 직접 연결을 추천해요.</p>
    <div class="lr-links"><a href="https://www.elgato.com/us/en/explorer/products/capture/what-is-veyra/" target="_blank" rel="noopener noreferrer">Veyra 설정 화면</a>${link('sights','비교하기 좋은 풍경')}</div>
   </section>
   <section class="lr-group"><h2>도움이 될 만한 영상</h2><p>Digital Foundry · 출시판 분석</p>
    <div class="lr-links"><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=lhx-NZmGAdQ&amp;t=43s">00:43 기본 PS5</a><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=lhx-NZmGAdQ&amp;t=476s">07:56 PS5 Pro</a><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=lhx-NZmGAdQ&amp;t=1003s">16:43 기종별 비교</a></div>
   </section>`,[],P.still(8),'공식 스틸 · 야간 조명과 그림자')

 const item=key=>'https://gta6help.com/images/clothing/items/'+key+'.webp'
 const worn=key=>'https://gta6help.com/images/clothing/'+key+'.webp'
 const shop=key=>'https://static.allthings.how/wp-content/uploads/2026/12/'+key+'-768x432.webp'
 const menu=key=>'https://static.allthings.how/wp-content/uploads/2026/11/'+key+'-768x432.webp'
 const roof=n=>'https://www.powerpyx.com/wp-content/uploads/gta6-walkthrough-quit-your-job-'+n+'-768x432.jpg'
 const camo=P.guide('outfit-bret-camo',1)
 const headset=window.GTA_UPDATES.glitches.find(g=>g.id==='tactical-headset')
 const looks=[
  {
   label:'블랙 SWAT',thumb:item('body-armor/black'),
   intro:'방탄복은 옷을 맞춘 뒤 장비 메뉴에서 착용하세요. 모자는 옷장에 있는 디디에 삭스를 쓰거나 생략해도 돼요.',
   shots:[[worn('neck-gaiter-black'),'착용 예시 · 목에 내린 블랙 넥 게이터','gp-worn'],[worn('kneepad-utility-cargos-black-camo'),'무릎 보호대가 달린 블랙 카모 바지','gp-worn']],
   pieces:[
    ['basic-jersey-t-shirt/faded-black','베이직 저지 티셔츠','페이디드 블랙 예시','아이언 & 오크',0],
    ['neck-gaiter/black','넥 게이터','블랙','의류 판매 아뮤네이션',1],
    ['body-armor/black','방탄복','블랙','의류 판매 아뮤네이션',1],
    ['kneepad-utility-cargos/black-camo','니패드 유틸리티 카고','블랙 카모','필 아뮤네이션',2],
    ['old-leather-work-boots/distressed-black','올드 레더 워크 부츠','디스트레스드 블랙','키 렌토 구제점',3],
    ['shooting-glasses/black-smoky','슈팅 글라스','블랙 & 스모키','스릴빌리 머드클럽',4]
   ],
   extras:[
    ['saute-cap/faded-black','Saute 모자','페이디드 블랙','스톡 305',6],
    ['curved-wrap-shades/black','커브드 랩 선글라스','블랙','스톡 305',6]
   ],
   gun:['Iron & Oak WCR1',7]
  },{
   label:'사막 전투복',thumb:item('my-rod-cap/stone'),
   intro:'상의와 하의는 어둡게, 모자와 부츠는 밝은 모래색으로 맞춰 보세요.',
   pieces:[
    ['basic-jersey-t-shirt/muted-brown','베이직 저지 티셔츠','뮤티드 브라운','빅 샷',0],
    ['kneepad-utility-cargos/earthy-green-camo','니패드 유틸리티 카고','어시 그린 카모','필 아뮤네이션',1],
    ['neck-gaiter/dark-olive','넥 게이터','다크 올리브','의류 판매 아뮤네이션',2],
    ['my-rod-cap/stone','마이로드 모자','스톤','키 렌토 구제점',3],
    ['old-leather-work-boots/ecru-suede','올드 레더 워크 부츠','에크루 스웨이드','햄릿 스리프트',4],
    ['shooting-glasses/black-smoky','슈팅 글라스','블랙 & 스모키','스릴빌리 머드클럽',5]
   ],
   gun:['Killtelligence SM-69',6]
  },{
   label:'빅 샷',thumb:item('big-shots-tactical-gear/cargos-t-shirt-cap-boots'),
   intro:'햄릿 빅 샷에서 제이슨으로 마네킹 앞에 서세요. 티셔츠가 든 세트를 고르면 모자와 부츠도 따라와요.',
   shots:[[shop('04-d161b-tactical-gear-prompt'),'① 마네킹 앞에서 △ 누르기'],[shop('05-d161b-tactical-gear-outfit-96'),'② 제이슨의 4종 세트 확인']],
   pieces:[
    ['big-shots-tactical-gear/cargos-t-shirt-cap-boots','빅 샷 전술복','티셔츠 · 바지 · 캡 · 부츠','빅 샷',1],
    ['neck-gaiter/dark-olive','넥 게이터','다크 올리브 · 별매','빅 샷',1]
   ],
   gun:['Girardi ES9',3]
  },{
   label:'스톡야드',thumb:item('quarter-zip-tactical-shirt/brown-camo'),
   intro:'STOCKYARD WALLS 아치 옆 아이언 & 오크에서 네 가지를 모두 구할 수 있어요. 총기 카운터 옆 옷걸이부터 찾으세요.',
   shots:[[shop('02-d181i-stockyard-walls'),'스톡야드 매장으로 가는 길'],[worn('quarter-zip-tactical-shirt-brown-camo'),'착용 예시 · 브라운 카모 셔츠','gp-worn']],
   pieces:[
    ['quarter-zip-tactical-shirt/brown-camo','쿼터 집업 전술 셔츠','브라운 카모','아이언 & 오크',0],
    ['tactical-cargos/earthy-green','전술 카고 팬츠','어스톤 그린','아이언 & 오크',0],
    ['lightweight-tactical-boots/black','경량 전술 부츠','블랙','아이언 & 오크',0],
    ['army-cap/earthy-green','군용 캡','어스톤 그린','아이언 & 오크',0]
   ],
   gun:['Iron & Oak WCR1',3]
  },{
   label:'위장 사냥복',thumb:camo,
   intro:'2챕터에 브렛의 첫 사냥 의뢰로 시작해 타겟 덱 4까지 마치세요. 제이슨의 옷장에서 다섯 부위를 한꺼번에 입을 수 있어요.',
   shots:[[camo,'제이슨 · 위장 사냥복 전신','gp-fit'],[P.guide('outfit-bret-camo'),'게임에서 사냥 모자까지 착용한 모습']],
   actions:link('story-veteran-hunted','첫 의뢰')+link('story-brets-hunting-decks','타겟 덱 4')+link('outfit-bret-camo','의상 받기'),
   gun:['Killtelligence SM-69',1]
  }
 ]
 const dest=(guide,label)=>!guide?esc(label):guide.startsWith('map-')?map(guide,label):link(guide,label)
 const guidebook=looks.map(({label,thumb},i)=>`<button type="button" data-fit-jump="${i}"><img alt="" src="${esc(thumb)}" referrerpolicy="no-referrer" onerror="this.hidden=true">${label}</button>`).join('')
 const styles=D.tactical.map(({title,items},i)=>{
  const {intro,pieces,shots,gun,actions,extras}=looks[i]
  const rack=rows=>`<div class="gp-rack" data-photo-group>${rows.map(([key,name,shade,store,k])=>
   `<div>${P.image(item(key),name+' · '+shade,'gp-product')}<b>${name}</b><small>${shade}</small><div>${dest(items[k].guide,store)}</div></div>`
  ).join('')}</div>`
  const weapon=items[gun[1]]
  return `<details class="out-fit"${i===0?' open':''}>
   <summary><span><small>코디 0${i+1}</small>${esc(title)}</span></summary>
   <div class="lr-body"><p>${intro}</p>
    ${shots?P.pair(...shots):''}
    ${pieces?rack(pieces):''}
    ${actions?'<div class="lr-links">'+actions+'</div>':''}
    ${extras?'<details class="gp-options"><summary>얼티밋 전용 대안 · 모자와 선글라스</summary>'+rack(extras)+'</details>':''}
    <div class="gp-weapon" data-photo-group>${P.image(P.gun(gun[0]),gun[0],'gp-product')}<div><b>${esc(weapon.label)}</b><small>${esc(weapon.text)}</small>${dest(weapon.guide,weapon.guide.startsWith('map-')?'지도 보기':'관련 공략')}</div></div>
    <details class="gp-options"><summary>구입 순서와 착용 방법</summary><dl>${items.filter(r=>r!==weapon).map(({label,text,guide})=>
     `<div><dt>${esc(label)}</dt><dd>${esc(text)}${guide?'<br>'+dest(guide,guide.startsWith('map-')?'지도 보기':'관련 공략'):''}</dd></div>`
    ).join('')}</dl></details>
   </div></details>`
 }).join('')
 const checkpoints={
  1:P.pair([roof(2),'피콕 베이 콘도 위치'],[roof(3),'콘도 입구 · 가까운 곳에 주차']),
  2:P.figure(roof(4),'옥상 · 헬기에 타기 전에 조종사를 찾으세요'),
  3:P.pair([menu('05-outfits-slot-1of3'),'트렁크 아이템 탭 · 현재 복장'],[menu('06-outfit-2of3-put-on'),'여벌 복장을 골라 착용']),
  5:P.figure(menu('03-saved-outfits-current-outfit'),'옷장 · 저장한 복장의 빈 슬롯')
 }
 const film=(id,name,chapters)=>`<div class="out-film">
  <a class="gp-video" href="https://www.youtube.com/watch?v=${id}" rel="noopener noreferrer" target="_blank" aria-label="${esc(name)} 유튜브 영상 보기">
   <img loading="lazy" referrerpolicy="no-referrer" src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="${esc(name)} 영상 표지" onerror="this.parentNode.hidden=true">
  </a><div><p><b>${esc(name)}</b> · 에이사 @itsAsa</p>
  <div class="lr-links">${chapters.map(([time,label])=>{
   const [m,s]=time.split(':').map(Number)
   return `<a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=${id}&amp;t=${60*m+s}s">${time} ${esc(label)}</a>`
  }).join('')}</div></div></div>`
 const cargoPhoto=(key,alt)=>P.image(item(key),alt,'gp-product')
 const description='제이슨은 필 아뮤네이션에서 니패드 블랙 카모를 $52에 사세요. 루시아는 옷장에서 스토리 보상인 검은 카고 바지를 찾아보세요. 전술 코디 5종과 헤드셋 획득법도 확인할 수 있어요.'
 pages.push({id:'tactical',path:'/outfits/tactical',title:'GTA6 제이슨·루시아 전술 바지와 택티컬 코디, 헤드셋',description,mount,
  keywords:[headset.terms,'총기 밀리터리 특공대 스와트 군복 전술복 앙상블 이어머프 귀마개 분 스피드웨이 에어보트 그리핀 겔혼',
   '루시아 전술바지 제이슨 전술바지 전술 바지 택티컬 바지 블랙 카고바지 검은 카고 팬츠 니패드 무릎보호대 블랙 카모 필 아뮤네이션 Phil’s Ammu-Nation Kneepad Utility Cargos Black Camo',
   '루시아 커프드 유틸리티 카고 롤업 블랙 Cuffed Utility Cargos Black 키스 이스케이프 복장 Keys Escape Outfit 행복한 우리집 가방에 뭐 들었어',
   '서버번 서브어반 다운타운 Suburban 루즈 핏 유틸리티 카고 블랙 배색 스티치 블랙 콘트라스트 스티치 Loose Fit Utility Cargos Black Contrast Stitch',
   ...D.tactical.flatMap(t=>[t.title,...t.items.flatMap(r=>[r.label,r.text])])].join(' '),
  html:`<article class="learn outings out-tactical">
   <div class="lr-lead out-lead"><div><span>제이슨과 루시아 &nbsp; / &nbsp; 의상 가이드</span><h1>택티컬 의상과 전술 헤드셋</h1><p>필 아뮤네이션에서 파는 니패드 블랙 카모는 제이슨용이에요. 루시아는 옷장에서 검은 카고 바지를 찾거나 다운타운 서버번에서 루즈 핏을 $80에 살 수 있어요.</p><button type="button" data-headset-jump hidden>헤드셋 얻는 법 ↓</button></div>
    ${P.figure(P.covers.tactical,'공식 스틸 · 제이슨과 루시아')}</div>
   <section class="out-cargos" aria-labelledby="cargo-title">
    <h2 id="cargo-title">검은 전술 바지, 어디서 얻나요?</h2>
    <div class="out-cargo-list" data-photo-group>
     <div>${cargoPhoto('cuffed-utility-cargos/black','루시아 · 블랙 커프드 유틸리티 카고')}
      <div><b>루시아 · 스토리 보상</b><h3>커프드 유틸리티 카고</h3>
       <p>옷장에서 키스 이스케이프 복장(Keys Escape Outfit)을 찾으세요. 발목을 조인 검은 바지가 포함돼요.</p></div></div>
     <div>${cargoPhoto('loose-fit-utility-cargos/black-contrast-stitch','루시아 · 블랙 배색 스티치 루즈 핏 유틸리티 카고')}
      <div><b>루시아 · $80</b><h3>루즈 핏 유틸리티 카고</h3>
       <p>밝은 박음질이 보이는 블랙 배색 스티치예요. 무릎 보호대는 없어요.</p>
       ${map('map-clothing-010','다운타운 서버번')}</div></div>
     <div>${cargoPhoto('kneepad-utility-cargos/black-camo','제이슨 · 블랙 카모 니패드 유틸리티 카고')}
      <div><b>제이슨 · $52</b><h3>니패드 유틸리티 카고</h3>
       <p>카고 바지에서 블랙 카모를 고르세요. 양쪽 무릎에 보호대가 붙어 있어요.</p>
       ${map('map-ammu-nation-001','필 아뮤네이션')}</div></div>
    </div>
    <p><strong>옷장에 블랙이 없다면</strong> 1챕터 후반 ${link('story-home-sweet-home','「행복한 우리집」')}과 2챕터 초반 ${link('story-whats-in-the-bag','「가방에 뭐 들었어?」')} 진행 상황을 확인하세요.</p>
    <p>필 아뮤네이션에서 루시아용 커프드 카고는 브라운 디지털, 그린·그레이 타이거, 그린 덕 카모 세 가지로 각각 $52예요.</p>
   </section>
   <div class="gp-looks" hidden role="group" aria-label="코디 바로가기">${guidebook}</div>
   <section class="lr-group gp-collection"><h2>제이슨 코디 5종</h2><p>사진은 눌러서 확대하고, 매장 이름으로 위치를 확인하세요. 옷과 신발부터 맞추고 기본 복장을 저장하세요. 총기와 헤드셋은 따로 구해요.</p>${styles}
    <div class="lr-links">${link('street-looks','루시아·제이슨 코디 5종')}${link('outfits','의상 해금 공략')}${link('weapons','총기와 개조')}${link('hunt-guide','브렛의 사냥 의뢰')}</div></section>
   <aside class="out-notice"><strong>필드 펠터는 게임 종료 시 사라진다는 제보가 있어요</strong>
    <p>PS 대기 모드로 같은 게임을 이어갈 때는 남았지만 재시작 뒤에는 사라진 사례가 있어요. 임무에서 얻은 조종사 헤드셋도 현재 패치에서 계속 유지되는지는 확인되지 않았어요.</p></aside>
   <section class="lr-group"><h2 id="headset-title" tabindex="-1">3챕터 임무가 남아 있다면?</h2><p>파파 오다시티의 「사표 내세요, 집을 파세요」에서 조종사 헤드셋을 챙길 수 있다는 제보예요. 옷장에 남기는 과정은 글리치라서 패치에 따라 실패할 수 있어요. 시작 전 별도 슬롯에 수동 저장하세요.</p>
    <div class="lr-links">${link(headset.guide,'선행 임무 확인')}${link('bugs-outfits','의상·장비 글리치 현황')}</div>
    <ol>${headset.steps.map(([title,text],i)=>`<li><b>${esc(title)}</b><br>${esc(text)}${checkpoints[i]||''}</li>`).join('')}</ol></section>
   <section class="lr-group"><h2>임무를 끝냈다면 어디로 갈까요?</h2>
    <p>제이슨으로 아래 장소에서 헤드셋을 쓴 NPC를 찾으세요. 게임에서 NPC를 쳤을 때 바닥에 떨어진 장비를 주워 착용하는 방식이에요. 착용한 NPC가 항상 나타나거나 매번 장비를 떨어뜨리진 않아요. 루시아로도 같은 방법이 통하는지는 확인되지 않았어요.</p>
    ${P.figure(P.atlas('shooting-range-014'),'그리핀 사격장 · 빨간 STAFF 티셔츠를 찾으세요')}
    <dl><div><dt>빨강 · 마이크 있음</dt><dd>햄릿의 분 스피드웨이에서 경기장 직원을 찾아보세요. 지도는 경기장 기준점이에요.<div class="out-map">${map('map-race-052','분 스피드웨이')}</div></dd></div>
     <div><dt>흰색·검정 · 마이크 있음</dt><dd>왓슨 베이에서 햄릿으로 가는 길에 스틸워터 패스 쪽 남쪽 갈림길로 들어가세요. <b>THORPE Adventures Airboat Rides</b> 간판이 있는 나무 매표소와 선착장 사이에서 조종사를 찾으세요. 매표소에 흰색이 없으면 물가까지 내려가 보세요. 영상 2분 5초에 지도가 나와요.</dd></div>
     <div><dt>블랙 & 그레이 · 마이크 없음</dt><dd>그리핀 사격장에서 빨간 STAFF 티셔츠를 입은 직원의 귀마개를 확인하세요.<div class="out-map">${map('map-shooting-range-014','그리핀 사격장')}</div></dd></div>
     <div><dt>블랙 & 블루, 실버 · 마이크 없음</dt><dd>겔혼 레이스트랙 관중석 옆에서 일하는 직원을 확인하세요.<div class="out-map">${map('map-landmark-004','겔혼 레이스트랙')}</div></dd></div></dl>
    <details><summary>필드 펠터를 같은 게임에서 돌려 쓰려면?</summary><div class="lr-body"><ol>
     <li>주운 뒤 운전석에 타기 전에 개인 차량 트렁크를 여세요. 다른 부위가 겹치지 않는 여벌 복장으로 바꾸고 원래 차림이 남아 있는지 확인하세요.</li>
     <li>여벌 옷을 입고 옷걸이 표시가 있는 의류 매장으로 이동하세요. 가게 앞에서 차에서 내린 뒤 트렁크의 원래 복장이나 ‘저장하지 않은 의상’을 골라 펠터를 다시 쓰세요.</li>
     <li>NPC에게 말을 걸거나 차에 타지 않고 걸어서 탈의실로 가세요. 저장 버튼이 비활성화됐다면 신발이나 액세서리 하나를 바꿔 보세요. 펠터를 쓴 모습이 보일 때 빈 슬롯에 저장하세요.</li>
     <li>착용용 복장을 한 칸 더 만들어 두세요. 차에 타거나 대화하기 전에는 다른 옷으로 갈아입고, 나중에 필요할 때 다시 꺼내 쓰세요. 두 칸에 저장해도 게임 종료 후에는 사라질 수 있어요.</li>
    </ol></div></details></section>
   <details class="gp-credits"><summary>사진과 의상 정보 출처</summary>
    <div class="lr-links">${[
     ['Rockstar Games','https://www.rockstargames.com/VI/media/screenshots'],
     ['Vice & Seek · 루시아 옷장과 착용 예시','https://viceandseek.com/item/cuffed-utility-cargos-black'],
     ['Vice & Seek · 서버번 착용 예시','https://viceandseek.com/item/loose-fit-utility-cargos-black-contrast-stitch'],
     ['Vice & Seek · 제이슨 착용 예시','https://viceandseek.com/item/kneepad-utility-cargos-black-camo'],
     ['GTA 6 Fits · 보상 복장','https://gtafits.com/ko/items/cuffed-utility-cargos-black'],
     ['GTA 6 Fits · 루시아 구매처','https://gtafits.com/ko/items/loose-fit-utility-cargos-black-contrast-stitch'],
     ['GTA6 Help · 필 아뮤네이션 색상','https://gta6help.com/clothing/cuffed-utility-cargos/'],
     ['GTA6 Help · 의상','https://gta6help.com/clothing/kneepad-utility-cargos/'],
     ['That’s GTA · 사냥복','https://www.thatsgta.com/database/outfits/camo-hunting-outfit-jason/'],
     ['All Things How · 빅 샷','https://allthings.how/gta-6-big-shots-gun-store/'],
     ['스톡야드','https://allthings.how/gta-6-iron-and-oak/'],
     ['트렁크','https://allthings.how/gta-6-car-trunk-stow-longarms-change-outfits/'],
     ['옷장','https://allthings.how/gta-6-how-to-save-outfits-store-in-trunk/'],
     ['PowerPyx · 헬기','https://www.powerpyx.com/gta-6-quit-your-job-sell-your-house-help-papa-audacity-walkthrough/'],
     ['사냥복 보상','https://www.powerpyx.com/gta-6-all-brets-target-decks-locations-brets-hunts/'],
     ['Leonidapedia · 무기','https://leonidapedia.wiki/'],['사격장 지도','https://fbritoferreira.github.io/gta6/']
    ].map(([name,url])=>`<a href="${url}" rel="noopener noreferrer" target="_blank">${name}</a>`).join('')}</div></details>
   <section class="lr-group"><h2>도움이 될 만한 영상</h2>
    <p class="lr-note">아래 시간대를 누르면 영상 속 코디를 볼 수 있어요. 헤드셋의 영구 저장 여부는 현재 패치에서 확인되지 않았어요.</p>
    ${film(headset.youtube.id,'조종사 헤드셋과 사막 전투복',[['2:31','준비'],['3:10','옥상에서 줍기'],['4:45','옷장 저장'],['8:27','사라졌을 때'],['10:24','사막 전투복']])}
    ${film('FZZCnf91KRA','필드 펠터와 SWAT 코디',[['1:10','빨강'],['2:00','흰색·검정'],['2:32','착용·저장'],['6:05','귀마개']])}
   </section></article>`})

 // Keep each image tied to one character, colour and shop pin from the wardrobe catalogue.
 const street=[
  {label:'퍼 버킷햇',title:'루시아 · 검정 크롭톱과 퍼 버킷햇',who:'루시아',
   intro:'웨이닝 샌즈에서 하이웨이스트 레깅스를 먼저 골라 보세요. 허리선이 높아서 짧은 상의와 잘 어울려요. 스톡 305의 모자·안경·크롭톱은 얼티밋 전용이에요.',
   pieces:[
    ['fur-bucket-hat/black','퍼 버킷햇','블랙 대체품','스톡 305','clothing-001'],
    ['xl-square-shades/black','XL 스퀘어 선글라스','블랙','스톡 305','clothing-001'],
    ['long-sleeve-crop-top/black','긴팔 크롭톱','블랙','스톡 305','clothing-001'],
    ['neck-gaiter/black','넥 게이터','블랙','우드해치','ammu-nation-009'],
    ['high-waist-training-leggings/black','트레이닝 레깅스','블랙 · 하이웨이스트','알파 스포츠','clothing-032'],
    ['slab-slides/black-raffia','슬랩 슬라이드','블랙 라피아 · 대체품','플립 플롭 하우스','footwear-001']
   ],note:'회색 털모자와 흰 양말을 신은 털 슬리퍼는 정확한 품목을 확인하지 못했어요. 일반판은 가지고 있는 검정 상의에 레깅스를 입고, 안경은 록리지에서 찾아보세요.',
   action:link('npc-fabiola-specs','록리지 사각 안경 찾기')},
  {label:'폴로',title:'제이슨 · 검정 폴로와 밝은 팬츠',who:'제이슨',
   intro:'웨이닝 샌즈의 페루치오 투치에서 상하의와 로퍼를 골라 보세요. 바지에만 밝은 색을 쓰면 검정 셔츠와 신발이 한 벌처럼 보여요.',
   pieces:[
    ['rib-knit-polo-shirt/black','골지 니트 폴로 셔츠','블랙','페루치오 투치','clothing-042'],
    ['relaxed-pressed-crease-pants/oyster-satin','릴랙스드 주름선 팬츠','오이스터 새틴','페루치오 투치','clothing-042'],
    ['horsebit-loafers/black-leather-silver','홀스빗 로퍼','블랙 가죽 · 실버','페루치오 투치','clothing-042'],
    ['takio-digital-watch/silver','Takio 디지털 시계','실버','미드','clothing-021']
   ],note:'로퍼의 은색 장식과 맞출 시계는 같은 동네 미드에서 찾을 수 있어요.'},
  {label:'흰 후디',title:'제이슨 · 흰 후디와 카고 반바지',who:'제이슨',
   intro:'후디와 하이톱을 흰색으로 맞추고, 가운데에 검정 카고 반바지를 넣어 보세요. 회색 레깅스를 더하고 싶다면 반바지가 그대로 남는지 먼저 확인하세요.',
   pieces:[
    ['bigness-pullover-hoodie/white-camo-logo','비그니스 풀오버 후디','화이트 · 카모 로고','서버번','clothing-010'],
    ['regular-cargo-shorts/black','레귤러 카고 반바지','블랙','필 아뮤네이션','ammu-nation-001'],
    ['eris-origins-leggings/gray-space-dye-melange','에리스 오리진 레깅스','그레이 멜란지 · 선택','에리스','clothing-024'],
    ['weathered-canvas-high-tops/white','빛바랜 캔버스 하이톱','화이트','니프티 스레드','clothing-066']
   ],note:'검정 방탄복이나 얼굴 가리개까지 함께 착용할 수 있는지는 확인되지 않았어요. 후디 차림을 먼저 저장해 두세요.'},
  {label:'수트',title:'제이슨 · 회색 핀스트라이프 수트',who:'제이슨',
   intro:'디스 / 댓에서 재킷과 바지의 색상 이름을 백랍 핀스트라이프(Pewter Pinstripe)로 맞춰 보세요. 셔츠와 구두는 검정으로 통일하면 가는 줄무늬가 돋보여요.',
   pieces:[
    ['peaked-lapel-blazer/pewter-pinstripe','피크드 라펠 블레이저','백랍 핀스트라이프','디스 / 댓','clothing-020'],
    ['long-sleeve-cuban-shirt/black','긴팔 쿠반 셔츠','블랙','디스 / 댓','clothing-020'],
    ['loose-linen-pants/pewter-pinstripe','루즈 리넨 팬츠','백랍 핀스트라이프','디스 / 댓','clothing-020']
   ],note:'검정 폴로에 맞춘 홀스빗 로퍼가 있다면 여기에도 신어 보세요.'},
  {label:'전술복',title:'제이슨 · 블랙 전술복에 맞는 액세서리',who:'제이슨',
   intro:'검정 티셔츠와 방탄복, 블랙 카모 바지부터 맞춰 보세요. 기본 SWAT 코디에서 안경만 사각 프레임으로 바꾸고 시계도 무광에 가까운 검정으로 고르면 손목이 덜 튀어요.',
   pieces:[
    ['takio-digital-watch/black','Takio 디지털 시계','블랙','햄릿 구제점','clothing-067'],
    ['slab-square-shades/black','슬랩 스퀘어 선글라스','블랙 프레임 · 청록 렌즈','플립 플롭 하우스','footwear-001']
   ],action:link('tactical','블랙 SWAT 기본 세트와 헤드셋 구하기')}
 ]
 const streetPanels=street.map(({title,who,intro,pieces,note,action},i)=>`<details class="out-fit"${i?'':' open'}>
   <summary><span><small>코디 0${i+1}</small>${title}</span></summary>
   <div class="lr-body"><p>${intro}</p><div class="gp-rack" data-photo-group>${pieces.map(([key,name,shade,shop,pin])=>
    `<div>${P.image(item(key),who+' · '+name+' · '+shade,'gp-product')}<b>${name}</b><small>${shade}</small><div>${map('map-'+pin,shop)}</div></div>`).join('')}</div>
    ${note?`<p>${note}</p>`:''}${action?`<div class="lr-links">${action}</div>`:''}</div></details>`).join('')
 const luciaStyles=D.guides.filter(g=>g.cat==='헤어·잡지'&&g.who==='루시아'&&g.tags.includes('잡지'))
 const stylePanels=['헤어스타일','메이크업'].map(kind=>{
  const styles=luciaStyles.filter(g=>g.tags.includes(kind))
  return `<details class="out-fit"><summary>${kind} ${styles.length}종</summary>
   <div class="gp-rack" data-photo-group>${styles.map(g=>`<div>
    ${P.image(g.pics.find(([label])=>label==='해금 모습')?.[1],g.title+' · '+g.place)}
    <b>${esc(g.title)}</b><small>${esc(g.place)}</small><div>${link(g.id,'잡지 위치 보기 ↗')}</div>
   </div>`).join('')}</div></details>`
 }).join('')
 const streetLinks=[
  ['soydarkqueentv','Dg5MVjEiHLn','루시아 코디'],['sr_romerotv','Dg8y9xGkQ8Q','제이슨 코디'],
  ['gta6latest','DhRtsYVFH8n','NPC 액세서리'],['playstation_world_games_gamers','DgTcFRjgA86','미용실'],['houseofgta6','Dgv5ssIFVfz','잡지 스타일']
 ]
 pages.push({id:'street-looks',path:'/outfits/looks',title:'GTA6 루시아와 제이슨 코디 5종 · 의상 사진과 구입처',mount,
  description:'루시아의 블랙 코디와 제이슨의 폴로, 흰 후디, 회색 수트, 전술복에 어울리는 품목 사진과 매장 위치를 확인하세요.',
  keywords:['옷 추천 패션 꾸미기 올블랙 버킷햇 후드티 정장 양복 셋업 트라이하드 루시아 잡지 스타일 15종 헤어스타일 메이크업 네온 캣 아이 Neon Cat Eye',...street.flatMap(s=>[s.title,...s.pieces.flatMap(([key,name,shade,shop])=>[key.replace(/[-/]/g,' '),name,shade,shop])])].join(' '),
  html:`<article class="learn outings out-tactical out-street">
   <div class="lr-lead out-lead"><div><span>의상 &nbsp; / &nbsp; 코디 5종</span><h1>루시아와 제이슨의 옷장</h1><p>사진을 누르면 커지고, 매장 이름을 누르면 지도가 열려요.</p></div>
    ${P.figure(P.covers['street-looks'],'공식 스틸 · 오픈카에 탄 제이슨과 루시아')}</div>
   <div class="gp-looks" hidden role="group" aria-label="코디 바로가기">${street.map(({label,pieces},i)=>`<button type="button" data-fit-jump="${i}"><img alt="" src="${item(pieces[0][0])}" referrerpolicy="no-referrer" onerror="this.hidden=true">${label}</button>`).join('')}</div>
   <section class="lr-group gp-collection"><h2>내 옷장에서 따라 입기</h2><p>의상 도감에서 색과 모양이 비슷한 품목을 골랐어요. 매장별 재고와 겹쳐 입을 수 있는 품목은 게임에서 확인하세요.</p>${streetPanels}</section>
   <section class="lr-group"><h2>안경과 모자, 헤어까지 맞추려면</h2>
    <div class="lr-links">${link('npc-fabiola-specs','록리지 사각 안경')}${link('npc-dominion-specs','타투숍 안경')}${link('npc-palmer-cowboy','팔머 카우보이 모자')}${link('hair','헤어·잡지')}${link('outfits','의상 해금 공략')}</div></section>
   <section class="lr-group"><h2>루시아 잡지 스타일 ${luciaStyles.length}종</h2>
    <p>사진을 눌러 스타일을 비교해 보세요. 제이슨과 루시아 모두 WAiNK로 잡지를 스캔할 수 있어요. 스캔한 스타일은 루시아로 미용실에 가서 비용을 내고 적용하세요.</p>
    ${stylePanels}
    <p class="lr-note">${link('style-l11','오렌지 네온·보라 캣 아이')}는 오션 비치의 럭스 아르테미스 하이츠에 있어요. 건물 동쪽 엘리베이터로 펜트하우스에 올라가 안쪽 나무 수납장 위를 확인하세요.</p></section>
   <section class="lr-group"><h2>도움이 될 만한 게시물</h2>
    <p><a href="https://www.instagram.com/p/DhD0M3EH7iW/?img_index=7" target="_blank" rel="noopener noreferrer">@hollywoodhadden · 7번째 사진에서 네온 캣 아이 보기 ↗</a></p>
    <p class="lr-note">인스타그램에 AI 콘텐츠로 표시된 게시물이에요. 게임에서 적용한 모습은 위의 <a href="https://www.actugaming.net/emplacement-styles-de-magazine-lucia-gta-6-841288/" rel="noopener noreferrer" target="_blank">ActuGaming 사진</a>으로 비교하세요.</p>
    <div class="lr-links">${streetLinks.map(([user,id,name])=>`<a href="https://www.instagram.com/p/${id}/" target="_blank" rel="noopener noreferrer">${name} · @${user} ↗</a>`).join('')}</div>
    <div class="lr-links"><a href="https://gta6help.com/clothing/" rel="noopener noreferrer" target="_blank">품목 사진 · GTA6 Help ↗</a><a href="https://www.rockstargames.com/VI/media/screenshots" rel="noopener noreferrer" target="_blank">스틸 · Rockstar Games ↗</a></div></section>
   </article>`})
})()
