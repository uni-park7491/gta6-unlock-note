// Home edition. All article links point to existing guide records.
function createFront(){
 const photo='https://www.rockstargames.com/VI/_next/static/media/Leonida_Keys_07.0z9tb69ssp4rq.jpg?akim=1&imdensity=1&imwidth=640'
 const icon=(name,size=20)=>I(name,size)
 const logo=`<svg viewBox="0 0 43 40" aria-hidden="true" class="fk-mark">
  <defs><linearGradient id="fk-warm" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffad83"/><stop offset="1" stop-color="#fd4685"/></linearGradient></defs>
  <path fill="url(#fk-warm)" d="M2 22C1 11 10 2 21 2s20 9 19 20ZM2.3 24h37.5l-1 3H3.3zm2 5h33.5l-2 3H6.5zm4.4 5h24.6q-12 9-24.6 0Z"/>
  <path fill="#101012" d="M20 39q2-10-3-22l2-1q6 10 6 23zm-2-23Q10 10 5 20l7-3 1-2v2l5-1M17 16Q9 15 8 27l5-6v-2l1 1zM18 15Q9 14 11 5l4 4v2l1-1zM17 15q-1-10 11-10l-4 3-1 0 1 1zM17 16q7-11 16 0l-8-2-2-1 1 2zM17 15q10-3 11 10l-6-5v-2l-1 1z"/>
 </svg><span class="fk-word">GTA6 <b>KOREA</b></span>`
 const picks=[
 ['car-girlypop-16','이동수단','바네사의 분홍 그라울러 얻는 법','3챕터 · 바이스 시티','https://cdn.mos.cms.futurecdn.net/x2KDmfbo3AjPLh3qD9eUmF-1920-80.jpg'],
 ['box-kenton','수집 공략','켄턴의 난파선 7곳과 보물 41점','1챕터 · 키 렌토',photo],
 ['story-company-cars','스토리','법인 차량 5대, 어떤 차를 고를까?','4챕터 · 바이스 시티','photos/company-comet-88.jpg']
 ]
 const shortcuts=[
  ['cat:이동수단','이동수단','CarFront','#61dfdf'],['cat:의상','의상','Shirt','#ff84a8'],
  ['cat:헤어·잡지','헤어·타투','Scissors','#c2a2ff'],['read:weapons','무기 도감','Crosshair','#ffb16e'],
  ['unlocks:chapters','챕터별 해금','KeyRound','#ffd174'],['cat:아이템','아이템','Backpack','#92b8ff'],
  ['read:money','돈 버는 법','Bag','#75dfb5'],['cat:꿀팁 모음','꿀팁 모음','Lightbulb','#ffa9c9']
 ]
 const directory=[
  ['시작과 설정','Gamepad2','초보자 길잡이 · 조작 · 화질',[
   ['read:beginner','초보자 길잡이'],['firstSteps','1챕터 한정 보상'],['read:next','지금 뭐 하지?'],['read:controller','패드 설정'],['read:cheats','치트키·조작'],['read:ps5-video','PS5·Pro 화질'],['read:photo-studio','포토 스튜디오 편집'],['read:radio','라디오 추천과 미리듣기']
  ]],
  ['스토리와 해금','BookOpen','미션 · 챕터별 해금 · 트로피',[
   ['nav:story','스토리 공략'],['unlocks:chapters','챕터별 해금'],['read:mission-help','미션 도우미'],['read:missables','한정 보상'],['read:homes','거처와 차고'],['cat:능력치','능력치'],['read:trophies','트로피·100%'],['unlocks:packs','유료 콘텐츠'],['read:gta-plus','GTA+ 혜택']
  ]],
  ['이동수단','CarFront','차량 도감 · 순위 · 튜닝',[
   ['cat:이동수단','이동수단 획득법'],['nav:garage','차량 도감'],['navRanks','차량 순위'],['read:supercars','무료 슈퍼카'],['read:screen-cars','작품 속 유명 차량'],['read:customs','특수 튜닝과 개조 범위'],['read:vehicle-ratings','산과 도로 레이팅'],['read:racing-guide','코스별 레이싱 추천'],['read:drift','후토 드리프트'],['read:restoration','폐차·방치 차량 복원'],['read:towing','견인과 등록 방법'],['read:boats','카약·보트·선박']
  ]],
  ['의상과 꾸미기','Shirt','매장 미리보기 · 헤어 · 타투',[
   ['cat:의상','의상 획득법'],['preview:outfit','의류 매장 미리보기'],['read:tactical','전술바지와 택티컬 코디'],['read:street-looks','루시아·제이슨 코디'],['cat:헤어·잡지','헤어·잡지 수집'],['preview:hair','미용실 미리보기'],['preview:tattoo','타투숍 미리보기'],['preview:outfit:masks','마스크']
  ]],
  ['무기와 수집품','Backpack','무기 도감 · 아이템 · 컨테이너',[
   ['read:weapons','무기 도감'],['read:aim','총 조준과 스틱 연습'],['cat:아이템','아이템'],['cat:컨테이너','컨테이너'],['cat:수집·기타','수집품·기타'],['cat:이스터에그','이스터에그']
  ]],
  ['지도와 활동','Map','돈 버는 법 · 사냥 · 레이싱',[
   ['nav:atlas','전체 지도'],['read:money','돈 버는 법'],['activity:robberies','강도·약탈'],['read:wanted','수배 해제'],['activity:fishing','낚시'],['activity:gyms','헬스장'],['read:hunt-guide','사냥 공략과 판매가'],['read:hunt-areas','추천 사냥터'],['activity:hunting','사냥 지도'],['activity:racing','레이싱'],['read:sights','풍경·사진 명소']
  ]],
  ['세계관','Compass','등장인물 · 지역 · 공식 영상',[
   ['read:world-characters','등장인물'],['read:world-relations','인물 관계도'],['read:world-regions','지역 소개'],['read:world-vice-city','바이스 시티의 역사'],['read:world','공식 스틸컷'],['read:world-videos','공식 영상']
  ]],
  ['소식과 커뮤니티','Messages','업데이트 · 버그 · 크루 모집',[
   ['nav:updates','업데이트 소식'],['nav:bugs','버그·글리치'],['read:pc','PC판 소식'],['nav:community','커뮤니티'],['read:join','카카오톡·디스코드'],['crew','크루 모집']
  ]],
  ['내 정보','UserRound','진행 상황 · 보관함 · 계정',[
   ['progress','내 진행'],['nav:saved','보관함'],['done','완료한 항목'],['myAccount','내 계정'],['info','이용 안내']
  ]]
 ]
 const menuAction=act=>act.startsWith('cat:')?'dirCat:'+act.slice(4):act
 const menuLinks=[['cat:전체','전체 공략'],['cat:꿀팁 모음','꿀팁 모음'],...directory.flatMap(group=>group[3])]
 const markButton=g=>mark(g)
 let root,nav,mapDrawn=false
 const a=(act,label,c='',title='')=>btn(act,label,c,title)
 function mount(){
  root=document.createElement('div');root.id='edition'
  $('browse').prepend(root)
  nav=document.createElement('div');nav.id='editionHead'
  document.querySelector('header').append(nav)
  const top=[['nav:guide','홈'],['allGuides','전체 공략'],['nav:atlas','전체 지도'],['nav:story','스토리'],['nav:garage','차량 도감'],['read:world','세계관'],['nav:community','커뮤니티']]
  nav.innerHTML=`<div class="fk-wrap fk-row">
    ${a('nav:guide',logo,'fk-brand','GTA6 KOREA 홈')}
    <div class="fk-nav" role="navigation" aria-label="주 메뉴">${top.map(([act,name])=>a(act,name)).join('')}${a('frontIndex','전체 메뉴'+icon('ChevronDown',14),'fk-more')}</div>
    <div class="fk-utils">${a('frontSearch',icon('Search',19)+'<span>공략, 차량, 장소 검색</span><kbd>/</kbd>','fk-search','검색')}
    ${a('nav:saved',icon('Bookmark',21),'fk-saved','보관함')}
    ${a('progress',icon('Gamepad2',20)+'<span>내 진행</span>','fk-progress','내 진행')}
    ${a('myAccount',icon('UserRound',19),'fk-user','내 계정')}
    ${a('frontIndex',icon('Menu',23),'fk-menu','전체 메뉴')}</div></div>`
  const hero=window.GTA_WORLD.stills[0].src
  root.innerHTML=`<section class="fk-wrap fk-hero" aria-labelledby="fk-heading">
    <img class="fk-photo" referrerpolicy="no-referrer" fetchpriority="high" src="${e(hero)}" alt="">
    <div class="fk-intro">
     <h1 id="fk-heading">GTA6 공략 찾기</h1>
     ${a('frontSearch',icon('Search',23)+'<span>차량, 의상, 미션, 장소 검색</span><kbd>/</kbd>','fk-main-search','통합 검색')}
     <div class="fk-suggestions">${[['read:beginner','초보자 길잡이'],['read:tactical','전술바지'],['navRanks','차량 순위'],['nav:bugs','버그·글리치']].map(([act,label])=>a(act,label)).join('')}</div>
    </div>
   </section>
   <section class="fk-wrap fk-browse" aria-labelledby="fk-topics-title">
    <div class="fk-title"><h2 id="fk-topics-title">주제별 공략</h2>${a('frontIndex','전체 메뉴 '+icon('ChevronRight',16))}</div>
    <div class="fk-shortcuts">${shortcuts.map(([act,label,i,color])=>a(act,'<span style="color:'+color+'">'+icon(i,27)+'</span>'+label)).join('')}</div>
   </section>
   <div class="fk-wrap fk-history" hidden></div>
   <div class="fk-wrap fk-content">
    <section class="fk-picks"><div class="fk-title"><h2>추천 공략</h2>${a('cat:전체','전체 공략 '+icon('ChevronRight',15))}</div>
     <div class="fk-grid">${picks.map(([id,type,title,meta,src])=>`<article data-record="${id}">
      ${a('guideItem:'+id,`<div class="fk-pic"><img loading="lazy" alt="" src="${e(src)}" referrerpolicy="no-referrer"></div>
       <div class="fk-txt"><span>${type}</span><h3>${title}</h3><small>${meta}</small></div>`,'fk-story')}
      <div class="fk-book">${markButton(index.get(id))}</div></article>`).join('')}</div>
    </section>
    <section class="fk-atlas"><div class="fk-title"><h2>리오나이다 지도</h2>${a('nav:atlas',icon('ArrowUpRight',22),'','전체 지도')}</div>
     <div class="fk-map">${a('nav:atlas',`<canvas width="800" height="480" aria-hidden="true"></canvas><span class="fk-map-text">${icon('Map',20)}지도 열기 ${icon('ArrowRight',16)}</span>`,'','리오나이다 지도 열기')}
      ${a('credits','지도 출처','fk-credit')}
     </div>
     <div class="fk-sub">${a('read:hunt-guide',icon('Target',18)+'사냥')}${a('activity:fishing',icon('Fish',18)+'낚시터')}${a('activity:gyms',icon('Weight',18)+'헬스장')}${a('activity:racing',icon('RaceFlag',18)+'레이싱')}</div>
    </section>
   </div>
   <div class="fk-wrap" data-pulse-home hidden></div>
   <div class="fk-wrap fk-lower">
    <section class="fk-library"><div class="fk-title"><h2>플레이 길잡이</h2>${a('read:next','내 진행에 맞춰 보기 '+icon('ChevronRight',15))}</div>
     <div class="pb-today"></div>
     <div class="fk-tools">${[['firstSteps','1챕터 한정 보상','KeyRound'],['read:controller','패드 설정','Gamepad2'],['read:mission-help','미션 도우미','Waypoints'],['read:cheats','치트키·조작','Gamepad2'],['cat:이스터에그','이스터에그','Puzzle'],['read:trophies','트로피·100%','Trophy']].map(([act,label,i])=>a(act,icon(i,18)+label)).join('')}</div>
    </section>
    <section class="fk-news"><div class="fk-title"><h2>업데이트 소식</h2>${a('nav:updates',icon('ArrowUpRight',22),'','업데이트 전체 보기')}</div>
    ${[...window.GTA_UPDATES.patches,Bulletins.holiday].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3).map(p=>a(p===Bulletins.holiday?'nav:updates':'patchNotes:'+p.date,'<time>'+p.date.slice(5).replace('-','.')+'</time><span>'+e(p.title)+'</span>','fk-newsitem')).join('')}</section>
   </div>
   <section class="fk-wrap fk-join" aria-labelledby="fk-join-heading">
    <div class="fk-title"><h2 id="fk-join-heading">GTA6 KOREA 채팅방</h2><a href="${urlFor('join')}" data-go="join">참여 안내 ${icon('ChevronRight',15)}</a></div>
    ${window.CommunityLinks.html()}
   </section>
   <details class="fk-wrap fk-index"><summary>공략 전체 목차 ${icon('ChevronDown',17)}</summary>
    <div class="fk-topics">${[...Learn.pages.filter(p=>!p.id.startsWith('world-person-')),{id:'next',title:'지금 뭐 하지?'},{id:'bugs-money',title:'돈 복사 글리치 제보'},{id:'outfit-wrestler',title:'루차도르 마스크 얻기'},{id:'car-street-racer-14',title:'쓰나미 조루쏘 위치'}].map(p=>'<a href="'+urlFor(p.id)+'" data-go="'+p.id+'">'+e(p.title.replace(/^GTA6 /,''))+icon('ArrowUpRight',16)+'</a>').join('')}</div>
   </details>
   <footer class="fk-wrap fk-end"><a href="${urlFor('join')}" data-go="join">채팅방 참여 안내</a><span>GTA6 KOREA · 비공식 팬 커뮤니티</span>${a('info','이용 안내')}<a href="./privacy.html">개인정보처리방침</a><a href="https://www.rockstargames.com/VI/launch-gallery" target="_blank" rel="noopener noreferrer">이미지 © Rockstar Games</a></footer>
   <div class="fk-dock" role="navigation" aria-label="빠른 이동">${[['nav:guide','House','홈'],['cat:전체','BookOpen','공략'],['nav:atlas','Map','전체 지도'],['nav:community','Messages','커뮤니티'],['progress','Gamepad2','내 진행']].map(([act,i,label])=>a(act,icon(i)+label)).join('')}</div>`
  root.querySelectorAll('.fk-pic img,.fk-photo').forEach(img=>{img.onerror=()=>{img.onerror=null;img.src='dusk.webp'}})
  root.querySelector('.fk-history').addEventListener('click',ev=>{
   if(!ev.target.closest('[data-clear-history]'))return
   try{localStorage.removeItem(recentKey)}catch{}
   recent=[];showRecent()
  })
 }
 function renderMap(){
  // Vice City road network in Open GTA 6 Map coordinates. Only the three guide pins are shown.
  const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d')
  ctx.fillStyle='#0d1720';ctx.fillRect(0,0,800,480)
  const scale=4,cx=516,cy=491
  ctx.translate(400,240);ctx.rotate(-.24);ctx.scale(scale,scale);ctx.translate(-cx,-cy)
  for(const [kind,color,w] of [['land','#243941',0],['street','#38515a',.28],['minor','#44616a',.43],['main','#5a767d',.56],['highway','#88a2a6',.78]]){
   ctx.beginPath()
   for(const parts of D.geo[kind]){
    for(const points of kind==='land'?parts:[parts]){
     let x=0,y=0
     for(let i=0;i<points.length;i+=2){
      x+=points[i]; y+=points[i+1]
      if(!i)ctx.moveTo(x/100,y/100);else ctx.lineTo(x/100,y/100)
     }
     if(kind==='land')ctx.closePath()
    }
   }
   if(!w){ctx.fillStyle=color;ctx.fill('evenodd')}else{ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke()}
  }
  const types=[['vehicle',453,472,'CarFront'],['magazine',498,445,'Scissors'],['weapon',541,493,'Crosshair'],['scoop',491,506,'Box'],['safe',569,451,'KeyRound']]
  const c=canvas.parentElement
  for(const [type,x,y,i] of types){
   const p=atlas.filter(t=>t.key===type).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0]
   if(!p)continue
   const z=ctx.getTransform().transformPoint(new DOMPoint(p.x,p.y))
   if(z.x>25&&z.x<775&&z.y>26&&z.y<455)c.insertAdjacentHTML('beforeend',`<i class="fk-pin" style="left:${z.x/8}%;top:${z.y/4.8}%">${icon(i,15)}</i>`)
  }
 }
 const recentKey='gta6kr-recent-1'
 let recent=[]
 const loadRecent=()=>{try{const a=JSON.parse(localStorage.getItem(recentKey));if(Array.isArray(a))recent=a.filter(id=>index.has(id)).slice(0,5)}catch{}}
 function remember(g){
  if(g.atlas)return
  loadRecent()
  recent=[g.id,...recent.filter(x=>x!==g.id)].slice(0,5)
  try{localStorage.setItem(recentKey,JSON.stringify(recent))}catch{}
 }
 function showRecent(){
  const section=root.querySelector('.fk-history')
  section.hidden=!recent.length
  section.innerHTML=recent.length?'<div class="fk-title"><h2>최근 본 공략</h2><button type="button" data-clear-history>기록 지우기</button></div><div class="fk-trail">'+recent.map(id=>a('guideItem:'+id,e(name(index.get(id)))+icon('ChevronRight',13))).join('')+'</div>':''
 }
 function view(home){
  if(!root)mount()
  Pulse.home(home)
  if(home){loadRecent();showRecent();showToday()}
  const route=page.startsWith('world')?'read:world':home?'nav:guide':page==='guide'?'allGuides':'nav:'+page
  nav.querySelectorAll('.fk-nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.act===route?'page':'false'))
  if(!home)return
  if(!mapDrawn){renderMap();mapDrawn=true}
  for(const [id] of picks)root.querySelector('[data-record="'+id+'"] .fk-book').innerHTML=markButton(index.get(id))
  nav.querySelector('.fk-saved').classList.toggle('fk-has',state.book.size>0)
 }
 function showToday(){
  if(!root||!isHome())return
  const {chapter,pick}=NextUp.today({D,index,state})
  const box=root.querySelector('.pb-today')
  if(!pick){box.hidden=true;return}
  box.hidden=false
  box.innerHTML=a('guideItem:'+pick.id,'<span>오늘의 추천</span><b>'+e(pick.title)+'</b>'+icon('ChevronRight',16),'','오늘의 추천 · '+chapter+'챕터 기준 · '+pick.title)
 }
 window.addEventListener('gta-progress-change',showToday)
 window.addEventListener('storage',ev=>{if(ev.key==='leonida-progress-1')showToday()})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)showToday()})
 function midnight(){
  setTimeout(()=>{showToday();midnight()},86400000-(Date.now()+32400000)%86400000+100)
 }
 midnight()
 function listing(hasPrevious){
  // Installed web apps may have no browser toolbar. Keep a text action inside the menu.
  const previous=hasPrevious&&(navigator.standalone||matchMedia('(display-mode: standalone)').matches)
   ?a('frontBack','이전 화면','fk-previous'):''
  dialog(`<section class="fk-directory"><h2>전체 메뉴${previous}</h2>
   <div class="fk-jump">${a('frontSearch',icon('Search',18)+'검색')}${a('dirCat:전체',icon('Grid2X2',18)+'전체 공략')}${a('dirCat:꿀팁 모음',icon('Lightbulb',18)+'꿀팁 모음')}</div>
   ${directory.map(([title,i,summary,items])=>`<details>
    <summary>${icon(i,21)}<span><strong>${title}</strong><small>${summary}</small></span>${icon('ChevronDown',17)}</summary>
    <div>${items.map(([act,name])=>a(menuAction(act),name)).join('')}</div>
   </details>`).join('')}</section>`,'directory')
 }
 // The keyboard changes only the space available below the search field.
 const box=$('modal')
 function fitSearch(){
  if(box.open&&box.dataset.kind==='search')
   box.style.setProperty('--find-height',(window.visualViewport?.height||innerHeight)+'px')
 }
 window.visualViewport?.addEventListener('resize',fitSearch)
 window.addEventListener('resize',fitSearch)
 box.addEventListener('close',()=>{if(!box.open)box.style.removeProperty('--find-height')})
 // With the iOS keyboard open, an unconsumed swipe can pan the entire web view.
 let touchStart
 box.addEventListener('touchstart',ev=>{
  touchStart=box.dataset.kind==='search'&&ev.touches.length===1?ev.touches[0]:null
 },{passive:true})
 box.addEventListener('touchmove',ev=>{
  if(!touchStart||box.dataset.kind!=='search'||ev.touches.length!==1||!ev.cancelable)return
  const point=ev.touches[0],dy=point.clientY-touchStart.clientY
  if(Math.abs(dy)<=Math.abs(point.clientX-touchStart.clientX))return
  const list=ev.target.closest('#fk-results')
  if(!list||(dy>0?list.scrollTop<=0:list.scrollTop+list.clientHeight>=list.scrollHeight-1))
   ev.preventDefault()
 },{passive:false})
 // Preserve the title a reader saw on a tip card, even when its destination has a different name.
 const cards=Object.entries(window.GUIDE_NOTES).flatMap(([category,notes])=>notes.map(n=>({
  title:n.title,section:category==='tips'?'꿀팁 모음':'이스터에그',
  act:n.article?'read:'+n.article:'guideItem:'+n.guide,key:norm(n.title)
 })))
 const commonQueries={
  beginner:'수동 저장 자동 저장 저장 슬롯',wanted:'경찰 따돌리기 수배 낮추기 수배 해제 빨간 별',
  money:'돈벌기 돈벌이',cheats:'무한 탄약 방탄복 지급 어깨 바꾸기'
 }
 // Keep common shop terms searchable even when they are written without spaces.
 const pantsQuery=value=>/전술(복)?바지|택티컬바지|전술하의|니패드|무릎보호대바지|유틸리티카고|커프드|블랙카모바지|(?:루시아|제이슨)(?:블랙|검은)?카고/.test(norm(value))
 const directLinks=new Map([...menuLinks,...shortcuts,
  ['cat:꿀팁 모음','꿀팁'],['preview:hair','미용실'],['preview:tattoo','타투'],['preview:tattoo','타투숍'],
  ['preview:hair','헤어'],['preview:outfit','의류 매장'],['cat:의상','옷'],['cat:수집·기타','수집품'],
  ['nav:atlas','지도'],['nav:story','스토리'],['nav:bugs','글리치'],['nav:bugs','버그']
 ].map(([act,title])=>[norm(title),{act:menuAction(act),title,section:'바로가기'}]))
 const pageLabels=new Map(menuLinks.filter(([act])=>act.startsWith('read:')).map(([act,title])=>[act.slice(5),title]))
 function search(initial=''){
  dialog(`<section class="fk-find"><h2>통합 검색</h2><label>${icon('Search',20)}<input type="search" id="fk-q" aria-label="검색어" placeholder="공략, 무기, 실차 이름, 장소 검색" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="search" aria-controls="fk-results"></label><div id="fk-results"></div></section>`,'search')
  box.querySelector('.close').insertAdjacentHTML('beforeend','<span>닫기</span>')
  fitSearch()
  const q=$('fk-q'),results=$('fk-results')
  q.value=initial
  let previous,composeTimer
  const run=()=>{
   clearTimeout(composeTimer)
   if(!box.open||!q.isConnected||previous===q.value)return
   previous=q.value
   results.scrollTop=0
   const words=searchWords(q.value)
   if(!words.length){
    window.SiteMetrics?.search(q,false)
    results.innerHTML='<h3>추천 검색어</h3>'+['고급 추적기','루시아 전술바지','법인 차량','돈 버는 법','사냥','드리프트','무기 도감','인물 관계도'].map(x=>`<button type="button" data-fill="${x}">${x}${icon('ArrowUpRight',16)}</button>`).join('')
    return
   }
   const query=words.join('')
   const byRealName=window.RealCars.isAlias(query)
   const morePages=[...Learn.pages,{id:'next',title:'지금 뭐 하지?',description:'추천 남은 시간 목표'}].filter(p=>{
    if(p.id.startsWith('world-person-'))return window.CastBook.matches(p.id,words,norm)
    const text=norm(p.title+' '+p.description+' '+(pageLabels.get(p.id)||''))
    // A model name can occur inside an unrelated keyword, e.g. 우루스 in 분토사우루스.
    if(byRealName){
     const keywords=String(p.keywords||'').split(/\s+/).map(norm)
     return text.includes(query)||keywords.includes(query)||words.every(w=>keywords.includes(w))
    }
    const full=text+norm(p.keywords||'')+norm(commonQueries[p.id]||'')
    return words.every(w=>full.includes(w))
   })
   if(/^(금고|은행|플리카|vcia)$/.test(query)){
    const bank=morePages.findIndex(p=>p.id==='fleeca-vcia')
    if(bank>0)morePages.unshift(...morePages.splice(bank,1))
   }
   // A person's own article should precede pages which merely mention the name.
   const own=morePages.findIndex(p=>p.id?.startsWith('world-person-')&&norm(p.title).includes(query))
   if(own>0)morePages.unshift(...morePages.splice(own,1))
   if(words.every(w=>norm('크루 모집 같이 할 사람 찾기 커뮤니티 온라인 디스코드').includes(w)))morePages.unshift({act:'crew',title:'같이 할 사람 찾기',section:'크루 모집'})
   if(words.every(w=>norm('차량 도감 자동차 이동수단 개조 튜닝 세팅 속도형 오프로드형 내구성형').includes(w))){
    const goal=Object.keys(Tuning.goals).find(key=>words.includes(Tuning.goals[key][0]))
    morePages.unshift({act:goal?'garageTune:'+goal:'nav:garage',title:goal?Tuning.goals[goal][0]+' 튜닝 세팅':'차량별 튜닝 세팅',section:'차량 도감'})
   }
   if(/순위|랭킹|풀튜닝|선호도/.test(query)&&!query.replace(/자동차|오토바이|최고|속도|오프로드|비포장|내구성|튼튼함|레이팅|선호도|순정|풀튜닝|순위|랭킹|차/g,'')){
    const type=query.includes('오토바이')?'bike':'car'
    const mode=query.includes('선호도')?'rating':query.includes('풀튜닝')?'full':'stock'
    const key=/오프로드|비포장/.test(query)?'offroad':/내구성|튼튼함/.test(query)?'strength':'speed'
    const table=window.VehicleRanks.view(type,mode,key)
    morePages.unshift({id:table.code,title:table.title,section:'차량 순위'})
   }
   if(/^(npc(외형|교체|외형교체)?|주인공외형(교체)?|캐릭터교체)$/.test(query)){
    const i=morePages.findIndex(p=>p.id==='customs')
    if(i!==-1)morePages.splice(i,1)
    morePages.unshift({act:'bugView:outfits',title:'주인공을 NPC 외형으로 바꿀 수 있나요?',section:'비공식 변경 사례'})
   }
   const racingQuery=/레이스|레이싱|경주/.test(query)
   const bikeQuery=/오토바이|바이크|카본rs|sfb1000/.test(query)
   const dirtQuery=/오프로드|비포장|머드|더트/.test(query)
   const jump=dirtQuery?(query.includes('780')?'004':bikeQuery?'020':query.includes('999')?'003':'004'):
    bikeQuery?'034':query.includes('850')?'039':query.includes('999')?'042':'045'
   const raceMatch=[...window.RaceGuide.entries.values()].find(r=>norm(r.name)===query)
   if(!raceMatch&&((bikeQuery&&/레이스|레이싱|점수|튜닝|경주/.test(query))||(racingQuery&&/점수|등급|튜닝|추천|바이크|오토바이|자동차|780|850|999/.test(query))||/^(슈퍼바이크|더트바이크|오프로드바이크|바이크튜닝|오토바이튜닝)$/.test(query))){
    morePages.unshift({act:'racePick:race-'+jump,title:(dirtQuery?'오프로드 ':'도로 ')+(bikeQuery?'오토바이':dirtQuery?'자동차·바이크':'자동차')+' 레이스 · 점수별 추천과 튜닝',section:'레이싱'})
   }
   if(raceMatch)morePages.unshift({act:'racePick:'+raceMatch.id,title:raceMatch.name+' · '+(raceMatch.target?'목표와 도전 방법':'추천 차량과 튜닝'),section:'레이싱'})
   morePages.push(...Bulletins.searchReports(words))
   let matches=all.filter(g=>words.every(w=>g.search.includes(w)))
   const exactCard=cards.find(c=>c.key===query)
   const target=p=>p.act||'read:'+p.id
   if(exactCard){
    const same=morePages.findIndex(p=>target(p)===exactCard.act)
    if(same>=0)morePages.splice(same,1)
    matches=matches.filter(g=>'guideItem:'+g.id!==exactCard.act)
    morePages.unshift(exactCard)
   }else if(!byRealName&&query.length>=3){
    for(const card of cards){
     if(!words.every(w=>card.key.includes(w)))continue
     if(morePages.some(p=>target(p)===card.act)||matches.some(g=>'guideItem:'+g.id===card.act))continue
     morePages.push(card)
    }
   }
   // A menu title or a character-specific shopping question has a clear destination.
   const shortcut=pantsQuery(q.value)
    ?{act:'read:tactical',title:'루시아·제이슨 전술바지 구입처와 옷장 보상',section:'의상'}
    :directLinks.get(query)
   if(shortcut&&!exactCard){
    const same=morePages.findIndex(p=>target(p)===shortcut.act)
    if(same!==-1)morePages.splice(same,1)
    morePages.unshift(shortcut)
   }
   const score=g=>Number(!!g.atlas)+(!words.every(w=>g.mainName.includes(w))?2:0)
   // When many cars share the same equipment, show the unlock instructions before model lists.
   const tracker=words.some(w=>w.includes('추적기'))
   const priority=g=>tracker&&!g.atlas&&words.every(w=>norm([g.title,g.summary,g.mission].join(' ')).includes(w))
   const featured=new Set(matches.filter(g=>priority(g)||(!shortcut&&!exactCard&&!g.atlas&&g.mainName===query)))
   const models=new Set()
   let mapPins=false
   if(byRealName&&!query.includes('rwb')){
    // Keep the first guide for each design. Unlinked variants can still surface through a map pin.
    matches=matches.filter(g=>{
     const v=specOf(g)
     if(!window.RealCars.exact(v,query))return true
     if(g.atlas)mapPins=true
     if(models.has(v))return false
     models.add(v)
     featured.add(g)
     return true
    })
   }
   const order=g=>score(g)-(featured.has(g)?4:0)-(featured.has(g)&&g.youtube?1:0)
   matches.sort((a,b)=>order(a)-order(b))
   const part=matches.slice(0,12)
   const total=matches.length+morePages.length,shown=part.length+morePages.length
   window.SiteMetrics?.search(q,total>0)
   const status=total?'검색 결과 '+f(total)+'건'+(total>shown?' · '+shown+'건 표시':''):'일치하는 공략이 없습니다'
   const guideResult=g=>{
    const real=window.RealCars.match(specOf(g),words),scan=trackerOf(g)
    return a('guideItem:'+g.id,`<span><small>${e(g.cat)}${scan?' · 추적기 '+e(scan.value):''}</small>${e(name(g))}${real?'<span class="real-model">닮은 실차 · '+e(real)+'</span>':''}</span>${icon('ChevronRight',16)}`)
   }
   const article=p=>a(p.act||'read:'+p.id,'<span><small>'+e(p.section||'플레이 길잡이')+'</small>'+e(p.title)+'</span>'+icon('ArrowUpRight',16))
   const articles=morePages.slice(0,5).map(article).join('')
   const other=morePages.length>5?'<details><summary>관련 글 '+f(morePages.length-5)+'건 더 보기 '+icon('ChevronDown',16)+'</summary>'+morePages.slice(5).map(article).join('')+'</details>':''
   results.innerHTML='<h3 role="status">'+status+'</h3>'+part.filter(g=>featured.has(g)).map(guideResult).join('')+articles+part.filter(g=>!featured.has(g)).map(guideResult).join('')+other
   if(!total)results.insertAdjacentHTML('beforeend',a('frontIndex','주제별 메뉴에서 찾기'+icon('ChevronRight',16)))
   if(models.size)results.querySelector('h3').insertAdjacentHTML('afterend',a('fullSearch:garage','차량 도감에서 사진으로 비교하기'+I('ArrowRight',15)))
   const more=new Set(matches.slice(part.length).map(g=>g.atlas?'atlas':isStory(g)?'story':'guide'))
   if(mapPins)more.add('atlas')
   for(const [id,label] of [['guide','공략'],['story','스토리'],['atlas','지도']]){
    if(more.has(id))results.insertAdjacentHTML('beforeend',a('fullSearch:'+id,(mapPins&&id==='atlas'?'지도에서 발견 위치 보기':label+'에서 더 찾기')+I('ArrowRight',15)))
   }
  }
  results.onclick=ev=>{
   const el=ev.target.closest('[data-fill]')
   if(el){q.value=el.dataset.fill;q.focus({preventScroll:true});run()}
  }
  q.oninput=ev=>{
   if(!ev.isComposing)return run()
   // Korean IMEs can keep the last syllable composing until the next keystroke.
   clearTimeout(composeTimer)
   composeTimer=setTimeout(run,120)
  }
  q.oncompositionend=run
  q.onkeydown=ev=>{
   if(ev.key!=='Enter'||ev.isComposing||ev.keyCode===229)return
   ev.preventDefault()
   run()
   const first=results.querySelector('[data-act]:not([data-act="fullSearch:garage"],[data-act="frontIndex"])')
   first?.click()
  }
  q.focus({preventScroll:true});run()
 }
 function firstSteps(){
  const steps=[['g-rum','셜리의 럼 심부름','「배관 작업」이 열리면 제이슨 집 옆의 셜리를 찾아가세요. 「관광 사기」를 시작하면 두 부탁 모두 사라져요.'],
   ['g-ring','러스티 앵커의 티셔츠와 모자','캘의 문자를 받으면 「수렁」에서 브라이언을 만나기 전에 러스티 앵커 주점에 들르세요.'],
   ['outfit-yacht-shades','루시아의 요트 선글라스','「연수 휴가」 중 요트 아래층으로 내려가기 전에 난간 옆 커플에게 말을 거세요.']]
  steps.push(steps.splice(1,1)[0])
  dialog(`<section class="fk-first"><div class="fk-tag"><i></i>초보자 길잡이</div><h2>1챕터에서 놓치기 쉬운 보상 세 가지</h2>${steps.map(([id,label,how],i)=>a('guideItem:'+id,`<small>0${i+1}</small><span><strong>${label}</strong><em>${how}</em><b>${e(index.get(id).reward)}</b></span>${icon('ChevronRight',17)}`)).join('')}</section>`)
 }
 return {view,pantsQuery,listing,search,firstSteps,remember}
}
