// One history entry per chapter / pack selection. Progress is only a starting suggestion.
const Unlocks=(()=>{
 'use strict'
 const {chapters:sections,packs}=D.field
 const short={ultimate:'얼티밋',vintage:'빈티지'}
 const jumps={
  'story-feng-shui':['fishing-cal','캘의 도전'],
  'map-fence-010':['hunting-bret','타겟 덱 순서'],
  'story-thrillbillies':['racing-mud','머드 클럽 경주'],
  'map-race-045':['racing-street','도심 레이싱'],
  'map-gym-005':['gyms','다른 헬스장']
 }
 function recent(){
  try{
   const n=(unlockProgressCache||JSON.parse(localStorage.getItem('leonida-progress-1')))?.chapter
   if(Number.isInteger(n)&&sections[n-1])return n
  }catch{}
  return 1
 }
 function route(hash){
  if(hash==='chapters')return {unlockChapter:recent()}
  if(hash==='packs')return {pack:'ultimate'}
  const m=/^chapter-([1-5])$/.exec(hash)
  if(m)return {unlockChapter:+m[1]}
  const p=/^pack-(ultimate|vintage)(?:-([1-5]))?$/.exec(hash)
  if(!p)return
  const pack=p[1],data=packs.find(t=>t.id===pack)
  if(data)return {pack,unlockChapter:data.items.some(x=>x.chapter===+p[2])?+p[2]:0}
 }
 function fragment(){
  if(S.pack)return 'pack-'+S.pack+(S.unlockChapter?'-'+S.unlockChapter:'')
  return 'chapter-'+S.unlockChapter
 }
 function go(hash){
  const opts=route(hash)
  if(!opts||page==='unlocks'&&fragment()===hash)return
  navigate('unlocks',opts)
 }
 function shortcuts(){
  return btn('unlocks:chapters',I('KeyRound',18)+'챕터 해금','', '챕터별 해금','style="--tint:#ff99bc"')+
   btn('unlocks:packs',I('PackageOpen',18)+'유료 팩','','유료 콘텐츠','style="--tint:#ccb1ff"')
 }
 function edition(g){
  const p=packs.find(t=>t.id===g.edition)
  return p?btn('unlocks:pack-'+p.id,(p.id==='vintage'?p.name:'얼티밋 에디션')+' 특전 '+I('ChevronRight',14),'unlock-edition'):''
 }
 function locationNote(g){
  if(['garage-019','standout-vehicle-223'].includes(g.mid))return 'GTA+ 회원은 3챕터 「자동차 서비스」 이후 칼레도니아 대로 차고에서 벤투라스 불러바드 엘레지를 받을 수 있어요.'
  const special=packs.find(t=>t.items.some(x=>x.links.includes(g.id)))
  if(special){
   const p=special.items.find(x=>x.links.includes(g.id))
   return e((g.edition?'':short[special.id]+' 특전 · ')+p.when+' · '+p.steps.join(' '))
  }
  const rec=sections.flat().find(c=>c.links.includes(g.id))
  if(rec)return e(rec.note)
  if(g.mid==='race-031')return '겔혼 레이스웨이의 주최자를 찾아 입문 경주와 참가할 수 있는 코스를 확인하세요.'
  return '같은 물품을 여러 곳에서 발견할 수 있어요.'
 }
 function related(g){
  const chapter=sections.findIndex(s=>s.some(c=>c.links.includes(g.id)))+1
  let html=chapter?btn('unlocks:chapter-'+chapter,I('KeyRound',15)+chapter+'챕터 해금 보기','chip'):''
  for(const p of packs){
   const bonus=p.items.find(x=>x.links.includes(g.id))
   if(bonus&&!g.edition)html+=btn('unlocks:pack-'+p.id+(bonus.chapter?'-'+bonus.chapter:''),I('PackageOpen',15)+short[p.id]+' 특전 보기','chip')
  }
  if(['story-veteran-hunted','story-brets-hunting-decks','outfit-bret-camo','car-all-terrain-2'].includes(g.id))html+=btn('read:hunt-guide','사냥 공략과 판매가 '+I('ArrowRight',14),'chip')+btn('activity:hunting-bret','브렛의 타겟 덱 15개 '+I('ArrowRight',14),'chip')
  if(g.mid==='race-031')html+=btn('activity:racing-track','겔혼 자동차 경주 '+I('ArrowRight',14),'chip')
  if(['map-garage-019','map-standout-vehicle-223','ride-annis-venturas-blvd-elegy-90','story-car-service'].includes(g.id))
   html+=btn('read:gta-plus','GTA+ 무료 1개월과 차고 받기 '+I('ArrowRight',14),'chip')
  return html?'<div class="lineup unlock-related">'+html+'</div>':''
 }
 const select=(hash,content,on)=>btn('unlocks:'+hash,content,'','','aria-pressed="'+on+'"')
 function links(ids){
  let buttons=''
  for(const id of ids){
   const item=index.get(id)
   if(!item)continue
   const label=name(item)
   buttons+=btn('guideItem:'+id,I(item.atlas?'MapPin':isStory(item)?'BookOpen':'ArrowRight',15)+e(label),'',(item.atlas?'지도 위치 · ':isStory(item)?'미션 · ':'공략 · ')+label)
  }
  const jump=!S.pack&&ids.map(k=>jumps[k]).find(Boolean)
  if(jump)buttons+=btn('activity:'+jump[0],I('Map',15)+jump[1])
  return '<div class="u-links">'+buttons+'</div>'
 }
 function card(c){
  const kind=c.kind||'특전'
  return '<article data-kind="'+kind+'">'+window.ChapterArt.card(c)+'<div class="u-when"><b>'+kind+'</b>'+e(c.when)+'</div><h3>'+e(c.title)+'</h3>'+
    (c.steps?'<ol>'+c.steps.map(s=>'<li>'+e(s)+'</li>').join('')+'</ol>':'<p>'+e(c.note)+'</p>')+links(c.links)+'</article>'
 }
 const plusLink=()=>btn('read:gta-plus',I('KeyRound',18)+'<span><b>GTA+ 멤버십</b> 무료 1개월 대상과 3챕터 엘레지·차고</span>'+I('ChevronRight',17),'u-bonus')
 function chapterView(n){
  const choose=sections.map((s,i)=>select('chapter-'+(i+1),(i+1)+'챕터',n===i+1)).join('')
  const bonuses=packs.map(p=>{
   const bonus=p.items.filter(it=>it.chapter===n)
   if(!bonus.length)return ''
   const text=p.id==='vintage'?'스태니어 수령 후 복장·헤어·무기 패턴':({1:'전용 매장, 집 앞 이동수단과 개조 키트',2:'시그니처 무기와 와이먼의 복원 의뢰',4:'바이스 시티 스타일과 타이푼 스콸로',5:'그로티 치타 프레치오사'})[n]
   return btn('unlocks:pack-'+p.id+'-'+n,I('PackageOpen',18)+'<span><b>'+short[p.id]+' 보유 시</b> '+e(text)+'</span>'+I('ChevronRight',17),'u-bonus')
  }).join('')
  return '<div class="u-choice" role="group" aria-label="스토리 챕터">'+choose+'</div>'+
   '<h2>'+n+'챕터 · '+e(chapters[n])+'</h2><p class="u-lead">매장마다 취급하는 상품이 달라요. 아래에서 방문 추천 시점과 임무·문자 등 실제 해금 조건을 구분해 확인하세요.</p>'+
   bonuses+(n===3?plusLink():'')+'<div class="u-grid">'+sections[n-1].map(card).join('')+'</div>'
 }
 function packView(id,n){
  const p=packs.find(t=>t.id===id)
  const options=packs.map(t=>select('pack-'+t.id,'<span>'+e(t.name)+'</span><b>'+f(t.price)+'원</b>',id===t.id)).join('')
  const chapters=[...new Set(p.items.map(i=>i.chapter).filter(Boolean))].sort()
  const controls=select('pack-'+p.id,'전체',!n)+chapters.map(i=>select('pack-'+p.id+'-'+i,i+'챕터',i===n)).join('')
  const items=p.items.filter(i=>!n||i.chapter===n)
  return '<div class="u-products" role="group" aria-label="추가 콘텐츠 선택">'+options+'</div>'+
   '<p class="u-caption">한국 PS5 스토어 표시가 기준 · 실제 판매가는 달라질 수 있어요. 게임 내 달러와 별개예요.</p>'+plusLink()+
   '<div class="u-intro"><h2>'+e(p.name)+'</h2><p>'+e(p.summary)+'</p><ul>'+p.notes.map(s=>'<li>'+e(s)+'</li>').join('')+'</ul>'+
   '<a href="'+e(p.store)+'" target="_blank" rel="noopener noreferrer">PS Store에서 상품 확인 '+I('ExternalLink',14)+'</a></div>'+
   '<div class="u-choice" role="group" aria-label="수령 시점">'+controls+'</div>'+
   (p.items.some(x=>!x.chapter)&&!n?'<p class="u-caption">첫 등장 시점이 불분명한 특전은 전체 목록 끝에 있어요.</p>':'')+
   '<div class="u-grid">'+items.map(card).join('')+'</div>'
 }
 // Surface relevant map themes, chapters and add-ons alongside existing home search results.
 function suggestions(query){
  const q=norm(query)
  if(q.length<2)return ''
  const found=[]
  for(const [key,label] of [['hunting','사냥'],['racing','레이싱'],['gyms','헬스장']]){
   if(norm(label).includes(q)||Object.values(D.field[key].points).some(p=>norm(p.name+' '+p.tags+' '+p.hint).includes(q)))
    found.push(btn('activity:'+key,I('Map',14)+label,'chip'))
  }
  sections.forEach((cards,i)=>{
   if(cards.some(c=>norm((i+1)+'챕터 '+c.title+' '+c.when+' '+c.note).includes(q)))
    found.push(btn('unlocks:chapter-'+(i+1),(i+1)+'챕터 해금','chip'))
  })
  for(const p of packs){
   if(norm('유료 팩 '+p.name+' '+p.summary).includes(q)||p.items.some(x=>norm(x.title+' '+x.steps.join(' ')).includes(q)))
    found.push(btn('unlocks:pack-'+p.id,I('PackageOpen',14)+short[p.id]+' 특전','chip'))
  }
  return found.length?'<div class="lineup unlock-related">'+found.join('')+'</div>':''
 }
 function render(){
  const paid=!!S.pack
  $('unlocks').hidden=false
  $('unlocks').innerHTML='<div class="u-shell"><div class="u-head"><h1>'+I(paid?'PackageOpen':'KeyRound',25)+(paid?'유료 콘텐츠':'챕터별 해금')+'</h1>'+
   btn('unlocks:'+(paid?'chapters':'packs'),(paid?'챕터별 해금':'유료 콘텐츠')+I('ArrowRight',16))+'</div>'+
   (paid?packView(S.pack,S.unlockChapter):chapterView(S.unlockChapter))+'</div>'
  window.GuidePhotos.mount($('unlocks'),(photos,n)=>travel(()=>displayPopup({raw:'worldLight',photos,n})))
 }
 return {route,fragment,go,shortcuts,edition,locationNote,related,render,suggestions}
})()
