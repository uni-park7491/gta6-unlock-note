;(()=>{
 'use strict'
 const {points}=D.field.hunting
 const decks=Object.entries(points).filter(([k,p])=>p.group==='bret'&&k!=='fence-010')
 const pin=n=>'hunting-'+String(n).padStart(3,'0')
 const tabs={prices:'판매가',legend:'전설 동물',spots:'사냥터',learn:'사냥법',sell:'브렛 수거',decks:'타겟 덱'}
 const legendTerms='전설 동물 11종 전설의 동물 전설 사냥 전설동물 위치 Legendary Animals'
 const secretRoutes={
  18:{
   text:'크랩섁 연구소 침실 바닥에서 줄이 안 그어진 단어 CLEAVES를 찾아 컴퓨터에 입력하세요. 화면을 닫고 습격을 겪은 뒤 남서쪽으로 이동해 낚시 오두막 남쪽 섬을 살펴보세요. 잡은 뒤 촬영 안내가 뜨면 브렛에게 사진을 보내세요.',
   extra:'연구소 전리품도 챙기려면 뒤뜰 창고의 표본 번호 0036을 두 배로 계산해 금고에 0072를 입력하세요. 안쪽 문서의 0212로 부두 보트 창고를 열 수 있어요.',
   link:()=>map('weapon-spawn-024','보트 창고')
  },
  42:{
   text:'더 스틸 드롭 바 앞 해안에서 가장 큰 섬으로 건너가세요. 남동쪽 풀밭에서 목에 구슬이 걸린 표범을 찾으세요. 덱 13의 표범과 구별하는 표시예요.',
   extra:'짐칸을 비운 차량을 먼저 섬으로 가져가세요. 스노클 차량으로 얕은 물을 건넌 사례가 있지만 깊은 곳에서는 시동이 꺼질 수 있어요. 표범을 실어 브렛 상점 뒤 하역장에 직접 납품하세요.',
   link:()=>map('bar-116','출발지 바')+bret
  }
 }
 const gunName=g=>g==='Mediator'?'메디에이터':g
 const cash=v=>v==null?'미확인':'$'+v.toLocaleString('en-US')
 const value=v=>Array.isArray(v)?v.map(cash).join('<wbr>–<wbr>'):cash(v)
 const maximum=v=>Array.isArray(v)?v[1]:v
 const normalize=s=>s.toLowerCase().replace(/[\s·.-]/g,'')
 const animals=D.hunting.animals.map(([name,en,grade,gun,good,best,area,note,pins,deck,alias],i)=>{
  const places=pins.map(n=>points[pin(n)].name+' '+points[pin(n)].hint)
  const keywords=[name,en,grade,gun,gunName(gun),gun==='Mediator'?'미디에이터':'',area,alias,deck?'타겟 덱 '+deck:'',...places].join(' ')
  const route=secretRoutes[pins[0]]
  const group=route?'비밀 동물':grade==='고유'||pins.includes(51)?'스냅매틱':''
  return {i,name,en,grade,gun,good,best,area,note,pins,deck,keywords,route,group,search:normalize(keywords+' '+note+(group?' '+legendTerms+' '+group:''))}
 })
 const map=(k,label)=>`<button type="button" class="hn-map" data-act="guideMap:map-${k}">${label} <span aria-hidden="true">↗</span></button>`
 const change=(tab,label)=>`<button type="button" data-hn-show="${tab}">${label} ›</button>`
 const bret=map('fence-010','브렛 상점 지도')
 const areaGuide='<a href="#hunt-areas">추천 사냥터 8곳 ›</a>'
 const allMap='<button type="button" data-act="activity:hunting">전체 사냥 지도 ↗</button>'
 const zone=d=>map(decks[d-1][0],'덱 '+d+(d<=12?' 수색 구역':' 목격지'))
 const links=html=>'<div class="hn-links">'+html+'</div>'
 const priceLine=a=>`<span>양호 ${value(a.good)} · 최상 ${value(a.best)}</span>`
 function row(a){
  const {i,name,en,grade,gun,good,best,area,note,pins,deck}=a
  const locations=pins.map((n,j)=>map(pin(n),n<=7?points[pin(n)].name:'목격 지도'+(pins.length>1?' '+(j+1):'')+(n===35?' · 수컷':n===37?' · 암컷':''))).join('')
  return `<details class="hn-row" data-hn-id="${i}">
   <summary><span><strong>${name}</strong><small>${grade} · ${gunName(gun)}${deck?' · 덱 '+deck:''}</small></span>
    <span>${value(good)}</span><b>${value(best)}</b><i aria-hidden="true"></i></summary>
   <div class="hn-detail"><small lang="en">${en}</small><h3>${area}</h3><p>${note}</p>
    ${links(locations+(deck&&deck<=12?zone(deck):'')+change('sell','운반과 수거'))}</div>
  </details>`
 }
 function prices(){
  return `<div class="hn-controls" hidden>
   <div class="hn-input"><input id="hn-q" type="search" aria-label="동물 이름, 지역, 의뢰 번호 검색" placeholder="동물, 지역, 덱 번호 검색" autocapitalize="none" autocomplete="off" spellcheck="false"></div>
   <select id="hn-grade" aria-label="동물 분류"><option value="">모든 분류</option>${['일반','희귀','고유','별도'].map(k=>`<option>${k}</option>`).join('')}</select>
   <select id="hn-gun" aria-label="권장 무기"><option value="">모든 무기</option>${['SM-69','Mediator','W-22'].map(g=>`<option value="${g}">${gunName(g)}</option>`).join('')}</select>
   <select id="hn-sort" aria-label="판매가 정렬"><option value="best">최상 높은순</option><option value="good">양호 높은순</option><option value="name">이름순</option></select>
  </div>
  <p class="hn-sub">이름을 누르면 위치와 찾는 법이 열려요. 가격에 범위가 있으면 조사 카드에서 해당 개체의 값을 확인하세요.</p>
  <div class="hn-label"><span aria-live="polite">사냥감 <b id="hn-total">64</b></span><span>양호</span><span>최상</span></div>
  <div class="hn-rows">${animals.map(row).join('')}</div>
  <div class="hn-empty" hidden>조건에 맞는 사냥감이 없어요. <button type="button" data-hn-reset>필터 초기화</button></div>
  <p class="hn-sub">일반 35종 · 희귀 18종 · 고유 8종. 골프장 악어, 거대 게, 목걸이 표범은 따로 분류했어요. 같은 개체를 타겟 덱과 도감에서 이중으로 계산하지 않아요.</p>`
 }
 const part=(title,body)=>`<section class="hn-part"><h2>${title}</h2>${body}</section>`
 const steps=items=>'<ol class="hn-steps">'+items.map(([h,p])=>`<li><h3>${h}</h3><p>${p}</p></li>`).join('')+'</ol>'
 function legend(){
  const P=window.GuidePhotos
  const cards=group=>'<div class="hn-wild" data-photo-group>'+animals.filter(a=>a.group===group).map(a=>{
   const photo=P?P.image(P.atlas(pin(a.pins[0])),a.name+' · '+a.area):''
   const locations=a.pins.map((n,i)=>map(pin(n),'지도'+(a.pins.length>1?' '+(i+1):''))).join('')
   return `<section>${photo}<h3>${a.name}</h3><small>${a.deck?'덱 '+a.deck+' · ':''}최상 ${value(a.best)}</small><p>${a.area}</p>
    ${a.route?`<p>${a.route.text}</p><p>${a.route.extra}</p>`:''}
    ${links(locations+(a.route?.link()||'')+`<button type="button" data-hn-find="${a.i}">상세 ›</button>`)}</section>`
  }).join('')+'</div>'
  const source=(url,title)=>`<a href="https://${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`
  return part('전설 동물 11종',`<p>커뮤니티에서 전설 동물로 부르는 개체들을 모았어요. 진행 도감의 고유 8종에 골프장 악어와 비밀 동물 2종을 더한 수예요. 11종 모두가 도전 과제에 필요하다고 확인되진 않았어요.</p>
   <h3>브렛의 단서 없이 찾는 2종</h3><p>플레이 기록을 바탕으로 정리한 추천 동선이에요. 지도는 목격 지점을 가리켜요.</p>${cards('비밀 동물')}`)
  +part('브렛의 단서를 따라가는 9종',`<p>사진을 눌러 현장을 확대하세요. 상세에서 수색 요령과 권장 총기를 볼 수 있어요. 덱 14의 코요테와 덱 15의 흰여우는 직접 운반하세요.</p>${cards('스냅매틱')}`)
  +part('참고한 공략',links(
   source('www.instagram.com/p/Dgc2uTYCEdL/','@legacydou · 전설 동물 지도')+
   source('sixsourced.com/activities/snapmatic-animals/','SixSourced · 9종과 비밀 2종')+
   source('www.leonidapedia.wiki/guides/hunting','Leonidapedia · 도감 분류')+
   source('www.videogameschronicle.com/guide/gta-6-giant-karkinos-crab-walkthrough-secret-unique-animal/','VGC · 연구소 퍼즐')+
   source('www.magicgameworld.com/gta-6-gang-panther-frampton-islands/','Magic Game World · 표범 운반')
  ))
 }
 function spots(){
  const routes=[
   ['첫 수입','칼라가강 · 모로 폐콘크리트 공장','물 마시러 나온 흰꼬리사슴 무리를 강 건너에서 먼저 조사하세요. 덱 1에 필요한 암수 한 쌍은 양호로 팔면 합계 $510, 둘 다 최상이면 $885예요. 트렁크를 비우고 가세요.',zone(1)+map(pin(35),'사슴 목격지')],
   ['여러 종을 한 번에','겔혼 들판에서 숲까지','들판의 멧돼지 무리와 흰 수칠면조를 먼저 확인하고, 숲 가장자리에서 검은여우를 찾아보세요. 더 깊은 숲에는 표범 목격 기록도 있어요. 총을 바꾸기 전에 조사 카드부터 보세요.',map(pin(5),'겔혼 사냥터')],
   ['작은 동물 3종','벅스킨 늪 · 펠리컨 밸리','둑과 얕은 물을 번갈아 보세요. 마른 풀 사이의 수수두꺼비, 물가의 뉴트리아, 물속을 가로지르는 나일왕도마뱀을 W-22 하나로 노릴 수 있어요. 덱 3을 진행한다면 문자에 찍힌 구역부터 둘러보세요.',zone(3)+map(pin(1),'펠리컨 밸리')],
   ['무리 속 희귀종','그레이슨 · 모로 숲 가장자리','멧돼지의 등과 옆구리에서 밝은 반점을 찾아보세요. 일반 멧돼지는 최상 $480이지만 점박이는 최상 $2,500이에요. 모로에서는 들판의 검은여우도 확인하세요.',map(pin(6),'그레이슨')+map(pin(7),'모로')+map(pin(93),'점박이 목격지')],
   ['고가 사냥감','웻먼 베이 · 코튼마우스 호수','브렛의 크로커다일 단서를 받았다면 보트로 작은 섬 둘레를 천천히 도세요. 등만 내놓고 있을 수 있어요. 양호 $16,250, 최상 $28,250인 고유 개체인지 조사하고 수거 요청이 가능한지 확인하세요.',map(pin(13),'섬 주변')+map(pin(90),'수중 목격지')],
   ['골프장 단서','리프 링크스 4번 홀','브렛이 골프장을 언급하면 남쪽 그린 옆 연못을 먼저 보세요. 골프장 개체의 최상가는 $25,000이에요. 덱 10의 알비노 앨리게이터는 최상 $3,650으로, 의뢰에 표시된 습지에서 따로 찾으세요.',map(pin(51),'골프장 연못')+zone(10)]
  ]
  return part('어디서 많이 만날 수 있나요?',`<p>무리가 보이거나 가까운 곳에서 여러 종을 찾을 수 있는 동선이에요. 핀은 목격 사례와 수색 구역을 뜻해요. 개체 수와 재출현 시간은 일정하지 않고, 고가 개체는 단서나 선행 의뢰가 필요할 수 있어요.</p>
   ${links(areaGuide+allMap+change('prices','판매가 비교'))}<div class="hn-routes">${routes.map(([tag,h,p,m])=>`<section><small>${tag}</small><h3>${h}</h3><p>${p}</p>${links(m)}</section>`).join('')}</div>`)
 }
 const rifles=[
  ['shrewsbury-sm-69','SM-69','흰꼬리사슴 · 흑곰 · 악어','첫 사냥 의뢰 도중 킬텔리전스 SM-69를 받아요. 덱 1까지 이 총으로 시작하세요.'],
  ['wortham-w-22','W-22','칠면조 · 뉴트리아 · 토끼','덱 1의 암수 사슴을 모두 넘기면 받는 총이에요. 덱 3의 작은 동물 세 종에 모두 맞아요.'],
  ['hawk-little-mediator','메디에이터','여우 · 코요테 · 보브캣','덱 4의 황금여우부터 준비하세요. 빅 샷츠 등 총포상에서 파는 호크 & 리틀 메디에이터예요.']
 ]
 function learn(){
  const P=window.GuidePhotos
  const first=P?P.pair([P.atlas('unique-weapon-085'),'첫 의뢰 · 브렛에게서 총 받기'],[P.guide('outfit-bret-camo'),'타겟 덱 4 보상 · 위장 사냥복']):''
  const models={'shrewsbury-sm-69':'Shrewsbury SM-69','wortham-w-22':'Wortham W-22','hawk-little-mediator':'Hawk & Little Mediator'}
  return part('첫 사냥은 언제 열리나요?',first+`<p>2챕터 <a href="#story-coffee-break">커피 브레이크</a>를 마치고 제이슨 혼자 다닐 때 브렛 보겔의 문자를 확인하세요. 러먹스 카운티 북부 킬텔리전스 상점에서 <a href="#story-veteran-hunted">베테랑 사냥</a>을 시작해요. 첫 사슴을 조사하고 브렛과 돌아오면 의뢰 보수 $500을 받아요. 다음 사냥은 브렛이 보내는 타겟 덱 문자에서 시작해요.</p>${links(bret+change('decks','의뢰 15개 보기'))}`)
  +part('어떤 총을 준비할까요?',`<p>동물별 조사 카드에 표시되는 권장 총기를 먼저 따르세요. 아래 버튼에서 일반 모델의 판매처와 성능을 볼 수 있어요.</p><div class="hn-rifles" data-photo-group>${rifles.map(([key,name,types,text])=>`<section>${P?P.image(P.gun(models[key]),name+' · 일반형','gp-product'):''}<h3>${name}</h3><small>${types}</small><p>${text}</p>${links('<button type="button" data-act="huntGun:'+key+'">무기 도감 ↗</button>')}</section>`).join('')}</div>`)
  +part('최상 등급을 노리는 순서',steps([
   ['차에서 내려 흔적 찾기','목적지 바깥에 차를 세워요. PS5는 L3와 R3, Xbox는 LS와 RS를 동시에 눌러 집중 모드를 켜세요. 흰 흔적에 다가가 추적 안내가 뜨면 △ / Y로 선택하고 노란 흔적을 따라가요.'],
   ['먼저 조사하기','쌍안경이나 조준경으로 동물을 화면 가운데 놓고 R1 / RB를 길게 눌러요. 이름과 권장 무기, 예상 금액을 확인해요. 의뢰가 있으면 성별과 털색까지 대조하세요.'],
   ['한 발로 끝낼 기회 기다리기','권장 총을 들고 풀이나 다른 동물이 가리지 않을 때까지 기다리세요. 집중 모드에서 붉게 표시되는 약점을 조준하세요. 총이 맞지 않거나 여러 번 맞으면 양호로 내려가거나 사냥감이 훼손될 수 있어요.'],
   ['등급과 운반 안내 확인하기','최상(Pristine)과 양호(Good)는 브렛에게 팔 수 있어요. 훼손(Ruined)은 팔 수 없고 의뢰도 채워지지 않아요. 사냥감 곁으로 가서 들기와 사진 촬영 중 어느 안내가 뜨는지 보세요.']
  ])+links(change('sell','브렛에게 파는 법')+'<a href="#aim">조준과 패드 설정 ›</a>'))
 }
 function sell(){
  return part('브렛은 언제 부를 수 있나요?',`<p>「베테랑 사냥」을 마친 뒤 제이슨으로 사냥감 바로 옆에 서세요. 오른쪽 아래에 <strong>Take Photo for Bret</strong>가 뜨면 현장 수거를 요청할 수 있어요. 들기 안내가 뜨면 차에 싣고 직접 가져가세요.</p>${links(bret+change('learn','첫 의뢰와 조작법'))}`)
  +part('큰 사냥감은 사진으로 수거 요청',steps([
   ['사냥감 옆에서 방향키 ↑','곰이나 큰 악어처럼 들 수 없는 사냥감 옆에서 촬영 안내가 뜨는지 보세요. 안내에 맞춰 방향키 위를 누르면 휴대폰 카메라가 열려요. 별도 DSLR은 필요 없어요.'],
   ['PS5는 R2, Xbox는 RT로 촬영','사냥감이 화면에 들어오게 맞추고 찍으세요. 브렛과의 문자창에 사진이 전송됐는지, 브렛이 가지러 가겠다고 답했는지 확인하세요.'],
   ['수락 답장을 받은 뒤 이동','트럭이 올 때까지 지켜볼 필요는 없어요. 현장을 조금 벗어나 BuckMe에 판매 대금이 들어왔는지 확인하세요.'],
   ['다음 수거는 가공 완료 문자가 온 뒤','브렛은 큰 사냥감을 한 번에 하나씩 처리해요. 입금 직후에도 다음 요청이 막힐 수 있어요. 가공을 끝내 수거할 수 있다는 문자가 올 때까지는 직접 운반할 동물을 찾으세요.']
  ]))
  +part('들 수 있으면 매장 뒤로 운반',steps([
   ['짐칸에 싣기','차를 가까이 대고 트렁크를 여세요. 사냥감 옆에서 △ / Y로 들고 차 뒤로 가서 싣기 안내가 뜰 때 □ / X를 누르세요. 차종과 짐에 따라 남은 공간이 달라요.'],
   ['HUNTER DROP OFF 찾기','브렛 상점 뒤편의 붉은 문 앞 하역 구역에 주차하세요. 먼저 판매 알림을 확인하고, 남은 사냥감이 있으면 한 마리를 들고 안으로 들어가 납품해 보세요.'],
   ['판매와 의뢰를 따로 확인','트렁크에 남은 사냥감과 입금 내역을 대조하세요. 덱을 진행 중이라면 목표도 체크됐는지 보세요. 덱 14의 코요테와 덱 15의 흰여우도 직접 가져와야 해요.']
  ])+links(bret))
  +part('촬영 버튼이 안 뜬다면',`<p>제이슨 단독 상태와 첫 의뢰 완료 여부, 사냥감 등급을 확인하세요. 들기 안내가 뜨면 직접 납품할 수 있어요. 큰 동물인데도 촬영이 막혀 있다면 직전 사진에 대한 수락 답장, 입금, 가공 완료 문자를 차례로 확인하세요. 수거 대기 시간은 고정된 분 단위로 안내하기 어려워요.</p>`)
 }
 function missions(){
  return part('브렛의 타겟 덱 15개',`<p>문자로 받은 목표를 양호 이상으로 모두 넘기면 다음 의뢰가 와요. 1~12번 지도는 수색 구역의 예시예요. 게임 내 활동 메뉴의 타겟 덱에서 보라색으로 표시된 본인 구역을 먼저 확인하세요. 13~15번은 지정 개체를 찾으세요.</p>
  ${links(bret+'<a href="#outfit-bret-camo">위장 사냥복 ›</a><a href="#car-all-terrain-2">브렛의 레블 ›</a>')}
  <div class="hn-decks">${decks.map(([key,p],i)=>`<section><small>${p.hint}</small><h3>${p.name}</h3><p>${p.note}</p>
   ${animals.filter(a=>a.deck===i+1).map(a=>`<button type="button" data-hn-find="${a.i}"><span>${a.name} · ${gunName(a.gun)}</span><b>최상 ${cash(maximum(a.best))} ›</b></button>`).join('')}
   ${links(zone(i+1))}</section>`).join('')}</div>`)
 }
 const photo='photos/hunt-bear.jpg'
 const book=window.HuntGuide={
  id:'hunt-guide',path:'/guide/hunting',title:'GTA6 사냥 공략 · 동물별 판매가와 브렛 수거',
  description:'사냥감 64개 항목의 양호·최상 가격, 사냥터와 권장 총기를 비교하고 제이슨의 첫 사냥, 브렛 사진 수거와 타겟 덱 15개를 확인하세요.',
  keywords:legendTerms+' 비밀 동물 크랩섁 CLEAVES 사냥꾼 사냥법 사냥터 동물 도감 사냥감 가격표 돈 버는 법 돈벌이 고액 출몰 위치 잡는법 판매 납품 사체 사냥총 총기 추천 브렐 브랫 브렛 보겔 호출 부르는 법 가공 픽업 사진 수거 킬텔리전스 스냅매틱 Snapmatic Bret Vogel hunting target deck '+animals.map(a=>a.keywords).join(' '),
  html:`<article class="learn hn-page">
   <div class="hn-hero"><div class="hn-intro"><small>스토리 모드　/　제이슨</small><h1>사냥 가이드</h1>
   <p>도감 61종 · 특별 개체 3종 · 타겟 덱 15개</p>${links(change('learn','처음 사냥한다면')+areaGuide+allMap)}</div>
   <a class="lr-capture" href="${photo}" target="_blank" rel="noopener noreferrer" aria-label="숲속 곰 사냥 현장 사진 원본 보기 (새 탭)">
    <img src="${photo}" width="1280" height="720" alt="숲속에서 사냥한 곰 옆에 있는 두 인물"><span>원본 보기 ↗</span>
   </a></div>
   <nav class="hn-tabs" aria-label="사냥 가이드" hidden>${Object.entries(tabs).map(([id,t])=>`<button type="button" data-hn-tab="${id}">${t}</button>`).join('')}</nav>
   ${Object.entries({prices,legend,spots,learn,sell,decks:missions}).map(([id,render])=>`<section data-hn-panel="${id}" aria-label="${tabs[id]}">${render()}</section>`).join('')}
   <aside class="ci-join-note"><h2><a href="#join">사냥터가 궁금하면 채팅방에 물어보세요 ›</a></h2>${window.CommunityLinks.html(true)}</aside>
  </article>`
 }
 const byPin=new Map()
 for(const a of animals)for(const n of a.pins){
  if(!byPin.has(pin(n)))byPin.set(pin(n),[])
  byPin.get(pin(n)).push(a)
 }
 book.pinTags=k=>(byPin.get(k)||[]).map(a=>[a.name,a.en,gunName(a.gun),a.gun,maximum(a.best),a.group?'전설 동물 '+a.group:''].join(' ')).join(' ')
 book.pinHTML=k=>{
  const matches=byPin.get(k)||[]
  const list=matches.map(a=>`<button type="button" data-act="huntAnimal:${a.i}"><b>${a.name} · ${gunName(a.gun)} ›</b>${priceLine(a)}</button>`).join('')
  return `<div class="hn-pin">${list}${links('<button type="button" data-act="read:hunt-guide">동물별 판매가 ›</button><button type="button" data-act="huntTab:sell">브렛 수거 요청 ›</button>')}</div>`
 }
 book.mount=(root,api)=>{
  const page=root.querySelector('.hn-page'),{S}=api
  const one=s=>page.querySelector(s),all=s=>Array.from(page.querySelectorAll(s))
  const [search,grade,gun,sort]=['q','grade','gun','sort'].map(k=>one('#hn-'+k))
  const rows=all('.hn-row'),nav=one('.hn-tabs')
  nav.hidden=one('.hn-controls').hidden=false
  function tab(id,move=true){
   S.hnTab=Object.hasOwn(tabs,id)?id:'prices'
   all('[data-hn-panel]').forEach(el=>el.hidden=el.dataset.hnPanel!==S.hnTab)
   all('[data-hn-tab]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.hnTab===S.hnTab)))
   if(move){
    root.scrollTop=0
    api.checkpoint()
   }
  }
  const keywords=()=>search.value.trim().split(/\s+/).map(normalize).filter(Boolean)
  function apply(save=true){
   const words=keywords()
   const deck=search.value.trim().match(/^(?:타겟\s*)?(?:덱\s*)?(1[0-5]|[1-9])(?:번|번?\s*덱)?$/)
   let count=0
   animals.forEach(a=>{
    const show=(!grade.value||grade.value===a.grade)&&(!gun.value||gun.value===a.gun)&&(deck?a.deck===+deck[1]:words.every(w=>a.search.includes(w)))
    rows[a.i].hidden=!show
    if(show)count++
   })
   one('#hn-total').textContent=count
   one('.hn-empty').hidden=!!count
   if(save){
    Object.assign(S,{hnTerm:search.value,hnGrade:grade.value,hnGun:gun.value,hnSort:sort.value})
    api.checkpoint()
   }
  }
  function reorder(){
   const key=sort.value
   const ordered=animals.slice().sort((a,b)=>key==='name'?a.name.localeCompare(b.name,'ko'):maximum(b[key])-maximum(a[key])||a.i-b.i)
   one('.hn-rows').append(...ordered.map(a=>rows[a.i]))
  }
  function find(i){
   const a=animals[i]
   search.value=a?.name||''
   grade.value=gun.value=''
   rows.forEach((row,j)=>row.open=j===i)
   S.hnOpen=a?[i]:[]
   apply()
   tab('prices')
  }
  search.value=S.hnTerm||''
  grade.value=S.hnGrade||''
  gun.value=S.hnGun||''
  sort.value=S.hnSort||'best'
  reorder()
  apply(false)
  tab(S.hnTab,false)
  rows.forEach((row,i)=>{
   row.open=!!S.hnOpen?.includes(i)
   row.ontoggle=()=>{
    if(!page.isConnected||row.open===!!S.hnOpen?.includes(i))return
    S.hnOpen=animals.filter(a=>rows[a.i].open).map(a=>a.i)
    api.checkpoint()
   }
  })
  search.oninput=grade.onchange=gun.onchange=()=>apply()
  sort.onchange=()=>{reorder();apply()}
  page.addEventListener('click',event=>{
   const button=event.target.closest('button')
   if(!button)return
   const {hnShow,hnTab,hnFind,hnReset}=button.dataset
   if(hnShow||hnTab)tab(hnShow||hnTab)
   if(hnFind!==undefined)find(+hnFind)
   if(hnReset!==undefined)find(-1)
  })
 }
})()
