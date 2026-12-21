// The reel is linked, not mirrored. Keep the written guide usable without a login.
;(()=>{
 'use strict'
 const reel='https://www.instagram.com/reel/Dgyf1fLxfHp/'
 const book={
  id:'drift',path:'/tips/drift',title:'GTA6 후토 드리프트 하는 법',
  description:'이니셜 D 스타일의 후토로 원 그리기부터 연속 코너까지 연습해 보세요. PS5와 Xbox의 가속, 브레이크, 역조향 순서와 실패 원인을 정리했어요.',
  keywords:'드리프트 잘하는 방법 드리프트하는법 드리프트잘하는법 레이싱 레이스 자동차 운전 연습 주차장 도넛 하치로쿠 두부차 이니셜디 AE86 핸드브레이크 사이드 카운터 스티어링 drift Futo Initial D'
 }
 const controls=[['가속','R2','RT'],['브레이크','L2','LT'],['핸드브레이크','×','A']]
 const key=i=>'<kbd data-dr-key="'+i+'">'+controls[i][1]+'</kbd>'
 const link=(id,t)=>'<a href="#'+id+'">'+t+' ↗</a>'
 const pin=(id,t)=>'<button type="button" data-dr-pin="map-'+id+'" hidden>'+t+' 지도 ↗</button>'
 const group=(title,body)=>'<section class="lr-group"><h2>'+title+'</h2>'+body+'</section>'
 const trouble=[
  ['차가 한 바퀴 돌아 버려요','가속을 조금 풀고 뒤가 흐르기 시작할 때 더 일찍 반대로 조향하세요. 스틱을 끝까지 꺾어 두지 말고 차가 돌아가는 속도를 보며 조금씩 되돌리세요.'],
  ['뒷바퀴가 금방 붙고 차가 똑바로 가요','차가 펴지기 직전에 가속을 약간 더 눌러 보세요. 스틱을 반대 방향으로 너무 오래 밀고 있으면 중립 쪽으로 조금 되돌리세요.'],
  ['차가 코너 바깥으로 밀려요','커브에 들어가기 전 직선에서 더 일찍 속도를 줄여 보세요. 앞바퀴가 방향을 바꾸기 전에 가속부터 세게 하면 원하는 선을 놓치기 쉬워요.'],
  ['핸드브레이크를 쓰면 차가 멈춰요','뒷바퀴가 잠긴 채 속도를 잃는 경우예요. 넓은 커브에서는 빼고, 좁은 코너에서만 누른 직후 바로 떼 보세요.']
 ]
 const linkFuto=link('ride-karin-futo','후토 위치와 투톤 꾸미기')
 const sequence=[
  ['01','넓은 주차장에서 원 그리기','00:05','주차선을 기준으로 큰 원 하나를 정하세요. 왼쪽 스틱을 한쪽으로 기울인 채 저속으로 돌다가 '+key(0)+'를 점차 더 눌러요. 차 뒤가 원 바깥으로 밀리기 시작하는 순간을 익히세요.'],
  ['02','뒤가 흐르면 반대로 조향하기','00:15','처음 꺾은 쪽과 반대로 왼쪽 스틱을 살짝 밀어요. 이 동작을 카운터 스티어링이라고 해요. 차가 더 돌지 않고 옆으로 흐르기 시작하면 스틱을 조금씩 중립으로 되돌리세요.'],
  ['03','가속으로 각도 유지하기','00:21','차가 더 돌려고 하면 '+key(0)+'를 조금 풀고, 너무 일찍 똑바로 서면 다시 조금 눌러요. 크게 꺾기보다 주차선과 차 사이의 거리를 일정하게 유지해 보세요.'],
  ['04','원을 이어 8자 그리기','00:52','한쪽 원을 안정적으로 돌 수 있으면 가속을 살짝 줄이고 차가 펴질 때 반대편 원으로 들어가세요. 이번에는 반대쪽으로 뒤가 흐르니 스틱 방향도 바꿔 주세요.'],
  ['05','레이스 코너에 적용하기','00:58','커브 직전에 '+key(1)+'로 잠깐 감속하고 진입 방향으로 꺾으세요. 좁은 코너에서 더 꺾어야 할 때만 핸드브레이크 '+key(2)+' 버튼을 짧게 눌렀다 떼세요. 출구가 보이면 바퀴를 펴고 다시 가속하세요.']
 ]
 const cue=(side)=>side==='left'?'왼쪽 코너':'오른쪽 코너'
 const example=side=>{
  const l=side==='left',a=l?'왼쪽':'오른쪽',b=l?'오른쪽':'왼쪽'
  return '<div><b>'+(l?'←':'→')+'</b>스틱을 '+a+'으로</div><div><b>'+(l?'↗':'↖')+'</b>뒷부분이 '+b+'으로</div><div><b>'+(l?'→':'←')+'</b>스틱을 '+b+'으로 살짝</div>'
 }
 book.html='<article class="learn dr-page">'+
  '<div class="lr-lead"><span>레이싱　/　운전 꿀팁</span><h1>후토로 드리프트 하는 법</h1><p>먼저 주차장에서 일정한 크기의 원을 그려 보세요. 뒷바퀴가 미끄러지면 스틱으로 방향을 잡고 가속을 조금씩 조절해 각도를 유지해 보세요.</p></div>'+
  '<div class="dr-reel"><a target="_blank" rel="noopener noreferrer" href="'+reel+'">후토 드리프트 영상 보기 ↗</a><small>Instagram · joyshiftofficial · 1분 22초</small></div>'+
  '<div class="dr-pad"><div class="dr-top"><b>기본 조작</b><div class="rd-switch" role="group" aria-label="컨트롤러 선택" hidden><button data-pad="ps" aria-pressed="true">PS5</button><button data-pad="xbox" aria-pressed="false">Xbox</button></div></div>'+
  '<div class="dr-keys">'+controls.map(([t,p,x],i)=>'<div>'+key(i)+'<small> / '+x+'</small><span>'+t+'</span></div>').join('')+'</div><p>조향은 왼쪽 스틱을 써요. 버튼 배치를 바꿨다면 게임 설정에서 차량 조작을 확인하세요.</p></div>'+
  group('먼저 차와 장소 고르기','<p>영상에서 추천하는 차는 출력이 낮은 후륜구동 후토예요. 먼저 지금 가진 후토로 연습해 보세요. 흰색과 검은색 투톤은 이니셜 D 느낌을 내는 외형 선택이에요.</p>'+
   '<div class="dr-links">'+linkFuto+link('screen-cars','작품 속 유명 차량')+'</div>'+
   '<p>영상 초반처럼 게임 속 넓은 주차장에서 시작하세요. 에버그린 쇼핑몰의 빈 주차 구역이나 겔혼 드래그웨이 관중석 뒤 공터를 추천해요. 지도는 근처 건물 기준이에요.</p>'+
   '<div class="dr-links">'+pin('landmark-013','에버그린 쇼핑몰')+pin('vehicle-mod-shop-004','겔혼 위슬러 모터스포츠')+'</div>')+
  group('주차장에서 코너까지','<p class="dr-caption">오른쪽 시간은 원본 영상에서 해당 설명이 나오는 구간이에요. 8자 주행은 방향 전환을 익히기 위한 연습 예시예요.</p>'+
   '<ol class="dr-stages">'+sequence.map(([n,name,time,text],i)=>'<li><div class="dr-title"><span>'+n+'</span><h3>'+name+'</h3><time>'+time+'</time></div><p>'+text+'</p>'+
    (i===1?'<div class="dr-turn"><div class="rd-switch" role="group" aria-label="커브 방향 선택" hidden>'+['left','right'].map(d=>'<button data-turn="'+d+'" aria-pressed="'+(d==='left')+'">'+cue(d)+'</button>').join('')+'</div><div class="dr-example" aria-live="polite">'+example('left')+'</div></div>':'')+'</li>').join('')+'</ol>'+
   '<p class="lr-note">기록을 줄이는 경주라면 같은 코너를 미끄러지지 않고 돌아 보세요. 코너를 빠져나온 뒤의 속도와 구간 기록을 비교하면 어느 쪽이 유리한지 알 수 있어요.</p><div class="dr-links">'+link('racing','레이싱 코스 모음')+link('racing-street','도심 자동차 경주')+'</div>')+
  group('어디에서 막혔나요?',trouble.map(([q,a])=>'<details><summary>'+q+'</summary><div class="lr-body"><p>'+a+'</p></div></details>').join(''))+
  group('원할 때만 드리프트 튜닝하기','<p>후토를 계속 탈 계획이라면 등록 상태부터 확인하세요. 바이스 오토 커스텀에서 <strong>Pro Builds → Wheel Kits → Drift Setup</strong>을 찾아보세요. 차종과 매장에 따라 메뉴가 다를 수 있어요. 구매 전 내 차에 뜨는 가격을 확인하세요.</p>'+
   '<p>장착 전후에 같은 주차선에서 한 바퀴씩 돌아 보세요. 한 번에 여러 부품을 바꾸면 어느 부품 때문에 느낌이 달라졌는지 알기 어려워요. 영상 속 차량의 세부 부품은 확인되지 않았어요.</p>'+
   '<div class="dr-links">'+pin('vehicle-mod-shop-009','바이스 오토 커스텀')+link('car-street-racer-5','드리프터 엘레지 위치')+link('tips','꿀팁 모음')+'</div>')+'</article>'
 book.mount=(root,api)=>{
  const page=root.querySelector('.dr-page')
  const {S}=api
  page.querySelectorAll('.rd-switch,[data-dr-pin]').forEach(el=>el.hidden=false)
  page.querySelectorAll('.dr-keys small').forEach(el=>el.hidden=true)
  function update(){
   const pad=S.drPad==='xbox'?'xbox':'ps',turn=S.drTurn==='right'?'right':'left'
   page.querySelectorAll('[data-dr-key]').forEach(el=>el.textContent=controls[el.dataset.drKey][pad==='ps'?1:2])
   page.querySelectorAll('[data-pad]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.pad===pad))
   page.querySelectorAll('[data-turn]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.turn===turn))
   page.querySelector('.dr-example').innerHTML=example(turn)
  }
  page.onclick=ev=>{
   const el=ev.target.closest('button')
   if(!el)return
   if(el.dataset.drPin)return api.openMap(el.dataset.drPin)
   if(el.dataset.pad)S.drPad=el.dataset.pad
   else if(el.dataset.turn)S.drTurn=el.dataset.turn
   else return
   update();api.checkpoint()
  }
  update()
 }
 window.DriftGuide=book
})()
