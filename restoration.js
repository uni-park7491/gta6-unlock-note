// Public vehicle guide IDs are shared with the map, prices, bookmarks and static renderer.
;(()=>{
 'use strict'
 const P=window.GuidePhotos
 const dpj='https://www.youtube.com/watch?v=IunBm6IVAwM'
 const source='https://gta6cheatshq.com/news/gta-6-barn-find-cars-slamvan-revenant-gauntlet-vamos'
 const hermes='ride-albany-hermes-50'
 const states={all:'전체',owned:'등록 사례',reported:'등록 제보',seen:'복원 확인'}
 const cars=[
  {id:hermes,name:'알바니 ’50 헤르메스',state:'seen',area:'햄릿 · 분 스피드웨이 남동쪽 폐차장',mapLabel:'경주장 남쪽 공터',
   method:'갈고리로 내리고 집게로 싣기',cost:'회색 차량 수리 $1,585',
   text:'입구를 가로지르는 노란 컨테이너 위를 보세요. 파란 차를 크레인 갈고리로 밀어 내리고, 굴착기 집게를 차체 중앙에 맞춰 트레일러에 실어요. 매번 같은 자리에 나오는지는 확인되지 않았어요.',
   proof:'파란 차는 복원 후 주행까지, 경주장 남쪽 트레일러에 실린 회색 차는 수리비 결제까지 확인했어요. 두 차 모두 등록 여부는 미확인이에요.',
   photos:[[P.guide(hermes,2),'발견 · 노란 컨테이너 위'],[P.guide(hermes,4),'운반 · 굴착기 집게'],[P.guide(hermes),'복원 후 · 주행'] ]},
  {id:'car-ripped-shredded-10',name:'마사의 바모스',state:'owned',area:'보난자 · 록리지 로드 샛길 끝 헛간',
   method:'시동 확인 후 견인',cost:'수리비는 입고 후 확인',
   text:'옆문으로 들어가 녹슨 초록색 차를 찾으세요. 시동이 안 걸리면 견인 후 정비소 셔터 앞에서 분리하고 손으로 밀어 넣어요.',
   proof:'복원 후 루시아 소유의 ’74 바모스로 표시돼요.',pair:['marthas-vamos-in-the-shed','marthas-vamos-restored']},
  {id:'car-ripped-shredded-11',name:'레버넌트 건틀렛',state:'owned',area:'앰브로시아 서쪽 · 빨간 헛간',
   method:'직접 운전',cost:'외관 복원 별도',
   text:'파란 드럼통 옆으로 들어가 칸막이를 넘으세요. 높은 뒷날개가 달린 주황색 차를 몰고 포트 겔혼의 모제스에게 가세요.',
   proof:'등록 후 ’69 건틀렛 커스텀으로 이름이 바뀌어요.',pair:['revenant-gauntlet-rusty-capri-classic','revenant-gauntlet-restored']},
  {id:'car-driveshaft-famous-7',name:'드라이브샤프트 건틀렛',state:'owned',area:'그레이슨 · 목조 주택 뒤 차고',
   method:'직접 운전',cost:'수리비는 입고 후 확인',
   text:'하늘색 차체와 노란 줄, 보닛 위 과급기를 확인하세요. 그레이슨에서 수리한 뒤 포트 겔혼의 왓킨스 오토 파츠에서 등록하세요.',
   proof:'검은색으로 재도색한 뒤 등록해 보관한 사례가 있어요.',
   photos:[['https://gtaculture.com/media/wiki/gta-6-doms-charger-rusty-20261125.jpg','복원 전 · 하늘색 차체와 노란 줄']],credit:['GTA Culture','https://gtaculture.com/guides/gta-6-dom-toretto-charger']},
  {id:'car-retro-11',name:'우블리에트 코켓',state:'owned',area:'라 펄 · 리카르도 타이어 옆 주차장',
   method:'3챕터 절단기',cost:'차체 복원 $200 사례',
   text:'건물 동쪽 벽의 노란 SCOOP 컨테이너를 열어요. 일반 추적기가 달린 차라 델 리오 대로의 페이 앤 스프레이로 직접 몰고 가세요.',
   proof:'등록하면 차주 이름이 붙어요. 녹은 카프리 클래식에서 제거해요.',
   photos:[[P.atlas('scoop-container-103'),'흰색 코켓과 열린 컨테이너']]},
  {id:'ride-annis-90-elegy',name:'아니스 ’90 엘레지',state:'owned',area:'바이스 시티 · 션터스 뒤 부품 선반',pin:'vehicle-spawn-162',
   method:'직접 운전 또는 트레일러',cost:'수리 견적 $640 · $915 · $1,075',
   text:'파란 간판 옆 흰 철문으로 들어가 왼쪽 나무 아래를 보세요. 시동이 걸리면 바로 몰고, 움직이지 않으면 트레일러에 실어 워싱턴 비치 페이 앤 스프레이로 옮기세요.',
   proof:'수리 전에 등록한 사례가 있어요. 등록 옆의 체크 표시와 차 이름에 붙은 캐릭터 이름을 확인하세요.',
   photos:[[P.atlas('vehicle-spawn-162'),'트레일러에 실린 엘레지']]},
  {id:'car-driveshaft-famous-4',name:'드라이브샤프트 밴시',state:'owned',area:'햄릿 폐차장 · 초록 컨테이너 옆',
   method:'잠겼다면 키 클로너',cost:'수리 $145 사례',
   text:'직접 몰거나 트레일러에 실어 웨스트 바이스데일 카운티 페이 앤 스프레이로 가세요. 수리 후에는 주황색 무늬를 살리거나 빨간 바이퍼 스타일로 꾸밀 수 있어요.',
   proof:'수리 후 재도색을 건너뛰고 등록한 사례예요. 밖에서 다시 스캔하면 ‘제이슨의 밴시’와 ‘등록됨’이 떠요.',
   photos:[['https://rarethief.com/wp-content/uploads/2026/12/grand-theft-auto-vi-bravado-driveshaft-banshee.png','햄릿 폐차장의 주황색 밴시']],credit:['Rare Thief','https://rarethief.com/gta-vi-bravado-driveshaft-banshee-location/']},
  {id:'car-retro-5',name:'그래디의 슬램밴',state:'owned',area:'모로 · 그래디 상점 옆 차양 아래',
   method:'잠겼다면 슬림 짐',cost:'도색 복원 $185',
   text:'문에 ‘GRADY’S STORE’라고 적힌 흰색 픽업을 밀포트 페이 앤 스프레이로 몰고 가세요. 상점 글씨를 남기려면 재도색은 건너뛰세요.',
   proof:'제이슨으로 등록하면 차량명이 제이슨의 ’56 슬램밴으로 바뀌어요. 사라진 상점 글씨는 스톡야드 스피드숍에서 복원할 수 있어요.',
   photos:[[P.guide('car-retro-5',0),'그래디 상점 로고가 있는 흰색 픽업'],[P.guide('car-retro-5',1),'모로 · 그래디 상점 옆 차양']]},
  {id:'ride-albany-primo-cart',name:'쇼핑카트 프리모',state:'reported',area:'포트 겔혼 북쪽 · 급수탑 옆 자갈 공터',
   method:'직접 운전 사례',cost:'스캔 등록비 $2,250 · 판매 가치 $300',
   text:'급수탑과 해변 사이 창고 옆에서 엔진이 드러난 연두색 세단을 찾으세요. 운전이 가능하면 직접 정비소로 옮기세요.',
   proof:'등록했다는 제보가 있어요. 정비소 결제 화면과 재접속 후 지붕의 카트가 남는지는 확인되지 않았어요.',
   photos:[[P.guide('ride-albany-primo-cart'),'급수탑 인근 · 지붕의 붉은 카트']],credit:['Open GTA 6 Map · CC BY 4.0','https://fbritoferreira.github.io/gta6/']},
  {id:'ride-imponte-77-phoenix',name:'임폰테 ’77 피닉스',state:'reported',area:'포트 겔혼 · 배스천 스트리트 해변 주택',pin:'standout-vehicle-099',
   method:'재도색 전 별도 저장',cost:'차체·보닛 복원 $275 사례',
   text:'라 카스카라 모텔 남쪽 해변 주택 아래에서 금빛 불새가 그려진 차를 찾으세요. 따로 저장하고 위슬러 모터스포츠에서 보닛 잠금장치를 바꿔 보세요.',
   proof:'등록했다는 제보가 있어요. 등록 도중 재도색을 요구하면 금빛 불새 무늬가 사라질 수 있어요.',
   photos:[[P.atlas('standout-vehicle-099'),'해변 주택 아래의 불새 무늬 피닉스']]},
  {id:'ride-bravado-youga-74',name:'브라바도 ’74 유가',state:'seen',area:'햄릿 · 분 스피드웨이 맞은편 폐차장',pin:'standout-vehicle-284',mapLabel:'햄릿 폐차장',
   method:'평판 트레일러',cost:'복원비 미확인',
   text:'화물 컨테이너와 노란 통학버스 주변을 살펴보세요. 녹슨 흰색 밴을 평판 트레일러에 실어 카프리 클래식에서 복원한 사례가 있어요.',
   proof:'영상 제작자는 보유한 차고에 넣을 수 있다고 답했어요. 등록비 결제는 확인되지 않았어요.',
   credit:['EverythingGaming · CC BY','https://www.youtube.com/watch?v=tgzUIkcU6Ws'],
   photos:[['https://i.ytimg.com/vi/tgzUIkcU6Ws/maxresdefault.jpg','트레일러 위의 유가 · EverythingGaming 영상 표지']]}
 ]
 const clips=[
  [hermes,'@orignal_456','헤르메스 · 크레인 0:11, 집게 0:23, 주행 0:39','https://www.instagram.com/reel/DhRTqcsg0p6/'],
  [hermes,'OLEPixels','회색 헤르메스 · 6:51부터 수리비 결제','https://www.youtube.com/watch?v=kNC2OrryWUk&amp;t=411s'],
  ['ride-annis-90-elegy','@_painx_06','엘레지 · 경사판에 올리고 정비소 앞에서 내리기','https://www.instagram.com/reel/DgVAiARhLv6/'],
  ['ride-annis-90-elegy','Camodo Gaming','엘레지 · 12:39부터 수리 전 등록','https://www.youtube.com/watch?v=Y1lbIEgFf5o&amp;t=759s'],
  ['car-retro-5','Camodo Gaming','그래디의 슬램밴 · 12:57부터 밀포트에서 등록','https://www.youtube.com/watch?v=vd6vpQ4sk1o&amp;t=777s'],
  ['car-driveshaft-famous-4','@raglarak','밴시 · 0:06 트레일러 적재, 0:16 유로폼, 0:22 빨간 바이퍼 스타일','https://www.instagram.com/reel/DgsYnmijyCp/'],
  ['car-driveshaft-famous-4','GameRiot','드라이브샤프트 밴시 · 5:10부터 등록과 소유권 확인','https://www.youtube.com/watch?v=wXkJxCwIcX8&amp;t=310s'],
  ['ride-imponte-77-phoenix','Martin Square’s Custom Show','피닉스 · 1:20부터 불새 무늬 보닛 복원','https://www.youtube.com/watch?v=pOxx6UEqJeM&amp;t=80s'],
  ['car-ripped-shredded-11','Koes','레버넌트 건틀렛 · 3:50부터 소유권 등록','https://www.youtube.com/watch?v=vMTXaE6imLA&amp;t=230s'],
  ['car-retro-11','ChazSG','우블리에트 코켓 · 컨테이너 개봉부터 차체 복원까지','https://www.youtube.com/watch?v=FDy2NkkwIZw'],
  ['ride-bravado-youga-74','EverythingGaming','유가 · 트레일러 운반과 카프리 클래식 복원','https://www.youtube.com/watch?v=tgzUIkcU6Ws']
 ]
 const chapters={'car-ripped-shredded-11':[119,'레버넌트 건틀렛'],'car-ripped-shredded-10':[209,'바모스'],'car-driveshaft-famous-4':[287,'밴시'],'car-driveshaft-famous-7':[368,'드라이브샤프트 건틀렛'],'car-retro-11':[439,'코켓']}
 const link=(id,text)=>'<a href="#'+id+'">'+text+' ↗</a>'
 const external=(url,text)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+text+' ↗</a>'
 const credits='플레이 화면 '+external(dpj,'DPJ')+' · '+external('https://www.youtube.com/t/creative_commons','CC BY')+'  /  캡처 '+external(source,'GTA 6 Cheats HQ')
 const movie=([,by,label,url])=>'<div class="dr-reel"><div><strong>'+by+'</strong><small>'+label+'</small></div>'+external(url,'영상 보기')+'</div>'
 function videoFor(id,additional=false){
  const primary=additional&&D.guides.find(g=>g.id===id)?.reel
  const videos=clips.filter(c=>c[0]===id&&(!primary||!c[3].includes('/reel/'+primary+'/'))).map(movie).join(''),ch=chapters[id]
  if(!videos&&!ch)return ''
  const segment=ch?movie([id,'DPJ',ch[1]+' 복원 구간',dpj+'&amp;t='+ch[0]+'s']):''
  const credit=cars.find(c=>c.id===id)?.pair?'<p class="rs-credit">'+credits+'</p>':''
  return (additional?'':'<h3>도움이 될 만한 영상</h3>')+videos+segment+credit
 }
 function card(c){
  const shots=c.pair?c.pair.map((f,i)=>['photos/'+f+'.jpg',i?'복원 예시':'복원 전']):c.photos
  const price=window.VEHICLE_PRICES[c.id]?.registration
  const fee=c.id==='ride-albany-primo-cart'?'등록 결제 미확인':c.state==='seen'?'등록 미확인':c.state==='owned'&&Number.isFinite(price)?'등록비 $'+price.toLocaleString('en-US'):'등록비 미확인'
  const featured=c.id===hermes
  const gallery=shots.map(([src,cap])=>'<figure>'+P.image(src,c.name+' · '+cap)+'<figcaption>'+cap+'</figcaption></figure>').join('')
  const label=c.credit?external(c.credit[1],c.credit[0]):c.pair?'DPJ · CC BY':featured?'@orignal_456':''
  return `<section class="rs-car${featured?' rs-hero':''}" data-restore="${c.id}" data-status="${c.state}">
   <div class="rs-shots" data-photo-group>${gallery}</div>
   <div class="rs-content">
    <div class="rs-meta"><strong>${states[c.state]}</strong>${c.method}<small>${label}</small></div>
    <h2>${c.name}</h2><p class="rs-area">${c.area}</p>
    <p>${c.text}</p><p class="rs-proof">${c.proof}</p>
    <div class="rs-cost"><b>${fee}</b>${c.cost}</div>
    <div class="rs-actions">${link(c.id,featured?'사진 6장과 복원 순서':'복원 공략')}<button hidden type="button" data-rs-map="${c.id}">${c.mapLabel||'발견 위치'} 지도 ↗</button></div>
   </div>
  </section>`
 }
 const related=new Set([...cars.map(c=>c.id),'box-103','car-wyman-start','car-wyman-final'])
 const sources=[
  ['쇼핑카트 프리모 · 급수탑 옆 차량의 스캔','https://gtaafterdark.com/guides/vehicle-spawn-182/'],
  ['쇼핑카트 프리모 · GTACars 등록 제보','https://www.reddit.com/r/GTACars/comments/1ywpk6i/post_your_unique_car_findings_no_standouts/'],
  ['헤르메스 트레일러 차량의 등록 안내 · 결제 장면 미확인','https://www.youtube.com/watch?v=R02EEHPbTaU&amp;t=38s'],
  ['헤르메스 복원 위치','https://thegametap.com/gta-6-albany-50-hermes-doc-hudson-location/'],
  ['바모스 스캔',source],
  ['레버넌트 건틀렛 등록','https://leonidamotorclub.com/gta-6/cars/revenant-gauntlet/'],
  ['드라이브샤프트 건틀렛 복원','https://mapheist.com/en/case/veh-driveshaft-gauntlet/'],
  ['코켓 등록과 차체 복원','https://playermanual.com/news/gta-6-oubliette-coquette-64-la-perle-scoop-container/'],
  ['엘레지 입고 견적','https://xgamestore.com.br/elegy-90-gta-6-localizacao-tunagem/'],
  ['밴시 수리와 등록','https://rarethief.com/gta-vi-bravado-driveshaft-banshee-location/'],
  ['피닉스 복원 제보','https://www.reddit.com/r/GTACars/comments/1y9j3vp/comment/19thj1f313mqo/'],
  ['피닉스 등록 제보','https://www.reddit.com/r/GTA6unmoderated/comments/1y1nfsh/comment/19txg63hz9ajk/'],
  ['유가 차고 보관에 대한 제작자 답변','https://www.youtube.com/watch?v=tgzUIkcU6Ws&amp;lc=UgygdKzFCBc1kswEzqt4AaABAg.Adz50rrT6-2Adz5YZd3-CE'],
  ['유가 견인 과정','https://gta6.wxza.net/map/secret-spots/bravado-youga-abandoned-van/']
 ]
 const book={id:'restoration',path:'/vehicles/restoration',title:'GTA6 폐차·방치 차량 복원',cars,related,videoFor,
  description:'헤르메스, 바모스, 건틀렛 등 버려진 차 11대의 발견 위치, 운반법, 수리비와 개인 차량 등록 사례를 사진과 함께 확인하세요.',
  keywords:'이동수단 폐차장 폐차복원 방치차량 버려진차 강가의 부가티 디보 500만 달러 침수차 스랙스 고장차 헛간 견인차 견인 수리 등록비 크레인 닥 허드슨 와이먼 트레일러 복구 수리해서 내 차 '+cars.map(c=>c.name).join(' ')}
 const tabs=Object.entries(states).map(([k,label])=>'<button type="button" data-rs-filter="'+k+'" aria-controls="rs-cars">'+label+' <b>'+cars.filter(c=>k==='all'||c.state===k).length+'</b></button>').join('')
 const times=Object.values(chapters).map(([seconds,title])=>external(dpj+'&amp;t='+seconds+'s',Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+' '+title)).join('')
 const wyman=[['트랜스그레서',3],['리아타',3],['맘바 GT',4],['레이놀즈 키트카',5]]
 let stop=0
 const restored=['car-wyman-axanthic','car-wyman-survivor','car-wyman-endurance','car-wyman-revival']
 const checklist=wyman.map(([name,count],j)=>'<div><b>'+link(restored[j],name)+'</b>'+Array.from({length:count},(_,i)=>link('car-wyman-'+String(++stop).padStart(2,'0'),(i+1)+'번')).join('')+'</div>').join('')
 book.html=`<article class="learn rs-page">
  <div class="lr-lead"><span>${link('vehicles','이동수단')}</span><h1>폐차·방치 차량 복원</h1>
   <p>내 차로 등록한 사례가 있는 <b>7대</b>부터 살펴보세요. 피닉스와 쇼핑카트 프리모는 <b>등록 제보</b>가 있고, 헤르메스와 유가는 <b>복원</b>까지만 확인됐어요.</p>
   <div class="rs-links">${link('towing','견인·입고 방법')}${link('g-moses','첫 등록과 차고')}${link('g-advanced-tracker','고급 추적기 해제')}</div>
  </div>
  <div class="rs-tabs" hidden role="group" aria-label="차량 복원 확인 범위">${tabs}</div>
  <div id="rs-cars">${cars.map(card).join('')}</div>
  <p class="rs-credit">레버넌트 건틀렛·바모스의 복원 전후 사진은 ${credits}</p>
  <details class="rs-sources"><summary>차량별 참고 자료와 등록 근거</summary>${sources.map(([label,url])=>external(url,label)).join('')}</details>
  <section class="lr-group"><h2>강가의 ‘500만 달러 부가티’도 내 차로 만들 수 있나요?</h2>
   <p>물가의 흰 차와 정비소 장면만으로는 발견 위치와 차량 이름, 등록 성공 여부를 확인하기 어려워요. 영상의 500만 달러는 게임 내 판매가로 확인되지 않았어요.</p>
   <p>부가티 디보를 닮은 차를 찾는다면 햄릿의 분 스피드웨이 남쪽 공터부터 둘러보세요. 운반 트레일러에 실린 차를 WAiNK로 스캔하면 스랙스인지 알 수 있어요.</p>
   <div class="rs-links">${link('ride-truffade-thrax','스랙스 발견 위치')}${link('car-ultra-luxe-2','앤드루 노드의 스랙스')}</div>
  </section>
  <section class="lr-group"><h2>와이먼에게 복원을 맡기는 방법</h2>
   <p>얼티밋 에디션의 별도 의뢰예요. 2챕터 ‘스릴빌리’ 이후 ${link('car-wyman-start','와이먼의 연락')}을 받으면 차종별로 폐차를 스캔하세요. 직접 끌고 갈 필요는 없어요.</p>
   <div class="rs-checks">${checklist}</div>
   <p>차종별로 완성 연락이 오면 카프리 동쪽 폐차장에서 차를 받으세요. 네 차종을 마치면 ${link('car-wyman-final','마지막 제안')}도 확인하세요.</p>
  </section>
  <section class="lr-group"><h2>도움이 될 만한 영상</h2>${clips.map(movie).join('')}
   ${movie(['','@kushrift','물가에서 발견한 차 · 위치와 등록 미확인','https://www.instagram.com/reel/Dg8L7e6CTmz/'])}
   ${movie(['','DPJ','헛간과 폐차장 · 공략에 나온 5대의 복원 구간',dpj])}<div class="rs-links">${times}</div>
  </section></article>`
 book.mount=(root,api)=>{
  const controls=root.querySelector('.rs-tabs')
  const select=key=>{
   controls.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.rsFilter===key))
   root.querySelectorAll('[data-restore]').forEach(el=>el.hidden=key!=='all'&&el.dataset.status!==key)
  }
  controls.hidden=false
  select(Object.hasOwn(states,api.S.restoreFilter)?api.S.restoreFilter:'all')
  controls.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   select(api.S.restoreFilter=b.dataset.rsFilter)
   api.checkpoint()
  })
  root.querySelectorAll('[data-rs-map]').forEach(b=>{
   const c=cars.find(c=>c.id===b.dataset.rsMap)
   if(!api.index.get(c.id)?.hasMap)return
   b.hidden=false
   b.onclick=()=>api.openMap(c.id,c.pin)
  })
 }
 window.RestorationBook=book
})()
