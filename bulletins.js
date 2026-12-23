// Curated snapshots. Reports are never inferred to be fixes by matching dates.
const Bulletins=(()=>{
 const {checked,patches,issues,glitches}=window.GTA_UPDATES
 const root=()=>document.getElementById('bulletins')
 const date=d=>d.replaceAll('-','.')
 const patchFor=i=>['수정','개선'].includes(i.status)?patches.find(p=>p.date===i.date):null
 const labels={수정:'수정 완료',개선:'개선',제보:'이용자 제보',중단:'중단 제보',실패:'패치 후 실패',재현:'매체 재현',미확인:'재현 미확인'}
 const sections={money:'돈 복사',vehicles:'차량 획득',outfits:'의상·장비',physics:'이동·물리',issues:'일반 버그'}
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
 const guideLink=i=>i.mission&&index.has(i.mission)?btn('guideItem:'+i.mission,I('BookOpen',16)+e(name(index.get(i.mission)))+' 공략'+I('ChevronRight',13),'issue-guide'):''
 const fragment=()=>page+(S.patch?'-'+S.patch:S.mission?'-mission-'+S.mission:S.section?'-'+S.section:'')
 function route(hash){
  const match=/^(bugs|updates)-(.+)$/.exec(hash)
  if(!match)return
  const [,target,key]=match
  if(patches.some(p=>p.date===key))return {target,patch:key}
  if(target==='bugs'&&Object.hasOwn(sections,key))return {target,section:key}
  if(target==='bugs'&&key.startsWith('mission-')&&issues.some(i=>i.mission===key.slice(8)))return {target,mission:key.slice(8)}
 }
 function videos({clip,youtube}){
  const watch=(href,label)=>'<a href="'+e(href)+'" target="_blank" rel="noopener noreferrer" aria-label="'+e(label)+' 영상 보기 (새 탭)">영상 보기 <span aria-hidden="true">↗</span></a>'
  const reel=clip?'<div class="dr-reel"><strong>@'+e(clip.account)+'</strong>'+
   watch('https://www.instagram.com/reel/'+clip.reel+'/','@'+clip.account+' 인스타그램')+'</div>':''
  const yt=youtube?.channel&&/^[\w-]{11}$/.test(youtube.id||'')?'<div class="dr-reel"><div><strong>'+e(youtube.channel)+'</strong>'+
   '<small>YouTube'+(youtube.title?' · '+e(youtube.title):'')+'</small></div>'+
   watch('https://www.youtube.com/watch?v='+youtube.id,[youtube.channel,'유튜브',youtube.title].filter(Boolean).join(' '))+'</div>':''
  return reel||yt?'<footer class="issue-video"><h3 class="issue-sub">도움이 될 만한 영상</h3>'+reel+yt+'</footer>':''
 }
 function reportDetails(i){
  const video=videos(i)
  const steps=i.steps?.length?'<ol class="issue-steps">'+i.steps.map(([title,text])=>'<li><h3>'+e(title)+'</h3><p>'+e(text)+'</p></li>').join('')+'</ol>':''
  const article=i.article==='tactical'?btn('read:tactical',I('BookOpen',15)+e(i.articleLabel||'전술 장비 공략')+I('ChevronRight',14),'issue-guide'):''
  if(!i.detail&&!steps&&!video&&!article)return ''
  const guide=i.guide?btn('guideItem:'+i.guide,I('KeyRound',15)+e(i.guideLabel)+I('ChevronRight',14),'issue-guide'):''
  const links=guide||article?'<div class="issue-links">'+guide+article+'</div>':''
  const heading=i.nearbyLabel?'<h3 class="issue-sub">'+e(i.nearbyLabel)+'</h3><p>'+e(i.nearbyNote)+'</p>':''
  const nearby=i.nearby?'<div class="issue-links">'+i.nearby.map(([id,label])=>btn((i.nearbyLabel?'guideMap:':'guideItem:')+'map-'+id,I('MapPin',15)+e(label),'issue-guide')).join('')+'</div>':''
  return '<details data-glitch="'+e(i.id)+'"'+(S.expanded?.includes(i.id)?' open':'')+'><summary>'+(steps?'준비물과 진행 순서':'상황과 확인 방법')+I('ChevronDown',16)+'</summary>'+
   (i.detail?'<p>'+e(i.detail)+'</p>':'')+steps+links+heading+nearby+Pulse.panel('glitch-'+i.id)+video+'</details>'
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
 function matches(i){
  if(S.status&&S.status!==i.status||S.topic&&S.topic!==i.topic||S.platform&&!i.platform.includes(S.platform))return false
  if(!S.q)return true
  const p=patchFor(i)
  const extra=i.topic==='지도·화면'?'지도 화면 맵 그래픽':''
  const searchable=[i.title,i.text,i.platform,i.topic,i.date,labels[i.status],p?.ps,p?.xbox,extra,i.when,i.detail,i.terms,i.steps?.flat(),i.clip?.account,i.youtube?.channel,i.youtube?.title,i.articleLabel,i.nearby?.map(a=>a[1]),i.detail?'글리치':'',i.topic===sections.money?'돈복사버그 돈버그 가방복사 가방복제':''].join(' ')
  const text=norm(searchable+(/깜박|번쩍/.test(searchable)?' 깜박임':''))
  return S.q.split(/\s+/).every(t=>text.includes(norm(t.replace(/플리커링|플리커|플리킹|깜빡임/g,'깜박임'))))
 }
 function results(){
  const list=entries().filter(matches)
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
   S.section==='vehicles'?'기종과 버전에 따라 결과가 달라질 수 있어요. 탑승과 소유 등록은 각각 확인하세요.':
   S.section==='outfits'?'필드에서 주운 펠터는 복장에 저장해도 게임을 종료하면 사라진다는 제보가 있어요. 임무용 헤드셋도 재실행 후 유지될지는 확인되지 않았어요. 시도하기 전에 별도 슬롯에 저장하세요.':
   S.section==='physics'?'같은 상황에서도 결과가 달라질 수 있습니다. 추락하거나 건물 안에 갇힐 수 있으니 별도 슬롯에 저장하세요.':
   '‘매체 재현’은 기자가 직접 시험한 당시의 결과입니다. 시도하기 전에 별도 슬롯에 저장하세요.'
  return '<div class="issue-intro"><div><h1>버그·글리치</h1><p>'+info+'</p></div>'+
   '<div class="issue-action">'+btn('bugBoard',I('Messages',17)+'버그 게시판')+btn('bugWrite',I('Plus',18)+'제보하기','issue-new')+'</div></div>'+
   (scoped()?'':tabs())+
   '<div class="issue-filters'+(categories.length<2?' compact':'')+'"><label>'+I('Search',18)+'<input id="issueQuery" type="search" aria-label="버그 검색" placeholder="증상, 글리치, 미션, 오류 코드 검색" value="'+e(S.q)+'" maxlength="90"></label>'+
   (categories.length>1?filter('issueTopic','전체 분류',categories,S.topic):'')+filter('issueStatus','전체 상태',statuses,S.status)+filter('issuePlatform','전체 기종',platforms,S.platform)+'</div>'+
   '<div id="issueSummary" aria-live="polite"></div><div id="issueRows"></div>'
 }
 function patch(p){
  const list=issues.filter(i=>patchFor(i)===p)
  const missions=list.filter(i=>i.mission).map(guideLink).join('')
  return '<article class="patch-block"><div class="patch-date"><time datetime="'+p.date+'">'+date(p.date)+'</time><span>PS5 '+p.ps+'</span><span>Xbox '+p.xbox+'</span></div>'+
   '<div><h2>'+e(p.title)+'</h2><p>'+e(p.summary)+'</p>'+
   (missions?'<div class="issue-links">'+missions+'</div>':'')+
   btn('patchIssues:'+p.date,'수정·개선 '+list.length+'건 보기'+I('ArrowRight',16),'patch-open')+'</div></article>'+
   (p.followUp?'<aside class="patch-follow"><h2>'+I('Bug',18)+'패치 후 글리치 동향</h2><p>'+e(p.followUp)+'</p><div>'+
    btn('bugView:money','돈 복사 '+groups.money.length+'건'+I('ChevronRight',15))+
    btn('bugView:physics','이동·물리 '+groups.physics.length+'건'+I('ChevronRight',15))+'</div></aside>':'')
 }
 function updates(){
  return '<div class="issue-intro"><div><h1>업데이트 소식</h1><p>공식 패치의 주요 변경 사항을 날짜별로 정리했어요. 기종별 버전과 관련 공략을 함께 확인하세요.</p></div>'+
   '<div class="issue-action">'+(S.patch?btn('nav:updates',I('List',17)+'모든 업데이트'):btn('nav:bugs',I('Bug',17)+'버그·글리치 검색'))+'</div></div>'+
   patches.filter(p=>!S.patch||p.date===S.patch).map(patch).join('')
 }
 function leave(){
  root().hidden=true
  root().replaceChildren()
 }
 function render(){
  root().hidden=false
  root().innerHTML='<div class="issue-wrap"><div class="issue-checked">'+I('Clock3',14)+date(checked)+' 확인</div>'+(page==='bugs'?bugs():updates())+'</div>'
  if(page==='bugs'){
   $('issueQuery').oninput=ev=>{S.q=ev.target.value;results();scheduleCheckpoint()}
   for(const select of root().querySelectorAll('.issue-filters select'))select.onchange=()=>{S[select.id.slice(5).toLowerCase()]=select.value;results();checkpoint()}
   if(['vehicles','outfits'].includes(S.section)&&groups[S.section].length===1)S.expanded??=[groups[S.section][0].id]
   results()
  }
 }
 return {render,leave,route,fragment,missionLink,sectionFor}
})()
