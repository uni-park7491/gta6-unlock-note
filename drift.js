// The written guide and corner diagrams work without an Instagram login.
;(()=>{
 'use strict'
 const P=window.GuidePhotos
 const reels=[
  ['joyshiftofficial','Dgyf1fLxfHp','1분 22초','후토로 방향 바꾸기','후토가 원을 그리다가 반대쪽으로 방향을 바꿀 때, 차가 잠깐 곧게 서는 순간을 눈여겨보세요.'],
  ['wattannajrttv','DhJ4lQiIzEr','56초','주차장 나선 램프 내려가기','41~49초 구간에서 흰 차의 앞과 뒤를 번갈아 보세요. 앞쪽은 안쪽 벽을 따라 돌고, 뒷부분은 바깥으로 미끄러져요.']
 ]
 const reelCards=reels.map(([account,id,duration,title,tip])=>
  '<div class="dr-clip"><h3>'+title+'</h3><p>'+tip+'</p>'+
  '<div class="dr-reel"><div><strong>@'+account+'</strong><small>Instagram · '+duration+'</small></div>'+
  '<a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/reel/'+id+'/" aria-label="@'+account+' 인스타그램 영상 보기 (새 탭)">영상 보기 <span aria-hidden="true">↗</span></a></div></div>'
 ).join('')
 const book={
  id:'drift',path:'/tips/drift',title:'GTA6 후토 드리프트 하는 법',
  description:'언더스티어와 오버스티어를 코너 그림으로 구별하고, 카린 후토로 카운터 스티어링을 연습해 보세요. PS5와 Xbox의 가속, 감속, 핸드브레이크 조작을 단계별로 정리했어요.',
  keywords:'드리프트 잘하는 방법 드리프트하는법 드리프트잘하는법 레이싱 레이스 자동차 운전 연습 주차장 도넛 하치로쿠 두부차 이니셜디 AE86 핸드브레이크 사이드 카운터 스티어링 역조향 언더스티어 오버스티어 언더 스티어 오버 스티어 접지력 앞바퀴 뒷바퀴 스핀 8자 후륜구동 drift Futo Initial D understeer oversteer countersteer'
 }
 const controls=[['가속','R2','RT'],['브레이크','L2','LT'],['핸드브레이크','×','A']]
 const key=i=>'<kbd data-dr-key="'+i+'">'+controls[i][1]+'</kbd>'
 const link=(id,t)=>'<a href="#'+id+'">'+t+' ↗</a>'
 const pin=(id,t)=>'<button type="button" data-dr-pin="map-'+id+'" hidden>'+t+' 지도 ↗</button>'
 const group=(title,body)=>'<section class="lr-group"><h2>'+title+'</h2>'+body+'</section>'
 const trouble=[
  ['핸들을 끝까지 꺾었는데 벽 쪽으로 가요','차 앞이 커브를 따라오지 못하면 언더스티어일 수 있어요. 먼저 가속을 줄이고 스틱을 조금 풀어 앞바퀴가 다시 방향을 잡게 해요. 다음 시도에서는 같은 주차선 한 칸 앞에서 감속해 차이가 있는지 보세요.'],
  ['뒤가 확 돌아서 출발한 곳을 바라봐요','가속으로 뒤가 흐르기 시작한 뒤 회전을 잡지 못하면 차가 빙글 도는 스핀이 생길 수 있어요. 다음 바퀴에는 가속을 덜 누르고, 뒤가 흐르기 시작하자마자 카운터를 주세요. 차가 완전히 옆으로 돌아설 때까지 기다리면 늦어요.'],
  ['차가 옆으로 미끄러지다가 바로 펴져요','다음 시도에는 스틱을 중립으로 조금 더 일찍 되돌려 보세요. 그래도 뒤가 금방 붙으면 차가 펴지기 직전에 가속을 조금 늘려 보세요. 두 가지를 한 번에 바꾸면 어느 쪽이 효과가 있었는지 알기 어려워요.'],
  ['한쪽을 잡았더니 반대쪽으로 튕겨요','뒷바퀴가 다시 접지력을 찾은 뒤에도 카운터를 유지하면 반대로 확 돌 수 있어요. 차 앞이 더는 안쪽으로 돌아가지 않는 순간부터 스틱을 부드럽게 풀어 보세요.'],
  ['핸드브레이크를 쓰면 차가 멈춰요','버튼을 누른 채 코너를 돌면 속도가 크게 줄어요. 먼저 핸드브레이크 없이 돌아 보고, 짧은 코너에서 뒤를 흘릴 때만 한 번 톡 눌렀다 바로 떼세요.']
 ]
 const linkFuto=link('ride-karin-futo','후토 위치와 이니셜 D 커스텀 순서')
 const sequence=[
  ['미끄러지지 않고 한 바퀴 돌기','게임 속 주차장에서 기둥 하나나 주차선 교차점을 원의 중심으로 정하세요. 왼쪽 스틱을 한쪽으로 기울이고 '+key(0)+' 버튼을 가볍게 눌러 큰 원을 그려요. 고른 지점과 차 사이의 간격이 일정해지면 다음 단계로 넘어가세요.'],
  ['뒷바퀴가 흐르는 순간 찾기','스틱을 같은 각도로 두고 '+key(0)+' 버튼을 조금씩 더 눌러요. 차 앞이 원 안쪽으로 더 돌아가면서 뒤가 바깥으로 나오면 오버스티어가 시작된 거예요. 차 전체가 바깥으로 밀리고 앞이 안 돌아가면 가속을 줄여서 처음 원으로 돌아오세요.'],
  ['카운터를 주고 각도 유지하기','뒤가 흐르는 쪽으로 왼쪽 스틱을 살짝 넘기세요. 차 앞이 더 돌아가지 않고 주차선을 따라 옆으로 움직이기 시작하면 스틱을 조금 풀어요. 가속할 때 뒤가 너무 많이 흐르면 '+key(0)+' 버튼을 조금 놓고, 너무 일찍 펴지면 다시 살짝 눌러요.'],
  ['원을 두 개 이어 8자 만들기','첫 원과 나란히 두 번째 원을 정하세요. 두 원이 만나는 지점에서 가속을 살짝 덜고 스틱을 중앙으로 가져와요. 차가 잠깐 곧게 서면 새 원 쪽으로 꺾고, 뒤가 반대쪽으로 흐를 때 카운터 방향도 바꾸세요.'],
  ['레이스 코너에서 빠져나오기','직선에서 '+key(1)+' 버튼으로 미리 감속하고 브레이크를 풀면서 코너 안쪽으로 꺾어요. 좁은 코너에서 뒤를 흘리기 어려우면 가속을 덜고 핸드브레이크 '+key(2)+' 버튼을 짧게 눌렀다 떼세요. 출구와 차 앞이 나란해질 때 스틱을 펴면서 가속을 늘려요.']
 ]

 // Both sketches share a left-hand bend. Mirror just the artwork for a right-hand bend.
 function sketch(under){
  const road='M146 148V119A86 86 0 0 0 60 33H-6'
  const axle=y=>'<g transform="translate(0 '+y+')" fill="'+((y<0)===under?'currentColor':'#777f92')+'"><rect x="-16" y="-7" width="6" height="14" rx="2"/><rect x="10" y="-7" width="6" height="14" rx="2"/></g>'
  return '<figure class="'+(under?'dr-under':'dr-over')+'">'+
   '<svg viewBox="0 0 212 142" aria-hidden="true" focusable="false">'+
   '<g fill="none" stroke-linejoin="round"><path d="'+road+'" stroke="#626978" stroke-width="63"/><path d="'+road+'" stroke="#2e3341" stroke-width="60"/>'+
   '<path d="'+road+'" stroke="#e5e8f3" stroke-dasharray="7 6" stroke-width="2"/><path d="m24 26-8 7 8 7" stroke="#e5e8f3" stroke-width="2.6"/>'+
   '<path d="M113 117A53 53 0 0 0 60 66" stroke="#969cae" stroke-dasharray="7 6" stroke-width="4"/>'+
   '<path d="'+(under?'M146 143Q147 77 141 49':'M146 143Q147 95 136 70')+'" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'+
   '<path d="'+(under?'M160 36l26 -12m-12 -4 12 4-4 12':'M148 69l29 9m-6 -11 6 11-11 6')+'" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></g>'+
   '<g transform="'+(under?'translate(145 59) rotate(-15)':'translate(120 61) rotate(-78)')+'">'+
   '<rect x="-13" y="-25" width="26" height="52" rx="7" fill="#f1f1f5" stroke="#111421" stroke-width="1.5"/>'+
   axle(-15)+axle(15)+'<path d="M-10 -9Q0 -14 10 -9L8 -2H-8ZM-8 10H8L10 16H-10Z" fill="#252a38"/>'+
   '<path d="M-10 -6V13L-7 8V0ZM10 -6V13L7 8V0Z" fill="#484e60"/><path d="M-10 21h6m8 0h6" stroke="#c43d57" stroke-width="3"/>'+
   '<path d="M-5 -16l5 -4 5 4" stroke="#333747" stroke-width="2" fill="none"/></g></svg>'+
   '<figcaption><b>'+(under?'언더스티어':'오버스티어')+'</b><span>'+(under?'앞이 덜 돌아요':'뒤가 바깥으로 흘러요')+'</span></figcaption></figure>'
 }
 function example(side){
  const left=side==='left',inside=left?'왼쪽':'오른쪽',outside=left?'오른쪽':'왼쪽'
  return '<p><b>언더스티어</b>　'+inside+'으로 꺾었는데 차 앞이 예상보다 덜 돌아 바깥쪽으로 밀려요. 앞바퀴가 먼저 접지력을 잃은 상태예요. 가속을 줄이면서 스틱을 중앙 쪽으로 조금 풀고, 앞이 돌기 시작하면 다시 '+inside+'으로 부드럽게 꺾으세요.</p>'+
   '<p><b>오버스티어</b>　뒤가 '+outside+'으로 미끄러지면서 차 앞이 '+inside+'으로 너무 많이 돌아요. 뒷바퀴가 먼저 접지력을 잃은 상태예요. 뒤가 흐르기 시작할 때 스틱을 '+outside+'으로 살짝 넘겨 차가 더 도는 걸 잡으세요.</p>'+
   '<div class="dr-turn"><h3>카운터 스티어링 <span>역조향</span></h3>'+
   '<div class="dr-example"><div><b aria-hidden="true">'+(left?'←':'→')+'</b>'+inside+'으로 진입</div><div><b aria-hidden="true">'+(left?'→':'←')+'</b>뒤가 '+outside+'으로</div><div><b aria-hidden="true">'+(left?'→':'←')+'</b>스틱도 '+outside+'으로</div></div>'+
   '<p>차 뒤가 흐르는 방향으로 앞바퀴를 돌려 회전을 조절하는 동작이에요. 앞이 밀릴 때는 스틱을 중앙 쪽으로 조금만 풀어요. 뒤가 흐를 때는 중앙을 지나 반대쪽으로 살짝 넘겨요.</p></div>'
 }
 const corners='<section class="dr-corners"><div class="dr-top"><h2>앞이 밀릴까, 뒤가 흐를까?</h2>'+
  '<div class="rd-switch" role="group" aria-label="코너 방향" hidden><button data-turn="left" aria-pressed="true">왼쪽 코너</button><button data-turn="right" aria-pressed="false">오른쪽 코너</button></div></div>'+
  '<div class="dr-pair">'+sketch(true)+sketch(false)+'</div>'+
  '<p class="dr-caption">위에서 본 예시예요. 흰 점선은 목표 경로, 색을 칠한 바퀴는 먼저 미끄러지는 쪽이에요.</p>'+
  '<div class="dr-correction" aria-live="polite">'+example('left')+'</div></section>'

 book.html='<article class="learn dr-page">'+
  '<div class="lr-lead"><span>레이싱　/　운전 꿀팁</span><h1>후토로 드리프트 하는 법</h1><p>드리프트는 뒷바퀴가 미끄러져 차가 더 돌아가는 오버스티어를 의도적으로 유지하는 기술이에요. 코너를 놓쳤다면 차 앞이 출구 쪽으로 얼마나 돌아갔는지부터 살펴보세요.</p></div>'+
  '<div class="dr-pad"><div class="dr-top"><b>기본 조작</b><div class="rd-switch" role="group" aria-label="컨트롤러 선택" hidden><button data-pad="ps" aria-pressed="true">PS5</button><button data-pad="xbox" aria-pressed="false">Xbox</button></div></div>'+
  '<div class="dr-keys">'+controls.map(([t,p,x],i)=>'<div>'+key(i)+'<small> / '+x+'</small><span>'+t+'</span></div>').join('')+'</div><p>방향은 왼쪽 스틱으로 조절해요. 버튼 배치를 바꿨다면 게임 설정에서 차량 조작을 확인하세요.</p></div>'+
  corners+
  group('연습할 차와 장소 고르기',P.pair([P.guide('ride-karin-futo'),'흑백 투톤 후토 ’85 · @takutakuzero 0:56'],['photos/screen/initial-d.jpg','이니셜 D · 트레노의 흰색과 검은색 배색'])+'<p>후륜구동인 카린 ’85 후토로 시작해 보세요. 흰색과 검은색을 섞은 투톤 도색은 이니셜 D 분위기를 내고 싶을 때 고르면 돼요.</p>'+
   '<div class="dr-links">'+linkFuto+link('screen-cars','작품 속 유명 차량')+'</div>'+
   '<p>에버그린 쇼핑몰 주차장이나 겔혼 드래그웨이 관중석 뒤 공터에서 장애물이 적고 넓은 구역을 찾으세요. 지도는 근처 건물을 가리켜요.</p>'+
   '<div class="dr-links">'+pin('landmark-013','에버그린 쇼핑몰')+pin('vehicle-mod-shop-004','겔혼 위슬러 모터스포츠')+'</div>')+
  group('주차장에서 코너까지','<ol class="dr-stages">'+sequence.map(([name,text],i)=>'<li><div class="dr-title"><span>0'+(i+1)+'</span><h3>'+name+'</h3></div><p>'+text+'</p></li>').join('')+'</ol>'+
   '<p class="lr-note">랩 타임을 줄이고 싶다면 같은 코너를 타이어가 미끄러지지 않게 도는 그립 주행도 해 보세요. 출구 속도와 구간 기록을 비교하면 어떤 방식이 유리한지 알 수 있어요.</p><div class="dr-links">'+link('racing','레이싱 코스 모음')+link('racing-street','도심 자동차 경주')+'</div>')+
  group('어디에서 막혔나요?',trouble.map(([q,a])=>'<details><summary>'+q+'</summary><div class="lr-body"><p>'+a+'</p></div></details>').join(''))+
  group('드리프트 튜닝하기','<p>후토의 등록 상태를 확인한 뒤 바이스 오토 커스텀에서 <strong>Pro Builds → Wheel Kits → Drift Setup</strong>을 찾아보세요. 매장과 차종에 따라 메뉴가 다를 수 있으니 구매 전에 내 차에 표시되는 가격을 확인하세요.</p>'+
   '<p>장착 전후에 같은 주차선에서 원을 그려 보세요. 비슷하게 가속했을 때 뒤가 언제 흐르기 시작하고, 카운터를 얼마나 줘야 같은 원을 유지하는지 비교해 보세요.</p>'+
   '<div class="dr-links">'+pin('vehicle-mod-shop-009','바이스 오토 커스텀')+link('car-street-racer-5','드리프터 엘레지 위치')+link('tips','꿀팁 모음')+'</div>')+
  group('도움이 될 만한 영상',reelCards)+'</article>'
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
   const pair=page.querySelector('.dr-pair')
   if(pair.dataset.corner!==turn){
    pair.dataset.corner=turn
    page.querySelector('.dr-correction').innerHTML=example(turn)
   }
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
