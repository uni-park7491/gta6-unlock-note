// Curated snapshots. Reports are never inferred to be fixes by matching dates.
const Bulletins=(()=>{
 const {checked,patches,issues,glitches,sections:glitchSections}=window.GTA_UPDATES
 const root=()=>document.getElementById('bulletins')
 const date=d=>d.replaceAll('-','.')
 const patchFor=i=>['수정','개선'].includes(i.status)?patches.find(p=>p.date===i.date):null
 const labels={수정:'수정 완료',개선:'개선',제보:'이용자 제보',중단:'중단 제보',실패:'패치 후 실패',재현:'매체 재현',미확인:'재현 미확인'}
 const sections={...glitchSections,issues:'일반 버그'}
 const byId=new Map(glitches.map(g=>[g.id,g]))
 const sectionFor=i=>Object.keys(sections).find(key=>sections[key]===i.topic)
 const groups=Object.fromEntries(Object.entries(sections).map(([key,topic])=>[key,key==='issues'?issues:glitches.filter(i=>i.topic===topic)]))
 const topics=['미션','저장','지도·화면','차량','기타']
 const scoped=()=>S.patch||S.mission
 function entries(){
  if(S.patch)return issues.filter(i=>patchFor(i)?.date===S.patch)
  if(S.mission)return issues.filter(i=>i.mission===S.mission)
  return S.section?groups[S.section]:[...glitches,...issues]
 }
 const filter=(id,all,options,v)=>sel(id,[['',all],...options.map(k=>[k,labels[k]||k])],v,all)
 const missionLink=g=>issues.some(i=>i.mission===g.id)?
  btn('issueMission:'+g.id,I('Bug',17)+'관련 버그와 패치 확인'+I('ChevronRight',15),'discuss-link issue-link'):''
 const relatedGuides={
  outfits:['catlink:의상','의상 공략'],
  bank:['read:fleeca-vcia','공항 플리카 은행 공략'],
  weapons:['read:weapons','무기 도감과 개조'],
  hunting:['read:hunt-guide','사냥 공략'],
  fishing:['activity:fishing','낚시터 지도']
 }
 function guideLink(i){
  const guide=i.mission&&index.has(i.mission)?['guideItem:'+i.mission,name(index.get(i.mission))+' 공략']:relatedGuides[i.relatedGuide]
  return guide?btn(guide[0],I('BookOpen',16)+e(guide[1])+I('ChevronRight',13),'issue-guide'):''
 }
 const fragment=()=>page+(S.patch?'-'+S.patch:S.mission?'-mission-'+S.mission:S.section?'-'+S.section:'')
 function route(hash,reportId){
  const match=/^(bugs|updates)-(.+)$/.exec(hash)
  if(!match)return
  const [,target,key]=match
  if(patches.some(p=>p.date===key))return {target,patch:key}
  if(target==='bugs'&&Object.hasOwn(sections,key)){
   const selected=groups[key].find(g=>g.id===reportId&&byId.has(g.id))
   return {target,section:key,...(selected?{expanded:[selected.id]}:{})}
  }
  if(target==='bugs'&&key.startsWith('mission-')&&issues.some(i=>i.mission===key.slice(8)))return {target,mission:key.slice(8)}
 }
 function openReport(id){
  const item=byId.get(id)
  if(item)navigate('bugs',{section:sectionFor(item),expanded:[id]})
 }
 function focusReport(id){
  const el=Array.from(root().querySelectorAll('details[data-glitch][open]')).find(d=>d.dataset.glitch===id)
  el?.closest('article')?.scrollIntoView({block:'start'})
  el?.querySelector('summary')?.focus({preventScroll:true})
 }
 function link(){
  const id=S.expanded?.at(-1)
  return S.section&&byId.has(id)&&sectionFor(byId.get(id))===S.section&&
   groups[S.section].length>1&&matches(byId.get(id))?'?glitch='+encodeURIComponent(id):''
 }
 function videos({clip,youtube}){
  const watch=(href,label)=>'<a href="'+e(href)+'" target="_blank" rel="noopener noreferrer" aria-label="'+e(label)+' 영상 보기 (새 탭)">영상 보기 <span aria-hidden="true">↗</span></a>'
  const reel=clip?'<div class="dr-reel"><strong>@'+e(clip.account)+'</strong>'+
   watch('https://www.instagram.com/reel/'+clip.reel+'/','@'+clip.account+' 인스타그램')+'</div>':''
  const yt=youtube?.channel&&/^[\w-]{11}$/.test(youtube.id||'')?'<div class="dr-reel"><div><strong>'+e(youtube.channel)+'</strong>'+
   '<small>YouTube'+(youtube.title?' · '+e(youtube.title):'')+'</small></div>'+
   watch('https://www.youtube.com/watch?v='+youtube.id+(youtube.start?'&t='+youtube.start+'s':''),[youtube.channel,'유튜브',youtube.title].filter(Boolean).join(' '))+'</div>':''
  return reel||yt?'<footer class="issue-video"><h3 class="issue-sub">도움이 될 만한 영상</h3>'+reel+yt+'</footer>':''
 }
 function reportDetails(i){
  const video=videos(i)
  const steps=i.steps?.length?'<ol class="issue-steps">'+i.steps.map(([title,text])=>'<li><h3>'+e(title)+'</h3><p>'+e(text)+'</p></li>').join('')+'</ol>':''
  const article=i.article==='tactical'?btn('read:tactical',I('BookOpen',15)+e(i.articleLabel||'전술 장비 공략')+I('ChevronRight',14),'issue-guide'):''
  if(!i.detail&&!steps&&!video&&!article)return ''
  const guide=i.guide?btn('guideItem:'+i.guide,I('KeyRound',15)+e(i.guideLabel)+I('ChevronRight',14),'issue-guide'):''
  const related=byId.get(i.related)
  const next=related?btn('glitch:'+related.id,I('ArrowRight',15)+e(related.title),'issue-guide'):''
  const links=guide||article||next?'<div class="issue-links">'+guide+article+next+'</div>':''
  const heading=i.nearbyLabel?'<h3 class="issue-sub">'+e(i.nearbyLabel)+'</h3><p>'+e(i.nearbyNote)+'</p>':''
  const nearby=i.nearby?'<div class="issue-links">'+i.nearby.map(([id,label])=>btn((i.nearbyLabel?'guideMap:':'guideItem:')+'map-'+id,I('MapPin',15)+e(label),'issue-guide')).join('')+'</div>':''
  return '<details data-glitch="'+e(i.id)+'"'+(S.expanded?.includes(i.id)?' open':'')+'><summary>'+(steps?'준비물과 진행 순서':'상황과 확인 방법')+I('ChevronDown',16)+'</summary>'+
   (i.detail?'<p>'+e(i.detail)+'</p>':'')+window.GuidePhotos.report(i)+steps+links+heading+nearby+Pulse.panel('glitch-'+i.id)+video+'</details>'
 }
 function card(i){
  const p=patchFor(i)
  const tag=i.date?'<time datetime="'+i.date+'">'+date(i.date)+'</time>':''
  const detail=reportDetails(i)
  return '<article class="issue-card"><div class="issue-tag"><b data-state="'+i.status+'">'+labels[i.status]+'</b><span>'+e(i.topic)+'</span><span>'+e(i.platform)+'</span>'+tag+'</div>'+
   '<h2>'+e(i.title)+'</h2><p>'+e(i.text)+'</p>'+
   (detail&&i.when?'<small>'+I('Clock3',13)+e(i.when)+'</small>':'')+detail+
   (p?'<div class="issue-links">'+guideLink(i)+btn('patchNotes:'+p.date,'패치 내용'+I('ChevronRight',14))+'</div>':'')+'</article>'
 }
 function searchKey(i){
  const p=patchFor(i)
  const extra=i.topic==='지도·화면'?'지도 화면 맵 그래픽':''
  const money=i.topic===sections.money?'돈복사버그 돈버그'+(i.id.startsWith('bag-')?' 가방복사 가방복제':''):''
  const searchable=[i.title,i.text,i.platform,i.topic,i.date,labels[i.status],p?.ps,p?.xbox,extra,i.when,i.detail,i.terms,i.steps?.flat(),i.clip?.account,i.youtube?.channel,i.youtube?.title,i.articleLabel,i.nearby?.map(a=>a[1]),i.detail?'글리치':'',money].join(' ')
  return norm(searchable+(/깜박|번쩍/.test(searchable)?' 깜박임':''))
 }
 function titleFirst(rows,words){
  const hits=[],others=[]
  for(const row of rows){
   const title=norm(row.title)
   const group=words.every(w=>title.includes(w))?hits:others
   group.push(row)
  }
  return hits.concat(others)
 }
 // This is an editorial check, separate from versioned releases and their issue counts.
 const holiday={
  date:'2026-12-26',
  title:'크리스마스 미션의 10만 달러, 실제 보상인가요?',
  terms:'GTA6 GTA VI 크리스마스 업데이트 크리스마스 패치 성탄절 눈 내리는 바이스 시티 폭설 겨울 이벤트 산타 미션 산타 공장 선물 10만 달러 $100,000 의상 보상 futglenn 크리스마스 하우스 키 렌토 선셋 드라이브 루돌프 타오 축제 푸들 Christmas House snow',
  html(interactive=false){
   const source=(url,text)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+text+' ↗</a>'
   const mapLink=(id,label)=>interactive?btn('guideMap:map-'+id,I('MapPin',16)+label):'<a href="/map?focus=map-'+id+'">'+label+'</a>'
   const boat=interactive?btn('guideItem:car-leonida-man-26','루돌프 타오 공략'+I('ChevronRight',15)):'<a href="/vehicles/car-leonida-man-26">루돌프 타오 공략</a>'
   return `<article class="holiday-check">
    <div class="holiday-kicker">스토리 모드 · 사실 확인 <time datetime="${this.date}">${date(this.date)}</time></div>
    <h2>${this.title}</h2>
    <p><strong>팬이 구상한 미션이에요.</strong> 선물을 모아 산타 공장에 가면 10만 달러와 제이슨·루시아 전용 의상을 받는다는 설정은 작성자가 직접 아이디어라고 밝혔어요. ${source('https://www.instagram.com/p/Dg5okffgOMW/','@futglenn 원문')}</p>
    <p>GTA6 스토리 모드에 눈이 내린다는 공식 발표는 아직 확인되지 않았어요. 최근 보도된 바이스 시티 설경 영상에서는 모드로 눈 효과를 켰어요. 록스타가 발표한 연말 이벤트는 ${source('https://www.rockstargames.com/newswire/article/5175ak3855oa57/enjoy-the-holidays-in-gta-online-with-a-free-maibatsu-monstrociti','GTA 온라인')}에서 열려요.</p>
    <div class="holiday-walk">
     <figure><img src="https://fbritoferreira.github.io/gta6/screenshots/waink-curiosity-031.webp" loading="lazy" decoding="async" alt="키 렌토 크리스마스 하우스" referrerpolicy="no-referrer"><figcaption>${source('https://github.com/fbritoferreira/gta6','Open GTA 6 Map')} · ${source('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}</figcaption></figure>
     <div><h3>밤에 가볼 곳 · 키 렌토 크리스마스 하우스</h3>
      <p>제이슨의 첫 집에서 남서쪽으로 약 800m, 배저 R&amp;D 타워를 조금 지나 선셋 드라이브 물가를 보세요. 지붕에 순록이 있는 집은 일 년 내내 해가 지면 불이 켜져요.</p>
      <ol><li>길에서 <strong>집 정면</strong>이 다 보이게 서세요. 방향키 ↑를 길게 눌러 WAiNK를 열고 R1(PS5) 또는 RB(Xbox)로 스캔하세요. 보트가 가리면 옆으로 비켜 보세요.</li>
       <li>트레일러 위 보트 <strong>루돌프 타오</strong>도 따로 스캔하세요.</li>
       <li>마당의 <strong>축제 푸들</strong>은 가까이 가서 관찰(Study)하면 동물 도감에 기록돼요.</li></ol>
      <div class="holiday-links">${mapLink('waink-curiosity-031','집 위치 보기')}${boat}</div>
     </div>
    </div>
    <div class="holiday-walk">
     <figure><img src="https://fbritoferreira.github.io/gta6/screenshots/gta6-hidden-package-258.webp" loading="lazy" decoding="async" alt="안티 슈거 저택의 빨간 차가 있는 루어 차고" referrerpolicy="no-referrer"><figcaption>${source('https://github.com/fbritoferreira/gta6','Open GTA 6 Map')} · ${source('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}</figcaption></figure>
     <div><h3>사탕 지팡이 루어로 캔디 피시 문신 해금하기</h3>
      <ol><li>앰브로시아 남서쪽 <strong>안티 슈거 저택</strong> 뒤 흰색 차고로 가세요. 빨간 차를 지나 창문 아래 작업대에서 캔디 케인 루어를 챙기세요.</li>
       <li>제이슨으로 배를 타고 리오나이다 호수 남쪽 수역 한가운데로 나가세요. 낚시터 안내가 뜨면 닻을 내리고 전용 루어를 장착하세요. 분홍색 캔디 피시를 낚으면 캘에게 보낼 사진을 찍고 놓아주세요.</li>
       <li>앰브로시아의 블러드 슈거 타투에 들러 <strong>오른팔 → 캔디 피시(Candy Fish)</strong>를 고르세요. 시술 비용은 $855예요.</li></ol>
      <div class="holiday-links">${mapLink('hidden-package-258','루어 차고')}${mapLink('fishing-017','낚시터')}${mapLink('tattoo-010','타투숍')}</div>
     </div>
    </div>
    <footer>${source('https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s','GTA6 패치 노트')}
     ${source('https://www.gtabuddy.com/verify/gta-6-christmas-update/','눈 영상 확인')}
     ${source('https://insider-gaming.com/christmas-house-gta-6/','집 위치와 사진')}
     ${source('https://vicecitypedia.com/en/guides/christmas-house/','도감 등록 방법')}
     ${source('https://gta6-japan.com/en/guides/candy-cane-lure-candy-fish/','루어와 낚시터 위치')}
     ${source('https://bloxodes.com/articles/gta-6-candy-fish-tattoo','캔디 피시와 문신 가격 화면')}
     ${source('https://www.youtube.com/watch?v=bxjQJlDmPqQ&amp;t=84s','@ApeKnightGaming · 차고 영상 보기')}
     ${source('https://www.youtube.com/watch?v=KIGWASy3xs4','@MonFacts · 낚시 영상 보기')}</footer>
   </article>`
  }
 }
 let reportIndex
 function searchReports(words){
  reportIndex??=[{key:norm(holiday.title+' '+holiday.terms),title:holiday.title,act:'nav:updates',section:'업데이트 소식'},...glitches.map(i=>({key:searchKey(i),title:i.title,act:'glitch:'+i.id,section:'버그·글리치 · '+labels[i.status]}))]
  return titleFirst(reportIndex.filter(r=>words.every(w=>r.key.includes(w))),words)
 }
 function matches(i){
  if(S.status&&S.status!==i.status||S.topic&&S.topic!==i.topic||S.platform&&!i.platform.includes(S.platform))return false
  if(!S.q)return true
  const text=searchKey(i)
  return S.q.split(/\s+/).every(t=>text.includes(norm(t.replace(/플리커링|플리커|플리킹|깜빡임/g,'깜박임'))))
 }
 function results(){
  const rows=entries().filter(matches)
  const list=S.q?titleFirst(rows,S.q.split(/\s+/).map(norm)):rows
  const group=S.patch?date(S.patch)+' 패치':S.mission?name(index.get(S.mission)):sections[S.section]
  $('issueSummary').innerHTML='<strong>'+e(group||'전체 내역')+' <b>'+list.length+'</b></strong>'+
   (group||S.status||S.topic||S.platform||S.q?btn('issueReset',I('RotateCcw',14)+'전체 보기'):'')
  $('issueRows').innerHTML=list.length?list.map(card).join(''):'<p class="issue-empty">일치하는 내역이 없어요. 다른 검색어나 분류를 선택해 보세요.</p>'
  for(const el of $('issueRows').querySelectorAll('details[data-glitch]'))el.ontoggle=()=>{
   if(!el.isConnected)return
   if(el.open)Pulse.mount(el)
   const expanded=new Set(S.expanded)
   if(el.open)expanded.add(el.dataset.glitch)
   else expanded.delete(el.dataset.glitch)
   S.expanded=[...expanded]
   scheduleCheckpoint()
  }
  for(const el of $('issueRows').querySelectorAll('details[data-glitch][open]'))Pulse.mount(el)
 }
 function tabs(){
  return '<div class="issue-tabs" role="group" aria-label="버그 목록 선택">'+Object.entries({'':'전체',...sections}).map(([key,label])=>
   btn(key?'bugView:'+key:'issueReset',label,'','','aria-pressed="'+((S.section||'')===key)+'"')).join('')+'</div>'
 }
 function bugs(){
  const rows=entries()
  const statuses=Object.keys(labels).filter(k=>rows.some(i=>i.status===k))
  const categories=[...new Set([...glitches.map(i=>i.topic),...topics])].filter(t=>rows.some(i=>i.topic===t))
  const platforms=['PS5','Xbox','기종 미상'].filter(k=>rows.some(i=>i.platform.includes(k)))
  const info=scoped()||S.section==='issues'?'수정·개선은 공식 패치에 나온 내용입니다. 이용자 제보는 원인이나 해결 여부가 확인되지 않았습니다.':
   S.section==='vehicles'?'차량을 꺼내기 전에 따로 저장하세요. 트렁크를 늘리려면 대상 차를 미등록 상태로 두고, 모제스 첫 등록은 한 번만 쓸 수 있어요.':
   S.section==='progress'?'관계 단계나 도전 기록이 바뀔 수 있어요. 시작 전 저장을 보존하고, 하트나 완료 문구가 뜬 뒤 실제 기록도 확인하세요.':
   S.section==='outfits'?'필드에서 주운 펠터는 복장에 저장해도 게임을 종료하면 사라진다는 제보가 있어요. 임무용 헤드셋도 재실행 후 유지될지는 확인되지 않았어요. 시도하기 전에 별도 슬롯에 저장하세요.':
   S.section==='physics'?'같은 상황에서도 결과가 달라질 수 있습니다. 추락하거나 건물 안에 갇힐 수 있으니 별도 슬롯에 저장하세요.':
   '스토리 모드 글리치는 패치로 막힐 수 있어요. ‘매체 재현’도 당시 버전의 결과예요. 시작 전에 별도 슬롯에 저장하세요.'
  return '<div class="issue-intro"><div><h1>버그·글리치</h1><p>'+info+'</p></div>'+
   '<div class="issue-action">'+btn('bugBoard',I('Messages',17)+'버그 게시판')+btn('bugWrite',I('Plus',18)+'제보하기','issue-new')+'</div></div>'+
   (scoped()?'':tabs())+
   (S.section==='outfits'?window.Customs.npc:S.section==='vehicles'?btn('read:customs','정비소 튜닝과 글리치 차량 비교 '+I('ChevronRight',16),'cx-more'):'')+
   '<div class="issue-filters'+(categories.length<2?' compact':'')+'"><label>'+I('Search',18)+'<input id="issueQuery" type="search" aria-label="버그 검색" placeholder="증상, 글리치, 미션, 오류 코드 검색" value="'+e(S.q)+'" maxlength="90"></label>'+
   (categories.length>1?filter('issueTopic','전체 분류',categories,S.topic):'')+filter('issueStatus','전체 상태',statuses,S.status)+filter('issuePlatform','전체 기종',platforms,S.platform)+'</div>'+
   '<div id="issueSummary" aria-live="polite"></div><div id="issueRows"></div>'
 }
 function patch(p){
  const list=issues.filter(i=>patchFor(i)===p)
  const missions=list.filter(i=>i.mission).map(guideLink).join('')
  return '<article class="patch-block"><div class="patch-date"><time datetime="'+p.date+'">'+date(p.date)+'</time><span>PS5 '+p.ps+'</span><span>Xbox '+p.xbox+'</span>'+
   '<a href="'+e(p.source)+'" target="_blank" rel="noopener noreferrer">록스타 패치 노트 ↗</a></div>'+
   '<div><h2>'+e(p.title)+'</h2><p>'+e(p.summary)+'</p>'+
   (missions?'<div class="issue-links">'+missions+'</div>':'')+
   btn('patchIssues:'+p.date,'주요 수정·개선 '+list.length+'건 보기'+I('ArrowRight',16),'patch-open')+'</div></article>'+
   (p.followUp?'<aside class="patch-follow"><h2>'+I('Bug',18)+'패치 후 글리치 동향</h2><p>'+e(p.followUp)+'</p><div>'+
    Object.entries(glitchSections).map(([key,label])=>btn('bugView:'+key,label+' '+groups[key].length+'건'+I('ChevronRight',15))).join('')+'</div></aside>':'')
 }
 function updates(){
  return '<div class="issue-intro"><div><h1>업데이트 소식</h1><p>화제가 된 소식과 공식 패치의 기종별 변경 사항을 확인하세요.</p></div>'+
   '<div class="issue-action">'+(S.patch?btn('nav:updates',I('List',17)+'모든 업데이트'):btn('nav:bugs',I('Bug',17)+'버그·글리치 검색'))+'</div></div>'+
   (S.patch?'':holiday.html(true))+
   patches.filter(p=>!S.patch||p.date===S.patch).map(patch).join('')
 }
 function leave(){
  root().hidden=true
  root().replaceChildren()
 }
 function render(){
  root().hidden=false
  root().innerHTML='<div class="issue-wrap"><div class="issue-checked">'+I('Clock3',14)+'공식 패치 확인 '+date(checked)+'</div>'+(page==='bugs'?bugs():updates())+'</div>'
  if(page==='bugs'){
   $('issueQuery').oninput=ev=>{S.q=ev.target.value;results();scheduleCheckpoint()}
   for(const select of root().querySelectorAll('.issue-filters select'))select.onchange=()=>{S[select.id.slice(5).toLowerCase()]=select.value;results();checkpoint()}
   if(['vehicles','outfits'].includes(S.section)&&groups[S.section].length===1)S.expanded??=[groups[S.section][0].id]
   results()
  }
 }
 return {render,leave,route,fragment,missionLink,openReport,focusReport,link,searchReports,holiday}
})()
