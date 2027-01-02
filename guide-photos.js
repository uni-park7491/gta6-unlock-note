// Shared by the app and the prerendered articles. All photos remain ordinary links without JS.
;(() => {
 'use strict'
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const locations=new Map([...D.atlas,...D.field.hunting.extra].map(row=>[row[0],row[6]]))
 const atlas=id=>locations.get(id)?'https://fbritoferreira.github.io/gta6/'+locations.get(id):''
 const still=i=>window.GTA_WORLD.stills[i].src
 const gun=en=>window.ArmoryArt.find(a=>a.en===en)?.image
 const guide=(id,n=0)=>D.guides.find(g=>g.id===id)?.pics?.[n]?.[1]
 const covers={
  'fleeca-vcia':'photos/fleeca-small-v2.jpg',
  'vehicle-ratings':'photos/company-comet-88-stats.jpg',
  radio:guide('collect-vault'),
  'gta-plus':guide('ride-annis-venturas-blvd-elegy-90'),
  conditional:guide('car-wyman-endurance'), 'photo-studio':'https://static.allthings.how/wp-content/uploads/2026/12/09-d210s-photo-studio-vignette-0.webp',
  'street-looks':still(0),
  tactical:window.GTA_WORLD.videos[1].src, boats:atlas('vehicle-spawn-370'),
  'hunt-areas':window.GTA_WORLD.regions[5].src, 'hunt-guide':'photos/hunt-bear.jpg',
  sights:'photos/sunset-flight.jpg', 'ps5-video':still(8), aim:still(5),
  restoration:'photos/hermes-complete.jpg', towing:atlas('vehicle-spawn-162'), drift:atlas('standout-vehicle-092'),
  'racing-guide':atlas('race-045'),customs:'photos/company-comet-88.jpg',
  'g-advanced-tracker':atlas('vehicle-request-023')
 }
 function image(src,label,kind=''){
  if(!src)return ''
  return `<a class="gp-image ${kind}" data-guide-photo href="${esc(src)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(label)} 사진 확대"><img src="${esc(src)}" alt="${esc(label)}" referrerpolicy="no-referrer" decoding="async" loading="lazy" onerror="this.parentNode.hidden=true"><span aria-hidden="true">↗</span></a>`
 }
 function figure(src,label,kind=''){
  if(!src)return ''
  return `<figure class="gp-shot">${image(src,label,kind)}<figcaption>${esc(label)}</figcaption></figure>`
 }
 const pair=(...shots)=>'<div class="gp-pair" data-photo-group>'+shots.map(args=>figure(...args)).join('')+'</div>'
 // Match pictures to specific steps. Unmapped steps stay text-only.
 const sequence={
  'hat-gabriella':{1:1,2:2,3:3,4:0}, 'bracelet-bancroft':{0:1,1:2,2:0,3:3},
  'npc-ivory-uniform':{0:1,1:0},
  'car-ripped-shredded-10':{2:2,3:3}, 'ride-coil-raiden':{3:1,5:2},
  'ride-albany-hermes-50':{0:1,1:2,2:3,3:4,4:5},
  'washington-snipers':{0:0,1:1,2:2,3:3,4:4},
  'hyde-island-ff50':{0:0,1:1,2:2,3:3,4:4,5:5},
  'car-ultra-luxe-2':{0:3,2:4,3:5,4:2,5:6},
  'ride-karin-futo':{0:1,2:2},
  'ride-fathom-fr36':{0:1,1:0,2:2,4:3}, 'car-driveshaft-famous-4':{0:1,1:0,4:2,5:3},
  'ride-pfister-comet-s2-hardtop':{1:1,2:0,3:2},
  'ride-declasse-mamba-gt':{4:1}, 'ride-pegassi-infernus-96':{3:1},
  'outfit-bret-camo':{3:0}, 'dslr-camera':{0:0,2:1,4:2,5:3},
  'ride-progen-emerus':{0:1,1:0}, 'npc-wash-specs':{1:1}, 'car-ultra-luxe-1':{0:3,4:2,5:1},
  'g-snap':{1:1}, 'collect-peewees':{0:0,6:1}, 'collect-kitty':{0:0,1:1},
  'g-donn':{1:0,3:1}, 'g-mill':{0:0}, 'box-emerus':{0:2,1:3,2:1},
  'g-cut':{1:1,2:2,3:3}, 'car-girlypop-16':{1:1,2:3,4:6},
  'style-l07':{0:2,1:1}, 'g-clone':{1:1,2:0}, 'g-rum':{1:1,2:2}
 }
 const tracker={
  2:['vehicle-request-023','랜디의 의뢰 차량 · 맘바 GT'],
  3:['fence-009','차량 인도 장소 · 랜디의 정비소'],
  4:['pay-n-spray-011','등록 가능한 정비소 예시 · 스톡야드']
 }
 function trackerCheck(g){
  if(g.id!=='g-advanced-tracker')return ''
  const base='https://static.allthings.how/wp-content/uploads/2026/12/'
  const card=(file,stage,result)=>'<figure><figcaption><strong>'+stage+'</strong>'+result+'</figcaption>'+
   image(base+file+'.webp',stage+' · '+result,'gp-map-card')+'</figure>'
  return '<section class="gp-tracker"><h3>지도에서 해금 확인하기</h3>'+
   '<p>게임 지도에서 <b>페이 앤 스프레이</b> 지점을 선택하세요. 설명 끝의 <b>핀 모양</b>이 등록·판매 가능한 추적기 등급을 알려 줘요. 빨간 자동차는 해금 전에도 보여요.</p>'+
   '<div class="gp-tracker-pair" data-photo-group>'+
   card('02-d267a-card-before-standard-trackers','해금 전','노란 핀 1개 · 일반만 가능')+
   card('03-d267a-card-after-tracked-vehicles','해금 후','노란 핀 + 빨간 핀 · 고급까지 가능')+
   '</div><small>사진을 누르면 전체 화면을 볼 수 있어요. <a href="https://allthings.how/gta-6-advanced-tracker-cars/" target="_blank" rel="noopener noreferrer">출처 · All Things How ↗</a></small></section>'
 }
 function markings(g,done,expanded=false){
  if(!g.markings)return ''
  const count=g.markings.filter(([pin])=>done?.has('map-'+pin)).length
  const status=!done?'10곳 선택':count>=10?'✓ '+count+'곳 스캔 완료':count+' / 10곳'
  return '<details class="gp-tags"'+(expanded?' open':'')+'><summary>변기 표식 '+g.markings.length+'곳 <strong>'+status+'</strong></summary>'+
   '<p>아래 순서는 예시예요. 가까운 곳부터 10곳만 스캔하세요.'+(done?' 스캔한 곳을 체크하면 지도 완료 기록에도 남아요.':'')+'</p>'+
   '<div data-photo-group>'+g.markings.map(([pin,name,hint],i)=>{
    const id='map-'+esc(pin),title=esc(name),visited=done?.has('map-'+pin)
    const control=done?'<button type="button" data-act="complete:'+id+'" aria-pressed="'+visited+'" aria-label="'+title+' 스캔 완료">'+(visited?'✓ 완료':'체크')+'</button>':''
    const map=done?'<button type="button" data-act="guideMap:'+id+'" aria-label="'+title+' 지도">지도</button>':'<a href="/map?focus='+id+'">지도</a>'
    return '<div class="gp-pin"><figure class="gp-shot">'+image(atlas(pin),name+' · Open GTA 6 Map')+'</figure><div><b>'+(i+1)+'. '+title+'</b><small>'+esc(hint)+'</small></div><div>'+map+control+'</div></div>'
   }).join('')+'</div><small>지점 사진 · Open GTA 6 Map</small></details>'
 }
 function step(g,i){
  if(g.id==='g-advanced-tracker'&&tracker[i])return figure(atlas(tracker[i][0]),tracker[i][1])
  if(i===g.steps.length-1&&g.cat==='이동수단'){
   const pairShots=window.RestorationBook?.cars.find(car=>car.id===g.id)?.pair
   if(pairShots)return pair(...pairShots.map((key,n)=>['photos/'+key+'.jpg',g.title+(n?' · 복원 예시':' · 복원 전')+' · DPJ (CC BY)']))
  }
  const pic=g.pics?.[g.stepPhotos?.[i]??sequence[g.id]?.[i]]
  if(g.stepPhotos?.[i]!=null&&pic)return figure(pic[1],pic[2]||pic[0])
  if(pic?.[2]&&(g.ride||['car-driveshaft-famous-4','washington-snipers','hyde-island-ff50','car-ultra-luxe-2'].includes(g.id)))return figure(pic[1],pic[2])
  return pic?figure(pic[1],pic[0]==='현장'?g.title+' · 현장':pic[0]):''
 }
 function mount(root,open){
  for(const a of root.querySelectorAll('[data-guide-photo]')){
   a.onclick=event=>{
    if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return
    const group=a.closest('[data-photo-group]')||root
    const links=[...group.querySelectorAll('[data-guide-photo]')].filter(el=>el.getClientRects().length)
    const n=links.indexOf(a)
    if(n<0)return
    event.preventDefault()
    open(links.map(el=>({url:el.getAttribute('href'),label:el.querySelector('img').alt})),n)
   }
  }
 }
 function fieldMetrics(b){
  return [['속도',b.speed],['가속도',b.accel],['아스팔트 핸들링',b.road],['오프로드 핸들링',b.offroad],['내구성',b.strength]]
    .map(([name,value])=>'<span>'+name+' <b>'+value.toFixed(1)+'</b></span>').join('')
 }
 function fieldRecord(g){
  const b=g.fieldBuild
  if(!b)return ''
  return '<section class="gp-build" aria-label="실플레이 튜닝 기록"><h3>'+esc(b.label)+' · 등록 후</h3>'+
   '<div class="gp-scores"><strong>도로 '+b.roadRating+'점</strong><span>오프로드 '+b.offroadRating+'점</span></div>'+
   '<div class="gp-metrics">'+fieldMetrics(b)+'</div><p>'+esc(b.note)+'</p></section>'+boostGuide(g)
 }
 // The blue boost preview is documented on the standard bike only. Keep it out of ranked stats.
 function boostGuide(g,inRace=false){
  if(g.id!=='car-race-bikes-5')return ''
  const shop=g.route?.[0]||'vehicle-mod-shop-008',b=g.fieldBuild
  const parts=D.vehicles.models[D.vehicles.index[g.id]].road
  const price=n=>'$'+n.toLocaleString('en-US')
  const nitro=5000
  const shopLink='<a href="/map?focus=map-'+shop+'" data-race-map="map-'+shop+'">정비소 지도 열기 ↗</a>'
  const heading='SFB 1000 · 속도 8.4와 가속도 9.1은 어디서 볼까?'
  const body=`<div class="gp-boost">
   <div class="gp-readings">
    <div>선물형 · 림 색상 화면<strong>${b.speed} / ${b.accel}</strong></div>
    <div>일반형 · 부스트 화면<strong>8.4 / 9.1</strong></div>
   </div>
   <p>일반형 872점 세팅은 부스트 메뉴에서만 속도와 가속도에 파란색으로 0.2씩 더해져요. <b>드레콴 선물형에서 같은 표시가 뜨는지는 미확인</b>이에요. 림 색상 화면만으로는 니트로 장착 여부를 알 수 없어요.</p>
   <div class="gp-workshop" data-photo-group>
    ${figure(atlas(shop),'투 휠 퓨리 · Open GTA 6 Map')}
    <div><b lang="en">Two Wheel Fury Motorsports</b><span>바이스 시티 사우스사이드 서쪽<br>SW 3rd Avenue 운하 근처</span>${shopLink}</div>
   </div>
   <p><b>이미 872점이라면</b> 성능(Performance) → 부스트(Boost) → 니트로 부스트(Nitrous Boost)에서 장착 표시와 파란 수치를 확인하세요. 미장착이면 ${price(nitro)}예요. 니트로는 사용하는 동안만 효과가 있고 도로 점수는 그대로예요.</p>
   <p><b>PS5 기본 조작</b> 직선에서 <kbd>R2</kbd>로 가속하면서 왼쪽 스틱(<kbd>L3</kbd>)을 길게 눌러 주세요. 경적만 울리면 가속 여부와 니트로 장착 상태부터 확인하세요.</p>
   <details class="gp-parts"><summary>순정부터 872점까지 · 부품 5개 ${price(parts.cost)}</summary>
    <p>같은 수치가 나오는 선물형 도로 세팅 예시예요. 등록비는 별도이고 니트로까지 더하면 ${price(parts.cost+nitro)}예요.</p>
    <p><b>휠</b> Pro Builds → Wheel Kits → Track Racing Setup(트랙 레이싱, $4,400)을 적용한 뒤 스포츠 타이어를 확인하세요. 휠 키트를 바꾸면 타이어가 초기화될 수 있어요.</p>
    <p><b>성능</b> 엔진 4단계($5,000), 터보($5,400), 변속기 3단계($3,700)를 선택하세요. 배기구는 테이퍼형 소음기(Tapered Silencer, $470)로 맞추세요.</p>
    <p>이미 개별 부품을 맞췄다면 엘리트 풀 키트는 건너뛰세요. 풀 키트를 적용하면 기존 부품이 바뀔 수 있어요.</p>
   </details>
  </div>`
  return inRace?'<details class="rf-lesson"><summary>'+heading+'</summary>'+body+'</details>':'<h3>'+heading+'</h3>'+body
 }
 function report({locationPhoto,diagram}){
  if(diagram)return figure(...diagram)
  if(!locationPhoto)return ''
  const [pin,caption]=locationPhoto
  return figure(atlas(pin),caption+' · Open GTA 6 Map')
 }
 function lead(src,section,title){
  return '<div class="gp-banner"><img alt="" referrerpolicy="no-referrer" src="'+esc(src)+'"><div><span>GTA6 KOREA &nbsp; / &nbsp; '+esc(section)+'</span><h1>'+esc(title)+'</h1></div></div>'
 }
 function references(g){
  if(!g.references)return ''
  const links=g.references.map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>')
  return '<h3>참고 자료 · <time datetime="'+esc(g.updated)+'">'+esc(g.updated)+'</time></h3><div class="media-tools">'+links.join('')+'</div>'
 }
 window.GuidePhotos={fieldMetrics,fieldRecord,boostGuide,references,lead,markings,trackerCheck,report,atlas,still,gun,guide,covers,image,figure,pair,step,mount}
})()
