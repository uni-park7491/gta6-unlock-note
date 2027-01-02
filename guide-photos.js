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
   '<div class="gp-metrics">'+fieldMetrics(b)+'</div><p>'+esc(b.note)+'</p></section>'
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
 window.GuidePhotos={fieldMetrics,fieldRecord,references,lead,markings,trackerCheck,report,atlas,still,gun,guide,covers,image,figure,pair,step,mount}
})()
