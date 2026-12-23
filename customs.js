// Vehicle appearance evidence is keyed to acquisition guides, not to shared performance models.
;(()=>{
 'use strict'
 const rows=window.CustomRecords
 const films=window.ScreenCars.entries,shops=window.ScreenCars.shops
 const guides=new Map(D.guides.map(g=>[g.id,g]))
 const lookup=new Map(rows)
 const comet='ride-pfister-comet-88'
 const labels=window.CustomLabels
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const norm=s=>s.toLowerCase().normalize('NFC').replace(/코멧/g,'코메트').replace(/보디/g,'바디').replace(/ß/g,'ss').replace(/[^가-힣ㄱ-ㅎa-z0-9]/g,'')
 const out=(url,title)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+' ↗</a>'
 const renderLink=(id,title,interactive)=>interactive?'<button type="button" data-act="guideItem:'+id+'">'+esc(title)+' →</button>':'<a href="#'+id+'">'+esc(title)+'</a>'
 const search=new Map()
 for(const r of rows.values()){
  for(const key of r.also||[])lookup.set(key,r)
  const film=films.get(r.id),g=guides.get(r.id)
  const model=D.vehicles.models[D.vehicles.index[r.id]]
  search.set(r.id,norm([g.title,g.en,film?.words,r.feature,r.how,r.limit,r.words,labels[r.kind],window.RealCars.words(model)].join(' ')))
 }
 const words=id=>{
  const r=lookup.get(id)
  return r?[r.feature,r.words,labels[r.kind],'튜닝'].join(' '):''
 }
 const tag=r=>'<span class="cx-tag" data-kind="'+r.kind+'">'+labels[r.kind]+'</span>'
 function sources(r){
  return out(r.source,r.evidence?'일반형 부품표':'근거 보기')+(r.evidence?out(r.evidence,'와이드바디 사진·제보')+out('https://www.reddit.com/r/GTACars/comments/1ybkw28/widebody_pfister_88_comet/','등록 제보 정정'):'')
 }
 const rwbClip=()=>'<div class="cx-clip">도움이 될 만한 영상　@justnaeemx '+out('https://www.instagram.com/reel/Dg2_Bn2xGDK/','영상 보기')+'</div>'
 const rwbNote='RWB는 외형을 부르는 별칭이에요. 아래 릴스의 차량을 어떤 방법으로 얻었는지는 공개된 장면만으로 알 수 없어요.'
 function links(r,interactive){
  const shop=shops[r.shop]
  const glitch=r.glitch?(interactive?'<button type="button" data-act="glitch:'+r.glitch+'">글리치 제보 보기 →</button>':'<a href="/bugs/vehicles?glitch='+r.glitch+'">글리치 제보 보기</a>'):''
  return '<div class="cx-links">'+glitch+(shop?(interactive?'<button type="button" data-act="guideMap:map-'+shop[0]+'">'+esc(shop[2])+' 지도 →</button>':'<a href="/map?focus=map-'+shop[0]+'">'+esc(shop[2])+' 지도</a>'):'')+sources(r)+'</div>'
 }
 function panel(id,interactive=true,short=false){
  const r=lookup.get(id)
  if(!r)return ''
  const isComet=r.id===comet
  const title=isComet?'4챕터 코메트로 RWB를 만들 수 있나요?':r.feature
  const label=isComet?'정비소에서 같은 와이드바디로 바꾸는 방법은 확인되지 않았어요.':''
  if(short)return '<details class="cx-panel"><summary>'+esc(title)+' · 개조 범위</summary>'+tag(r)+'<p>'+esc(r.how)+'</p><p>'+esc(r.limit)+'</p></details>'
  return '<section class="cx-panel" data-custom-id="'+r.id+'">'+tag(r)+'<h3>'+esc(title)+'</h3>'+
   (label?'<strong>'+label+'</strong>':'')+'<p>'+esc(r.how)+'</p><p>'+esc(r.limit)+'</p>'+
   (isComet?'<p>'+rwbNote+'</p>':'')+
   links(r,interactive)+(isComet?rwbClip():'')+'</section>'
 }
 function card(r,interactive){
  const film=films.get(r.id),g=guides.get(r.id),isComet=r.id===comet
  const url=r.photo||film?.image||g.pics.find(([t])=>t==='차량')[1]
  const caption=r.caption||film?.work||g.en
  const description=isComet?'일반형 위치':film?'작품 사진과 공략':r.glitch&&!r.id.startsWith('car-')?'일반형 공략':'획득 공략'
  return `<article class="cx-row" data-case="${r.id}" data-kind="${r.kind}">
   <div class="cx-title"><div data-photo-group>${window.GuidePhotos.image(url,r.feature+' · '+caption)}</div>
   <div>${tag(r)}<h2>${esc(r.feature)}</h2><small>${esc(caption)}</small></div></div>
   <div class="cx-copy"><p>${esc(r.how)}</p><p class="cx-limit"><b>${isComet?'와이드바디는?':'확인할 점'}</b> ${esc(r.limit)}</p>
   ${isComet?'<p class="cx-note">'+rwbNote+'</p>':''}</div>
   <div class="cx-foot"><div class="cx-links">${renderLink(g.id,description,interactive)}${isComet?renderLink('story-company-cars','법인 차량 5대 비교',interactive):''}</div>
   ${links(r,interactive)}${isComet?rwbClip():''}</div></article>`
 }
 const npc=`<section class="cx-npc"><strong>영상에서 주인공이 NPC처럼 보이는 이유</strong>
  <p>주인공의 캐릭터 모델을 바꿔 루시아 대신 맨디가 보이게 한 비공식 사례가 있어요. 옷장이나 미용실에서 그 인물을 해금하는 경로는 확인되지 않았어요. 시연만으로 음성이나 임무 진행이 그대로 유지되는지도 알 수 없어요.</p>
  <p>PS5 약관은 시스템의 보안 기능을 우회하는 도구 사용을 금지해요. 외부 편집 후 저장 파일이나 계정이 안전하다고 보장할 수 없어요.</p>
  <div class="cx-links">${out('https://games.gg/news/grand-theft-auto-6-character-swap-mod/','외형 교체 보도')}${out('https://www.playstation.com/ko-kr/legal/ps5-ssla/','PS5 약관 2조')}</div></section>`
 const chips={all:'전체',films:'작품 차량',...labels}
 function html(interactive){
  return `<article class="learn cx-page">
   <div class="lr-lead"><span>차량 도감　/　외형 가이드　·　2026.12.24</span><h1>특수 튜닝, 어디까지 될까?</h1>
   <p>정비소에서 바꿀 수 있는 부품과 처음부터 달려 있는 부품을 비교해 보세요.</p></div>
   <div class="cx-tools" hidden>
    <label>차량·작품 검색<input type="search" autocomplete="off" maxlength="70" placeholder="RWB, 이니셜 D, 와이드바디"></label>
    <div role="group" aria-label="외형과 획득 방식">${Object.entries(chips).map(([k,t])=>'<button type="button" data-kind="'+k+'">'+t+'</button>').join('')}</div>
    <div class="cx-count"><span role="status"></span><button type="button">초기화</button></div>
   </div>
   <p class="cx-read">글리치와 세이브 편집은 제보된 사례예요. 유일한 방법인지, 최신 버전에서도 되는지는 확인되지 않았어요.</p>
   <section class="cx-grid" aria-label="차량별 개조 범위">${[...rows.values()].map(r=>card(r,interactive)).join('')}</section>
   <div class="cx-context">${npc}</div>
   <div class="lr-links"><a href="#screen-cars">작품과 게임 사진 비교</a><a href="#garage">차량 도감</a><a href="#bugs-vehicles">차량 글리치</a></div>
  </article>`
 }
 function mount(root,{S,checkpoint}){
  const tools=root.querySelector('.cx-tools'),input=tools.querySelector('input')
  const cards=[...root.querySelectorAll('[data-case]')],buttons=[...tools.querySelectorAll('[data-kind]')]
  const reset=tools.querySelector('.cx-count button')
  const context=root.querySelector('.cx-context')
  let kind=Object.hasOwn(chips,S.customKind)?S.customKind:'all'
  input.value=S.customTerm||''
  tools.hidden=false
  function update(){
   const tokens=input.value.trim().split(/\s+/).map(norm).filter(Boolean)
   let n=0
   for(const el of cards){
    const id=el.dataset.case
    const show=kind==='all'||(kind==='films'?films.has(id):kind===el.dataset.kind)
    el.hidden=!show||!tokens.every(t=>search.get(id).includes(t))
    if(!el.hidden)n++
   }
   for(const b of buttons)b.setAttribute('aria-pressed',String(kind===b.dataset.kind))
   const showNPC=tokens.length>0&&['all','edit'].includes(kind)&&tokens.every(t=>norm(context.textContent+' NPC 교체 세이브 편집').includes(t))
   context.hidden=!showNPC
   tools.querySelector('[role=status]').textContent=n?'차량 '+n+'대':showNPC?'관련 외형 정보':'일치하는 차량이 없어요'
   reset.hidden=!input.value&&kind==='all'
   S.customTerm=input.value
   S.customKind=kind
   checkpoint()
  }
  for(const b of buttons)b.onclick=()=>{kind=b.dataset.kind;update()}
  reset.onclick=()=>{kind='all';input.value='';update()}
  input.oninput=update
  update()
 }
 window.Customs={
  id:'customs',path:'/vehicles/customs',title:'GTA6 특수 튜닝 · ’88 코메트 RWB와 작품 차량',
  description:'4챕터 피스터 ’88 코메트의 와이드바디와 작품 차량 15대의 개조 범위, 무늬 해금, 유료 특전, 글리치 제보와 세이브 편집 사례를 비교하세요.',
  keywords:'포르쉐911RWB RWB 피스터88코메트 88코멧 코메트88 와이드보디 와이드바디 Pisswasser 특수차 일반개조 일반튜닝 개조범위 외형튜닝 무늬해금 리버리 세이브편집 NPC교체 NPC외형 주인공외형 캐릭터교체',
  panel,lookup,words,npc,html:html(true),staticHTML:()=>html(false),mount
 }
})()
