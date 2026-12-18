// Curated snapshots. Reports are never inferred to be fixes by matching dates.
const Bulletins=(()=>{
 const {checked,patches,issues}=window.GTA_UPDATES
 const root=()=>document.getElementById('bulletins')
 const date=d=>d.replaceAll('-','.')
 const patchFor=i=>i.status!=='제보'&&patches.find(p=>p.date===i.date)
 const labels={수정:'수정 완료',개선:'개선',제보:'이용자 제보'}
 const topics=['미션','저장','지도·화면','차량','기타']
 const filter=(id,all,options,v)=>sel(id,[['',all],...options.map(k=>[k,labels[k]||k])],v,all)
 const missionLink=g=>issues.some(i=>i.mission===g.id)?
  btn('issueMission:'+g.id,I('Bug',17)+'관련 버그와 패치 확인'+I('ChevronRight',15),'discuss-link issue-link'):''
 const guideLink=i=>i.mission&&index.has(i.mission)?btn('guideItem:'+i.mission,I('BookOpen',16)+e(name(index.get(i.mission)))+' 공략'+I('ChevronRight',13),'issue-guide'):''
 const fragment=()=>page+(S.patch?'-'+S.patch:S.mission?'-mission-'+S.mission:'')
 function route(hash){
  const match=/^(bugs|updates)-(.+)$/.exec(hash)
  if(!match)return
  const [,target,key]=match
  if(patches.some(p=>p.date===key))return {target,patch:key}
  if(target==='bugs'&&key.startsWith('mission-')&&issues.some(i=>i.mission===key.slice(8)))return {target,mission:key.slice(8)}
 }
 function card(i){
  const p=patchFor(i)
  return '<article class="issue-card"><div class="issue-tag"><b data-state="'+i.status+'">'+labels[i.status]+'</b><span>'+e(i.topic)+'</span><span>'+e(i.platform)+'</span><time datetime="'+i.date+'">'+date(i.date)+'</time></div>'+
   '<h2>'+e(i.title)+'</h2><p>'+e(i.text)+'</p>'+
   (p?'<div class="issue-links">'+guideLink(i)+btn('patchNotes:'+p.date,'패치 내용'+I('ChevronRight',14))+'</div>':'')+'</article>'
 }
 function matches(i){
  if(S.patch&&patchFor(i)?.date!==S.patch||S.mission&&i.mission!==S.mission)return false
  if(S.status&&S.status!==i.status||S.topic&&S.topic!==i.topic||S.platform&&!i.platform.includes(S.platform))return false
  if(!S.q)return true
  const p=patchFor(i)
  const extra=i.topic==='지도·화면'?'지도 화면 맵 그래픽':''
  const searchable=[i.title,i.text,i.platform,i.topic,i.date,labels[i.status],p?.ps,p?.xbox,extra].join(' ')
  const text=norm(searchable+(/깜박|번쩍/.test(searchable)?' 깜박임':''))
  return S.q.split(/\s+/).every(t=>text.includes(norm(t.replace(/플리커링|플리커|플리킹|깜빡임/g,'깜박임'))))
 }
 function results(){
  const list=issues.filter(matches)
  const group=S.patch?date(S.patch)+' 패치':S.mission?name(index.get(S.mission)):''
  $('issueSummary').innerHTML='<strong>'+e(group||'전체 내역')+' <b>'+list.length+'</b></strong>'+
   (group||S.status||S.topic||S.platform||S.q?btn('issueReset',I('RotateCcw',14)+'전체 보기'):'')
  $('issueRows').innerHTML=list.length?list.map(card).join(''):'<p class="issue-empty">일치하는 내역이 없어요. 다른 검색어나 분류를 선택해 보세요.</p>'
 }
 function bugs(){
  return '<div class="issue-intro"><div><h1>버그·글리치</h1><p>공식 패치에서 수정하거나 개선한 내용과 이용자 제보를 구분했어요. 제보는 원인이나 해결 여부가 확인되지 않았어요.</p></div>'+
   '<div class="issue-action">'+btn('bugBoard',I('Messages',17)+'버그 게시판')+btn('bugWrite',I('Plus',18)+'제보하기','issue-new')+'</div></div>'+
   '<div class="issue-filters"><label>'+I('Search',18)+'<input id="issueQuery" type="search" aria-label="버그 검색" placeholder="증상, 미션, 오류 코드 검색" value="'+e(S.q)+'" maxlength="90"></label>'+
   filter('issueTopic','전체 분류',topics,S.topic)+filter('issueStatus','전체 상태',Object.keys(labels),S.status)+filter('issuePlatform','전체 기종',['PS5','Xbox'],S.platform)+'</div>'+
   '<div id="issueSummary" aria-live="polite"></div><div id="issueRows"></div>'
 }
 function patch(p){
  const list=issues.filter(i=>patchFor(i)===p)
  const missions=list.filter(i=>i.mission).map(guideLink).join('')
  return '<article class="patch-block"><div class="patch-date"><time datetime="'+p.date+'">'+date(p.date)+'</time><span>PS5 '+p.ps+'</span><span>Xbox '+p.xbox+'</span></div>'+
   '<div><h2>'+e(p.title)+'</h2><p>'+e(p.summary)+'</p>'+
   (missions?'<div class="issue-links">'+missions+'</div>':'')+
   btn('patchIssues:'+p.date,'수정·개선 '+list.length+'건 보기'+I('ArrowRight',16),'patch-open')+'</div></article>'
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
   for(const field of ['Topic','Status','Platform'])$('issue'+field).onchange=ev=>{S[field.toLowerCase()]=ev.target.value;results();checkpoint()}
   results()
  }
 }
 return {render,leave,route,fragment,missionLink}
})()
