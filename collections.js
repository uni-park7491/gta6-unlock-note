const Collections=(()=>{
'use strict'
const labels={tips:'꿀팁 모음','easter-eggs':'이스터에그',rankings:'차량 순위'}
const sections=[['꿀팁 모음','Lightbulb','#ffd272'],['이스터에그','Puzzle','#caa1ff'],['차량 순위','Trophy','#62e4da']]
const active=()=>page==='guide'&&sections.some(([n])=>S.cat===n)
const isRank=()=>S.cat==='차량 순위'
const isEgg=()=>S.cat==='이스터에그'
const eggMap=()=>isEgg()&&S.eggMap
const ranks=window.VehicleRanks
const {types,modes,metrics:scores,vehicles:cars,minVotes}=ranks
const family=()=>S.family||'car'
// Older browser history stored the fan ranking as a performance metric.
const mode=()=>S.rankMode||(S.metric==='rating'?'rating':'stock')
const metric=()=>mode()==='rating'?'rating':Object.hasOwn(scores,S.metric)?S.metric:'speed'
const currentTable=()=>ranks.view(family(),mode(),metric())
function links(){
 if(page!=='guide'||(isMobile()&&!isHome()))return ''
 return sections.map(([title,icon,tint])=>btn('cat:'+title,I(icon,18)+title,'',title,
  'style="--tint:'+tint+'" aria-pressed="'+(S.cat===title)+'"')).join('')
}
function route(hash){
 const view=ranks.views.get(hash==='rankings-car-speed'?'rankings':hash)
 if(view)return {cat:labels.rankings,family:view.type,rankMode:view.mode,metric:view.mode==='rating'?'speed':view.key}
 if(hash==='easter-eggs-map')return {cat:labels['easter-eggs'],eggMap:true}
}
function fragment(){
 if(eggMap())return 'easter-eggs-map'
 if(isRank())return currentTable().code
 return isEgg()?'easter-eggs':'tips'
}
function contents(){
 if(isRank())return currentTable().rows.map(rank=>{
  const v=rank.v,g=index.get(v.guide)
  return {...g,rank,search:norm([v.model,v.en,v.type,v.make,types[family()],g?.title,vehicleAliases(g),vehicleTracker(g)].join(' '))+' '+window.RealCars.words(g&&specOf(g)||v)}
 })
 if(eggMap())return atlas.filter(g=>g.key==='easteregg')
 return (isEgg()?window.GUIDE_NOTES.eggs:window.GUIDE_NOTES.tips).map(note=>{
  const g=note.guide?index.get(note.guide):{id:note.article,title:note.title,search:'',hasMap:false}
  return {...g,summary:note,search:norm([note.title,note.tag,note.text,note.article&&window.Learn.pages.find(p=>p.id===note.article)?.keywords].join(' '))+g.search}
 })
}
function results(){
 const bounds=map.getBounds()
 return contents().filter(g=>{
  if(S.topic&&(eggMap()?g.region:g.summary?.tag)!==S.topic)return false
  if(S.area&&(!g.hasMap||!bounds.contains([-g.y,g.x])))return false
  return !S.q.trim()||match(g,S.q.trim())
 })
}
function segment(cmd,options,selected,label){
 return '<div class="collection-tabs" role="group" aria-label="'+label+'">'+Object.entries(options).map(([k,text])=>btn(cmd+':'+k,text,'','','aria-pressed="'+(k===selected)+'"')).join('')+'</div>'
}
function filters(){
 const title='<strong>'+S.cat+' <b aria-live="polite">'+f(rows.length)+'</b></strong>'
 const area=S.area?btn('area','이 지역 해제 '+I('X',13),'area-release'):''
 const range=isRank()?segment('family',types,family(),'차량 종류'):isEgg()?segment('eggs',{stories:'추천 공략',map:'지도 지점'},eggMap()?'map':'stories','이스터에그 보기'):''
 let options=''
 if(isRank())options=segment('rankMode',modes,mode(),'차량 상태와 선호도')+
  (mode()==='rating'?'':segment('metric',scores,metric(),'순위 기준'))
 else{
  const topics=[...new Set(contents().map(g=>eggMap()?g.region:g.summary.tag))].sort((a,b)=>a.localeCompare(b,'ko'))
  const each=eggMap()?'지역':'주제'
  options=sel('collection-topic',[['','모든 '+each],...topics.map(t=>[t,t])],S.topic||'',each+' 선택')
 }
 $('bar').innerHTML='<div class="collection-head">'+title+(isEgg()?options:range||options)+'</div>'+
  (isEgg()?range:isRank()?options:'')+area
 $('filters').hidden=true
 $('filters').replaceChildren()
}
function change(cmd,value){
 if((cmd==='rankMode'&&value===mode())||(cmd==='metric'&&value===metric())||(cmd==='family'&&value===family())||(cmd==='eggs'&&!!S.eggMap===(value==='map')))return
 travel(()=>{
  if(cmd==='eggs'){S.eggMap=value==='map';S.topic=''}
  else S[cmd]=value
  S.limit=40
  refresh()
 })
}
const articleLabels={
 'fleeca-vcia':['LockKeyhole','공항 플리카','금고 번호와 가방 회수 순서'],
 'vehicle-ratings':['Gauge','차량 레이팅','산과 도로 아이콘 옆 숫자 읽기'],
 radio:['Radio','라디오','채널 추천과 공식 미리듣기'],
 'gta-plus':['KeyRound','GTA+','무료 이용 조건과 차고 위치'],
 customs:['Gauge','특수 튜닝','일반 개조와 특수 차량 비교'],
 'street-looks':['Shirt','코디 5종','품목 사진과 매장 위치'],
 tactical:['Gamepad2','전술 코디','의상과 헤드셋 위치'],
 boats:['Compass','선박','종류별 공략과 선착장'],
 'photo-studio':['Camera','포토 스튜디오','초점과 조명 설정 · 비네트 비교'],
 conditional:['KeyRound','특수 차량','조건별 이동수단과 사진 보기'],
 sights:['Camera','사진 명소','시간대별 풍경과 지도'],
 'hunt-areas':['Target','사냥','동물별 추천 장소'],
 'ps5-video':['Gamepad2','PS5','기종별 비교와 연결 방법'],
 'hunt-guide':['Target','사냥','판매가와 사냥터 보기'],
 aim:['Crosshair','조준','패드 조작과 연습 순서'],
 'racing-guide':['RaceFlag','레이싱','코스별 추천 차와 튜닝 보기'],
 drift:['RaceFlag','레이싱','패드 조작과 연습 순서'],
 towing:['CarFront','견인·복원','폐차장 지도와 장비별 조작법']
}
function noteCard(g){
 const n=g.summary,done=state.done.has(g.id),pic=window.GuidePhotos.covers[n.article||g.id]||picFor(g)
 const meta=[g.chapter&&g.chapter+'챕터',g.region].filter(Boolean).join(' · ')
 const image=pic?'<img alt="" loading="lazy" referrerpolicy="no-referrer" src="'+e(smallPhoto(pic,true))+'" onerror="fallback.call(this)">':''
 const article=articleLabels[n.article]
 if(article)return btn('read:'+n.article,
  '<span class="note-heading"><span class="thumb">'+I(article[0],22)+image+'</span><span class="note-meta"><span class="kicker">'+e(n.tag)+' · '+article[1]+'</span><strong>'+e(n.title)+'</strong>'+
  '<span class="note-more">'+article[2]+' '+I('ChevronRight',14)+'</span></span></span>',
  'record field-note rd-article','','style="--c:'+color(g)+'"')
 return '<article class="record field-note" data-id="'+g.id+'" style="--c:'+color(g)+'">'+
  '<div class="note-heading"><div class="thumb">'+I(icon(g),22)+image+'</div><div class="note-meta">'+
  '<div class="kicker">'+e(n.tag)+(done?I('CircleCheck',16):'')+'<span>'+e(meta)+'</span></div>'+
  '<h3>'+btn('open:'+g.id,e(n.title),'entry-open')+'</h3></div>'+mark(g)+'</div>'+
  '<p>'+e(n.text)+'</p><div class="note-more">'+I('MapPin',15)+e(g.atlas?'사진과 위치 보기':'자세한 공략 보기')+I('ChevronRight',14)+'</div></article>'
}
function rankRow({rank:{v,score,base,place,tied,slot}}){
 const key=metric(),votes=key==='rating'
 const limit=votes?5:key==='offroad'?ranks.offroadMax:10
 const medal=place<=3&&!(key==='strength'&&v.category==='bike')?' medal-'+place:''
 const pic=v.image?'<img alt="" loading="lazy" referrerpolicy="no-referrer" src="'+e(v.image)+'" onerror="fallback.call(this)">':''
 const badge=tied?'<small>공동</small>':''
 const vintage=v.en.match(/'(64|65|70)$/)
 const meta=[v.make,v.type,vintage&&!v.model.includes('년형')?'19'+vintage[1]+'년형':''].filter(Boolean).join(' · ')
 const tracker=trackerOf(index.get(v.guide))
 const title='<span class="rank-title"><small>'+e(meta)+'</small><strong>'+e(v.model)+'</strong>'+
  (tracker?'<small>추적기 '+e(tracker.value)+'</small>':'')+
  '<span class="score-track"><i style="width:'+score*100/limit+'%"></i></span></span>'
 const caption=votes?f(v.votes)+'표':slot?'순정 '+ranks.format(key,base):key==='offroad'?'레이팅':'/ 10'
 const stat='<span class="rank-value"><b>'+(votes?'★ ':'')+ranks.format(key,score)+'</b><small>'+caption+'</small></span>'
 return btn('rankSpec:'+v.slug,'<span class="rank-place">'+badge+place+'<small>위</small></span>'+
  '<span class="thumb">'+I('Gauge',22)+pic+'</span>'+title+stat+I('ChevronRight',14),'rank-row'+medal)
}
function intro(){
 if(!isRank())return isEgg()?(eggMap()?'지도에 제보된 위치예요. 위치를 누르면 등록된 현장 사진도 볼 수 있어요.':'숨겨진 장면과 오마주를 찾는 방법이에요. 전체 위치는 ‘지도 지점’에서 지역별로 볼 수 있어요.'):''
 return ranks.intro(currentTable())
}
function list(){
 const message=intro()
 let html=message?'<p class="collection-info">'+e(message)+'</p>':''
 if(isRank()&&family()==='car'&&metric()==='speed'&&mode()==='full'&&(!S.q||/fr\s*36|9\.9|드래그|패덤/i.test(S.q)))
  html+=btn('guideItem:ride-fathom-fr36','순위 외 · FR36 드래그 키트 9.9 '+I('ChevronRight',14),'rank-link')
 if(!rows.length&&isRank()&&mode()==='full')return html+'<div class="empty">'+I('Search',28)+
  '<h3>이 조건에 맞는 풀튜닝 기록이 없어요</h3>'+btn('rankMode:stock','순정 순위에서 찾기','chip on')+
  btn('clearSection','검색·필터 초기화','chip')+'</div>'
 if(!rows.length)return html+'<div class="empty">'+I('Search',28)+'<h3>일치하는 항목이 없습니다</h3>'+
  btn('clearSection','검색·필터 초기화','chip on')+'</div>'
 html+=rows.slice(0,S.limit).map(isRank()?rankRow:eggMap()?record:noteCard).join('')
 if(rows.length>S.limit)html+=btn('more','더 보기 · '+f(S.limit)+' / '+f(rows.length)+I('ChevronDown',16),'more')
 return html
}
function specs(slug){
 const v=cars.find(r=>r.slug===slug)
 if(!v)return
 const g=index.get(v.guide)
 const position=row=>(row.tied?'공동 ':'')+row.place+'위'
 const compare=Object.entries(scores).map(([key,title])=>{
  const cells=['stock','full'].map(state=>{
   const table=ranks.view(v.category,state,key),row=table.bySlug.get(slug)
   if(!row)return '<td>미확인</td>'
   const selected=mode()===state&&key===metric()
   return '<td'+(selected?' class="rank-focus"':'')+'><b>'+ranks.format(key,row.score)+'</b> <small>'+position(row)+' / '+table.rows.length+'종</small></td>'
  }).join('')
  return '<tr><th scope="row">'+title+'</th>'+cells+'</tr>'
 }).join('')
 const fan=ranks.view(v.category,'rating').bySlug.get(slug)
 const rating=fan?'선호도 '+position(fan)+' · ★ '+ranks.format('rating',v.rating)+' ('+f(v.votes)+'표)':
  (v.votes?'★ '+ranks.format('rating',v.rating)+' ('+f(v.votes)+'표) · ':'')+'선호도는 '+minVotes+'표부터 집계'
 const summary='<table class="rank-comparison"><thead><tr><th>'+types[v.category]+'</th><th>순정</th><th>풀튜닝</th></tr></thead><tbody>'+compare+'</tbody></table>'+
  '<small class="rank-foot">'+rating+'</small>'+
  (g?btn('open:'+g.id,I('MapPin',17)+(g.atlas?'발견 위치 보기':'획득 공략 보기')+I('ChevronRight',16),'rank-link'):'')
 if(g)return showSpecs(g,summary,undefined,'stock',{slot:currentTable().bySlug.get(slug)?.slot,builds:ranks.builds.get(slug)})
 const pic=v.image?'<img class="rank-photo" alt="'+e(v.model)+'" src="'+e(v.image)+'" referrerpolicy="no-referrer" onerror="this.hidden=true">':''
 const {model,en,make,type,profile}=v
 showSpecs({id:'rank-'+v.slug,pricing:profile},summary+pic,{model,en,make,type,...profile,stock:v})
}
function pinNote(g){
 const note=window.GUIDE_NOTES.eggs.find(n=>n.guide===g.id)
 return note?e(note.text):'지도에서 제보된 이스터에그 위치예요. 현장 상황이나 게임 진행에 따라 다르게 보일 수 있어요.'
}
return {labels,active,results,filters,links,list,specs,change,fragment,route,pinNote}
})()
