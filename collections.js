const Collections=(()=>{
'use strict'
const labels={tips:'꿀팁 모음','easter-eggs':'이스터에그',rankings:'차량 순위'}
const sections=[['꿀팁 모음','Lightbulb','#ffd272'],['이스터에그','Puzzle','#caa1ff'],['차량 순위','Trophy','#62e4da']]
const active=()=>page==='guide'&&sections.some(([n])=>S.cat===n)
const isRank=()=>S.cat==='차량 순위'
const isEgg=()=>S.cat==='이스터에그'
const eggMap=()=>isEgg()&&S.eggMap
const family=()=>S.family||'car'
const metric=()=>S.metric||'speed'
const types={car:'자동차',bike:'오토바이'}
const scores={rating:'선호도',speed:'최고 속도',strength:'튼튼함'}
const scale=k=>k==='rating'?5:10
const {period:ratingPeriod,vehicles:cars}=window.RANK_DATA
const minVotes=10
const tables={}
for(const type in types){
 const models=cars.filter(v=>v.category===type)
 tables[type]={}
 for(const key in scores){
  const list=models.filter(v=>Number.isFinite(v[key])&&(key!=='rating'||v.votes>=minVotes))
  list.sort((a,b)=>b[key]-a[key]||(key==='rating'?b.votes-a.votes:key==='strength'?b.speed-a.speed:0)||a.model.localeCompare(b.model,'ko'))
  const counts=new Map()
  for(const v of list)counts.set(v[key],(counts.get(v[key])||0)+1)
  let place=0
  tables[type][key]=list.map((v,i)=>{
   if(!i||list[i-1][key]!==v[key])place=i+1
   return {v,place,tied:counts.get(v[key])>1}
  })
 }
}
function links(){
 if(page!=='guide'||(isMobile()&&!isHome()))return ''
 return sections.map(([title,icon,tint])=>btn('cat:'+title,I(icon,18)+title,'',title,
  'style="--tint:'+tint+'" aria-pressed="'+(S.cat===title)+'"')).join('')
}
function route(hash){
 const path=/^rankings-(car|bike)-(speed|rating|strength)$/.exec(hash)
 if(path)return {cat:labels.rankings,family:path[1],metric:path[2]}
 if(hash==='easter-eggs-map')return {cat:labels['easter-eggs'],eggMap:true}
}
function fragment(){
 if(eggMap())return 'easter-eggs-map'
 if(isRank())return family()==='car'&&metric()==='speed'?'rankings':'rankings-'+family()+'-'+metric()
 return isEgg()?'easter-eggs':'tips'
}
function contents(){
 if(isRank())return tables[family()][metric()].map(rank=>{
  const v=rank.v,g=index.get(v.guide)
  return {...g,rank,search:norm([v.model,v.en,v.type,v.make,types[family()],g?.title,vehicleAliases(g)].join(' '))}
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
 if(isRank())options=segment('metric',scores,metric(),'순위 기준')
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
 if((cmd==='metric'&&value===metric())||(cmd==='family'&&value===family())||(cmd==='eggs'&&!!S.eggMap===(value==='map')))return
 travel(()=>{
  if(cmd==='eggs'){S.eggMap=value==='map';S.topic=''}
  else S[cmd]=value
  S.limit=40
  refresh()
 })
}
const articleLabels={
 tactical:['Gamepad2','전술 코디','의상과 헤드셋 위치'],
 boats:['Compass','선박','종류별 공략과 선착장'],
 sights:['Camera','사진 명소','시간대별 풍경과 지도'],
 'hunt-areas':['Target','사냥','동물별 추천 장소'],
 'ps5-video':['Gamepad2','PS5','기종별 비교와 연결 방법'],
 'hunt-guide':['Target','사냥','판매가와 사냥터 보기'],
 aim:['Crosshair','조준','패드 조작과 연습 순서'],
 drift:['RaceFlag','레이싱','패드 조작과 연습 순서'],
 towing:['CarFront','견인·복원','폐차장 지도와 장비별 조작법']
}
function noteCard(g){
 const n=g.summary,done=state.done.has(g.id),pic=n.article&&n.article!=='drift'?'':picFor(g)
 const meta=[g.chapter&&g.chapter+'챕터',g.region].filter(Boolean).join(' · ')
 const image=pic?'<img alt="" loading="lazy" referrerpolicy="no-referrer" src="'+e(smallPhoto(pic,true))+'" onerror="fallback.call(this)">':''
 const article=articleLabels[n.article]
 if(article)return btn('read:'+n.article,
  '<span class="note-heading"><span class="thumb">'+I(article[0],22)+(n.article==='drift'?image:'')+'</span><span class="note-meta"><span class="kicker">'+e(n.tag)+' · '+article[1]+'</span><strong>'+e(n.title)+'</strong></span></span>'+
  '<span class="rd-summary">'+e(n.text)+'</span><span class="note-more">'+article[2]+' '+I('ChevronRight',14)+'</span>',
  'record field-note rd-article','','style="--c:'+color(g)+'"')
 return '<article class="record field-note" data-id="'+g.id+'" style="--c:'+color(g)+'">'+
  '<div class="note-heading"><div class="thumb">'+I(icon(g),22)+image+'</div><div class="note-meta">'+
  '<div class="kicker">'+e(n.tag)+(done?I('CircleCheck',16):'')+'<span>'+e(meta)+'</span></div>'+
  '<h3>'+btn('open:'+g.id,e(n.title),'entry-open')+'</h3></div>'+mark(g)+'</div>'+
  '<p>'+e(n.text)+'</p><div class="note-more">'+I('MapPin',15)+e(g.atlas?'사진과 위치 보기':'자세한 공략 보기')+I('ChevronRight',14)+'</div></article>'
}
function rankRow({rank:{v,place,tied}}){
 const key=metric(),score=v[key],votes=key==='rating'
 const medal=place<=3&&!(key==='strength'&&v.category==='bike')?' medal-'+place:''
 const pic=v.image?'<img alt="" loading="lazy" referrerpolicy="no-referrer" src="'+e(v.image)+'" onerror="fallback.call(this)">':''
 const badge=tied?'<small>공동</small>':''
 const vintage=v.en.match(/'(64|65|70)$/)
 const meta=[v.make,v.type,vintage&&!v.model.includes('년형')?'19'+vintage[1]+'년형':''].filter(Boolean).join(' · ')
 const title='<span class="rank-title"><small>'+e(meta)+'</small><strong>'+e(v.model)+'</strong>'+
  '<span class="score-track"><i style="width:'+score*100/scale(key)+'%"></i></span></span>'
 const stat='<span class="rank-value"><b>'+(votes?'★ ':'')+score.toFixed(1)+'</b><small>'+(votes?f(v.votes)+'표':'/ 10')+'</small></span>'
 return btn('rankSpec:'+v.slug,'<span class="rank-place">'+badge+place+'<small>위</small></span>'+
  '<span class="thumb">'+I('Gauge',22)+pic+'</span>'+title+stat+I('ChevronRight',14),'rank-row'+medal)
}
function intro(){
 if(!isRank())return isEgg()?(eggMap()?'지도에 제보된 위치예요. 위치를 누르면 등록된 현장 사진도 볼 수 있어요.':'숨겨진 장면과 오마주를 찾는 방법이에요. 전체 위치는 ‘지도 지점’에서 지역별로 볼 수 있어요.'):''
 const key=metric(),all=tables[family()][key],title=types[family()]
 if(key==='rating')return '팬 사이트 이용자 평점 5점 만점 · '+minVotes+'표 이상 '+f(all.length)+'종 · '+ratingPeriod+' 기준. 동점은 공동 순위예요.'
 if(key==='strength'&&all.length&&all[0].v.strength===all.at(-1).v.strength)return title+' '+all.length+'종 모두 기본 내구성 '+all[0].v.strength.toFixed(1)+'점으로 공동 1위예요. 같은 점수에서는 최고 속도가 높은 순으로 보여 줘요.'
 return '튜닝 전 '+title+' '+all.length+'종 · '+(key==='speed'?'게임의 속도 점수 기준이에요. 실제 주행 속도는 도로와 주행 방식에 따라 달라져요.':'게임의 내구성 점수 기준이에요. 방탄 여부와 견딜 수 있는 폭발 횟수는 따로 확인해야 해요.')
}
function list(){
 const message=intro()
 let html=message?'<p class="collection-info">'+e(message)+'</p>':''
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
 const cards=Object.entries(scores).map(([key,title])=>{
  const item=tables[v.category][key].find(r=>r.v===v)
  const score=Number.isFinite(v[key])?v[key].toFixed(1)+' / '+scale(key):'평가 없음'
  return '<div><small>'+title+'</small><b>'+(item?(item.tied?'공동 ':'')+item.place+'위':'집계 제외')+'</b><span>'+score+(key==='rating'&&v.votes?' · '+f(v.votes)+'표':'')+'</span></div>'
 }).join('')
 const summary='<div class="rank-summary">'+cards+'</div>'+
  '<small class="rank-foot">'+types[v.category]+' 기준 · 선호도는 이용자 평점 '+minVotes+'표부터 집계</small>'+
  (g?btn('open:'+g.id,I('MapPin',17)+(g.atlas?'발견 위치 보기':'획득 공략 보기')+I('ChevronRight',16),'rank-link'):'')
 if(g)return showSpecs(g,summary)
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
